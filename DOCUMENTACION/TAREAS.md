# Tablero de tareas — DanTal

Tablero único de Papanatas, GPT y OpenCode. Reglas en `DOCUMENTACION/COORDINACION.md`.

**Antes de tocar código**, apunta tu tarea aquí: fecha, agente, tarea en una frase, archivos que vas a tocar y estado `en curso`. Si una tarea ya está `en curso` por otro, no se empieza. Al terminar: `hecha` con versión o commit, o `aparcada` con el motivo. Dos agentes nunca editan el mismo archivo a la vez.

Estados: `pendiente` · `en curso` · `hecha` · `aparcada`.

| Fecha | Agente | Tarea | Archivos | Estado |
|---|---|---|---|---|
| 2026-12-28 | Duende | Recuperar la edición del icono/perfil en modo nube: entrada «Editar perfil» en Perfil reutilizando el editor existente y guardado en `perfiles` (rama `duende/editar-perfil-nube` para revisión, sin publicar) | `js/app.js`, `scripts/probar-app.mjs`, `DOCUMENTACION/TAREAS.md`, `DOCUMENTACION/ESTADO_ACTUAL.md` | hecha e integrada por Papanatas y publicada en la 2.83 el 2026-12-28 con autorización expresa de Daniel (herramienta 93/93) |
| 2026-12-28 | Papanatas | Subir la coordinación de agentes y este tablero al repo (autorizado por Daniel; solo documentación) | `AGENTS.md`, `DOCUMENTACION/COORDINACION.md`, `DOCUMENTACION/TAREAS.md`, `DOCUMENTACION/ESTADO_ACTUAL.md` | hecha (este commit) |
| 2026-12-28 | Papanatas | Aviso de actualización (2.82): comprobar al volver a primer plano y que el botón manual busque de verdad sin reutilizar la respuesta guardada (elegido y autorizado publicar por Daniel el 2026-12-28) | `js/app.js`, `scripts/probar-app.mjs`, `sw.js`, `index.html`, `version-manifest.json`, `DOCUMENTACION/ESTADO_ACTUAL.md`, `DOCUMENTACION/TAREAS.md` | hecha (2.82 publicada el 2026-12-28; herramienta 90/90) |
| 2026-12-28 | Papanatas | Códigos de acceso: corregir `CORS is not defined` en `beta-canjear`/`beta-codigos` (confirmado en logs 2026-12-28) y alinear `registro`, publicar en repo y redesplegar (autorizado por Daniel el 2026-12-28) | `supabase/functions/beta-canjear/index.ts`, `supabase/functions/beta-codigos/index.ts`, `supabase/functions/registro/index.ts`, `scripts/probar-app.mjs`, `DOCUMENTACION/ESTADO_ACTUAL.md`, `DOCUMENTACION/TAREAS.md` | hecha (repo c706153, herramienta 92/92; tres funciones redesplegadas en Supabase el 2026-12-28 y verificadas con sondas: 401 legible con CORS donde antes 500, registro 400) |
| 2026-12-28 | GPT + OpenCode (dirección Papanatas) | Resto del P0-1 en el PC de Daniel, por orden de Daniel el 2026-12-28: comprobar servidor en solo lectura, IDs estables, conflictos persistidos, CORS por orígenes y pruebas, según `DOCUMENTACION/P0-1_ENCARGO.md` (la versión simple ya está en la 2.81; material antiguo en la rama local `local-pc-20261228`) | `js/app.js`, `js/nube.js`, `supabase/`, `scripts/probar-app.mjs` | en curso (sin publicar/desplegar/SQL sin autorización expresa de Daniel) |
| 2026-12-28 | — | Herramienta de pruebas en Windows: no pinta pantallas por rutas del cargador de Node | `scripts/probar-app.mjs` | pendiente |
| 2026-12-26 | — | Abrir Google Health a los demás usuarios: pantalla de Google a producción y revisión por datos de salud | Google Cloud, `js/app.js` | pendiente (cuando Daniel quiera abrirlo) |
| 2026-12-27 | — | Decisión BEDCA: pedir autorización expresa a AESAN/BEDCA si DanTal pasa a comercial, o sustituir los 8 alimentos que la citan | `js/alimentos*.js` | pendiente (decisión de Daniel) |
