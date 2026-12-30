# AGENTS.md — MiEntrenamiento (DanTal)

## Proyecto
- Ruta: `C:\Users\talaso\Desktop\Proyectos open code\MiEntrenamiento`
- GitHub Pages: `https://daniel111982.github.io/MiEntrenamiento/`
- Remoto Git correcto: `daniel` (no usar `origin`).

## Reglas permanentes
- PWA estática con HTML, CSS, JavaScript ES6 y Supabase.
- No introducir npm, React, Vue ni sistemas de compilación.
- Respetar arquitectura, módulos y contratos existentes.
- No crear motores ni módulos paralelos.
- No modificar archivos fuera del alcance de cada tarea.
- Consultar únicamente los archivos necesarios.
- Prompts y tareas breves, concretos y delimitados.
- Ejecutar pruebas pertinentes e informar brevemente.
- No inventar datos ni convertir valores desconocidos en cero.
- No mostrar secretos ni credenciales.
- No hacer commit ni push sin autorización expresa.
- No publicar cambios sin pruebas satisfactorias y autorización.
- Mantener documentación y decisiones importantes sin duplicarlas.

## Coordinación entre agentes
- Papanatas (programador senior y encargado), OpenCode (apoyo con tareas acotadas) y Duende (colaborador en rama) trabajan sobre este mismo repo: la rama `main` de GitHub es la única fuente de verdad. GPT queda fuera del equipo desde el 2026-12-30 por decisión de Daniel.
- Antes de tocar código: leer primero `DOCUMENTACION/CONTINUIDAD.md` entero, después `DOCUMENTACION/COORDINACION.md` y apuntar la tarea en `DOCUMENTACION/TAREAS.md` (fecha, agente, tarea, archivos, estado). Si ya está en curso por otro, no empezarla.
- Dos agentes nunca editan el mismo archivo a la vez.
- No repetir trabajo ya documentado como hecho: contrastar cualquier propuesta con el código y el estado antes de implementarla.
- Distinguir siempre entre diseñado, implementado, desplegado y probado.

## Documentación
- Consultar documentación específica solo cuando la tarea lo requiera.

## Continuidad entre sesiones
- Al terminar una tarea, actualiza `DOCUMENTACION/ESTADO_ACTUAL.md` con los cambios reales.
- Registra archivos modificados, pruebas realizadas, resultado y siguiente tarea.
- Diferencia siempre entre implementado, probado y pendiente.
- No releas todo el proyecto para actualizar el estado.
- Conserva las decisiones anteriores que sigan vigentes.
- Si no hubo cambios relevantes, no actualices el documento.
