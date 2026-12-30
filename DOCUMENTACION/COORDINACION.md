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
- **Duende**: colaborador en rama para revisión de Papanatas, como hasta ahora.
- **GPT**: fuera del equipo desde el 2026-12-30. No recibe encargos, no decide y no se le pega nada.
- El reparto es por defecto: Daniel puede asignar cualquier tarea a cualquiera, pero queda apuntada en el tablero igual.

## 4. Reglas que valen para todos

- Identidad intacta: «Entrena · Nutre · Evoluciona», estrella y paleta del logo.
- Mejorar las piezas existentes; no crear sistemas paralelos ni duplicar lo ya programado.
- PWA estática sin npm ni compilación. Sin secretos en el código ni en los informes.
- Español claro en la app: nada de jerga sin explicar («fartlek» no; «running», «coach» y «snack» sí, son de uso común).
- Ningún texto técnico, de metodología o licencias en pantallas de uso; atribuciones solo en Perfil → Cómo funciona.
- Todo anatómico en ejercicios: animación principal y paso 1/2 con músculos marcados, misma estructura en las 228 fichas.
- Todos los usuarios ven todo el catálogo: 228 ejercicios, 27.582 alimentos buscables, 971 suplementos, 220 recetas.
- No inventar datos: sin dato se muestra «—», nunca un cero inventado.
- La política de privacidad se acepta al crear cuenta y en cada cambio (botón «Aceptar»); edad mínima 18. Si cambia la política, hay que actualizar también la función `registro` y redesplegarla.

## 5. Versiones y publicación

- **Solo Daniel autoriza publicar cada versión**, con autorización expresa para esa versión. Aprobar un plan no autoriza publicar.
- Numeración única y secuencial: antes de preparar una versión, comprobar en el tablero y en `main` cuál es la última publicada y si hay otra en preparación. Quien prepara una versión la apunta en el tablero con su número.
- Antes de pedir autorización: `node scripts/probar-app.mjs` entero en verde. Si falla, no se publica y se dice.
- Cada fallo nuevo que Daniel detecte usando la app se convierte en prueba permanente que lo cace antes que él.
- Al publicar: verificar en vivo en GitHub Pages y `dantal-app.pages.dev` que sirven la versión nueva antes de decir «publicada», y actualizar `DOCUMENTACION/ESTADO_ACTUAL.md` y el tablero.
- Despliegues de Edge Functions y SQL en Supabase: solo con autorización expresa de Daniel para esa acción, y dejando constancia en `ESTADO_ACTUAL.md` de qué se desplegó y cuándo.

## 6. Estado a 28 de diciembre de 2026

- **Versión vigente publicada: 2.81** (commit `10a0117`, 2026-12-28): control de revisión al guardar datos (versión simple del P0-1): dos dispositivos de la misma cuenta guardando en el mismo instante ya no se pisan; el servidor exige la revisión leída y la app fusiona y reintenta. SQL de revisión ejecutado en Supabase el 2026-12-28 antes de publicar. Herramienta 88/88. Antes, la 2.80: texto legible sobre superficies de color en claro y oscuro, contraste como fallo bloqueante.
- **PC de Daniel sincronizado** el 2026-12-28 con `main`: foto de seguridad `_respaldo-antes-de-sincronizar-20261228` junto al proyecto y rama local `local-pc-20261228` guardando el trabajo P0-1 sin terminar de OpenCode (sobre la 2.37, sin subir). La versión simple del P0-1 ya está en la 2.81; el resto (IDs estables, conflictos persistidos en servidor) queda como tarea posible, sin aplicar y sin empezar sin que Daniel lo pida.
- Recorrido reciente: rediseño 2.39 (Hoy · Entrena · ✦ · Nutre · Evoluciona), catálogo 228 ejercicios anatómicos (fases A–F), auditoría completa y plan G–L cerrado en la 2.59, coach que sabe de la app y responde lo general, registro de comidas hablándole al coach, catálogo de alimentos completado, Google Health conectado y sincronizando (2.62–2.64), herramienta de pruebas creada y mejorada en cada versión, «Ciencia en claro» con 13 piezas verificadas contra la fuente (2.75), navegación atrás/adelante coherente (2.76–2.77), Hoy aligerada (2.78) y correcciones de contraste y texto aplastado (2.79–2.80).
- **Pendientes conocidos** (no empezar sin que Daniel lo pida; están en la hoja de ruta):
  - Aviso de actualización: DanTal solo busca actualización al abrirse del todo y el botón manual reutiliza la respuesta guardada; falta autorización de Daniel para corregirlo.
  - Códigos de acceso de prueba: `beta-canjear` devuelve error 500, causa por confirmar en registros.
  - Abrir Google Health a todos: pasar la pantalla de Google a producción y su revisión (hoy modo prueba, solo correos de prueba, posible caducidad a 7 días).
  - BEDCA: si DanTal pasa a comercial, pedir autorización expresa a AESAN/BEDCA o sustituir los 8 alimentos que la citan.
  - Huecos legales aparcados por Daniel: responsable identificable, regiones y contratos de proveedores.
  - Fases siguientes de la herramienta de pruebas: verificación del despliegue real, contrato y errores visibles, puerta de publicación. En Windows la herramienta no funciona entera (fallo de rutas del cargador de Node al pintar pantallas).
- **No repetir**: lo anterior ya está hecho y probado. Si una propuesta de OpenCode o Duende coincide con algo de esta lista o del historial de `ESTADO_ACTUAL.md`, se contrasta antes de implementarla.

## 7. Informe al terminar (formato único)

Cada agente cierra su tarea con: qué cambió (archivos), qué se probó y con qué resultado, qué quedó sin probar, y qué decisión de Daniel hace falta. Sin afirmar «todos» ni «ninguno» sin verificación completa del conjunto.
