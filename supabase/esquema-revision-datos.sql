-- =====================================================================
-- DanTal · Control de revisión al guardar datos (2.81, P0-1 versión simple)
-- ---------------------------------------------------------------------
-- Pega ESTE archivo en Supabase → SQL Editor → New query → Run.
-- Es incremental e idempotente: se puede ejecutar más de una vez.
-- ORDEN: ejecutar este SQL ANTES de publicar la 2.81 (la app nueva ya
-- sabe caer al camino anterior si falta, pero la protección solo existe
-- cuando el SQL está ejecutado).
--
-- Problema que cierra: la app lee la nube, fusiona a tres bandas y
-- escribe. Entre la lectura y la escritura, si otro dispositivo de la
-- misma cuenta guarda en el mismo instante, la escritura pisaba la suya
-- sin que la fusión lo viera. Con revisión, cada escritura exige la
-- revisión leída: si ya no coincide, el servidor no escribe nada y la
-- app relee, fusiona y reintenta.
--
-- Compatibilidad: los clientes antiguos escriben sin conocer la columna
-- (upsert directo). Siguen funcionando igual, y un disparador incrementa
-- la revisión en esas escrituras, así que un cliente nuevo que leyó
-- antes detecta el cambio y no pisa. Nadie queda bloqueado.
--
-- Vuelta atrás (si hiciera falta): la app vuelve sola al camino anterior
-- si la RPC desaparece; para retirar también la columna, ejecutar:
--   drop function if exists public.guardar_datos_revision(jsonb, bigint);
--   drop trigger if exists datos_revision_al_actualizar on public.datos;
--   drop function if exists public.datos_incrementar_revision();
--   alter table public.datos drop column if exists revision;
-- Sin la columna, la 2.81 lee y guarda como la 2.80. No se pierde ningún
-- dato de usuario: `contenido` no se toca en ningún paso.
-- =====================================================================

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
