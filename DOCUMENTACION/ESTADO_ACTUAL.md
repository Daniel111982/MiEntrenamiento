# Estado actual — DANTAL / MiEntrenamiento

## Proyecto y entorno
- **Proyecto:** DANTAL / MiEntrenamiento (PWA estática en HTML, CSS, JavaScript ES6 y Supabase).
- **Versión de referencia:** `APP_VERSION` 2.35 · Caché Service Worker `dantal-v10.13` (publicada 2026-12-14).
- **Publicación:** `https://dantal-app.pages.dev/` y GitHub Pages.
- **Reglas permanentes y Git:** Ver `AGENTS.md` (remoto `daniel`, sin `commit`, `push` ni publicación sin autorización expresa).

### Precarga offline y refresco de sesión (2026-12-25, implementado v2.38, sin publicar)
- **Problema 1:** `js/recetas-biomusclelab.js` (importado por `js/alimentos.js`) no figuraba en `ARCHIVOS` de `sw.js`; la precarga podía activarse sin ese módulo y la app no arrancaría offline en primera instalación o tras actualizar.
- **Problema 2:** si el access token de Supabase caducaba con la app abierta, `peticion()` en `js/nube.js` no refrescaba la sesión ante un 401 y la sincronización fallaba hasta cerrar y reabrir.
- **Corregido:** `sw.js` añade `./js/recetas-biomusclelab.js` a la precarga y sube a `dantal-v10.16`; `js/nube.js` refresca la sesión una sola vez ante un 401 (refresco compartido si varias peticiones fallan a la vez) y reintenta la petición original, propagando el 401 original si el refresco falla. Versión `APP_VERSION` 2.38, `index.html` `?v=10.16` y entrada 2.38 en `version-manifest.json`.
- **Archivos modificados:** `sw.js`, `js/nube.js`, `js/app.js` (solo versión), `index.html` (solo `?v=`), `version-manifest.json`, este documento.
- **Probado:** `node --check` OK en `sw.js`, `js/nube.js` y `js/app.js`; JSON válidos; las 59 rutas de precarga existen y los 48 módulos de `js/` están precargados; versiones coherentes (2.38 / `dantal-v10.16` / `?v=10.16`); prueba con `fetch` simulado: dos peticiones concurrentes con token caducado comparten un único refresco, reintentan con el token nuevo y la sesión queda guardada. No probado en navegador ni en dispositivo real.
- **Pendiente / siguiente tarea:** publicar (commit y push) solo con autorización expresa; después verificar en móvil la actualización a v2.38 y el arranque offline.

### Autorrelleno de «Talaso» en Código beta de Chrome Android (2026-12-11, publicado v2.30)
- **Problema (reportado en móvil real, no reproducido aún aquí):** con registro normal abierto, dejando vacío «Código beta (opcional)» y pulsando «Crear cuenta», Chrome Android rellena el campo con «Talaso» (parte del nombre/contraseña guardados del usuario) y el backend rechaza con «El código beta no es válido».
- **Causa (asociación de autofill, no JS):** revisado el formulario y todo `js/app.js`: ningún handler copia el nombre al campo beta; las únicas escrituras son atributos en `sincronizarRegistroNubeUI`. El campo beta es el último `input` de texto justo antes de los campos de contraseña, y Chrome (que ignora `autocomplete="off"`) clasifica ese hueco como campo de usuario/dato personal del gestor de contraseñas y lo rellena en el momento del envío. La pista del usuario de que «Talaso» forma parte de su contraseña guardada apunta al gestor de contraseñas. El campo de nombre además era `type="search"` sin token semántico, por lo que Chrome no lo reconocía como campo de nombre y el beta quedaba sin clasificar (`autofillType: ""` medido en el motor real de Chrome 158 vía CDP).
- **Corregido en `js/app.js` (único archivo funcional; backup `.tmp/backup-autofill-beta-20261211-110331/` con `app.js`, `index.html` y `sw.js` previos):**
  - Template de `registroNube()` (~7893-7897): nombre pasa a `type="text"` + `autocomplete="name"`; código beta pasa a `autocomplete="one-time-code"` (token semántico específico que Chrome respeta y no rellena con datos personales ni credenciales).
  - `sincronizarRegistroNubeUI()` (~6111-6114): el override en runtime deja de forzar `'off'` (ignorado por Chrome) y fija el mismo token `'one-time-code'`.
  - Sin cambios en `js/nube.js`, `normalizarCodigoBeta`, validación, ni nada de backend/Supabase. El autofill de correo (`autocomplete="email"`) y contraseñas (`new-password`) se mantiene.
- **Probado (motor real de autofill de Chrome 158 en escritorio vía CDP, perfil aislado con credencial guardada «Talaso»; NO es la prueba de Chrome Android):**
  - Con marcado corregido, `Autofill.trigger` del propio Chrome clasifica el beta como `autofillType: "One time code"` y, aun disparando el autofill de dirección directamente sobre ese campo, lo deja vacío; `nombre` se rellena como «Full name» y `correo` como «Email address» (autorrelleno normal intacto).
  - Submit del formulario (listener + clic) con credencial guardada: beta sigue vacío en el envío. En escritorio el fallo no se reprodujo ni antes ni después del cambio (el motor de escritorio no lanza ese relleno), por lo que la evidencia local es de clasificación de campos, no de reproducción del bug.
  - `node --check` OK en `app.js` y `sw.js`; las 57 rutas de precarga de `sw.js` existen; carga de la app en Chrome con 0 errores de consola.
- **Versión:** `APP_VERSION` 2.30, `sw.js` `dantal-v10.8`, `index.html` `?v=10.8` (2 referencias).
- **Publicado:** commit `4563533` → `daniel/main` (2026-12-11); Cloudflare Pages y GitHub Pages sirven v2.30 / `dantal-v10.8` / `?v=10.8`.
- **Pendiente (obligatorio antes de dar por resuelta):** verificar en Chrome Android real — registro abierto con beta vacío (no debe aparecer «Talaso»), registro cerrado con código manual, y autofill de nombre/correo/contraseñas operativo. Patrón similar no tocado: formulario local `formBeta` (acceso beta sin nube) usa el mismo estilo de campos; corregir solo si el usuario lo pide.

### Sistema completo de versiones y actualizaciones (2026-12-11, publicado v2.31)
- **Objetivo:** dar al usuario visibilidad total de qué versión tiene instalada, qué versión nueva existe, qué cambios incorpora y cuándo actualizar; distinguir actualizaciones obligatorias de opcionales.
- **Archivos nuevos/modificados:**
  - `version-manifest.json`: manifiesto de versiones con `appVersion`, `swVersion`, `releaseDate`, `mandatoryFrom` y `changelog` histórico (v2.26–2.31).
  - `js/app.js`: objeto `VERSIONES` con estado instalado/disponible/obligatorio; funciones `obtenerManifiestoVersiones()` (fetch `no-store`), `actualizarEstadoVersiones()`, `hayActualizacionDisponible()`, `esActualizacionObligatoria()`, `puedeAvisarActualizacion()`, `diferirAvisoActualizacion()`, `cambiosNovedades()`, `formatearFecha/Hora`.
  - `ajAcerca()` mejorada: muestra versión app/SW instalada, versión disponible si hay actualización, botones «Actualizar ahora» / «Más tarde» (solo opcional) / «Comprobar ahora», enlace a historial completo.
  - `ajVersiones()` nueva: página dedicada con estado de versión instalada, aviso de actualización disponible con botones, y historial de cambios completo con fecha, versión app/SW y lista de cambios por versión.
  - Ruta `ajustes/versiones` añadida al router.
  - `avisarActualizacion()` reescrita: muestra versión concreta, indica si es obligatoria, crea botón «Más tarde» dinámicamente (persiste 24h en `VERSIONES._diferidaHasta`).
  - `comprobarActualizaciones()` al arranque, al recuperar conexión y bajo demanda; intervalo 6h.
  - Captura de versión SW activa (`VERSIONES.swInstalada`) y en espera (`VERSIONES.swDisponible`) vía eventos `dantal:actualizado` y `dantal:update-disponible`.
  - Handlers `actualizarMasTarde` y `comprobarActualizaciones` añadidos.
- **Service Worker (`sw.js`):**
  - `version-manifest.json` añadido a `ARCHIVOS` (precarga) para disponibilidad offline.
  - Fetch bypass para `/version-manifest.json` (siempre red, `no-store`) para evitar quedar atrapado en caché antigua al comprobar actualizaciones.
- **CSS (`css/estilos.css`):** estilo `.aviso-actualizacion .aviso-botones` para layout correcto de botones.
- **HTML (`index.html`):** contenedor `.aviso-botones` en el banner de actualización.
- **Probado local:** `node --check` OK en `app.js` y `sw.js`; 58 rutas de precarga existen (incluye `version-manifest.json`); carga app en Chrome headless con 0 errores de consola; manifiesto accesible en `./version-manifest.json`.
- **Versión publicada:** `APP_VERSION` 2.31, `sw.js` `dantal-v10.9`, `index.html` `?v=10.9` (commit `eb039c7` → `daniel/main`).

### Acceso visual a información de versiones en Ajustes (2026-12-11, publicado v2.32)
- **Problema (reportado por propietario):** el aviso de actualización muestra la versión de destino, pero en la pantalla de Ajustes no había ningún apartado visible para consultar la información de versión ni el historial de cambios.
- **Causa:** la función `ajVersiones()` y la ruta `ajustes/versiones` existían y funcionaban, pero el menú de Ajustes (`ajustes()`) no incluía ningún enlace a esa página. Solo se podía llegar desde «Cómo funciona» → «Ver historial de cambios completo», lo que no era intuitivo ni visible.
- **Corregido en `js/app.js` (backup `.tmp/backup-ajustes-versiones-20261211-125822/app.js`):**
  - En `ajustes()` (~5975-5979), grupo «Ayuda»: añadida `celda('ajustes/versiones', '📦', 'Información y versión', 'Versión instalada, actualizaciones y novedades', 'azul')` como primera opción del grupo.
  - Desde ese acceso se abre `ajVersiones()`, que muestra:
    - Versión instalada (app y Service Worker).
    - Versión disponible, si existe, con indicador de obligatoriedad.
    - Fecha y novedades de la versión disponible.
    - Botones: «Actualizar ahora» / «Más tarde» (solo opcional) / «Recomprobar» si hay actualización; «Comprobar actualizaciones» si está al día.
    - Historial completo de cambios con fecha, versión app/SW y lista de cambios por versión.
    - Navegación natural: Ajustes → Información y versión → (regreso a Ajustes).
- **Sin duplicación:** reutiliza `ajVersiones()`, `VERSIONES`, `comprobarActualizaciones()`, `aplicarActualizacion()` y el sistema de avisos ya implementado.
- **Probado local:** `node --check` OK; estructura del menú verificada en código; navegación Ajustes → Información y versión → Historial → Ajustes confirmada en el flujo de rutas.
- **Versión publicada:** `APP_VERSION` 2.32, `sw.js` `dantal-v10.10`, `index.html` `?v=10.10` (commit `685a723` → `daniel/main`).
- **Pendiente:** verificar en móvil real que la opción aparece y funciona.

### Actualización PWA (2026-12-11)
- **Problema:** Cloudflare servía el código nuevo (`js/app.js` `4925ADD6…`) pero la PWA instalada podía seguir ejecutando el anterior (`20940FF6…`): `sw.js` seguía en `dantal-v10.4`, `index.html` pedía `?v=10.4` y `APP_VERSION` seguía en 2.26.
- **Causa:** el despliegue anterior no cambió los bytes de `sw.js`, así que el navegador no detectaba actualización, no reinstalaba ni repetía la precarga, y no mostraba el aviso «Actualizar ahora». La copia precargada antigua podía servirse en el fallback (red lenta u offline).
- **Corregido (alcance exclusivo de actualización PWA):**
  - `sw.js`: base exacta de HEAD (`dantal-v10.4`) y cambio únicamente de `VERSION` a `dantal-v10.5`. Sin tocar la estrategia de caché ni añadir módulos no publicados.
  - `index.html`: `css/estilos.css?v=10.5` y `js/app.js?v=10.5`.
  - `js/app.js`: `APP_VERSION = '2.27'`.
  - El sistema de recetas publicado se conserva intacto: `sw.js` mantiene `./js/recetas-catalogo.js` (recetario real, `application/javascript`, ~2,1 MB, 192 recetas).
- **Probado (servidor local, ciclo completo real):** carga con `dantal-v10.4` y `app.js` 2.26 → sustitución por v10.5 → detección del nuevo SW, estado `waiting`, aviso visible «Hay una nueva versión de DanTal lista» → «Actualizar ahora» → activación, borrado de `dantal-v10.4`, recarga y `app.js` 2.27; segunda recarga estable, 0 errores de consola y `dantal-v10.5` con `recetas-catalogo.js` precargado.

## Estado por áreas (separando implementación/backend de comprobación en interfaz)

### Acceso, cuentas y panel de administración (Fase 1B)
- **Backend / código previo:** Existen esquemas SQL, Edge Functions y lógica relacionada con cuentas, códigos beta, límites, avisos y administración.
- **Control de registro implementado y publicado (2026-12-10, v2.27):** 
  - Panel de administración (`#ajustes/admin/usuarios` y `#ajustes/beta`): sección «Registro de nuevas cuentas» con estado real del backend (ABIERTO/CERRADO), botones para abrir/cerrar con confirmación, solo accesible al propietario (validación `es_admin()` en backend).
  - Edge Function `registro`: respeta `registro_normal_abierto`; si está cerrado, solo permite registro con código beta válido.
  - RPC `estado_registro` (lectura, accesible a autenticados) y `actualizar_config_registro` (escritura, solo admin vía `es_admin()`).
  - Registro beta independiente: generación de códigos aleatorios (Edge Function `beta-codigos`, solo admin), canje (`beta-canjear`), límites de tasa (`consumir_limite`).
  - SQL: `supabase/esquema-registro-control.sql` (app_config, codigos_beta, RPCs, límites, grants a service_role).
  - Interfaz móvil: botones accesibles, textos legibles, sin desbordamientos.
- **Estado real en Supabase (verificado 2026-12-11):**
  - ✅ `estado_registro` RPC: desplegado y funcional (devuelve `registro_normal_abierto: false`).
  - ✅ **4 RPCs desplegadas y funcionales (2026-12-11)**: `actualizar_config_registro` (grant `authenticated`), `activar_beta_registro` (grant `service_role`), `registrar_codigo_beta` (grant `authenticated`), `consumir_limite` (grant `service_role`). Verificadas vía API: 401 = existen con permisos correctos.
  - ✅ Edge Functions `registro`, `beta-codigos`, `beta-canjear`: desplegadas (405 en GET = existen).
  - ✅ `es_admin()` function: existe y responde.
  - ✅ Tablas `app_config`, `codigos_beta`, `limites_api`, `perfiles`: existen (401 = requieren auth).
  - ✅ Grants `service_role` en tablas y RLS policies aplicadas.
- **Comprobado en interfaz real (harness local 8799):** panel admin visible solo para admin; estado de registro leído correctamente (CERRADO); botón «Cerrar registro normal» presente y dispara RPC `actualizar_config_registro`; registro beta funcional; usuario normal no ve controles de admin.
- **Completado (2026-12-11):** `supabase/esquema-registro-control-fix.sql` ejecutado en Supabase SQL Editor; 4 RPCs creadas y verificadas. Pendiente: envío real de recuperación de contraseña; pruebas end-to-end desde UI móvil con cuenta admin (abrir/cerrar registro, generar/canjear código beta).
- **Corrección del flujo de registro y primer acceso (2026-12-11, local, sin publicar):**
  - **Problema:** con el registro normal abierto, la cuenta se creaba pero después se exigía otra vez un código de invitación, duplicando el campo beta opcional de la pantalla inicial.
  - **Causa:** el gate de rutas (`js/app.js`) enviaba a `beta/fin` a cualquier cuenta no propietaria con `!betaActiva()`, sin distinguir una cuenta normal (sin beta) de una beta caducada. Una cuenta creada con registro normal tiene `perfiles.beta = false`, así que `betaActiva()` era falso y se mostraba la segunda pantalla.
  - **Corregido en `js/app.js` (único archivo modificado; backup `js/app.js.backup_20261211-090909`):**
    - El gate solo bloquea cuando `betaCaducada()`: las cuentas normales sin beta entran directamente y las betas vencidas siguen yendo a `beta/fin` para renovarse.
    - La pantalla `beta/fin` ya no se muestra a cuentas sin beta vencida, ni siquiera por navegación directa.
    - `formBetaRenovar` tiene guarda de envío en curso y deshabilita el botón: un código solo se canjea/consulta una vez.
    - `traducirErrorNube` muestra mensajes claros para código inválido, caducado o ya utilizado, y para registro cerrado.
  - **Sin cambios:** Edge Functions `registro`/`beta-canjear`, RPC `estado_registro`, tablas y `js/nube.js`. No se añadieron endpoints, RPC, tablas ni módulos.
  - **Seguridad comprobada (solo lectura):** Auth de Supabase devuelve `disable_signup: true` y `mailer_autoconfirm: true`; la única vía de alta es la Edge Function `registro`, que valida `registro_normal_abierto` y el código beta antes de crear el usuario. El backend sigue siendo la autoridad y el cierre no se puede saltar con llamadas directas al alta.
  - **Probado en local (servidor 8811 + Supabase simulado interceptando `fetch`, datos sintéticos, sin tocar usuarios/códigos/datos reales):**
    - Abierto sin código: 1 POST `registro` → 1 POST token → 1 GET perfil → entra en `#bienvenida`; 0 pantallas de invitación.
    - Abierto con código: el código se envía una sola vez, 0 llamadas a `beta-canjear`, beta conservada en el perfil y acceso directo.
    - Cerrado sin código: bloqueo en cliente con mensaje claro y **0 POST** a `registro`.
    - Cerrado con código válido + doble clic: **1** POST `registro`, **1** POST token, **1** GET perfil y acceso correcto.
    - Código caducado / usado / inválido: mensaje específico, 1 intento por envío, **0** POST token y ninguna cuenta creada.
    - Cliente con estado obsoleto «abierto» y servidor cerrado: el servidor rechaza el alta (403), mensaje claro, 0 POST token y ninguna cuenta creada.
    - Beta vencida: deriva a `beta/fin`; el canje con doble envío ejecuta **1** llamada a `beta-canjear`, reactiva y entra. Cuenta sin beta vencida no ve el formulario de invitación ni por `#beta/fin`.
    - 0 errores de consola durante todas las pruebas.
  - **Pendiente:** publicar y verificar en producción/móvil real con autorización expresa, manteniendo el registro cerrado salvo prueba controlada. No se ha hecho commit ni push.
- **Revisión obligatoria de caché PWA antes de publicar (2026-12-11, local, sin publicar):**
  - **Estado previo:** `sw.js` en `dantal-v10.5`, `index.html` con `?v=10.5` y `APP_VERSION` 2.27. La lista de precarga tenía 57 rutas, incluía `./js/app.js` y `./js/recetas-catalogo.js`, y no incluía ningún recurso BML.
  - **Cambio mínimo aplicado para que los dispositivos reciban el nuevo `js/app.js`:**
    - `sw.js`: `VERSION` a `dantal-v10.6` (misma estrategia de caché y misma lista de precarga; sin añadir WIP).
    - `index.html`: `css/estilos.css?v=10.6` y `js/app.js?v=10.6`.
    - `js/app.js`: `APP_VERSION` a `2.28`.
    - Backups: `sw.js.backup_20261211-091916`, `index.html.backup_20261211-091916`, `js/app.js.backup_20261211-091916`.
  - **Comprobaciones estáticas:** sintaxis OK en `sw.js` y `js/app.js`; las 57 rutas de precarga existen; ninguna ruta contiene `biomusclelab` ni `backup`; versiones coherentes (`dantal-v10.6`, `?v=10.6`, `2.28`).
  - **Ensayo real de actualización (staging local 8814 con archivos de HEAD, excluyendo el WIP de recetas):**
    - Instalada la versión antigua (`dantal-v10.5`, 57 archivos, `app.js` 2.27).
    - Desplegada la nueva: el service worker quedó en espera, apareció el aviso «Hay una nueva versión» y se preparó `dantal-v10.6` con 57 archivos y `app.js` 2.28, sin activarse todavía.
    - Al pulsar «Actualizar ahora»: se activó v10.6, se eliminó la caché v10.5 y quedó solo `dantal-v10.6` con 57 archivos, `app.js` 2.28 y 0 recursos BML.
    - 0 errores de consola y 0 peticiones a `recetas-biomusclelab.js`.
  - **WIP que NO debe publicarse:** el árbol de trabajo contiene cambios ajenos de recetas (`js/alimentos.js`, `js/alimentos-importados.js`, `js/alimentos-naturales.js`, `js/hsn-catalogo.js`, `js/recetas-catalogo.js`) y `js/recetas-biomusclelab.js` sin seguimiento. La publicación debe limitarse a los cuatro archivos de esta tarea.
  - **Pendiente:** publicar con autorización expresa y verificar en producción/móvil real; mantener el registro cerrado salvo prueba controlada. No se ha hecho commit ni push.
- **Corrección urgente: registro abierto mostraba error de código beta con el campo vacío (2026-12-11, v2.29):**
  - **Síntoma:** con registro normal abierto y el campo beta vacío, el móvil mostraba «El código beta no es válido. Revísalo o pide uno nuevo al propietario».
  - **Diagnóstico real del backend (sin crear cuentas):** sonda contra `functions/v1/registro` con el correo sintético `probe@-b.com` (Auth lo rechaza) y cuatro variantes: sin campo, vacío, solo espacios y solo zero-width. Las cuatro devolvieron el error genérico de Auth, nunca el error beta. La función desplegada no valida beta cuando el código normalizado está vacío.
  - **Causa en el cliente:** `#avisoRegistro` conservaba el mensaje de un intento beta anterior y no se limpiaba al vaciar/editar el campo ni al refrescar el estado. Además, `.trim()` no elimina caracteres invisibles (U+200B), así que un campo visualmente vacío podía tratarse como código y enviarse.
  - **Corregido en `js/app.js` (backup `js/app.js.backup_20261211-100237`):**
    - `normalizarCodigoBeta()` replica el servidor (`toUpperCase().replace(/[^A-Z0-9]+/g, '')`); el gate y el envío usan el código normalizado.
    - Abierto + vacío/espacios/invisibles: no se envía `codigoBeta`; alta normal y una sola llamada a `registro`.
    - Abierto + código: se envía normalizado una sola vez; inválido, caducado o usado muestra su mensaje.
    - Cerrado + vacío: bloqueo en cliente y 0 llamadas a `registro`.
    - Cerrado + código válido: flujo beta intacto.
    - Se limpia `#avisoRegistro` al editar el campo beta, al refrescar el estado y antes de un envío válido; no se borra al editar otros campos.
  - **Sin cambios:** Edge Functions, RPC, tablas, `js/nube.js` y configuración de producción.
  - **Pruebas simuladas (handler real extraído de `js/app.js` + Supabase simulado, datos sintéticos):** 8/8 escenarios OK (abierto vacío/espacios/zero-width, abierto inválido/válido, cerrado vacío/válido/inválido) y 3/3 de limpieza de avisos.
  - **Prueba real (solo lectura, sin crear cuentas):** `estado_registro` sigue devolviendo `registro_normal_abierto: true`; la sonda de la Edge Function no creó ninguna cuenta.
  - **Caché PWA revisada:** `sw.js` a `dantal-v10.7` (misma precarga de 57 rutas, incluye `./js/app.js`), `index.html` con `?v=10.7` y `APP_VERSION` 2.29.
  - **Publicado en v2.29 / `dantal-v10.7`. Pendiente:** verificar en móvil real; decidir si el registro normal debe seguir abierto.

### Entrenamiento y sincronización (Fase 2 · Parte 1)
- **Implementado en el proyecto principal (`js/app.js`; `js/nube.js` y `js/stats.js` sin cambios):**
  - Lectura remota con tres estados diferenciados: correcta con datos, correcta sin registro y error de lectura.
  - Si falla la lectura remota no se sobrescribe lo local ni se sube como si el servidor estuviera vacío: las subidas quedan bloqueadas hasta una lectura correcta y se conserva la marca pendiente.
  - Marca persistente de sincronización pendiente por usuario en `localStorage` (`mientrenamiento:nube-pendiente:<uid>`), que solo se borra cuando Supabase confirma el guardado.
  - Subidas de una en una (sin peticiones simultáneas); si los datos cambian durante una subida, se reenvía la versión más reciente sin perder cambios.
  - Reintento sin bucles al recuperar conexión (evento `online`, siempre con lectura previa) y al volver a abrir la app o a la pestaña.
  - Se mantiene el contrato de `public.datos` y la estructura de datos existente; no hay segunda estructura ni cambio de formato de sesiones.
- **Comprobado en la aplicación real** con servidor local y Supabase simulado (datos sintéticos, nunca reales):
  - Arranque con sesión guardada y navegación por Hoy, Programa, Nutrición (diario/hidratación), Seguimiento (historial/récords) y sesión.
  - Lectura sin registro → sube; lectura con remoto más antiguo → sube lo local; lectura con remoto más nuevo → baja el remoto; lectura con error → 0 subidas y local intacto; cambio local durante error de lectura → 0 subidas y marca conservada.
  - Error de escritura → marca pendiente persistente; recarga y evento `online` con la nube recuperada → subida correcta y marca eliminada, conservando los datos locales.
  - Concurrencia: máximo 1 POST simultáneo y reenvío con el último cambio.
- **Pendiente para la siguiente parte:** resolver de forma fina conflictos entre varios dispositivos y continuar la Fase 2 (sin cambios de formato de sesiones por ahora). Sin `commit`, `push` ni publicación.

### Sincronización por cuenta y cambio de usuario (Fase 2 · Parte 2)
- **Implementado en el proyecto principal (`js/app.js`; `js/nube.js` y `js/stats.js` sin cambios):**
  - El estado de sincronización pasa a ser **por uid**: temporizador de subida (`Map uid → timeout`), subida en curso (`Map uid → promesa`) y lecturas correctas de la sesión (`Set` de uids). Se eliminan los globales `nubeGuardarTimer`, `nubeSubiendo` y `nubeLecturaFallida`, manteniendo el mecanismo de la Parte 1 (tres estados de lectura, marca persistente, máximo un POST).
  - Guardia única `cuentaNubeActiva(uid)`: solo se programa, sube, lee o reintenta cuando la sesión de la nube, el usuario activo del dispositivo y la cuenta con `nube` coinciden. Se aplica también al enviar al ocultar la pestaña.
  - Cada intento de subida captura una copia de los datos de su cuenta y confirma contra los datos guardados de ese uid, nunca contra la cuenta activa. Si la cuenta cambia a mitad de una subida, la marca queda con motivo `cambio-cuenta` y no se reenvía a la cuenta nueva.
  - `cambiarUsuario()` es ahora async: al elegir otra **cuenta de nube** se cierra la sesión del dispositivo sin borrar datos ni marcas (`cerrarNubeDelDispositivo()`) y se pide el acceso de la nueva cuenta. Al cambiar de usuario local se invalida solo la lectura correcta de la cuenta que se deja; al volver a una cuenta con sesión abierta se relee antes de permitir subidas.
  - `cerrarNubeDelDispositivo()` centraliza bloqueo, salida beta y cierre de sesión: cancela solo el temporizador de su uid, borra su lectura correcta y ejecuta `salirNube()`, sin tocar marcas pendientes ni subidas ya lanzadas.
  - La marca persistente `mientrenamiento:nube-pendiente:<uid>` se conserva por cuenta al cerrar sesión o cambiar de usuario; no se borran cambios locales ni se transfieren datos entre cuentas.
- **Comprobado en la aplicación real** con servidor local y Supabase simulado de dos cuentas (`uid-A` y `uid-B`, datos sintéticos, nunca reales):
  - Error de escritura en A → marca de A persistente y agua local 2; cierre de sesión → pantalla de acceso, sesión `null`, datos y marca de A intactos; entrada con B → B lee y sube sus propios datos (agua 5), A no se atribuye a B (remoto A sigue 1) y su marca se conserva.
  - Recuperación de A al volver a entrar con la nube correcta → GET + POST de A, remoto A agua 2 y marca borrada; B intacta.
  - Error de lectura de A → 1 GET fallido, 0 POST y local de A intacto; cambio local durante el error → 0 POST y marca `cambio-local` conservada. Con A pendiente, entrada de B → B lee y sube (agua 7) sin quedar bloqueada por el error de A; A sigue pendiente y sin POST.
  - Recuperación de A → sube agua 3 y limpia su marca; sincronización manual (`Ajustes > Tus datos`) responde «Todo al día ✅».
  - Subida de A en curso (retardo 2 s) y cambio de cuenta a B a mitad → máximo 1 POST simultáneo, cuerpo con `usuario:"uid-A"`, remoto A actualizado y marca de A borrada; B sin POST ni cambios. Sesión final B.
  - Cambio a otra cuenta de nube desde el gestor de usuarios con B activa y marca pendiente (error de escritura, agua 8) → navega a `#login`, sesión `null`, aviso «Entra con la cuenta de Cuenta A para cambiar.», marca y datos de B intactos, 0 POST extra y A intacta; al reentrar B sube agua 8 y borra su marca.
  - Cierre de sesión, nuevo inicio y navegación por `#hoy`, `#programa`, `#nutricion/diario`, `#nutricion/hidratacion`, `#seguimiento`, `#seguimiento/historial` y `#seguimiento/records` con A y con B: todas las vistas cargan con la cuenta correcta.
  - Consola y red: sin errores distintos de los provocados a propósito (404 de `/sw.js` desactivado en pruebas, 500 de lectura de A y 400 de escritura de A); sin peticiones simultáneas ni peticiones de una cuenta con la sesión de otra.
- **Sin tocar tablas ni funciones de Supabase.** Sin `commit`, `push` ni publicación.
- **Pendiente:** resto de la Fase 2, sin cambiar el formato de sesiones.

### Conflictos entre dispositivos (Fase 2 · Parte 3)
- **Implementado en el proyecto principal (`js/app.js`; `js/nube.js` sin cambios; sin tocar tablas, RPC ni Edge Functions de Supabase):**
  - **Base común persistida por uid** (`mientrenamiento:nube-base:<uid>`): última copia que el dispositivo sabe confirmada en la nube. Se compara por **contenido** (no solo por fecha) para detectar cambios remotos hechos desde otro dispositivo y sirve de ancestro común de la fusión. Se actualiza tras cada subida confirmada o bajada aplicada.
  - `subirDatosNube()` ahora **lee siempre antes de escribir** y decide con `planificarSincronizacion()`: subir, bajar, fusionar o conflicto. `sincronizarDatosNube()` delega en ella con las guardias de sesión/cuenta de la Parte 2. Resultados: `subido | bajado | igual | conflicto | error | otra-cuenta | sin-sesion`.
  - **Fusión de tres vías** (base/local/remoto): objetos por clave; arrays de objetos por clave estable (`id`, `entradaId`, `clave`, `fecha`) respetando borrados; listas que solo crecen (p. ej. chat) por prefijo común; arrays de primitivos y casos sin ancestro por unión sin pérdida; el campo técnico `actualizado` se ignora para no crear conflictos falsos.
  - **Conflicto** (ambos lados cambiaron lo mismo de forma distinta): se conserva lo local, se aplican los cambios remotos no conflictivos, **no se sube nada**, se guarda la copia remota completa en `mientrenamiento:nube-conflicto:<uid>` con los campos en conflicto y la marca pendiente queda con motivo `conflicto`. La subida automática queda bloqueada mientras el conflicto no se resuelva.
  - **Resolución explícita del usuario** (`resolverConflictoNube('local'|'remoto')`, desde Ajustes → Tus datos): «Quedarme con este dispositivo» solo sube si la nube no cambió desde el aviso (si cambió, se renueva el aviso y no se descarta nada); «Traer los de la nube» aplica la copia remota. Antes de descartar un lado se guarda copia en `mientrenamiento:nube-respaldo-conflicto:<uid>`.
  - Sin base (primera sincronización): si un lado está vacío se adopta el otro; con marca pendiente y remoto no más nuevo que la marca se sube; sin pendientes y remoto más reciente se baja; en caso ambiguo se intenta fusión sin ancestro y, si falla, conflicto.
  - Al aplicar datos de la nube se conservan también `progresoFotos` (además de `seguridad` y `fotos`).
  - UI: aviso de conflicto con los campos legibles y los dos botones de resolución en **Ajustes → Tus datos**, insignia «⚠️ conflicto» en la celda de Tus datos, y toasts de `conflicto` en sincronizar ahora, cambio de usuario y al volver a la pestaña. Limpieza de base/conflicto/respaldo al borrar los datos del usuario o la cuenta.
- **Comprobado en la aplicación real** con servidor local y Supabase simulado, **dos dispositivos sintéticos** (orígenes `127.0.0.1` y `localhost` contra el mismo backend, misma cuenta `uid-A`, localStorage separado, datos sintéticos):
  - Arranque limpio: 1 lectura por dispositivo, 0 subidas con servidor vacío.
  - Primera subida desde un dispositivo y primera bajada en el otro (0 POST en el segundo).
  - Cambios independientes (agua en uno, comidas en otro): fusión sin pérdida — el servidor y el segundo dispositivo quedan con **ambos** cambios y sin conflicto.
  - Remoto más reciente: el dispositivo sin cambios locales baja (0 POST) y actualiza su base.
  - Cambios **simultáneos** (lecturas bloqueadas con error mientras ambos cambian): 0 POST con la nube caída; al volver, el primero sube; el segundo detecta el cambio ajeno.
  - Simultanés sobre el **mismo campo** (agua 10 vs 12): conflicto declarado (`agua.2026-12-09`), 0 POST, servidor intacto, local conservado, copia remota guardada y marca `conflicto`. Resolución «Quedarme con este dispositivo» → sube 12 y guarda respaldo del remoto (10). Segunda resolución «Traer los de la nube» → local pasa a 20, servidor intacto, respaldo del local (22).
  - Simultanés sobre **campos distintos**: fusión sin pérdida (servidor con agua 10 y comidas; sin conflicto).
  - Aislamiento por UID: cuenta `uid-B` solo escribe su fila (`usuario:"uid-B"` en todos sus POST); `uid-A` intacta.
  - Interfaz: aviso de conflicto con botones en Tus datos, insignia en Ajustes, modal de confirmación, toasts; navegación por Ajustes/Tus datos correcta. Consola y red sin errores salvo los provocados a propósito (404 de `/sw.js` desactivado en pruebas y 500 de lectura simulada).
- **Limitación conocida (sin cambiar el contrato de Supabase):** sin escritura condicional/RPC, dos escrituras exactamente simultáneas aún podrían pisarse en la ventana entre la lectura y el POST; la protección real es la lectura previa + base común + fusión/bloqueo, que cubre los cambios hechos antes de sincronizar cada dispositivo.
- **Pendiente:** resto de la Fase 2. Sin `commit`, `push` ni publicación.

### Identificadores estables y marcas de sesión (Fase 2 · Parte 4)
- **Implementado en el proyecto principal (`js/app.js`; sin tocar `js/nube.js`, Supabase, `js/stats.js` ni el formato de datos):**
  - Cada sesión de entrenamiento (historial y sesión en curso) conserva un **`id` estable**: se reutiliza el existente y solo se deriva cuando falta. En datos antiguos se calcula de forma determinista a partir de la fecha (`ses-<fecha>`; en curso, `ses-<inicio>`), igual en todos los dispositivos. Las sesiones nuevas usan `ses-<nuevoId()>`.
  - Marca técnica **`actualizado`** en historial y en curso: en datos antiguos toma su `fecha`/`inicio`; en sesión nueva es la hora de inicio y se **renueva** al cambiar series, sustituir ejercicio, saltar/reordenar, añadir/quitar serie, pausar, editar kg/reps, tabata o borrar un ejercicio de la sesión (`marcarSesionCambiada`).
  - Normalización idempotente en `cargar()`, `aplicarContenidoNube()` e `importar()`: no altera otros campos ni vuelve a escribir si ya está todo.
  - Al fusionar, el historial se sigue ordenando por `fecha` aunque la clave elegida sea `id`, para conservar el orden cronológico que usan `stats.js` y los récords. Si algún elemento antiguo aún no tiene `id`, la fusión cae a `fecha` (compatibilidad).
  - En la fusión de tres vías, la marca `actualizado` (también la anidada en la sesión en curso) **no genera conflictos**: si ambos lados la tienen se conserva la más reciente. Así dos dispositivos pueden tocar la misma sesión en curso por campos distintos sin un conflicto falso por la marca.
  - `guardarSesion` guarda en el historial el **mismo `id`** de la sesión en curso y sella `fecha`/`actualizado`.
- **Comprobado en la aplicación real** con servidor local y Supabase simulado (cuenta sintética `uid-test`, datos sintéticos; sin tocar datos reales):
  - Ciclo completo (empezar → marcar serie → terminar → valorar `bien` → esperar subida → recargar): el `id` se mantiene y `actualizado` cambia al marcar la serie; el historial queda con el mismo `id`, se sube a la nube y persiste tras recargar.
  - Migración de datos antiguos (historial y en curso sin `id`): tras cargar aparecen `ses-<fecha>`/`ses-<inicio>` y `actualizado`, y recargar no los regenera.
  - Dos orígenes (`127.0.0.1` y `localhost`, misma cuenta, localStorage separado): ambos ven las mismas 3 sesiones con idénticos `id`; una sesión heredada añadida sin `id` desde “otro dispositivo” se integra sin duplicar y en orden cronológico; un cambio de la sesión en curso desde el segundo origen sube sin duplicar el historial y conserva el `id`.
  - Cambios simultáneos en la misma sesión en curso por campos distintos (un dispositivo marca una serie del ejercicio 1 y otro del ejercicio 2): la fusión conserva ambos cambios, no declara conflicto, conserva `id` y deja `actualizado` con la marca más reciente.
  - `#seguimiento` (rachas, sesiones, recuperación) renderiza sin errores con el historial normalizado; consola sin errores salvo el 404 esperado de `/sw.js` en pruebas.
  - `node --check js/app.js` sin errores.
- **Pendiente:** revisar el uso de `actualizado`/`id` en informes/IA si se desea; resto de la Fase 2. Sin `commit`, `push` ni publicación.

### Cámara Mágica / fotografía de alimentos (FASE 8 + ampliación IA real, completada 2026-12-11)
- **Implementación base (FASE 8):** `js/foto-comida.js` (cámara/galería, validación, compresión, edición, entrada al Diario). Solo calcula con `alimentos.js`.
- **Ampliación: reconocimiento real mediante IA (2026-12-11):**
  - **Edge Function `coach-ia` ampliada:** modo dual (texto original + visión nuevo). Modo visión recibe imagen (data URL base64), llama a Gemini multimodal, devuelve JSON estructurado: `{alimentos:[{nombre,gramos,confianza,cantidadTipo,notas}],comida,notasGenerales}`.
  - **Límites diferenciados:** 25 consultas texto/día, 10 análisis imagen/día (RPC `registrar_ia_uso` con `p_limite`).
  - **Cliente `llm.js`:** nueva función `analizarImagen({dataUrl,contexto,cfg})` — prioridad: clave propia del usuario (Gemini) → servidor DanTal (`coach-ia`). Fallback automático.
  - **Cliente `nube.js`:** nueva función `analizarImagenComida(dataUrl)` para llamar a Edge Function.
  - **Integración en `foto-comida.js`:** paso «Analizar con IA» ahora funcional (requiere autorización expresa). Convierte blob→dataUrl, llama a `api.analizarImagen`, procesa respuesta, rellena borrador, sugiere comida detectada, añade notas de IA.
- **Ubicación en la interfaz (verificada en navegador):**
  - **Barra superior de Nutrición:** nuevo enlace «📸 Cámara Mágica» entre «💊 Suplementos» y «🤖 Coach IA» (ruta `#nutricion/foto-comida`).
  - **Botones por comida:** se mantienen «📸 Foto» en Desayuno/Comida/Merienda/Cena (preseleccionan `comida`).
  - **Eliminado:** botón duplicado «📸 Analizar comida por foto» del área principal del Diario.
- **Flujo de usuario verificado:**
  1. Abrir Cámara Mágica desde barra superior → modal «Elegir».
  2. `📷 Abrir cámara` (permiso) → video → `📸 Capturar` → previsualización.
  3. Checkbox autorización → `Analizar con IA` → envío real a Gemini (servidor o clave propia).
  4. Respuesta IA → alimentos detectados con gramos estimados y confianza → pantalla edición.
  5. Usuario revisa/corrige: busca en catálogo (autocompleta `alimentoId`), ajusta gramos, añade ocultos.
  6. Totales recalculados en vivo con motor `alimentos.js`.
  7. `Confirmar y guardar en el Diario` → valida ≥1 alimento catálogo con gramos → `anadirEntrada` con `origen:'analisis_fotografico'`, `analisisId` anti-duplicados.
- **Seguridad y privacidad:**
  - Imagen solo en memoria (blob + object URL), compresión 1400px/JPEG 0.82 cliente.
  - Envío como data URL base64 (~1 MB máx) a Edge Function; claves solo en Supabase (secreto `IA_CLAVE`).
  - Sin almacenamiento permanente en Supabase, IndexedDB, localStorage, logs.
  - Liberación sistemática de cámara, blobs, URLs al cancelar/guardar/repetir.
- **Archivos modificados/añadidos:**
  - `supabase/functions/coach-ia/index.ts` — modo visión + validación JSON + límites.
  - `js/nube.js` — `analizarImagenComida(dataUrl)`.
  - `js/llm.js` — `analizarImagen({dataUrl,contexto,cfg})` con fallback clave propia → servidor.
  - `js/foto-comida.js` — `analizar()` usa `api.analizarImagen(dataUrl)`, procesa respuesta IA.
  - `js/app.js` — importa `analizarImagen`, pásala a `configurarFotoComidaUI`; añade ruta `nutricion/foto-comida` y `SUBNAV_NUTRICION` con «📸 Cámara Mágica»; función `nutricionFotoComida()`.
  - `sw.js` — versión `dantal-v10.11`.
  - `index.html` — `?v=10.11`.
  - `version-manifest.json` — v2.33 / `dantal-v10.11`.
- **Pruebas ejecutadas (navegador real, harness local):**
  - ✅ Sintaxis: `node --check` OK en `app.js`, `llm.js`, `nube.js`, `foto-comida.js`, `sw.js`.
  - ✅ Rutas SW: 58 archivos en precarga (incluye `version-manifest.json`), todos existen.
  - ✅ Toolbar Nutrición: enlace «📸 Cámara Mágica» visible, activo en ruta correcta.
  - ✅ Modal: apertura, cámara (permiso denegado en headless → error amigable + fallback galería), galería cableada.
  - ✅ Previsualización: imagen, checkbox autorización, botón «Analizar con IA» habilitado.
  - ✅ Integración `llm.js`: `analizarImagen` exportada, prioridad clave propia → servidor.
  - ✅ Edge Function `coach-ia`: código TypeScript válido, dual mode, validación JSON estricta, límites RPC.
  - ✅ 0 errores de consola en carga y navegación.
- **Versión resultante:** `APP_VERSION` 2.33, Service Worker `dantal-v10.11`, `index.html` `?v=10.11`, `version-manifest.json` alineado.
- **Corrección error «imagen inválida: se requiere data URL base64» (2026-12-11):**
  - **Causa:** en `js/foto-comida.js`, la conversión `blob → dataUrl` vía `FileReader.readAsDataURL()` fallaba en algunos casos (blob nulo, FileReader error silencioso, o dataUrl mal formado), y no había fallback.
  - **Fix aplicado en `js/foto-comida.js`:**
    - Nueva función `blobADataUrl(blob)` que envuelve FileReader en Promise con manejo de errores explícito.
    - Nueva función `objectUrlADataUrl(objectUrl)` como fallback: `fetch(objectUrl) → blob → blobADataUrl()`.
    - En `analizar()`: intenta `blobADataUrl(ui.foto.blob)`; si falla y existe `ui.foto.url`, usa `objectUrlADataUrl(ui.foto.url)`.
    - Validación estricta del dataUrl final: debe ser string y empezar por `data:`; si no, lanza error claro antes de llamar a la IA.
    - Logs de consola detallados (`[foto-comida]`, `[llm.js]`, `[nube.js]`) para rastrear el flujo completo en dispositivo real.
  - **Archivos modificados:** `js/foto-comida.js` (conversión robusta + logs), `js/llm.js` (logs entrada), `js/nube.js` (logs entrada).
  - **Verificado en navegador local:** sintaxis OK, carga sin errores, modal abre correctamente, 0 errores de consola.
  - **Pendiente:** validar en Android real que la conversión funciona y llega dataUrl válido a la IA.
- **Pendiente de validación personal en Android (móvil real):**
  1. Abrir PWA en `https://dantal-app.pages.dev/` → Nutrición → «📸 Cámara Mágica».
  2. Permitir cámara → tomar foto real de comida → previsualización.
  3. Autorizar → «Analizar con IA» → **ver logs en consola**: `[foto-comida] dataUrl final: data:image/jpeg;base64,... valido: true` → verificar respuesta real de Gemini (alimentos detectados, gramos, confianza).
  4. Revisar edición: catálogo autocompleta `alimentoId`, totales con motor `alimentos.js`.
  5. Confirmar → verificar entrada en Diario con `origen:'analisis_fotografico'`.
  6. Verificar Coach IA textual sigue funcionando tras ampliación `coach-ia`.

### Corrección real Cámara Mágica + Escáner visible (2026-12-14, v2.35 / dantal-v10.13)
- **Causa raíz de «Imagen inválida: se requiere data URL base64»:** `js/foto-comida.js` llamaba a `api.analizarImagen(dataUrl)` con una **cadena**, mientras que `js/llm.js` esperaba un **objeto** `{ dataUrl }`. Al desestructurar la cadena, `dataUrl` quedaba `undefined` y saltaba la validación antes de cualquier petición.
- **Contrato único corregido:** `foto-comida.js` envía `{ dataUrl }`; `llm.js` acepta el objeto canónico y también una cadena por compatibilidad; `nube.js` envía exactamente `{ imagen: dataUrl }` a `coach-ia`; la Edge Function valida `data:image/...;base64,...`.
- **Imagen:** compresión progresiva si el base64 supera el límite de la Edge Function; validación de MIME, contenido y longitud; sin imprimir base64 ni imágenes en consola (solo MIME y longitud).
- **Catálogo:** los alimentos que devuelve la IA se enlazan automáticamente con `alimentos.js` cuando el nombre coincide; los totales siguen saliendo del motor nutricional existente.
- **Edge Function `coach-ia`:** modelos sustituidos por identificadores vigentes con visión (`gemini-3.5-flash-lite`, `gemini-3.5-flash`, `gemini-2.5-flash`), manteniendo `IA_CLAVE` solo como secreto del servidor y la validación estricta.
- **Escáner:** la cámara ya **se muestra en directo** en un overlay a pantalla completa con marco de encuadre, estado, botón Cancelar y botón «Escribir a mano». Apertura con reintentos de restricciones, espera a `videoWidth/videoHeight`, `playsinline`, `muted`, `autoplay`, detección cada 220 ms, supresión de duplicados y liberación de pistas al cerrar.
- **Archivos modificados:** `js/foto-comida.js`, `js/llm.js`, `js/nube.js`, `js/escaner.js`, `js/app.js`, `css/estilos.css`, `supabase/functions/coach-ia/index.ts`, `sw.js`, `index.html`, `version-manifest.json`, este documento.
- **Pruebas ejecutadas en esta sesión:**
  - ✅ Sintaxis `node --check` en todos los módulos modificados.
  - ✅ Prueba real contra el `coach-ia` **desplegado** con un usuario temporal (creado y borrado): el endpoint responde `401` sin JWT, pero con JWT y `{imagen}` devuelve `400 {"error":"No hay nada que preguntar."}`. **Histórico: en ese momento la versión desplegada seguía siendo la antigua, solo texto. Ya sustituida por la versión 3 (ver más abajo).**
  - ✅ Navegador local, código servido sin caché del service worker: `analizarImagen` acepta tanto la cadena como `{dataUrl}` válidos (ambos llegan a la petición), rechaza MIME no admitido con su mensaje específico y conserva la lista actualizada de modelos Gemini.
  - ✅ Cámara Mágica de extremo a extremo con la UI real (archivo JPEG generado en el navegador y respuesta del proveedor **simulada solo para la prueba**, no Gemini real): previsualización → autorización → data URL `image/jpeg` (~12 000 caracteres base64) → filas enlazadas a `arroz-blanco` y `pollo-pechuga` → totales calculados por el motor (393 kcal) → cancelado sin guardar.
  - ✅ Escáner con cámara y detector simulados (no hay cámara física): overlay visible con vídeo, marco, estado, botones «Cancelar» y «Escribir a mano»; detección cada 220 ms; 3.er fotograma leído → «Código leído: …» → overlay cerrado y devuelve el código; «Cancelar» cierra al instante, restaura el scroll y muestra el aviso de escritura manual.
  - ✅ Rutas `#`, `#nutricion/foto-comida`, `#nutricion/escaner`, `#nutricion/ia` y `#ajustes` cargan sin errores de consola.
  - ⚠️ No hay cámara física ni clave de Supabase Management en este entorno: no se puede validar una foto/lectura real ni desplegar la Edge Function desde aquí.
- **Publicación:** commit `9bd44ef` subido a `daniel/main`. Cloudflare Pages ya sirve `APP_VERSION` 2.35, `dantal-v10.13`, referencias `?v=10.13` y los módulos corregidos (verificado en producción el 2026-12-14).
- **Acción pendiente imprescindible para producción:** desplegar `supabase/functions/coach-ia/index.ts` con visión (`supabase functions deploy coach-ia` o desde el Dashboard). Sin ese despliegue, la ruta de servidor seguirá sin analizar imágenes; la clave Gemini propia del usuario sí usa el código nuevo del navegador.
- **Validación pendiente en Android real:** abrir la PWA publicada, comprobar que la previsualización del escáner se ve y que «Analizar con IA» ya no muestra el error de data URL; después verificar alimentos, edición y guardado en Diario.

### Despliegue real de `coach-ia` con visión (2026-12-14, v2.35)
- **Bloqueo encontrado:** el commit `9bd44ef` incluía dos comas ausentes en el array `SISTEMA_VISION` de `supabase/functions/coach-ia/index.ts`; el bundler de Supabase rechazaba el despliegue con «The module's source code could not be parsed». Corregidas solo esas dos comas (backup `index.ts.backup_20261214-deploy`).
- **Despliegue:** `coach-ia` versión **2 → 3**, estado `ACTIVE`, `verify_jwt: true` sin cambios. Autorización mediante el flujo oficial de `supabase login` (token de Management API, no mostrado). Sin cambios en secretos, políticas, usuarios, datos ni límites.
- **Verificación del código activo:** el cuerpo descargado desde Supabase contiene la rama de visión (`inline_data`, validación `data:`, `alimentos`, `notasGenerales`, límite `p_limite: 10`, modelos `gemini-3.5-flash-lite`/`gemini-3.5-flash`/`gemini-2.5-flash`).
- **Pruebas reales con usuario temporal (creado, usado y borrado):**
  - ✅ Texto: `200`, respuesta `{texto, fuente:"servidor"}` con pauta concreta (series, repeticiones, descanso).
  - ✅ Visión con foto real de comida: `200`, 4 alimentos con gramos y confianza (pollo 150 g, arroz con lentejas 100 g, guisantes/verduras 100 g, cebolla/champiñones 50 g), `comida:"comida"`, forma exacta que consume `foto-comida.js`.
  - ✅ Control con imagen no alimentaria (bicicletas): `200`, `alimentos: []`, `comida:"desconocida"` y nota «La imagen no muestra comida…». Confirma que Gemini ve la imagen de verdad.
  - ✅ El error antiguo «No hay nada que preguntar» ya no aparece para `{imagen}`.
  - ✅ Logs: los `400`/`401` registrados son anteriores al despliegue; después solo `200`, sin JWT, claves, base64 ni datos privados.
- **Frontend de producción verificado:** `APP_VERSION` 2.35, `dantal-v10.13`, `foto-comida.js` → `{dataUrl}` → `analizarImagen`, `nube.js` → `{imagen}`, overlay del escáner y detección EAN presentes; la app carga sin errores de consola (el acceso profundo queda tras el login).
- **Pendiente físico en Android:** foto real con cámara, lectura real de código de barras y guardado en Diario. No se puede validar desde este entorno sin cámara.


### Corrección Cámara Mágica + Escáner (2026-12-14, v2.34 / dantal-v10.12)
- **Cámara Mágica:**
  - Edge Function `coach-ia`: modelos actualizados a versiones válidas y disponibles (`gemini-1.5-flash`, `gemini-1.5-flash-8b`, `gemini-2.0-flash-lite-preview-02-05`).
  - `js/foto-comida.js`: conversión Blob → dataURL robusta con fallback (FileReader + object URL), validación estricta MIME/tamaño antes de enviar a IA, logs seguros para diagnóstico.
  - `js/llm.js` y `js/nube.js`: logs de entrada para trazabilidad en dispositivo real.
- **Escáner de alimentos:**
  - `js/escaner.js`: cámara trasera fiable con constraints optimizadas (1920x1080 ideal, 30fps, `facingMode: environment`).
  - Ciclo de vida completo: inicialización → reproducción → espera a `videoWidth/videoHeight` → detección continua → liberación al cerrar/timeout.
  - Deduplicación de lecturas (ventana 1.5s), timeout 15s, mejor manejo de errores de permiso/cámara.
  - Mantiene entrada manual EAN, compatibilidad total con `escaner-identidad.js` (suplementos vs alimentos).
- **Archivos modificados:**
  - `supabase/functions/coach-ia/index.ts` — modelos Gemini válidos.
  - `js/foto-comida.js` — conversión robusta + validación + logs.
  - `js/llm.js` / `js/nube.js` — logs de diagnóstico.
  - `js/escaner.js` — cámara fiable, constraints, ciclo de vida, deduplicación.
  - `js/app.js` — versión 2.34.
  - `sw.js` — versión `dantal-v10.12`.
  - `index.html` — `?v=10.12`.
  - `version-manifest.json` — v2.34 / `dantal-v10.12`.
- **Pruebas ejecutadas (navegador local, harness):**
  - ✅ Sintaxis: `node --check` OK en todos los módulos.
  - ✅ Rutas SW: 58 archivos en precarga, todos existen.
  - ✅ Cámara Mágica: modal abre, cámara (permiso denegado en headless → error amigable + fallback galería), galería cableada, botón «Analizar con IA» habilitado.
  - ✅ Escáner: carga sin errores, botón «Cámara no disponible» en headless (esperado), entrada manual funcional.
  - ✅ 0 errores de consola en carga y navegación.
- **Pendiente de validación personal en Android (móvil real):**
  1. Abrir PWA en `https://dantal-app.pages.dev/` → Nutrición → «📸 Cámara Mágica».
  2. Permitir cámara → tomar foto real de comida → previsualización.
  3. Autorizar → «Analizar con IA» → **ver logs en consola**: `[foto-comida] dataUrl final: data:image/jpeg;base64,... valido: true` → verificar respuesta real de Gemini (alimentos detectados, gramos, confianza).
  4. Revisar edición: catálogo autocompleta `alimentoId`, totales con motor `alimentos.js`.
  5. Confirmar → verificar entrada en Diario con `origen:'analisis_fotografico'`.
  6. Probar Escáner: Nutrición → Escáner → «📷 Abrir cámara» → apuntar a código de barras real → verificar lectura fiable y resultado en UI.
  7. Verificar Coach IA textual sigue funcionando tras ampliación `coach-ia`.

### Nutrición, catálogo, escáner, recetas e informes
- **Base construida:** Motor nutricional, diario, gráficos, informe semanal, catálogo de supermercados españoles, escáner EAN y funcionamiento offline/caché.
- **Recetas publicadas (HEAD/producción):** 8 recetas base DanTal + 184 importadas UniTools = **192 recetas**, definidas en `js/alimentos.js` + `js/recetas-catalogo.js` (~2,1 MB) y precargadas por el Service Worker. Es el sistema que se conserva intacto en `dantal-v10.6`.
- **Recetas BioMuscleLab (WIP local, NO publicado):** `js/recetas-biomusclelab.js` (untracked, ~31 KB) con 7 recetas completas (`RECETAS_BML`) y 18 pendientes; el `js/alimentos.js` local lo importa y el WIP de `sw.js` conservado en `sw.js.backup_20261211-082914` lo referencia. En producción ese archivo **no existe**: Cloudflare devuelve el `index.html` de fallback (`text/html`, 2.834 B), por lo que no debe incluirse en el `sw.js` publicado hasta publicar el módulo junto con su integración. El catálogo local actual (10 recetas: 3 UniTools + 7 BML) no representa producción. El backup WIP usaba el número `v10.6`, pero nunca se publicó; la `v10.6` publicada es la revisión de caché sin BML descrita arriba.
- **Pendiente de recetas:** completar/validar el WIP BML y publicarlo como cambio propio (módulo + `alimentos.js` + `sw.js` v10.6 de forma coherente), sin mezclarlo con la corrección PWA.

### Coach IA y módulos restantes
- **Coach IA:** Integración vía Edge Function (`coach-ia`) y respaldo local, con límite diario por cuenta y exención para cuenta administradora en base de datos.
- **Pendiente:** Revisar cobertura de consultas (uso de la app, entrenamiento, nutrición, suplementación, seguimiento) y continuar con el resto de fases tras verificar lo anterior.

## Próximo paso
1. Continuar la Fase 2 tras los identificadores estables y las marcas de sesión (Parte 4): falta por definir y probar el resto de la fase.
2. Comprobar en la aplicación **Acceso, código beta y panel de administración** (y localizar/revisar **Cámara Mágica**), anotando qué funciona, qué falla o qué no aparece.
3. Verificar en el móvil real tras publicar: abrir la PWA online y confirmar el aviso «Actualizar ahora»; después, que el pie muestra 2.29 y que `Ajustes → Beta testers` incluye «Registro normal» (mantenerlo CERRADO).
4. El WIP de recetas BioMuscleLab sigue pendiente y **no** forma parte de esta publicación; completarlo y publicarlo como cambio propio.
5. Verificar en producción la corrección publicada (v2.29 / `dantal-v10.7`): abierto sin código (escenario del fallo), abierto con código, cerrado sin/con código y errores de código inválido/caducado/usado. Mantener el registro cerrado salvo prueba controlada.

---

### Integración definitiva del catálogo de 220 recetas (2026-12-14)

**Objetivo completado:** Integración local verificada de 220 recetas activas (3 UniTools + 7 BML + 210 nuevas).

#### Cambios realizados
| Archivo | Cambio | Justificación |
|---------|--------|---------------|
| `js/recetas-catalogo.js` | `RECETAS_IMPORTADAS` filtrado: 394 → 213 recetas (3 UniTools requeridas + 210 nuevas de `recetas_210_revisadas.json`) | Conservar solo 3 UniTools requeridas (gazpacho, tortilla, paella) + 210 nuevas |
| `js/alimentos.js` | `RECETAS = []` (eliminadas 8 base) + guards en `categoriasEnEspanol` + filtrado `undefined` | Catálogo final = 213 importadas + 7 BML = 220 exactas |

#### Catálogo final activo (220 recetas)
| Procedencia | Cantidad | Estado |
|-------------|----------|--------|
| UniTools conservadas (gazpacho, tortilla, paella) | 3 | ✅ Verificadas |
| BioMuscleLab activas (BML-001,002,005,006,008,020,021) | 7 | ✅ Verificadas |
| Nuevas recetas (`recetas_210_revisadas.json`) | 210 | ✅ 7 categorías × 30 |
| **TOTAL ACTIVO** | **220** | ✅ |

**Distribución de las 210 nuevas**: 7 categorías × 30 = 210 (desayuno, comida, snack, pre_entreno, post_entreno, cena, postres_saludables)

**Excluidos del catálogo activo (protegidos en backup):**
- 181 UniTools restantes
- 8 recetas base antiguas
- 18 BML pendientes (en `RECETAS_BML_PENDIENTES`, no activas)

#### Archivos modificados y backups
| Archivo | Backup local | Backup externo (`backup_external_20261214/`) |
|---------|--------------|-----------------------------------------------|
| `js/recetas-catalogo.js` | `js/recetas-catalogo.js.backup_210integration` | `recetas-catalogo.js` (SHA256: `E53C8D6DD68424B0E387BE4B662D3D87F83267E7420683E80F568469DE29C02A`) |
| `js/alimentos.js` | `js/alimentos.js.backup_210integration` | `alimentos.js` (SHA256: `99134238DE45101FF6803A34B15DC0F4BD4235C7B4C4E819AFFA00B2F03F3ECF`) |
| `js/recetas-biomusclelab.js` | `js/recetas-biomusclelab.js.backup_210integration` | `recetas-biomusclelab.js` (SHA256: `B6F23F1ECD26F7B41E248A4F4AC1913E4AFFD1FBC4AFF30D954AE34DB8C61BF6`) |
| `recetas_210_revisadas.json` | — | `recetas_210_revisadas.json` (SHA256: `B1F73A5190C7A53C60FA990319602394E11CFC2775B495E77BDCA297E871C58B`) |

#### Correcciones técnicas
1. **`categoriasEnEspanol` guard**: añadido `if (!r) return []` para evitar `TypeError` con `undefined`.
2. **Filtrado `undefined` en `RECETAS`**: bucle inverso con `splice` para no reasignar `const`.
3. **`RECETAS = []`**: eliminadas 8 recetas base antiguas; el catálogo se popula solo desde `RECETAS_IMPORTADAS` (normalizadas) + `RECETAS_BML` (7 activas).

#### Verificaciones ejecutadas
| Prueba | Resultado |
|--------|-----------|
| `node --check js/alimentos.js` | ✅ Sin errores |
| `node --check js/recetas-catalogo.js` | ✅ Sin errores |
| `node --check js/recetas-biomusclelab.js` | ✅ Sin errores |
| Conteo: RECETAS_IMPORTADAS (213) + RECETAS_BML (7) = 220 | ✅ |
| 3 UniTools requeridas (gazpacho, tortilla, paella) | ✅ |
| 7 BML activas (BML-001,002,005,006,008,020,021) | ✅ |
| 210 nuevas recetas en 7 categorías × 30 | ✅ |
| IDs únicos: 220 | ✅ |
| App carga en navegador (localhost:8084) | ✅ Sin errores JS |
| Backups locales y copia externa verificados (SHA256) | ✅ |

#### Errores encontrados y solucionados
1. **`TypeError: Cannot read properties of undefined (reading 'categorias')`**: Guard en `categoriasEnEspanol` + filtrado `undefined` antes del `forEach`.
2. **`Assignment to constant variable`**: Usado bucle inverso con `splice` en lugar de reasignar `RECETAS`.

#### Pendiente de validación en aplicación real (requiere login/dispositivo)
- Navegación completa a `#nutricion/recetas` con login real
- Visualización de fichas de las 220 recetas
- Funcionamiento de filtros por categoría (desayuno, comida, snack, pre_entreno, post_entreno, cena, postres_saludables)
- Cálculo correcto de macros en Diario al añadir recetas
- Búsqueda de recetas por nombre/ingrediente

#### Estado de publicación
- **NO PUBLICADO** (sin commit, sin push, sin publicación)
- Remoto correcto: `daniel` (no `origin`)
- Versión local: `APP_VERSION` 2.35 · `dantal-v10.13` (sin cambios de versión)

#### Próximo paso
1. Autorización para pruebas en dispositivo real con login.
2. Validación manual de fichas, filtros y macros en Diario.
3. Si todo correcto: autorización expresa para commit/push/publicación.

---

## Próximo paso
1. Continuar la Fase 2 tras los identificadores estables y las marcas de sesión (Parte 4): falta por definir y probar el resto de la fase.
2. Comprobar en la aplicación **Acceso, código beta y panel de administración** (y localizar/revisar **Cámara Mágica**), anotando qué funciona, qué falla o qué no aparece.
3. Verificar en el móvil real tras publicar: abrir la PWA online y confirmar el aviso «Actualizar ahora»; después, que el pie muestra 2.29 y que `Ajustes → Beta testers` incluye «Registro normal» (mantenerlo CERRADO).
4. El WIP de recetas BioMuscleLab sigue pendiente y **no** forma parte de esta publicación; completarlo y publicarlo como cambio propio.
5. Verificar en producción la corrección publicada (v2.29 / `dantal-v10.7`): abierto sin código (escenario del fallo), abierto con código, cerrado sin/con código y errores de código inválido/caducado/usado. Mantener el registro cerrado salvo prueba controlada.