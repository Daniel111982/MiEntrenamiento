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
