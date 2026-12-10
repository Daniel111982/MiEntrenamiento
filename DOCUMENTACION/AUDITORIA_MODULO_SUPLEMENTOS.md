# Auditoría técnica y funcional — Módulo general de suplementos

**Proyecto:** MiEntrenamiento / DANTAL  
**Fecha:** 2026-11-26  
**Fase:** exclusivamente auditoría y validación. **No se ha implementado ningún cambio.**  
**Entregable único:** este documento.

---

## Resumen ejecutivo

El módulo general de suplementos está **operativo y estable en su núcleo**: catálogo local con 971 fichas visibles (966 de HSN v5 + 5 ejemplos), cálculo de tomas delegado al motor único `js/alimentos.js`, registro en el Diario mediante snapshots autocontenidos, informe semanal con bloque separado para suplementos, persistencia en IndexedDB y funcionamiento offline verificado.

No se ha detectado un segundo motor nutricional, ni una base de datos paralela para HSN: el catálogo validado se importa al mismo store `suplementos`, conservando identidad base/variante y separándolo por origen e identificadores.

Existen **cinco carencias funcionales menores** y **dos deudas de calidad de datos** que conviene corregir en una etapa posterior, previa autorización: pérdida de `categoria` en la normalización, edición incompleta de la cantidad de una toma, avisos whey duplicados, ausencia de detección general de duplicados, ausencia de flujo escáner→suplemento, contador `sinDato` ciego en días con solo tomas desconocidas, y claves ruidosas en `componentes` del catálogo HSN (heredadas, no modificables en esta fase).

**No se han tocado** Supabase, SQL, Edge Functions, RLS, `.env`, migraciones, datos HSN v5, Diario real ni archivos de código de producción. No hay commits ni push.

---

## 1. Arquitectura actual

El módulo se organiza en cuatro capas con una dependencia clara hacia el motor nutricional común:

```
UI (suplementos-ui.js)
   │  eventos data-sup-a, fichas, formularios, filtros
   ▼
Modelo (suplementos.js)
   │  normalización, búsqueda, conversión, cálculo, snapshot, semilla
   ├──▶ js/alimentos.js  (motor ÚNICO: macrosDe / microsEntrada / consumoNutrientes)
   └──▶ js/escaner.js    (solo CLAVES_MICROS compartidas)
   ▼
Persistencia (suplementos-idb.js → catalogo-idb.js)
   │  IndexedDB "mientrenamiento" v2, store "suplementos"
   ▼
Diario / Informe (app.js → informe-nutricion.js)
      anadirSuplementoAlDiario() → anadirEntrada() → localStorage por usuario
      informeNutricional() recibe macroDe/microDe del motor común
```

Puntos arquitectónicos verificados:

- **Un solo motor de cálculo.** `calcularToma()` (`suplementos.js:380-398`) llama a `macrosDe()` y `microsEntrada()` de `alimentos.js`; `resumenTomas()` usa `consumoNutrientes()`. `informe-nutricion.js` no calcula: recibe las funciones por parámetro (`app.js:2793-2794`). No existe lógica de escalado de macros/micros propia de suplementos.
- **Un solo store de catálogo.** `importarCatalogoHSN()` escribe en el mismo store `suplementos`; las fichas HSN se distinguen por `id` (`hsn-*`), `origen: 'hsn-oficial'` y `esProductoBase` / `esVarianteHSN`. No hay base paralela.
- **Snapshot autocontenido en el Diario.** `entradaSuplemento()` copia `macros100`, `micros100`, `componentes`, dosis y ración, además de procedencia (`suplementos.js:401-437`). Si la ficha cambia después, la toma histórica no varía.
- **Datos desconocidos nunca se inventan.** Sin densidad, sin gramos por cápsula o sin tamaño de ración, `convertirCantidad()` devuelve `gramos: null, estado: 'desconocido'`; sin composición, no se generan ceros (`suplementos.js:332-398`).
- **Sincronización nube:** el catálogo de suplementos es local por diseño (`suplementos-idb.js:4-6`); el Diario usa la sincronización general de `app.js`/`nube.js`. No se han modificado estos flujos.

---

## 2. Archivos y responsabilidades

| Archivo | Responsabilidad | Estado |
|---|---|---|
| `js/suplementos.js` | Modelo, `normalizarSuplemento()`, búsqueda/filtros, `convertirCantidad()`, `calcularToma()`, `entradaSuplemento()`, aviso whey, semilla (5 fichas), `VERSION_MODELO=2` | Sin cambios |
| `js/suplementos-idb.js` | Store `suplementos`, semilla controlada, importación HSN idempotente, huella de cambio, favoritos, borrado protegido, informe de importación | Sin cambios |
| `js/suplementos-ui.js` | Vista `#nutricion/suplementos`, tarjetas, ficha, alta/edición/copia de fichas, formulario de toma, acciones `data-sup-a` | Sin cambios |
| `js/hsn-catalogo.js` | Catálogo estático HSN v5 (966 bases + 2.546 variantes). SHA256 verificado, **no modificado** | Sin cambios |
| `js/alimentos.js` | Motor único de macros/micros (`macrosDe`, `microsEntrada`, `entradaNutrientes`, `consumoNutrientes`), semilla de alimentos `whey` | Sin cambios |
| `js/app.js` | Ruta `nutricion/suplementos`, inyección de API a la UI, `anadirSuplementoAlDiario()` → `anadirEntrada()`, edición/borrado de entradas, totales diarios, aviso whey, tarjetas del informe, registro del service worker | Sin cambios |
| `js/informe-nutricion.js` | Informe semanal: bloque de alimentos, bloque de suplementos y combinado; excluye `composicionDesconocida` | Sin cambios |
| `js/escaner.js` | Escáner OFF y `CLAVES_MICROS`; **sin flujo real escáner→suplemento** | Sin cambios |
| `js/catalogo-idb.js` | Base `mientrenamiento` v2; migración v1→v2 crea el store `suplementos` | Sin cambios |
| `js/nube.js` | Sincronización general (no sincroniza el catálogo de suplementos) | Sin cambios |
| `sw.js` | Caché `dantal-v8.0`; incluye los cuatro módulos de suplementos/HSN | Sin cambios |
| `css/estilos.css` | Estilos de tarjetas, fichas, tomas, informe y móvil (bloque ~1227-1289) | Sin cambios |
| `index.html` | Modal compartido y único entry point `js/app.js` | Sin cambios |

Documentación relacionada: `DOCUMENTACION/VALIDACION_VISUAL_HSN_V5.md` (validación previa, no repetida) y los informes de la fase 1 (modelo de datos, correcciones y cierre de incidencias).

---

## 3. Funcionalidades terminadas

1. **Catálogo general local.** Alta, edición, copia como ficha propia, borrado, favoritos y restablecimiento de ejemplos; filtros por tipo, estado, HSN, marca, línea, categoría, formato y sabor; búsqueda por texto, EAN, GTIN y SKU.
2. **Fichas completas.** Ingredientes, alérgenos, macros/micros por 100 g, componentes, dosis y ración declaradas, conversiones, trazabilidad y procedencia, con estado de dato (`confirmado` / `desconocido`).
3. **Cálculo de tomas.** Conversión declarada de unidades (g, mg, µg, kg, ml con densidad, cápsula/comprimido con peso por unidad, cucharada, ración), escalado con el motor común y vista previa antes de guardar.
4. **Registro en el Diario.** La toma se guarda como entrada `tipoEntrada: 'suplemento'` con snapshot propio; se puede mover entre comidas, editar la cantidad y borrar. Las tomas sin composición se registran con avisos y sin cifras.
5. **Integración con Nutrición.** Los suplementos entran en `macrosDia()`/`microsDia()` por el mismo `macrosEntrada()`/`microsEntrada()` que los alimentos; aviso específico de doble contabilización whey.
6. **Informe semanal separado.** Bloque de alimentos, bloque de suplementos y bloque combinado con nota explícita de que cafeína, creatina y otros componentes nunca se suman dentro de macros.
7. **Importación HSN v5.** Control de versión, idempotencia, preservación de favoritos/fechas, marcas de descatalogado sin borrado, protección de IDs `hsn-*` y de los registros de control.
8. **Persistencia offline.** IndexedDB para catálogo, `localStorage` por usuario para el Diario y service worker con los módulos cacheados.

---

## 4. Funcionalidades incompletas

| # | Carencia | Alcance real |
|---|---|---|
| 1 | `categoria` no sobrevive a la normalización | El filtro de categoría y la fila «Categoría» de la ficha quedan vacíos; la búsqueda por texto de categoría no encuentra fichas HSN aunque el catálogo sí trae el dato |
| 2 | Edición de cantidad incompleta | El snapshot no guarda `gramosPorUnidad`, `gramosPorCucharada` ni `densidadGml`; la edición en `app.js` solo pasa `tamanoRacion` y no recalcula `componentes` ni `dosisDeclarada` |
| 3 | Aviso whey duplicado en la vista previa | Aparecen dos textos distintos con el mismo significado al abrir una toma de la semilla whey |
| 4 | Detección de duplicados solo para whey | No hay aviso general por nombre/marca, EAN o SKU; tampoco hay fusión automática (correcto), pero sí falta el aviso |
| 5 | Escáner sin conexión con suplementos | `aniadirEscaneado()` siempre crea una entrada de alimento (`scan-<codigo>`), aunque el EAN exista en el catálogo de suplementos |
| 6 | `sinDato` del informe en días solo-desconocidos | Por código, un día cuyas únicas tomas son de composición desconocida queda fuera del resumen y no se contabiliza como «sin dato» (no ejecutado en pruebas) |
| 7 | Catálogo y favoritos sin sincronización entre dispositivos | Decisión de diseño local-only, no un fallo; documentar como limitación de producto |
| 8 | Calidad de `componentes` HSN | Claves de parseo ruidosas y valores aparentemente desalineados en algunas fichas; heredado del catálogo validado, fuera del alcance de esta fase |

---

## 5. Pruebas realizadas

**Entorno.** Servidor estático real en `http://127.0.0.1:8899/` (HTTP 200). Navegador Chrome local headless controlado por CDP, perfil aislado `C:\Users\talaso\AppData\Local\Temp\opencode\capturas_v5\perfil-auditoria-suplementos`. Sesión ficticia `00000000-0000-4000-8000-000000000006` y `fetch` a Supabase simulado. Todas las altas, tomas y borrados ocurrieron solo en ese perfil. No se pulsó `↻ Actualizar catálogo HSN`; la importación se comprobó con el control de versión existente y con `forzar:true` en la validación previa ya entregada.

1. **Carga y importación:** conseguida la vista `#nutricion/suplementos` y recuento de tarjetas y filas IndexedDB.
2. **Cálculos directos:** whey semilla 30 g y 2 raciones; whey HSN, caseína, creatina y magnesio HSN; conversiones mg, ración, ml sin densidad y cápsula sin peso; aviso whey y `resumenTomas()`.
3. **Favorito:** marcado en una ficha HSN, verificado en IndexedDB, recargado y reconfirmado; recuento de escrituras en la segunda carga.
4. **Ficha propia:** alta sin macros, edición y borrado por UI, con verificación en IndexedDB después de cada paso.
5. **Toma real por UI:** apertura del formulario de whey, vista previa, envío, presencia del ítem en el Diario, aviso en Nutrición, edición a 15 g y borrado.
6. **Toma sin composición:** creatina semilla en cápsulas, vista previa con avisos y registro sin cifras.
7. **Informe semanal:** cálculo con solo alimentos, con alimento + suplemento y con una toma desconocida añadida.
8. **Persistencia:** recarga completa y comprobación de catálogo, favorito y estado del Diario.
9. **Offline:** inspección del service worker y de la caché, `fetch` de siete recursos con la red desconectada y recarga completa de la ruta de suplementos sin conexión.

Dos artefactos del primer arnés se detectaron y corregieron antes de consolidar resultados: el aplanamiento del estado del Diario solo contemplaba un nivel (hora: `fecha → comida → entradas`) y la primera recarga offline usaba `ignoreCache` bajo emulación de red. Los valores definitivos proceden de las ejecuciones corregidas.

**Evidencias** (fuera del proyecto): `resultado_auditoria_suplementos.json`, `resultado_seguimiento.json` y `resultado_offline_final.json` en `C:\Users\talaso\AppData\Local\Temp\opencode\`.

---

## 6. Resultados obtenidos

| Comprobación | Resultado |
|---|---|
| Tarjetas visibles | 971 (966 HSN + 5 ejemplos) |
| IndexedDB `mientrenamiento` v2 / store `suplementos` | 3.519 filas = 3.512 HSN (966 bases + 2.546 variantes) + 5 ejemplos + 2 controles |
| Control de importación | `version: 5`, `estado: completo`, `ok: true`, `nuevos: 3512`, `descatalogados: 0` |
| Segunda carga sin cambios | 0 escrituras IndexedDB |
| Favorito HSN | Persistió tras recargar |
| Whey semilla 30 g | 119,1 kcal · 21,9 g prot · 4,8 g carbs · 1,29 g grasa |
| Whey semilla 2 raciones (60 g) | 238,2 kcal · 43,8 g prot · 9,6 g carbs · 2,58 g grasa |
| Whey HSN 1 ración (35 g) | 157,15 kcal · 22,75 g prot · 3,22 g carbs · 5,6 g grasa |
| Caseína micelar HSN 1 ración (30 g) | 114,3 kcal · 27 g prot · 0,45 g carbs · 0,45 g grasa |
| Creatina / magnesio HSN sin ración | `gramos: null`, `estado: desconocido`, sin macros ni ceros inventados |
| Conversiones | 3.000 mg → 3 g confirmado; 2 raciones de 30 g → 60 g; ml sin densidad y cápsula sin peso → desconocido |
| Aviso whey | 1 alimento + 1 suplemento el mismo día → aviso en vista previa, Nutrición e informe; sin fusión ni borrado de registros |
| Diario con whey | Alimento 120 kcal + suplemento 119,1 kcal = 239,1 kcal; edición y borrado correctos |
| Informe con datos | Alimentos 1 día/120 kcal; suplementos 1 día/119,1 kcal; combinado 1 día con ambos/239,1 kcal |
| Informe con toma desconocida | `sinDato: 1`; las medias siguen calculándose solo con datos declarados |
| Ficha propia | Creada sin macros, editada, borrada; `trasBorrar = null` |
| Offline | Service worker controlando, caché `dantal-v8.0` con 53 entradas; 7 recursos servidos con HTTP 200 sin red; recarga offline de la ruta → 971 tarjetas / 966 HSN y entradas del Diario intactas |
| Errores de ejecución | 0 excepciones JS; 0 fallos de red reales. Solo 5 avisos de `<meta>` obsoleto, ajenos al módulo |

---

## 7. Errores y problemas detectados

Ordenados por prioridad. **Ninguno ha sido corregido en esta fase.**

**P1 — Edición de cantidad no reconstruye la toma** (`app.js:8807-8824`, `suplementos.js:401-437`).  
`convertirCantidad()` recibe solo `{ tamanoRacion: entrada.tamanoRacion }`. El snapshot no contiene `gramosPorUnidad`, `gramosPorCucharada` ni `densidadGml`, por lo que editar una toma expresada en cápsulas, comprimidos, cucharadas o ml puede pasar a `estado: desconocido` y `gramos: null`. Tampoco se reescalan `componentes` ni se actualiza `dosisDeclarada`. La edición en gramos sí se verificó correctamente; el fallo se deduce del código para el resto de unidades.  
*Propuesta:* incluir esos tres campos en el snapshot y añadir un `recalcularToma(entrada, datosFicha)` en `suplementos.js` que reconstruya gramos, macros/micros y componentes con el motor común, conservando `fecha`, `comida`, `hora` y procedencia.

**P2 — `categoria` perdida en `normalizarSuplemento()`** (`suplementos.js:204-273`; usada en 294, 322; `suplementos-ui.js:86, 260, 568`).  
El catálogo HSN aporta `categoria`, pero el normalizador no la devuelve, por lo que el filtro no tiene valores útiles y la ficha muestra el campo vacío.  
*Propuesta:* enriquecer `categoria` en lectura/UI desde `HSN_CATALOGO` sin reescribir IndexedDB. Añadirla al objeto normalizado implicaría cambiar la huella (`suplementos-idb.js:45-55`) y provocaría una reimportación masiva de 3.512 fichas; por eso no debe hacerse sin planificación y copia de seguridad.

**P3 — Aviso whey duplicado.** La semilla ya trae un aviso y `normalizarSuplemento()` añade otro con distinta redacción (`suplementos.js:198-203`, semilla en 496-523). La vista previa mostró ambos concatenados.  
*Propuesta:* no añadir el aviso generado si las advertencias existentes ya contienen `/whey/i`, o unificar el texto.

**P4 — Sin detección general de duplicados** (`suplementos.js:440-452`). Solo existe `detectarDuplicidadWhey()`. No hay aviso por EAN/SKU o nombre+marca repetidos en el mismo día.  
*Propuesta:* aviso opcional en el formulario de toma e informe, nunca fusión automática; respetar base/variante/pack de HSN como entidades distintas.

**P5 — Escáner desconectado del catálogo** (`app.js:7713-7725`). El EAN se guarda como alimento aunque exista una ficha de suplemento con ese código.  
*Propuesta:* al escanear, buscar coincidencia por EAN/GTIN con `buscarSuplementos()` y ofrecer elegir entre alimento y suplemento antes de registrar; reutilizar `calcularToma()`.

**P6 — `sinDato` en días solo-desconocidos** (`informe-nutricion.js:35-97`, deducido del código). `registrado` exige al menos una entrada válida y `resumenBloque()` solo opera sobre esos días, de modo que un día con únicamente tomas desconocidas no suma ni registros ni `sinDato`.  
*Propuesta:* añadir un indicador `conRegistros` independiente para contar registros y `sinDato`, manteniendo `registrado` para medias y bloque combinado.

**P7 — `componentes` HSN con artefactos de parseo.** Se observaron claves como `cantidad_de_nutrientes`, `por_servicio`, `1619kj_381kcal`, `5_7_g` y pares valor/base aparentemente desalineados. No afectan a macros, micros ni al total combinado (excluidos por diseño en `informe-nutricion.js:124`), pero pueden confundir en la ficha. Pertenecen al catálogo validado: **no modificar en esta fase**.  
*Propuesta:* revisar el extractor en un trabajo separado y con nueva validación visual.

**P8 — Aviso de sincronización.** El catálogo es local (`suplementos-idb.js:4-6`); los favoritos no viajan entre dispositivos. Es una limitación de producto, no un error de ejecución.

No se han observado excepciones JavaScript, pérdida de datos del Diario ni escrituras innecesarias en la segunda carga.

---

## 8. Compatibilidad con HSN v5

El catálogo HSN v5 ya estaba validado en `DOCUMENTACION/VALIDACION_VISUAL_HSN_V5.md`; **no se ha repetido esa validación** y su archivo permanece byte a byte idéntico (SHA256 `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766`).

Comprobaciones específicas de compatibilidad:

- **Mismo store, catálogos separados.** Las 3.512 entradas HSN conviven en `suplementos` con los 5 ejemplos generales. La separación es por `id` (`hsn-*`), `origen` y flags de producto base/variante; no hay una base HSN paralela ni duplicación de los ejemplos.
- **Normalización compartida.** La importación llama a `normalizarSuplemento()` (`suplementos-idb.js:129`), el mismo normalizador que usan las fichas propias; no hay un modelo HSN divergente.
- **Cálculo compartido.** Una toma HSN pasa por `calcularToma()` → `macrosDe()`/`microsEntrada()` de `alimentos.js`, igual que una ficha general. Caseína HSN calculó 114,3 kcal por ración de 30 g; creatina y magnesio HSN, sin ración declarada, quedaron como desconocidos sin cifras inventadas.
- **Protección de datos validados.** `borrarSuplemento()` rechaza IDs `hsn-*` y de control (`suplementos-idb.js:239-242`); la importación conserva favoritos y fechas y marca descatalogados en lugar de borrarlos (152-166).
- **Sin reescrituras.** La segunda carga con control completo no realizó escrituras IndexedDB; no se pulsó el botón de actualización forzada.
- **Punto de fricción:** el campo `categoria` de HSN se pierde al normalizar (ver P2) y los `componentes` arrastran claves de parseo (ver P7). Ninguno de los dos obliga a tocar el catálogo v5 si se corrige en la capa de lectura/UI.

Conclusión: la integración HSN ↔ módulo general es **correcta y no duplicadora**; las dos fricciones detectadas son de presentación/normalización, no del motor ni de los datos validados.

---

## 9. Integración con Nutrición y Diario

- **Escritura:** `anadirSuplementoAlDiario()` (`app.js:2761-2766`) reutiliza `anadirEntrada()` (3711-3720); no hay una ruta de inserción específica para suplementos.
- **Snapshot:** `entradaSuplemento()` guarda `tipo`/`tipoEntrada: 'suplemento'`, `suplementoId`, gramos, `macros100`, `micros100`, `componentes`, dosis/ración y procedencia. Verificado en el estado del Diario tras registrar whey.
- **Totales diarios:** `macrosDia()`/`microsDia()` recorren todas las entradas con `macrosEntrada()`/`microsEntrada()`, por lo que los suplementos con composición declarada suman en la vista Nutrición. En la prueba, alimento whey (120 kcal) + suplemento whey (119,1 kcal) = 239,1 kcal.
- **Doble contabilización:** solo se avisa (modelo, formulario de toma, vista Nutrición e informe); no se fusiona ni borra nada. El aviso apareció en la prueba. Es una salvaguarda deliberada, no una corrección automática.
- **Edición y borrado:** el ítem del Diario ofrece mover, editar cantidad y quitar. La edición en gramos funcionó; el borrado eliminó la entrada sin afectar a la ficha del catálogo. Limitación P1 para otras unidades.
- **Informe semanal:** bloque de alimentos (medias 120 kcal), bloque de suplementos (medias 119,1 kcal) y combinado (239,1 kcal, 1 día con ambos). Con una toma desconocida añadida, `sinDato` fue 1 y las medias no se contaminaron. La nota del combinado excluye cafeína, creatina y otros componentes.
- **Componentes:** se escalan en la toma (`suplementos.js:367-377`) pero no entran en macros/micros; coherente con el diseño del informe.

---

## 10. Persistencia y funcionamiento offline

- **Catálogo:** IndexedDB `mientrenamiento` v2, store `suplementos` (`catalogo-idb.js:57-66`). 3.519 filas tras la importación; el control de versión evita reescrituras. Los favoritos sobreviven a recargas (verificado en una ficha HSN).
- **Diario:** `localStorage` por usuario (`mientrenamiento:u:<uid>`); las entradas del Diario son autocontenidas y no dependen de que la ficha siga existiendo (el borrado de una ficha propia no tocó las tomas).
- **Código:** `sw.js` (versión `dantal-v8.0`) cachea 53 recursos, incluidos `suplementos.js`, `suplementos-idb.js`, `suplementos-ui.js` y `hsn-catalogo.js`. Estrategia network-first con fallback a caché.
- **Prueba offline real:** con el service worker controlando la página y la red desconectada, los siete recursos solicitados (`./`, `app.js`, `alimentos.js` y los cuatro módulos de suplementos/HSN) respondieron HTTP 200 desde caché; una recarga completa de `#nutricion/suplementos` mostró 971 tarjetas (966 HSN) y las tres entradas del Diario, sin fallos de red ni excepciones.

El `chrome-error://chromewebdata/` del primer intento correspondió al arnés (`Page.reload` con `ignoreCache` bajo emulación offline), no a la aplicación; repetido sin ese parámetro, la recarga offline funciona.

---

## 11. Cambios necesarios

Propuestas, **sin aplicar**:

1. Completar el snapshot de la toma y crear un helper de recálculo para la edición de cantidad (P1).
2. Exponer `categoria` sin alterar la huella ni los datos HSN validados (P2).
3. Deduplicar el aviso whey (P3).
4. Aviso general de duplicidad por EAN/SKU/nombre, solo informativo (P4).
5. Opción escáner→suplemento reutilizando búsqueda y cálculo existentes (P5).
6. Ajuste del contador `sinDato` del informe (P6).
7. Revisión futura y separada del extractor de `componentes` HSN (P7).
8. Decisión de producto sobre sincronización de catálogo/favoritos (P8).

No son necesarios cambios en `js/alimentos.js`, en el catálogo HSN v5 ni en nada de Supabase/SQL/Edge Functions/RLS/.env/migraciones.

---

## 12. Propuesta de implementación por etapas

| Etapa | Contenido | Criterio de aceptación |
|---|---|---|
| **0 — Auditoría (actual)** | Este informe; sin cambios de código | Hash de producción intacto; esperar autorización expresa |
| **1 — Correcciones de presentación, sin tocar datos HSN** | P2 vía enriquecimiento en lectura/UI, P3, P6 | Mismo número de filas IndexedDB y misma huella HSN; filtro de categoría útil; `sinDato` correcto |
| **2 — Edición completa de tomas** | P1: snapshot completo + helper de recálculo | Editar cápsulas/ml/cucharadas conserva la conversión declarada; `componentes` coherentes; pruebas en perfil aislado |
| **3 — Duplicados y escáner** | P4 y P5, siempre como avisos y elección del usuario | Ninguna fusión/borrado automático; HSN base/variante/pack siguen separados |
| **4 — Decisiones de producto** | P7 y P8 | Autorización explícita, nueva validación visual y copia de seguridad antes de cualquier reimportación |

Cada etapa debe cerrarse con verificación de hashes, pruebas en perfil aislado y revisión del informe; ninguna etapa debe revalidar HSN v5 salvo que se autorice expresamente a modificarlo.

---

## 13. Archivos que habría que modificar

| Archivo | Cambio previsto | Etapa |
|---|---|---|
| `js/suplementos.js` | Preservar/exponer `categoria` sin cambiar la huella persistida; deduplicar avisos whey; helper de recálculo de tomas | 1-2 |
| `js/suplementos-ui.js` | Mostrar categoría enriquecida; aviso general de duplicidad en la vista previa; opción de elegir suplemento tras escanear | 1-3 |
| `js/app.js` | Llamar al helper de recálculo al editar cantidad; conectar el resultado del escáner con la búsqueda de suplementos | 2-3 |
| `js/informe-nutricion.js` | Contabilizar `sinDato` en días con solo entradas desconocidas sin alterar medias | 1 |
| `js/suplementos-idb.js` | **Solo si** se decide aceptar una reescritura controlada: incluir `categoria` en el registro persistido | 4 (no recomendado) |
| `sw.js` | Solo si un cambio obliga a invalidar la caché del service worker; verificar online y offline después | Según etapa |

**No modificar:** `js/hsn-catalogo.js`, `js/alimentos.js`, SQL, Supabase, Edge Functions, RLS/permisos, `.env`, migraciones, datos de producción ni el Diario real.

---

## 14. Riesgos y dependencias

- `js/alimentos.js` es motor único de toda la nutrición: cualquier cambio tiene impacto global. Las correcciones propuestas se limitan a la capa de suplementos.
- Añadir campos al registro normalizado cambia `huella()` y provocaría la reescritura de 3.512 fichas HSN con historial. Evitar en las etapas 1-3.
- Los `componentes` HSN no son fiables como etiquetas; ya están excluidos de macros, micros y combinado. No usarlos para cálculos.
- El store `suplementos` vive en la BD v2; cualquier cambio de esquema exigiría una migración, expresamente prohibida en esta fase.
- Las pruebas con sesión ficticia y `fetch` simulado pueden ser sobrescritas por la sincronización nube; por eso los fixtures se reinyectaron en cada carga y nunca se usó el perfil real.
- El catálogo HSN ocupa ~11 MB y se sirve offline desde caché; cualquier recarga forzada tiene coste de escritura. No pulsar el botón de actualización sin necesidad.
- Tras cualquier cambio de JS habrá que repetir la comprobación online/offline y el informe semanal, sin repetir la validación visual HSN v5.

---

## 15. Conclusión sobre el estado real del módulo

El módulo general de suplementos está **terminado en lo esencial y en condiciones de uso**: catálogo, fichas, búsqueda, conversión segura de unidades, cálculo con el motor único, tomas en el Diario, avisos de doble contabilización, informe separado, importación HSN no duplicadora y funcionamiento offline con datos persistentes. Las pruebas reales en entorno aislado no mostraron excepciones ni pérdida de datos, y confirmaron que los datos desconocidos no se inventan como ceros.

No está **completamente terminado** en detalles de segundo orden: la categoría no se conserva, la edición de cantidad es incompleta fuera de gramos, el aviso whey se duplica, no hay detección general de duplicados ni flujo escáner→suplemento, y el informe pierde de vista los días con solo tomas desconocidas. Hay además una deuda heredada de `componentes` HSN que debe tratarse por separado.

**Estado de cierre:** fase exclusivamente de auditoría y validación. No se ha implementado cambio alguno; los hashes de producción siguen siendo los registrados antes de la auditoría (Anexo). Se espera la revisión de este informe y autorización expresa para iniciar la etapa 1.

---

## Anexo — Hashes SHA256 verificados tras la auditoría

| Archivo | SHA256 |
|---|---|
| `js/hsn-catalogo.js` | `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766` |
| `js/suplementos.js` | `7C5BD4443D169731276F52EB806D425D8CD61E98372BAA722B07F9415BF696DF` |
| `js/suplementos-idb.js` | `2257F1034621571FE5AB485388BF891C7AA4630AB439A639148AF7C0C1BF88E0` |
| `js/suplementos-ui.js` | `EEF0826744250E72B23F5A3767CAE6E9349A9FAD1DF666CD43698260D55135AF` |
| `js/alimentos.js` | `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810` |
| `js/app.js` | `0CE427E32F7200D0E2B856BFA93B43ADE85726500FB11E4E592D15EAA1149995` |
| `js/informe-nutricion.js` | `BDA8A3CE487244E4F4AF6C809B7D280A5D96A1AAF2336EA17C364A9B3F6F7D3B` |
| `sw.js` | `0CF9F0C3723AD5853319C24FDC05ED6CE6F22CDC1A0707A30FB8B63F27D1F219` |

Los siete primeros coinciden exactamente con los valores registrados antes de iniciar la auditoría. No se han realizado commits ni push.
