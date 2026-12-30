-- =====================================================================
-- DanTal · Ideas e incidencias en servidor (bloque 3, globo A+C)
-- ---------------------------------------------------------------------
-- PREPARADO, SIN EJECUTAR. Ejecutar solo con autorización expresa de
-- Daniel, ANTES de publicar la versión que lo usa. Idempotente.
-- Sin este SQL la app conserva los mensajes en cola local «pendiente»
-- y no da ninguno por enviado: nadie queda bloqueado.
-- Sin Edge Function nueva: RPC con JWT + RLS. Cada cuenta solo ve lo
-- suyo; la bandeja completa exige perfiles.admin = true.
-- Vuelta atrás: drop de las 5 funciones y de la tabla incidencias
-- (se perderían los mensajes ya enviados al servidor).
-- =====================================================================
create table if not exists public.incidencias (
  id uuid primary key default gen_random_uuid(),
  autor_id uuid not null references auth.users(id) on delete cascade,
  cliente_id text not null,
  autor_nombre text not null default 'Anónimo',
  tipo text not null check (tipo in ('idea','problema')),
  categoria text not null default 'otro',
  titulo text not null check (char_length(titulo) between 1 and 70),
  texto text not null check (char_length(texto) between 1 and 1500),
  pantalla text not null default '',
  version_app text not null default '',
  estado text not null default 'nueva'
    check (estado in ('nueva','leida','escalada','resuelta','hecha','archivada')),
  respuesta text not null default '',
  confirmacion text check (confirmacion in ('confirmada','sigue')),
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  unique (autor_id, cliente_id)
);
create index if not exists incidencias_estado_idx on public.incidencias (estado, creado_en desc);
alter table public.incidencias enable row level security;
drop policy if exists "incidencias propias" on public.incidencias;
create policy "incidencias propias" on public.incidencias for select to authenticated
  using (auth.uid() = autor_id);
revoke all on public.incidencias from public, anon, authenticated;
grant select on public.incidencias to authenticated;

create or replace function public.es_admin_dantal() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select admin from public.perfiles where id = auth.uid()), false)
$$;

create or replace function public.enviar_incidencia(
  p_cliente_id text, p_tipo text, p_categoria text, p_titulo text,
  p_texto text, p_autor_nombre text, p_pantalla text, p_version_app text)
returns public.incidencias language plpgsql security definer set search_path = public as $$
declare fila public.incidencias;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  if (select count(*) from public.incidencias
      where autor_id = auth.uid() and creado_en > now() - interval '1 hour') >= 10 then
    raise exception 'Demasiados mensajes. Espera un poco.';
  end if;
  insert into public.incidencias (autor_id, cliente_id, autor_nombre, tipo, categoria,
    titulo, texto, pantalla, version_app)
  values (auth.uid(), left(p_cliente_id,80),
    left(coalesce(nullif(p_autor_nombre,''),'Anónimo'),60),
    case when p_tipo='problema' then 'problema' else 'idea' end,
    left(coalesce(p_categoria,'otro'),40), left(p_titulo,70), left(p_texto,1500),
    left(coalesce(p_pantalla,''),80), left(coalesce(p_version_app,''),20))
  on conflict (autor_id, cliente_id) do update set actualizado_en = now()
  returning * into fila;
  return fila;
end $$;

create or replace function public.listar_mis_incidencias()
returns setof public.incidencias language sql stable security definer set search_path = public as $$
  select * from public.incidencias where autor_id = auth.uid() order by creado_en desc limit 100
$$;

create or replace function public.listar_incidencias_admin()
returns setof public.incidencias language plpgsql stable security definer set search_path = public as $$
begin
  if not public.es_admin_dantal() then raise exception 'Solo administración'; end if;
  return query select * from public.incidencias order by creado_en desc limit 300;
end $$;

create or replace function public.actualizar_incidencia_admin(p_id uuid, p_estado text, p_respuesta text)
returns public.incidencias language plpgsql security definer set search_path = public as $$
declare fila public.incidencias;
begin
  if not public.es_admin_dantal() then raise exception 'Solo administración'; end if;
  update public.incidencias set
    estado = case when p_estado in ('nueva','leida','escalada','resuelta','hecha','archivada') then p_estado else estado end,
    respuesta = left(coalesce(p_respuesta,''),500), actualizado_en = now()
  where id = p_id returning * into fila;
  return fila;
end $$;

-- Cierre del círculo: el autor confirma si quedó resuelto; si sigue
-- pasando, vuelve a revisión (escalada) en vez de cerrarse sola.
create or replace function public.confirmar_incidencia(p_id uuid, p_resuelta boolean)
returns public.incidencias language plpgsql security definer set search_path = public as $$
declare fila public.incidencias;
begin
  update public.incidencias set
    confirmacion = case when p_resuelta then 'confirmada' else 'sigue' end,
    estado = case when p_resuelta then 'hecha' else 'escalada' end,
    actualizado_en = now()
  where id = p_id and autor_id = auth.uid() returning * into fila;
  if fila.id is null then raise exception 'Mensaje no encontrado'; end if;
  return fila;
end $$;

create or replace function public.borrar_mi_incidencia(p_id uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  delete from public.incidencias where id = p_id and autor_id = auth.uid();
  get diagnostics n = row_count;
  return n > 0;
end $$;
revoke all on function public.borrar_mi_incidencia(uuid) from public, anon;
grant execute on function public.borrar_mi_incidencia(uuid) to authenticated;

revoke all on function public.es_admin_dantal(), public.enviar_incidencia(text,text,text,text,text,text,text,text),
  public.listar_mis_incidencias(), public.listar_incidencias_admin(),
  public.actualizar_incidencia_admin(uuid,text,text), public.confirmar_incidencia(uuid,boolean),
  public.borrar_mi_incidencia(uuid) from public, anon;
grant execute on function public.enviar_incidencia(text,text,text,text,text,text,text,text),
  public.listar_mis_incidencias(), public.listar_incidencias_admin(),
  public.actualizar_incidencia_admin(uuid,text,text), public.confirmar_incidencia(uuid,boolean),
  public.borrar_mi_incidencia(uuid) to authenticated;
