# FASE 1.3 — Auditoría y correcciones del SQL propuesto

**Fecha:** 2026-11-23. **Entrada:** revisión independiente de `SQL_PROPUESTO_FASE_1.sql` (revisión 1.2). **Salida:** revisión 1.3 del SQL y documentación alineada.

**Copia de seguridad previa:** `.tmp/fase1-3-backup-20261123-140613/` (4 documentos: SQL, modelo, plan e informe 1.2).

**Entorno:** no hay `psql`, `postgres`, `pg_ctl` ni `pg_format` disponibles. **No se ha podido ejecutar ninguna prueba SQL.** Toda la validación es estática; las pruebas de la §6 están diseñadas, no ejecutadas.

## 1. Hallazgos originales y correcciones

| # | Hallazgo | Corrección realizada | Evidencia verificable |
|---|---|---|---|
| 1 | Bloque 0 recorría `pg_policies` y `pg_trigger` por nombre de tabla y borraba todas las policies y todos los triggers no internos de las 37 tablas: podía destruir objetos ajenos. | Eliminado por completo. Nuevo §0: **preflight** que aborta si un objeto (tabla, tipo, vista, función) existe sin la etiqueta `DANTAL_FASE1:1.3`. La limpieza de policies/triggers solo afecta a objetos con esa etiqueta; cualquier objeto sin etiqueta provoca `RAISE EXCEPTION`. Todas las creaciones son aditivas (`create table if not exists`, `create or replace view/function`, `create index if not exists`). Todo el script va dentro de un único `begin; … commit;`. | `drop policy if exists` = 0, `drop trigger if exists` = 0, `drop view` = 0. `begin;` y `commit;` = 1 cada uno. Bloques de limpieza etiquetada en §0, §10.1 y §11. |
| 2 | `aplicar_operacion()` marcaba `resultado='aplicada'` y `aplicada_at=now()` sin ejecutar DML; podía marcar aplicada una entidad inexistente. | **Alternativa A elegida**: sustituida por `registrar_operacion_pendiente()` (8 argumentos, sin `p_usuario_id`). Nunca produce `'aplicada'`: estados posibles `registrada`, `duplicada`, `conflicto`, `rechazada`. `aplicada_at` se inserta `null`. Sin SQL dinámico. Lista blanca de entidades y operaciones, validación de campos reservados, propiedad y versión mediante consultas estáticas, idempotencia por `operacion_uuid`. Se retira la policy de INSERT directo en `sync_operaciones` para evitar filas fantasma. | `aplicar_operacion` aparece solo como referencia histórica y en el preflight como nombre prohibido; `registrar_operacion_pendiente` en la definición, GRANT/REVOKE y documentación. El check de `resultado` incluye `'aplicada'` por compatibilidad de estado, pero ninguna sentencia de esta revisión puede fijarlo: la RPC inserta `resultado='registrada'` y `aplicada_at=null`. |
| 3 | Funciones `SECURITY DEFINER` sin propietario, EXECUTE ni `REVOKE FROM PUBLIC` documentados; `evaluar_restricciones(p_usuario_id,…)` aceptaba un usuario del cliente. | §10.0.1: etiquetado de las 14 funciones, `REVOKE ALL … FROM PUBLIC` para todas, `GRANT EXECUTE` solo a `authenticated` (6 funciones auxiliares/RPC) y `service_role` (mantenimiento). `anon`: ninguno. Todas las funciones llevan `set search_path = public, auth, pg_temp`. `evaluar_restricciones` pasa a un argumento y usa `auth.uid()`. La RPC usa `auth.uid()`, nunca un parámetro de usuario. | 14 `revoke all on function`, 12 `grant execute`. 0 firmas de función con `p_usuario_id` (el nombre solo aparece en 2 comentarios que documentan su eliminación). 14 `create or replace function`, todos con `search_path` fijo. |
| 4 | Snapshots modificables/eliminables por políticas `FOR ALL`; cascadas podían borrar histórico; triggers solo cubrían UPDATE. | `diario_entradas` y `consumos_suplemento`: `FOR ALL` descompuesto en SELECT/INSERT/UPDATE; **sin DELETE para usuario ni para admin**. Nuevos triggers `BEFORE DELETE` en las dos tablas hijas de snapshot: bloquean borrado directo (padre presente) y permiten cascada legítima de cuenta (padre ya borrado). FK de `diario_entradas` hacia `momentos`, `alimentos`, `recetas`, `suplementos`, `alimento_versiones` y de `consumos_suplemento` hacia `alimentos`: `ON DELETE NO ACTION DEFERRABLE INITIALLY DEFERRED` en lugar de `CASCADE`. | 0 policies `for delete` en tablas de snapshot. 2 triggers `BEFORE DELETE` nuevos. 6 FK protectoras `no action deferrable`. |
| 5 | No se había revisado la matriz RLS de las 37 tablas ni los privilegios SQL de tabla/secuencia. | §2 de este documento: matriz completa de 37 tablas con SELECT/INSERT/UPDATE/DELETE, rol, condición, naturaleza y excepción administrativa, analizando el efecto OR de las policies. §11.9 del SQL: `REVOKE ALL … FROM anon, authenticated` en las 37 tablas nuevas + `GRANT SELECT` a `authenticated` + DML solo donde hay policy. | 37 tablas = 37 `enable row level security`. 103 policies. No hay secuencias: todas las PK son `uuid` con `gen_random_uuid()`. |

## 2. Matriz RLS de las 37 tablas (efecto combinado de las policies)

Leyenda: **S** SELECT, **I** INSERT, **U** UPDATE, **D** DELETE. « propias » = `auth.uid() = usuario_id`. « visible » = global activo, propia o compartida. « admin » = `es_admin()`. Las policies se combinan con OR: donde hay policy de dueño y de admin, un admin ve/edita también las filas propias; donde solo hay policy de dueño, el admin **no** tiene acceso.

| # | Tabla | S | I | U | D | Rol / condición | Naturaleza | Excepción admin |
|---|---|---|---|---|---|---|---|---|
| 1 | `fuentes_datos` | S | I | U | — | S: global activa o propia; I/U: propia con `tipo='usuario'` y `codigo='usuario:'||uid` | Global + personal | Admin total (S/I/U/D) |
| 2 | `unidades` | S | — | — | — | authenticated, todos | Global | Admin total |
| 3 | `nutrientes` | S | — | — | — | authenticated, todos | Global | Admin total |
| 4 | `calidad_reglas` | S | — | — | — | S: `activo` | Global | Admin total |
| 5 | `alergenos` | S | — | — | — | S: `activo` | Global | Admin total |
| 6 | `marcas` | S | — | — | — | authenticated, todos | Global | Admin total |
| 7 | `alimentos` | S | I | U | D | S: visible; I/U/D: propias (`privada`/`compartida`) | Global + personal | Admin total |
| 8 | `alimento_versiones` | S | — | — | — | S: vía `alimento_visible(alimento_id)` | Histórico global/personal | Solo admin S; la escribe el trigger |
| 9 | `alimento_raciones` | S | I | U | D | S: padre visible; I/U/D: padre propio | Global + personal | Admin total |
| 10 | `alimento_nutrientes` | S | I | U | D | Igual que 9 | Global + personal | Admin total |
| 11 | `alimento_ingredientes` | S | I | U | D | Igual que 9 | Global + personal | Admin total |
| 12 | `alimento_alergenos` | S | I | U | D | Igual que 9 | Global + personal | Admin total |
| 13 | `alimento_identificadores` | S | I | U | D | Igual que 9 | Global + personal | Admin total |
| 14 | `alimento_relaciones` | S | I | U | D | S: ambos extremos visibles; I/U/D: dueño de un extremo | Global + personal | Admin total |
| 15 | `alimento_multimedia` | S | I | U | D | Igual que 9 | Global + personal | Admin total |
| 16 | `alimento_info_comercial` | S | I | U | D | Igual que 9 | Global + personal | Admin total |
| 17 | `alimento_conversiones` | S | I | U | D | Igual que 9 | Global + personal | Admin total |
| 18 | `catalogo_versiones` | S | — | — | — | S: `activo` | Global | Admin total |
| 19 | `usuario_alergias` | S | I | U | D | Solo propias | Personal | Sin excepción admin (privacidad) |
| 20 | `suplementos` | S | I | U | D | S: padre visible; I/U/D: padre propio | Global + personal | Admin total |
| 21 | `consumos_suplemento` | S | I | U | — | Solo propias; baja lógica | Personal + snapshot | Admin S/I/U, **sin D** |
| 22 | `consumo_suplemento_nutrientes` | S | I | — | — | S/I: consumo propio | Snapshot | Solo admin S |
| 23 | `recetas` | S | I | U | D | S: visible; I/U/D: propias | Global + personal + compartida | Admin total |
| 24 | `receta_versiones` | S | I | U | D | S: receta visible; I/U/D: receta propia | Histórico | Admin total |
| 25 | `receta_ingredientes` | S | I | U | D | Igual que 24 | Global + personal | Admin total |
| 26 | `receta_favoritos` | S | I | U | D | Solo propias y receta visible | Personal | Sin excepción admin |
| 27 | `receta_usos` | S | I | — | — | Solo propias y receta visible | Histórico de uso | Admin total |
| 28 | `diario_momentos` | S | I | U | D | S: plantilla global activa o propia; I/U/D: propias | Global + personal | Admin total |
| 29 | `diario_entradas` | S | I | U | — | Solo propias; baja lógica; trigger de inmutabilidad | Personal + snapshot | Admin S/I/U, **sin D** |
| 30 | `diario_entrada_nutrientes` | S | I | — | — | S/I: entrada propia | Snapshot | Solo admin S |
| 31 | `agua_diaria` | S | I | U | D | Solo propias | Personal | Admin total |
| 32 | `perfil_nutricional_versiones` | S | I | U | D | Solo propias | Personal | Sin excepción admin |
| 33 | `mediciones` | S | I | U | D | Solo propias | Personal | Sin excepción admin |
| 34 | `objetivos_nutricionales` | S | I | U | D | Solo propias | Personal | Sin excepción admin |
| 35 | `metas_micros` | S | I | U | D | Solo propias | Personal | Sin excepción admin |
| 36 | `ia_insights` | S | I | — | — | Solo propias | Personal | Admin total |
| 37 | `sync_operaciones` | S | — | — | — | Solo propias; solo escribe la RPC | Personal + trazabilidad | Solo admin S |

**Conclusión del análisis OR:** no existe ninguna combinación que permita a `authenticated` escribir catálogo global sin `es_admin()`, ni acceder a filas de otro usuario. Las únicas policies `for all` sin predicado de admin son tablas 100 % personales. Las tablas 8, 21, 22, 29, 30 y 37 no tienen DELETE para usuario; las tablas 8, 22, 30 y 37 tampoco INSERT de usuario.

**Excepción administrativa sobre snapshots (expresa, limitada y trazada):** en `diario_entradas` y `consumos_suplemento` el administrador tiene SELECT, INSERT y UPDATE **de metadatos**, pero no DELETE. El UPDATE de `macros_snapshot` y `nutrientes_version` está bloqueado por `proteger_snapshot()` y el de los valores hijos por `proteger_snapshot_nutrientes()`. Cualquier escritura queda marcada por `created_at`, `updated_at` y `version`; no existe una tabla de auditoría dedicada, por lo que se depende también de los logs de la plataforma. Las funciones `SECURITY DEFINER` propias no escriben snapshots: `archivar_alimento_version()` escribe `alimento_versiones` (historial del catálogo), `registrar_operacion_pendiente()` escribe solo `sync_operaciones`, `evaluar_restricciones()` es de solo lectura y los triggers de borrado solo permiten la cascada legítima de cuenta. `borrar_mi_cuenta()`/`borrar_usuario_admin()` son funciones preexistentes no modificadas: su única escritura sobre snapshots es el borrado en cascada por cuenta, que está permitido por los triggers `BEFORE DELETE` cuando el padre ya no existe.

## 3. Coherencia documental revisada

| Elemento | SQL 1.3 | Modelo | Plan | Informe 1.2 |
|---|---|---|---|---|
| Tablas | 37 | 37 | 37 | 37 (señalado como versión anterior) |
| Vistas | 3, `security_invoker` | 3, mismos nombres | 3, mismos nombres | 3 |
| Policies | 103 | matriz §2 de este informe | compuerta Fase 2 | 96 → **103** documentado aquí |
| Funciones | 14 en total, incluida `registrar_operacion_pendiente` | inventario actualizado | RPC de registro | `aplicar_operacion` queda obsoleto |
| Sync | registro pendiente, nunca `aplicada` | §3.F actualizado | Fase 6 actualizada | nota de obsolescencia |
| Snapshots | sin DELETE, FK NO ACTION | §3.C actualizado | §4.10 actualizado | nota de obsolescencia |
| Borrado cuenta | CASCADE de cuenta + NO ACTION deferida al catálogo | §5 actualizado | §3 actualizado | sigue vigente con matiz |
| Rollback | transacción única + copia nueva | — | Fases 0-8 revisadas | — |

Diferencias encontradas y resueltas: el informe 1.2 afirmaba 96 policies y `aplicar_operacion()`; el SQL 1.3 tiene 103 policies y `registrar_operacion_pendiente()`. Se documenta la sustitución en el propio informe 1.2 (apéndice) para que los cuatro archivos no se contradigan.

## 4. Riesgos pendientes (incidencias abiertas)

1. **D-14**: texto original del Bloque F truncado en «Hist…». Bloquea aprobación.
2. **D-15**: sin autorización para ejecutar SQL ni abrir Fase 2. Bloquea aprobación.
3. **Sin entorno PostgreSQL aislado**: no se han validado sintaxis, planes de RLS ni triggers en ejecución. Las pruebas de §6 requieren base de prueba. Bloquea aprobación de Fase 2.
4. **RPC real de sincronización pendiente**: esta revisión solo registra operaciones; la RPC transaccional que aplica DML debe diseñarse y probarse antes de activar sync en producción.
5. **Dependencia de Supabase**: `es_admin()`, `borrar_mi_cuenta()` y `borrar_usuario_admin()` son funciones existentes no modificadas. Su comportamiento con las nuevas FK debe verificarse en base de prueba (§6.7).
6. **D-9**: validar que `vw_consumo_diario` reproduce exactamente los totales de `js/alimentos.js` antes de mostrarla.
7. **Trazabilidad administrativa**: la excepción admin sobre snapshots está limitada por triggers y RLS, pero no hay una tabla de auditoría dedicada; se depende de `created_at`/`updated_at`/`version` y de los logs de la plataforma. No bloquea el diseño, pero debe revisarse antes de productionizar.

## 5. Pruebas

### 5.1 Pruebas realizadas (solo estáticas, sobre archivos)
- Conteos: 37 tablas = 37 RLS; 103 policies; 3 vistas `security_invoker`; 14 funciones con `search_path` fijo; 14 `REVOKE`; 12 `GRANT EXECUTE`; 0 `drop policy if exists`; 0 `drop trigger if exists`; 0 `drop view`; 1 `begin`; 1 `commit`.
- Búsqueda de patrones peligrosos: 0 policies `for delete` en tablas de snapshot; 0 firmas de función con `p_usuario_id` (2 menciones en comentarios); 0 marcadores de continuación; 0 `GRANT` de tabla a `service_role`; 0 asignaciones de `resultado='aplicada'` en sentencias DML.
- Revisión manual de sintaxis PostgreSQL de los bloques `DO`, `format()`, `obj_description()` y `pg_get_function_identity_arguments()`. **No sustituye a un parser real.**

### 5.2 Pruebas diseñadas pero NO ejecutadas (requieren base PostgreSQL de pruebas)
1. Usuario A vs datos privados de B: SELECT/UPDATE/DELETE sobre 6 tablas personales de B → 0 filas.
2. Usuario normal vs catálogo global: SELECT permitido; I/U/D denegado en `alimentos` y 11 hijas.
3. Admin vs catálogo global: I/U/D permitido con `es_admin()`; denegado sin él.
4. Recetas privadas/compartidas: B ve compartidas, no las edita; no puede borrar `receta_versiones` globales.
5. Snapshots: UPDATE de `macros_snapshot` o de `diario_entrada_nutrientes.valor` → excepción; DELETE directo → denegado por RLS y por trigger.
6. Borrado de cuenta: crear usuario con datos completos, ejecutar `borrar_mi_cuenta()` y `borrar_usuario_admin()`; verificar 0 filas personales, fuente personal eliminada, catálogo intacto.
7. FK: intentar borrar un alimento referenciado por una entrada → fallo por FK diferida; darlo de baja con `activo=false` → permitido.
8. SECURITY DEFINER: llamar a `alimento_visible()` con id de B; verificar que devuelve false para A; `evaluar_restricciones()` sin `p_usuario_id` devuelve solo las alergias de la sesión.
9. Sync duplicada: dos llamadas con el mismo `operacion_uuid` → `registrada` y `duplicada`; una sola fila; sin DML.
10. Conflicto de versión: `base_version` distinto → `conflicto`, **nunca** `aplicada`.
11. Operación fallida: payload con campo reservado → `rechazada`; ninguna fila con `aplicada`.
12. Reejecución: crear un trigger y una policy ajenos con etiqueta distinta en tablas nuevas; ejecutar el script → debe abortar sin borrarlos. Repetir el script sin objetos ajenos → sin duplicados.
13. Roles: `anon` sin privilegios; `authenticated` solo los previstos; `service_role` sin GRANT de tabla nuevo.
14. Vistas: A no ve filas de B through `vw_*`.

**Ninguna de estas pruebas se ha ejecutado.** No se afirma que hayan pasado.

## 6. Veredicto

**APTO CON CONDICIONES** para nueva auditoría del propietario. Las cinco incidencias de la revisión independiente están corregidas en el borrador SQL con evidencia estática. No se puede dar `APTO` pleno porque no existe validación en PostgreSQL, quedan decisiones D-14/D-15 y la RPC de sincronización real está pendiente. **No avanzar a Fase 2 sin autorización expresa.**
