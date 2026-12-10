# Fase 5 — Informes nutricionales y de suplementación

Cierre funcional (26/11/2026). Sin commits, sin push y sin cambios en Supabase/SQL/Edge Functions/RLS/permisos/.env/migraciones ni en la sincronización en nube. No se modificaron `js/alimentos.js`, los datos HSN ni `js/hsn-catalogo.js`.

## Alcance

La petición original quedó truncada después de «Mostrar: - Objetivo.». Se interpretó ese último punto como la tarjeta «🎯 Objetivo» que el informe muestra con las metas calculadas (`metasNutricion()`) y el nombre del objetivo de `estado.nutricion`. El informe sigue siendo de solo lectura: no crea fichas, no escribe en el Diario, no modifica catálogos y no usa la red.

## Cambios funcionales

### `js/informe-nutricion.js` (motor ampliado, sin motor paralelo)
- `rangoInforme()` resuelve diario, semanal (lunes–domingo), mensual y personalizado (desde/hasta), con rango anterior equivalente para la comparativa. `informeNutricional()` recibe las funciones del Diario (`macroDe`, `microDe`) y el agua (`agua`, `vasoMl`) para no duplicar cálculos.
- Bloques separados: `alimentos` (conserva el significado histórico de `medias`, `previas`, `deltas`, `micros` y observaciones), `suplementos` (tomas, días, frecuencias, macros, agua y micronutrientes) y `combinado`. El total combinado solo se calcula con datos declarados y comparables (kcal/prot/carbs/grasa/fibra); cafeína, creatina, aminoácidos y demás componentes quedan fuera de esa suma. Cada día indica si es comparable, si tiene ambos bloques y si es futuro.
- `aporteNutricional()` / `clasificarAporte()` distinguen **0 declarado**, **parcial** y **sin dato**. Una toma sin composición se cuenta como toma registrada, nunca como cero. Las medias se calculan solo sobre días válidos; el texto avisa cuando hay registros con contenido desconocido.
- `normalizarComponentes()` y `etiquetaComponente()` se reutilizan (no se reescriben). Los aminoácidos se consolidan con `ALIAS_AMINOACIDOS` en una única fila canónica; `componentesAlias` se conserva como procedencia. Un alias con valor distinto se marca como conflicto y no se suma dos veces.
- `productosResumen()` agrupa por producto real: nombre, marca, base/variante (`productoBaseId`), EAN, SKU, cantidad media y total, unidad, frecuencia, reparto por comidas, evolución por toma y estado (completo/parcial/incompleto). Base y variante nunca se unen por nombre ni por EAN compartido.
- `evolucionResumen()` y `comparacionResumen()` añaden evolución diaria, distribución por comidas, deltas del periodo anterior, tomas previas y comparación de componentes. La comparativa se marca como suficiente solo con días válidos en ambos periodos; si no, se muestra como orientativa con sus motivos.
- `textoInformeNutricional()` genera el mismo contenido en plano para copiar o descargar, incluido el Objetivo, los productos, los componentes y el aviso de no mezcla de bloques.

### `js/app.js` (vista y eventos)
- `PERIODOS_INFORME_NUTRI`, `informeNutriRango()`, `fechaInformeNutri()`, `informeNutriActual()` y el estado `ui.informeNutriPeriodo`, `informeNutriOffset`, `informeNutriDesde`, `informeNutriHasta`. Los botones ‹/› desplazan un día, una semana o un mes según el periodo; en personalizado se usan las fechas escritas.
- `nutricionInforme()` muestra: selector de periodo y rango; avisos de registros sin dato; tiles de días con datos, días con registros, calorías, proteína, fibra y vasos; tarjeta «🎯 Objetivo» con kcal, macros, fibra y agua de `metasNutricion()`; evolución (barras semanales o sparkline) con detalle de macros, tomas y componentes; reparto de macros; comparativa; micronutrientes de alimentos y de suplementos por separado; tabla de suplementos; tablas de componentes consumidos y de declaraciones originales; total combinado; observaciones; botones de copiar y descargar.
- `tablaProductosInforme()` y `tablaComponentesInforme()` reutilizan `etiquetaComponente()` del módulo de suplementos. Los alias aparecen como procedencia; las unidades y bases declaradas se muestran tal cual.
- Eventos `informeNutriMover`, `informeNutriPeriodo`, `informeNutriDesde`, `informeNutriHasta`, `copiarInformeNutri` y `descargarInformeNutri`. La descarga usa `dantal-informe-nutricion-<fecha>.txt`.

### Reutilización de módulos existentes
- `js/suplementos.js`: se exporta `normalizarComponentes()` para que el informe use la misma normalización que el registro de tomas (`ALIAS_AMINOACIDOS`, `MODELO_NORMALIZACION_COMPONENTES`).
- `js/suplementos-ui.js`: se exporta `etiquetaComponente()` para que las tablas del informe usen las mismas etiquetas que la ficha.
- `js/escaner-identidad.js`, `js/suplementos-idb.js` y `js/alimentos.js` se consumen sin modificar sus datos ni sus cálculos.

### `sw.js`
- Versión de caché `dantal-v8.6`. Incluye `js/informe-nutricion.js`, `js/app.js`, `js/suplementos.js`, `js/suplementos-ui.js` y el resto de archivos de la app para que el informe funcione sin conexión.

## Archivos modificados
- `js/informe-nutricion.js`
- `js/app.js`
- `js/suplementos.js`
- `js/suplementos-ui.js`
- `sw.js`
- `DOCUMENTACION/FASE_5_CIERRE.md` (este archivo)

## Pruebas funcionales (perfil aislado, CDP, 127.0.0.1:8899)
`probar_fase5.py`: **27/27 comprobaciones OK** (`resultado_fase5.json`). Perfil `perfil-fase5-final4`, UID local `00000000-0000-4000-8000-000000000051`, datos sintéticos inyectados en localStorage, sin nube real.

1. Periodos: semanal de 7 días, diario de 1, mensual cubre el mes, personalizado de 3 días, con rango anterior calculado.
2. Bloques: alimentos y suplementos separados; total combinado calculable solo con datos comparables (26/11: 330 kcal de alimentos + 120 kcal de suplementos = 450 kcal; 86 g de proteína).
3. Medias: 288,8 kcal y 54,3 g de proteína/día en alimentos; 120 kcal y 24 g/día en suplementos; medias sobre días con dato, no sobre todos los días del calendario.
4. Dato desconocido: 0 declarado cuenta como día con dato; la toma «Desconocido F5» queda como incompleta con 1 sinDato y no se suma como cero. Días vacíos y días con registros desconocidos se distinguen (2/3 días con datos en el rango personalizado).
5. Componentes: `leucina` 8 g en una sola fila, con alias `amino_l_leucina` como procedencia y 0 conflictos; `creatina` 3 g desde el snapshot de la toma; 1 producto con componentes y 1 sin componentes cuantificados.
6. Productos: nombre, marca, variante, cantidad/unidad, frecuencia, comidas y estado conservados; la ficha incompleta se marca como tal.
7. Comparativa: la semana anterior tiene 2 días válidos y 313,5 kcal de media, suficiente para comparar; el rango personalizado se muestra como orientativo por falta de días válidos previos.
8. Interfaz: cambio a diario y mensual, inputs Desde/Hasta, tarjeta «🎯 Objetivo», productos con marca/variante, tablas de componentes y alias, producto incompleto y comparativa.
9. Copiar genera el texto del periodo personalizado; descargar genera `dantal-informe-nutricion-2026-11-26.txt` con el mismo encabezado.
10. Sin excepciones JavaScript propias. Solo se registran avisos del entorno de prueba (`meta` obsoleto y una navegación abortada al recargar). Sin peticiones de red a Supabase.

### Verificación offline
`verificar_offline_fase5.py`: **3/3 comprobaciones OK** (`resultado_fase5_offline.json`).
- Service worker `dantal-v8.6` activo y controlador de la página; única caché `dantal-v8.6` con 54 archivos.
- La caché contiene `js/informe-nutricion.js` y `js/app.js`.
- Con la red desactivada, la vista `#nutricion/informe` carga con Objetivo, los cuatro periodos, el bloque de suplementos y los componentes, sin mensaje de error. Captura: `capturas_v5/fase5-informe-offline.png`.

### Hashes protegidos verificados
- `js/hsn-catalogo.js`: `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766`
- `js/alimentos.js`: `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810`

## Decisiones
- No se creó un módulo ni un catálogo paralelo: se ampliaron `informeNutricional()` y `nutricionInforme()` y se reutilizaron las funciones reales del Diario y de suplementos.
- Los suplementos se presentan aparte; los bloques solo se suman cuando las unidades son comparables y están declaradas. No se mezclan con objetivos ni con micronutrientes de alimentos.
- Base y variante se relacionan por `productoBaseId`. GTIN/EAN se normalizan solo para búsqueda/comparación; el SKU se muestra como identificador interno, sin dígito de control.
- Alias incompatibles: una sola fila canónica; el otro valor queda como procedencia/aviso, nunca como suma duplicada.
- Ausencia de datos nunca se interpreta como ausencia de consumo ni como cero.

## Incidencias pendientes
- Ninguna incidencia funcional pendiente del informe.
- Se mantiene la limitación ya documentada en FASE 3/4: parte de los EAN declarados por HSN no cumplen el dígito de control GS1; se informa, no se corrigen ni se inventan códigos.

## Estado final
FASE 5 cerrada. Sin commits ni push (Git no está instalado en este entorno). Los archivos protegidos conservan los hashes anteriores y la app sigue funcionando íntegramente en local y sin conexión.
