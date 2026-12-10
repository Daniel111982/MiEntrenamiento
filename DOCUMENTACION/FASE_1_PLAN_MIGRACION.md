# FASE 1 — Plan de migración propuesto (REVISIÓN 1.3, NO EJECUTADO)

**Referencias:** modelo revisión 1.3, `SQL_PROPUESTO_FASE_1.sql` revisión 1.3, `FASE_1_3_AUDITORIA_Y_CORRECCIONES.md` y `FASE_1_3_DECISIONES_PENDIENTES.md`.

> Reglas vigentes: solo documentación. No se ha modificado código, HTML, CSS, JavaScript, `supabase/`, datos ni permisos. No se han ejecutado SQL, migraciones, GRANT ni REVOKE. No se han hecho commits. No se ha iniciado Fase 2. `js/alimentos.js` sigue siendo el único motor nutricional.
>
> D-14 (Bloque F truncado) y D-15 (autorización) permanecen pendientes.

## 1. Objetivo y restricciones de la migración

Migrar el estado nutricional de `datos.contenido` y los alimentos de `catalogos.datos` a 37 tablas estructuradas, sin perder datos, sin duplicar cálculos y sin romper la PWA/Service Worker.

- `datos.contenido` **se conserva íntegro**: deja de ampliarse, no se reescribe ni se borra el histórico.
- El diario actual sigue funcionando con el mismo motor (`js/alimentos.js`); las tablas nuevas son espejo progresivo, nunca una segunda fuente de cálculo.
- Los 563 productos y los 54 grupos de duplicados se importan sin fusionar ni eliminar.
- `catalogos` sigue siendo tabla. Fase 8 **no** la convierte en vista: se buscará otra solución de compatibilidad (INC-A7, D-6).

## 2. Fases y compuertas

| Fase | Acción propuesta | Compuerta antes de continuar | Rollback |
|---|---|---|---|
| 0. Copia | Copia nueva completa del proyecto y de Supabase. La copia `.tmp/fase0-1-backup-20261123-123450` es anterior a los cambios uncommitted de Fase 0.1: **no sirve**. | Verificar que la copia incluye `README.md`, `index.html`, `js/alimentos.js`, `js/app.js`, `js/coach.js`, `sw.js` y el esquema actual. | No aplicable. |
| 1. Preflight y estructura | Bloques 0-8: compuerta de propiedad por etiqueta, tipos, 37 tablas, columnas comunes. Sin datos. | `begin;` abierto; 37 tablas etiquetadas; 0 objetos ajenos detectados; tablas reales idénticas. | `ROLLBACK` de la transacción: no queda nada. |
| 2. Funciones, vistas y policies | Bloques 9-11: 14 funciones con `search_path` fijo, 3 vistas `security_invoker`, 103 policies, GRANT/REVOKE documentales de funciones y tablas. | Protocolo §4 con A/B/admin; matriz RLS de 37 tablas revisada; `anon` sin privilegios; `service_role` sin GRANT de tabla. | `ROLLBACK` de la transacción; nada aplicado. |
| 3. Semilla | Diccionarios (`unidades`, `nutrientes`, `alergenos`, `calidad_reglas`, fuentes globales), 4 momentos legacy, 8 recetas globales. | Ninguna fila de usuario; los ids consultables son los previstos; sin duplicados. | Borrar solo filas sembradas (marcadas por fuente global). |
| 4. Catálogo | Backfill de 563 filas y 54 grupos de duplicados como `alimento_relaciones`. Sin fusión. | Conteos y checksum; `alimento_versiones` tiene una versión por fila; ninguna fila borrada de `catalogos`. | Vaciar tablas nuevas de catálogo y restaurar desde copia. |
| 5. Espejo del diario | Escribir en tablas nuevas sin leerlas todavía. Ejecutar protocolo §4 (snapshots, suplementos, conflictos). | 0 diferencias entre totales del espejo y de `js/alimentos.js`. | Desactivar escritura del espejo; `datos.contenido` intacto. |
| 6. Registro idempotente | Activar `sync_operaciones` con `registrar_operacion_pendiente()`. **No aplica DML**: registra operaciones pendientes. | Duplicada → `duplicada` sin cambios; `base_version` distinto → `conflicto`, nunca `aplicada`; campos reservados → `rechazada`. La RPC real se diseña aparte. | Desactivar el registro; `datos.contenido` sigue siendo la fuente. |
| 7. Cambio de precedencia | **Punto de no retorno relativo.** La app pasa a leer el espejo. | Todas las compuertas anteriores en verde + D-14/D-15 resueltas + aprobación expresa. | Solo con la copia de la Fase 0; decisión explícita del propietario. |
| 8. Retirada de `catalogos` | **Punto de no retorno.** Dejar de ampliar `catalogos` / `datos.contenido`. `catalogos` **no se convierte en vista**: se documenta una solución alternativa antes de tocar nada (D-6). | `guardarCatalogoNube()` y `borrarCatalogoNube()` siguen funcionando sin cambio de código. | Restaurar tabla y flujos desde la copia; no hay conversión que deshacer. |

No se ejecutará ninguna fase sin D-15. Fase 2 no se inicia con este documento.

## 3. Compatibilidad con borrado de cuenta

Antes de la Fase 7 se valida documentalmente y, si se autoriza, en entorno de prueba:

1. Crear usuario A con diario, receta, alimento personal, suplemento vinculado e independiente, mediciones, objetivos, alergias, fuente `usuario:<uuid>` y operación de sync.
2. Ejecutar `borrar_mi_cuenta()`. Debe completarse sin error de FK.
3. Verificar: 0 filas personales de A; fuente `usuario:<uuid>` eliminada; catálogo global intacto; datos de B intactos; `vw_consumo_diario` de B sin entradas de A.
4. Repetir con `borrar_usuario_admin()`.
5. Confirmar que no se han añadido triggers a tablas existentes, que no hay GRANT de tabla a `service_role` y que las FK protectoras del histórico no bloquean la cascada de cuenta.

Detalle de qué se elimina/anonimiza/conserva: modelo §5. `fuente_id` es `NO ACTION DEFERRABLE INITIALLY DEFERRED` para que el borrado en cascada termine antes de borrar la fuente.

## 4. Protocolo de pruebas (DISEÑADO, NO EJECUTADO)

Todas las pruebas siguientes están **diseñadas documentalmente**. No se afirma que se hayan ejecutado.

### 4.1 Usuario A frente a datos del usuario B
- A intenta `SELECT`, `UPDATE` y `DELETE` sobre `diario_entradas`, `mediciones`, `objetivos_nutricionales`, `recetas` propias de B, `sync_operaciones` de B y `ia_insights` de B → 0 filas y 0 filas afectadas.
- B repite sobre A → mismo resultado.
- Cada policy lleva `auth.uid() = usuario_id` en `USING` y, si aplica, en `WITH CHECK`.

### 4.2 Usuario normal frente a catálogo global
- `SELECT` en `alimentos` donde `usuario_id is null` y `activo` → filas visibles.
- `INSERT`, `UPDATE`, `DELETE` sobre esas filas → denegado.
- Igual prueba en las 11 tablas hijas (`alimento_nutrientes`, `alimento_versiones`, `alimento_ingredientes`, `alimento_alergenos`, `alimento_identificadores`, `alimento_relaciones`, `alimento_multimedia`, `alimento_info_comercial`, `alimento_conversiones`, `suplementos`, `alimento_raciones`).

### 4.3 Administrador frente a catálogo global
- Mismo conjunto con una cuenta `es_admin()` → `SELECT`, `INSERT`, `UPDATE`, `DELETE` permitidos.
- Sin `es_admin()` → denegado. Ninguna policy `for all` de catálogo global se aplica a `authenticated` sin ese predicado.

### 4.4 Alimentos personalizados
- A crea alimento propio → `usuario_id = auth.uid()`, `visibilidad in ('privada','compartida')`.
- A intenta crear `visibilidad='global'` o `usuario_id` de B → denegado por `WITH CHECK` + `CHECK` de tabla.
- B ve los compartidos en `SELECT`, pero no los edita.

### 4.5 Fuentes personales
- A inserta `tipo='usuario', usuario_id=auth.uid(), codigo='usuario:'||auth.uid()` → permitido.
- A inserta otra fuente con `usuario_id` de B, o `codigo` distinto, o `tipo='catalogo'` → denegado por policy y por `CHECK`.
- A no puede modificar fuentes globales (`usuario_id null`).

### 4.6 Recetas privadas y compartidas
- A crea receta privada → B no la ve.
- A la marca compartida → B la ve en `SELECT`, pero `UPDATE`/`DELETE` denegados.
- B intenta `DELETE` de `receta_versiones` o `receta_ingredientes` globales/compartidos → denegado (INC-A8).
- Admin sí puede mantenerlos.

### 4.7 INSERT / SELECT / UPDATE / DELETE
Matriz por tabla: padre global (solo admin escribe), padre propio (dueño escribe), tabla hija de snapshot (dueño solo INSERT + SELECT, sin DELETE), sync (dueño solo SELECT; escribe la RPC), diccionarios (todos leen, admin escribe). La matriz definitiva de 37 tablas está en `FASE_1_3_AUDITORIA_Y_CORRECCIONES.md` §2; las policies se combinan con OR y se ha revisado el efecto conjunto.

### 4.8 Vistas y RLS
- Con A autenticado, `vw_identificador_principal`, `vw_consumo_diario` y `vw_nutricion_resumen` devuelven solo filas de A visibles.
- Con B, ninguna fila de A. Las 3 vistas declaran `security_invoker = true`: se comprueba que no eluden RLS.
- `vw_consumo_diario` no duplica una toma vinculada; solo incluye `es_independiente`.

### 4.9 Borrado completo de una cuenta
Según §3.

### 4.10 Snapshots históricos
- Cambiar el catálogo de un alimento ya consumido → `alimento_versiones` guarda la versión anterior; la entrada sigue mostrando su `alimento_version` y `macros_snapshot`.
- `UPDATE` directo de `macros_snapshot`, `diario_entrada_nutrientes.valor`, `estado_dato`, `verificacion` o `confianza` → excepción del trigger.
- Corregir crea una fila nueva con `correccion_de`; no se sobrescribe.

### 4.11 Suplementos vinculados e independientes
- Entrada de diario con suplemento vinculado → `consumos_suplemento.diario_entrada_id` no nulo; se contabiliza una sola vez.
- Borrar la entrada → la toma vinculada desaparece en cascada; **no** aparece como independiente.
- Toma independiente → `diario_entrada_id null`, `es_independiente true`, se contabiliza en `vw_consumo_diario`.
- `tipo_entrada='alimento'` con un suplemento → trigger `verificar_tipo_entrada()` lanza excepción.

### 4.12 Operaciones repetidas de sincronización
- Llamar dos veces a `registrar_operacion_pendiente()` con el mismo `operacion_uuid` → primera `registrada`, segunda `duplicada`; una sola fila en `sync_operaciones`; ningún DML sobre entidades. Ninguna respuesta puede decir `aplicada`.
- `auth.uid() <> p_usuario_id` → excepción.
- Entidad fuera de la lista blanca → `rechazada`.

### 4.13 Conflictos entre dispositivos
- Dispositivo 1 y 2 envían la misma entidad con `base_version` distinta de la actual → `conflicto`, con `version_actual` en la respuesta.
- El adaptador decide: conservar ambas versiones (diario/recetas) o pedir decisión al usuario (objetivos/alergias).
- `resultado`, `aplicada_at` y `resultado_detalle` no son modificables por el cliente.

### 4.14 Restricciones y alérgenos
- `evaluar_restricciones()` devuelve `riesgo` si hay `presente`/`trazas`, `seguro` solo con `ausencia_confirmada` y fuente `catalogo`/`fabricante`, `insuficiente` en el resto. En recetas, peor caso entre ingredientes.
- Vacío ≠ cero: `estado_dato` con `desconocido`/`no_disponible`/`no_aplicable` deja `valor null` y no se muestra como 0.

## 5. PWA y Service Worker

- No se cambia `sw.js` ni su `VERSION='dantal-v6.1'`.
- No se añade `catalogo-supermercados.json` al precache en este plan: cualquier cambio de caché se evalúa por separado, tras aprobación.
- El espejo se escribe sin bloquear el arranque offline; la app sigue funcionando con `datos.contenido` hasta la Fase 7.

## 6. Dependencias y orden de ejecución

Dentro del SQL 1.3 (una sola transacción): §0 preflight → §1 tipos → §2-§8 tablas → §8.1 columnas comunes → §8.2 etiquetado → §9 vistas → §10 funciones → §10.0.1 privileges de funciones → §10.1 triggers (limpieza etiquetada) → §11 RLS (limpieza etiquetada) → §11.8 etiquetado de policies → §11.9 privilegios de tabla → `commit`. No hay forward references: `receta_usos.diario_entrada_id` se añade por `ALTER TABLE` después de crear `diario_entradas`. Dependencias externas no modificadas: `es_admin()`, `borrar_mi_cuenta()`, `borrar_usuario_admin()` y `auth.users`.

## 7. Rollback general

**Advertencia:** las acciones de esta sección son propuestas, no ejecutadas. Ninguna autoriza a borrar datos existentes sin copia nueva y decisión explícita.

| Situación | Acción | Riesgo de pérdida |
|---|---|---|
| Fallo en Fase 1/2 | `ROLLBACK` de la transacción del script. No se ha aplicado nada. | Ninguno. |
| Fallo en Fase 3/4 | Borrar **solo** filas sembradas/importadas marcadas por fuente; restaurar desde copia. | Solo filas nuevas; `catalogos` y `datos.contenido` intactos. |
| Fallo en Fase 5/6 | Desactivar flags; `datos.contenido` y `catalogos` siguen siendo la fuente. | Ninguno si no se ha borrado el JSON original. |
| Dato corrupto | No borrar: nueva versión con auditoría (`correccion_de`, `motivo_baja`). | Ninguno. |
| Conflicto no resoluble | No aplicar automáticamente; pedir decisión al usuario. | Ninguno. |
| Tras Fase 7/8 | Restauración desde copia y decisión explícita. | **Pérdida posible** de lo escrito desde la copia: avisar antes. |

**Copias necesarias:** copia nueva completa del proyecto y de Supabase antes de la Fase 1 (la copia `.tmp/fase0-1-backup-20261123-123450` es anterior a los cambios uncommitted de Fase 0.1 y no sirve). **Cómo detener la migración:** no ejecutar `commit`; si ya se hizo, no encadenar más fases y restaurar desde la copia. **Recuperación:** el orden inverso es vistas → policies → triggers → funciones → tablas, siempre desde la copia y con el propietario notificado.

## 8. Criterios de no aprobación

No avanzar si:
- Falta alguna policy o una tabla no tiene RLS.
- Una vista elude RLS, o aparece un `GRANT`/`REVOKE` distinto de los documentados en §10.0.1 y §11.9.
- Una FK bloquea el borrado de cuenta.
- Hay doble contabilización de suplementos o snapshots mutables.
- `js/alimentos.js` deja de ser el único motor.
- No está resuelta D-14 o no hay autorización D-15.

## 9. Estado

Plan corregido y alineado con el SQL 1.3 (37 tablas, 103 policies, 3 vistas `security_invoker`, 14 funciones, GRANT/REVOKE documentales de funciones y tablas nuevas, sin limpieza indiscriminada). Preparado para auditoría y aprobación. **No se ha ejecutado ninguna prueba ni sentencia.** Veredicto: **APTO CON CONDICIONES**; no avanzar a Fase 2 sin autorización expresa.
