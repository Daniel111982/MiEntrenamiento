# FASE 2.7 — Cierre de normalización selectiva de componentes HSN

Estado: **implementada y probada**. No se ha reauditado el catálogo ni generado otro informe equivalente; la base de decisiones sigue siendo la Fase 2.6.

## 1. Normalizaciones implementadas

Se normalizan en la **capa de modelo/lectura**, sin tocar `js/hsn-catalogo.js` ni los snapshots guardados:

- `js/suplementos.js`
  - `ALIAS_AMINOACIDOS`: 17 alias seguros → 14 claves canónicas bare (`alanina`, `arginina`, `fenilalanina`, `glicina`, `histidina`, `isoleucina`, `leucina`, `lisina`, `metionina`, `prolina`, `serina`, `tirosina`, `treonina`, `valina`).
  - `normalizarComponentes()` agrupa por clave canónica y **solo fusiona** si `valor`, `unidad`, `base` y `estado` coinciden exactamente. Si algo difiere, conserva ambas claves originales.
  - Las claves originales colapsadas se guardan como `componentesAlias` (canónica → lista de alias). Solo se incluye el campo cuando existe, para no alterar la huella de fichas sin aminoácidos.
  - `normalizarSuplemento()` combina alias detectados con `raw.componentesAlias` previo: la lectura repetida es idempotente.
  - `escalarComponentes()` normaliza una copia antes de escalar; `entradaSuplemento()` añade `componentesAlias` a los snapshots nuevos; `recalcularToma()` sigue usando `componentesDeclarados` del snapshot sin reescribirlo.
  - `MODELO_NORMALIZACION_COMPONENTES = 1` fuerza **una sola** reimportación HSN en bases ya inicializadas.
- `js/suplementos-idb.js`: la importación comprueba el marcador de modelo; tras la única actualización vuelve a la salida rápida por caché. `obtenerSuplemento()` y `listarSuplementos()` normalizan en lectura, sin migración destructiva.
- `js/suplementos-ui.js`: una sola fila por aminoácido; la clave canónica y los alias originales se muestran en el tooltip (`data-tip`, generado a partir de `title`). El formulario propio no borra `componentesAlias` al guardar.
- `sw.js`: `dantal-v8.2` → `dantal-v8.3`.

## 2. Alcance real de los datos

| Concepto | Resultado |
|---|---:|
| Alias `amino_*` normalizados | 17 |
| Claves canónicas resultantes | 14 |
| Claves implicadas en el inventario | 31 |
| Co-ocurrencias seguras eliminadas | 420 |
| Fichas HSN afectadas | 30 |
| Valores, unidades, bases o estados alterados | 0 |
| Trazas `no_verificable` conservadas | 10 / 10 |
| Fichas HSN reimportadas en una base antigua (prueba sintética) | 1, y 0 en la segunda pasada |

## 3. Claves conservadas

- El resto de claves `amino_*` que **no** están en el mapa seguro (por ejemplo `amino_aminoácido_por`, `amino_ácido_l_aspártico`, `amino_l_cisteína`, `amino_ácido_l_glutámico`, `amino_l_triptófano`): equivalencia no demostrada.
- Cualquier pareja cuyo valor, unidad, base o estado difiera: se mantienen las dos claves originales, sin metadata de fusión.
- Artefactos numéricos, cabeceras de tabla y claves heredadas: fuera de esta fase.
- Las 10 trazas individuales con valor 0: intactas en `componentes` y en `trazabilidadComponentes`.
- Macros, micronutrientes, identificadores comerciales, productos, variantes y EAN: sin cambios.

## 4. Pruebas ejecutadas

Perfil de Chrome aislado contra `http://127.0.0.1:8899/`, sin datos reales del Diario.

| Prueba | Resultado |
|---|---|
| 17 parejas sintéticas: clave canónica única, alias ausente, valor/unidad/base/estado intactos, alias en metadata | OK |
| Diferencia de valor, unidad, base o estado → se conservan las dos claves | OK (4/4 casos) |
| Catálogo HSN: 420 co-ocurrencias detectadas y 420 fusionadas; 0 alias supervivientes; 0 valores alterados | OK |
| 10 trazas `no_verificable` con valor 0 | OK (10/10) |
| Snapshot antiguo: recálculo desde `componentesDeclarados`, declaración sin reescribir, fecha/cantidad conservadas | OK |
| Snapshot nuevo: declaración canónica + `componentesAlias`, escalado correcto | OK |
| Cálculo nutricional: macros iguales al motor `alimentos.js`; componentes fuera de macros | OK |
| Informe nutricional: 50 kcal de suplemento, sin componentes en el texto de sumas | OK |
| Persistencia IDB: guardar/leer/listar con `componentesAlias` (registro sintético borrado al final) | OK |
| Reimportación HSN: 3.512 nuevos y después 3.512 sin cambios; 0 actualizados en la segunda pasada | OK |
| Migración de ficha con formato anterior: 1 actualización, 0 en la segunda; historial conservado | OK |
| UI real: 1 fila para Alanina, 1 para Tirosina, 0 filas `amino_*`, tooltip con el alias original | OK |
| Offline: caché `dantal-v8.3` con los tres JS modificados | OK |
| Errores JS / red | Ninguno relevante; solo el aviso preexistente de `<meta apple-mobile-web-app-capable>` |

Detalles legibles por máquina: `resultado_fase27.json` y `resultado_fase27_ui.json` en el directorio temporal de pruebas.

## 5. Integridad

| Archivo | SHA256 | Estado |
|---|---|---|
| `js/hsn-catalogo.js` | `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766` | Intacto |
| `js/alimentos.js` | `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810` | Intacto |
| `DOCUMENTACION/FASE_2_6_INVENTARIO_COMPONENTES.csv` | `F75C2F0EDF2AB559422F8B0C29C10E2BE2090C329D3840AC21208A5CC542ACA0` | Intacto |

Sin commits, push, Supabase, SQL, Edge Functions, RLS, `.env`, migraciones ni sincronización en nube.

## 6. Incidencias pendientes

Ninguna bloqueante. Queda como trabajo heredado para la siguiente fase, no de esta: el formulario propio de ficha solo edita cafeína, creatina y «otro componente»; al editar una ficha HSN desde ese formulario no se reflejan los aminoácidos (comportamiento previo). La procedencia `componentesAlias` ya se conserva al guardar.

## 7. Siguiente paso

Avanzar con la **integración funcional del catálogo de suplementos**: productos base, variantes, composiciones y EAN, reutilizando `ALIAS_AMINOACIDOS` y `componentesAlias` como capa de lectura y sin reescribir el catálogo protegido ni los snapshots históricos.
