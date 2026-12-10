# Cierre documental — Fases 2.1 a 2.4 del módulo general de suplementos

**Proyecto:** MiEntrenamiento / DANTAL  
**Fecha:** 2026-11-26  
**Alcance:** documentación y cierre. **En esta tarea no se ha modificado código ni datos.**  
**Informe de referencia:** `DOCUMENTACION/AUDITORIA_MODULO_SUPLEMENTOS.md`  
**Evidencia:** `C:\Users\talaso\AppData\Local\Temp\opencode\resultado_fase2.json` y el arnés `probar_fase2.py`.

---

## 1. Estado inicial de la auditoría

La auditoría previa cerró con el módulo **operativo en lo esencial** y sin cambios de producción: un solo motor nutricional (`js/alimentos.js`), un único store `suplementos` en IndexedDB `mientrenamiento` v2, snapshot autocontenido en el Diario, 971 fichas visibles (966 HSN + 5 ejemplos), 3.519 filas (3.512 HSN + 5 ejemplos + 2 controles) y funcionamiento offline verificado. Documentó ocho carencias, de las cuales esta fase autorizó cuatro:

| Incidencia | Estado al iniciar esta fase | Corrección autorizada |
|---|---|---|
| **P1** — Edición de cantidad incompleta | El snapshot no guardaba `gramosPorUnidad`, `gramosPorCucharada` ni `densidadGml`; `app.js` solo pasaba `tamanoRacion`. Editar cápsulas, cucharadas o ml podía dar `gramos: null`; tampoco se reescalaban `componentes`. | 2.1 |
| **P2** — `categoria` perdida | `normalizarSuplemento()` no devolvía `categoria`: filtro, búsqueda y ficha la mostraban vacía pese a que HSN v5 la aporta. Añadirla al persistido cambiaría `huella()` y reescribiría 3.512 fichas. | 2.2 |
| **P3** — Aviso whey duplicado | La semilla traía un aviso y el normalizador añadía otro con distinta redacción; aparecían concatenados en la vista previa. | 2.4 |
| **P4** — Sin detección general de duplicados | Solo existía `detectarDuplicidadWhey()`; no había avisos por EAN/SKU/nombre+marca. | 2.3 |

Quedaron fuera de alcance P5 (escáner→suplemento), P6 (`sinDato` en días solo-desconocidos), P7 (calidad heredada de `componentes` HSN) y P8 (catálogo local sin sincronización), todos documentados en la auditoría.

La auditoría registró hashes SHA256 de referencia; coincide con el estado previo a esta fase, incluido `js/hsn-catalogo.js` con `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766`.

---

## 2. Descripción de las cuatro correcciones

- **2.1 — Edición de cantidades y unidades.** El snapshot de la toma incorpora los factores de conversión declarados y la declaración sin escalar de componentes. `app.js` delega la edición en `recalcularToma()`, que reconstruye la toma con los mismos motores de `alimentos.js`, conserva la identidad histórica y nunca inventa equivalencias.
- **2.2 — Recuperación de `categoria`.** Se expone en lectura desde `HSN_CATALOGO` sin tocar el registro persistido: ni `huella()`, ni la importación, ni el esquema.
- **2.3 — Detección general de duplicados.** Nueva API `detectarDuplicados()` con avisos informativos por EAN/GTIN, SKU y nombre+marca, además del whey. Sin fusión, borrado ni modificación de registros.
- **2.4 — Integración del aviso whey.** `detectarDuplicidadWhey()` pasa a ser un envoltorio del sistema general; se elimina la duplicidad de textos en la ficha, la vista previa, Nutrición y el informe.

No se reconstruyó el módulo, no se añadió un segundo motor nutricional y no se modificaron funcionalidades ajenas a estas cuatro incidencias.

---

## 3. Archivos modificados y motivo

| Archivo | Motivo |
|---|---|
| `js/suplementos.js` | Deduplicación del aviso whey; snapshot completo (factores de conversión, declaración de componentes, marcas HSN); helper `recalcularToma()`; API `detectarDuplicados()`; `detectarDuplicidadWhey()` como envoltorio compatible; colapso de avisos whey heredados en `calcularToma()`. |
| `js/suplementos-idb.js` | Mapa en memoria de categorías HSN y enriquecimiento solo en `obtenerSuplemento()` y `listarSuplementos()`. Persistencia, `huella()` e importación intactos. |
| `js/suplementos-ui.js` | Formulario de toma: usa `detectarDuplicados()` y muestra todos los avisos; deja de añadir el aviso whey por duplicado. |
| `js/app.js` | Importaciones actualizadas; edición de cantidad通过 `recalcularToma()`; vista Nutrición con los avisos del sistema general. |
| `js/informe-nutricion.js` | Nota del bloque combinado generalizada: deja de citar solo el caso whey y remite a los avisos de Nutrición. Sin cambios de cálculo. |
| `sw.js` | Versión de caché `dantal-v8.0` → `dantal-v8.1` para servir el código corregido offline. Lista de recursos sin cambios. |

No se modificaron `js/hsn-catalogo.js`, `js/alimentos.js`, `js/catalogo-idb.js`, `js/nube.js`, SQL, Supabase, Edge Functions, RLS, `.env`, migraciones ni el Diario real.

---

## 4. Funcionamiento de `recalcularToma()`

Firma: `recalcularToma(entrada, cantidad, unidad)`.

1. **Valida la entrada**; si no es un objeto, devuelve `null`.
2. **Recupera la declaración de componentes** con `declaracionComponentes(entrada)`:
   - si existe `entrada.componentesDeclarados`, la clona;
   - si no (registro antiguo), desescala `entrada.componentes` usando `entrada.gramos` y `tamanoRacion.gramos` según `base` (`racion` o `100g`), con precisión de `1e6`. Esto evita escalar dos veces los componentes al recalcular.
3. **Construye `fichaDelSnapshot`** solo con lo que la toma guardó: `macros100`, `micros100`, componentes declarados, `tamanoRacion`, `gramosPorUnidad`, `gramosPorCucharada`, `densidadGml`, `estadoComposicion` y advertencias.
4. **Llama a `calcularToma()`**, que usa `convertirCantidad()`, `macrosDe()` y `microsEntrada()` de `alimentos.js`; allí no se calcula nada dos veces. Las unidades sin equivalencia declarada devuelven `estado: 'desconocido'` y `gramos: null`.
5. **Devuelve un objeto nuevo** con: `cantidadConsumida`, `unidad`, `gramos`, `conversionEstado`, `conversionMotivo`, `componentes` escalados, `componentesDeclarados`, `estadoComposicion`, `composicionDesconocida` y `advertencias` vigentes. El resto de campos se conserva por propagación.
6. **No muta la entrada** y **no escribe en el catálogo**. En `app.js` se aplica con `Object.assign(entrada, actualizada)` sobre la entrada existente del estado y después `guardar()`, de modo que se conserva su posición en la comida.

Quedan intactos `fecha`, `hora`, `procedencia`, `macros100`, `micros100`, `dosisDeclarada`, identificadores y el producto original. Dosis, ración, cantidad consumida y composición siguen siendo conceptos separados.

---

## 5. Compatibilidad con registros antiguos

- Los campos nuevos se leen con `?? null`: una entrada anterior no provoca excepciones.
- Una toma antigua expresada en **g o ración** sigue recalculándose con normalidad porque `tamanoRacion` ya estaba en el snapshot.
- Una toma antigua en **cápsula, cucharada o ml** sin factor declarado pasa a `desconocido`; es el comportamiento correcto, porque no existe una equivalencia verificable en ese snapshot. No se consulta la ficha actual para «rellenar» el dato histórico.
- Los componentes escalados de tomas antiguas se desescalan antes de volver a escalarlos. Prueba: entrada legacy de 30 g con `creatina: 200 mg/100 g` y `cafeina: 50 mg/ración`, editada a 15 g → `creatina: 30 mg`, `cafeina: 150 mg` y declaración recuperada `200`/`50`.
- Las fichas con dos avisos whey heredados muestran **uno solo** en la vista previa porque `calcularToma()` colapsa los avisos whey; no se reescriben esas fichas en IndexedDB.
- Sin migraciones, sin cambio de esquema, sin reimportación: la recarga con el control HSN completo hizo **0 escrituras** IndexedDB.

---

## 6. Recuperación de categorías

`js/suplementos-idb.js` construye un `Map` en memoria con `id → categoria` a partir de `HSN_CATALOGO.bases` y `HSN_CATALOGO.variantes`. `enriquecerCategoria()` se aplica **después** de `normalizarSuplemento()` en `obtenerSuplemento()` y `listarSuplementos()`:

- usa la categoría de la propia ficha cuando existe;
- si falta, usa la de `productoBaseId` (cubriendo variantes);
- no añade el campo al objeto persistido.

Efectos verificados: 3.512 de 3.512 fichas HSN con categoría en lectura; búsqueda por texto «Nutricosmética» → 27 resultados; filtro por categoría → 25 resultados; la ficha HSN muestra «Nutricosmética»; el selector de filtro ofrece el valor. En IndexedDB: 3.519 filas, **0 filas con el campo `categoria`**, y la fila HSN comprobada no lo contiene. La huella de importación es la misma.

---

## 7. Criterios de detección de duplicados

`detectarDuplicados(entradas)` devuelve `{ avisos, whey, texto }`. Cada aviso incluye `tipo`, `valor`, `texto` y `registros`.

| Criterio | Normalización | Aviso |
|---|---|---|
| `whey` | Alimento con «whey» en nombre/id **y** suplemento con «whey» en nombre/marca/tipo el mismo día | Texto único de doble contabilización |
| `ean` | `ean` o `gtin`, sin acentos, sin puntuación/espacios, en minúsculas | «N registro(s) de suplemento comparten EAN …» |
| `sku` | `sku`, misma normalización | «… comparten SKU …» |
| `nombre-marca` | `nombre|marca`, misma normalización; se ignora si no hay nombre | «… comparten «nombre» de marca …» |

Reglas:

- Solo se comparan entradas con `tipoEntrada === 'suplemento'` para EAN/SKU/nombre+marca; el whey compara además alimentos.
- Se avisa si un grupo tiene al menos dos miembros **y** alguna pareja no corresponde a entidades HSN distintas.
- El texto indica revisión, nunca obligación: «DanTal no fusiona ni borra registros».
- Las entradas de la lista **no se mutan** (verificado por comparación JSON antes/después).
- `detectarDuplicidadWhey()` conserva la API anterior y obtiene su aviso del sistema general; por eso no puede aparecer dos veces.
- Los avisos se renderizan en el formulario de toma y en la vista Nutrición; el informe semanal usa una nota genérica.

Resultados: `whey → ['whey']`, `ean → ['ean']`, `sku → ['sku']`, `nombreMarca → ['nombre-marca']`, `hsnDistintos → []`; lista vacía/null → sin avisos y sin excepción.

---

## 8. Tratamiento de variantes HSN y whey

**Variantes y packs.** `identidadHSN()` combina `productoBaseId`, identificador de ficha, condición de variante y condición de pack. `esFichaHSN()` reconoce una entrada por `origen`/`procedencia.origen` `hsn-oficial`, por ID `hsn-*`, o por las marcas `esProductoBase`/`esVarianteHSN`/`esPack`. Si **ambas** entradas de una pareja son HSN y sus identidades difieren, la pareja se omite: una base, su variante y un pack con el mismo EAN/SKU/nombre comercial no generan aviso de duplicidad. La prueba con base + variante + pack devolvió cero avisos. La entidad, los favoritos y las tomas históricas siguen separados.

**Whey.** Se mantiene una sola redacción. La semilla ya traía el aviso verificado, así que el normalizador no genera otro; `calcularToma()` colapsa los avisos whey que pudieran venir en fichas guardadas antes de la corrección. En la prueba: semilla → 1 aviso; vista previa → 1 aviso; ficha → 1 aviso; `detectarDuplicados()` → 1 aviso whey; `detectarDuplicidadWhey()` devuelve el mismo texto. No hay fusión ni borrado de registros de whey.

---

## 9. Pruebas realizadas y resultados

Entorno: servidor estático `http://127.0.0.1:8899/`, Chrome headless controlado por CDP, perfil aislado `C:\Users\talaso\AppData\Local\Temp\opencode\capturas_v5\perfil-fase2-suplementos`, UID ficticio `00000000-0000-4000-8000-000000000006` y `fetch` a Supabase simulado. No se pulsó «↻ Actualizar catálogo HSN».

| Comprobación | Resultado |
|---|---|
| Carga | 971 tarjetas (966 HSN); control HSN completo; service worker activo en la carga inicial |
| g: 30 → 15 g | 30 → 15 g; componentes 60 → 30 mg y 150 mg por ración → 150 mg/... coherentes con la declaración |
| mg: 3.000 → 1.500 mg | 3 → 1,5 g |
| µg: 500.000 → 250.000 µg | 0,5 → 0,25 g |
| ml con densidad 1,2: 10 → 5 ml | 12 → 6 g |
| cápsula con 0,5 g: 2 → 4 | 1 → 2 g |
| cucharada con 5 g: 2 → 3 | 10 → 15 g |
| ración de 5 g: 2 → 1 | 10 → 5 g |
| Cambio de unidad g→mg | 30.000 mg = 30 g |
| Sin equivalencia | ml sin densidad, cápsula sin peso, cucharada sin peso, ración sin tamaño y unidad desconocida → `gramos: null`, `estado: desconocido`, sin cifras |
| Snapshot y producto | En los siete casos: snapshot original intacto, `macros100`/`micros100` intactos, fecha/hora/procedencia intactos; macros recalculadas coinciden con el motor |
| Registro antiguo | Legible; 30 → 15 g, estado confirmado, componentes y declaración recuperados |
| Edición real desde el Diario | 2 → 4 cápsulas: gramos 1 → 2, creatina 200 → 400 mg, `macros100` y fecha/hora intactos |
| Edición a unidad sin equivalencia | 10 ml sin densidad → `gramos: null`, `conversionEstado: desconocido`, `composicionDesconocida: true` |
| Duplicados | Criterios EAN, SKU, nombre+marca y whey detectados; HSN base/variante/pack sin aviso; entradas sin mutar |
| Categoría | 3.512/3.512 con categoría en lectura; 3.519 filas, 0 con `categoria` persistida; búsqueda 27, filtro 25, selector y ficha correctos |
| Avisos | Un solo aviso whey en semilla, cálculo, vista previa y ficha |
| Errores | 0 excepciones JS, 0 fallos de red reales en la ejecución final |

Los valores concretos y las estructuras completas están en `resultado_fase2.json`.

---

## 10. Validación offline y actualización `dantal-v8.1`

El service worker usa estrategia network-first; sin el cambio de versión, un cliente que ya tuviera `dantal-v8.0` podría seguir sirviendo el código anterior cuando la red no estuviera disponible. Se incrementó solo `VERSION` a **`dantal-v8.1`**, sin tocar la lista `ARCHIVOS` ni la lógica de caché.

Comprobación con red emulada como desconectada y recarga sin `ignoreCache` (evitando el artefacto del arnés detectado en la auditoría):

- única clave de caché: `dantal-v8.1`;
- 971 tarjetas, 966 de HSN;
- `recalcularToma` y `detectarDuplicados` importados como `function` desde los módulos servidos sin red;
- 3.512 fichas con categoría en lectura;
- 0 fallos de red reales y 0 excepciones JS.

---

## 11. Hashes anteriores y posteriores de archivos protegidos

Los valores «anterior» son los del anexo de la auditoría; los «posterior» se han recalculado al cierre.

| Archivo | SHA256 anterior | SHA256 posterior |
|---|---|---|
| `js/hsn-catalogo.js` | `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766` | `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766` |
| `js/alimentos.js` | `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810` | `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810` |
| `js/suplementos.js` | `7C5BD4443D169731276F52EB806D425D8CD61E98372BAA722B07F9415BF696DF` | `E954E13037C6BF2EC4FC681D4373B44B263AC303AC3E4E8F8EC91152CFC90B70` |
| `js/suplementos-idb.js` | `2257F1034621571FE5AB485388BF891C7AA4630AB439A639148AF7C0C1BF88E0` | `0A00087DF8CAB47F294EFF97B7904475C1982E086430FACD257A4C45E26B7D2E` |
| `js/suplementos-ui.js` | `EEF0826744250E72B23F5A3767CAE6E9349A9FAD1DF666CD43698260D55135AF` | `94FB2B4FE30FB86998FBFD55246ED28D4EDE0A62CD31972D13F44F8AE492D3E2` |
| `js/app.js` | `0CE427E32F7200D0E2B856BFA93B43ADE85726500FB11E4E592D15EAA1149995` | `AAC3C7F9BED7A0C89A417F5AF675E7244043EDC646F2433242EE65E3B16D3DF3` |
| `js/informe-nutricion.js` | `BDA8A3CE487244E4F4AF6C809B7D280A5D96A1AAF2336EA17C364A9B3F6F7D3B` | `DD02F2A285AC93DCF1433F49CCD157BBF72605C841D8CB382E2A2B6995C27BC9` |
| `sw.js` | `0CF9F0C3723AD5853319C24FDC05ED6CE6F22CDC1A0707A30FB8B63F27D1F219` | `25708DC6FFE4615F448D21912BD17BEC0F1BC6C62897D57629B98EB26B52DD3F` |

**Comprobaciones especiales solicitadas**

- `js/hsn-catalogo.js`: hash idéntico al de la auditoría. ✔
- `js/alimentos.js`: hash idéntico al de la auditoría. ✔
- Diario real: no modificado. Las altas/ediciones/borrados de prueba ocurrieron solo en el perfil aislado y con el UID ficticio; el `fetch` a Supabase fue simulado. ✔
- Supabase, SQL, Edge Functions, RLS y `.env`: sin cambios. Los archivos `supabase/*.sql` están fechados el 19–20/11, `supabase/functions/coach-ia/index.ts` el 20/11, `.env` y `.env.example` el 20/11 y los JSON de `supabase` el 25/11; todos anteriores a los seis JS modificados el 26/11 entre 11:39 y 11:41. ✔

No hay Git instalado en el entorno, por lo que la verificación se realizó por hash SHA256 y fecha de modificación, no por diff de control de versiones.

---

## 12. Integridad de HSN v5

- `js/hsn-catalogo.js` permanece byte a byte idéntico (hash del apartado 11; fecha de modificación 26/11 a las 09:23, anterior a la implementación).
- No se cambió `huella()`, la importación idempotente ni el control de versión. El archivo no se ha vuelto a importar de forma forzada y no se pulsó el botón de actualización.
- Recuento estable: 3.519 filas, 3.512 HSN (966 bases + 2.546 variantes), 5 ejemplos y 2 controles; 971 tarjetas visibles.
- Segunda carga: 0 escrituras IndexedDB. Ninguna fila HSN incorporó `categoria` ni otros campos nuevos.
- Identidad base/variante/pack preservada: la detección de duplicados excluye parejas de entidades HSN distintas y la UI sigue ofreciendo variantes por separado.
- **No se repitió la validación visual HSN v5**, según lo indicado en la autorización.

---

## 13. Incidencias pendientes

De la auditoría, siguen abiertas y **fuera de esta autorización**:

| # | Incidencia | Observación |
|---|---|---|
| P5 | Escáner sin conexión con suplementos | `aniadirEscaneado()` sigue creando entrada de alimento aunque el EAN exista en el catálogo de suplementos. Requiere diseño de elección por usuario. |
| P6 | `sinDato` en días con solo tomas desconocidas | Propuesto para la etapa 1 de la auditoría, pero no incluido en las fases 2.1–2.4 autorizadas. |
| P7 | `componentes` HSN con artefactos de parseo | Heredado del catálogo validado; excluido de macros, micros y combinado. Requiere revisión separada y nueva validación visual. |
| P8 | Catálogo y favoritos sin sincronización entre dispositivos | Decisión de producto local-only, no error de ejecución. |

Detalle cosmético heredado, no corregido por estar fuera del alcance: cuando `conversionMotivo` termina en punto, el texto de la advertencia añade otro punto. No afecta al cálculo ni a la persistencia.

---

## 14. Limitaciones de las pruebas

- Se usó un perfil de Chrome aislado, sesión ficticia y `fetch` simulado: **no** se probó con el Diario real ni con sincronización nube real.
- Las conversiones se verificaron con fichas sintéticas que declaran explícitamente densidad, peso por unidad, cucharada y ración; no se auditan combinaciones exhaustivas de las 3.512 fichas HSN.
- La edición real desde el Diario se probó con una entrada de cápsulas y una transición a ml sin equivalencia; no con todos los tipos de entrada ni con movimientos entre comidas.
- La detección de duplicados se probó con entradas construidas a medida, incluidos base/variante/pack; no con un día real con muchos registros.
- La comprobación offline acredita que los recursos y el código nuevo estuvieron disponibles sin red con la caché `dantal-v8.1`; no instrumenta exhaustivamente el ciclo `install`/`activate` del service worker más allá de la clave de caché y del controlador observado en la carga inicial.
- No se repitió la validación visual HSN v5 ni se ejecutaron pruebas de RLS/permisos: no había cambios en esas capas.
- Sin Git en el entorno, la integridad de archivos protegidos se acredita por hash y fecha, no por historial de commits.

---

## 15. Conclusión de cierre

Las fases **2.1–2.4** quedan cerradas:

- la edición de cantidades funciona para g, mg, µg, ml con densidad, cápsulas, cucharadas y raciones, preservando el snapshot y sin conversiones inventadas;
- `categoria` se recupera en lectura/UI sin reescribir HSN;
- los duplicados se avisan por EAN/SKU/nombre+marca y whey, sin fusión ni borrado, respetando base/variante/pack;
- el aviso whey está integrado en el sistema general y aparece una sola vez.

El motor nutricional único, el catálogo HSN v5 y las capas de Supabase/SQL/Edge Functions/RLS/`.env` permanecen intactos. Las pruebas en perfil aislado registraron 0 excepciones JS y 0 fallos de red reales, y la comprobación offline sirvió el código nuevo desde `dantal-v8.1`.

**No se han realizado commits ni push.** Esta tarea se limitó a crear el presente informe; no se modificó código ni datos.
