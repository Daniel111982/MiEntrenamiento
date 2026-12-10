# DANTAL — FASE 1.1: AUDITORÍA TÉCNICA FINAL DEL MODELO NUTRICIONAL

**Fecha:** 2026-11-23
**Tipo de entrega:** auditoría documental y estática. **No se ha implementado nada.**
**Estado de partida verificado:** `git status --short` = ` M README.md`, ` M index.html`, ` M js/alimentos.js`, ` M js/app.js`, ` M js/coach.js`, ` M sw.js`, `?? DOCUMENTACION/`; HEAD `53bacb1bf31e430c0c11f64c77787194b7a964d9`.
**Único archivo creado por esta auditoría:** `DOCUMENTACION/FASE_1_1_AUDITORIA_TECNICA.md`.

> **Reglas respetadas:** no se ha modificado código, HTML, CSS, JavaScript, `supabase/`, los tres documentos auditados ni ningún dato de Supabase. No se ha ejecutado SQL, DDL, DML, `GRANT`, `REVOKE`, migración, cambio de RLS ni commit. No se han instalado dependencias ni iniciado la Fase 2. Todas las comprobaciones son de lectura y análisis estático.

---

## 1. Resumen ejecutivo

La arquitectura general es coherente con DanTal: mantiene `js/alimentos.js` como único motor de cálculo, conserva `datos.contenido` y `catalogos`, propone tablas aditivas y un plan de convivencia antes del cambio de precedencia. Sin embargo, **el borrador SQL no implementa varias reglas de seguridad e integridad que el propio modelo declara obligatorias**, y el plan contiene una instrucción técnicamente imposible en PostgreSQL.

Se han revisado **36 tablas nuevas**, **50 políticas RLS**, **3 vistas**, **8 triggers**, **0 sentencias `GRANT`/`REVOKE`** y **0 cláusulas `drop ... if exists` / `if not exists`**. Las cinco tablas existentes (`perfiles`, `datos`, `avisos`, `catalogos`, `ia_uso`) se mantienen sin cambios en el borrador.

Incidencias globales: **5 CRÍTICAS**, **9 ALTAS**, **12 MEDIAS** y **4 BAJAS**. Las críticas afectan a (1) escritura del catálogo global por cualquier usuario autenticado, (2) imposibilidad de crear la fuente `usuario:<uuid>`, (3) vistas sin `security_invoker`, (4) FK que bloquean el borrado de cuenta y (5) la fase 1 del plan, que cree políticas RLS "desactivadas".

Ninguna de las decisiones D-1…D-15 está resuelta; D-14 depende de texto original truncado y D-15 es la autorización expresa que todavía no existe. Por tanto, **no procede declarar APTO ni APTO CON CORRECCIONES**: los defectos obligan a revisar el diseño antes de cualquier ejecución.

---

## 2. Archivos y código revisados

### Documentos auditados

| Archivo | Tamaño / extensión | Uso en la auditoría |
| --- | --- | --- |
| `DOCUMENTACION/FASE_1_MODELO_DATOS_NUTRICIONAL.md` | 480 líneas / 40.276 B | Inventario de 36 tablas, correcciones A–J, decisiones D-1…D-15, políticas §8. |
| `DOCUMENTACION/FASE_1_PLAN_MIGRACION.md` | 218 líneas / 14.012 B | Fases 0–8, compuertas, rollback, inventario origen→destino. |
| `DOCUMENTACION/SQL_PROPUESTO_FASE_1.sql` | 877 líneas / 44.234 B | DDL, tipos, FK/CHECK/UNIQUE, vistas, triggers y 50 policies. |

### Código y configuración consultados (solo lectura)

| Archivo | Comprobación principal |
| --- | --- |
| `js/alimentos.js` | `COMIDAS` (4 fijas, líneas 9-14), `ALIMENTOS` (67), `RECETAS` (8), `entradaNutrientes`/`macrosEntrada` (324-351), `microsEntrada` (304), `consumoNutrientes` (365). Único motor de cálculo. |
| `js/app.js` | `estado.comidas[fecha][comida]` (2717-2730), `anadirEntrada`, `macrosDia` (748), `datos.contenido` y respaldo nube (4189-4243), sincronización de catálogos (4301-4302), escritura admin de `catalogos` (7172). |
| `js/coach.js` | `resumenParaIA` (154), reutiliza `macrosEntrada`/`microsEntrada` importados de `alimentos.js` (16, 86-100); no hay segundo cálculo. |
| `js/escaner.js` | `CLAVES_MICROS` (26), caché 400/30 días (49-50), `productoManual` (287) y `guardarProductoLocal` (316), sin envío al servidor hoy. |
| `js/nube.js` | `guardarCatalogoNube` (159-164) hace `POST /rest/v1/catalogos` y `borrarCatalogoNube` (166) `DELETE`; relevante para la Fase 8. |
| `sw.js` | `VERSION='dantal-v6.1'` (3); `ARCHIVOS` (4-13) **no incluye** `catalogo-supermercados.json`. |
| `supabase/esquema.sql` | `es_admin()` (73), RPC existentes, `borrar_mi_cuenta()` (279-295) y `borrar_usuario_admin()` (370-394) borran `auth.users`; `catalogos` con RLS y GRANTs actuales (336-365). |
| `supabase/esquema-admin.sql`, `esquema-media-ejercicios.sql`, `importar-catalogo-supermercados.sql` | Confirmación de escritura admin en `catalogos` y `grant select, insert, update on public.catalogos to service_role` (`esquema-media-ejercicios.sql:49`). |
| `DOCUMENTACION/AUDITORIA_NUTRICION_FASE_0.md`, `FASE_0_1_CORRECCIONES.md` | Antecedentes: 26.856 productos, 0 con ingredientes/alérgenos/micros, 54 grupos de duplicados, 0 EAN duplicados, 403 de `service_role` documentado. |

---

## 3. Resultado de auditoría de las 36 tablas

Se confirma el inventario: **36 tablas nuevas** (35 obligatorias + `ia_insights` opcional) y 36 sentencias `enable row level security`. El orden de creación es compatible con PostgreSQL/Supabase dentro de un mismo script (tipos → diccionarios → catálogo → recetas → diario → objetivos → sincronización), siempre que se ejecute una sola vez sobre un esquema vacío.

**Leyenda:** `OK` = cumple su finalidad; `PARCIAL` = requiere corrección antes de la fase que la use; `NO` = incumple una regla crítica del modelo. Los IDs (`INC-*`) se detallan en los apartados 10 y 11.

| # | Tabla | Estructura / FK / CHECK | RLS propuesta | Resultado |
| --- | --- | --- | --- | --- |
| 1 | `fuentes_datos` | PK/codigo único; CHECK de `tipo` correcto; campos de licencia completos. | INSERT solo `es_admin()` → no se puede crear `usuario:<uuid>`. | **NO — INC-C2** |
| 2 | `unidades` | PK `codigo`, dimension y factor > 0; `ug` con etiqueta `µg`. | Lectura `authenticated`, escritura admin. | OK (siembra en Fase 2) |
| 3 | `nutrientes` | `unique(codigo, unidad_codigo)` permite FK compuesta coherente. | Lectura total, escritura admin. | OK |
| 4 | `calidad_reglas` | Sin `calculada_at` ni campo de confianza; `confianza` no modelada en SQL. | Lectura activas, escritura admin. | PARCIAL — INC-A5 |
| 5 | `alergenos` | Falta `nombre_alternativo` citado en §3.D; 6 estados bien modelados en la tabla hija. | Lectura activas, escritura admin. | PARCIAL — INC-B2 |
| 6 | `marcas` | Estructura correcta. | Lectura `using(true)`, pero §8 dice "vía alimento visible". | PARCIAL — INC-M12 |
| 7 | `alimentos` | FK `usuario_id ON DELETE RESTRICT`; `version` sin tabla de historial; falta `visibilidad` (§4.1). | Padre global correcto: solo lectura. | **NO — INC-C4, INC-A4, INC-M9** |
| 8 | `alimento_raciones` | FK compuesta `(id, alimento_id)` correcta; `unique(id, alimento_id)` redundante pero necesario. | `FOR ALL` con padre global activo → cualquier usuario escribe. | **NO — INC-C1** |
| 9 | `alimento_nutrientes` | CHECK de `estado_dato`, FK compuesta de ración y de unidad, índices únicos parciales correctos; sin `verificacion` en snapshots (sí tiene `verificacion` aquí). | `FOR ALL` vía padre global → escritura libre. | **NO — INC-C1** |
| 10 | `alimento_ingredientes` | Procedencia correcta; `fuente_id` NOT NULL. | `FOR ALL` vía padre global. | **NO — INC-C1** |
| 11 | `alimento_alergenos` | PK por `(alimento, alergeno, via)` admite estados contradictorios; `evaluar_restricciones()` no creada. | `FOR ALL` vía padre global. | **NO — INC-C1, INC-M3** |
| 12 | `alimento_identificadores` | `unique(tipo, valor)` global; única fuente de verdad (sin `alimentos.ean`). | `FOR ALL` vía padre global. | **NO — INC-C1, INC-M2** |
| 13 | `alimento_relaciones` | CHECK `a<>b`, `unique(a,b,tipo)`; sin `revisado_por` obligatorio. | `id in (a,b)` permite editar relaciones de un global cualquiera. | **NO — INC-C1** |
| 14 | `alimento_multimedia` | Procedencia y licencia vía fuente. | `FOR ALL` vía padre global. | **NO — INC-C1** |
| 15 | `alimento_info_comercial` | PK por alimento; correcta. | `FOR ALL` vía padre global. | **NO — INC-C1** |
| 16 | `alimento_conversiones` | CHECK de que exista factor/densidad/parte comestible; buen diseño. | `FOR ALL` vía padre global. | **NO — INC-C1** |
| 17 | `catalogo_versiones` | Sin `unique(fuente_id, numero)`; checksum previsto pero no unique. | Lectura activas, escritura admin. | PARCIAL — INC-M12 |
| 18 | `usuario_alergias` | Datos personales bien aislados; `fuente_id` NOT NULL depende de fuente inexistente. | RLS propia correcta, pero INSERT imposible para el dueño. | **NO — INC-C2** |
| 19 | `suplementos` | PK = `alimento_id`; FK `ON DELETE RESTRICT`; `tipo` texto libre (sin CHECK). | `FOR ALL` vía alimento global. | **NO — INC-C1, INC-C4** |
| 20 | `consumos_suplemento` | `diario_entrada_id UNIQUE ... ON DELETE SET NULL` + `es_independiente` generada: doble conteo; sin `fuente_id`. | RLS propia correcta. | **NO — INC-A2, INC-A5** |
| 21 | `consumo_suplemento_nutrientes` | FK de unidad correcta; sin `fuente_id`, sin `verificacion`. | RLS vía consumo correcta, pero snapshot modificable. | PARCIAL — INC-A3, INC-A5 |
| 22 | `recetas` | Visibilidad y baja lógica correctas; sin CHECK `usuario_id null ⇔ visibilidad global`. | Lectura global/compartida + dueño + admin. | PARCIAL — INC-M12 |
| 23 | `receta_versiones` | `unique(receta_id, numero)`; `contenido jsonb` sin validación de esquema. | `USING` permite borrar versiones globales/compartidas; sin policy admin. | **NO — INC-A8, INC-A1** |
| 24 | `receta_ingredientes` | CHECK `alimento_id` o `nombre_libre+snapshot`; FK a alimento con RESTRICT. | Misma brecha de DELETE que versiones; sin policy admin. | **NO — INC-A8, INC-C4** |
| 25 | `receta_favoritos` | PK compuesta, correcta. | Propia + receta visible. | OK |
| 26 | `receta_usos` | Histórico con `diario_entrada_id ON DELETE SET NULL`; no valida visibilidad de receta. | RLS por `usuario_id`. | PARCIAL — INC-M12 |
| 27 | `diario_momentos` | `unique(usuario_id, clave)` con NULLs → plantillas globales duplicables. | Global lectura, propios y admin. | PARCIAL — INC-M1 |
| 28 | `diario_entradas` | CHECK de exclusividad correcto; FK RESTRICT a padre; sin `fuente_id`, `restored_de`, `motivo`. | RLS propia correcta. | **NO — INC-C4, INC-A5, INC-M5** |
| 29 | `diario_entrada_nutrientes` | FK compuesta de unidad correcta; **sin trigger de inmutabilidad propio**. | RLS vía entrada, pero permite UPDATE directo del snapshot. | **NO — INC-A3, INC-A5** |
| 30 | `agua_diaria` | PK `(usuario_id, fecha)`, CHECK >= 0; sin `updated_at`. | RLS propia correcta. | PARCIAL — INC-M5 |
| 31 | `perfil_nutricional_versiones` | Falta `aim` del §3.I; FK de objetivo con RESTRICT; `fuente_id` depende de INC-C2. | RLS propia correcta. | PARCIAL — INC-C2, INC-C4 |
| 32 | `mediciones` | `tipo`/`unidad` texto libre; `fuente_dispositivo` sin FK. | RLS propia correcta. | PARCIAL — INC-M12 |
| 33 | `objetivos_nutricionales` | `perfil_version_id NOT NULL ... RESTRICT`; sin `version`/`updated_at`. | RLS propia correcta. | PARCIAL — INC-C4, INC-M5 |
| 34 | `metas_micros` | FK compuesta a `nutrientes`; PK correcta; sin siembra automática (conforme al modelo). | RLS propia correcta. | OK |
| 35 | `ia_insights` | Estructura acorde a §4.6; depende de D-11. | Solo SELECT del dueño; INSERT solo admin/service_role, no "por servidor" documentado. | PARCIAL — INC-M12 |
| 36 | `sync_operaciones` | PK `operacion_uuid`; sin payload ni RPC de aplicación; `resultado` editable por cliente. | RLS propia, sin inmutabilidad de `resultado`. | **NO — INC-A6** |

**Tablas/huérfanos y relaciones:** no se detectan FK huérfanas por falta de destino, ni referencias circulares que impidan la creación. El riesgo está en las FK `ON DELETE RESTRICT` hacia `auth.users` y hacia entidades del diario (INC-C4, INC-A2). Los índices de búsqueda por nombre, usuario, fecha y dispositivo son suficientes para el volumen actual; la btree de `nombre_normalizado` queda condicionada a D-7.

---

## 4. Resultado de auditoría de RLS

Se han revisado **individualmente las 50 sentencias `create policy`** de las secciones 11.1–11.7 del SQL. No basta con que las 36 tablas tengan RLS habilitado: las policies concretas no cumplen las reglas del §8 del modelo.

| Grupo (policies revisadas) | Comportamiento real | Evaluación |
| --- | --- | --- |
| 11.1 Diccionarios (14 policies: `diccionarios: lectura/admin`, `unidades`, `nutrientes`, `alergenos`, `calidad`, `versiones catalogo`, `marcas`) | Lectura con `activo` o `using(true)`; escritura `es_admin()`. | Correcto salvo `marcas` (lectura más amplia que el modelo) y el bloqueo de `fuentes_datos` (INC-C2). |
| 11.2 `alimentos` (3: `alimentos globales: lectura`, `alimentos propios`, `alimentos: admin`) | Global `usuario_id is null and activo`; dueño y admin con `with check`. | **Correcto en la tabla padre**; el problema está en los hijos. |
| 11.3 Hijos de alimentos y suplementos (10: `raciones`, `nutrientes alimento`, `ingredientes`, `alergenos alimento`, `identificadores`, `relaciones`, `multimedia`, `info comercial`, `conversiones`, `suplementos`) | Todas son `FOR ALL` con `using` **y** `with check` iguales; el `using` incluye "(propio **o** global activo)". En `USING`, PostgreSQL aplica la condición también a UPDATE y DELETE. | **INC-C1 CRÍTICA**: cualquier `authenticated` puede modificar o borrar filas del catálogo global. Además no hay policy para `es_admin()` en estas tablas → **INC-A1**. `relaciones: via alimentos` usa `in (alimento_a, alimento_b)` y amplía el permiso. |
| 11.4 Recetas (7: `recetas visibles: lectura`, `recetas propias`, `recetas: admin`, `versiones receta: via receta`, `ingredientes receta: via receta`, `favoritos: propios`, `usos receta: propios`) | SELECT de globales/compartidas correcto. En `versiones` e `ingredientes`, `using` admite globales/compartidas mientras `with check` exige dueño. | **INC-A8**: `with check` no protege DELETE; cualquier autenticado puede borrar versiones/ingredientes de recetas globales. Sin policy admin en hijas. |
| 11.5 Diario (8: `momentos globales`, `momentos propios`, `momentos: admin`, `diario: propio`, `diario nutrientes: via entrada`, `agua: propia`, `consumos suplemento: propios`, `consumo nutrientes: via consumo`) | Aislamiento por `auth.uid()` correcto; hijas por `exists` sobre la entrada/consumo propios. | Patrón correcto, pero las hijas permiten UPDATE del snapshot histórico (**INC-A3**). |
| 11.6 Objetivos y persona (5: `perfil nutricional`, `mediciones`, `objetivos`, `metas micros`, `alergias`) | Todas `FOR ALL` por usuario. | Correcto; bloqueadas aguas arriba por INC-C2 e INC-C4. |
| 11.7 IA y sync (3: `insights: propios`, `insights: admin`, `sync: propio`) | `ia_insights` solo SELECT del dueño; `sync_operaciones` total del dueño. | `ia_insights` depende de service_role no documentado; `sync` permite alterar `resultado` (INC-A6). |

**Acceso anónimo:** ninguna policy declara `to anon`, y la consulta propuesta en el plan (`pg_policies ... 'anon' = any(roles)`) daría 0 filas. Pero **no hay ni una sola sentencia `REVOKE ... FROM anon`** en el borrador, y el plan no comprueba privilegios de tabla. En Supabase, los objetos nuevos de `public` reciben privilegios por defecto de los roles; la seguridad depende entonces exclusivamente de que RLS esté activa y de que no existan vistas que la eludan. La comprobación del plan es insuficiente (**INC-M7**).

**Vistas (3, no son tablas pero afectan a RLS):** `vw_alimento_identificador_principal`, `vw_consumo_diario` y `vw_nutricion_resumen` se crean sin `with (security_invoker = true)`. Con el propietario de la vista (rol con privilegios amplios), RLS del usuario llamante no se aplica: si se concede SELECT, `vw_consumo_diario` y `vw_nutricion_resumen` pueden devolver diarios de otras cuentas (**INC-C3**).

**`service_role`:** el borrador no incluye GRANTs, coherente con D-13. Los 403 documentados en `datos`/`perfiles` siguen sin resolverse y no deben corregirse sin decisión del propietario.

---

## 5. Resultado de auditoría SQL

### Tipos, claves y restricciones

- Los 9 tipos enum son adecuados y cubren `estado_dato` (5), `estado_alergeno` (6), `grado_verificacion` (4) y `tipo_entrada` (4). No se detecta texto libre donde el modelo exige enum, salvo `suplementos.tipo`, `objetivos.modo` (sí tiene CHECK), `mediciones.tipo`, `consumos_suplemento.unidad` y `origen`.
- Todas las tablas tienen PRIMARY KEY; las compuestas (`alimento_alergenos`, `agua_diaria`, `metas_micros`, `receta_favoritos`) son correctas.
- Las FK compuestas `(nutriente_codigo, unidad_codigo)` y `(racion_id, alimento_id)` son el punto más sólido del diseño: impiden declarar calcio en gramos y una ración ajena al alimento.
- Los CHECK de `alimento_nutrientes`, `diario_entrada_nutrientes` y `consumo_suplemento_nutrientes` separan correctamente cero declarado, desconocido, no disponible y no aplicable. **Observación:** `estado_dato='declarado'` exige `valor > 0`, por lo que no puede representar un valor negativo; en nutrientes es aceptable, pero debe documentarse.
- `unique (usuario_id, clave)` en `diario_momentos` no protege filas con `usuario_id NULL` porque PostgreSQL trata NULL como distinto (**INC-M1**).
- `alimento_identificadores.unique(tipo, valor)` es global y no por alimento; con 0 EAN duplicados reales funciona, pero impide que un producto manual coincida con un EAN global (**INC-M2**).
- No hay `drop ... if exists` ni `if not exists`: una segunda ejecución falla en `create type` y deja el esquema a medias (**INC-M6**).

### Coherencia de unidades, procedencia y estados

- `unidades` distingue `g/kg/ml/l/pieza/porcion/kcal/kj`; `ug` se declara como unidad de nutriente con etiqueta `µg`. Coherente con §3.A y §3.H.
- `alimento_conversiones` exige factor, densidad o parte comestible declarada y lleva `verificacion` y `fuente_id`; la regla de "sin densidad no se convierte" queda correctamente representada como restricción de datos, aunque su aplicación es responsabilidad de `js/alimentos.js`.
- **`fuente_id` No se cumple en los snapshots**: `diario_entradas`, `diario_entrada_nutrientes`, `consumos_suplemento` y `consumo_suplemento_nutrientes` no tienen columna `fuente_id`, aunque §3.B dice "NOT NULL en toda fila que afirme algo, incluidos los valores del diario" (**INC-A5**).
- **`grado_verificacion`/confianza incompletos**: solo `alimento_nutrientes` y `alimento_conversiones` tienen `verificacion`; `calidad_reglas` no guarda la fórmula de confianza ni `calculada_at` (**INC-A5**).
- `alimentos.estado_info_alergenos` por defecto `no_disponible` evita el falso "sin alérgenos". Sin embargo `evaluar_restricciones()` no existe en el SQL (**INC-M3**).

### Vistas, regla de oro de cálculo y rendimiento

- Las 3 vistas son de solo lectura y no calculan valores nuevos, en principio coherente con la regla de oro. `vw_consumo_diario` usa `UNION ALL` de entradas más tomas independientes y evita la doble suma **siempre que `es_independiente` sea fiable**; el borrado de la entrada lo rompe (**INC-A2**).
- `vw_nutricion_resumen` no agrega por día (devuelve una fila por entrada) y resuelve el objetivo vigente con `order by fecha_desde desc limit 1` sin desempate; fechas iguales dan resultado no determinista (**INC-M4**).
- Índices: `alimentos_nombre_idx`, `alimentos_usuario_idx` (parcial), `alimentos_categoria_idx`, `diario_usuario_fecha_idx`, `diario_correccion_idx` (parcial), `consumos_suplemento_usuario_fecha_idx`, `mediciones_usuario_tipo_fecha_idx`, `sync_operaciones_usuario_idx`, más los únicos parciales de nutrientes e identificadores. Cubren los accesos previstos; no hay índices redundantes excepto el `unique(id, alimento_id)` ya citado. `pg_trgm` queda condicionado a D-7.

### Funciones y triggers

- `tocar_actualizado()`, `incrementar_version()` y `proteger_snapshot()` son sintácticamente válidos. Los 8 triggers cubren `alimentos`, `recetas`, `diario_entradas`, `agua_diaria` y `consumos_suplemento`.
- `proteger_snapshot()` compara `macros_snapshot` y `nutrientes_version`, pero **no protege `diario_entrada_nutrientes` ni `consumo_suplemento_nutrientes`**, que son modificables mediante su propia policy `FOR ALL`; tampoco impide DELETE (**INC-A3**).
- `incrementar_version()` se usa en `agua_diaria`, una tabla con PK `(usuario_id, fecha)` y sin `updated_at`; el modelo exige versión y `updated_at` en cada tabla sincronizable y aquí solo existe la versión (**INC-M5**).
- No existe la función de verificación de suplementos anunciada en §3.F; el CHECK de `diario_ref_ck` impide mezclar columnas, pero no impide `tipo_entrada='alimento'` apuntando a un alimento con `tipo='suplemento'` (**INC-M9**).

### Compatibilidad PostgreSQL / Supabase

El DDL usa `gen_random_uuid()`, `jsonb`, `timestamptz`, enum de esquema, columnas generadas y FK compuestas: todo disponible en PostgreSQL moderno y Supabase. Dos puntos a validar antes de cualquier ejecución: (a) `auth.users` y `auth.uid()` existen en Supabase, pero las FK hacia `auth.users` interactúan con las RPC de borrado (INC-C4); (b) `security_invoker` es la única vía para que las vistas respeten RLS y no se usa (INC-C3).

---

## 6. Resultado de auditoría de migración

| Fase | Reversibilidad según el plan | Evaluación de la auditoría |
| --- | --- | --- |
| **0** Preparación y copia | No aplicable | Correcta. Exige copia **nueva** que incluya Fase 0.1; la copia `.tmp/fase0-1-backup-20261123-123450` es anterior a esos cambios. |
| **1** Estructura vacía | Reversible | **CRÍTICA (INC-C5)**: pide "políticas RLS desactivadas en modo auditoría"; PostgreSQL no permite policies desactivadas con RLS habilitada. Referencia §9 incorrecta (real §11). Tampoco verifica privilegios por defecto. |
| **2** Diccionarios y procedencia | Reversible | **BLOQUEADA (INC-C2)**: pretende sembrar `usuario:<uuid>` "bajo demanda", pero la RLS de `fuentes_datos` solo deja INSERT a admin. Además D-10 (confianza) no está resuelta. |
| **3** Backfill de catálogo | Reversible con copia | Recuentos y regla de duplicados correctos (67/563/26.856, sin borrar 54 grupos). **BLOQUEADA para rol admin (INC-A1)**: no hay policies de escritura en las tablas hijas del catálogo. La compuerta "ninguna fila con `fuente_id` nulo" es imposible en snapshots porque no tienen esa columna (INC-A5). |
| **4** Adaptadores y doble escritura | Reversible con feature flag | Arquitecturalmente correcto: no toca `js/alimentos.js`. Riesgo: sin resolver INC-C2/INC-A2, la doble escritura no puede persistir alimentos propios ni suplementos vinculados. |
| **5** Backfill de usuarios | Reversible con copia | Conserva `legacy_*` y el JSON, pero el rollback solo puede localizar filas con `legacy_referencia_id`/`legacy_indice` en `diario_entradas` y `clave_legacy` en momentos; el resto de tablas no tiene marcas de origen (**INC-M8**). `objetivos_nutricionales` exige perfil previo (**INC-M10**). |
| **6** IndexedDB, outbox y PWA | Reversible | `sync_operaciones` no implementa `on conflict (operacion_uuid) do nothing` ni RPC (**INC-A6**); tombstones sin `restored_de`/`motivo` (INC-M5); `sw.js` no precachea el JSON (D-8). |
| **7** Cambio de precedencia | "Punto de no retorno relativo" | Compuertas razonables, pero el rollback depende de restaurar la copia de Fase 0; debe quedar explícito que ya no basta con desactivar el flag. Requiere D-15. |
| **8** Retirada de duplicados | No automática | **INCOMPLETA (INC-A7)**: convertir `catalogos` en vista rompe la escritura del panel admin (`js/app.js:7172`, `js/nube.js:159-167`) salvo que se definan triggers `INSTEAD OF` y GRANTs; el plan no lo describe. Requiere D-6. |

**Conservación de información:** el plan cubre `estado.comidas` (4 comidas), agua, nutrición, medidas, favoritos, chat (permanece en JSON), 67 alimentos, 563 globales, 26.856 productos, 8 recetas y productos manuales. No cubre explícitamente la migración de **suplementos/historiales** desde el estado real actual (el inventario los trata como "registrados como alimento", §4 del plan). Debe confirmarse que existen datos de suplementos antes de diseñar su backfill; hoy `js/alimentos.js` no define una entidad `suplementos`.

**Puntos de no retorno reales:** Fase 7 (cambio de precedencia) y, de ejecutarse, Fase 8 (sustitución de `catalogos`). El resto es reversible solo si se conservan copias y no se han aplicado borrados físicos.

---

## 7. Compatibilidad con frontend

**Cumplido:**
- No se propone `package.json`, npm, compilación ni segundo motor. `js/alimentos.js` sigue siendo la única fuente de cálculo; SQL solo persiste entradas y snapshots.
- `COMIDAS`, `ALIMENTOS`, `RECETAS`, `estado.comidas`, `datos.contenido`, `CLAVES_MICROS` y `resumenParaIA()` se mantienen. El plan habla de adaptadores puros y feature flag, no de sustituir funciones.
- Los IDs actuales (`pollo-pechuga`, `off-*`, `scan-*`) se conservan como identificadores `legacy`/`interno`/`off_id`, y `clave_legacy` cubre las cuatro comidas.
- PWA: el plan prevé actualizar `sw.js` (`VERSION`) e `index.html` (`?v=`) en la misma entrega.

**Riesgos detectados:**
1. Si la UI lee el nombre del alimento desde `alimentos` y se aplica baja lógica (`activo=false`), las entradas históricas pueden perder su etiqueta aunque conserven `macros_snapshot` (**INC-M11**).
2. El mapeo de `entrada.macros100`/`micros100` del escáner depende de `CLAVES_MICROS` (5 claves), mientras el modelo propone un diccionario más amplio; la paridad debe garantizarse en `js/alimentos.js`, no en SQL.
3. La vista `vw_consumo_diario` es derivada: D-9 exige pruebas de igualdad con `macrosEntrada`/`consumoNutrientes` antes de usarla en pantalla. El plan lo cita como criterio de corte, pero no define los casos de prueba.
4. El cambio de precedencia (Fase 7) debe respetar que `datos.contenido` sigue escribiéndose como espejo; no se autoriza borrarlo.
5. Fase 8 afecta al código real de administración de catálogos (**INC-A7**).

---

## 8. Revisión de D-1 a D-15

Categorías aplicadas: **Resuelta** | **Requiere decisión del propietario** | **Requiere información adicional** | **Requiere modificación documental**. Ninguna figura como resuelta por la auditoría; no se toma ninguna decisión de producto en nombre del propietario.

| ID | Decisión | Clasificación | Motivo / incidencia vinculada |
| --- | --- | --- | --- |
| D-1 | `fuente_id` NOT NULL con fuente `usuario:<uuid>` | Requiere decisión del propietario **+ modificación documental** | La RLS impide crear esa fuente (INC-C2) y los snapshots no tienen la columna (INC-A5). |
| D-2 | Publicar productos manuales al catálogo global | Requiere decisión del propietario | Afecta a licencias y a las policies de `alimentos`; además falta `alimentos.visibilidad`. |
| D-3 | Plantilla de `diario_momentos` (4 vs. 6 claves) | Requiere decisión del propietario | Cambia el mapeo legacy; `unique(usuario_id, clave)` con NULL debe revisarse (INC-M1). |
| D-4 | Agrupación de variantes en búsqueda | Requiere decisión del propietario | Sin fusión de filas; depende de D-7 para el método de indexación. |
| D-5 | Matriz de resolución de conflictos | Requiere decisión del propietario **+ modificación documental** | El plan la cita en Fase 1 para RLS, uso incorrecto; la matriz pertenece a Fase 6. |
| D-6 | `catalogos` como tabla o vista | Requiere decisión del propietario **+ modificación documental** | Fase 8 no define la escritura admin posterior (INC-A7). |
| D-7 | `btree` vs. `pg_trgm` | Requiere decisión del propietario | El SQL ya propone btree; no se instala extensión alguna. |
| D-8 | Precache del JSON vs. IndexedDB | Requiere decisión del propietario **+ información adicional** | `sw.js` no incluye el archivo; falta estimar coste de instalación y comportamiento offline. |
| D-9 | Paridad de `vw_consumo_diario` con `js/alimentos.js` | Requiere decisión del propietario **+ modificación documental** | Vista creada pero sin protocolo de pruebas; además INC-A2 falsea su resultado. |
| D-10 | `grado_verificacion` y fórmula de `confianza` | Requiere información adicional **+ modificación documental** | No existe fórmula pública ni columnas en snapshots (INC-A5). |
| D-11 | Crear `ia_insights` ahora o diferirlo | Requiere decisión del propietario | El SQL ya lo incluye como opcional; si se difiere, hay que retirarlo del borrador. |
| D-12 | Retención de tombstones | Requiere decisión del propietario **+ modificación documental** | Faltan `restored_de`, `motivo` y cobertura de `deleted_at` en todas las tablas sincronizables (INC-M5). |
| D-13 | 403 de `service_role` en `datos`/`perfiles` | Requiere decisión del propietario **+ información adicional** | Falta definir si alguna tarea de servidor necesita esas lecturas; no se conceden GRANTs. |
| D-14 | Texto truncado del Bloque F («Hist…») | Requiere información adicional | Sin el original no puede confirmarse el histórico de objetivos/peso/medidas. |
| D-15 | Autorización para Fase 2 y ejecución de SQL | Requiere decisión del propietario | No concedida. Esta auditoría no la solicita ni la asume. |

---

## 9. Matriz de coherencia

| Requisito | Modelo de datos | SQL | Plan de migración | Estado |
| --- | --- | --- | --- | --- |
| 36 tablas nuevas; 5 existentes intactas | §2: 35 + `ia_insights` | 36 `create table`, ninguna modifica tablas existentes | Fase 1 crea estructura; Fase 8 condicionada | **OK** |
| `js/alimentos.js` como único motor | §5 y §6 | Comentario §1; vistas solo derivadas | Fase 4: adaptadores sin tocar funciones | **OK** (paridad pendiente D-9) |
| Conservar `estado.comidas` y 4 comidas | §6 | `clave_legacy`, FK discriminadas | §4 y Fases 4-5 con JSON como respaldo | **OK** |
| `fuente_id` NOT NULL en toda fila que afirme algo | §3.B, "incluidos valores del diario" | Falta en 4 tablas de diario/suplementos | Compuerta Fase 3 lo exige | **INCOHERENTE — INC-A5** |
| Fuente `usuario:<uuid>` creable por el dueño | §3.B, §4.1-4.2 | Solo INSERT `es_admin()` | Fase 2 la da por creada | **INCOHERENTE — INC-C2** |
| Catálogo global de solo lectura para no admin | §8: "Sólo `es_admin()`" | 10 policies `FOR ALL` incluyen global activo | Fase 3 asume escritura controlada | **INCOHERENTE — INC-C1** |
| Admin autenticado puede mantener hijas del catálogo | §8: "Dueño del padre; admin" | Sin policies admin en hijas | Fases 2-3 requieren backfill | **INCOHERENTE — INC-A1** |
| Sin acceso anónimo / sin GRANT nuevo | §8, §9.10 | 0 GRANT/REVOKE; policies `to authenticated` | Principio 6, pero sin comprobación de privilegios | **INCOMPLETO — INC-M7** |
| Vistas que no eludan RLS | No explicitado | Sin `security_invoker` | No contemplado | **RIESGO CRÍTICO — INC-C3** |
| Snapshots inmutables y corrección por fila nueva | §5.2, §3.E | Trigger solo en padre; `correccion_de` sí existe | Rollback por corrección, no borrado | **PARCIAL — INC-A3** |
| Anti doble conteo de suplementos | §3.E | `UNIQUE` + vista; `ON DELETE SET NULL` | Fase 4/5 lo da por resuelto | **PARCIAL — INC-A2** |
| Historial de versiones de alimentos | §3.F: nueva versión sin sobrescribir | Solo `version++` en la misma fila | No descrito | **INCOHERENTE — INC-A4** |
| Verificación/confianza visible en diario e IA | §4.5, §4.6 | Solo en `alimento_nutrientes`/conversiones | D-10 sin resolver | **INCOHERENTE — INC-A5** |
| `evaluar_restricciones()` para alérgenos | §3.D, §4.4 | Función no incluida | No descrito | **NO IMPLEMENTADO — INC-M3** |
| FK discriminadas en diario | §3.F | CHECK de exclusividad + FK reales | §4 mapea los 4 casos | **OK** |
| Unidades normalizadas y FK compuesta | §3.A, §3.H | Implementado | Fase 2 siembra diccionarios | **OK** |
| Identificadores como única fuente de verdad | §3.C | Sin `alimentos.ean`; `unique(tipo,valor)` | IDs `legacy`/`interno`/`off_id` | **OK** (INC-M2) |
| 54 duplicados sin borrar ni fusionar | §3.C | `alimento_relaciones`, sin UNIQUE de nombre | Fase 3 los clasifica | **OK** (salvo RLS INC-C1) |
| Idempotencia de sincronización | §3.G | Solo tabla; sin RPC/`on conflict do nothing` | Fase 6 la asume | **INCOMPLETO — INC-A6** |
| Tombstones, `restore` y versiones por entidad | §3.G | Parcial; faltan columnas | Fase 6 y D-12 | **INCOMPLETO — INC-M5** |
| Borrado de cuenta compatible con RGPD | No tratado | FK `RESTRICT` bloquean las RPC existentes | No tratado | **CRÍTICO — INC-C4** |
| Rollback por fase | §6 | No aplicable | Fases 1-6 reversibles; 7-8 punto de no retorno | **PARCIAL — INC-M8** |
| PWA/Service Worker | §9.8 | No aplicable | Fase 6 actualiza VERSION e index.html | **PENDIENTE — D-8** |
| Cambio de precedencia solo tras pruebas | §6.4 | No aplicable | Fase 7 + D-9/D-15 | **PENDIENTE** |
| `catalogos` → vista sin romper admin | §2 condicionado a D-6 | No aplicable | Fase 8 sin detalle de escritura | **INCOMPLETO — INC-A7** |
| Referencias cruzadas de secciones | §8 dice "SQL §9" | Cabecera dice "sección 14" | Plan dice "§9" | **ERROR DOCUMENTAL — INC-M9** |

**Requisitos en SQL sin justificación en el modelo:** `calidad_reglas.id` con `version` (el modelo define `version` pero no su uso en snapshots), `deleted_by_device` sin `deleted_at` obligatorio, y `marcas` con lectura pública. No son graves, pero deben documentarse o ajustarse.

---

## 10. Errores críticos

| ID | Error | Evidencia | Consecuencia |
| --- | --- | --- | --- |
| **INC-C1** | RLS de las 10 tablas hijas del catálogo global permite INSERT/UPDATE/DELETE a cualquier `authenticated`. | SQL 738-787: `for all ... using (... a.usuario_id is null and a.activo ...) with check (...)`. | Cualquier usuario puede alterar nutrientes, alérgenos, identificadores, fórmulas y conversiones de los 26.856 productos compartidos. `relaciones: via alimentos` amplía el permiso con `id in (a,b)`. |
| **INC-C2** | `fuentes_datos` solo admite INSERT de `es_admin()`. | SQL 695-697; modelo §3.B y plan Fase 2. | No se puede crear `usuario:<uuid>`; quedan bloqueados alimentos personales, productos manuales del escáner, alergias declaradas, versiones de perfil y recetas con `fuente_id`. |
| **INC-C3** | Tres vistas creadas sin `with (security_invoker = true)`. | SQL 590-624. | Ejecutándose con privilegios del propietario, pueden eludir RLS y exponer diarios/objetivos de otros usuarios si se concede SELECT amplio. |
| **INC-C4** | FK `ON DELETE RESTRICT` hacia alimentos, suplementos, perfiles y recetas. | SQL 115, 298, 342, 384-387, 448, 487, 531; `supabase/esquema.sql:293` y `:389` borran `auth.users`. | `borrar_mi_cuenta()` y `borrar_usuario_admin()` fallarán en cuanto existan filas nuevas: incumplimiento de RGPD y de la administración actual. |
| **INC-C5** | El plan ordena crear policies RLS "desactivadas en modo auditoría". | `FASE_1_PLAN_MIGRACION.md:65`. | PostgreSQL no tiene policies desactivadas con RLS habilitada: al ejecutar Fase 1 las policies quedan activas desde el primer momento. La compuerta de seguridad es falsa. |

---

## 11. Errores importantes

### ALTAS (deben corregirse antes de implementar)

- **INC-A1.** No hay policies `es_admin()` en las 10 hijas de alimentos ni en `receta_versiones`/`receta_ingredientes`. El backfill de Fases 2-3 con rol administrador autenticado fallará; solo funcionaría con `service_role`, lo que no está previsto y afecta a D-13.
- **INC-A2.** `consumos_suplemento.diario_entrada_id ... ON DELETE SET NULL` (SQL 457) conmuta `es_independiente` a TRUE. Al borrar la entrada vinculada, `vw_consumo_diario` (601-610) contará la toma como independiente: doble conteo o desaparición del historial.
- **INC-A3.** `proteger_snapshot()` solo está en `diario_entradas` y `consumos_suplemento`. Las policies `FOR ALL` de `diario_entrada_nutrientes` y `consumo_suplemento_nutrientes` permiten UPDATE directo de cifras históricas; tampoco hay bloqueo de DELETE.
- **INC-A4.** El modelo promete versiones inmutables de alimentos (§3.F), pero el SQL solo incrementa `alimentos.version` en la misma fila. No hay `alimento_versiones`: imposible recuperar la ficha con la que se calculó una entrada antigua.
- **INC-A5.** Ausencia de `fuente_id`, `verificacion`/`grado_verificacion`, `calidad_regla_id` y `confianza calculada_at` en las tablas de snapshot y en `vw_nutricion_resumen`. El contexto IA no puede etiquetar fiabilidad con datos reales.
- **INC-A6.** `sync_operaciones` no incluye la aplicación idempotente prometida (`on conflict (operacion_uuid) do nothing`, respuesta de estado actual) y su policy permite al cliente reescribir `aplicada_at`/`resultado`. Fase 6 no es ejecutable tal cual.
- **INC-A7.** Fase 8 convierte `catalogos` en vista sin definir `INSTEAD OF` triggers ni la continuidad de `guardarCatalogoNube`/`borrarCatalogoNube` (`js/app.js:7172`, `js/nube.js:159-167`). Punto de no retorno mal diseñado.
- **INC-A8.** Las policies `versiones receta: via receta` e `ingredientes receta: via receta` tienen `USING` que incluye recetas globales/compartidas; `WITH CHECK` solo protege INSERT/UPDATE, por lo que cualquier autenticado puede DELETE de esas filas.
- **INC-A9.** El modelo define `alimentos.visibilidad ∈ {privada, compartida, global}` (§4.1) y la SQL no la incluye; D-2 no puede implementarse. Tampoco existe `perfil_nutricional_versiones.aim` (§3.I).

### MEDIAS

- **INC-M1.** `unique(usuario_id, clave)` en `diario_momentos` no evita duplicar plantillas globales con `usuario_id NULL`.
- **INC-M2.** `unique(tipo, valor)` global en identificadores puede rechazar un producto manual con EAN ya existente en catálogo.
- **INC-M3.** `alimento_alergenos` PK por `via` permite estados contradictorios para un mismo alérgeno; `evaluar_restricciones()` no existe.
- **INC-M4.** `vw_nutricion_resumen` no agrega por día, no incluye usuarios sin entradas y tiene desempate no determinista del objetivo vigente.
- **INC-M5.** Cobertura incompleta de `version`/`updated_at`, `deleted_at`, `restored_de` y `motivo` en tablas sincronizables; el trigger de versión no alcanza a todas.
- **INC-M6.** Borrador no idempotente: 0 cláusulas `drop ... if exists` / `if not exists` en 877 líneas.
- **INC-M7.** Validación §5 del plan solo revisa `pg_policies`, no privilegios de tabla, y exige `fuente_id` en tablas que no lo tienen.
- **INC-M8.** Rollback de Fase 5 solo posible mediante los campos `legacy_*` de dos tablas.
- **INC-M9.** Errores de documentación: SQL cabecera "sección 14", modelo §8 "sección 9" (real: sección 11); trigger de suplementos anunciado en §3.F pero no implementado.
- **INC-M10.** `objetivos_nutricionales.perfil_version_id NOT NULL ... RESTRICT` obliga a sembrar perfil antes que objetivos; el plan no lo explicita.
- **INC-M11.** Un alimento dado de baja (`activo=false`) deja de ser legible por RLS; las entradas históricas pueden perder su nombre si la UI no usa solo el snapshot.
- **INC-M12.** Detalles menores de coherencia: `marcas` leída por todos, `ia_insights` sin inserción documentada, `receta_usos` sin validar visibilidad, `catalogo_versiones` sin `unique(fuente,numero)`, `mediciones.fuente_dispositivo` sin FK, `suplementos.tipo`/`origen`/`mediciones.tipo` como texto libre.

### BAJAS

- **INC-B1.** `unique(id, alimento_id)` en `alimento_raciones` es redundante con la PK, aunque necesario como destino de FK compuesta; conviene documentarlo.
- **INC-B2.** `alergenos` no incluye `nombre_alternativo`, citado en el modelo §3.D.
- **INC-B3.** `sw.js` no precachea `catalogo-supermercados.json`; D-8 debe resolverse antes de Fase 6.
- **INC-B4.** `estado_dato='declarado'` impide valores negativos y `grado_verificacion` no se expone en ninguna vista; aclarar en documentación.

---

## 12. Mejoras recomendadas

Orden sugerido, **sin ejecutar nada en esta fase**:

1. Reescribir la sección 11.3 del SQL separando policies de SELECT, INSERT, UPDATE y DELETE; el catálogo global debe ser `'admin'` para escritura y `'authenticated'` solo para lectura. Añadir policies admin a todas las tablas hijas de alimentos y recetas.
2. Definir quién crea `usuario:<uuid>`: bien una RPC `security definer` acotada a `auth.uid()`, bien una política acotada por `codigo = 'usuario:' || auth.uid()`; documentar la decisión D-1 antes de tocar `fuentes_datos`.
3. Añadir `with (security_invoker = true)` a las tres vistas y sustituir la comprobación de `pg_policies` por pruebas de privilegios y de aislamiento entre cuentas.
4. Sustituir las FK `RESTRICT` que afectan a `auth.users` por `ON DELETE CASCADE` o ampliar `borrar_mi_cuenta()`/`borrar_usuario_admin()` para limpiar las tablas nuevas en orden; verificar RGPD como compuerta de Fase 5.
5. Cambiar `ON DELETE SET NULL` de `consumos_suplemento` por una baja lógica sincronizada (o `RESTRICT` con corrección explícita) y blindar el trigger de snapshots en las cuatro tablas de valores.
6. Crear `alimento_versiones` (o un modelo de sustitución con `valido_desde/valido_hasta`) para cumplir §3.F, y añadir `fuente_id`/`verificacion`/`regla_id`/`calculada_at` a los snapshots.
7. Especificar la RPC de sincronización con idempotencia por `operacion_uuid` y campos de conflicto inmutables para el cliente.
8. Corregir el plan: eliminar "políticas desactivadas", añadir `REVOKE`/verificación de privileges como decisión D-13, definir rollback real por tabla y detallar la continuidad administrativa de Fase 8.
9. Incorporar `visibilidad` a `alimentos` y `aim` al perfil, o retirar esos requisitos del modelo;documentar `evaluar_restricciones()` como pendiente o implementarlo.
10. Hacer idempotente el borrador (`if not exists`, `drop policy if exists`) y fijar las referencias de sección (RLS = §11).
11. Antes de Fase 7, definir los casos de prueba de paridad entre `vw_consumo_diario` y `js/alimentos.js` (D-9), incluyendo suplementos vinculados, independientes, borrados y correcciones.
12. Obtener el texto original del Bloque F (D-14) y la autorización expresa (D-15) antes de cualquier ejecución.

---

## 13. Decisiones que debe tomar el propietario

| Orden | Decisión requerida | Pregunta concreta |
| --- | --- | --- |
| 1 | **D-15** | ¿Autoriza iniciar la Fase 2 y ejecutar parte del SQL? (Hoy: **no autorizado**; esta auditoría no lo solicita.) |
| 2 | **D-14** | ¿Cuál era el texto completo del Bloque F truncado en «Hist…»? |
| 3 | **D-1 / D-2** | ¿Qué significa "procedencia" del dato propio y pueden publicarse productos manuales al catálogo global? |
| 4 | **D-5 / D-12** | ¿Qué regla gana en conflictos de objetivos/alergias y cuánto se conservan tombstones? |
| 5 | **D-6** | ¿`catalogos` sigue siendo tabla o pasa a vista? Si es vista, ¿cómo sigue escribiendo el panel admin? |
| 6 | **D-7 / D-8** | ¿Índice btree o GIN con `pg_trgm`? ¿JSON precacheado en el Service Worker o servido desde IndexedDB? |
| 7 | **D-9 / D-10 / D-11** | ¿Se exige paridad de la vista, qué fórmula pública de confianza se muestra y se crea `ia_insights` ahora o después? |
| 8 | **D-3 / D-4** | ¿Cuántas comidas plantilla y cómo se agrupan variantes sin fusionar filas? |
| 9 | **D-13** | ¿Necesita alguna tarea de servidor leer `datos`/`perfiles` con `service_role`? No conceder GRANTs globales sin respuesta explícita. |

Además, el propietario debe pronunciarse sobre los cinco errores críticos: no basta con aprobar las decisiones D-1…D-15 si INC-C1 a INC-C5 permanecen.

---

## 14. Veredicto final

La auditoría confirma que la dirección arquitectónica es la correcta y que el frontend actual puede convivir con el nuevo modelo. Sin embargo, existen defectos de **seguridad (INC-C1, INC-C3, INC-C5)**, **integridad (INC-C2, INC-A2, INC-A3, INC-A4)** y **migración/RGPD (INC-C4, INC-A6, INC-A7)** que impiden continuar: el SQL no implementa lo que el modelo describe, el plan contiene una compuerta imposible y todas las decisiones siguen abiertas.

No se han corregido los documentos originales ni se ha implementado nada; este informe es la única entrega de la Fase 1.1. Queda a la espera de autorización expresa del propietario para revisar el diseño y, solo después, plantear una nueva Fase 2.

**C. NO APTO**
