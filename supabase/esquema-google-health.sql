-- =====================================================================
-- DanTal · Conexión con Google Health (paso 4, 2026-12-26)
-- ---------------------------------------------------------------------
-- Ejecutar en el SQL Editor de Supabase ANTES de desplegar la Edge
-- Function `google-health`. Idempotente: se puede ejecutar más de una
-- vez sin romper nada.
--
-- Dos tablas privadas, sin acceso desde el cliente (ni anon ni
-- authenticated): solo la Edge Function, con service_role, las toca.
-- El refresh token de Google se guarda CIFRADO (AES-GCM en la función,
-- clave derivada del secreto de cliente ya guardado en Supabase) y
-- nunca viaja al cliente ni dentro del JSON de public.datos.
-- =====================================================================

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
