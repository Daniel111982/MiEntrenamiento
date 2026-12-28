# Encargo P0-1 (resto) — GPT y OpenCode, dirección Papanatas

Fecha: 2026-12-28. Daniel ha decidido seguir con el resto del P0-1 en su ordenador, realizado por GPT y OpenCode, con Papanatas como programador senior encargado: Papanatas define el alcance, revisa y da el visto bueno; nada se publica, despliega ni ejecuta en SQL sin autorización expresa de Daniel.

## Estado de partida (no rehacer)

- La versión simple del P0-1 ya está en producción desde la 2.81: control de revisión en el servidor al guardar; si dos dispositivos guardan a la vez, el servidor exige la revisión leída y la app fusiona y reintenta. No tocar ese mecanismo salvo para integrarlo.
- El trabajo antiguo sin terminar vive en la rama local `local-pc-20261228` del PC (sobre la 2.37, apagado con `P01_HABILITADO = false`, nunca activado ni probado contra producción). Es material de partida, no código para copiar tal cual: hay que trasplantar las piezas sobre la cabeza actual de `main` (2.82) y re-probar.
- Antes de tocar código: leer `AGENTS.md`, `DOCUMENTACION/COORDINACION.md`, cabecera de `DOCUMENTACION/ESTADO_ACTUAL.md` y este encargo; apuntar la tarea en `DOCUMENTACION/TAREAS.md`.

## Alcance, en este orden

1. **Comprobar el servidor (solo lectura).** Verificar si algo del P0-1 original (tablas/RPC de conflictos) existe ya en Supabase. Sin ejecutar SQL ni llamar RPC de escritura. Informar a Papanatas del resultado antes de seguir.
2. **IDs estables.** Migración de IDs para chat del coach y avisos (hash determinista con desambiguación), adaptada al código actual, sin tocar historial ni récords. Probada con datos copiados, nunca contra datos reales sin autorización.
3. **Conflictos persistidos en servidor.** Tabla y RPC de conflictos con persistencia híbrida local + servidor y recuperación al abrir, reutilizando la UI de conflicto existente. SQL preparado y revisado, sin ejecutar: lo ejecuta Daniel o Papanatas con su autorización expresa.
4. **CORS por lista de orígenes** en las Edge Functions, como pieza separada y al final, sin romper los orígenes actuales (GitHub Pages y dantal-app.pages.dev) y manteniendo el bloque CORS completo en cada función (ver la corrección del 2026-12-28).
5. **Pruebas.** Casos nuevos en `scripts/probar-app.mjs` para cada pieza (la herramienta debe quedar entera en verde) y prueba de dos dispositivos/conflicto real antes de proponer publicación. En Windows la herramienta no pinta pantallas (hueco conocido): declararlo, no dar por probado lo no ejecutado.

## Reglas

- Trabajo en rama o parches revisados por Papanatas; `main` solo recibe lo revisado y con autorización de Daniel para publicar.
- Dos agentes nunca editan el mismo archivo a la vez; Duende lleva en paralelo la edición de perfil en rama: no tocar `formUsuario`/Perfil.
- Nada de secretos en repo ni informes. Español claro en la app.
- Informe al terminar cada fase: qué cambió (archivos), qué se probó y con qué resultado, qué quedó sin probar y qué decisión de Daniel hace falta.
