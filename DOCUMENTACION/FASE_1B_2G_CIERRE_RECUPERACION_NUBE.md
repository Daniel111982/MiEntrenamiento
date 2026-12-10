# FASE 1B · PARTE 2G — Cierre de recuperación de contraseña (cuentas nube)

Estado: **implementada y validada con pruebas sintéticas**. No se han creado cuentas reales, no se han enviado correos reales y no se ha ejecutado nada contra Supabase Auth. Sin cambios de SQL, RLS ni Edge Functions; sin despliegues, publicaciones, commits ni push.

## 1. Flujo implementado

- Enlace **«¿Has olvidado tu contraseña?»** en el acceso de cuentas nube.
- Pantalla `#recuperar-clave` para pedir el correo.
- Uso de `POST /auth/v1/recover` con `redirect_to` en la **query string** (GoTrue no lo lee del cuerpo JSON).
- Mensaje neutro tras la solicitud: no revela si el correo existe.
- Retorno desde el enlace de Supabase a `#recuperar-clave/nueva`.
- Captura del `access_token` de recuperación en memoria, sin persistirlo en `localStorage` ni `sessionStorage`.
- Limpieza inmediata de los tokens de la URL mediante `history.replaceState`.
- Pantalla de nueva contraseña con dos campos, longitud mínima de 8 caracteres y comprobación de coincidencia.
- Actualización mediante `PUT /auth/v1/user` con `Authorization: Bearer <access_token>`.
- Confirmación y vuelta al acceso; si ya había una sesión abierta, se mantiene la app disponible.
- Enlace de error caducado o inválido con opción de **solicitar un enlace nuevo** y volver al acceso.

La recuperación local existente (`recuperar()`, preguntas, códigos y bloqueos) no se ha modificado.

## 2. Defectos corregidos en esta revisión

1. **`redirect_to` iba en el cuerpo JSON** y Supabase lo ignora. Ahora se envía como parámetro de consulta codificado.
2. **Los enlaces de error de Supabase no suelen incluir `type=recovery`**. Antes se descartaban y el usuario volvía al login sin explicación. Ahora se reconoce el retorno mediante el marcador `?recuperar=1` añadido al `redirect_to`, y se muestran los mensajes de caducidad o enlace inválido.
3. **El marcador evita confundir errores de otros enlaces** (por ejemplo, confirmación de registro) con una recuperación de contraseña.
4. **`email rate limit exceeded` se clasificaba como error de formato de correo** porque contenía la palabra «email». Ahora se traduce como límite de intentos, igual que los mensajes de «security purposes / only request this after».
5. **Tras fallar la actualización por token caducado quedaba un formulario inutilizable.** Ahora se limpia el estado y se muestra la pantalla de enlace no válido con «Solicitar nuevo enlace».
6. **El estado de error no se inicializaba ni se limpiaba.** `recuperacionNube.error` ahora forma parte del estado temporal y se reinicia en `limpiarRecuperacionNube()`.
7. **Las rutas de recuperación podían quedar bloqueadas** por las guardas de beta caducada, plan o perfil cuando había una sesión guardada. Se permite abrir este flujo previo al acceso sin alterar el resto de guardas.
8. **Error de servidor «New password should be different from the old password»** ahora se muestra en español.

## 3. Archivos modificados

| Archivo | Cambio |
|---|---|
| `js/app.js` | Rutas, pantallas, captura del retorno, validaciones, mensajes, limpieza de estado y guardas de navegación. |
| `js/nube.js` | `solicitarRecuperacionNube()` con `redirect_to` en query y `actualizarClaveRecuperacionNube()` con el token de recuperación. |

En esta revisión no se han tocado `sw.js`, SQL, RLS, Edge Functions ni la recuperación local.

## 4. Pruebas ejecutadas

Servidor local `python -m http.server` y navegador Chromium aislado sobre `http://127.0.0.1:8790/`. Todos los datos usados fueron sintéticos.

| Prueba | Resultado |
|---|---|
| Enlace «¿Has olvidado tu contraseña?» visible en el login nube y navega a `#recuperar-clave` | OK |
| Correo vacío y correo con formato inválido en la solicitud | OK, mensajes locales sin red |
| Solicitud correcta con `fetch` interceptado (200) | OK, mensaje neutro y botón restaurado |
| Solicitud con límite de intentos (429, `email rate limit exceeded`) | OK, mensaje de «Demasiados intentos» |
| Solicitud con fallo de red (`TypeError: Failed to fetch`) | OK, mensaje de conexión y botón restaurado |
| Petición real construida por `nube.js` | OK: `POST /auth/v1/recover?redirect_to=...` y cuerpo solo `{ email }` |
| Enlace de éxito con `access_token` y `type=recovery` | OK: formulario de nueva contraseña y URL limpia |
| Enlace de éxito sin marcador `?recuperar=1` | OK: sigue funcionando por `type=recovery` |
| Enlace de error con marcador y `error_code=otp_expired` | OK: «El enlace de recuperación ha caducado» |
| Enlace de error con `type=recovery` | OK: mismo tratamiento |
| Enlace de error sin marcador (posible confirmación de registro) | OK: no se confunde con recuperación; permanece el login |
| Ruta directa `#recuperar-clave/nueva` sin token | OK: pantalla de enlace no válido con enlace para solicitar otro |
| Contraseña de 7 caracteres | OK: error de longitud, sin petición de red |
| Contraseñas distintas | OK: error de coincidencia, sin petición de red |
| Actualización correcta con `fetch` interceptado (200) | OK: `PUT /auth/v1/user`, `Authorization: Bearer …`, cuerpo `{ password }`, confirmación y vuelta al login |
| Actualización con token caducado (400) | OK: pantalla de enlace no válido, estado limpio y opción de solicitar otro |
| Actualización con contraseña igual a la anterior (422) | OK: mensaje en español y formulario conservado |
| Token persistido en almacenamiento | No: ni `localStorage` ni `sessionStorage` contienen el token |
| Ancho móvil 320, 360, 390 y 430 px en solicitud, nueva contraseña y enlace inválido | OK: sin desbordamiento horizontal (`scrollWidth` menor que el viewport) |
| Errores de consola en las pantallas probadas | Ninguno |
| Peticiones reales a Supabase durante las pruebas de UI | Ninguna: `fetch` estaba interceptado |

## 5. Límites de la validación

Las respuestas de Supabase Auth fueron **simuladas** interceptando `fetch`; no se ha verificado el envío real de correo, la plantilla, el SMTP ni la allowlist de Redirect URLs del proyecto. Para cerrar la parte operativa falta:

1. Añadir las URLs de la app (producción y desarrollo) a **Authentication → URL Configuration → Redirect URLs** en Supabase.
2. Revisar la plantilla de recuperación y el remitente SMTP.
3. Probar con una cuenta de prueba real y un buzón controlado, sin datos personales.
4. Al publicar, valorar el incremento de la versión de caché del service worker; en esta revisión no se ha hecho.

## 6. Integridad

| Archivo | SHA256 |
|---|---|
| `js/app.js` | `5B39CC594091523132A562FD299DCF89A7A4D96800C6EBD18467D55112059D88` |
| `js/nube.js` | `AD8564D9A1D1ED1A8833FF637A3661ED1852BCE38CAB19735B50E9DEB8FD3C0F` |

Los cambios previos de recetas, catálogo y BioMuscleLab siguen sin tocar. No hay commits, push ni despliegues.
