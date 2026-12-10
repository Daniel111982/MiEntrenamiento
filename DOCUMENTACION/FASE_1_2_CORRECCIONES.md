# FASE 1.2 — Correcciones tras la auditoría Fase 1.1

**Fecha:** 2026-11-23. **Veredicto de partida:** `C. NO APTO`.

**Alcance:** solo documentación y borrador SQL. No se ha ejecutado SQL, no se han tocado datos ni permisos, no se ha modificado código ni `supabase/`, no se han hecho commits, no se ha iniciado Fase 2. `js/alimentos.js` sigue siendo el único motor nutricional.

**Inventario final del SQL:** 37 tablas nuevas, 37 con RLS habilitada, 3 vistas `security_invoker`, 96 policies, 0 `GRANT`/`REVOKE`, 0 marcadores de continuación.

## 1. Incidencias críticas (INC-C1..C5)

| ID | Problema auditado | Solución adoptada | Ubicación concreta |
|---|---|---|---|
| INC-C1 | Hijos del catálogo global escribibles por `authenticated` | Policies separadas: `SELECT` vía `alimento_visible()` / `receta_visible()`; escritura solo `alimento_propio()` / `receta_propia()` o `es_admin()`. Catálogo global = solo lectura. | SQL §11.2, §11.3, §11.4 (`alimentos: lectura`, `alimentos propios: insertar/editar/borrar`, `alimentos: admin`, `raciones: dueño`, `versiones receta: dueño`, etc.); modelo §4; plan §4.2-4.3. |
| INC-C2 | Fuentes `usuario:<uuid>` sin mecanismo seguro | `usuario_id uuid unique references auth.users(id) on delete cascade` + `CHECK` que exige `tipo='usuario' ⇔ usuario_id no nulo` y `codigo='usuario:'||usuario_id`. Policy de INSERT/UPDATE con `usuario_id = auth.uid()` y el mismo código. Las fuentes globales solo admin. | SQL §2 `fuentes_datos` (`constraint fuente_usuario_ck`), §11.1 (`fuentes personales: crear/editar`, `fuentes: admin`); modelo §3.A; plan §4.5. |
| INC-C3 | Vistas eludían RLS | Las 3 vistas declaran `with (security_invoker = true)`: `vw_identificador_principal`, `vw_consumo_diario`, `vw_nutricion_resumen`. Funciones de policy `SECURITY DEFINER` con `search_path` fijo para evitar recursión sin filtrar datos de otros. | SQL §9 y §10 (funciones auxiliares); modelo §3.G y §4; plan §4.8. |
| INC-C4 | Borrado de cuenta bloqueado por FK nuevas | Todas las FK hacia `auth.users`/entidades de usuario son `CASCADE` o `SET NULL`. `fuente_id` usa `NO ACTION DEFERRABLE INITIALLY DEFERRED`. Sin triggers nuevos en tablas existentes. Se define qué se elimina, anonimiza y conserva. | SQL §2-§8 (`on delete cascade` / `set null`), §5 (`receta_usos`); modelo §5; plan §3 y §4.9. |
| INC-C5 | Instrucción imposible de «policies desactivadas» | Eliminada. Bloque 0 de idempotencia elimina triggers/policies antes de recrearlas; con RLS habilitada y sin policy, PostgreSQL niega por defecto. La creación es atómica y la compuerta verifica antes de exponer la app. | SQL cabecera + §0; modelo §1.2; plan Fases 1-2 y §7. |

## 2. Incidencias altas (INC-A1..A9)

| ID | Problema auditado | Solución adoptada | Ubicación concreta |
|---|---|---|---|
| INC-A1 | Sin policies de administración para backfill | Todas las tablas con datos de catálogo o mantenimiento tienen policy `for all ... using (es_admin()) with check (es_admin())`. | SQL §11.1-§11.7 (policies `*: admin`); modelo §4. |
| INC-A2 | Toma vinculada se volvía independiente al borrar la entrada | `consumos_suplemento.diario_entrada_id uuid unique ... on delete cascade`; `es_independiente` generado. `vw_consumo_diario` solo suma independientes. | SQL §5 (`consumos_suplemento`), §9 (`vw_consumo_diario`); modelo §3.C; plan §4.11. |
| INC-A3 | Snapshots hijos mutables | `proteger_snapshot_nutrientes()` bloquea cambios de `valor`, `estado_dato`, `verificacion`, `confianza` en `diario_entrada_nutrientes` y `consumo_suplemento_nutrientes`; policies sin UPDATE/DELETE de usuario. | SQL §10 (función y triggers), §11.5; modelo §3.C; plan §4.10. |
| INC-A4 | No había historial real de alimentos | Nueva tabla `alimento_versiones` con `(alimento_id, version)` único, `datos jsonb`, `valido_desde`, `fuente_id`; trigger `archivar_alimento_version()` `SECURITY DEFINER`. Inventario 36 → 37 tablas. `diario_entradas.alimento_version` referencia la versión. | SQL §3 (`alimento_versiones`), §10 (trigger/función), §11.3; modelo §2 y §3.B; plan Fase 4 y §4.10. |
| INC-A5 | Procedencia/calidad ausentes en snapshots e IA | `fuente_id`, `verificacion`, `calidad_regla_id`, `confianza`, `confianza_calculada_at` en las 4 tablas de snapshots; `calidad_reglas.formula_confianza`; `vw_nutricion_resumen` expone verificacion/confianza/fuente; `ia_insights` lleva `version_contexto`. | SQL §2 (`calidad_reglas`), §5-§8, §9; modelo §3.A; plan §4.8 y §4.14. |
| INC-A6 | Sincronización no idempotente | `sync_operaciones.operacion_uuid` PK; `aplicar_operacion()` `SECURITY DEFINER` con lista blanca, `on conflict (operacion_uuid) do nothing`, respuesta `aplicada`/`duplicada`/`conflicto`/`rechazada`, campos de servidor protegidos por RLS. | SQL §8 (`sync_operaciones`), §10 (`aplicar_operacion`), §11.7; modelo §3.F; plan Fase 6, §4.12, §4.13. |
| INC-A7 | Convertir `catalogos` en vista rompía admin | Decisión técnica: **`catalogos` sigue siendo tabla**. Fase 8 debe usar otra solución sin tocar `guardarCatalogoNube()` ni `borrarCatalogoNube()`. | Modelo §2 y D-6; plan Fase 8; SQL no contiene `create view public.catalogos` (solo las 3 vistas nutricionales). |
| INC-A8 | DELETE permitido en versiones/ingredientes globales | `receta_versiones` e `receta_ingredientes`: `SELECT` vía `receta_visible()`, pero escritura con `receta_propia()`; admin aparte. Igual criterio en todas las hijas de alimentos. | SQL §11.3 y §11.4 (`versiones receta: dueño`, `ingredientes receta: dueño`); modelo §3.D; plan §4.6. |
| INC-A9 | Faltaban `alimentos.visibilidad` y `aim` | `visibilidad_alimento` con `CHECK` de propiedad; `perfil_nutricional_versiones.aim ∈ {perder,mantener,ganar,recomp}`. | SQL §1 (tipos), §3 (`alimentos_visibilidad_ck`), §7 (`aim`); modelo §3.B y §3.E; plan §4.4. |

## 3. Incidencias medias (INC-M1..M12)

| ID | Resolución | Ubicación |
|---|---|---|
| INC-M1 | Índice único parcial `diario_momentos_global_clave_uq` para la plantilla global (NULL no participa en UNIQUE). | SQL §6; modelo §3.C. |
| INC-M2 | Se conserva `unique (tipo, valor)` en identificadores: un EAN conocido debe reutilizar ficha, no duplicarla. D-2 decide publicación. | SQL §3 (`alimento_identificadores`); modelo §3.B. |
| INC-M3 | `evaluar_restricciones()` con peor caso: `riesgo` / `seguro` solo con `ausencia_confirmada` + fuente fiable / `insuficiente`. | SQL §10; plan §4.14. |
| INC-M4 | `vw_nutricion_resumen` agrega sin recalcular y expone procedencia/calidad. | SQL §9; modelo §3.G. |
| INC-M5 | Columnas comunes de sincronización añadidas de forma homogénea a 24 tablas. | SQL §8.1; modelo §3.F. |
| INC-M6 | Bloque 0 de idempotencia: borra policies y triggers en orden antes de recrear. | SQL §0; plan Fase 1. |
| INC-M7 | Coherencia `CHECK` de FK discriminadas y `verificar_tipo_entrada()` para suplementos. | SQL §6 y §10; plan §4.11. |
| INC-M8 | `legacy_*` y baja lógica (`deleted_at`, `deleted_by_device`, `restored_de`, `motivo_baja`) homogéneos. | SQL §8.1; modelo §3.F. |
| INC-M9 | Verificación de suplementos implementada en trigger, no solo documentada. | SQL §10 (`verificar_tipo_entrada`). |
| INC-M10 | `confianza` acotada `[0,1]` y ligada a `calidad_regla_id` en todas las tablas que la usan. | SQL §3, §5, §6, §8 (checks). |
| INC-M11 | `nombre_snapshot` y `alimento_version` en `diario_entradas`; el histórico no depende del catálogo activo. | SQL §6; modelo §3.C. |
| INC-M12 | `mediciones.fuente_dispositivo text`; `catalogo_versiones unique (fuente_id,numero)`; `ia_insights` con policy de INSERT para el dueño (sin depender de `service_role`). | SQL §2, §7, §8, §11.7; modelo §3.E. |

## 4. Incidencias bajas (INC-B1..B4)

| ID | Resolución | Ubicación |
|---|---|---|
| INC-B1 | `alimento_raciones` añade `unique (id, alimento_id)` como destino de la FK compuesta desde `alimento_nutrientes`. | SQL §3; modelo §3.B. |
| INC-B2 | `alergenos.nombre_alternativo text[] not null default '{}'`. | SQL §2; modelo §3.A. |
| INC-B3 | Nombres de vistas unificados (`vw_identificador_principal`, `vw_consumo_diario`, `vw_nutricion_resumen`) en SQL, modelo y plan; mismos tipos y columnas. | SQL §9; modelo §3.G; plan §4.8. |
| INC-B4 | Cabecera y comentarios del SQL aclaran que no es ejecutable sin aprobación, que no hay GRANT/REVOKE y que no se han creado objetos. | SQL cabecera y nota §10; modelo §8; plan §8. |

## 5. Cuestiones diferidas deliberadamente (sin comprometer seguridad ni integridad)

- D-3: ampliar claves legacy de momentos; el modelo ya lo admite sin cambio de esquema.
- D-4: reglas de equivalencias nutricionales entre alimentos; requiere información del propietario.
- D-5: captura de multimedia/etiquetas; la tabla existe, el flujo de captura llega después.
- D-7: `pg_trgm`; el SQL usa btree y deja la alternativa comentada. Requiere decisión.
- D-9: validación numérica de `vw_consumo_diario` frente a `js/alimentos.js` antes de mostrarla (documentada en plan §4.8, no ejecutada).
- D-10: fórmula y umbrales de `confianza`; la columna y la regla existen, el criterio de visualización se decidirá.
- D-12: retención de tombstones; baja lógica implementada, plazo de borrado físico pendiente.
- D-13: 403 de `service_role`; no se concede GRANT. Se verifica en compuerta.

D-14 y D-15 siguen **expresamente pendientes** y bloquean cualquier ejecución.

## 6. Verificación estática final realizada

Comprobaciones sobre los tres documentos y el SQL (solo lectura de archivos):

- `37` sentencias `create table if not exists` = `37` sentencias `enable row level security`. Coincide con el modelo y el plan.
- `3` vistas, las 3 con `security_invoker = true`.
- `96` policies, ninguna `for all` que permita a `authenticated` escribir catálogo global sin `es_admin()`.
- `0` instrucciones `GRANT`/`REVOKE`; `0` marcadores `__FASE12_CONTINUE__`.
- `0` referencias a vistas con nombre antiguo; `0` usos de `diario_entrada_id ... on delete set null`.
- Toda FK a `auth.users` o entidad personal es `CASCADE`/`SET NULL`, excepto `fuente_id` (`NO ACTION DEFERRABLE`), compatible con el borrado documentado.
- `receta_usos.diario_entrada_id` se añade con `ALTER TABLE` después de crear `diario_entradas`: no hay forward references.
- Las funciones de RLS y `archivar_alimento_version()` son `SECURITY DEFINER` con `search_path` fijo.
- El SQL no contiene `create view public.catalogos`: INC-A7 respetado.

**No se han ejecutado** pruebas, SQL ni migraciones. Las pruebas del plan están diseñadas documentalmente.

## 7. Estado y siguiente paso

Diseño corregido, coherente entre modelo, plan y SQL; listo para nueva auditoría y aprobación del propietario.

**Se detiene aquí.** No se ejecuta SQL, no se modifica Supabase, no se toca código, no se hacen commits y no se inicia Fase 2 sin autorización expresa (D-15).

---

## Apéndice — Actualización Fase 1.3 (NO modifica el histórico de este informe)

Este documento conserva el estado de la Fase 1.2. La revisión independiente posterior encontró cinco hallazgos adicionales que cambiaron el SQL. Para evitar contradicciones entre documentos, se registra aquí la sustitución:

- La limpieza global de policies/triggers del §0 fue eliminada; ahora hay preflight por etiqueta (`DANTAL_FASE1:1.3`).
- `aplicar_operacion()` fue sustituida por `registrar_operacion_pendiente()`: nunca devuelve `aplicada`.
- El apartado «0 GRANT/REVOKE» ya no es cierto en el borrador: hay 14 `REVOKE` y 12 `GRANT EXECUTE` **documentales, no ejecutados**, además de `REVOKE`/`GRANT` de tabla en §11.9.
- El inventario de policies pasa de 96 a **103**.
- Los snapshots ya no permiten DELETE para usuario ni admin, y las FK hacia el catálogo son `NO ACTION DEFERRABLE`.

Detalle completo y evidencia: `FASE_1_3_AUDITORIA_Y_CORRECCIONES.md`. El SQL vigente es la revisión 1.3.
