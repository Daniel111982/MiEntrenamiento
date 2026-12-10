# Cierre — Fase 2.5: corrección del contador `sinDato`

**Proyecto:** MiEntrenamiento / DANTAL  
**Fecha:** 2026-11-26  
**Alcance:** exclusivamente la fase 2.5. No se ha iniciado la 2.6, el escáner ni nuevas integraciones.  
**Referencia previa:** `DOCUMENTACION/FASE_2_1_2_4_CIERRE_SUPLEMENTOS.md` y `DOCUMENTACION/AUDITORIA_MODULO_SUPLEMENTOS.md` (incidencia P6).  
**Evidencia:** `C:\Users\talaso\AppData\Local\Temp\opencode\resultado_fase25.json` y `probar_fase25.py`.

---

## 1. Problema original

La auditoría documentó que un día cuyas únicas tomas tenían composición desconocida quedaba fuera del resumen semanal y no incrementaba `sinDato`:

> `registrado` exige al menos una entrada válida y `resumenBloque()` solo opera sobre esos días.

Comportamiento observado antes de la corrección:

- `diasSemana()` calculaba `registrado = entradas.length > 0`, donde `entradas` excluía las tomas con `composicionDesconocida === true`.
- `resumenBloque()` filtraba `dias.filter(d => d.registrado && !d.futuro)` y derivaba `registros` y `sinDato` de ese conjunto.
- Un día con una sola toma desconocida tenía `registros: 1`, `entradas: 0`, `registrado: false`: no contaba como registrado y su `sinDato` era 0.
- La vista `nutricionInforme()` mostraba «Aún sin comidas» cuando `inf.diasRegistrados === 0`, aunque existiera una toma.
- El resumen diario de `app.js` sumaba todas las entradas con el motor; una toma sin `macros100` producía ceros del motor y podía mostrar `0 kcal` como si fuera un dato conocido.
- El mismo patrón afectaba a alimentos escaneados sin tabla nutricional: `macros100De()` podía guardar claves con valores `undefined`, que el motor interpreta como 0.

Casos que fallaban: **D** (solo suplemento desconocido), **H** (suplementos conocidos + alimentos desconocidos), **I** (registros antiguos sin bandera) y parcialmente **J** (nutrientes conocidos y desconocidos en la misma toma).

---

## 2. Causa identificada

La causa era una **confusión entre tres conceptos distintos**, todos concentrados en la capa de presentación/informe:

1. **Día con registros** (`conRegistros`): hay entradas en el Diario, tengan o no composición declarada.
2. **Día con datos aprovechables** (`registrado`): hay al menos una entrada cuyo aporte puede entrar en medias y totales.
3. **Registro sin dato / parcial**: la entrada existe, pero no declara valores nutricionales completos.

`sinDato` se calculaba únicamente sobre el segundo concepto, por lo que el primero desaparecía. Además, la clasificación se basaba solo en `composicionDesconocida`, una bandera que los registros antiguos y los alimentos escaneados sin tabla no siempre tienen.

El motor `js/alimentos.js` no era la causa: `numeroSeguro()` convierte valores no finitos en 0 para poder sumar, y `BASE_MACROS` rellena las cinco claves básicas. Esa decisión es correcta para el cálculo, pero la capa de informe debe saber **qué se declaró realmente** antes de presentar o contabilizar un dato.

---

## 3. Solución aplicada

### 3.1 Clasificación declarativa, sinparallel motor

`js/informe-nutricion.js` expone `aporteNutricional(en)` y `clasificarAporte(en)`. Solo inspecciona la declaración:

| Estado | Criterio |
|---|---|
| `sin-registro` | No hay entrada. |
| `desconocido` | `composicionDesconocida === true`, conversión no confirmada, marca histórica `estadoComposicion/estado === 'desconocido'`, o ningún macro esencial ni micronutriente con valor numérico. |
| `parcial` | Hay al menos un valor numérico declarado, pero faltan uno o más de `kcal`, `prot`, `carbs`, `grasa` (o solo hay micronutrientes). |
| `conocido` | Los cuatro macroesenciales están declarados, con valor numérico, incluido el cero. |

Reglas importantes:

- `0`, `'0'` y cualquier número finito son **conocidos**.
- `null`, `undefined`, `NaN` y `''` son **desconocidos**.
- La ausencia de `fibra`, azúcares, sal y micronutrientes sigue siendo una decisión de declaración: no se inventan, pero tampoco convierten una toma en «sin dato».
- Las recetas se consideran conocidas porque se calculan a partir de ingredientes reales.
- Para entradas de alimentos sin `macros100`, la declaración se consulta en el catálogo mediante `alimentoPorId()`; no se calcula nada nuevo.

### 3.2 Contadores independientes

`diasSemana()` incorpora por día:

- `conRegistros`
- `registros`
- `entradas` (solo las aprovechables)
- `sinDato`
- `parciales`

`resumenBloque()` mantiene `diasRegistrados` para medias y totales, y añade `diasConRegistros`. Ahora `registros`, `sinDato` y `parciales` se calculan sobre los días con registros, no solo sobre los días con medias.

### 3.3 Aviso único

El informe añade **una sola** observación cuando hay registros desconocidos o parciales, tanto si vienen de alimentos como de suplementos. El texto copiado/descargado la incluye porque ya recorre `observaciones`.

La vista Nutrición muestra un aviso equivalente y el resumen del día usa `—` cuando ninguna entrada del día aporta datos declarados. Las entradas afectadas muestran una única insignia: «Composición desconocida» o «Dato parcial».

---

## 4. Archivos modificados

| Archivo | Motivo |
|---|---|
| `js/informe-nutricion.js` | Clasificador declarativo exportado; contadores `conRegistros`/`sinDato`/`parciales` por día y bloque; aviso único en observaciones; campo `alimentos` y totales `sinDato`/`parciales` en el resultado. |
| `js/app.js` | Importa el clasificador; excluye entradas desconocidas de totales, micros y contexto del coach; aviso único en Nutrición; resumen con `—` cuando no hay datos declarados; insignias por entrada; el informe ya no muestra «Aún sin comidas» si solo hay tomas desconocidas. |
| `sw.js` | `VERSION` de `dantal-v8.1` a `dantal-v8.2` para servir el código corregido offline. La lista `ARCHIVOS` no cambia. |

**No modificados:** `js/alimentos.js`, `js/hsn-catalogo.js`, `js/suplementos.js`, `js/suplementos-idb.js`, `js/suplementos-ui.js`, `js/graficos.js`, datos HSN v5, `componentes`, `trazabilidadComponentes`, aminoácidos, SQL, Supabase, Edge Functions, RLS, `.env`, migraciones ni registros reales del Diario.

---

## 5. Casos de prueba y resultados

Entorno: servidor estático `http://127.0.0.1:8899/`, Chrome headless controlado por CDP, perfil aislado `C:\Users\talaso\AppData\Local\Temp\opencode\capturas_v5\perfil-fase25-sindato`, UID ficticio `00000000-0000-4000-8000-000000000006` y `fetch` a Supabase simulado. No se pulsó «↻ Actualizar catálogo HSN».

| Caso | Escenario | Resultado |
|---|---|---|
| **A** | Día sin registros | `registros: 0`, `sinDato: 0`, aviso 0; mensaje «Todavía no has registrado…» correcto. |
| **B** | Alimentos con todos los macros conocidos | Clasificación `conocido`; `registros: 1`, `sinDato: 0`, media 165 kcal. |
| **C** | Alimentos conocidos iguales a cero | Clasificación `conocido`; media 0 kcal, `sinDato: 0`, sin aviso. En UI: resumen `0`, sin insignia de dato incompleto. |
| **D** | Solo suplemento con macros desconocidos | `registros: 1`, `sinDato: 1`, `diasRegistrados: 0`, `diasConRegistros: 1`, aviso 1; **no** dice «sin registros». En UI: aviso único, tiles `—`, entrada con insignia y kcal `—`. |
| **E** | Suplemento parcialmente desconocido | Clasificación `parcial`; `parciales: 1`, `sinDato: 0`; media de suplementos 30 kcal (solo lo declarado), aviso 1. |
| **F** | Suplementos conocidos y desconocidos | `registros: 2`, `sinDato: 1`; la media 36 kcal procede solo del registro conocido. |
| **G** | Alimentos conocidos + suplementos desconocidos | Alimentos 165 kcal; suplementos `sinDato: 1`; aviso 1; totales de alimentos no contaminados. |
| **H** | Suplementos conocidos + alimentos desconocidos | Alimentos `sinDato: 1`; suplementos 36 kcal; aviso 1. |
| **I** | Registros antiguos | Toma antigua sin bandera pero con `estadoComposicion: 'desconocido'` → `desconocido`; toma antigua en gramos con macros completos → `conocido`; sin excepciones ni migración. |
| **J** | Nutrientes conocidos y desconocidos en el mismo día/suplemento | Suplemento `parcial` (`kcal`/`prot` declarados, `carbs`/`grasa` ausentes); alimento `conocido`; aviso 1 con desglose `0 sin dato, 1 parciales`. |

### Clasificador auxiliar

- `0`, `'0'` → `conocido`.
- `null`, `undefined`, `NaN` → `desconocido`.
- Conversión no confirmada o bandera explícita → `desconocido`.
- Macros incompletos → `parcial`; solo micronutrientes → `parcial`.
- `aporteNutricional()` devolvió `{ estado: 'parcial', macros: ['kcal','prot'], micros: [] }` en el caso mixto.

### Validación adicional

- **Persistencia:** el estado del Diario es semánticamente idéntico tras recargar; la única diferencia es el campo `actualizado` que la app ya actualizaba antes de esta fase. La entrada de prueba conservó exactamente sus claves: no aparecieron `categoria`, `sinDato` ni `parciales`.
- **Escrituras IndexedDB:** 0 en primera carga y 0 tras recargar.
- **Diario real:** no modificado; todos los datos fueron sintéticos y locales al perfil aislado.
- **Errores JavaScript:** 0 excepciones.
- **Errores de red reales:** 0 en la ejecución final.
- **Offline:** única clave de caché `dantal-v8.2`; `clasificarAporte` y `aporteNutricional` importados como `function` sin red; el escenario D offline devolvió `sinDato: 1`, `registros: 1` y 1 aviso.
- **Suplementos:** los módulos `suplementos.js`, `suplementos-idb.js` y `suplementos-ui.js` conservan sus hashes, y la app cargó sin excepciones con el nuevo import.

### Capturas

- `C:\Users\talaso\AppData\Local\Temp\opencode\capturas_v5\fase25_dia_desconocido.png`
- `C:\Users\talaso\AppData\Local\Temp\opencode\capturas_v5\fase25_informe_sindato.png`

---

## 6. Hashes de archivos protegidos

Los valores posteriores se han recalculado al cierre. Los anteriores proceden del cierre de las fases 2.1–2.4.

| Archivo | SHA256 anterior | SHA256 posterior | Estado |
|---|---|---|---|
| `js/alimentos.js` | `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810` | `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810` | Intacto |
| `js/hsn-catalogo.js` | `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766` | `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766` | Intacto |
| `js/suplementos.js` | `E954E13037C6BF2EC4FC681D4373B44B263AC303AC3E4E8F8EC91152CFC90B70` | `E954E13037C6BF2EC4FC681D4373B44B263AC303AC3E4E8F8EC91152CFC90B70` | Intacto |
| `js/suplementos-idb.js` | `0A00087DF8CAB47F294EFF97B7904475C1982E086430FACD257A4C45E26B7D2E` | `0A00087DF8CAB47F294EFF97B7904475C1982E086430FACD257A4C45E26B7D2E` | Intacto |
| `js/suplementos-ui.js` | `94FB2B4FE30FB86998FBFD55246ED28D4EDE0A62CD31972D13F44F8AE492D3E2` | `94FB2B4FE30FB86998FBFD55246ED28D4EDE0A62CD31972D13F44F8AE492D3E2` | Intacto |
| `js/graficos.js` | `2831CE54BCAD6FB4085088AD26AA870717B0D0B16FF649B3F713D380BFCF0D73` | `2831CE54BCAD6FB4085088AD26AA870717B0D0B16FF649B3F713D380BFCF0D73` | Intacto |
| `js/informe-nutricion.js` | `DD02F2A285AC93DCF1433F49CCD157BBF72605C841D8CB382E2A2B6995C27BC9` | `DEDE8C2A006DA03393A3EF609AEC4A403DA1A0F38103C84A754A8F22EBA80769` | Modificado (fase 2.5) |
| `js/app.js` | `AAC3C7F9BED7A0C89A417F5AF675E7244043EDC646F2433242EE65E3B16D3DF3` | `A9E6C64D57F6874C0F387B24A33775A98DE3BB19BD8A5206580CE16BE368B5C5` | Modificado (fase 2.5) |
| `sw.js` | `25708DC6FFE4615F448D21912BD17BEC0F1BC6C62897D57629B98EB26B52DD3F` | `AEA15F863CF24B6A81AB0AC838A7DB66F7FAE4C8E7F063A419F297ADFB215F5F` | Modificado (solo versión de caché) |

Comprobaciones especiales:

- `js/alimentos.js`: mismohash, sin cambios. ✔
- `js/hsn-catalogo.js`: mismo hash, sin cambios. ✔
- `componentes`, `trazabilidadComponentes` y aminoácidos: no tocados; ningún módulo que los contiene fue modificado. ✔
- Supabase, SQL, Edge Functions, RLS y `.env`: sin cambios. Los archivos de `supabase/` conservan fechas del 19–25/11 y `.env`/`.env.example` del 20/11, anteriores a los JS de esta fase. ✔
- Sin commits ni push. Git no está disponible en el entorno, por lo que la verificación es por hash y fecha de modificación. ✔

---

## 7. Incidencias pendientes

De la auditoría, siguen fuera de esta autorización:

| # | Incidencia | Observación |
|---|---|---|
| P5 | Escáner sin conexión con suplementos | Sin cambios. Requiere elección del usuario entre alimento y suplemento. |
| P7 | Claves ruidosas en `componentes` HSN | Heredadas del catálogo validado; requiere revisión separada y nueva validación visual. |
| P8 | Catálogo y favoritos sin sincronización entre dispositivos | Decisión de producto local-only. |

Derivadas de esta fase, como limitaciones deliberadas:

- La ausencia de `fibra`, azúcares, saturada, sal, sodio y micronutrientes no se cuenta como dato parcial: esas claves son opcionales por diseño y el informe ya indica que solo aparecen cuando la etiqueta las declara.
- Los registros antiguos no se migran: se interpretan en lectura. Una toma histórica sin factor de conversión y sin bandera, pero con macros completos, sigue siendo `conocido`; una sin declaración alguna pasa a `desconocido`.
- El contador `sinDato` del bloque de alimentos ahora puede ser distinto de cero en días sin comidas «registradas» a efectos de medias; es el comportamiento solicitado, no una regresión.

---

## 8. Limitaciones de las pruebas

- Se usó un perfil de Chrome aislado, sesión ficticia y `fetch` simulado: no se probó con el Diario real ni con sincronización nube real.
- Los escenarios A–J son entradas sintéticas construidas para cubrir las distinciones solicitadas, no un barrido exhaustivo de las 3.512 fichas HSN ni de todos los registros históricos posibles.
- La UI se comprobó en los días de prueba, pero no se recorrieron todos los navegadores, tamaños de pantalla ni combinaciones de comidas.
- La verificación offline acredita que los módulos nuevos se sirvieron desde `dantal-v8.2` con la red desconectada; no instrumenta exhaustivamente cada transición `install`/`activate` del service worker.
- No se repitió la validación visual HSN v5 ni se ejecutaron pruebas de RLS/permisos, porque no había cambios en esas capas.
- Sin Git en el entorno, la integridad de archivos protegidos se acredita por hash y fecha, no por historial de commits.

---

## 9. Conclusión

La fase **2.5** queda cerrada:

- un día con registros exclusivamente desconocidos ya no aparece como día sin registros;
- `sinDato` cuenta esas tomas y `parciales` distingue las declaraciones incompletas;
- cero, positivo, desconocido, parcial, día vacío y día sin información declarada se tratan por separado;
- los valores desconocidos se excluyen de medias y totales, y se muestran como `—`, nunca como cifras;
- Diario, resumen diario, informe de suplementos, informe general y texto exportado muestran un único aviso claro;
- el motor único `js/alimentos.js`, HSN v5, los snapshots, los componentes y las capas de servidor permanecen intactos;
- la caché offline se actualizó a `dantal-v8.2`.

No se ha comenzado la fase 2.6 ni ninguna otra integración. **No se han realizado commits ni push.** Se detiene la ejecución a la espera de revisión y autorización.
