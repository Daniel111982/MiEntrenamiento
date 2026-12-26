-- =====================================================================
-- DanTal · Catálogos globales para todos los usuarios (2.72)
-- ---------------------------------------------------------------------
-- Pega ESTE archivo en Supabase → SQL Editor → New query → Run.
-- Es incremental e idempotente: se puede ejecutar más de una vez.
--
-- Problema que corrige: lo publicado desde el panel de administración
-- (ejercicios, alimentos y rutinas globales, y los avisos) solo lo podían
-- leer las cuentas autenticadas en la nube. Un usuario sin cuenta en la
-- nube, o con la sesión cerrada, no veía esos ejercicios ni alimentos.
-- Daniel pidió el 2026-12-26 que todos los usuarios tengan acceso a
-- todos los alimentos y ejercicios.
--
-- Qué cambia: lectura pública (rol anon, con la clave publicable que ya
-- viaja en la app) SOLO de las filas activas de `catalogos` y `avisos`.
-- Escribir, editar y borrar sigue siendo solo del administrador
-- (políticas «admin escribe» intactas), y lo oculto (activo = false)
-- sigue sin verlo nadie salvo el administrador. No se expone ningún
-- dato personal: son catálogos y avisos publicados a propósito.
-- =====================================================================

-- Catálogos globales: leer activos también sin cuenta.
drop policy if exists "catalogos - leer activos" on public.catalogos;
create policy "catalogos - leer activos"
  on public.catalogos for select
  to anon, authenticated
  using (activo);

revoke all on public.catalogos from anon;
grant select on public.catalogos to anon;
grant select, insert, update, delete on public.catalogos to authenticated;

-- Avisos globales: leer activos también sin cuenta.
drop policy if exists "avisos - leer activos" on public.avisos;
create policy "avisos - leer activos"
  on public.avisos for select
  to anon, authenticated
  using (activo);

revoke all on public.avisos from anon;
grant select on public.avisos to anon;
grant select, insert, update, delete on public.avisos to authenticated;
