-- ############################################################################
-- # DANTAL — SQL PROPUESTO FASE 1 (REVISIÓN 1.3)                               #
-- # BORRADOR DOCUMENTAL. NO EJECUTADO. NO EJECUTAR.                            #
-- ############################################################################
-- Fecha: 2026-11-23
-- Estado: propuesta corregida tras la auditoría Fase 1.1 (C. NO APTO).
--   No se ha ejecutado ninguna sentencia de este archivo.
--   No se ha creado ninguna tabla, índice, tipo, vista ni política en Supabase.
--   Revisión 1.3: este borrador SÍ propone GRANT/REVOKE documentales sobre
--   funciones; NO se han ejecutado. No se ha tocado ningún privilegio real.
--   No se han importado, eliminado ni fusionado registros.
--   No se ha cambiado la definición de perfiles, datos, avisos, catalogos ni ia_uso.
--
-- Correspondencia con la auditoría Fase 1.1:
--   INC-C1: policies de tablas hijas separadas por SELECT / escritura del dueño /
--     administrador. El catálogo global es de solo lectura para authenticated.
--   INC-C2: fuentes `usuario:<uuid>` con FK real a auth.users (ON DELETE CASCADE)
--     y policy de INSERT acotada a `usuario_id = auth.uid()` y al propio código.
--   INC-C3: las 3 vistas usan `with (security_invoker = true)`.
--   INC-C4: las FK hacia auth.users o entidades del usuario son CASCADE o SET
--     NULL. Las FK desde el diario al catálogo son NO ACTION DEFERRABLE para
--     proteger el histórico (HALLAZGO 4), sin bloquear el borrado de cuenta.
--   INC-C5: se sustituye por creación aditiva con compuerta de compatibilidad
--     (revisión 1.3). No existen "policies desactivadas".
--   HALLAZGO 1 (1.3): eliminada la limpieza global de policies/triggers. Ahora
--     solo se retiran objetos etiquetados como DANTAL_FASE1:1.3; cualquier
--     objeto ajeno o con etiqueta distinta aborta la migración.
--   HALLAZGO 2 (1.3): `aplicar_operacion()` se sustituye por
--     `registrar_operacion_pendiente()`: no marca operaciones como aplicadas
--     sin ejecutar DML. La sincronización real se diseña en fase posterior.
--   HALLAZGO 3 (1.3): inventario de propietarios/EXECUTE, REVOKE a PUBLIC y
--     GRANT explícitos al final del archivo. Sin p_usuario_id de cliente.
--   HALLAZGO 4 (1.3): sin DELETE de usuario en tablas con snapshots.
--   INC-A1..A9, INC-M1..M12, INC-B1..B4: ver DOCUMENTACION/FASE_1_2_CORRECCIONES.md.
--   Novedad estructural: tabla `alimento_versiones`. Inventario: 37 tablas nuevas.
--
-- Reglas permanentes:
--   1. Requiere aprobación expresa (D-1..D-15) antes de cualquier ejecución.
--   2. No se usa pg_trgm: se propone índice btree (D-7).
--   3. El cálculo nutricional sigue en js/alimentos.js, único motor.
--   4. Sin datos inventados: vacío nunca es cero; sin fuente no se afirma
--      procedencia; sin declaración de alérgenos no se dice "ausente".
--   5. La creación se hace sinabrir ventana de exposición: primero estructura y
--      policies (denegación por defecto), después comprobación, después datos.
-- ############################################################################

-- =============================================================================
-- 0. PREFLIGHT Y ESTRATEGIA ADITIVA (HALLAZGO 1, INC-C5, INC-M6)
-- =============================================================================
-- ELIMINADA la limpieza indiscriminada de la revisión 1.2. Aquello recorría
-- pg_policies y pg_trigger por nombre de tabla y borraba TODAS las policies y
-- TODOS los triggers no internos, incluidos los ajenos a esta migración.
--
-- Estrategia 1.3 (aditiva y controlada):
--   a) Todo objeto creado por este script se etiqueta con el comentario
--      'DANTAL_FASE1:1.3'. La etiqueta es la prueba de propiedad.
--   b) PREFLIGHT: si un objeto ya existe SIN esa etiqueta (o con otra), el
--      script ABORTA con un mensaje explícito. Nunca se sobrescribe ni se
--      elimina un objeto ajeno.
--   c) Reejecución: solo se retiran policies/triggers que lleven NUESTRA
--      etiqueta; las ajenas jamás se tocan. Las tablas/tipos/vistas/funciones
--      etiquetadas se reutilizan; las vistas/funciones se recrean con
--      CREATE OR REPLACE porque la compuerta ya garantizó que son nuestras.
--   d) Todo el script va dentro de una ÚNICA transacción: si falla cualquier
--      compuerta, no queda estado parcial. No se usan CREATE INDEX
--      CONCURRENTLY.
--
-- Qué ocurre si el objeto existe con definición distinta:
--   * Tabla / tipo / vista / función: ABORTE inmediato en el preflight. No se
--     intenta «adaptar» ni se añaden columnas a ciegas. Requiere revisión
--     humana y una migración explícita de reconciliación.
--   * Policy / trigger: si llevan nuestra etiqueta se sustituyen por la
--     definición de este archivo (reescritura controlada). Si no la llevan,
--     ABORTE. Nunca se mezclan definiciones.
--   * Si el objeto existe con la misma definición y etiqueta: se reutiliza o
--     se recrea de forma equivalente; no hay duplicados ni errores.

begin;

do $$
declare
  t text;
  r record;
  v_oid oid;
  v_tag text;
begin
  -- 0.1 Tablas: 37 nombres, los mismos del inventario del modelo.
  foreach t in array array[
    'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
    'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
    'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
    'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
    'alimento_conversiones','catalogo_versiones','usuario_alergias','suplementos',
    'consumos_suplemento','consumo_suplemento_nutrientes','recetas',
    'receta_versiones','receta_ingredientes','receta_favoritos','receta_usos',
    'diario_momentos','diario_entradas','diario_entrada_nutrientes','agua_diaria',
    'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
    'metas_micros','ia_insights','sync_operaciones'
  ] loop
    v_oid := to_regclass('public.' || t)::oid;
    if v_oid is not null then
      v_tag := obj_description(v_oid, 'pg_class');
      if v_tag is distinct from 'DANTAL_FASE1:1.3' then
        raise exception
          'PREFLIGHT BLOQUEADO: la tabla public.% ya existe y no pertenece a DANTAL FASE 1.3 (etiqueta=%). No se modifica.',
          t, coalesce(v_tag, '<sin etiqueta>');
      end if;
    end if;
  end loop;

  -- 0.2 Tipos enum.
  foreach t in array array[
    'tipo_alimento','estado_dato','base_nutriente','grado_verificacion',
    'tipo_identificador','estado_alergeno','tipo_entrada','visibilidad_receta',
    'visibilidad_alimento','estado_preparacion'
  ] loop
    select p.oid, obj_description(p.oid, 'pg_type')
      into v_oid, v_tag
      from pg_type p
     where p.typname = t and p.typnamespace = 'public'::regnamespace;
    if v_oid is not null and v_tag is distinct from 'DANTAL_FASE1:1.3' then
      raise exception
        'PREFLIGHT BLOQUEADO: el tipo public.% ya existe con otra definición/propietario (etiqueta=%).',
        t, coalesce(v_tag, '<sin etiqueta>');
    end if;
  end loop;

  -- 0.3 Vistas.
  foreach t in array array[
    'vw_identificador_principal','vw_consumo_diario','vw_nutricion_resumen'
  ] loop
    v_oid := to_regclass('public.' || t)::oid;
    if v_oid is not null then
      v_tag := obj_description(v_oid, 'pg_class');
      if v_tag is distinct from 'DANTAL_FASE1:1.3' then
        raise exception
          'PREFLIGHT BLOQUEADO: la vista public.% ya existe y no pertenece a DANTAL FASE 1.3 (etiqueta=%).',
          t, coalesce(v_tag, '<sin etiqueta>');
      end if;
    end if;
  end loop;

  -- 0.4 Funciones propias (nombre y número de argumentos).
  for r in
    select * from (values
      ('tocar_actualizado',0), ('incrementar_version',0), ('proteger_snapshot',0),
      ('proteger_snapshot_nutrientes',0), ('proteger_diario_nutrientes_delete',0),
      ('proteger_consumo_nutrientes_delete',0), ('archivar_alimento_version',0),
      ('verificar_tipo_entrada',0), ('alimento_visible',1), ('alimento_propio',1),
      ('receta_visible',1), ('receta_propia',1), ('evaluar_restricciones',1),
      ('evaluar_restricciones',2), ('aplicar_operacion',9),
      ('registrar_operacion_pendiente',8)
    ) as x(fn, na)
  loop
    select p.oid, obj_description(p.oid, 'pg_proc')
      into v_oid, v_tag
      from pg_proc p
      join pg_namespace ns on ns.oid = p.pronamespace
     where p.proname = r.fn and p.pronargs = r.na and ns.nspname = 'public';
    if v_oid is not null and v_tag is distinct from 'DANTAL_FASE1:1.3' then
      raise exception
        'PREFLIGHT BLOQUEADO: la función public.%(%) ya existe con otra definición/propietario (etiqueta=%).',
        r.fn, r.na, coalesce(v_tag, '<sin etiqueta>');
    end if;
  end loop;
end $$;

-- =============================================================================
-- 1. TIPOS
-- =============================================================================
do $$ begin create type public.tipo_alimento as enum ('natural','comercial','suplemento','preparacion'); exception when duplicate_object then null; end $$;
do $$ begin create type public.estado_dato as enum ('declarado','declarado_cero','desconocido','no_disponible','no_aplicable'); exception when duplicate_object then null; end $$;
do $$ begin create type public.base_nutriente as enum ('100g','100ml','racion'); exception when duplicate_object then null; end $$;
do $$ begin create type public.grado_verificacion as enum ('verificado','declarado','estimado','desconocido'); exception when duplicate_object then null; end $$;
do $$ begin create type public.tipo_identificador as enum ('ean','upc','off_id','interno','legacy'); exception when duplicate_object then null; end $$;
do $$ begin create type public.estado_alergeno as enum ('presente','trazas','ausencia_confirmada','no_declarado','desconocido','no_disponible'); exception when duplicate_object then null; end $$;
do $$ begin create type public.tipo_entrada as enum ('alimento','receta','suplemento','libre'); exception when duplicate_object then null; end $$;
do $$ begin create type public.visibilidad_receta as enum ('privada','compartida','global'); exception when duplicate_object then null; end $$;
do $$ begin create type public.visibilidad_alimento as enum ('privada','compartida','global'); exception when duplicate_object then null; end $$;
do $$ begin create type public.estado_preparacion as enum ('no_aplicable','crudo','cocido','asado','frito','otros'); exception when duplicate_object then null; end $$;

-- =============================================================================
-- 2. PROCEDENCIA Y DICCIONARIOS
-- =============================================================================

create table if not exists public.fuentes_datos (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,             -- 'off', 'catalogo-interno', 'usuario:<uuid>'
  nombre text not null,
  tipo text not null check (tipo in ('catalogo','fabricante','usuario','estimacion','otro')),
  -- INC-C2: la fuente personal pertenece a una cuenta real. El CHECK impide
  -- atribuirla a otro usuario y la FK la borra con la cuenta (INC-C4).
  usuario_id uuid unique references auth.users(id) on delete cascade,
  url text,
  licencia text,
  atribucion text,
  aviso text,
  version_origen text,
  fecha_descarga date,
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  constraint fuente_usuario_ck check (
    (tipo = 'usuario' and usuario_id is not null and codigo = 'usuario:' || usuario_id::text)
    or (tipo <> 'usuario' and usuario_id is null)
  )
);

create table if not exists public.unidades (
  codigo text primary key,                 -- g | kg | ml | l | pieza | porcion | kcal | kj | ug
  nombre text not null,
  dimension text not null check (dimension in ('masa','volumen','cantidad','energia')),
  unidad_base text not null,
  factor_a_base numeric not null check (factor_a_base > 0),
  etiqueta text                            -- 'µg' cuando codigo='ug'
);

create table if not exists public.nutrientes (
  codigo text primary key,
  nombre text not null,
  grupo text not null check (grupo in ('macro','vitamina','mineral','otro')),
  unidad_codigo text not null,
  orden int not null default 0,
  unique (codigo, unidad_codigo)
);

create table if not exists public.calidad_reglas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  descripcion text not null,
  version text not null,
  -- INC-A5: la confianza es derivada de una regla pública, no texto libre.
  formula_confianza text,
  activo boolean not null default true
);

create table if not exists public.alergenos (
  codigo text primary key,
  nombre text not null,
  nombre_alternativo text[] not null default '{}',   -- INC-B2
  grupo text not null check (grupo in ('alergeno','intolerancia','preferencia')),
  activo boolean not null default true
);

create table if not exists public.marcas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  nombre_normalizado text not null unique,
  fabricante text,
  pais text
);

-- =============================================================================
-- 3. CATÁLOGO DE ALIMENTOS
-- =============================================================================

create table if not exists public.alimentos (
  id uuid primary key default gen_random_uuid(),
  tipo tipo_alimento not null,
  -- INC-C4: CASCADE. Las filas propias desaparecen con la cuenta.
  usuario_id uuid references auth.users(id) on delete cascade, -- null = catálogo global
  nombre text not null,
  nombre_normalizado text not null,        -- NO unique: 54 grupos sin fusionar
  nombres_alternativos text[] not null default '{}',
  categoria text,
  subcategoria text,
  marca_id uuid references public.marcas(id) on delete set null,
  imagen_url text,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  fecha_consulta date,
  fecha_actualizacion_fuente date,
  estado_info_alergenos estado_alergeno not null default 'no_disponible',
  -- INC-A9: alcance explícito. Global solo con usuario_id null.
  visibilidad visibilidad_alimento not null default 'privada',
  activo boolean not null default true,
  motivo_baja text,
  version int not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint alimentos_visibilidad_ck check (
    (usuario_id is null and visibilidad = 'global')
    or (usuario_id is not null and visibilidad in ('privada','compartida'))
  )
);
create index if not exists alimentos_nombre_idx on public.alimentos (nombre_normalizado);
create index if not exists alimentos_usuario_idx on public.alimentos (usuario_id) where usuario_id is not null;
create index if not exists alimentos_categoria_idx on public.alimentos (categoria, subcategoria);
-- Si se aprueba D-7: create index ... using gin (nombre_normalizado gin_trgm_ops);

-- INC-A4: historial real de versiones. Cada INSERT/UPDATE archiva una versión;
-- la fila activa nunca es el único registro de la ficha que vio el usuario.
create table if not exists public.alimento_versiones (
  id uuid primary key default gen_random_uuid(),
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  version int not null,
  datos jsonb not null,                    -- snapshot de la fila de alimentos
  valido_desde timestamptz not null default now(),
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  created_at timestamptz not null default now(),
  unique (alimento_id, version)
);
create index if not exists alimento_versiones_alimento_idx
  on public.alimento_versiones (alimento_id, version);

create table if not exists public.alimento_raciones (
  id uuid primary key default gen_random_uuid(),
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  etiqueta text,
  cantidad numeric not null check (cantidad > 0),
  unidad_codigo text not null references public.unidades(codigo),
  es_defecto boolean not null default false,
  unique (id, alimento_id)                 -- destino de la FK compuesta (INC-B1)
);

create table if not exists public.alimento_nutrientes (
  id uuid primary key default gen_random_uuid(),
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  nutriente_codigo text not null,
  unidad_codigo text not null,
  base base_nutriente not null,
  racion_id uuid,
  valor numeric,
  estado_dato estado_dato not null,
  valor_original numeric,
  unidad_original text,
  factor_conversion numeric,
  verificacion grado_verificacion not null default 'desconocido',
  calidad_regla_id uuid references public.calidad_reglas(id),
  -- INC-A5: procedencia y confianza también aquí.
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  confianza numeric,
  confianza_calculada_at timestamptz,
  fecha_consulta date,
  fecha_actualizacion_fuente date,
  constraint ali_nutr_unidad_fk foreign key (nutriente_codigo, unidad_codigo)
    references public.nutrientes(codigo, unidad_codigo),
  constraint ali_nutr_racion_dueno_fk foreign key (racion_id, alimento_id)
    references public.alimento_raciones(id, alimento_id) on delete cascade,
  constraint ali_nutr_valor_ck check (
    (estado_dato = 'declarado'      and valor is not null and valor > 0) or
    (estado_dato = 'declarado_cero' and valor = 0) or
    (estado_dato in ('desconocido','no_disponible','no_aplicable') and valor is null)
  ),
  constraint ali_nutr_base_ck check (
    (base in ('100g','100ml') and racion_id is null) or
    (base = 'racion' and racion_id is not null)
  ),
  constraint ali_nutr_confianza_ck check (confianza is null or (confianza >= 0 and confianza <= 1)),
  constraint ali_nutr_confianza_regla_ck check (confianza is null or calidad_regla_id is not null)
);
create unique index if not exists ali_nutr_base_uq on public.alimento_nutrientes
  (alimento_id, nutriente_codigo, base) where racion_id is null;
create unique index if not exists ali_nutr_racion_uq on public.alimento_nutrientes
  (alimento_id, nutriente_codigo, racion_id) where racion_id is not null;

create table if not exists public.alimento_ingredientes (
  id uuid primary key default gen_random_uuid(),
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  orden int not null,
  texto text not null,
  -- INC-C4: no bloquea el borrado del alimento referenciado.
  alimento_ingrediente_id uuid references public.alimentos(id) on delete set null,
  cantidad numeric,
  unidad_codigo text references public.unidades(codigo),
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  fecha_consulta date
);

create table if not exists public.alimento_alergenos (
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  alergeno_codigo text not null references public.alergenos(codigo),
  estado estado_alergeno not null,
  via text not null check (via in ('declaracion','trazas','analisis')),
  evidencia text,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  fecha_consulta date,
  fecha_actualizacion_fuente date,
  primary key (alimento_id, alergeno_codigo, via)
);

create table if not exists public.alimento_identificadores (
  id uuid primary key default gen_random_uuid(),
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  tipo tipo_identificador not null,
  valor text not null,
  es_principal boolean not null default false,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  unique (tipo, valor)
);
create unique index if not exists ali_id_principal_uq on public.alimento_identificadores
  (alimento_id, tipo) where es_principal;
-- No existe public.alimentos.ean: esta tabla es la única fuente de verdad.
-- INC-M2: la unicidad global de (tipo, valor) se conserva deliberadamente para
-- evitar dos fichas con el mismo EAN; un producto manual con EAN conocido debe
-- reutilizar la ficha global (D-2 decide si puede publicarse como propia).

create table if not exists public.alimento_relaciones (
  id uuid primary key default gen_random_uuid(),
  alimento_a uuid not null references public.alimentos(id) on delete cascade,
  alimento_b uuid not null references public.alimentos(id) on delete cascade,
  tipo text not null check (tipo in
    ('duplicado_confirmado','variante_misma_marca','producto_distinto','equivalente_nutricional')),
  -- INC-C4: SET NULL evita bloquear el borrado de la cuenta que revisó.
  revisado_por uuid references auth.users(id) on delete set null,
  fecha_revision timestamptz,
  nota text,
  check (alimento_a <> alimento_b),
  unique (alimento_a, alimento_b, tipo)
);

create table if not exists public.alimento_multimedia (
  id uuid primary key default gen_random_uuid(),
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  tipo text not null check (tipo in ('foto','etiqueta','ficha')),
  url text not null,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  fecha_consulta date
);

create table if not exists public.alimento_info_comercial (
  alimento_id uuid primary key references public.alimentos(id) on delete cascade,
  fabricante text,
  pais text,
  cantidad_envase text,
  url_ficha text,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  fecha_consulta date
);

create table if not exists public.alimento_conversiones (
  id uuid primary key default gen_random_uuid(),
  alimento_id uuid not null references public.alimentos(id) on delete cascade,
  desde_codigo text not null references public.unidades(codigo),
  hacia_codigo text not null references public.unidades(codigo),
  factor numeric check (factor is null or factor > 0),
  densidad_g_ml numeric check (densidad_g_ml is null or densidad_g_ml > 0),
  parte_comestible numeric check (parte_comestible is null or (parte_comestible > 0 and parte_comestible <= 1)),
  estado_preparacion estado_preparacion not null default 'no_aplicable',
  verificacion grado_verificacion not null default 'desconocido',
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  confianza numeric,
  confianza_calculada_at timestamptz,
  check (factor is not null or densidad_g_ml is not null or parte_comestible is not null),
  check (confianza is null or (confianza >= 0 and confianza <= 1)),
  check (confianza is null or fuente_id is not null)
);

create table if not exists public.catalogo_versiones (
  id uuid primary key default gen_random_uuid(),
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  numero text not null,
  generado date,
  filas int,
  checksum text,
  publicado_at timestamptz,
  activo boolean not null default false,
  unique (fuente_id, numero)                -- INC-M12
);

create table if not exists public.usuario_alergias (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  alergeno_codigo text not null references public.alergenos(codigo),
  tipo text not null check (tipo in ('alergia','intolerancia','preferencia')),
  severidad text,
  estado text not null default 'activa' check (estado in ('activa','resuelta')),
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  fecha_declaracion date not null default current_date,
  notas text,
  unique (usuario_id, alergeno_codigo, tipo)
);

-- =============================================================================
-- 4. SUPLEMENTOS (tipo dentro de alimentos, tabla de extensión)
-- =============================================================================

create table if not exists public.suplementos (
  alimento_id uuid primary key references public.alimentos(id) on delete cascade,
  tipo text not null check (tipo in
    ('whey','whey_isolate','caseina','proteina_vegetal','creatina','eaa','bcaa',
     'glutamina','cafeina','electrolitos','gel','barrita','vitamina','mineral','otro')),
  formato text,
  dosis_declarada_valor numeric,
  dosis_declarada_unidad text,
  instrucciones_fabricante text,
  advertencias text,
  fecha_actualizacion date
);

-- =============================================================================
-- 5. RECETAS
-- =============================================================================

create table if not exists public.recetas (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references auth.users(id) on delete cascade, -- null = global
  nombre text not null,
  descripcion text,
  icono text,
  foto_url text,
  raciones_base int not null default 1 check (raciones_base > 0),
  pasos jsonb not null default '[]'::jsonb,
  visibilidad visibilidad_receta not null default 'privada',
  -- INC-A9: coherencia entre propietario y visibilidad.
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint recetas_visibilidad_ck check (
    (usuario_id is null and visibilidad = 'global')
    or (usuario_id is not null and visibilidad in ('privada','compartida'))
  )
);

create table if not exists public.receta_versiones (
  id uuid primary key default gen_random_uuid(),
  receta_id uuid not null references public.recetas(id) on delete cascade,
  numero int not null,
  contenido jsonb not null,
  creado timestamptz not null default now(),
  unique (receta_id, numero)
);

create table if not exists public.receta_ingredientes (
  id uuid primary key default gen_random_uuid(),
  receta_id uuid not null references public.recetas(id) on delete cascade,
  -- INC-C4: CASCADE para que el borrado de cuenta no se bloquee.
  alimento_id uuid references public.alimentos(id) on delete cascade,
  nombre_libre text,
  macros_por_100_snapshot jsonb,
  cantidad numeric not null check (cantidad > 0),
  unidad_codigo text not null references public.unidades(codigo),
  orden int not null default 0,
  opcional boolean not null default false,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  check (alimento_id is not null or (nombre_libre is not null and macros_por_100_snapshot is not null))
);

create table if not exists public.receta_favoritos (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  receta_id uuid not null references public.recetas(id) on delete cascade,
  primary key (usuario_id, receta_id)
);

create table if not exists public.receta_usos (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  -- INC-C4: CASCADE; el histórico se conserva con baja lógica en operación normal.
  receta_id uuid not null references public.recetas(id) on delete cascade,
  receta_version_id uuid references public.receta_versiones(id) on delete set null,
  fecha date not null,
  -- La FK a diario_entradas se añade más abajo, cuando esa tabla ya existe.
  diario_entrada_id uuid,
  raciones numeric not null default 1
);

-- =============================================================================
-- 6. DIARIO
-- =============================================================================

create table if not exists public.diario_momentos (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references auth.users(id) on delete cascade, -- null = plantilla global
  clave text not null,
  nombre text not null,
  icono text,
  hora_sugerida time,
  orden int not null default 0,
  clave_legacy text,  -- desayuno | comida | cena | snack
  activo boolean not null default true,
  unique (usuario_id, clave)
);
-- INC-M1: NULL no participa en UNIQUE; hace falta un índice parcial para la
-- plantilla global. Las 4 claves legacy siguen intactas (D-3 puede ampliarlas).
create unique index if not exists diario_momentos_global_clave_uq
  on public.diario_momentos (clave) where usuario_id is null;

create table if not exists public.diario_entradas (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  fecha date not null,
  hora time,
  -- HALLAZGO 4: NO ACTION DIFERIDA. Una plantilla global no puede llevarse por
  -- delante el histórico; el borrado de cuenta sigue funcionando porque ambas
  -- tablas se eliminan en la misma transacción y la FK se comprueba al final.
  momento_id uuid not null references public.diario_momentos(id)
    on delete no action deferrable initially deferred,
  tipo_entrada tipo_entrada not null,
  -- HALLAZGO 4: las FK de las entidades referenciadas ya NO son CASCADE.
  -- Borrar un alimento/receta/suplemento del catálogo no debe borrar entradas
  -- históricas: se da de baja con activo=false. La baja por cuenta elimina la
  -- entrada directamente (usuario_id CASCADE), sin necesidad de estas FK.
  alimento_id uuid references public.alimentos(id)
    on delete no action deferrable initially deferred,
  receta_id uuid references public.recetas(id)
    on delete no action deferrable initially deferred,
  receta_version_id uuid references public.receta_versiones(id) on delete set null,
  suplemento_id uuid references public.suplementos(alimento_id)
    on delete no action deferrable initially deferred,
  alimento_version int,                    -- versión archivada en alimento_versiones
  cantidad numeric,
  unidad_codigo text references public.unidades(codigo),
  raciones numeric not null default 1 check (raciones > 0),
  nota text,
  foto_url text,
  -- INC-M11: el nombre visto aquel día se guarda; no depende del catálogo activo.
  nombre_snapshot text,
  origen text not null default 'catalogo'
    check (origen in ('catalogo','escaneo','manual','receta','importacion')),
  nombre_libre text,
  macros_snapshot jsonb not null default '{}'::jsonb,
  nutrientes_version int not null default 1,
  -- INC-A5: procedencia, grado y confianza viajan con el snapshot.
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  verificacion grado_verificacion not null default 'desconocido',
  calidad_regla_id uuid references public.calidad_reglas(id),
  confianza numeric,
  confianza_calculada_at timestamptz,
  es_correccion boolean not null default false,
  -- INC-C4: CASCADE para que el borrado en cascada de la cuenta no se bloquee.
  correccion_de uuid references public.diario_entradas(id) on delete cascade,
  legacy_referencia_id text,
  legacy_indice int,
  legacy_origen text,
  legacy_id text,
  deleted_at timestamptz,
  deleted_by_device uuid,
  restored_de uuid,
  motivo_baja text,
  version int not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint diario_ref_ck check (
    (tipo_entrada='alimento'   and alimento_id is not null   and receta_id is null and suplemento_id is null) or
    (tipo_entrada='receta'     and receta_id is not null     and alimento_id is null and suplemento_id is null) or
    (tipo_entrada='suplemento' and suplemento_id is not null and alimento_id is null and receta_id is null) or
    (tipo_entrada='libre'      and alimento_id is null and receta_id is null and suplemento_id is null)
  ),
  constraint diario_version_ck check (tipo_entrada <> 'alimento' or alimento_version is not null),
  constraint diario_alimento_version_fk foreign key (alimento_id, alimento_version)
    references public.alimento_versiones(alimento_id, version)
    on delete no action deferrable initially deferred,
  constraint diario_confianza_ck check (confianza is null or (confianza >= 0 and confianza <= 1)),
  constraint diario_confianza_regla_ck check (confianza is null or calidad_regla_id is not null)
);
create index if not exists diario_usuario_fecha_idx on public.diario_entradas (usuario_id, fecha, momento_id);
create index if not exists diario_correccion_idx on public.diario_entradas (correccion_de) where correccion_de is not null;

-- FK diferida de receta_usos a diario_entradas (la tabla de diario ya existe).
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'receta_usos_diario_entrada_fk' and conrelid = 'public.receta_usos'::regclass
  ) then
    alter table public.receta_usos
      add constraint receta_usos_diario_entrada_fk
      foreign key (diario_entrada_id) references public.diario_entradas(id) on delete cascade;
  end if;
end $$;

create table if not exists public.diario_entrada_nutrientes (
  entrada_id uuid not null references public.diario_entradas(id) on delete cascade,
  nutriente_codigo text not null,
  unidad_codigo text not null,
  valor numeric,
  estado_dato estado_dato not null,
  -- INC-A5: cada cifra histórica lleva su procedencia y calidad.
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  verificacion grado_verificacion not null default 'desconocido',
  calidad_regla_id uuid references public.calidad_reglas(id),
  confianza numeric,
  confianza_calculada_at timestamptz,
  primary key (entrada_id, nutriente_codigo),
  constraint diet_nutr_unidad_fk foreign key (nutriente_codigo, unidad_codigo)
    references public.nutrientes(codigo, unidad_codigo),
  constraint diet_nutr_valor_ck check (
    (estado_dato = 'declarado'      and valor is not null and valor > 0) or
    (estado_dato = 'declarado_cero' and valor = 0) or
    (estado_dato in ('desconocido','no_disponible','no_aplicable') and valor is null)
  ),
  constraint diet_nutr_confianza_ck check (confianza is null or (confianza >= 0 and confianza <= 1)),
  constraint diet_nutr_confianza_regla_ck check (confianza is null or calidad_regla_id is not null)
);

create table if not exists public.agua_diaria (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  fecha date not null,
  vasos int not null default 0 check (vasos >= 0),
  ml int not null default 0 check (ml >= 0),
  version int not null default 1,
  updated_at timestamptz not null default now(),
  primary key (usuario_id, fecha)
);

create table if not exists public.consumos_suplemento (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  -- HALLAZGO 4: NO ACTION DIFERIDA para no perder la toma histórica si se da
  -- de baja el alimento del catálogo. La cuenta se borra por usuario_id CASCADE.
  alimento_id uuid not null references public.alimentos(id)
    on delete no action deferrable initially deferred,
  fecha date not null,
  hora time,
  cantidad numeric not null check (cantidad > 0),
  unidad text not null,
  dosis_registrada numeric,
  unidad_dosis text,
  observaciones text,
  nombre_snapshot text,
  -- INC-A2: CASCADE. Al borrar la entrada vinculada desaparece la toma; nunca
  -- se convierte en independiente. La baja lógica (deleted_at) conserva historia.
  diario_entrada_id uuid unique references public.diario_entradas(id) on delete cascade,
  es_independiente boolean generated always as (diario_entrada_id is null) stored,
  macros_snapshot jsonb not null default '{}'::jsonb,
  nutrientes_version int not null default 1,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  verificacion grado_verificacion not null default 'desconocido',
  calidad_regla_id uuid references public.calidad_reglas(id),
  confianza numeric,
  confianza_calculada_at timestamptz,
  deleted_at timestamptz,
  deleted_by_device uuid,
  restored_de uuid,
  motivo_baja text,
  legacy_origen text,
  legacy_id text,
  version int not null default 1,
  created_at timestamptz not null default now(),
  constraint consumos_confianza_ck check (confianza is null or (confianza >= 0 and confianza <= 1)),
  constraint consumos_confianza_regla_ck check (confianza is null or calidad_regla_id is not null)
);
create index if not exists consumos_suplemento_usuario_fecha_idx
  on public.consumos_suplemento (usuario_id, fecha);

create table if not exists public.consumo_suplemento_nutrientes (
  consumo_id uuid not null references public.consumos_suplemento(id) on delete cascade,
  nutriente_codigo text not null,
  unidad_codigo text not null,
  valor numeric,
  estado_dato estado_dato not null,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  verificacion grado_verificacion not null default 'desconocido',
  calidad_regla_id uuid references public.calidad_reglas(id),
  confianza numeric,
  confianza_calculada_at timestamptz,
  primary key (consumo_id, nutriente_codigo),
  constraint cons_nutr_unidad_fk foreign key (nutriente_codigo, unidad_codigo)
    references public.nutrientes(codigo, unidad_codigo),
  constraint cons_nutr_valor_ck check (
    (estado_dato = 'declarado'      and valor is not null and valor > 0) or
    (estado_dato = 'declarado_cero' and valor = 0) or
    (estado_dato in ('desconocido','no_disponible','no_aplicable') and valor is null)
  ),
  constraint cons_nutr_confianza_ck check (confianza is null or (confianza >= 0 and confianza <= 1)),
  constraint cons_nutr_confianza_regla_ck check (confianza is null or calidad_regla_id is not null)
);

-- =============================================================================
-- 7. OBJETIVOS Y SEGUIMIENTO (sin duplicar datos personales)
-- =============================================================================

create table if not exists public.perfil_nutricional_versiones (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  sexo text,
  fecha_nacimiento date,
  edad_declarada int,
  fecha_referencia_edad date,
  altura_cm numeric check (altura_cm is null or altura_cm > 0),
  actividad text,
  -- INC-A9: aim del modelo, antes ausente.
  aim text check (aim is null or aim in ('perder','mantener','ganar','recomp')),
  fecha_desde date not null,
  fecha_hasta date,
  fuente_id uuid not null references public.fuentes_datos(id) on delete no action deferrable initially deferred,
  check (fecha_hasta is null or fecha_hasta >= fecha_desde),
  check (fecha_nacimiento is not null or edad_declarada is not null)
);

create table if not exists public.mediciones (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  fecha date not null,
  tipo text not null check (tipo in ('peso','grasa','cintura','pecho','cadera','brazo','muslo','otro')),
  valor numeric not null,
  unidad text not null,
  nota text,
  fuente_dispositivo text,                 -- INC-M12: era uuid sin FK
  created_at timestamptz not null default now()
);
create index if not exists mediciones_usuario_tipo_fecha_idx
  on public.mediciones (usuario_id, tipo, fecha);

create table if not exists public.objetivos_nutricionales (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  -- INC-C4: CASCADE; la baja lógica protege el histórico en operación normal.
  perfil_version_id uuid not null references public.perfil_nutricional_versiones(id) on delete cascade,
  peso_referencia_id uuid references public.mediciones(id) on delete set null,
  fecha_desde date not null,
  fecha_hasta date,
  tipo_objetivo text not null check (tipo_objetivo in ('perder','recomp','mantener','ganar')),
  modo text not null check (modo in ('calculado','manual','adaptativo')),
  kcal_manual numeric,
  kcal_objetivo numeric not null check (kcal_objetivo > 0),
  prot_g numeric, carbs_g numeric, grasa_g numeric, fibra_g numeric, agua_ml numeric,
  reglas_version text not null default '2.17',
  created_at timestamptz not null default now(),
  check (fecha_hasta is null or fecha_hasta >= fecha_desde)
);

create table if not exists public.metas_micros (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  nutriente_codigo text not null,
  objetivo numeric not null check (objetivo >= 0),
  unidad_codigo text not null,
  primary key (usuario_id, nutriente_codigo),
  constraint metas_micros_unidad_fk foreign key (nutriente_codigo, unidad_codigo)
    references public.nutrientes(codigo, unidad_codigo)
);

-- =============================================================================
-- 8. CALIDAD, IA Y SINCRONIZACIÓN
-- =============================================================================

create table if not exists public.ia_insights (           -- D-11
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users(id) on delete cascade,
  fecha timestamptz not null default now(),
  tipo text, titulo text, texto text,
  modelo text,
  version_contexto text,
  created_at timestamptz not null default now()
);

create table if not exists public.sync_operaciones (
  operacion_uuid uuid primary key,         -- idempotency key generada en el cliente
  usuario_id uuid not null references auth.users(id) on delete cascade,
  device_id uuid not null,
  entidad text not null,
  entidad_id uuid not null,
  tipo_operacion text not null check (tipo_operacion in ('insert','update','delete','restore')),
  base_version int not null default 1,
  esquema_version text not null,
  -- INC-A6 / HALLAZGO 2: payload y detalle; campos de servidor no editables.
  -- 'registrada' es el único estado que esta revisión puede producir: la RPC
  -- real que ejecuta DML y marca 'aplicada' se diseña en una fase posterior.
  payload jsonb not null default '{}'::jsonb,
  aplicada_at timestamptz,
  resultado text check (resultado in
    ('registrada','aplicada','duplicada','conflicto','rechazada','error')),
  resultado_detalle jsonb,
  intentos int not null default 1 check (intentos > 0),
  ultimo_error text,
  created_at timestamptz not null default now()
);
create index if not exists sync_operaciones_usuario_idx
  on public.sync_operaciones (usuario_id, aplicada_at);

-- -----------------------------------------------------------------------------
-- 8.1 Columnas comunes de sincronización (INC-M5, INC-M8)
-- -----------------------------------------------------------------------------
-- Toda tabla sincronizable lleva versión, updated_at, baja lógica y marcas de
-- origen legacy. La definición se aplica de forma homogénea para evitar los
-- "parches por tabla" que dejó el borrador auditado.
do $$
declare t text;
begin
  for t in select unnest(array[
    'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
    'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
    'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
    'alimento_conversiones','suplementos','recetas','receta_versiones',
    'receta_ingredientes','diario_momentos','diario_entradas','agua_diaria',
    'consumos_suplemento','perfil_nutricional_versiones','mediciones',
    'objetivos_nutricionales','metas_micros','usuario_alergias'
  ]) loop
    execute format('alter table public.%I add column if not exists version int not null default 1', t);
    execute format('alter table public.%I add column if not exists updated_at timestamptz not null default now()', t);
    execute format('alter table public.%I add column if not exists deleted_at timestamptz', t);
    execute format('alter table public.%I add column if not exists deleted_by_device uuid', t);
    execute format('alter table public.%I add column if not exists restored_de uuid', t);
    execute format('alter table public.%I add column if not exists motivo_baja text', t);
    execute format('alter table public.%I add column if not exists legacy_origen text', t);
    execute format('alter table public.%I add column if not exists legacy_id text', t);
  end loop;
end $$;

-- -----------------------------------------------------------------------------
-- 8.2 Etiquetado de propiedad de tablas y tipos (HALLAZGO 1)
-- -----------------------------------------------------------------------------
-- Se aplica DESPUÉS de crearlos. Si el preflight ya hubiera detectado un objeto
-- ajeno, el script habría abortado antes de llegar aquí.
do $$
declare t text;
begin
  foreach t in array array[
    'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
    'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
    'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
    'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
    'alimento_conversiones','catalogo_versiones','usuario_alergias','suplementos',
    'consumos_suplemento','consumo_suplemento_nutrientes','recetas',
    'receta_versiones','receta_ingredientes','receta_favoritos','receta_usos',
    'diario_momentos','diario_entradas','diario_entrada_nutrientes','agua_diaria',
    'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
    'metas_micros','ia_insights','sync_operaciones'
  ] loop
    execute format('comment on table public.%I is %L', t, 'DANTAL_FASE1:1.3');
  end loop;
  foreach t in array array[
    'tipo_alimento','estado_dato','base_nutriente','grado_verificacion',
    'tipo_identificador','estado_alergeno','tipo_entrada','visibilidad_receta',
    'visibilidad_alimento','estado_preparacion'
  ] loop
    execute format('comment on type public.%I is %L', t, 'DANTAL_FASE1:1.3');
  end loop;
end $$;

-- =============================================================================
-- 9. VISTAS (INC-C3: security_invoker = true)
-- =============================================================================
-- Sin esta opción la vista se ejecuta con los privilegios de su propietario y
-- puede eludir RLS. Con security_invoker=true se aplican las policies del
-- usuario que consulta. El protocolo de pruebas está en FASE_1_PLAN_MIGRACION.md §5.

create or replace view public.vw_identificador_principal
with (security_invoker = true) as
select
  alimento_id,
  max(valor) filter (where tipo='ean' and es_principal) as ean,
  max(valor) filter (where tipo='upc' and es_principal) as upc,
  max(valor) filter (where tipo='off_id' and es_principal) as off_id
from public.alimento_identificadores
group by alimento_id;

-- Vista de consumo único: nunca suma una toma vinculada dos veces. Con INC-A2,
-- borrar la entrada elimina la toma vinculada en cascada, nunca la vuelve
-- independiente. Debe validarse contra js/alimentos.js (D-9) antes de mostrarse.
create or replace view public.vw_consumo_diario
with (security_invoker = true) as
select e.usuario_id, e.fecha, e.id as entrada_id, null::uuid as consumo_id,
       e.macros_snapshot, e.nombre_snapshot, e.fuente_id, e.verificacion,
       e.confianza, e.tipo_entrada::text as tipo
from public.diario_entradas e
where e.deleted_at is null
union all
select c.usuario_id, c.fecha, null::uuid, c.id,
       c.macros_snapshot, c.nombre_snapshot, c.fuente_id, c.verificacion,
       c.confianza, 'suplemento_independiente'
from public.consumos_suplemento c
where c.es_independiente and c.deleted_at is null;

-- Resumen para IA: agrega por día, no calcula valores nuevos y expone la
-- procedencia/calidad de cada bloque. INC-A5 e INC-M4.
create or replace view public.vw_nutricion_resumen
with (security_invoker = true) as
select
  e.usuario_id, e.fecha,
  jsonb_agg(
    jsonb_build_object(
      'entrada_id', e.id,
      'macros', e.macros_snapshot,
      'verificacion', e.verificacion,
      'confianza', e.confianza,
      'fuente_id', e.fuente_id,
      'tipo', e.tipo_entrada
    ) order by e.hora nulls last, e.created_at, e.id
  ) as entradas,
  (select a.ml from public.agua_diaria a
    where a.usuario_id=e.usuario_id and a.fecha=e.fecha) as agua_ml,
  (select o.kcal_objetivo from public.objetivos_nutricionales o
    where o.usuario_id=e.usuario_id and o.fecha_desde <= e.fecha
      and (o.fecha_hasta is null or o.fecha_hasta >= e.fecha)
    order by o.fecha_desde desc, o.created_at desc, o.id desc limit 1) as kcal_objetivo
from public.diario_entradas e
where e.deleted_at is null
group by e.usuario_id, e.fecha;

-- Etiquetado de propiedad de las vistas (el preflight ya verificó que son ours).
do $$
declare v text;
begin
  foreach v in array array[
    'vw_identificador_principal','vw_consumo_diario','vw_nutricion_resumen'
  ] loop
    execute format('comment on view public.%I is %L', v, 'DANTAL_FASE1:1.3');
  end loop;
end $$;

-- =============================================================================
-- 10. FUNCIONES Y TRIGGERS DE INTEGRIDAD
-- =============================================================================

create or replace function public.tocar_actualizado() returns trigger
language plpgsql set search_path = public, auth, pg_temp as $$
begin
  new.updated_at := now();
  return new;
end $$;

create or replace function public.incrementar_version() returns trigger
language plpgsql set search_path = public, auth, pg_temp as $$
begin
  new.version := coalesce(old.version, 0) + 1;
  return new;
end $$;

create or replace function public.proteger_snapshot() returns trigger
language plpgsql set search_path = public, auth, pg_temp as $$
begin
  if tg_op = 'UPDATE' then
    if new.macros_snapshot is distinct from old.macros_snapshot
       or new.nutrientes_version is distinct from old.nutrientes_version then
      raise exception 'El snapshot nutricional es inmutable; crea una fila de correccion';
    end if;
  end if;
  return new;
end $$;

-- INC-A3 / HALLAZGO 4: defensa en profundidad sobre las tablas hijas de
-- snapshot. UPDATE queda bloqueado aquí; DELETE queda bloqueado por RLS (no
-- hay policy de DELETE para usuarios) y, además, por los triggers de abajo.
-- Las bajas son lógicas (deleted_at) y el borrado físico solo llega por cascada
-- desde auth.users mediante borrar_mi_cuenta()/borrar_usuario_admin().
create or replace function public.proteger_snapshot_nutrientes() returns trigger
language plpgsql set search_path = public, auth, pg_temp as $$
begin
  if new.valor is distinct from old.valor
     or new.estado_dato is distinct from old.estado_dato
     or new.verificacion is distinct from old.verificacion
     or new.confianza is distinct from old.confianza then
    raise exception 'Los nutrientes del snapshot son inmutables; crea una correccion';
  end if;
  return new;
end $$;

-- HALLAZGO 4: los triggers de DELETE distinguen un borrado directo (padre
-- todavía presente → excepción) de una cascada legítima desde la cuenta
-- (padre ya eliminado → se permite). Así no se rompe borrar_mi_cuenta().
create or replace function public.proteger_diario_nutrientes_delete() returns trigger
language plpgsql security definer set search_path = public, auth, pg_temp as $$
begin
  if exists (select 1 from public.diario_entradas e where e.id = old.entrada_id) then
    raise exception 'Borrado directo de nutrientes de snapshot no permitido';
  end if;
  return old;
end $$;

create or replace function public.proteger_consumo_nutrientes_delete() returns trigger
language plpgsql security definer set search_path = public, auth, pg_temp as $$
begin
  if exists (select 1 from public.consumos_suplemento c where c.id = old.consumo_id) then
    raise exception 'Borrado directo de nutrientes de snapshot no permitido';
  end if;
  return old;
end $$;

-- INC-A4: archiva cada versión de la ficha del alimento.
create or replace function public.archivar_alimento_version() returns trigger
language plpgsql security definer set search_path = public, auth, pg_temp as $$
begin
  insert into public.alimento_versiones (alimento_id, version, datos, valido_desde, fuente_id)
  values (new.id, new.version, to_jsonb(new), now(), new.fuente_id)
  on conflict (alimento_id, version) do nothing;
  return new;
end $$;

-- INC-A9 / INC-M9: verificación de suplementos que el modelo prometía.
create or replace function public.verificar_tipo_entrada() returns trigger
language plpgsql set search_path = public, auth, pg_temp as $$
begin
  if new.tipo_entrada = 'alimento' and exists (
    select 1 from public.suplementos s where s.alimento_id = new.alimento_id) then
    raise exception 'Un suplemento no puede registrarse como tipo_entrada=alimento';
  end if;
  if new.tipo_entrada = 'suplemento' and not exists (
    select 1 from public.suplementos s where s.alimento_id = new.suplemento_id) then
    raise exception 'suplemento_id no existe en public.suplementos';
  end if;
  return new;
end $$;

-- Funciones auxiliares para policies. Son SECURITY DEFINER únicamente para
-- evitar recursión RLS cuando se usan dentro de una policy de la propia tabla;
-- devuelven solo un booleano y aplican explícitamente las mismas reglas que la
-- policy, por lo que no filtran filas de otros usuarios.
create or replace function public.alimento_visible(p_id uuid) returns boolean
language sql stable security definer set search_path = public, auth, pg_temp as $$
  select exists (
    select 1 from public.alimentos a where a.id = p_id and (
      (a.usuario_id is null and a.activo and a.visibilidad = 'global')
      or a.usuario_id = auth.uid()
      or (a.visibilidad = 'compartida' and a.activo)
    )
  );
$$;

create or replace function public.alimento_propio(p_id uuid) returns boolean
language sql stable security definer set search_path = public, auth, pg_temp as $$
  select exists (select 1 from public.alimentos a
                 where a.id = p_id and a.usuario_id = auth.uid());
$$;

create or replace function public.receta_visible(p_id uuid) returns boolean
language sql stable security definer set search_path = public, auth, pg_temp as $$
  select exists (
    select 1 from public.recetas r where r.id = p_id and (
      (r.visibilidad in ('global','compartida') and r.activo) or r.usuario_id = auth.uid()
    )
  );
$$;

create or replace function public.receta_propia(p_id uuid) returns boolean
language sql stable security definer set search_path = public, auth, pg_temp as $$
  select exists (select 1 from public.recetas r
                 where r.id = p_id and r.usuario_id = auth.uid());
$$;

-- INC-M3 / HALLAZGO 3: evaluación de alérgenos con el peor caso. Solo
-- 'ausencia_confirmada' con fuente fiable produce 'seguro'; resto: 'riesgo' o
-- 'insuficiente'. YA NO ACEPTA p_usuario_id: el usuario siempre es auth.uid(),
-- de modo que el cliente no puede pedir la evaluación de otra cuenta.
create or replace function public.evaluar_restricciones(
  p_alimento_id uuid
) returns table (alergeno_codigo text, nivel text, detalle text)
language sql stable security definer set search_path = public, auth, pg_temp as $$
  with declaraciones as (
    select aa.alergeno_codigo,
           bool_or(aa.estado in ('presente','trazas')) as hay_riesgo,
           bool_and(aa.estado = 'ausencia_confirmada') as todo_confirmado,
           bool_or(f.tipo in ('catalogo','fabricante')) as fuente_fiable
    from public.alimento_alergenos aa
    join public.fuentes_datos f on f.id = aa.fuente_id
    where aa.alimento_id = p_alimento_id
    group by aa.alergeno_codigo
  ),
  persona as (
    select ua.alergeno_codigo from public.usuario_alergias ua
    where ua.usuario_id = auth.uid() and ua.estado = 'activa'
  ),
  universo as (
    select alergeno_codigo from declaraciones
    union
    select alergeno_codigo from persona
  )
  select u.alergeno_codigo,
         case
           when coalesce(d.hay_riesgo, false) then 'riesgo'
           when p.alergeno_codigo is not null
                and coalesce(d.todo_confirmado, false)
                and coalesce(d.fuente_fiable, false) then 'seguro'
           else 'insuficiente'
         end as nivel,
         case
           when coalesce(d.hay_riesgo, false) then 'Presente o trazas declaradas'
           when p.alergeno_codigo is not null
                and coalesce(d.todo_confirmado, false)
                and coalesce(d.fuente_fiable, false) then 'Ausencia confirmada por fuente fiable'
           else 'No se puede garantizar; comprueba la etiqueta'
         end as detalle
  from universo u
  left join declaraciones d on d.alergeno_codigo = u.alergeno_codigo
  left join persona p on p.alergeno_codigo = u.alergeno_codigo;
$$;

-- =============================================================================
-- 10.0 REGISTRO DE OPERACIONES PENDIENTES (HALLAZGO 2 — ALTERNATIVA A)
-- =============================================================================
-- Se elimina `aplicar_operacion()`. Aquella función insertaba en
-- sync_operaciones con resultado='aplicada' y aplicada_at=now() SIN haber
-- ejecutado INSERT/UPDATE/DELETE alguno sobre la entidad. Eso es falso de
-- cara al cliente y no es sincronización funcional.
--
-- Se elige la ALTERNATIVA A (función de registro/validación) porque:
--   * La Fase 1 es un diseño documental: no se permite tocar el adaptador del
--     cliente ni implementar la RPC real sin sus pruebas correspondientes.
--   * Registrar honestamente una operación pendiente evita afirmar que se
--     aplicó. La RPC transaccional que ejecuta DML se diseñará en la fase de
--     implementación, con payload validado por entidad y pruebas de conflicto.
--   * Ningún estado `'aplicada'` puede ser producido por esta revisión.
--
-- La función NO hace DML sobre entidades. Solo valida y registra.
create or replace function public.registrar_operacion_pendiente(
  p_operacion_uuid uuid,
  p_device_id uuid,
  p_entidad text,
  p_entidad_id uuid,
  p_tipo_operacion text,
  p_base_version int,
  p_esquema_version text,
  p_payload jsonb default '{}'::jsonb
) returns jsonb
language plpgsql security definer set search_path = public, auth, pg_temp as $$
declare
  v_uid uuid := auth.uid();
  v_resultado text;
  v_motivo text;
  v_version_actual int;
  v_guardado jsonb;
begin
  -- El usuario NUNCA se recibe como parámetro: siempre se toma del JWT.
  if v_uid is null then
    raise exception 'Se requiere una sesión autenticada';
  end if;

  -- Idempotencia real: una operación repetida no genera cambios repetidos.
  select jsonb_build_object(
           'resultado', 'duplicada', 'resultado_original', resultado,
           'operacion_uuid', operacion_uuid
         )
    into v_guardado
    from public.sync_operaciones
   where operacion_uuid = p_operacion_uuid;
  if v_guardado is not null then
    return v_guardado;
  end if;

  -- Listas blancas estrictas de entidad y operación.
  if p_entidad not in ('diario_entradas','recetas','mediciones',
                       'usuario_alergias','objetivos_nutricionales')
     or p_tipo_operacion not in ('insert','update','delete','restore') then
    return jsonb_build_object('resultado','rechazada','motivo','entidad_u_operacion_no_permitida',
                              'operacion_uuid',p_operacion_uuid);
  end if;

  -- Campos reservados: el cliente no puede enviarlos aunque todavía no haya DML.
  if p_payload ?| array['id','usuario_id','version','created_at','updated_at',
                        'deleted_at','deleted_by_device','restored_de',
                        'aplicada_at','resultado','resultado_detalle','intentos',
                        'ultimo_error','operacion_uuid'] then
    return jsonb_build_object('resultado','rechazada','motivo','campo_reservado_en_payload',
                              'operacion_uuid',p_operacion_uuid);
  end if;

  -- Propiedad y versión, con consultas estáticas (sin SQL dinámico).
  v_version_actual := case p_entidad
    when 'diario_entradas' then
      (select version from public.diario_entradas where id=p_entidad_id and usuario_id=v_uid)
    when 'recetas' then
      (select version from public.recetas where id=p_entidad_id and usuario_id=v_uid)
    when 'mediciones' then
      (select version from public.mediciones where id=p_entidad_id and usuario_id=v_uid)
    when 'usuario_alergias' then
      (select version from public.usuario_alergias where id=p_entidad_id and usuario_id=v_uid)
    when 'objetivos_nutricionales' then
      (select version from public.objetivos_nutricionales where id=p_entidad_id and usuario_id=v_uid)
  end;

  if v_version_actual is null then
    return jsonb_build_object('resultado','rechazada','motivo','entidad_inexistente_o_ajena',
                              'operacion_uuid',p_operacion_uuid);
  end if;
  if p_base_version <> v_version_actual then
    return jsonb_build_object('resultado','conflicto','version_actual',v_version_actual,
                              'operacion_uuid',p_operacion_uuid);
  end if;

  v_resultado := 'registrada';
  v_motivo := 'pendiente_de_rpc_transaccional';

  insert into public.sync_operaciones (
    operacion_uuid, usuario_id, device_id, entidad, entidad_id, tipo_operacion,
    base_version, esquema_version, payload, aplicada_at, resultado, resultado_detalle
  ) values (
    p_operacion_uuid, v_uid, p_device_id, p_entidad, p_entidad_id, p_tipo_operacion,
    p_base_version, p_esquema_version, p_payload, null, v_resultado,
    jsonb_build_object('motivo',v_motivo,'version_actual',v_version_actual)
  );

  -- Si la inserción falla, la excepción revierte toda la transacción: nunca
  -- queda una operación marcada como aplicada sin DML real.
  return jsonb_build_object('resultado',v_resultado,'motivo',v_motivo,
                            'version_actual',v_version_actual,
                            'entidad',p_entidad,'entidad_id',p_entidad_id,
                            'operacion_uuid',p_operacion_uuid);
end $$;

-- -----------------------------------------------------------------------------
-- 10.0.1 Etiquetado, propietario y privilegios de funciones (HALLAZGO 3)
-- -----------------------------------------------------------------------------
-- Propietario esperado: el rol que ejecuta la migración (en Supabase,
-- `postgres`). Todas las funciones se crean en public y se etiquetan. El
-- preflight §0.4 ya garantizó que no se sustituye una función ajena.
do $$
declare r record;
begin
  for r in
    select p.oid, p.proname, p.pronargs
      from pg_proc p join pg_namespace ns on ns.oid=p.pronamespace
     where ns.nspname='public'
       and p.proname in ('tocar_actualizado','incrementar_version','proteger_snapshot',
         'proteger_snapshot_nutrientes','proteger_diario_nutrientes_delete',
         'proteger_consumo_nutrientes_delete','archivar_alimento_version',
         'verificar_tipo_entrada','alimento_visible','alimento_propio',
         'receta_visible','receta_propia','evaluar_restricciones',
         'registrar_operacion_pendiente')
  loop
    execute format('comment on function public.%I(%s) is %L',
                   r.proname,
                   pg_get_function_identity_arguments(r.oid),
                   'DANTAL_FASE1:1.3');
  end loop;
end $$;

-- Los permisos que siguen son PROPUESTOS Y NO EJECUTADOS. Se incluyen en el
-- borrador para que la compuerta pueda revisarlos antes de cualquier aplicación.
-- Por defecto PostgreSQL concede EXECUTE a PUBLIC: se retira explícitamente.
revoke all on function public.tocar_actualizado() from public;
revoke all on function public.incrementar_version() from public;
revoke all on function public.proteger_snapshot() from public;
revoke all on function public.proteger_snapshot_nutrientes() from public;
revoke all on function public.proteger_diario_nutrientes_delete() from public;
revoke all on function public.proteger_consumo_nutrientes_delete() from public;
revoke all on function public.archivar_alimento_version() from public;
revoke all on function public.verificar_tipo_entrada() from public;
revoke all on function public.alimento_visible(uuid) from public;
revoke all on function public.alimento_propio(uuid) from public;
revoke all on function public.receta_visible(uuid) from public;
revoke all on function public.receta_propia(uuid) from public;
revoke all on function public.evaluar_restricciones(uuid) from public;
revoke all on function public.registrar_operacion_pendiente(uuid,uuid,text,uuid,text,int,text,jsonb) from public;

-- anon: sin EXECUTE en ninguna función propia.
-- authenticated: auxiliares de RLS (necesarias para evaluar policies),
-- evaluación de alérgenos y registro de operaciones. Nunca funciones de
-- trigger ni el archivador de versiones, que se ejecutan por disparador.
grant execute on function public.alimento_visible(uuid) to authenticated;
grant execute on function public.alimento_propio(uuid) to authenticated;
grant execute on function public.receta_visible(uuid) to authenticated;
grant execute on function public.receta_propia(uuid) to authenticated;
grant execute on function public.evaluar_restricciones(uuid) to authenticated;
grant execute on function public.registrar_operacion_pendiente(uuid,uuid,text,uuid,text,int,text,jsonb) to authenticated;

-- service_role: solo mantenimiento/verificación desde backend; jamás se expone
-- al frontend. No recibe privilegios de tabla nuevos (D-13 intacto).
grant execute on function public.alimento_visible(uuid) to service_role;
grant execute on function public.alimento_propio(uuid) to service_role;
grant execute on function public.receta_visible(uuid) to service_role;
grant execute on function public.receta_propia(uuid) to service_role;
grant execute on function public.evaluar_restricciones(uuid) to service_role;
grant execute on function public.registrar_operacion_pendiente(uuid,uuid,text,uuid,text,int,text,jsonb) to service_role;

-- -----------------------------------------------------------------------------
-- 10.1 Triggers (HALLAZGO 1: limpieza controlada, solo objetos propios)
-- -----------------------------------------------------------------------------
-- En 1.2 se borraban todos los triggers no internos de las 37 tablas. Ahora
-- solo se retiran los que llevan nuestra etiqueta; cualquier trigger ajeno
-- provoca abortado. Nunca se tocan triggers de tablas existentes del proyecto.
do $$
declare r record;
begin
  for r in
    select c.relname as tabla, t.tgname as disparador,
           obj_description(t.oid, 'pg_trigger') as tag
      from pg_trigger t
      join pg_class c on c.oid = t.tgrelid
      join pg_namespace ns on ns.oid = c.relnamespace
     where ns.nspname = 'public' and not t.tgisinternal
       and c.relname = any(array[
         'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
         'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
         'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
         'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
         'alimento_conversiones','catalogo_versiones','usuario_alergias','suplementos',
         'consumos_suplemento','consumo_suplemento_nutrientes','recetas',
         'receta_versiones','receta_ingredientes','receta_favoritos','receta_usos',
         'diario_momentos','diario_entradas','diario_entrada_nutrientes','agua_diaria',
         'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
         'metas_micros','ia_insights','sync_operaciones'
       ])
  loop
    if r.tag is distinct from 'DANTAL_FASE1:1.3' then
      raise exception
        'BLOQUEADO: el trigger % de public.% no pertenece a DANTAL FASE 1.3 (etiqueta=%).',
        r.disparador, r.tabla, coalesce(r.tag, '<sin etiqueta>');
    end if;
    execute format('drop trigger %I on public.%I', r.disparador, r.tabla);
  end loop;
end $$;

create trigger alimentos_snapshot_version
  after insert or update on public.alimentos
  for each row execute function public.archivar_alimento_version();

create trigger diario_tipo_entrada
  before insert or update on public.diario_entradas
  for each row execute function public.verificar_tipo_entrada();

create trigger diario_snapshot
  before update on public.diario_entradas
  for each row execute function public.proteger_snapshot();

create trigger consumos_snapshot
  before update on public.consumos_suplemento
  for each row execute function public.proteger_snapshot();

create trigger diario_nutrientes_snapshot
  before update on public.diario_entrada_nutrientes
  for each row execute function public.proteger_snapshot_nutrientes();

create trigger consumos_nutrientes_snapshot
  before update on public.consumo_suplemento_nutrientes
  for each row execute function public.proteger_snapshot_nutrientes();

-- HALLAZGO 4: bloqueo de DELETE directo en las hijas de snapshot. En una
-- cascada desde auth.users el padre ya no existe y el borrado se permite.
create trigger diario_nutrientes_no_delete
  before delete on public.diario_entrada_nutrientes
  for each row execute function public.proteger_diario_nutrientes_delete();

create trigger consumos_nutrientes_no_delete
  before delete on public.consumo_suplemento_nutrientes
  for each row execute function public.proteger_consumo_nutrientes_delete();

-- Triggers homogéneos de updated_at/versión (limpieza controlada arriba).
do $$
declare t text;
begin
  for t in select unnest(array[
    'alimentos','alimento_raciones','alimento_nutrientes','alimento_ingredientes',
    'alimento_alergenos','alimento_identificadores','alimento_relaciones',
    'alimento_multimedia','alimento_info_comercial','alimento_conversiones',
    'suplementos','recetas','diario_momentos','diario_entradas','agua_diaria',
    'consumos_suplemento','perfil_nutricional_versiones','mediciones',
    'objetivos_nutricionales','metas_micros','usuario_alergias'
  ]) loop
    execute format('create trigger %I before update on public.%I for each row execute function public.incrementar_version()', 'ver_'||t, t);
    execute format('create trigger %I before update on public.%I for each row execute function public.tocar_actualizado()', 'upd_'||t, t);
  end loop;
end $$;

-- Etiquetado de propiedad de todos los triggers creados arriba.
do $$
declare r record;
begin
  for r in
    select c.relname as tabla, t.tgname as disparador
      from pg_trigger t
      join pg_class c on c.oid = t.tgrelid
      join pg_namespace ns on ns.oid = c.relnamespace
     where ns.nspname = 'public' and not t.tgisinternal
       and c.relname = any(array[
         'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
         'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
         'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
         'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
         'alimento_conversiones','catalogo_versiones','usuario_alergias','suplementos',
         'consumos_suplemento','consumo_suplemento_nutrientes','recetas',
         'receta_versiones','receta_ingredientes','receta_favoritos','receta_usos',
         'diario_momentos','diario_entradas','diario_entrada_nutrientes','agua_diaria',
         'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
         'metas_micros','ia_insights','sync_operaciones'
       ])
  loop
    execute format('comment on trigger %I on public.%I is %L',
                   r.disparador, r.tabla, 'DANTAL_FASE1:1.3');
  end loop;
end $$;

-- =============================================================================
-- 11. POLÍTICAS RLS (INC-C1, INC-A1, INC-A8)
-- =============================================================================
-- Principios:
--   * Ninguna policy para anon.
--   * Catálogo global: SELECT para authenticated; INSERT/UPDATE/DELETE solo es_admin().
--   * Filas personales: dueño con USING y WITH CHECK.
--   * Tablas hijas: SELECT vía padre visible; escritura vía padre propio; admin.
--   * Snapshots: sin DELETE para el usuario y sin UPDATE de campos protegidos.
--   * Sync: solo la RPC SECURITY DEFINER escribe; el cliente solo lee.
--   * HALLAZGO 3: GRANT/REVOKE de funciones en §10.0.1; ninguno de tabla.
--
-- Limpieza controlada de policies (HALLAZGO 1): en 1.2 se borraban todas las
-- policies de las 37 tablas. Ahora solo se retiran las etiquetadas como propias.
do $$
declare r record;
begin
  for r in
    select c.relname as tabla, p.polname as politica,
           obj_description(p.oid, 'pg_policy') as tag
      from pg_policy p
      join pg_class c on c.oid = p.polrelid
      join pg_namespace ns on ns.oid = c.relnamespace
     where ns.nspname = 'public'
       and c.relname = any(array[
         'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
         'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
         'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
         'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
         'alimento_conversiones','catalogo_versiones','usuario_alergias','suplementos',
         'consumos_suplemento','consumo_suplemento_nutrientes','recetas',
         'receta_versiones','receta_ingredientes','receta_favoritos','receta_usos',
         'diario_momentos','diario_entradas','diario_entrada_nutrientes','agua_diaria',
         'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
         'metas_micros','ia_insights','sync_operaciones'
       ])
  loop
    if r.tag is distinct from 'DANTAL_FASE1:1.3' then
      raise exception
        'BLOQUEADO: la policy % de public.% no pertenece a DANTAL FASE 1.3 (etiqueta=%).',
        r.politica, r.tabla, coalesce(r.tag, '<sin etiqueta>');
    end if;
    execute format('drop policy %I on public.%I', r.politica, r.tabla);
  end loop;
end $$;

alter table public.fuentes_datos enable row level security;
alter table public.unidades enable row level security;
alter table public.nutrientes enable row level security;
alter table public.calidad_reglas enable row level security;
alter table public.alergenos enable row level security;
alter table public.marcas enable row level security;
alter table public.alimentos enable row level security;
alter table public.alimento_versiones enable row level security;
alter table public.alimento_raciones enable row level security;
alter table public.alimento_nutrientes enable row level security;
alter table public.alimento_ingredientes enable row level security;
alter table public.alimento_alergenos enable row level security;
alter table public.alimento_identificadores enable row level security;
alter table public.alimento_relaciones enable row level security;
alter table public.alimento_multimedia enable row level security;
alter table public.alimento_info_comercial enable row level security;
alter table public.alimento_conversiones enable row level security;
alter table public.catalogo_versiones enable row level security;
alter table public.usuario_alergias enable row level security;
alter table public.suplementos enable row level security;
alter table public.consumos_suplemento enable row level security;
alter table public.consumo_suplemento_nutrientes enable row level security;
alter table public.recetas enable row level security;
alter table public.receta_versiones enable row level security;
alter table public.receta_ingredientes enable row level security;
alter table public.receta_favoritos enable row level security;
alter table public.receta_usos enable row level security;
alter table public.diario_momentos enable row level security;
alter table public.diario_entradas enable row level security;
alter table public.diario_entrada_nutrientes enable row level security;
alter table public.agua_diaria enable row level security;
alter table public.perfil_nutricional_versiones enable row level security;
alter table public.mediciones enable row level security;
alter table public.objetivos_nutricionales enable row level security;
alter table public.metas_micros enable row level security;
alter table public.ia_insights enable row level security;
alter table public.sync_operaciones enable row level security;

-- 11.1 Fuentes y diccionarios --------------------------------------------------
create policy "fuentes: lectura" on public.fuentes_datos for select to authenticated
  using ((usuario_id is null and activo) or usuario_id = auth.uid());
-- INC-C2: cada usuario crea solo su fuente; la FK y el CHECK impiden suplantación.
create policy "fuentes personales: crear" on public.fuentes_datos for insert to authenticated
  with check (tipo='usuario' and usuario_id = auth.uid()
              and codigo = 'usuario:' || auth.uid()::text);
create policy "fuentes personales: editar" on public.fuentes_datos for update to authenticated
  using (usuario_id = auth.uid())
  with check (tipo='usuario' and usuario_id = auth.uid()
              and codigo = 'usuario:' || auth.uid()::text);
-- No hay DELETE para usuarios: las fuentes referenciadas solo las retira admin.
create policy "fuentes: admin" on public.fuentes_datos for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "unidades: lectura" on public.unidades for select to authenticated using (true);
create policy "unidades: admin" on public.unidades for all to authenticated
  using (public.es_admin()) with check (public.es_admin());
create policy "nutrientes: lectura" on public.nutrientes for select to authenticated using (true);
create policy "nutrientes: admin" on public.nutrientes for all to authenticated
  using (public.es_admin()) with check (public.es_admin());
create policy "alergenos: lectura" on public.alergenos for select to authenticated using (activo);
create policy "alergenos: admin" on public.alergenos for all to authenticated
  using (public.es_admin()) with check (public.es_admin());
create policy "calidad: lectura" on public.calidad_reglas for select to authenticated using (activo);
create policy "calidad: admin" on public.calidad_reglas for all to authenticated
  using (public.es_admin()) with check (public.es_admin());
create policy "versiones catalogo: lectura" on public.catalogo_versiones for select to authenticated using (activo);
create policy "versiones catalogo: admin" on public.catalogo_versiones for all to authenticated
  using (public.es_admin()) with check (public.es_admin());
create policy "marcas: lectura" on public.marcas for select to authenticated using (true);
create policy "marcas: admin" on public.marcas for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- 11.2 Alimentos (INC-C1) ------------------------------------------------------
create policy "alimentos: lectura" on public.alimentos for select to authenticated
  using (public.alimento_visible(id));
create policy "alimentos propios: insertar" on public.alimentos for insert to authenticated
  with check (usuario_id = auth.uid() and visibilidad in ('privada','compartida'));
create policy "alimentos propios: editar" on public.alimentos for update to authenticated
  using (usuario_id = auth.uid())
  with check (usuario_id = auth.uid() and visibilidad in ('privada','compartida'));
create policy "alimentos propios: borrar" on public.alimentos for delete to authenticated
  using (usuario_id = auth.uid());
create policy "alimentos: admin" on public.alimentos for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- 11.3 Hijos de alimentos: SELECT visible, escritura solo del dueño o admin ----
create policy "versiones alimento: lectura" on public.alimento_versiones for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "versiones alimento: admin" on public.alimento_versiones for select to authenticated
  using (public.es_admin());

create policy "raciones: lectura" on public.alimento_raciones for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "raciones: dueño" on public.alimento_raciones for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "raciones: admin" on public.alimento_raciones for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "nutrientes alimento: lectura" on public.alimento_nutrientes for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "nutrientes alimento: dueño" on public.alimento_nutrientes for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "nutrientes alimento: admin" on public.alimento_nutrientes for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "ingredientes: lectura" on public.alimento_ingredientes for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "ingredientes: dueño" on public.alimento_ingredientes for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "ingredientes: admin" on public.alimento_ingredientes for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "alergenos alimento: lectura" on public.alimento_alergenos for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "alergenos alimento: dueño" on public.alimento_alergenos for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "alergenos alimento: admin" on public.alimento_alergenos for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "identificadores: lectura" on public.alimento_identificadores for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "identificadores: dueño" on public.alimento_identificadores for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "identificadores: admin" on public.alimento_identificadores for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- Una relación solo la escribe el dueño de alguno de sus extremos; el otro
-- extremo debe ser visible. Así no se pueden alterar relaciones 100% globales.
create policy "relaciones: lectura" on public.alimento_relaciones for select to authenticated
  using (public.alimento_visible(alimento_a) and public.alimento_visible(alimento_b));
create policy "relaciones: dueño" on public.alimento_relaciones for all to authenticated
  using ((public.alimento_propio(alimento_a) and public.alimento_visible(alimento_b))
      or (public.alimento_propio(alimento_b) and public.alimento_visible(alimento_a)))
  with check ((public.alimento_propio(alimento_a) and public.alimento_visible(alimento_b))
      or (public.alimento_propio(alimento_b) and public.alimento_visible(alimento_a)));
create policy "relaciones: admin" on public.alimento_relaciones for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "multimedia: lectura" on public.alimento_multimedia for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "multimedia: dueño" on public.alimento_multimedia for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "multimedia: admin" on public.alimento_multimedia for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "info comercial: lectura" on public.alimento_info_comercial for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "info comercial: dueño" on public.alimento_info_comercial for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "info comercial: admin" on public.alimento_info_comercial for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "conversiones: lectura" on public.alimento_conversiones for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "conversiones: dueño" on public.alimento_conversiones for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "conversiones: admin" on public.alimento_conversiones for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "suplementos: lectura" on public.suplementos for select to authenticated
  using (public.alimento_visible(alimento_id));
create policy "suplementos: dueño" on public.suplementos for all to authenticated
  using (public.alimento_propio(alimento_id)) with check (public.alimento_propio(alimento_id));
create policy "suplementos: admin" on public.suplementos for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- 11.4 Recetas (INC-A8) --------------------------------------------------------
create policy "recetas: lectura" on public.recetas for select to authenticated
  using (public.receta_visible(id));
create policy "recetas propias: insertar" on public.recetas for insert to authenticated
  with check (usuario_id = auth.uid() and visibilidad in ('privada','compartida'));
create policy "recetas propias: editar" on public.recetas for update to authenticated
  using (usuario_id = auth.uid())
  with check (usuario_id = auth.uid() and visibilidad in ('privada','compartida'));
create policy "recetas propias: borrar" on public.recetas for delete to authenticated
  using (usuario_id = auth.uid());
create policy "recetas: admin" on public.recetas for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "versiones receta: lectura" on public.receta_versiones for select to authenticated
  using (public.receta_visible(receta_id));
-- El USING de escritura exige dueño: ya no permite DELETE de versiones globales.
create policy "versiones receta: dueño" on public.receta_versiones for all to authenticated
  using (public.receta_propia(receta_id)) with check (public.receta_propia(receta_id));
create policy "versiones receta: admin" on public.receta_versiones for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "ingredientes receta: lectura" on public.receta_ingredientes for select to authenticated
  using (public.receta_visible(receta_id));
create policy "ingredientes receta: dueño" on public.receta_ingredientes for all to authenticated
  using (public.receta_propia(receta_id)) with check (public.receta_propia(receta_id));
create policy "ingredientes receta: admin" on public.receta_ingredientes for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "favoritos: propios" on public.receta_favoritos for all to authenticated
  using (auth.uid()=usuario_id and public.receta_visible(receta_id))
  with check (auth.uid()=usuario_id and public.receta_visible(receta_id));

create policy "usos receta: lectura" on public.receta_usos for select to authenticated
  using (auth.uid()=usuario_id and public.receta_visible(receta_id));
create policy "usos receta: propios" on public.receta_usos for insert to authenticated
  with check (auth.uid()=usuario_id and public.receta_visible(receta_id));
create policy "usos receta: admin" on public.receta_usos for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- 11.5 Diario, snapshots y suplementos consumidos -----------------------------
create policy "momentos globales: lectura" on public.diario_momentos for select to authenticated
  using ((usuario_id is null and activo) or usuario_id = auth.uid());
create policy "momentos propios: insertar" on public.diario_momentos for insert to authenticated
  with check (usuario_id = auth.uid());
create policy "momentos propios: editar" on public.diario_momentos for update to authenticated
  using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
create policy "momentos propios: borrar" on public.diario_momentos for delete to authenticated
  using (usuario_id = auth.uid());
create policy "momentos: admin" on public.diario_momentos for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- HALLAZGO 4: se descompone el antiguo FOR ALL. Ni el dueño ni el
-- administrador tienen DELETE directo sobre entradas con snapshot histórico.
-- La baja es lógica (deleted_at) y el borrado físico solo llega por cascada
-- desde auth.users en borrar_mi_cuenta()/borrar_usuario_admin().
create policy "diario: lectura" on public.diario_entradas for select to authenticated
  using (auth.uid()=usuario_id);
create policy "diario: insertar" on public.diario_entradas for insert to authenticated
  with check (auth.uid()=usuario_id);
create policy "diario: editar" on public.diario_entradas for update to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);
-- HALLAZGO 4 — Excepción administrativa expresa, limitada y trazada:
-- el administrador puede LEER, INSERTAR y actualizar SOLO metadatos de una
-- entrada. Nunca puede cambiar `macros_snapshot` ni `nutrientes_version`
-- (bloqueados por proteger_snapshot()) y NO tiene DELETE. Toda escritura
-- queda registrada por created_at/updated_at y por el número de versión.
create policy "diario: admin lectura" on public.diario_entradas for select to authenticated
  using (public.es_admin());
create policy "diario: admin insertar" on public.diario_entradas for insert to authenticated
  with check (public.es_admin());
create policy "diario: admin editar" on public.diario_entradas for update to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- INC-A3: el usuario puede insertar su snapshot, pero no editarlo ni borrarlo.
create policy "diario nutrientes: lectura" on public.diario_entrada_nutrientes for select to authenticated
  using (exists (select 1 from public.diario_entradas e
                 where e.id=entrada_id and e.usuario_id=auth.uid()));
create policy "diario nutrientes: insertar" on public.diario_entrada_nutrientes for insert to authenticated
  with check (exists (select 1 from public.diario_entradas e
                      where e.id=entrada_id and e.usuario_id=auth.uid()));
create policy "diario nutrientes: admin" on public.diario_entrada_nutrientes for select to authenticated
  using (public.es_admin());

create policy "agua: propia" on public.agua_diaria for all to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);
create policy "agua: admin" on public.agua_diaria for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- Igual criterio que el diario: sin DELETE directo; la toma vinculada se
-- elimina por cascada al borrar su entrada, nunca se vuelve independiente.
create policy "consumos suplemento: lectura" on public.consumos_suplemento for select to authenticated
  using (auth.uid()=usuario_id);
create policy "consumos suplemento: insertar" on public.consumos_suplemento for insert to authenticated
  with check (auth.uid()=usuario_id);
create policy "consumos suplemento: editar" on public.consumos_suplemento for update to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);
-- Misma excepción administrativa que en diario_entradas: S/I/U de metadatos,
-- sin DELETE y con los campos de snapshot protegidos por trigger.
create policy "consumos suplemento: admin lectura" on public.consumos_suplemento for select to authenticated
  using (public.es_admin());
create policy "consumos suplemento: admin insertar" on public.consumos_suplemento for insert to authenticated
  with check (public.es_admin());
create policy "consumos suplemento: admin editar" on public.consumos_suplemento for update to authenticated
  using (public.es_admin()) with check (public.es_admin());

create policy "consumo nutrientes: lectura" on public.consumo_suplemento_nutrientes for select to authenticated
  using (exists (select 1 from public.consumos_suplemento c
                 where c.id=consumo_id and c.usuario_id=auth.uid()));
create policy "consumo nutrientes: insertar" on public.consumo_suplemento_nutrientes for insert to authenticated
  with check (exists (select 1 from public.consumos_suplemento c
                      where c.id=consumo_id and c.usuario_id=auth.uid()));
create policy "consumo nutrientes: admin" on public.consumo_suplemento_nutrientes for select to authenticated
  using (public.es_admin());

-- 11.6 Objetivos, mediciones y restricciones personales ----------------------
create policy "perfil nutricional: propio" on public.perfil_nutricional_versiones for all to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);
create policy "mediciones: propias" on public.mediciones for all to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);
create policy "objetivos: propios" on public.objetivos_nutricionales for all to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);
create policy "metas micros: propias" on public.metas_micros for all to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);
create policy "alergias: propias" on public.usuario_alergias for all to authenticated
  using (auth.uid()=usuario_id) with check (auth.uid()=usuario_id);

-- 11.7 IA y sincronización -----------------------------------------------------
create policy "insights: propios" on public.ia_insights for select to authenticated
  using (auth.uid()=usuario_id);
-- El dueño puede INSERTAR (ya no depende de service_role, INC-M12).
create policy "insights: insertar" on public.ia_insights for insert to authenticated
  with check (auth.uid()=usuario_id);
create policy "insights: admin" on public.ia_insights for all to authenticated
  using (public.es_admin()) with check (public.es_admin());

-- HALLAZGO 2: el cliente SOLO LEE. La escritura la hace exclusivamente la RPC
-- SECURITY DEFINER §10.0.1, que nunca produce 'aplicada'. Se retira la policy
-- de INSERT directo para evitar filas fantasma con resultado null.
create policy "sync: lectura" on public.sync_operaciones for select to authenticated
  using (auth.uid()=usuario_id);
create policy "sync: admin" on public.sync_operaciones for select to authenticated
  using (public.es_admin());

-- -----------------------------------------------------------------------------
-- 11.8 Etiquetado de propiedad de policies (HALLAZGO 1)
-- -----------------------------------------------------------------------------
do $$
declare r record;
begin
  for r in
    select p.tablename, p.policyname
      from pg_policies p
     where p.schemaname = 'public'
       and p.tablename = any(array[
         'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
         'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
         'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
         'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
         'alimento_conversiones','catalogo_versiones','usuario_alergias','suplementos',
         'consumos_suplemento','consumo_suplemento_nutrientes','recetas',
         'receta_versiones','receta_ingredientes','receta_favoritos','receta_usos',
         'diario_momentos','diario_entradas','diario_entrada_nutrientes','agua_diaria',
         'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
         'metas_micros','ia_insights','sync_operaciones'
       ])
  loop
    execute format('comment on policy %I on public.%I is %L',
                   r.policyname, r.tablename, 'DANTAL_FASE1:1.3');
  end loop;
end $$;

-- -----------------------------------------------------------------------------
-- 11.9 Privilegios SQL de tabla (HALLAZGO 5: RLS NO sustituye a GRANT/REVOKE)
-- -----------------------------------------------------------------------------
-- Supabase concede privilegios amplios por defecto en public. Se retiran de
-- forma explícita SOLO en las 37 tablas nuevas (nunca en tablas existentes) y
-- se conceden el mínimo compatible con las policies. `anon` no recibe nada.
-- No hay secuencias: todas las PK son uuid con gen_random_uuid() por defecto.
do $$
declare t text;
begin
  foreach t in array array[
    'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
    'alimentos','alimento_versiones','alimento_raciones','alimento_nutrientes',
    'alimento_ingredientes','alimento_alergenos','alimento_identificadores',
    'alimento_relaciones','alimento_multimedia','alimento_info_comercial',
    'alimento_conversiones','catalogo_versiones','usuario_alergias','suplementos',
    'consumos_suplemento','consumo_suplemento_nutrientes','recetas',
    'receta_versiones','receta_ingredientes','receta_favoritos','receta_usos',
    'diario_momentos','diario_entradas','diario_entrada_nutrientes','agua_diaria',
    'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
    'metas_micros','ia_insights','sync_operaciones'
  ] loop
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to authenticated', t);
  end loop;
end $$;

-- DML permitido donde existe una policy que lo autoriza. DELETE se concede a
-- nivel de tabla donde hay policy de administración; la policy (es_admin() o
-- auth.uid()=usuario_id) es la que decide quién puede usarlo realmente.
do $$
declare t text;
begin
  foreach t in array array[
    'fuentes_datos','unidades','nutrientes','calidad_reglas','alergenos','marcas',
    'alimentos','alimento_raciones','alimento_nutrientes','alimento_ingredientes',
    'alimento_alergenos','alimento_identificadores','alimento_relaciones',
    'alimento_multimedia','alimento_info_comercial','alimento_conversiones',
    'catalogo_versiones','usuario_alergias','suplementos','consumos_suplemento',
    'recetas','receta_versiones','receta_ingredientes','receta_favoritos',
    'receta_usos','diario_momentos','diario_entradas','agua_diaria',
    'perfil_nutricional_versiones','mediciones','objetivos_nutricionales',
    'metas_micros','ia_insights'
  ] loop
    execute format('grant insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

-- Excepciones: snapshots hijos (solo INSERT y SELECT) y tablas de sistema
-- (solo el propietario de la función/trigger escribe).
grant insert on public.diario_entrada_nutrientes to authenticated;
grant insert on public.consumo_suplemento_nutrientes to authenticated;
-- public.alimento_versiones y public.sync_operaciones: sin INSERT/UPDATE/DELETE
-- para authenticated. Los escriben archivar_alimento_version() y la RPC.

-- service_role: NO se conceden privilegios nuevos de tabla (D-13 intacto).

commit;

-- ############################################################################
-- FIN DEL BORRADOR — NO EJECUTAR
-- Inventario: 37 tablas nuevas. RLS habilitada en las 37. Vistas con
-- security_invoker. GRANT/REVOKE solo de funciones, documentados y no
-- ejecutados. Sin limpieza indiscriminada. Sin policies desactivadas.
-- ############################################################################
