-- =====================================================================
-- DanTal · Control backend de registro (FASE 1B/1D, base local)
-- ---------------------------------------------------------------------
-- Migración SQL incremental. NO modifica datos existentes.
-- Idempotente en lo posible.
--
-- Crea:
--   · app_config                  → configuración persistente de registro
--   · codigos_beta                → códigos beta aleatorios, hash, un solo uso
--   · RLS/policies                → admin gestiona, service_role activa
--   · actualizar_config_registro  → cambio admin-only del ajuste
--   · estado_registro             → lectura autenticada del estado
--   · activar_beta_registro       → activación beta server-only (service_role)
--   · limites_api / consumir_limite → límite de solicitudes repetidas (server-only)
--
-- IMPORTANTE (1D): no se acepta el secreto legacy público DTB.
-- La validación del código se realiza en servidor (Edge Function) con
-- un secreto/pepper privado de entorno; PostgreSQL solo recibe el hash
-- ya calculado por el servidor y realiza la activación atómica.
--
-- No altera: perfiles, datos, nuevo_perfil, es_admin, proteger_campos,
-- canjear_beta, borrar_mi_cuenta, borrar_usuario_admin, RLS existentes.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Configuración de registro
-- ---------------------------------------------------------------------
create table if not exists public.app_config (
  clave text primary key,
  valor jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now(),
  actualizado_por uuid references auth.users(id) on delete set null
);

comment on table public.app_config is
  'Configuración global de la app. Escritura solo admin; lectura autenticados.';

insert into public.app_config (clave, valor)
values ('registro', jsonb_build_object('registro_normal_abierto', false))
on conflict (clave) do nothing;

alter table public.app_config enable row level security;

drop policy if exists "app_config - leer autenticados" on public.app_config;
create policy "app_config - leer autenticados"
  on public.app_config for select
  to authenticated
  using (true);

drop policy if exists "app_config - admin escribe" on public.app_config;
create policy "app_config - admin escribe"
  on public.app_config for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

revoke all on public.app_config from anon;
revoke all on public.app_config from authenticated;
grant select on public.app_config to authenticated;
grant insert, update, delete on public.app_config to authenticated;

create index if not exists app_config_actualizado_idx on public.app_config (actualizado desc);

-- ---------------------------------------------------------------------
-- 2. Códigos beta (aleatorios, únicos, caducidad, un solo uso)
--    No se almacena el código en claro, solo hash calculado en servidor
--    con pepper privado (BETA_CODIGO_PEPPER). El pepper NO se guarda en BD.
-- ---------------------------------------------------------------------
create table if not exists public.codigos_beta (
  id uuid primary key default gen_random_uuid(),
  codigo_hash text not null unique,
  dias int not null check (dias >= 0 and dias <= 3650),
  etiqueta text not null default '',
  caduca_en timestamptz not null,
  usado_en timestamptz,
  usado_por uuid references auth.users(id) on delete set null,
  revocado_en timestamptz,
  creado_en timestamptz not null default now(),
  creado_por uuid references auth.users(id) on delete set null,
  nota text
);

comment on table public.codigos_beta is
  'Códigos beta de un solo uso. Solo se almacena hash servidor; nunca el código en claro.';

alter table public.codigos_beta enable row level security;

-- Admin puede ver metadatos (no hay columna de código en claro).
drop policy if exists "codigos_beta - admin lee" on public.codigos_beta;
create policy "codigos_beta - admin lee"
  on public.codigos_beta for select
  to authenticated
  using (public.es_admin());

-- Sin policies de escritura para authenticated/anon: inserción/actualización
-- se hace por service_role (bypassa RLS) o RPCs restringidas.
revoke all on public.codigos_beta from anon;
revoke all on public.codigos_beta from authenticated;
grant select on public.codigos_beta to authenticated; -- RLS limita a admin

create index if not exists codigos_beta_hash_idx on public.codigos_beta (codigo_hash);
create index if not exists codigos_beta_caduca_idx on public.codigos_beta (caduca_en);
create index if not exists codigos_beta_usado_idx on public.codigos_beta (usado_en);

-- ---------------------------------------------------------------------
-- 3. RPC admin-only para actualizar configuración de registro
-- ---------------------------------------------------------------------
create or replace function public.actualizar_config_registro(p_registro_normal_abierto boolean)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_valor jsonb;
begin
  if not public.es_admin() then
    raise exception 'Solo el administrador puede cambiar la configuración de registro.';
  end if;
  if p_registro_normal_abierto is null then
    raise exception 'Valor de configuración inválido.';
  end if;

  v_valor := jsonb_build_object('registro_normal_abierto', p_registro_normal_abierto);

  insert into public.app_config (clave, valor, actualizado, actualizado_por)
  values ('registro', v_valor, now(), v_uid)
  on conflict (clave) do update
    set valor = excluded.valor,
        actualizado = now(),
        actualizado_por = v_uid;

  return v_valor;
end;
$$;

revoke all on function public.actualizar_config_registro(boolean) from public;
revoke all on function public.actualizar_config_registro(boolean) from anon;
grant execute on function public.actualizar_config_registro(boolean) to authenticated;

-- ---------------------------------------------------------------------
-- 4. Lectura estado de registro (público mínimo: solo indicador apertura)
-- ---------------------------------------------------------------------
create or replace function public.estado_registro()
returns jsonb
language sql
security definer
set search_path = public
stable
as $$
  select jsonb_build_object(
    'registro_normal_abierto',
    coalesce(
      (
        select case
          when jsonb_typeof(valor->'registro_normal_abierto') = 'boolean'
            then (valor->>'registro_normal_abierto')::boolean
          else false
        end
        from public.app_config
        where clave = 'registro'
        limit 1
      ),
      false
    )
  );
$$;

revoke all on function public.estado_registro() from public;
grant execute on function public.estado_registro() to anon;
grant execute on function public.estado_registro() to authenticated;

-- ---------------------------------------------------------------------
-- 5. Activación beta interna server-only
--    Recibe SOLO el hash calculado por el servidor (Edge Function) con
--    pepper privado. No acepta códigos en claro ni secreto legacy.
--    Atómica: marca código usado y activa beta en la misma transacción.
-- ---------------------------------------------------------------------
create or replace function public.activar_beta_registro(
  p_usuario uuid,
  p_codigo_hash text,
  p_ahora timestamptz default now()
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_codigo public.codigos_beta%rowtype;
  v_inicio date := (p_ahora at time zone 'utc')::date;
  v_expira date;
  v_etq text;
begin
  if p_usuario is null then
    raise exception 'Usuario inválido.';
  end if;
  if coalesce(trim(p_codigo_hash), '') = '' then
    raise exception 'Código inválido.';
  end if;
  if not exists (select 1 from public.perfiles where id = p_usuario) then
    raise exception 'No existe el perfil del usuario.';
  end if;

  select *
    into v_codigo
    from public.codigos_beta
   where codigo_hash = trim(p_codigo_hash)
   for update;

  if not found then
    raise exception 'El código beta no es válido.';
  end if;
  if v_codigo.revocado_en is not null then
    raise exception 'El código beta no es válido.';
  end if;
  if v_codigo.usado_en is not null then
    raise exception 'El código beta ya ha sido utilizado.';
  end if;
  if v_codigo.caduca_en <= p_ahora then
    raise exception 'El código beta ha caducado.';
  end if;

  v_expira := case when v_codigo.dias > 0 then v_inicio + v_codigo.dias else null end;
  v_etq := case
    when coalesce(trim(v_codigo.etiqueta), '') <> '' then trim(v_codigo.etiqueta)
    when v_codigo.dias = 0   then 'Sin límite'
    when v_codigo.dias = 1   then '1 día'
    when v_codigo.dias = 7   then '1 semana'
    when v_codigo.dias = 14  then '2 semanas'
    when v_codigo.dias = 30  then '1 mes'
    when v_codigo.dias = 90  then '3 meses'
    when v_codigo.dias = 180 then '6 meses'
    when v_codigo.dias = 365 then '1 año'
    else v_codigo.dias || ' días'
  end;

  update public.codigos_beta
     set usado_en = p_ahora,
         usado_por = p_usuario
   where id = v_codigo.id
     and usado_en is null;

  if not found then
    raise exception 'El código beta ya ha sido utilizado.';
  end if;

  perform set_config('dantal.canje', 'si', true);

  update public.perfiles
     set beta          = true,
         beta_inicio   = v_inicio,
         beta_expira   = v_expira,
         beta_etiqueta = v_etq,
         actualizado   = now()
   where id = p_usuario;

  if not found then
    raise exception 'No se pudo activar la beta del perfil.';
  end if;

  return jsonb_build_object(
    'ok', true,
    'dias', v_codigo.dias,
    'expira', v_expira,
    'etiqueta', v_etq,
    'codigo_id', v_codigo.id
  );
end;
$$;

revoke all on function public.activar_beta_registro(uuid, text, timestamptz) from public;
revoke all on function public.activar_beta_registro(uuid, text, timestamptz) from anon;
revoke all on function public.activar_beta_registro(uuid, text, timestamptz) from authenticated;
grant execute on function public.activar_beta_registro(uuid, text, timestamptz) to service_role;

-- ---------------------------------------------------------------------
-- 6. RPC admin-only para registrar metadatos de código generado en servidor
--    El Edge Function genera el código aleatorio y su hash con pepper;
--    esta RPC solo persiste el hash/metadatos. No recibe ni devuelve el
--    código en claro. Solo admin autenticado (vía Edge Function con JWT admin
--    o llamada admin directa) puede usarla; además puede restringirse en
--    despliegue. Por defecto se concede a authenticated y exige es_admin().
-- ---------------------------------------------------------------------
create or replace function public.registrar_codigo_beta(
  p_codigo_hash text,
  p_dias int,
  p_etiqueta text default null,
  p_caduca_en timestamptz default null,
  p_nota text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_id uuid;
  v_dias int;
  v_caduca timestamptz;
  v_etq text;
begin
  if not public.es_admin() then
    raise exception 'Solo el administrador puede generar códigos beta.';
  end if;
  if coalesce(trim(p_codigo_hash), '') = '' then
    raise exception 'Hash de código inválido.';
  end if;
  v_dias := greatest(0, least(3650, coalesce(p_dias, 0)));
  v_caduca := coalesce(p_caduca_en, now() + interval '30 days');
  if v_caduca <= now() then
    raise exception 'La caducidad del código debe ser futura.';
  end if;
  v_etq := coalesce(nullif(trim(p_etiqueta), ''), case
    when v_dias = 0 then 'Sin límite'
    when v_dias = 1 then '1 día'
    when v_dias = 7 then '1 semana'
    when v_dias = 14 then '2 semanas'
    when v_dias = 30 then '1 mes'
    when v_dias = 90 then '3 meses'
    when v_dias = 180 then '6 meses'
    when v_dias = 365 then '1 año'
    else v_dias || ' días'
  end);

  insert into public.codigos_beta (codigo_hash, dias, etiqueta, caduca_en, creado_por, nota)
  values (trim(p_codigo_hash), v_dias, v_etq, v_caduca, v_uid, nullif(trim(p_nota), ''))
  returning id into v_id;

  return jsonb_build_object(
    'ok', true,
    'id', v_id,
    'dias', v_dias,
    'etiqueta', v_etq,
    'caduca_en', v_caduca
  );
end;
$$;

revoke all on function public.registrar_codigo_beta(text, int, text, timestamptz, text) from public;
revoke all on function public.registrar_codigo_beta(text, int, text, timestamptz, text) from anon;
grant execute on function public.registrar_codigo_beta(text, int, text, timestamptz, text) to authenticated;

-- ---------------------------------------------------------------------
-- 7. Límite de solicitudes repetidas (registro/canje) server-only
--    Ventana fija por clave. La clave llega ya anonimizada desde la Edge
--    Function (hash de IP/correo/usuario); no se guardan datos personales.
--    Solo service_role puede leer o consumir límites.
-- ---------------------------------------------------------------------
create table if not exists public.limites_api (
  clave text primary key,
  ventana_inicio timestamptz not null default now(),
  contador int not null default 0,
  actualizado timestamptz not null default now()
);

comment on table public.limites_api is
  'Contadores de límite por clave anonimizada. Uso interno service_role.';

alter table public.limites_api enable row level security;

revoke all on public.limites_api from anon;
revoke all on public.limites_api from authenticated;

create index if not exists limites_api_actualizado_idx on public.limites_api (actualizado);

create or replace function public.consumir_limite(
  p_clave text,
  p_maximo int default 10,
  p_ventana_segundos int default 600
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_clave text := trim(coalesce(p_clave, ''));
  v_maximo int := greatest(1, least(coalesce(p_maximo, 10), 100000));
  v_ventana int := greatest(1, least(coalesce(p_ventana_segundos, 600), 604800));
  v_contador int;
begin
  if v_clave = '' then
    raise exception 'Clave de límite inválida.';
  end if;

  insert into public.limites_api as l (clave, ventana_inicio, contador, actualizado)
  values (v_clave, now(), 1, now())
  on conflict (clave) do update
    set contador = case
          when l.ventana_inicio <= now() - make_interval(secs => v_ventana) then 1
          else l.contador + 1
        end,
        ventana_inicio = case
          when l.ventana_inicio <= now() - make_interval(secs => v_ventana) then now()
          else l.ventana_inicio
        end,
        actualizado = now()
  returning l.contador into v_contador;

  -- Limpieza oportunista de ventanas antiguas (no afecta a la decisión).
  if random() < 0.02 then
    delete from public.limites_api where actualizado < now() - interval '7 days';
  end if;

  return jsonb_build_object(
    'permitido', v_contador <= v_maximo,
    'contador', v_contador,
    'maximo', v_maximo,
    'ventana_segundos', v_ventana
  );
end;
$$;

comment on function public.consumir_limite(text, int, int) is
  'Consume una unidad de la ventana fija indicada. Solo service_role.';

revoke all on function public.consumir_limite(text, int, int) from public;
revoke all on function public.consumir_limite(text, int, int) from anon;
revoke all on function public.consumir_limite(text, int, int) from authenticated;
grant execute on function public.consumir_limite(text, int, int) to service_role;

-- ---------------------------------------------------------------------
-- 8. Privilegios mínimos de service_role (servidor / Edge Functions)
--    Las Edge Functions usan la clave service_role para:
--      · comprobar perfiles.admin (generación beta admin-only)
--      · leer app_config (registro normal abierto/cerrado)
--      · validar el hash del código beta antes de activarlo
--    Sin estos SELECT, PostgREST devuelve 42501 y el flujo falla de forma
--    segura pero inoperante. No se conceden escrituras: las mutaciones van
--    por RPCs SECURITY DEFINER con permisos del propietario.
-- ---------------------------------------------------------------------
grant select on public.perfiles     to service_role;
grant select on public.app_config   to service_role;
grant select on public.codigos_beta to service_role;
grant select on public.limites_api  to service_role;

-- =====================================================================
-- Fin de migración. No se han modificado funciones/policies existentes.
-- =====================================================================