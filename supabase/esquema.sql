-- =====================================================================
-- MiEntrenamiento · Esquema de base de datos para Supabase
-- ---------------------------------------------------------------------
-- Pega TODO este archivo en el editor SQL de Supabase y pulsa "Run".
-- Se puede ejecutar más de una vez sin problema (usa IF NOT EXISTS).
--
-- Crea:
--   · perfiles  → datos públicos de cada cuenta (nombre, beta, plan...)
--   · datos     → el contenido de la app de cada usuario (sincronización)
--   · permisos  → cada uno solo ve lo suyo; el dueño ve y gestiona a todos
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Tabla de perfiles
-- ---------------------------------------------------------------------
create table if not exists public.perfiles (
  id             uuid primary key references auth.users(id) on delete cascade,
  nombre         text not null default 'Sin nombre',
  correo         text,
  avatar         text default '🙂',
  color          int  not null default 0,
  admin          boolean not null default false,
  beta           boolean not null default false,
  beta_etiqueta  text,
  beta_inicio    date,
  beta_expira    date,                       -- vacío = sin límite
  plan           text not null default 'gratis',   -- gratis | premium
  premium_hasta  timestamptz,
  politica_version     text,                       -- aceptación al registrarse (ver esquema-politica-registro.sql)
  politica_aceptada_en timestamptz,
  creado         timestamptz not null default now(),
  actualizado    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2. Tabla de datos (el contenido de la app de cada usuario)
-- ---------------------------------------------------------------------
create table if not exists public.datos (
  usuario     uuid primary key references auth.users(id) on delete cascade,
  contenido   jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now(),
  revision    bigint not null default 0   -- control de revisión 2.81 (ver esquema-revision-datos.sql)
);

-- ---------------------------------------------------------------------
-- 3. Al crear una cuenta, se crea su perfil automáticamente.
--    La PRIMERA cuenta que se registre pasa a ser administradora (dueño).
-- ---------------------------------------------------------------------
create or replace function public.nuevo_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfiles (id, nombre, correo, admin)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'nombre', 'Sin nombre'),
    new.email,
    not exists (select 1 from public.perfiles where admin)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists al_crear_usuario on auth.users;
create trigger al_crear_usuario
  after insert on auth.users
  for each row execute function public.nuevo_perfil();

-- ---------------------------------------------------------------------
-- 4. ¿El que hace la petición es administrador? (evita recursión en RLS)
-- ---------------------------------------------------------------------
create or replace function public.es_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select coalesce((select admin from public.perfiles where id = auth.uid()), false);
$$;

-- ---------------------------------------------------------------------
-- 5. Un usuario normal no puede cambiarse a sí mismo admin, beta ni plan.
--    Solo el administrador puede tocar esos campos.
-- ---------------------------------------------------------------------
create or replace function public.proteger_campos()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Un usuario normal no puede tocar estos campos... salvo que lo haga la
  -- función de canje de código beta (que marca «dantal.canje = si»).
  if not public.es_admin()
     and coalesce(current_setting('dantal.canje', true), '') <> 'si' then
    new.admin         := old.admin;
    new.plan          := old.plan;
    new.premium_hasta := old.premium_hasta;
    new.beta          := old.beta;
    new.beta_etiqueta := old.beta_etiqueta;
    new.beta_inicio   := old.beta_inicio;
    new.beta_expira   := old.beta_expira;
    new.politica_version     := old.politica_version;
    new.politica_aceptada_en := old.politica_aceptada_en;
  end if;
  new.actualizado := now();
  return new;
end;
$$;

drop trigger if exists proteger_campos on public.perfiles;
create trigger proteger_campos
  before update on public.perfiles
  for each row execute function public.proteger_campos();

-- ---------------------------------------------------------------------
-- 6. Seguridad por filas (RLS)
-- ---------------------------------------------------------------------
alter table public.perfiles enable row level security;
alter table public.datos    enable row level security;

-- Perfiles: cada uno ve y edita el suyo
drop policy if exists "perfil propio - leer"      on public.perfiles;
drop policy if exists "perfil propio - actualizar" on public.perfiles;
create policy "perfil propio - leer"
  on public.perfiles for select
  using (auth.uid() = id);
create policy "perfil propio - actualizar"
  on public.perfiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Perfiles: el administrador ve y edita todos
drop policy if exists "perfiles - admin lee"       on public.perfiles;
drop policy if exists "perfiles - admin actualiza" on public.perfiles;
create policy "perfiles - admin lee"
  on public.perfiles for select
  using (public.es_admin());
create policy "perfiles - admin actualiza"
  on public.perfiles for update
  using (public.es_admin())
  with check (public.es_admin());

-- Datos: solo el dueño de esos datos
drop policy if exists "datos propios" on public.datos;
create policy "datos propios"
  on public.datos for all
  using (auth.uid() = usuario)
  with check (auth.uid() = usuario);

-- ---------------------------------------------------------------------
-- 7. Permisos de acceso para las cuentas registradas
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
revoke all on public.perfiles from anon;
revoke all on public.datos    from anon;
grant select, insert, update, delete on public.perfiles to authenticated;
grant select, insert, update, delete on public.datos    to authenticated;

-- ---------------------------------------------------------------------
-- 8. Índices útiles
-- ---------------------------------------------------------------------
create index if not exists perfiles_beta_expira_idx on public.perfiles (beta_expira);
create index if not exists perfiles_admin_idx       on public.perfiles (admin);

-- ---------------------------------------------------------------------
-- 9. Canjear un código de invitación beta (lo llama la app del tester).
--    El servidor comprueba la firma del código y, si es válida, le pone
--    la fecha de fin en SU perfil. Así el tester no puede inventarse el
--    acceso: la base de datos solo lo concede con un código correcto.
-- ---------------------------------------------------------------------
create or replace function public.canjear_beta(p_codigo text)
returns json
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_alpha  text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_limpio text;
  v_m      text[];
  v_dias   int;
  v_token  text;
  v_check  text;
  v_hash   bytea;
  v_calc   text := '';
  i        int;
  v_uid    uuid := auth.uid();
  v_inicio date := current_date;
  v_expira date;
  v_etq    text;
begin
  if v_uid is null then
    raise exception 'Tienes que iniciar sesión.';
  end if;

  v_limpio := upper(coalesce(p_codigo, ''));
  v_limpio := regexp_replace(v_limpio, '[^0-9A-Z]+', '-', 'g');
  v_limpio := regexp_replace(v_limpio, '-{2,}', '-', 'g');
  v_limpio := trim(both '-' from v_limpio);

  v_m := regexp_match(v_limpio, '^DTB-([0-9A-Z]{3})-([0-9A-Z]{8})-([0-9A-Z]{4})$');
  if v_m is null then
    raise exception 'El código no tiene el formato correcto. Debe ser parecido a DTB-030-XXXXXXXX-XXXX.';
  end if;

  -- Días en base 36.
  v_dias := 0;
  for i in 1..length(v_m[1]) loop
    v_dias := v_dias * 36 + (position(substr(v_m[1], i, 1) in '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ') - 1);
  end loop;
  v_token := v_m[2];
  v_check := v_m[3];

  -- Firma: SHA-256 de «secreto|dias36|token» y los 4 primeros bytes.
  v_hash := digest(convert_to('dantal-beta-v1|' || v_m[1] || '|' || v_token, 'UTF8'), 'sha256');
  for i in 0..3 loop
    v_calc := v_calc || substr(v_alpha, (get_byte(v_hash, i) % 32) + 1, 1);
  end loop;

  if v_calc <> v_check then
    raise exception 'Ese código no es válido. Revisa que esté completo y bien copiado.';
  end if;

  v_expira := case when v_dias > 0 then v_inicio + v_dias else null end;
  v_etq := case
    when v_dias = 0   then 'Sin límite'
    when v_dias = 1   then '1 día'
    when v_dias = 7   then '1 semana'
    when v_dias = 14  then '2 semanas'
    when v_dias = 21  then '3 semanas'
    when v_dias = 30  then '1 mes'
    when v_dias = 60  then '2 meses'
    when v_dias = 90  then '3 meses'
    when v_dias = 180 then '6 meses'
    when v_dias = 365 then '1 año'
    else v_dias || ' días'
  end;

  -- Autoriza a esta transacción a tocar los campos beta.
  perform set_config('dantal.canje', 'si', true);

  update public.perfiles
     set beta          = true,
         beta_inicio   = v_inicio,
         beta_expira   = v_expira,
         beta_etiqueta = v_etq
   where id = v_uid;

  return json_build_object('ok', true, 'dias', v_dias, 'expira', v_expira, 'etiqueta', v_etq);
end;
$$;

grant execute on function public.canjear_beta(text) to authenticated;

-- ---------------------------------------------------------------------
-- 10. Ping: mantiene despierto el proyecto (evita la pausa por inactividad).
--     Lo llama una tarea programada (cron-job.org) a diario. Cualquier
--     visita a la API cuenta como actividad; con esto sobra.
-- ---------------------------------------------------------------------
create or replace function public.ping()
returns json
language sql
security definer
set search_path = public
as $$
  select json_build_object('ok', true, 'hora', now());
$$;

grant execute on function public.ping() to anon, authenticated;

-- ---------------------------------------------------------------------
-- 11. Borrado de cuenta (derecho al olvido, RGPD).
--     Lo llama el usuario autenticado desde Ajustes → Privacidad.
--     Es SECURITY DEFINER para poder borrar también la fila de auth.users,
--     pero solo actúa sobre auth.uid(): nadie puede borrar a otro usuario.
--     Nunca se expone la clave service_role en la app.
-- ---------------------------------------------------------------------
create or replace function public.borrar_mi_cuenta()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Debes iniciar sesion para borrar tu cuenta.';
  end if;
  delete from public.datos    where usuario = uid;
  delete from public.perfiles where id     = uid;
  delete from auth.users      where id     = uid;
end;
$$;

revoke all on function public.borrar_mi_cuenta() from public;
grant execute on function public.borrar_mi_cuenta() to authenticated;

-- ---------------------------------------------------------------------
-- 12. Avisos globales de la app (gestión de contenidos del dueño).
--     Cualquier usuario, con o sin cuenta, puede LEER los avisos activos (2.72); solo
--     el administrador puede escribirlos. Es gratis y no necesita CMS externo.
-- ---------------------------------------------------------------------
create table if not exists public.avisos (
  id       text primary key,
  titulo   text not null,
  texto    text not null,
  activo   boolean not null default true,
  orden    int not null default 0,
  actualizado timestamptz not null default now(),
  autor    uuid references auth.users(id) on delete set null
);

alter table public.avisos enable row level security;

drop policy if exists "avisos - leer activos" on public.avisos;
drop policy if exists "avisos - admin escribe" on public.avisos;
create policy "avisos - leer activos"
  on public.avisos for select
  to anon, authenticated
  using (activo);
create policy "avisos - admin escribe"
  on public.avisos for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

revoke all on public.avisos from anon;
grant select on public.avisos to anon;
grant select, insert, update, delete on public.avisos to authenticated;

-- ---------------------------------------------------------------------
-- 13. Catálogos globales del panel de administración.
--     Ver archivo `esquema-admin.sql` para la explicación completa.
-- ---------------------------------------------------------------------
create table if not exists public.catalogos (
  tipo        text not null check (tipo in ('ejercicio', 'alimento', 'rutina')),
  id          text not null,
  datos       jsonb not null default '{}'::jsonb,
  activo      boolean not null default true,
  orden       int not null default 0,
  actualizado timestamptz not null default now(),
  autor       uuid references auth.users(id) on delete set null,
  primary key (tipo, id)
);

alter table public.catalogos enable row level security;

drop policy if exists "catalogos - leer activos" on public.catalogos;
create policy "catalogos - leer activos"
  on public.catalogos for select
  to anon, authenticated
  using (activo);

drop policy if exists "catalogos - admin escribe" on public.catalogos;
create policy "catalogos - admin escribe"
  on public.catalogos for all
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

revoke all on public.catalogos from anon;
grant select on public.catalogos to anon;
grant select, insert, update, delete on public.catalogos to authenticated;

create index if not exists catalogos_tipo_orden_idx on public.catalogos (tipo, orden, id);

-- ---------------------------------------------------------------------
-- 14. Borrar cuentas desde el panel del dueño (solo administrador).
-- ---------------------------------------------------------------------
create or replace function public.borrar_usuario_admin(p_id uuid)
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if not public.es_admin() then
    raise exception 'Solo el administrador puede borrar cuentas.';
  end if;
  if p_id is null or p_id = auth.uid() then
    raise exception 'No puedes borrar tu propia cuenta desde aquí.';
  end if;
  if not exists (select 1 from public.perfiles where id = p_id) then
    raise exception 'No existe esa cuenta.';
  end if;

  delete from public.datos    where usuario = p_id;
  delete from public.perfiles where id     = p_id;
  delete from auth.users      where id     = p_id;
end;
$$;

revoke all on function public.borrar_usuario_admin(uuid) from public;
grant execute on function public.borrar_usuario_admin(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- Google Health (paso 4): tablas privadas de la conexión. En el
-- proyecto ya creado se ejecuta supabase/esquema-google-health.sql;
-- aquí va lo mismo para instalaciones nuevas.
-- ---------------------------------------------------------------------
-- Conexión de cada cuenta con Google Health (una por usuario).
create table if not exists public.google_health_conexiones (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  -- Refresh token cifrado (formato v1.<iv>.<cifrado>, base64url).
  refresh_token_cifrado text not null,
  -- Permisos concedidos por la persona en Google (scopes, separados
  -- por espacios). Puede ser parcial: el consentimiento es granular.
  permisos text not null default '',
  -- conectada | caducada (refresh token rechazado: hay que reconectar)
  estado text not null default 'conectada',
  conectado_en timestamptz not null default now(),
  ultima_sincronizacion timestamptz,
  ultimo_error text,
  actualizado_en timestamptz not null default now()
);

-- Alineación de una instalación anterior (2026-12-26): en el proyecto
-- ya existía google_health_conexiones con otro esquema (columnas
-- access_token_cifrado, access_expira_en y scopes, de un intento
-- anterior) y el «create table if not exists» no la tocó, así que le
-- faltaban columnas que la función usa. Se añaden sin borrar nada:
-- las tablas y columnas anteriores (google_health_estados,
-- google_health_lecturas, access_token_cifrado, scopes, etc.) se
-- conservan intactas, con sus datos si los hubiera.
alter table public.google_health_conexiones
  add column if not exists permisos text not null default '',
  add column if not exists estado text not null default 'conectada',
  add column if not exists conectado_en timestamptz not null default now(),
  add column if not exists ultima_sincronizacion timestamptz,
  add column if not exists ultimo_error text,
  add column if not exists actualizado_en timestamptz not null default now();

-- Tipos de una instalación anterior (2026-12-26): «permisos» ya
-- existía como text[] en la tabla anterior, así que el «add column
-- if not exists» no lo cambió y el upsert de la función (que envía
-- los scopes como texto separado por espacios) fallaba con 22P02
-- «malformed array literal» al guardar la conexión, tras intercambiar
-- bien el código con Google. Se convierte a text sin borrar datos
-- (array -> scopes separados por espacios) y se alinean igual las
-- demás columnas que usa la función si un tipo incompatible pudiera
-- romper el upsert. Idempotente: si el tipo ya es el correcto, no
-- hace nada.
do $$
declare
  col record;
  tipo text;
begin
  -- Columnas de texto que la función rellena con texto.
  for col in
    select * from (values
      ('permisos', '''''', true),
      ('estado', '''conectada''', true),
      ('ultimo_error', null, false),
      ('refresh_token_cifrado', null, true)
    ) as t(nombre, defecto, obligatorio)
  loop
    select data_type into tipo from information_schema.columns
    where table_schema = 'public'
      and table_name = 'google_health_conexiones'
      and column_name = col.nombre;
    if tipo is not null and tipo <> 'text' then
      execute format(
        'alter table public.google_health_conexiones alter column %I drop default',
        col.nombre);
      if tipo = 'ARRAY' then
        execute format(
          'alter table public.google_health_conexiones alter column %I type text using array_to_string(%I, '' '')',
          col.nombre, col.nombre);
      else
        execute format(
          'alter table public.google_health_conexiones alter column %I type text using %I::text',
          col.nombre, col.nombre);
      end if;
    end if;
    if tipo is not null then
      if col.defecto is not null then
        execute format(
          'alter table public.google_health_conexiones alter column %I set default %s',
          col.nombre, col.defecto);
        execute format(
          'update public.google_health_conexiones set %I = %s where %I is null',
          col.nombre, col.defecto, col.nombre);
      end if;
      if col.obligatorio and col.defecto is not null then
        execute format(
          'alter table public.google_health_conexiones alter column %I set not null',
          col.nombre);
      end if;
    end if;
  end loop;

  -- Columnas de fecha que la función rellena con timestamptz (ISO).
  for col in
    select * from (values
      ('conectado_en', true),
      ('ultima_sincronizacion', false),
      ('actualizado_en', true)
    ) as t(nombre, obligatorio)
  loop
    select data_type into tipo from information_schema.columns
    where table_schema = 'public'
      and table_name = 'google_health_conexiones'
      and column_name = col.nombre;
    if tipo is not null and tipo <> 'timestamp with time zone' then
      execute format(
        'alter table public.google_health_conexiones alter column %I drop default',
        col.nombre);
      execute format(
        'alter table public.google_health_conexiones alter column %I type timestamptz using %I::timestamptz',
        col.nombre, col.nombre);
    end if;
    if tipo is not null and col.obligatorio then
      execute format(
        'alter table public.google_health_conexiones alter column %I set default now()',
        col.nombre);
      execute format(
        'update public.google_health_conexiones set %I = now() where %I is null',
        col.nombre, col.nombre);
      execute format(
        'alter table public.google_health_conexiones alter column %I set not null',
        col.nombre);
    end if;
  end loop;
end $$;

-- Columnas del esquema anterior que la función actual no rellena: si
-- existieran como NOT NULL sin defecto, el upsert de la conexión
-- fallaría. Se les quita el NOT NULL solo si existen; no se borra
-- ninguna columna ni ningún dato.
do $$
declare
  columna text;
begin
  foreach columna in array array['access_token_cifrado', 'access_expira_en', 'scopes'] loop
    if exists (
      select 1 from information_schema.columns
      where table_schema = 'public'
        and table_name = 'google_health_conexiones'
        and column_name = columna
    ) then
      execute format(
        'alter table public.google_health_conexiones alter column %I drop not null',
        columna
      );
    end if;
  end loop;
end $$;

-- Estados OAuth en curso (conectar): hash del estado, verificador PKCE
-- cifrado y retorno permitido. Caducan a los 10 minutos y se consumen
-- una sola vez (la función borra la fila al usarla en el callback).
create table if not exists public.google_health_estados_oauth (
  estado_hash text primary key,
  usuario_id uuid not null references auth.users (id) on delete cascade,
  verificador_cifrado text not null,
  retorno text not null,
  creado_en timestamptz not null default now(),
  caduca_en timestamptz not null
);

create index if not exists google_health_estados_usuario_idx
  on public.google_health_estados_oauth (usuario_id);

-- Sin acceso desde el cliente: RLS activado y sin políticas, y sin
-- permisos de tabla para anon/authenticated. Solo service_role (la
-- Edge Function) puede leer y escribir.
alter table public.google_health_conexiones enable row level security;
alter table public.google_health_estados_oauth enable row level security;

revoke all on table public.google_health_conexiones from public, anon, authenticated;
revoke all on table public.google_health_estados_oauth from public, anon, authenticated;

grant select, insert, update, delete on table public.google_health_conexiones to service_role;
grant select, insert, update, delete on table public.google_health_estados_oauth to service_role;


-- ---------------------------------------------------------------------
-- Control de revisión al guardar datos (2.81, P0-1 versión simple).
-- Mismo contenido que esquema-revision-datos.sql, para instalaciones
-- nuevas. La app exige la revisión leída al escribir; si otro
-- dispositivo escribió en el mismo instante, el servidor no pisa nada.
-- ---------------------------------------------------------------------
-- 1. Columna de revisión: empieza en 0 en las filas que ya existen.
alter table public.datos
  add column if not exists revision bigint not null default 0;

-- 2. Toda escritura directa (cliente antiguo, upsert sin revisión) sube
--    la revisión. La RPC la sube ella misma a old+1, así que el
--    disparador solo actúa cuando la escritura no la movió.
create or replace function public.datos_incrementar_revision()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.revision <= old.revision then
    new.revision := old.revision + 1;
  end if;
  return new;
end;
$$;

drop trigger if exists datos_revision_al_actualizar on public.datos;
create trigger datos_revision_al_actualizar
  before update on public.datos
  for each row execute function public.datos_incrementar_revision();

-- 3. Guardado condicional: solo escribe si la revisión sigue siendo la
--    leída. p_revision_esperada null = «no había fila al leer»: solo
--    inserta si sigue sin haberla. En conflicto devuelve la copia actual
--    sin haber escrito nada. Cada cuenta solo puede tocar su fila
--    (auth.uid() y la RLS existente de `datos`).
create or replace function public.guardar_datos_revision(
  p_contenido jsonb,
  p_revision_esperada bigint
)
returns table (estado text, revision bigint, contenido jsonb, actualizado timestamptz)
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_fila public.datos%rowtype;
begin
  if v_uid is null then
    raise exception 'Tienes que iniciar sesión.';
  end if;
  if p_contenido is null or jsonb_typeof(p_contenido) <> 'object' then
    raise exception 'El contenido a guardar no es válido.';
  end if;

  if p_revision_esperada is null then
    insert into public.datos (usuario, contenido, actualizado, revision)
    values (v_uid, p_contenido, now(), 1)
    on conflict (usuario) do nothing
    returning * into v_fila;
    if found then
      return query select 'ok'::text, v_fila.revision, v_fila.contenido, v_fila.actualizado;
      return;
    end if;
  else
    update public.datos d
       set contenido = p_contenido,
           actualizado = now(),
           revision = d.revision + 1
     where d.usuario = v_uid
       and d.revision = p_revision_esperada
    returning * into v_fila;
    if found then
      return query select 'ok'::text, v_fila.revision, v_fila.contenido, v_fila.actualizado;
      return;
    end if;
  end if;

  -- Conflicto: otro dispositivo escribió antes. No se ha pisado nada.
  select * into v_fila from public.datos where usuario = v_uid;
  if found then
    return query select 'conflicto'::text, v_fila.revision, v_fila.contenido, v_fila.actualizado;
  else
    return query select 'conflicto'::text, null::bigint, null::jsonb, null::timestamptz;
  end if;
end;
$$;

revoke all on function public.guardar_datos_revision(jsonb, bigint) from public, anon;
grant execute on function public.guardar_datos_revision(jsonb, bigint) to authenticated;

-- =====================================================================
-- ¡Listo! Deberías ver "Success. No rows returned".
-- =====================================================================

-- =====================================================================
-- Conflictos persistidos (P0-1 Fase 3): mismo contenido idempotente
-- que supabase/esquema-conflictos-sync.sql, para instalaciones nuevas.
-- =====================================================================
-- =====================================================================
-- DanTal · Conflictos de sincronización persistidos (P0-1 Fase 3)
-- ---------------------------------------------------------------------
-- Pega ESTE archivo en Supabase → SQL Editor → New query → Run.
-- Es incremental e idempotente: se puede ejecutar más de una vez.
-- ORDEN: ejecutar este SQL ANTES de publicar la versión que lo usa.
-- La app nueva cae sola al comportamiento anterior (conflicto solo en
-- el dispositivo) si estas funciones aún no existen, así que nadie
-- queda bloqueado si se publica antes por error; la persistencia en
-- servidor empieza en cuanto se ejecuta el SQL.
--
-- Problema que cierra: hasta la 2.86, un conflicto entre dispositivos
-- solo quedaba guardado en el navegador del dispositivo que lo
-- detectó. Si ese dispositivo se perdía, se borraban sus datos o se
-- abría la cuenta en otro móvil, el aviso desaparecía y la copia
-- local en conflicto podía perderse sin que el usuario eligiera.
-- Ahora el conflicto (copia de este dispositivo, copia de la nube,
-- campos que chocan y revisión remota) queda guardado en el servidor,
-- asociado a la cuenta, y cualquier dispositivo de la cuenta lo
-- recupera al abrir y ve el mismo aviso de siempre para elegir.
--
-- Privacidad: la tabla guarda una copia extra de los datos del propio
-- usuario SOLO mientras el conflicto está pendiente. Al resolverlo,
-- la fila se borra en la misma operación. Cada cuenta solo puede ver
-- y tocar sus filas (auth.uid() en cada función y RLS en la tabla).
-- Al borrar la cuenta, las filas se borran en cascada.
--
-- Vuelta atrás (si hiciera falta): ejecutar
--   drop function if exists public.guardar_conflicto_sync(text, jsonb, jsonb, jsonb, bigint);
--   drop function if exists public.listar_conflictos_sync();
--   drop function if exists public.resolver_conflicto_sync(uuid, text, jsonb);
--   drop function if exists public.borrar_conflicto_sync(uuid);
--   drop table if exists public.conflictos_sync;
-- Sin estas funciones la app vuelve sola al conflicto solo local de la
-- 2.86. No se pierde ningún dato de usuario: `datos` no se toca salvo
-- en la resolución explícita que el usuario elige en la app.
-- =====================================================================

-- 1. Tabla de conflictos pendientes: una fila por conflicto y cuenta.
--    `clave` es la huella determinista que calcula la app a partir de
--    las dos copias: reintentar el guardado no duplica filas.
create table if not exists public.conflictos_sync (
  id              uuid primary key default gen_random_uuid(),
  usuario         uuid not null references auth.users(id) on delete cascade,
  clave           text not null,
  contenido_local jsonb not null,
  contenido_remoto jsonb not null,
  campos          jsonb not null default '[]'::jsonb,
  revision_remota bigint,
  estado          text not null default 'pendiente'
                  check (estado in ('pendiente', 'resuelto')),
  creado          timestamptz not null default now(),
  actualizado     timestamptz not null default now(),
  unique (usuario, clave)
);

create index if not exists conflictos_sync_usuario_estado_idx
  on public.conflictos_sync (usuario, estado);

-- 2. RLS: cada cuenta solo ve y toca sus conflictos. Las funciones de
--    abajo son la vía normal; la política protege también el acceso
--    directo a la tabla con la clave publicable.
alter table public.conflictos_sync enable row level security;

drop policy if exists "conflictos propios" on public.conflictos_sync;
create policy "conflictos propios"
  on public.conflictos_sync for all
  to authenticated
  using (auth.uid() = usuario)
  with check (auth.uid() = usuario);

revoke all on public.conflictos_sync from public, anon;
grant select, insert, update, delete on public.conflictos_sync to authenticated;

-- 3. Guardar (o actualizar) un conflicto pendiente de la cuenta.
--    Idempotente por (usuario, clave): el mismo conflicto reintentado
--    actualiza la misma fila, nunca crea duplicados.
create or replace function public.guardar_conflicto_sync(
  p_clave text,
  p_local jsonb,
  p_remoto jsonb,
  p_campos jsonb,
  p_revision_remota bigint
)
returns table (id uuid, estado text, actualizado timestamptz)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Tienes que iniciar sesión.';
  end if;
  if p_clave is null or length(p_clave) < 8 or length(p_clave) > 128 then
    raise exception 'La clave del conflicto no es válida.';
  end if;
  if p_local is null or jsonb_typeof(p_local) <> 'object'
     or p_remoto is null or jsonb_typeof(p_remoto) <> 'object' then
    raise exception 'Las copias del conflicto no son válidas.';
  end if;
  if p_campos is not null and jsonb_typeof(p_campos) <> 'array' then
    raise exception 'Los campos del conflicto no son válidos.';
  end if;
  -- Techo de tamaño: un conflicto guarda dos copias de los datos del
  -- usuario (sin fotos, que nunca suben). 32 MB es muy por encima de
  -- cualquier cuenta real y evita abusos de almacenamiento.
  if pg_column_size(p_local) > 33554432 or pg_column_size(p_remoto) > 33554432 then
    raise exception 'Las copias del conflicto son demasiado grandes.';
  end if;

  return query
  insert into public.conflictos_sync as c
    (usuario, clave, contenido_local, contenido_remoto, campos, revision_remota, estado, actualizado)
  values
    (v_uid, p_clave, p_local, p_remoto, coalesce(p_campos, '[]'::jsonb), p_revision_remota, 'pendiente', now())
  on conflict (usuario, clave) do update
    set contenido_local = excluded.contenido_local,
        contenido_remoto = excluded.contenido_remoto,
        campos = excluded.campos,
        revision_remota = excluded.revision_remota,
        estado = 'pendiente',
        actualizado = now()
  returning c.id, c.estado, c.actualizado;
end;
$$;

-- 4. Listar los conflictos pendientes de la cuenta (recuperación al
--    abrir en cualquier dispositivo).
create or replace function public.listar_conflictos_sync()
returns table (
  id uuid, clave text, contenido_local jsonb, contenido_remoto jsonb,
  campos jsonb, revision_remota bigint, creado timestamptz, actualizado timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Tienes que iniciar sesión.';
  end if;
  return query
  select c.id, c.clave, c.contenido_local, c.contenido_remoto,
         c.campos, c.revision_remota, c.creado, c.actualizado
    from public.conflictos_sync c
   where c.usuario = v_uid and c.estado = 'pendiente'
   order by c.actualizado desc;
end;
$$;

-- 5. Resolver un conflicto de forma atómica: solo escribe en `datos`
--    si la revisión remota sigue siendo la del aviso. Si otro
--    dispositivo escribió después, no pisa nada y devuelve
--    'cambio-remoto' con la copia actual para renovar el aviso.
--    - p_modo 'remoto': se conserva la copia remota guardada (se
--      ignora p_contenido: manda lo que hay en el servidor).
--    - p_modo 'local': se escribe p_contenido, la copia actual de
--      este dispositivo que el usuario ha elegido conservar.
--    Al resolver, la fila del conflicto se borra en la misma
--    operación: no queda copia extra guardada.
create or replace function public.resolver_conflicto_sync(
  p_id uuid,
  p_modo text,
  p_contenido jsonb
)
returns table (estado text, revision bigint, contenido jsonb)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_conf public.conflictos_sync%rowtype;
  v_datos public.datos%rowtype;
  v_elegido jsonb;
  v_hay_datos boolean;
begin
  if v_uid is null then
    raise exception 'Tienes que iniciar sesión.';
  end if;
  if p_modo not in ('local', 'remoto') then
    raise exception 'El modo de resolución no es válido.';
  end if;
  if p_modo = 'local' and (p_contenido is null or jsonb_typeof(p_contenido) <> 'object') then
    raise exception 'El contenido a conservar no es válido.';
  end if;

  -- Alias y columnas calificadas: la salida RETURNS TABLE también se
  -- llama «estado» y sin calificar Postgres lo ve ambiguo
  -- (column reference "estado" is ambiguous, captura 2026-12-30).
  select c.* into v_conf
    from public.conflictos_sync c
   where c.id = p_id and c.usuario = v_uid and c.estado = 'pendiente'
   for update;
  if not found then
    return query select 'sin-conflicto'::text, null::bigint, null::jsonb;
    return;
  end if;

  select d.* into v_datos from public.datos d where d.usuario = v_uid for update;
  v_hay_datos := found;

  -- La nube cambió desde el aviso: no se descarta ningún lado.
  if (v_conf.revision_remota is null and v_hay_datos)
     or (v_conf.revision_remota is not null and not v_hay_datos)
     or (v_hay_datos and v_datos.revision is distinct from v_conf.revision_remota) then
    return query select 'cambio-remoto'::text,
      case when v_hay_datos then v_datos.revision else null::bigint end,
      case when v_hay_datos then v_datos.contenido else null::jsonb end;
    return;
  end if;

  v_elegido := case when p_modo = 'remoto' then v_conf.contenido_remoto else p_contenido end;

  if v_hay_datos then
    update public.datos d
       set contenido = v_elegido,
           actualizado = now(),
           revision = d.revision + 1
     where d.usuario = v_uid
    returning * into v_datos;
  else
    insert into public.datos (usuario, contenido, actualizado, revision)
    values (v_uid, v_elegido, now(), 1)
    returning * into v_datos;
  end if;

  delete from public.conflictos_sync c where c.id = v_conf.id;

  return query select 'ok'::text, v_datos.revision, v_datos.contenido;
end;
$$;

-- 6. Borrar un conflicto pendiente sin resolver (limpieza cuando el
--    aviso ya no aplica). Solo filas propias.
create or replace function public.borrar_conflicto_sync(p_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_n int;
begin
  if v_uid is null then
    raise exception 'Tienes que iniciar sesión.';
  end if;
  delete from public.conflictos_sync
   where id = p_id and usuario = v_uid;
  get diagnostics v_n = row_count;
  return v_n > 0;
end;
$$;

revoke all on function public.guardar_conflicto_sync(text, jsonb, jsonb, jsonb, bigint) from public, anon;
revoke all on function public.listar_conflictos_sync() from public, anon;
revoke all on function public.resolver_conflicto_sync(uuid, text, jsonb) from public, anon;
revoke all on function public.borrar_conflicto_sync(uuid) from public, anon;
grant execute on function public.guardar_conflicto_sync(text, jsonb, jsonb, jsonb, bigint) to authenticated;
grant execute on function public.listar_conflictos_sync() to authenticated;
grant execute on function public.resolver_conflicto_sync(uuid, text, jsonb) to authenticated;
grant execute on function public.borrar_conflicto_sync(uuid) to authenticated;
