# Fase 4 — Escáner de códigos de barras integrado

Cierre funcional (26/11/2026). Sin commits, sin push y sin cambios en Supabase/SQL/Edge Functions/RLS/.env ni en la sincronización en nube.

## Cambios funcionales
- `js/escaner-identidad.js` (nuevo): identifica un GTIN/EAN leído devolviendo candidatos de suplemento (ficha directa o declaración en la base) y de alimento (catálogo local; Open Food Facts solo si no hay coincidencia local). No calcula nutrientes, no crea fichas y no escribe en el Diario. Normaliza con `normalizarGTIN()`; el dígito de control se informa con `validarGTIN()` pero no descarta fichas ya declaradas. SKU queda fuera. Las declaraciones duplicadas HSN (variante + resumen de base) se unifican en una sola ficha.
- `js/app.js`: el escáner, el historial y el formulario de código usan `identificarCodigo()` antes de registrar.Se muestran tarjetas diferenciadas para suplemento (💊), alimento (🥗), código ambiguo y producto no registrado; la ambigüedad exige elegir una ficha. El alta manual desde el escáner precarga solo el código conocido. Confirmación antes de añadir. Los suplementos se registran con `calcularToma()` + `entradaSuplemento()` + `anadirSuplementoAlDiario()`; `aniadirEscaneado()` tiene guardia para no convertirlos en alimentos y guarda `tipoEntrada: 'alimento'` con el código normalizado. Se conserva `escanearCodigo()` y el historial.
- `js/suplementos-ui.js`: `abrirFormSuplemento(id, modo, borrador)` admite el borrador del código escaneado.
- `sw.js`: caché `dantal-v8.5`; incluye `js/escaner-identidad.js`.
- No se modificaron `js/alimentos.js`, `js/hsn-catalogo.js` ni los datos HSN. Tampoco se tocó `js/suplementos.js`.

## Archivos modificados
- `js/escaner-identidad.js` (nuevo)
- `js/app.js`
- `js/suplementos-ui.js`
- `sw.js`
- `DOCUMENTACION/FASE_4_CIERRE.md` (este archivo)

## Pruebas funcionales (perfil aislado, CDP, 127.0.0.1:8899)
1. EAN de variante HSN `0000000187237`: identificado como suplemento, ficha de variante con base, marca y composición.
2. EAN de suplemento propio `036000291452`: identificado como variante propia con su base y composición.
3. EAN de alimento existente `8422241814109`: flujo anterior de alimento conservado; entrada `scan-8422241814109` con `tipoEntrada: 'alimento'`.
4. Código desconocido `9999999999998`: aviso «Producto no registrado»; alta de suplemento con solo el EAN y alta de alimento con el código precargado; 3521 fichas antes y después (ninguna ficha incompleta guardada).
5. Código inválido `4006381333938`: aviso de dígito de control; ninguna ficha creada.
6. Código ambiguo `12345670` en dos fichas propias: se muestran las dos coincidencias; sin selección arbitraria ni fusión; al elegir se abre una sola ficha.
7. Confirmación de variante propia: vista previa con 30 g, 120 kcal, 24 g de proteína y creatina 0,9 g antes de registrar.
8. Registro en Diario: entrada de suplemento con `suplementoId`, `ean`, `gtin`, `sku`, `nombreComercial`, `nombreBase`, `productoBaseId`, `varianteId` y procedencia.
9. Snapshot: macros 400/80 por 100 g y componente `creatina` escalado desde la declaración; la ficha puede cambiar después sin alterar la toma.
10. Edición posterior: 30 g → 60 mg recalculó 0,06 g y creatina 0,0018 g usando solo el snapshot.
11. Persistencia tras recargar: entrada y EAN conservados en IndexedDB/localStorage del perfil de prueba.
12. Offline: SW `dantal-v8.5` activo y controlador, caché con `app.js`, `suplementos.js`, `suplementos-ui.js` y `escaner-identidad.js`; la app carga y vuelve a identificar el suplemento sin red.
13. Sin duplicados: 0 entradas de alimento con EAN de suplemento y 0 entradas `scan-<ean de suplemento>`. Reimportación forzada HSN: 0 nuevos, 0 actualizados, 3512 sin cambios. Sin excepciones JavaScript propias; solo avisos del entorno de prueba (`meta` obsoleto y recursos externos rechazados al arrancar).

Detalle: `resultado_fase4.json` y `probar_fase4.py` en el directorio temporal de la sesión.

Hashes protegidos verificados:
- `js/hsn-catalogo.js`: `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766`
- `js/alimentos.js`: `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810`

## Incidencias pendientes
- Ninguna incidencia funcional pendiente del flujo del escáner.
- Se mantiene la limitación ya conocida de Fase 3/4: parte de los EAN declarados por HSN no cumplen el dígito de control GS1; se informa, no se corrigen ni se inventan códigos.

## Siguiente paso
Informes nutricionales y de suplementación integrados con los datos reales del Diario: consumos por comida, macros y micronutrientes declarados, componentes de suplementos y su procedencia, sin cálculos duplicados ni valores inventados.
