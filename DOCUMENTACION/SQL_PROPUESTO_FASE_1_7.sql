-- =====================================================================
-- MiEntrenamiento · PARCHE DE CORRECCIÓN FASE 1.7 (P1, P2, P3b)
-- ---------------------------------------------------------------------
-- ENTORNO LOCAL / COPIA DE TRABAJO. NO PRODUCCIÓN.
-- Se aplica DESPUÉS de DOCUMENTACION/SQL_PROPUESTO_FASE_1.sql (revisión 1.3).
-- NO sobrescribe ni sustituye la revisión 1.3.
--
-- Corrige:
--   P1  diario_entradas no validaba visibilidad de alimento_id / receta_id /
--       suplemento_id.
--   P2  receta_ingredientes no validaba visibilidad de alimento_id.
--   P3b diario_entradas no validaba que fuente_id fuera global o propia.
--
-- Estrategia: reforzar las policies RLS de escritura con las funciones
-- auxiliares existentes (alimento_visible, receta_visible) y una nueva
-- fuente_visible. No se tocan FK, triggers ni permissons administrativas.
-- =====================================================================

\set ON_ERROR_STOP on

-- ---------------------------------------------------------------------
-- 1. Helper de visibilidad de fuentes
-- ---------------------------------------------------------------------
-- SECURITY DEFINER únicamente para poder consultar fuentes_datos desde una
-- policy sin recursión RLS. search_path fijado. Devuelve solo un booleano y
-- aplica explícitamente la regla: fuente global activa o fuente propia según
-- auth.uid(). No acepta usuario_id del cliente. No incluye es_admin(): el rol
-- administrativo ya tiene sus propias policies y no necesita más permisos.
create or replace function public.fuente_visible(p_id uuid) returns boolean
language sql stable security definer
set search_path = public, auth, pg_temp
as $$
  select exists (
    select 1
    from public.fuentes_datos f
    where f.id = p_id
      and (
        (f.usuario_id is null and f.activo)
        or (auth.uid() is not null and f.usuario_id = auth.uid())
      )
  );
$$;

-- La función no debe ser ejecutable por PUBLIC: solo por los roles que ya
-- pueden usar las policies. service_role tiene BYPASSRLS y no la necesita,
-- pero se le concede para mantener coherencia con los helpers existentes.
revoke all on function public.fuente_visible(uuid) from public;
grant execute on function public.fuente_visible(uuid) to authenticated, service_role;

comment on function public.fuente_visible(uuid) is
  'Fase 1.7 — fuente global activa o propia según auth.uid(); solo booleano';

-- ---------------------------------------------------------------------
-- 2. P1 + P3b — public.diario_entradas
-- ---------------------------------------------------------------------
-- La INSERT/UPDATE policy anterior solo comprobaba auth.uid()=usuario_id.
-- La FK garantiza existencia, no autorización. Ahora se exige además que
-- cada referencia sea visible para el usuario autenticado y que la identidad
-- exista. USING mantiene la propiedad de la fila; WITH CHECK cubre INSERT y
-- UPDATE, por lo que no se puede sustituir una referencia válida por una
-- privada ajena.

drop policy if exists "diario: insertar" on public.diario_entradas;
create policy "diario: insertar" on public.diario_entradas
for insert to authenticated
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and (alimento_id   is null or public.alimento_visible(alimento_id))
  and (receta_id     is null or public.receta_visible(receta_id))
  and (suplemento_id is null or public.alimento_visible(suplemento_id))
  and public.fuente_visible(fuente_id)
);

drop policy if exists "diario: editar" on public.diario_entradas;
create policy "diario: editar" on public.diario_entradas
for update to authenticated
using (auth.uid() = usuario_id)
with check (
  auth.uid() is not null
  and auth.uid() = usuario_id
  and (alimento_id   is null or public.alimento_visible(alimento_id))
  and (receta_id     is null or public.receta_visible(receta_id))
  and (suplemento_id is null or public.alimento_visible(suplemento_id))
  and public.fuente_visible(fuente_id)
);

-- ---------------------------------------------------------------------
-- 3. P2 — public.receta_ingredientes
-- ---------------------------------------------------------------------
-- La policy "dueño" solo comprobaba receta_propia(receta_id). Se añaden:
--   · identidad autenticada;
--   · propiedad de la receta (ya existía, se hace explícita);
--   · visibilidad del alimento referenciado;
--   · visibilidad de la fuente.
-- USING y WITH CHECK se refuerzan por igual para cubrir UPDATE. Las policies
-- de lectura y administrador permanecen intactas.

drop policy if exists "ingredientes receta: dueño" on public.receta_ingredientes;
create policy "ingredientes receta: dueño" on public.receta_ingredientes
for all to authenticated
using (
  auth.uid() is not null
  and public.receta_propia(receta_id)
  and (alimento_id is null or public.alimento_visible(alimento_id))
  and public.fuente_visible(fuente_id)
)
with check (
  auth.uid() is not null
  and public.receta_propia(receta_id)
  and (alimento_id is null or public.alimento_visible(alimento_id))
  and public.fuente_visible(fuente_id)
);

-- ---------------------------------------------------------------------
-- Fin del parche Fase 1.7
-- ---------------------------------------------------------------------
