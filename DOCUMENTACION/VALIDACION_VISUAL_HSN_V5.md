# Validación visual y funcional de HSN v5

**Fecha:** 2026-11-26  
**Objeto:** verificar en navegador la publicación v5 de `js/hsn-catalogo.js` sin modificar los datos publicados.  
**Resultado general:** **COMPLETADA sin fallos de la aplicación**. Las pruebas se han ejecutado realmente sobre la URL local del proyecto; no se declararon como superadas pruebas no ejecutadas.

- SHA256 v5 publicado: `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766`
- SHA256 backup v4: `CA7F545660E064B0EB28361E6DF58472A53E6736EB34CBAF73C347B052606E45`
- SHA256 `.env`: `178159053EB1FF0BA021EFFB71EA4011EB5AAC454FAFA16AE2ABC8FA97A92DAE`
- Validador `validar_enriquecimiento_v5.py` reejecutado: **0 fallos** en sus seis secciones.

---

## 1. Entorno de pruebas

| Elemento | Valor |
|---|---|
| Aplicación | PWA estática DanTal / MiEntrenamiento |
| Servidor real | `python -m http.server 8899 --bind 127.0.0.1 --directory "C:\Users\talaso\Desktop\Proyectos open code\MiEntrenamiento"` (PID 15488) |
| URL de prueba | `http://127.0.0.1:8899/#nutricion/suplementos` — **no se usó `about:blank`** |
| Respuesta del servidor | HTTP 200, título `DanTal · Entrenamiento y nutrición` |
| Catálogo servido | `js/hsn-catalogo.js` con `"version":5`, 11.262.131 caracteres UTF-8 |
| Navegador usado | Google Chrome local v157.0.8103.79 en modo headless, controlado por CDP (`websocket-client` 1.9.0) |
| Perfil de pruebas | `C:\Users\talaso\AppData\Local\Temp\opencode\capturas_v5\perfil-final-v5`, creado limpio para esta validación |
| Puertos descartados | 8765 (colector temporal), 8799 y 8766 (sink temporal), 8900 (copia temporal); 8899 es la raíz real del proyecto |

**Aislamiento de la sesión de prueba.** La app abre en pantalla de acceso porque `modoNube()` está activo con la configuración fija de `js/nube.js`. Para entrar sin crear cuentas ni tocar Supabase se inyectó, **solo en el perfil efímero de Chrome y antes de cargar la app**, un `Page.addScriptToEvaluateOnNewDocument` que:

1. Guarda una sesión ficticia en `localStorage` (`mientrenamiento:nube:sesion`) y un perfil local de administrador de prueba.
2. Guarda un estado mínimo con un plan de prueba, historial vacío y `comidas:{}`.
3. Sustituye `window.fetch` únicamente para las URLs de `xeblpmdrqbaalkkwqaxh.supabase.co`, devolviendo respuestas simuladas (`perfiles`, `datos`, `avisos`, `catalogos`). El tráfico real a Supabase no se produjo.
4. Cuenta las escrituras en `IDBObjectStore.prototype.put` para distinguir una importación real de una lectura desde caché.

No se modificó ningún archivo de la aplicación para hacer estas pruebas.

---

## 2. Problema anterior de Chrome y solución

**Fallo reproducido:** el navegador integrado de OpenCode falla al crear el tab con `ERR_FAILED (-2) loading 'about:blank'`. Los tabs quedaban en `about:blank` con `loadError: "page_crashed"`; `navigate` devolvía `Chromium command Page.enable failed: target closed while handling command`. Cerrar y reabrir pestañas no lo resolvió. Se reprodució de nuevo en esta sesión tras limpiar los 10 tabs existentes.

**Diagnóstico:** el fallo está en el mecanismo de apertura del navegador integrado, no en la URL ni en el servidor: `fetch` a `http://127.0.0.1:8899/` devolvió HTTP 200 y el propio Chrome local abrió esa misma URL real correctamente.

**Solución aplicada a las pruebas:** usar Chrome local headless + CDP directo, sin chromedriver (los disponibles en caché son anteriores a la versión de Chrome). No se ha podido reparar el navegador integrado desde el ámbito de esta tarea; se documenta como incidencia de entorno en el apartado 9.

---

## 3. Pruebas realizadas en escritorio (1440 × 900)

| Prueba | Resultado |
|---|---|
| Carga de la app en la URL real | Superada. `readyState=complete`, título correcto, `body.dataset.vista=nutricion`, navegación visible y pestaña `Nutrición` activa. |
| Indicador de la vista de suplementos | Superada. `971 ficha(s) en este dispositivo · IndexedDB mientrenamiento v2 · sincronización desactivada`. |
| Navegación desde Hoy | Superada. `#hoy` → vista `inicio`; clic en `.nav a[data-v="nutricion"]` → vista `nutricion`; enlace `#nutricion/suplementos` presente; clic → `#nutricion/suplementos` con tarjetas cargadas. |
| Marcas, productos y variantes | Superada. 971 tarjetas: 966 HSN + 5 ejemplos semilla. Filtro `Catálogo HSN` → 966 tarjetas, todas con clase `sup-tarjeta-hsn`. Filtro de marca `SportSeries` → 86 tarjetas, todas HSN. |
| Fichas de producto y variante | Superada. Ficha de la base `hsn-base:sport-series:evowhey-protein` abre el modal con variantes declaradas, trazabilidad, SKU y EAN; desde ella se abre la ficha de la variante `16689` (`Evowhey protein 2Kg Vainilla`). |
| Macros por 100 g y por ración | Superada en la ficha de variante: presentes `Por 100 g`, `Por ración`, servicios declarados y valores de aminoácidos en gramos por 100 g. La ficha de base no muestra tabla de macros porque la base no declara composición; es el comportamiento esperado. |
| Servicios declarados | Superada. Presente en las fichas de base y variante. |
| Advertencias | Superada. La ficha de variante muestra avisos con `⚠️`, incluida la nota de enriquecimiento con lote y fecha de consulta. |
| Aminoácidos y componentes existentes | Superada. Lista de componentes con `Ácido aspártico 8,8 g`, `Alanina 4,2 g`, `Leucina 8,8 g`, etc., sin valores inventados. |
| Alérgenos originales | Superada. La ficha muestra el bloque `Ingredientes y alérgenos` con los 14 alérgenos en estado `Sin datos`. El marcador original `??????????????` no se convirtió en «no contiene» ni se infirieron alérgenos. |
| Búsqueda | Superada. `Evowhey` → 6 resultados (incluye `Evowhey & oats`, `Evowhey protein`, `Evowhey protein sin edulcorantes`); `zzzz-no-existe` → `Sin resultados.`; al vaciar se restauran las 971 tarjetas. |
| Filtros | Superada. Chip `Catálogo HSN`, marca `SportSeries`, búsqueda y sus combinaciones responden correctamente. |
| 14 variantes sin tabla | Superada en UI. La ficha de `Evobasic whey` (uno de los 14 Packs) muestra `Sin macros declarados. No se han inventado ceros.` y no muestra cabecera `Por 100 g`. |
| Errores JavaScript | Superada. 0 excepciones `Runtime.exceptionThrown`. |
| Errores de carga de archivos | Superada en la pasada final. 0 `Network.loadingFailed`. Únicos mensajes: 4 avisos de deprecación de la meta `apple-mobile-web-app-capable`, no bloqueantes y ajenos a v5. |

---

## 4. Pruebas realizadas en móvil

Emulación CDP: `width=390`, `height=844`, `deviceScaleFactor=2`, `mobile=true`, touch con 5 puntos. Misma URL real y mismo perfil de pruebas.

| Prueba | Resultado |
|---|---|
| Carga y ruta | Superada. Vista `nutricion` en `#nutricion/suplementos`, 971 tarjetas. |
| Adaptación a pantalla | Superada. `innerWidth=390`, `scrollWidth=390`, sin desbordamiento horizontal. |
| Navegación | Superada. Barra `.nav` visible; buscador visible con ancho 272 px. |
| Fichas en móvil | Superada. Se abre la ficha de `100% Whey protein concentrate` en `<dialog>`; el modal no provoca desbordamiento horizontal. |
| Desplazamiento | Superada. Se desplazó la lista y se capturó el estado scrolled sin anomalías de layout detectables por geometría/DOM. |

**Limitación honesta:** el modelo que redacta este informe no puede inspeccionar visualmente las imágenes PNG (`this model does not support image input`). La verificación visual se ha hecho mediante DOM, clases, estados de filtros, geometría (`scrollWidth`, `getBoundingClientRect`) y capturas guardadas para revisión humana. Por eso no se afirma que una persona haya revisado las capturas.

---

## 5. Capturas de pantalla

Directorio: `C:\Users\talaso\AppData\Local\Temp\opencode\capturas_v5\`

| Archivo | Contenido | Bytes |
|---|---|---|
| `01-escritorio-carga.png` | Escritorio: catálogo HSN cargado | 168.532 |
| `02-escritorio-ficha-base.png` | Escritorio: ficha de base `evowhey-protein` | 104.730 |
| `03-escritorio-ficha-variante-16689.png` | Escritorio: ficha de la variante 16689 con macros y aminoácidos | 82.539 |
| `04-escritorio-pack-sin-tabla.png` | Escritorio: Pack sin tabla nutricional | 103.717 |
| `05-movil-suplementos.png` | Móvil: vista de suplementos | 187.423 |
| `05b-movil-suplementos-scroll.png` | Móvil: lista desplazada | 232.894 |
| `06-movil-ficha-whey.png` | Móvil: ficha de whey en modal | 218.729 |

---

## 6. Pruebas funcionales del catálogo

- `js/hsn-catalogo.js` servido con versión 5, fecha de importación `2026-11-25`, 966 bases y 2.546 variantes.
- Primera importación en perfil limpio: informe `{ok:true, version:5, nuevos:3512, actualizados:0, sinCambios:0, descatalogados:0, totalBases:966, totalVariantes:2546}` y 3.519 escrituras en IndexedDB.
- Registro de control: `__control_importacion_hsn_v1__` con `estado=completo` y `version=5`.
- Índice local tras la importación: 3.519 filas = 966 bases + 2.546 variantes + registros de control/semilla; 0 fichas propias; **0 duplicados** (el store usa `keyPath: id`).
- Los 7 IDs prioritarios (`16905`, `16689`, `16735`, `16736`, `16750`, `19927`, `21708`) se abrieron/verificaron como variantes con macros, ración, aminoácidos y avisos; el validador estático confirma sus 18 aminoácidos.
- Comprobación estática complementaria sobre el catálogo publicado: **0 variantes de los 14 Packs sin tabla tienen `macros100` inventadas**.
- No se sobrescribieron valores nutricionales preexistentes: el validador confirma 13 discrepancias preservadas y 481 tablas añadidas solo donde había evidencia oficial.

---

## 7. Pruebas del importador y caché

- Segunda carga de la app en el **mismo perfil**: `escriturasIDBTrasRecarga = 0`; el contenido de IndexedDB es idéntico (3.519 filas, control v5).
- Llamada directa al módulo real mediante `import('/js/suplementos-idb.js')` → `importarCatalogoHSN()` devolvió el informe con **`desdeCache: true`**, sin nuevas escrituras (`escriturasTrasSegundaLlamada = 0`).
- La rama de caché es la prevista en `suplementos-idb.js` (`controlPrevio.version === HSN_CATALOGO.version`). El validador estático confirma además que un control v4 **no** entra en `desdeCache` y propaga la v5, y que la `huella()` excluye campos volátiles (`actualizado`, `creado`, `favorito`, `historial`, `version`, `pendienteVerificacion`).
- Favoritos e historial del perfil de prueba: `favoritos = null`, `historial = 0` antes y después de las dos importaciones. No se duplicaron ni alteraron.
- Diario: las `comidas` del perfil quedaron vacías (`{}`); no se añadió ninguna toma durante las pruebas (no se pulsó `＋ Tomar` ni `＋ Añadir toma al diario`). Los snapshots del Diario se validaron estáticamente en el apartado E del validador.
- No se pulsó `↻ Actualizar catálogo HSN` (`forzar:true`) durante las pruebas de caché.

---

## 8. Errores encontrados

**Errores de la aplicación: ninguno en la pasada final.**

Incidencias del entorno/arnés detectadas y resueltas sin tocar la app:

1. **Navegador integrado:** `ERR_FAILED (-2) loading 'about:blank'` y `page_crashed`. No se resolvió dentro de OpenCode; se sustituyó por Chrome local + CDP.
2. **Pantalla de login:** bloqueo esperado por `modoNube()`. Se resolvió con sesión ficticia y `fetch` simulado en el perfil efímero, sin cuenta real ni backend.
3. **Excepción transitoria `Cannot read properties of undefined (reading 'slice')` en `semanaDe`:** procedía del plan mínimo inyectado por el arnés, que no incluía `creado`. Se corrigió el fixture de pruebas; la pasada final tiene 0 excepciones.
4. **`net::ERR_CONNECTION_REFUSED` en `css/estilos.css?v=8.0`:** ocurrió en una pasada intermedia por una recarga del arnés lanzada antes de que terminara la navegación anterior. Esperando a `readyState=complete` antes de recargar, la pasada final tiene 0 fallos de red. No se modificó la app.
5. **Falsos negativos en los encabezados de las fichas:** `innerText` aplica `text-transform: uppercase`; se cambiaron las comprobaciones a `textContent`, que refleja el contenido real. No era un fallo de la UI.
6. **Captura móvil completa rechazada (`Page is too large`)** por la altura de 971 tarjetas. Se sustituyó por capturas de viewport y de lista desplazada.

No hubo que proponer ni aplicar correcciones al código de la aplicación: ningún fallo observado era atribuible a v5.

---

## 9. Incidencias pendientes

1. El navegador integrado de OpenCode sigue sin poder abrir ninguna URL (`about:blank`, `page_crashed`). Para futuras validaciones se recomienda usar Chrome local headless + CDP, como en esta sesión.
2. El agente no puede inspeccionar las PNG directamente; las capturas quedan disponibles para revisión humana.
3. No se han hecho pruebas en dispositivo físico ni con una cuenta real de Supabase, por las restricciones explícitas de la tarea. Tampoco se han realizado importaciones en dispositivos reales.

---

## 10. Archivos modificados

**Dentro del proyecto:** únicamente este informe, `DOCUMENTACION/VALIDACION_VISUAL_HSN_V5.md`.

**Fuera del proyecto** (arnés temporal, no forma parte de la app): `cdp_v5.py`, `explorar_v5.py`, `diag_v5.py`, `validar_ui_v5.py`, `resultado_ui_v5.json` y `capturas_v5\` en `C:\Users\talaso\AppData\Local\Temp\opencode\`.

No se han realizado commits ni push. No se ha introducido funcionalidad nueva. No se ha modificado `js/hsn-catalogo.js` ni ningún otro archivo de la aplicación durante la fase visual.

---

## 11. Confirmación expresa de archivos y sistemas protegidos

Se confirma que permanecen intactos:

- `js/hsn-catalogo.js`: sin cambios desde la publicación v5; SHA256 `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766`.
- Datos nutricionales publicados, `componentes` (12.530 entradas idénticas v4↔v5), `trazabilidadComponentes`, aminoácidos, SKU, EAN e ingredientes.
- Favoritos, historial y snapshots del Diario.
- Supabase: sin acceso real desde las pruebas; no se ejecutó SQL; no se modificaron Edge Functions, RLS ni permisos.
- `.env`: SHA256 `178159053EB1FF0BA021EFFB71EA4011EB5AAC454FAFA16AE2ABC8FA97A92DAE`, idéntico al backup.
- `js/app.js`, `js/nube.js`, `js/suplementos.js`, `js/suplementos-ui.js`, `js/suplementos-idb.js` y demás archivos listados en la sección F del validador: byte-idénticos.
- No se han modificado marcas, productos ni variantes del catálogo; solo se ha leído y verificado su render y su importación local.

---

## Resumen final

- **Pruebas superadas:** carga, navegación Nutrición → suplementos → HSN, marcas/productos/variantes, fichas de base y variante, macros 100 g y ración, servicios, advertencias, aminoácidos, alérgenos originales, búsqueda, filtros, 14 Packs sin datos inventados, escritorio, móvil, v5 cargada, primera importación, segunda importación desde caché, sin duplicados, sin cambios en favoritos/historial/Diario, 0 excepciones JS y 0 fallos de red en la pasada final, validador estático con 0 fallos.
- **Pruebas fallidas:** ninguna correspondiente a la aplicación o a la publicación v5.
- **Incidencias pendientes:** navegador integrado de OpenCode inutilizable; revisión humana de las capturas no realizada por el agente; sin pruebas en dispositivo real/cuenta real (por restricción).
- **Archivos modificados:** solo `DOCUMENTACION/VALIDACION_VISUAL_HSN_V5.md`.
- **Estado general de la publicación v5:** validada y lista; no se requiere corrección de código.
