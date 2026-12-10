# Fase 6 — Consolidación del funcionamiento offline

Cierre funcional (27/11/2026). Sin commits, sin push y sin cambios en Supabase/SQL/Edge Functions/RLS/permisos/.env/migraciones ni en la sincronización en nube. No se modificaron `js/suplementos-idb.js`, `js/nube.js`, los catálogos importados ni los archivos protegidos.

## Alcance

La petición original quedó truncada en «5. ESTADO DE CONEXIÓN — Implementar una indic…». Se interpretó esa sección como **indicador de conexión y actualización segura**, sin ampliar el alcance a otras fases. No se repitieron las auditorías de FASE 5: sus resultados siguen vigentes y sus hashes protegidos se verifican de nuevo al final.

## Cambios funcionales

### `sw.js` — versión `dantal-v8.7`
- **Precarga atómica:** `prepararCache()` abre la caché nueva, descarga los 51 archivos de `ARCHIVOS` con `cache: 'no-store'` y solo la publica si todos responden correctamente. Si falta uno, se borra esa caché y sigue vigente la versión anterior.
- **Actualización controlada:** `install` no llama a `skipWaiting()` cuando ya hay una app en uso; avisa a las ventanas con `dantal:update-disponible`. El worker solo activa la nueva versión cuando la página envía `dantal:actualizar` después de que la persona pulse «Actualizar ahora». En la instalación inicial (sin controlador) sí se activa de inmediato.
- **Limpieza segura:** `activate` borra únicamente cachés que empiezan por `dantal-` y no son la versión activa; nunca toca cachés de otras apps. Se conserva la decisión de no precachear `supabase/catalogo-supermercados.json` (D-8).
- **Red con límite de tiempo:** las peticiones GET del mismo origen usan network-first con `AbortController` de 1800 ms. Si la red falla o tarda, se sirve la copia local (`ignoreSearch`) y, para navegación, `index.html`. No se interceptan peticiones cross-origin (Supabase, Open Food Facts, CDN) ni `sw.js`.
- **Canal SW ↔ página:** mensajes `dantal:update-disponible`, `dantal:actualizar` y `dantal:actualizado`. Se mantiene `notificationclick` sin cambios funcionales.

### `js/app.js`
- **Indicador de conexión:** `CONEXION`, `textoIndicadorConexion()`, `actualizarIndicadorConexion()` y `iniciarConexion()`. El indicador se inserta en la cabecera de `pagina()` y muestra `● En línea`, `⚠ Sin conexión · datos locales` o `↻ Actualizando…`; reacciona a `online`, `offline`, `controllerchange` y al final de `render()`.
- **Actualización segura:** `avisarActualizacion()` muestra el banner `#avisoActualizacion`; `aplicarActualizacion()` oculta el aviso y solo entonces pide `skipWaiting()` al worker en espera (con recarga de respaldo a los 5 s). Si no hay worker en espera, recarga tras una limpieza controlada.
- **Persistencia local:** `guardar()` deduplica escrituras (mismo estado y misma clave guardada ⇒ no escribe), captura errores de `localStorage` con un aviso único, y vuelca el estado en `pagehide` y al ocultar la pestaña. No cambia el formato de los registros ni las claves históricas.
- **Sesión nube sin red:** `restaurarSesionNube()` abre la app con los datos del dispositivo cuando hay sesión guardada pero la validación remota falla por falta de conexión, conservando el perfil local, admin y beta. Al volver la red, `visibilitychange` reanuda la sincronización existente.
- **Registros incompletos del servidor:** `render()`, `programa()` y `ajustes()` envían al asistente (`bienvenida()`) cuando falta `estado.perfil` en lugar de lanzar una excepción o inventar valores.
- **Mensajes de red:** `traducirErrorNube()` y la acción `syncNube` distinguen «Sin conexión. Los datos siguen guardados en este dispositivo» de un error real de datos. `limpiarCopiaGuardada()` solo desregistra el SW de este ámbito y borra cachés `dantal-`.

### `index.html` / `css/estilos.css`
- `?v=8.7` en CSS y módulo principal, banner `#avisoActualizacion` con botón `data-a="actualizarApp"` y estilos `.estado-conexion` / `.aviso-actualizacion` (variantes online, offline y actualizando). El banner no tapa la navegación.

### Archivos modificados
- `sw.js`
- `js/app.js`
- `index.html`
- `css/estilos.css`
- `DOCUMENTACION/FASE_6_CIERRE.md` (este archivo)

## Prueba funcional (perfil aislado, CDP, 127.0.0.1:8899)

`probar_f6.py`: **13/13 comprobaciones OK** (`resultado_f6.json`). Perfil nuevo `perfil-f6-final`, puerto CDP `9292`, UID local `00000000-0000-4000-8000-000000000061`, sesión nube y respuestas Supabase simuladas (sin nube real). Se crearon una caché `dantal-v8.6` y otra `otra-cache` para verificar la limpieza.

1. SW `dantal-v8.7` activo y controlando la página; precarga de 54 entradas en la caché final, incluidos `js/app.js` y `js/informe-nutricion.js`.
2. Al activarse se borró `dantal-v8.6` y se conservó `otra-cache`.
3. Aviso de nueva versión visible con su botón; la activación solo se solicitó al pulsar.
4. Catálogo de suplementos en IndexedDB sin red: 3517 registros, 966 bases HSN, base `mientrenamiento` v2, sin sincronización nube.
5. Indicador `⚠ Sin conexión · datos locales` con `navigator.onLine === false` y `● En línea` al recuperar la red.
6. 11/11 rutas principales sin red y sin pantalla de acceso ni errores: `#hoy`, `#programa`, `#ejercicios`, `#carrera`, `#nutricion`, `#nutricion/informe`, `#nutricion/suplementos`, `#nutricion/escaner`, `#seguimiento`, `#ajustes`, `#ajustes/datos`.
7. Un vaso de agua registrado offline se conserva tras cerrar y reabrir con la red todavía cortada (0 → 1 → 1).
8. Dos eventos consecutivos de `visibilitychange` sin cambios de estado producen **0** escrituras locales.
9. La sincronización manual offline responde «Sin conexión. Los datos siguen guardados en este dispositivo», no un error de datos.
10. Tras actualizar, el SW sigue activo, la caché `dantal-v8.7` tiene 54 entradas, `otra-cache` permanece y el vaso registrado sigue ahí.
11. Sin excepciones JavaScript propias. Solo se registran `net::ERR_INTERNET_DISCONNECTED` de recursos externos durante la simulación offline (GIFs/CDN y peticiones nube simuladas), que no rompen la navegación local.
12. Captura de evidencia: `capturas_f6/f6-offline-nutricion.png`.

### Hashes protegidos verificados
- `js/hsn-catalogo.js`: `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766`
- `js/alimentos.js`: `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810`

## Decisiones

- No se añadieron librerías, herramientas de compilación, motores ni catálogos paralelos. Se reutilizan el SW, IndexedDB, localStorage y el backend Supabase existente.
- No se tocaron SQL, RLS, migraciones, `.env`, Edge Functions ni `js/nube.js`. La sincronización en nube sigue siendo la misma; solo se mejora su mensaje cuando no hay red.
- No hubo migraciones destructivas: no se borraron favoritos, historial, catálogos ni configuraciones; el catálogo HSN sigue marcando descatalogados sin eliminarlos.
- Los datos desconocidos siguen sin convertirse en ceros. Base y variante continúan ligadas por `productoBaseId`; GTIN/EAN solo para búsqueda/comparación, SKU como interno, alias sin duplicar y combinado solo con datos comparables.
- La decisión D-8 se mantiene: el JSON de supermercados no entra en el precache sin aprobación separada; sigue disponible tras la primera carga online desde su caché/IndexedDB.

## Funcionalidades que siguen requiriendo Internet

Sincronización con Supabase, coach LLM con clave externa, consultas a Open Food Facts, GIFs de CDN, vídeos de YouTube y la primera carga del catálogo de supermercados. Sin red degradan sin mostrar errores como si fueran datos locales corruptos; el resto de áreas (entrenamiento, ejercicios, carrera, nutrición, diario, informes, catálogos, objetivos y evolución) funcionan con los datos guardados.

## Estado final

FASE 6 cerrada: navegación y áreas principales operativas sin red, persistencia local reforzada, actualización controlada por la persona e indicador de conexión. Sin commits ni push (Git no está instalado en este entorno). Los archivos protegidos conservan sus hashes y no se modificó ningún archivo de Supabase/SQL/RLS/.env.
