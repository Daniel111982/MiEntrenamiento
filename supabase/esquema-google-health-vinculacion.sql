-- =====================================================================
-- DanTal · Vinculación segura de Google Health (auditoría técnica v2)
-- ---------------------------------------------------------------------
-- SQL NUEVO Y SEPARADO: no está aplicado en producción. Ejecutar en el
-- SQL Editor de Supabase ANTES de desplegar la Edge Function
-- `google-health` actualizada y publicar la app que la usa (los tres
-- pasos juntos: si la función nueva sale antes que este SQL, conectar
-- fallará; si sale antes que la app, la conexión quedará pendiente y
-- caducará a los 10 minutos sin activarse).
--
-- Qué cambia:
--   · google_health_estados_oauth.vinculacion_hash: hash (SHA-256) de
--     la prueba aleatoria que «conectar» devuelve a la app y que esta
--     guarda en sessionStorage. El valor en claro nunca llega a la BD.
--   · google_health_vinculaciones_pendientes: el callback de Google
--     ya NO activa la conexión; la deja pendiente (refresh token
--     cifrado, hashes de vinculación y de confirmación, caduca en
--     10 minutos). Una pendiente por cuenta: conectar de nuevo la
--     sustituye.
--   · confirmar_google_health(...): solo service_role (la Edge
--     Function, tras validar el JWT). Comprueba misma cuenta, ambos
--     hashes y caducidad, consume la pendiente y activa la conexión
--     en una sola operación atómica.
--
-- Idempotente: se puede ejecutar más de una vez sin borrar datos. Las
-- conexiones ya activas no se tocan.
-- =====================================================================

alter table public.google_health_estados_oauth
  add column if not exists vinculacion_hash text;

create table if not exists public.google_health_vinculaciones_pendientes (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  refresh_token_cifrado text not null,
  permisos text not null default '',
  vinculacion_hash text not null,
  confirmacion_hash text not null,
  creado_en timestamptz not null default now(),
  caduca_en timestamptz not null
);

-- Sin acceso desde el cliente: RLS activado y sin políticas, y sin
-- permisos de tabla para anon/authenticated. Solo service_role.
alter table public.google_health_vinculaciones_pendientes enable row level security;

revoke all on table public.google_health_vinculaciones_pendientes from public, anon, authenticated;
grant select, insert, update, delete on table public.google_health_vinculaciones_pendientes to service_role;

-- Confirmación atómica: si algo no coincide (cuenta, hashes o
-- caducidad) devuelve false y no activa nada. La pendiente caducada
-- de esa cuenta se limpia de paso.
create or replace function public.confirmar_google_health(
  p_usuario uuid,
  p_vinculacion_hash text,
  p_confirmacion_hash text
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_pendiente public.google_health_vinculaciones_pendientes%rowtype;
begin
  if p_usuario is null
     or coalesce(p_vinculacion_hash, '') !~ '^[0-9a-f]{64}$'
     or coalesce(p_confirmacion_hash, '') !~ '^[0-9a-f]{64}$' then
    return false;
  end if;

  delete from public.google_health_vinculaciones_pendientes
   where usuario_id = p_usuario
     and caduca_en <= now();

  select * into v_pendiente
    from public.google_health_vinculaciones_pendientes
   where usuario_id = p_usuario
     and vinculacion_hash = p_vinculacion_hash
     and confirmacion_hash = p_confirmacion_hash
     and caduca_en > now()
   for update;

  if not found then
    return false;
  end if;

  insert into public.google_health_conexiones (
    usuario_id, refresh_token_cifrado, permisos, estado,
    conectado_en, ultimo_error, actualizado_en
  ) values (
    v_pendiente.usuario_id, v_pendiente.refresh_token_cifrado,
    v_pendiente.permisos, 'conectada', now(), null, now()
  )
  on conflict (usuario_id) do update
    set refresh_token_cifrado = excluded.refresh_token_cifrado,
        permisos = excluded.permisos,
        estado = 'conectada',
        conectado_en = excluded.conectado_en,
        ultimo_error = null,
        actualizado_en = excluded.actualizado_en;

  delete from public.google_health_vinculaciones_pendientes
   where usuario_id = p_usuario;

  return true;
end;
$$;

comment on function public.confirmar_google_health(uuid, text, text) is
  'Activa la conexión pendiente de Google Health si coinciden cuenta, hashes de vinculación/confirmación y caducidad (10 min). Solo service_role (Edge Function google-health).';

revoke all on function public.confirmar_google_health(uuid, text, text) from public, anon, authenticated;
grant execute on function public.confirmar_google_health(uuid, text, text) to service_role;
