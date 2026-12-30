-- =====================================================================
-- DanTal · Ciencia en claro automática A (bloque 4)
-- ---------------------------------------------------------------------
-- PREPARADO, SIN EJECUTAR. Ejecutar solo con autorización expresa de
-- Daniel, ANTES de publicar la versión que lo usa. Idempotente.
-- Supabase como fuente viva: tabla de piezas con estados; lectura
-- pública solo de publicadas con fecha llegada; escritura solo
-- administración (perfiles.admin). Máximo 2 piezas publicadas por
-- semana, impuesto en servidor. Cada pieza exige fuente primaria
-- (PMID), evidencia y matiz: sin eso no entra ni como borrador.
-- Cola verificada: Daniel pasa publicaciones, se verifican contra la
-- fuente primaria y entran como 'en_cola'; publicar es paso admin.
-- Sin este SQL la app sigue con las piezas de serie y su caché.
-- Vuelta atrás: drop de las funciones y de la tabla ciencia_piezas.
-- =====================================================================
create table if not exists public.ciencia_piezas (
  id text primary key check (id ~ '^[\w-]{3,80}$'),
  categoria text not null check (categoria in ('entrenamiento','nutricion','suplementos','salud')),
  titulo text not null check (char_length(titulo) between 1 and 200),
  resumen text not null check (char_length(resumen) between 1 and 400),
  encontrado text not null check (char_length(encontrado) between 1 and 3000),
  significa text not null check (char_length(significa) between 1 and 2000),
  matiz text not null check (char_length(matiz) between 1 and 2000),
  evidencia text not null check (evidencia in ('Alta','Media-alta','Media','Baja')),
  evidencia_txt text not null check (char_length(evidencia_txt) between 1 and 300),
  fecha date not null,
  fuente jsonb not null check (fuente ? 'pmid' and fuente->>'pmid' ~ '^\d{6,9}$'
    and fuente ? 'autores' and fuente ? 'titulo' and fuente ? 'revista' and fuente ? 'anio'),
  fuente2 jsonb,
  dantal jsonb,
  estado text not null default 'en_cola'
    check (estado in ('en_cola','publicada','archivada')),
  publicar_en date,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
create index if not exists ciencia_piezas_estado_idx
  on public.ciencia_piezas (estado, publicar_en desc);
alter table public.ciencia_piezas enable row level security;
drop policy if exists "ciencia publicada" on public.ciencia_piezas;
create policy "ciencia publicada" on public.ciencia_piezas for select to anon, authenticated
  using (estado = 'publicada' and publicar_en is not null and publicar_en <= current_date);
revoke all on public.ciencia_piezas from public, anon, authenticated;
grant select on public.ciencia_piezas to anon, authenticated;

-- Lectura pública en el formato que consume js/ciencia.js.
create or replace function public.listar_ciencia_publicada()
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', id, 'categoria', categoria, 'titulo', titulo, 'resumen', resumen,
    'encontrado', encontrado, 'significa', significa, 'matiz', matiz,
    'evidencia', evidencia, 'evidenciaTxt', evidencia_txt,
    'fecha', to_char(fecha, 'YYYY-MM-DD'), 'fuente', fuente,
    'fuente2', fuente2, 'dantal', dantal) order by publicar_en desc), '[]'::jsonb)
  from public.ciencia_piezas
  where estado = 'publicada' and publicar_en is not null and publicar_en <= current_date
$$;

-- Escritura solo administración; publicar respeta 2 por semana.
create or replace function public.guardar_ciencia_admin(p_pieza jsonb, p_estado text, p_publicar_en date)
returns public.ciencia_piezas language plpgsql security definer set search_path = public as $$
declare fila public.ciencia_piezas;
begin
  if not public.es_admin_dantal() then raise exception 'Solo administración'; end if;
  if p_estado = 'publicada' and p_publicar_en is not null and (
    select count(*) from public.ciencia_piezas
    where estado = 'publicada' and id <> p_pieza->>'id'
      and publicar_en >= date_trunc('week', p_publicar_en)::date
      and publicar_en < date_trunc('week', p_publicar_en)::date + 7) >= 2 then
    raise exception 'Máximo 2 piezas por semana';
  end if;
  insert into public.ciencia_piezas (id, categoria, titulo, resumen, encontrado,
    significa, matiz, evidencia, evidencia_txt, fecha, fuente, fuente2, dantal,
    estado, publicar_en)
  values (p_pieza->>'id', p_pieza->>'categoria', p_pieza->>'titulo', p_pieza->>'resumen',
    p_pieza->>'encontrado', p_pieza->>'significa', p_pieza->>'matiz', p_pieza->>'evidencia',
    p_pieza->>'evidenciaTxt', (p_pieza->>'fecha')::date, p_pieza->'fuente',
    p_pieza->'fuente2', p_pieza->'dantal',
    case when p_estado in ('en_cola','publicada','archivada') then p_estado else 'en_cola' end,
    p_publicar_en)
  on conflict (id) do update set
    categoria = excluded.categoria, titulo = excluded.titulo, resumen = excluded.resumen,
    encontrado = excluded.encontrado, significa = excluded.significa, matiz = excluded.matiz,
    evidencia = excluded.evidencia, evidencia_txt = excluded.evidencia_txt,
    fecha = excluded.fecha, fuente = excluded.fuente, fuente2 = excluded.fuente2,
    dantal = excluded.dantal, estado = excluded.estado,
    publicar_en = excluded.publicar_en, actualizado_en = now()
  returning * into fila;
  return fila;
end $$;

revoke all on function public.listar_ciencia_publicada(),
  public.guardar_ciencia_admin(jsonb,text,date) from public;
grant execute on function public.listar_ciencia_publicada() to anon, authenticated;
grant execute on function public.guardar_ciencia_admin(jsonb,text,date) to authenticated;
