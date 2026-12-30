# Coordinación de agentes — DanTal

Documento para Papanatas (Muse), OpenCode y Duende. Objetivo: que sepamos qué está hecho, qué está en curso y qué no tocar, sin duplicar trabajo. GPT queda fuera del equipo desde el 2026-12-30 por decisión de Daniel: no recibe encargos ni decide; sus documentos viejos son referencia histórica, no instrucciones.

## 1. Fuente única de verdad

- **El repositorio de GitHub `Daniel111982/MiEntrenamiento`, rama `main`, es la única verdad.** Lo que no está en `main` no está hecho.
- Antes de empezar cualquier tarea: leer primero `DOCUMENTACION/CONTINUIDAD.md` entero (resumen corto y vigente; si contradice a documentos viejos, manda CONTINUIDAD), después `DOCUMENTACION/TAREAS.md` y este documento. Nada más salvo lo que la tarea exija.
- Nadie trabaja sobre una copia vieja sin comprobar antes la cabeza de `main`. Si tu copia no coincide con `main`, actualiza primero.

## 2. Tablero de tareas (anti-duplicados)

- Archivo único: `DOCUMENTACION/TAREAS.md` en el repo.
- **Antes de tocar código**, cada agente apunta su tarea en el tablero: fecha, agente, tarea en una frase, archivos que va a tocar y estado `en curso`.
- Si una tarea ya está `en curso` por otro, no se empieza: se espera o se pregunta a Daniel.
- Al terminar, se marca `hecha` con la versión o commit, o `aparcada` con el motivo.
- Dos agentes nunca editan el mismo archivo a la vez. Si hay choque, manda quien apuntó primero.

## 3. Quién hace qué (reparto por defecto)

- **Papanatas**: programador senior y encargado. Revisa, integra y trae a Daniel solo la decisión que le toca. Auditorías de conjunto, herramienta de pruebas (`scripts/probar-app.mjs`), supervisión visual, catálogos (ejercicios/alimentos/suplementos), «Ciencia en claro», publicación de versiones y verificación en vivo, despliegues en Supabase con Daniel.
- **OpenCode** (en el PC de Daniel): apoyo con tareas acotadas, una cada vez, apuntadas en `TAREAS.md` antes de tocar código. Primero se agotan sus tokens con tareas útiles y acotadas; cuando se acaben o no termine bien una tarea, sigue Papanatas directamente.
- **Duende**: colaborador en rama para revisión de Papanatas, como hasta ahora. Su tarea de edición de Perfil en modo nube está cerrada, integrada y publicada en la 2.83 (`2461731`) con autorización expresa de Daniel. `formUsuario` y Perfil ya no están reservados a Duende, pero **quedan expresamente fuera del alcance del encargo P0-1**: no modificarlos en esa tarea.
- **GPT**: fuera del equipo desde el 2026-12-30. No recibe encargos, no decide y no se le pega nada.
- El reparto es por defecto: Daniel puede asignar cualquier tarea a cualquiera, pero queda apuntada en el tablero igual.

## 4. Reglas que valen para todos

- Identidad intacta: «Entrena · Nutre · Evoluciona», estrella y paleta del logo.
- Mejorar las piezas existentes; no crear sistemas paralelos ni duplicar lo ya programado.
- PWA estática sin npm ni compilación, presupuesto **0 €**. Sin secretos en el código ni en los informes.
- Español claro en la app: nada de jerga sin explicar («fartlek» no; «running», «coach» y «snack» sí, son de uso común).
- Ningún texto técnico, de metodología o licencias en pantallas de uso; atribuciones solo en Perfil → Cómo funciona.
- Todo anatómico en ejercicios: animación principal y paso 1/2 con músculos marcados, misma estructura en las 228 fichas.
- Todos los usuarios ven todo el catálogo: 228 ejercicios, 27.582 alimentos buscables, 971 suplementos, 220 recetas.
- No inventar datos: sin dato se muestra «—», nunca un cero inventado.
- La política de privacidad se acepta al crear cuenta y en cada cambio (botón «Aceptar»); edad mínima 18. Si cambia la política, hay que actualizar también la función `registro` y redesplegarla.

## 5. Versiones y publicación

- **Solo Daniel autoriza publicar cada versión**, con autorización expresa para esa versión. Aprobar un plan no autoriza publicar.
- Numeración única y secuencial: antes de preparar una versión, comprobar en el tablero y en `main` cuál es la última publicada y si hay otra en preparación. Quien prepara una versión la apunta en el tablero con su número.
- Antes de pedir autorización: `node scripts/probar-app.mjs` entero en verde. Si falla, no se publica y se dice. En Windows la herramienta no pinta pantallas (rutas ESM): el resultado de ese entorno se cita como parcial/documentado, no como entero en verde, y debe verificarse en un entorno válido antes de pedir autorización.
- Cada fallo nuevo que Daniel detecte usando la app se convierte en prueba permanente que lo cace antes que él.
- Al publicar: verificar en vivo en GitHub Pages y `dantal-app.pages.dev` que sirven la versión nueva antes de decir «publicada», y actualizar `DOCUMENTACION/ESTADO_ACTUAL.md` y el tablero.
- Despliegues de Edge Functions y SQL en Supabase: solo con autorización expresa de Daniel para esa acción, y dejando constancia en `ESTADO_ACTUAL.md` de qué se desplegó y cuándo.

## 6. Estado a 30 de diciembre de 2026

- **Versión vigente publicada: 2.87** (`e539eca`, 2026-12-30, `dantal-v10.65`, confirmada en vivo en GitHub Pages y `dantal-app.pages.dev`, con autorización expresa de Daniel): P0-1 fase 3, conflictos persistidos en servidor. Antes: **2.86** (`155157f`, 2026-12-30, fase 2 + 2.1 + 2.2), **2.84** (`56d95c1`, 2026-12-28, cuestionario e iconos como texto, herramienta 95/95), **2.83** (`2461731`, «Editar perfil» en nube, 93/93), **2.82** (`9bbd946`, aviso de actualización, 90/90), corrección CORS `c706153` (92/92), **2.81** (`10a0117`, revisión al guardar, 88/88) y 2.80 (contraste bloqueante).
- **P0-1 TERMINADO el 2026-12-30**: fase 1 (servidor solo lectura) hecha; fases 2/2.1/2.2 publicadas en la 2.86; fase 3 publicada en la 2.87 con SQL ejecutado y verificado en Supabase y prueba real en el móvil de Daniel y con dos dispositivos confirmada por él («Todo ok»); fase 4 CORS por orígenes **desplegada** el 2026-12-30 con autorización expresa de Daniel (las 5 Edge Functions redesplegadas pegando cada `index.ts` entero; sondas OPTIONS verificadas en las 5: ambos orígenes permitidos devueltos, Origin ajeno sin cabecera). Sin publicar versión nueva por el redespliegue. El paquete aparcado hasta cerrar el P0-1 queda desbloqueado, pero pendiente del orden y la autorización de Daniel; nada se implanta ni publica en bloque. Detalle vigente en `DOCUMENTACION/CONTINUIDAD.md`, que manda sobre este resumen.
- **PC de Daniel**: rama local `local-pc-20261228` (`7521ff8`) guarda el trabajo P0-1 antiguo sin subir (sobre la 2.37, `P01_HABILITADO = false`): **material de partida**, no código para copiar tal cual. Las fotos históricas `_respaldo-antes-de-sincronizar-20261228` y `Versiones` se borraron el 2026-12-30 con autorización de Daniel tras comprobar que casi todo estaba en git y rescatar los documentos únicos a `_archivo/rescate-fotos-historicas-20261230/`.
- Recorrido reciente: rediseño 2.39 (Hoy · Entrena · ✦ · Nutre · Evoluciona), catálogo 228 ejercicios anatómicos (fases A–F), auditoría completa y plan G–L cerrado en la 2.59, coach que sabe de la app y responde lo general, registro de comidas hablándole al coach, catálogo de alimentos completado, Google Health conectado y sincronizando (2.62–2.64), herramienta de pruebas creada y mejorada en cada versión, «Ciencia en claro» con 13 piezas verificadas contra la fuente (2.75), navegación atrás/adelante coherente (2.76–2.77), Hoy aligerada (2.78) y correcciones de contraste y texto aplastado (2.79–2.80).
- **Pendientes conocidos** (no empezar sin que Daniel lo pida; están en la hoja de ruta):
  - Aviso de actualización: **resuelto en la 2.82**; ya no está pendiente.
  - Códigos de acceso y registro con código: **resueltos el 28/12** (causa `CORS is not defined` y RPC de aceptación de política ausente; funciones redesplegadas y probadas con código real).
  - Abrir Google Health a todos: pasar la pantalla de Google a producción y su revisión (hoy modo prueba, solo correos de prueba, posible caducidad a 7 días).
  - BEDCA: si DanTal pasa a comercial, pedir autorización expresa a AESAN/BEDCA o sustituir los 8 alimentos que la citan.
  - Huecos legales aparcados por Daniel: responsable identificable, regiones y contratos de proveedores.
  - Fases siguientes de la herramienta de pruebas: verificación del despliegue real, contrato y errores visibles, puerta de publicación. En Windows la herramienta no funciona entera (fallo de rutas ESM del cargador de Node al pintar pantallas); sus resultados en ese PC son parciales y no sustituyen la pasada entera ni la prueba real de dos dispositivos.
- **No repetir**: lo anterior ya está hecho y probado. Si una propuesta de OpenCode o Duende coincide con algo de esta lista o del historial de `ESTADO_ACTUAL.md`, se contrasta antes de implementarla.

## 7. Informe al terminar (formato único)

Cada agente cierra su tarea con: qué cambió (archivos), qué se probó y con qué resultado, qué quedó sin probar, y qué decisión de Daniel hace falta. Sin afirmar «todos» ni «ninguno» sin verificación completa del conjunto.
