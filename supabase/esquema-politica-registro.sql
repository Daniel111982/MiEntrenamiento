-- =====================================================================
-- DanTal · Aceptación de la política guardada junto a la cuenta
-- ---------------------------------------------------------------------
-- Migración SQL incremental e idempotente. NO modifica datos existentes:
-- las cuentas ya creadas quedan con las columnas vacías (su aceptación
-- sigue siendo la registrada en su dispositivo, estado.rgpd).
--
-- Crea:
--   · perfiles.politica_version     → versión aceptada al registrarse
--   · perfiles.politica_aceptada_en → fecha/hora del servidor
--   · guardar_aceptacion_politica   → RPC server-only (service_role)
--   · proteger_campos               → el usuario no puede falsificarla
--
-- ORDEN DE DESPLIEGUE (importante):
--   1. Ejecutar este archivo en SQL Editor → Run.
--   2. Desplegar la Edge Function `registro` del repo tal cual,
--      manteniendo su configuración actual.
-- Si se despliega la función antes que este SQL, el registro fallará
-- con «No se ha podido guardar la aceptación de la política» y no se
-- creará ninguna cuenta a medias (la función borra la cuenta creada).
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Columnas en perfiles (junto a la cuenta)
-- ---------------------------------------------------------------------
alter table public.perfiles
  add column if not exists politica_version text;

alter table public.perfiles
  add column if not exists politica_aceptada_en timestamptz;

comment on column public.perfiles.politica_version is
  'Versión de la política de privacidad aceptada al crear la cuenta (registro en servidor). Vacío en cuentas anteriores a este registro.';
comment on column public.perfiles.politica_aceptada_en is
  'Fecha y hora del servidor en que se guardó la aceptación de la política al crear la cuenta.';

-- ---------------------------------------------------------------------
-- 2. El usuario no puede cambiarse la aceptación a sí mismo.
--    Misma protección que admin/beta/plan: solo el administrador o una
--    función interna marcada con «dantal.canje = si» (la RPC de abajo,
--    igual que la activación beta) pueden tocar estos campos.
-- ---------------------------------------------------------------------
create or replace function public.proteger_campos()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.es_admin()
     and coalesce(current_setting('dantal.canje', true), '') <> 'si' then
    new.admin               := old.admin;
    new.plan                := old.plan;
    new.premium_hasta       := old.premium_hasta;
    new.beta                := old.beta;
    new.beta_etiqueta       := old.beta_etiqueta;
    new.beta_inicio         := old.beta_inicio;
    new.beta_expira         := old.beta_expira;
    new.politica_version    := old.politica_version;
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
-- 3. RPC server-only para guardar la aceptación al crear la cuenta.
--    Solo la llama la Edge Function `registro` con service_role, tras
--    validar que la versión aceptada es la vigente. La fecha la pone
--    el servidor (now()), no el cliente.
-- ---------------------------------------------------------------------
create or replace function public.guardar_aceptacion_politica(
  p_usuario uuid,
  p_version text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_version text := trim(coalesce(p_version, ''));
  v_fecha timestamptz;
begin
  if p_usuario is null then
    raise exception 'Usuario inválido.';
  end if;
  if v_version = '' or length(v_version) > 20 then
    raise exception 'Versión de política inválida.';
  end if;
  if not exists (select 1 from public.perfiles where id = p_usuario) then
    raise exception 'No existe el perfil del usuario.';
  end if;

  perform set_config('dantal.canje', 'si', true);

  update public.perfiles
     set politica_version     = v_version,
         politica_aceptada_en = now(),
         actualizado          = now()
   where id = p_usuario
  returning politica_aceptada_en into v_fecha;

  if not found then
    raise exception 'No se pudo guardar la aceptación de la política.';
  end if;

  return jsonb_build_object(
    'ok', true,
    'politica_version', v_version,
    'politica_aceptada_en', v_fecha
  );
end;
$$;

comment on function public.guardar_aceptacion_politica(uuid, text) is
  'Guarda la aceptación de la política junto a la cuenta. Solo service_role (Edge Function registro).';

revoke all on function public.guardar_aceptacion_politica(uuid, text) from public;
revoke all on function public.guardar_aceptacion_politica(uuid, text) from anon;
revoke all on function public.guardar_aceptacion_politica(uuid, text) from authenticated;
grant execute on function public.guardar_aceptacion_politica(uuid, text) to service_role;
