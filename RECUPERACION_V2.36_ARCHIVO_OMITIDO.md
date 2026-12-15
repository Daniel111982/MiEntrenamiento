# RECUPERACIÓN v2.36 — MÓDULO `js/recetas-biomusclelab.js` OMITIDO

**Fecha:** 2026-12-15  
**Proyecto:** DANTAL / MiEntrenamiento (proyecto principal)  
**Rama:** `main`  
**HEAD antes de la recuperación:** `3a79f72df53dbf0b09db7a14c7133bfff588af51`  
**Autorización:** explícita del usuario para recuperar, crear commit, push a `daniel/main` y publicar en Cloudflare Pages.

---

## 1. Incidencia

La aplicación servida en `https://dantal-app.pages.dev/` mostraba pantalla negra / interfaz vacía:
`main#vista` sin contenido, sin cabecera, sin navegación y sin botones.

**Causa raíz confirmada:** el commit publicado `3a79f72` (v2.36) introdujo en `js/alimentos.js`:

```js
import { RECETAS_BML } from './recetas-biomusclelab.js';
```

pero **no incluyó el archivo `js/recetas-biomusclelab.js` en el commit**. Cloudflare Pages sirve, para esa ruta, el fallback SPA (`index.html`) con HTTP 200 y `Content-Type: text/html`. El navegador rechaza el módulo por MIME estricto y se aborta todo el grafo de imports de `js/app.js?v=10.14`, por lo que nunca se ejecuta `render()`.

Error real observado en consola:

```text
Failed to load module script: Expected a JavaScript-or-Wasm module script but
the server responded with a MIME type of "text/html".
Source: https://dantal-app.pages.dev/js/recetas-biomusclelab.js
```

`git ls-tree -r --name-only HEAD` no contiene `js/recetas-biomusclelab.js` y `git log --all -- js/recetas-biomusclelab.js` no registra ningún commit que lo haya añadido. El commit anterior `ffda2f2` (v2.35) no importaba este módulo.

---

## 2. Alcance estrictamente limitado

**Único cambio funcional incorporado:** `js/recetas-biomusclelab.js`.

**No se modifica:** `js/app.js`, `js/nube.js`, `js/alimentos.js`, `sw.js`, `index.html`, `version-manifest.json`, SQL, Supabase, Edge Functions ni ningún otro módulo o catálogo.

**No se cambian** `APP_VERSION` ni `SW_VERSION`: se recupera un archivo omitido, no se introduce una nueva versión funcional. El deploy sirve el mismo v2.36 / `dantal-v10.14` / `?v=10.14`.

**P0-1 local permanece intacto y no publicado.** Antes de la recuperación existían, y se conservan sin tocar, estas modificaciones locales:

- `M js/app.js`
- `M js/nube.js`
- `M DOCUMENTACION/ESTADO_ACTUAL.md`
- documentación y checkpoints P0-1 no versionados.

`DOCUMENTACION/ESTADO_ACTUAL.md` **no se ha modificado** en esta recuperación para no mezclar sus cambios P0-1 pendientes. Este documento es el registro independiente de la incidencia.

---

## 3. Protecciones previas ejecutadas

| Comprobación | Resultado |
|---|---|
| Rama | `main` ✅ |
| HEAD | `3a79f72df53dbf0b09db7a14c7133bfff588af51` ✅ |
| Remote correcto | `daniel` (existe también `origin`, **no utilizado**) ✅ |
| `git status` completo guardado | `backups_recuperacion_20261215/git_status_before.txt` y `git_status_porcelain_before.txt` ✅ |
| Archivo existe | `js/recetas-biomusclelab.js`, 31.199 bytes ✅ |
| SHA256 local | `B6F23F1ECD26F7B41E248A4F4AC1913E4AFFD1FBC4AFF30D954AE34DB8C61BF6` ✅ |
| SHA256 backup `backup_external_20261214/` | Idéntico ✅ |
| Backup adicional creado | `backups_recuperacion_20261215/recetas-biomusclelab.js`, mismo SHA256 ✅ |
| `node --check js/recetas-biomusclelab.js` | Sin errores ✅ |
| Exporta `RECETAS_BML` | Sí (línea 104); también `RECETAS_BML_PENDIENTES` y `TODAS_LAS_RECETAS_BML` ✅ |
| Dependencias propias | Ninguna `import`; módulo autónomo ✅ |
| Consumidor | `js/alimentos.js` importa `RECETAS_BML` y usa `RECETAS.push(...RECETAS_BML)` ✅ |

---

## 4. Commit y publicación

| Dato | Resultado |
|---|---|
| Commit de recuperación | `dae53fcdafed94cedb9d41387233f9d90ea3a8da` (`fix(v2.36): recuperar js/recetas-biomusclelab.js omitido en el despliegue`) |
| Archivos del commit | Solo `js/recetas-biomusclelab.js` y `RECUPERACION_V2.36_ARCHIVO_OMITIDO.md` (2 files, 778 insertions, 0 deletions) |
| `git diff --cached --name-only` revisado | Sin archivos ajenos ✅ |
| Remoto utilizado | `daniel` — `daniel/main` (no `origin`) ✅ |
| Push | `3a79f72..dae53fc  main -> main` ✅ |
| Verificación remota | `git ls-remote daniel refs/heads/main` → `dae53fcdafed94cedb9d41387233f9d90ea3a8da` ✅ |

---

## 5. Verificación real de producción

| Comprobación | Resultado |
|---|---|
| `GET /js/recetas-biomusclelab.js` | **HTTP 200** ✅ |
| Content-Type real | **`application/javascript`** ✅ |
| Cuerpo servido | Módulo JavaScript real, 31.199 bytes, contiene `export const RECETAS_BML`; **ya no es `index.html`** ✅ |
| Despliegue Cloudflare | Confirmado: el primer intento tras el push devolvió HTML y el segundo, ~10 s después, devolvió JavaScript ✅ |
| Errores de consola en navegador | **Ninguno** ✅ |
| `main#vista` | Deja de estar vacío: 1 elemento hijo, cabecera DanTal y formulario de acceso renderizados ✅ |
| Navegación inferior | Oculta en la vista de acceso (`body[data-vista=login]`), comportamiento esperado; no verificada tras iniciar sesión por no disponer de credenciales ✅/pendiente |
| Catálogo v2.36 | `RECETAS.length = 220` verificado en el navegador mediante import dinámico de `js/alimentos.js` ✅ |
| Versiones | HTML sigue con `?v=10.14`; `sw.js` con `dantal-v10.14`; `version-manifest.json` con `appVersion 2.36` ✅ |
| P0-1 local | `P01_HABILITADO = false`; `js/app.js`, `js/nube.js` y `DOCUMENTACION/ESTADO_ACTUAL.md` siguen modificados sin publicar ✅ |
| Supabase / SQL | No se ejecutó ni modificó nada ✅ |
| Cachés, datos locales y sesiones | No se borraron ✅ |

---

## 6. Pruebas pendientes en el usuario

- Cargar la app en el **móvil / PWA real** y confirmar renderizado.
- Confirmar en el dispositivo que siguen visibles las 220 recetas de v2.36.
- No se han borrado cachés, datos locales, sesiones ni almacenamiento del navegador.

---

**Límite de esta autorización:** solo recuperar el archivo omitido y documentar la incidencia. No publicar P0-1, no modificar otros módulos, no operar sobre Supabase.
