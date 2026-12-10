# FASE 1 — Modelo de datos nutricional (REVISIÓN 1.3)

**Estado:** propuesta corregida tras la auditoría Fase 1.1 (`C. NO APTO`). Preparada para nueva auditoría. **No ejecutada.**

**Referencia normativa de esta revisión:** `DOCUMENTACION/FASE_1_1_AUDITORIA_TECNICA.md`, `DOCUMENTACION/FASE_1_2_CORRECCIONES.md`, `DOCUMENTACION/FASE_1_3_AUDITORIA_Y_CORRECCIONES.md` y `DOCUMENTACION/FASE_1_3_DECISIONES_PENDIENTES.md`. El SQL de referencia es `DOCUMENTACION/SQL_PROPUESTO_FASE_1.sql` (revisión 1.3).

> No se ha modificado código, HTML, CSS, JavaScript, `supabase/`, datos ni permisos. No se han ejecutado SQL, migraciones, GRANT ni REVOKE. No se han hecho commits. No se ha iniciado Fase 2. `js/alimentos.js` sigue siendo el único motor de cálculo nutricional.
>
> D-14 sigue pendiente: el texto original del Bloque F llegó truncado en «Hist…». No se inventa su contenido. D-15 sigue pendiente: no hay autorización para ejecutar SQL ni iniciar la implementación.

## 1. Principios rectores

1. **Ningún cálculo nuevo en SQL.** Las tablas guardan entradas, snapshots y procedencia; la vista `vw_nutricion_resumen` solo agrega y expone lo que calculó `js/alimentos.js`.
2. **Denegación por defecto.** Toda tabla nueva tiene RLS habilitada y policies en vigor desde la creación. No hay «policies desactivadas» (INC-C5).
3. **Global = solo lectura; personal = propiedad.** `usuario_id null` identifica catálogo global; `usuario_id = auth.uid()` identifica datos personales. Solo `es_admin()` escribe global (INC-C1).
4. **Sin suplantación.** Las fuentes `usuario:<uuid>` llevan FK a `auth.users` y un `CHECK` que obliga a que código y propietario coincidan con `auth.uid()` (INC-C2).
5. **Borrado de cuenta sin bloqueos, historicidad preservada.** Las FK hacia entidades de usuario son `CASCADE`/`SET NULL`; las FK desde el diario hacia el catálogo son `NO ACTION DEFERRABLE INITIALLY DEFERRED` para que borrar un alimento no elimine entradas históricas (INC-C4 + Hallazgo 4). No se añaden triggers a tablas existentes.
6. **Vacío nunca es cero.** `estado_dato` distingue `declarado`, `declarado_cero`, `desconocido`, `no_disponible` y `no_aplicable`. Sin declaración de alérgenos no se afirma «ausente».
7. **Snapshots inmutables.** Corregir es insertar una fila nueva con `correccion_de` / nueva versión, nunca sobrescribir.

## 2. Inventario: 37 tablas nuevas

| Bloque | Tablas |
|---|---|
| Procedencia y catálogo (18) | `fuentes_datos`, `unidades`, `nutrientes`, `calidad_reglas`, `alergenos`, `marcas`, `alimentos`, **`alimento_versiones`**, `alimento_raciones`, `alimento_nutrientes`, `alimento_ingredientes`, `alimento_alergenos`, `alimento_identificadores`, `alimento_relaciones`, `alimento_multimedia`, `alimento_info_comercial`, `alimento_conversiones`, `catalogo_versiones` |
| Perfil y restricciones (2) | `usuario_alergias`, `perfil_nutricional_versiones` |
| Suplementos (1) | `suplementos` |
| Recetas (5) | `recetas`, `receta_versiones`, `receta_ingredientes`, `receta_favoritos`, `receta_usos` |
| Diario (7) | `diario_momentos`, `diario_entradas`, `diario_entrada_nutrientes`, `agua_diaria`, `consumos_suplemento`, `consumo_suplemento_nutrientes`, `mediciones` |
| Objetivos (2) | `objetivos_nutricionales`, `metas_micros` |
| Trazabilidad y sync (2) | `ia_insights`, `sync_operaciones` |

`alimento_versiones` es la novedad de 1.2 (INC-A4): archiva `datos jsonb` + `valido_desde` + `fuente_id` por `(alimento_id, version)`, con trigger `after insert or update` sobre `alimentos`.

Las 5 tablas reales (`perfiles`, `datos`, `avisos`, `catalogos`, `ia_uso`) no se modifican. `catalogos` **sigue siendo tabla**: Fase 8 no puede convertirla en vista sin romper `guardarCatalogoNube()` / `borrarCatalogoNube()` (INC-A7). La compatibilidad se resolverá con otra solución a decidir más adelante.

## 3. Estructura clave

### 3.A. Procedencia y calidad
- `fuentes_datos.codigo`: `off`, `catalogo-interno`, `usuario:<uuid>`. `tipo='usuario'` exige `usuario_id = auth.uid()` y `codigo = 'usuario:' || usuario_id`. `ON DELETE CASCADE`. Las fuentes globales (`usuario_id null`) solo las gestiona admin.
- `calidad_reglas.formula_confianza`, `grado_verificacion` y `confianza [0,1]` viajan por `alimento_nutrientes`, `alimento_conversiones`, `diario_entradas`, `diario_entrada_nutrientes`, `consumos_suplemento` y `consumo_suplemento_nutrientes` (INC-A5). `confianza` requiere `calidad_regla_id`.
- `catalogo_versiones` añade `unique (fuente_id, numero)` (INC-M12).

### 3.B. Alimentos y visibilidad
- `alimentos.visibilidad ∈ {privada, compartida, global}` (INC-A9). `CHECK`: global ⇔ `usuario_id null`; personal ⇒ privada/compartida. `nombre_normalizado` **no** es único: los 54 grupos de duplicados se representan como relaciones, sin fusión.
- Identificadores EAN/UPC/OFF en `alimento_identificadores` con `unique (tipo, valor)`. La relación de un producto manual con EAN conocido se decide en D-2.
- `alimento_versiones` conserva la ficha histórica; `diario_entradas.alimento_version` referencia `(alimento_id, version)`. Así un cambio de catálogo no reescribe el histórico (INC-M11).

### 3.C. Diario y suplementos
- `diario_entradas` usa FK discriminadas (`alimento_id`, `receta_id`, `receta_version_id`, `suplemento_id`) con `CHECK` de coherencia, más `macros_snapshot`, `nombre_snapshot`, `fuente_id`, `verificacion`, `confianza`.
- Las correcciones son filas nuevas (`correccion_de`). El trigger `proteger_snapshot()` bloquea UPDATE de snapshots; `proteger_snapshot_nutrientes()` bloquea cambios de valor/estado/verificación/confianza en las hijas (INC-A3). No existe policy de DELETE en `diario_entradas`, `consumos_suplemento` ni en sus hijas de nutrientes, ni para el usuario ni para el administrador. Triggers `BEFORE DELETE` adicionales bloquean el borrado directo de las hijas y solo permiten la cascada legítima desde `auth.users` (Hallazgo 4).
- `consumos_suplemento.diario_entrada_id` es `UNIQUE ... ON DELETE CASCADE` (INC-A2). `es_independiente` es columna generada (`diario_entrada_id is null`). Al borrar la entrada vinculada, la toma desaparece: **nunca** se convierte en independiente ni se cuenta dos veces. `vw_consumo_diario` usa `UNION ALL` de entradas + solo tomas independientes.
- `diario_momentos` mantiene las 4 claves legacy (`desayuno`, `comida`, `cena`, `snack`), con índice único parcial para la plantilla global (INC-M1).

### 3.D. Recetas
- `recetas.visibilidad ∈ {privada, compartida, global}` con el mismo `CHECK` de propiedad. Versiones e ingredientes se leen vía receta visible, pero solo los escribe el dueño o admin (INC-A8). `receta_usos` se añade con FK a `diario_entradas` diferida en el SQL para no referenciar una tabla futura.

### 3.E. Perfil y objetivos
- `perfil_nutricional_versiones` incluye `aim ∈ {perder, mantener, ganar, recomp}` (INC-A9), `fecha_desde/fecha_hasta` y fuente.
- `objetivos_nutricionales` conserva `reglas_version='2.17'` (D-8) y referencia a versión de perfil y medición. `mediciones.fuente_dispositivo text` (INC-M12: antes uuid sin FK).

### 3.F. Sincronización (INC-A6)
- `sync_operaciones.operacion_uuid` es clave de idempotencia. `registrar_operacion_pendiente()` (antes `aplicar_operacion()`, retirada en 1.3) es `SECURITY DEFINER`, toma el usuario de `auth.uid()` (nunca de un parámetro), usa listas blancas de entidad y operación, valida campos reservados, propiedad y versión, y devuelve `registrada | duplicada | conflicto | rechazada`. **Nunca** produce `aplicada`: la RPC transaccional que ejecuta DML se diseñará en una fase posterior con sus propias pruebas (Hallazgo 2). El cliente solo tiene SELECT en `sync_operaciones`.
- `resultado`, `aplicada_at`, `resultado_detalle`, `intentos` y `ultimo_error` son campos de servidor: las policies de usuario solo permiten INSERT con esos campos vacíos y SELECT propio. No hay UPDATE/DELETE de usuario.
- Columnas comunes `version`, `updated_at`, `deleted_at`, `deleted_by_device`, `restored_de`, `motivo_baja`, `legacy_origen`, `legacy_id` se añaden de forma homogénea (INC-M5, INC-M8).

### 3.G. Vistas (INC-C3)
`vw_identificador_principal`, `vw_consumo_diario` y `vw_nutricion_resumen` usan `with (security_invoker = true)`. Se aplican las policies de quien consulta. No hay `GRANT` nuevo (D-13): los privilegios efectivos se verifican en la compuerta antes de exponer la app.

## 4. Visibilidad resumida

| Entidad | SELECT usuario | INSERT/UPDATE/DELETE usuario | Admin |
|---|---|---|---|
| Catálogo global y sus hijos | Sí (activo/global) | **No** | Sí |
| Alimentos/recetas propios y sus hijos | Dueño; compartidos también legibles | Dueño | Sí |
| Diario, agua, mediciones, objetivos, alergias, perfil | Solo `auth.uid()` | Solo dueño | Solo lectura donde aplica |
| Snapshots hijos y `sync_operaciones` | Solo dueño | Solo INSERT (nunca UPDATE/DELETE) | SELECT / administración |
| Fuentes personales | Dueño + globales activas | Dueño (INSERT/UPDATE con CHECK) | Sí |

Las funciones auxiliares de RLS (`alimento_visible`, `alimento_propio`, `receta_visible`, `receta_propia`) son `SECURITY DEFINER` con `search_path` fijo para evitar recursión, y devuelven solo booleano con las mismas reglas de la policy.

## 5. Borrado de cuenta (INC-C4)

`borrar_mi_cuenta()` y `borrar_usuario_admin()` borran `auth.users` directamente. Por tanto:

- **Se elimina** (FK `CASCADE`): filas personales de alimentos, recetas, diario, suplementos, mediciones, objetivos, perfil, alergias, favoritos, usos, insights, operaciones de sync, y la fuente `usuario:<uuid>`.
- **Se anonimiza / conserva** (`SET NULL`): `alimento_relaciones.revisado_por`. `diario_entradas.correccion_de` es `CASCADE` por ser dato personal. Las marcas y fuentes globales no contienen usuario. Las filas globales del catálogo **no** se tocan.
- **Historicidad frente a bajas de catálogo**: borrar una fila global referenciada por el diario falla por FK diferida; la baja correcta es `activo=false` + `motivo_baja`. Así se conserva el snapshot histórico.
- `fuente_id` usa `ON DELETE NO ACTION DEFERRABLE INITIALLY DEFERRED`: al borrar la cuenta se eliminan primero las filas del usuario y al final su fuente, sin bloqueo intermedio.
- No se añaden triggers a `auth.users`, `perfiles`, `datos`, `avisos`, `catalogos` ni `ia_uso`.

Justificación RGPD: el dato personal desaparece con la cuenta; el catálogo global y las reglas sin identificador personal se conservan porque no permiten reidentificar a la persona. El histórico de otras cuentas no se modifica.

## 6. Decisiones D-1..D-15 (clasificación)

| ID | Clasificación | Estado / alcance |
|---|---|---|
| D-1 | Resuelta técnicamente | `fuente_id` NOT NULL + `usuario:<uuid>` con FK y CHECK (INC-C2). La aceptación de semántica sigue sujeta a aprobación global. |
| D-2 | Necesita decisión del propietario | Publicar o no productos manuales al catálogo global; afecta a licencias y a RLS. |
| D-3 | Puede diferirse | Ampliar las 4 claves legacy de momentos; el modelo ya admite nuevas claves por usuario. |
| D-4 | Necesita información adicional | Reglas exactas de equivalencias nutricionales entre alimentos. |
| D-5 | Puede diferirse | Multimedia y foto de etiqueta: la tabla existe, la captura llega después. |
| D-6 | Resuelta técnicamente (con restricción) | `catalogos` **no** se convierte en vista; Fase 8 usa otra solución. Debe aquilatarse con el propietario. |
| D-7 | Necesita decisión del propietario | Instalar extensión `pg_trgm` para búsqueda; el SQL propone btree y deja la alternativa comentada. |
| D-8 | Resuelta técnicamente | `reglas_version='2.17'`. |
| D-9 | Necesita información adicional | Validar que `vw_consumo_diario` reproduce exactamente los totales de `js/alimentos.js` antes de mostrarla. |
| D-10 | Necesita decisión del propietario | Fórmula pública de `confianza` y umbrales de visualización. |
| D-11 | Resuelta técnicamente | `ia_insights` se crea desde el inicio y el dueño puede insertar (INC-M12). |
| D-12 | Necesita decisión del propietario | Plazo de retención de tombstones y borrado físico. |
| D-13 | Necesita decisión del propietario | 403 de `service_role` en `datos`/`perfiles`: **no** se conceden GRANT de tabla. El SQL 1.3 solo propone `GRANT EXECUTE` de funciones propias (no ejecutado). Ver `FASE_1_3_DECISIONES_PENDIENTES.md`. |
| D-14 | **Pendiente** | Texto original del Bloque F truncado en «Hist…». No se inventa. |
| D-15 | **Pendiente** | Autorización expresa para ejecutar SQL y abrir Fase 2. No asumida. |

### Decisiones que realmente necesita tomar el propietario (resumen)
D-2, D-7, D-10, D-12, D-13, D-14, D-15. El resto está resuelto técnicamente, requiere información (D-4, D-9) o puede diferirse (D-3, D-5).

## 7. Verificación documental de coherencia

- 37 `create table`, 37 `alter table ... enable row level security`, 3 vistas con `security_invoker`, 103 policies, 14 funciones con `search_path` fijo, 14 `REVOKE` y 12 `GRANT EXECUTE`, 1 `begin`/`commit`, 0 limpiezas indiscriminadas, 0 marcadores de continuación.
- Las FK hacia `auth.users` son `CASCADE`/`SET NULL`. Las FK protectoras del histórico (`momento_id`, `alimento_id`, `receta_id`, `suplemento_id`, `alimento_version`, y `consumos_suplemento.alimento_id`) son `NO ACTION DEFERRABLE INITIALLY DEFERRED`, igual que `fuente_id`.
- La matriz completa de permisos de las 37 tablas está en `FASE_1_3_AUDITORIA_Y_CORRECCIONES.md` §2.
- `receta_usos.diario_entrada_id` se añade por `ALTER TABLE` después de crear `diario_entradas`: no hay referencias a tablas futuras.
- No existen instrucciones PostgreSQL imposibles de «policy desactivada». La creación es atómica: sin policy, RLS niega acceso.

## 8. Estado final

Diseño corregido y listo para nueva auditoría estática y aprobación. **No se ha ejecutado nada.** Ver `FASE_1_2_CORRECCIONES.md` para la correspondencia incidencia → solución y `FASE_1_PLAN_MIGRACION.md` para fases, rollback y protocolo de pruebas.
