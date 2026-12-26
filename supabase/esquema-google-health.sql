-- =====================================================================
-- DanTal · Conexión con Google Health (paso 4, 2026-12-26)
-- ---------------------------------------------------------------------
-- Ejecutar en el SQL Editor de Supabase ANTES de desplegar la Edge
-- Function `google-health`. Idempotente: se puede ejecutar más de una
-- vez sin romper nada, y también alinea una instalación anterior con
-- otro esquema (ajuste del 2026-12-26) sin borrar tablas ni datos.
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
