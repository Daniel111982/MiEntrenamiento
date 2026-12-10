# Fase 3 — Catálogo integrado de productos, variantes, composiciones y EAN

Cierre funcional (26/11/2026). Sin commits ni sincronización con la nube.

## Cambios
- `js/suplementos.js`: `validarGTIN()` (EAN-8, UPC-A, EAN-13, GTIN-14 con dígito de control), `normalizarGTIN()`, `identificadoresProducto()` (GTIN/EAN/SKU con procedencia; SKU sin dígito de control), `productosBase()`, `variantesDeProducto()`, `esVarianteProducto()`, `esProductoBase()`. Búsqueda por código con espacios/guiones. Snapshot del Diario con `gtin`, `nombreComercial`, `nombreBase`, `productoBaseId` y `varianteId`. `huella()` estable en `js/suplementos-idb.js` para no reescribir HSN por orden de claves.
- `js/suplementos-idb.js`: `listarProductosBaseIDB()` y `listarVariantesDeBaseIDB()` sobre el mismo store.
- `js/suplementos-ui.js`: lista de bases, variantes propias y HSN bajo su base; tabla de identificadores con validación; sección «Producto base y variantes»; formulario con nombre comercial, categoría, descripción, GTIN, SKU, peso/unidades, unidad de venta, todos los componentes declarados y creación de variantes; validación de EAN/GTIN al guardar; vista previa y toma con identificadores.
- `sw.js`: caché `dantal-v8.4`.

## Verificación (CDP, servidor local 127.0.0.1:8899)
- EAN-8 `12345670`, UPC-A `036000291452`, EAN-13 `4006381333931`, GTIN-14 `98765432101286`: válidos. Checksum inválido rechazado con aviso; la ficha no se guarda.
- Búsqueda `4006-381 333-931`: encuentra la base. Base + variante propia relacionadas por `productoBaseId`; fichas cruzadas; toma guardada con todos los identificadores y componentes escalados desde la declaración.
- HSN: 966 bases y 2546 variantes, 2546 relaciones intactas; reimportación forzada con 0 actualizados y 3512 sin cambios.
- Offline: SW `dantal-v8.4` activo, caché con los JS de suplementos y navegación sin red correcta. Sin errores JS propios.
- Hashes protegidos intactos: `js/hsn-catalogo.js` `ABEE883A…97766`, `js/alimentos.js` `72740B0F…62810`.

Detalle de pruebas: `resultado_fase3.json` en el directorio temporal de la sesión.
