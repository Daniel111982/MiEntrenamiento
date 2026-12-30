# Continuidad DanTal — leer primero en cada ventana nueva

Actualizado: 2026-12-30 por Papanatas. Este documento es el resumen corto y vigente.
Si contradice a documentos viejos o a tu memoria de otra ventana, manda este documento,
después DOCUMENTACION/TAREAS.md y la cabecera reciente de ESTADO_ACTUAL.md.
OJO: la cabecera antigua de ESTADO_ACTUAL.md aún dice 2.83; está desactualizada.
Los bloques fechados 2026-12-29 y 2026-12-30 son los vigentes.

## Estado real hoy
- Publicado: 2.88 (dantal-v10.66) en main el 2026-12-30, con autorización expresa
  de Daniel («Autorizo publicar la 2.88»): resolver el conflicto entre
  dispositivos ya no falla sin decir por qué. Incluye la 2.87 con P0-1
  Fase 3 (conflictos persistidos en servidor).
  SQL de la fase 3 ejecutado y verificado en Supabase el 2026-12-30
  (tabla conflictos_sync + RPC guardar/listar/resolver/borrar).
- Incluye P0-1 fase 2 (IDs estables, 2026-12-29) + fase 2.1 (4 reservas) + fase 2.2
  (6 puntos de la revisión/auditoría, 2026-12-30, hecha por Papanatas).
- Pruebas en PC (2.87 local): --rapido 50/51 sin fallos (1 omitida);
  completa 70/84, 13 fallos y 1 omitida (fallos = hueco Windows de
  rutas ESM al pintar pantallas, no regresión; detector de aviso de
  actualización corregido para CRLF). No probado: navegador real,
  móvil de Daniel, dos dispositivos reales, contra Supabase.

## P0-1: NO está terminado
Orden obligatorio (DOCUMENTACION/P0-1_ENCARGO.md), sin renombrar ni reordenar:
1. Comprobar servidor solo lectura: HECHA (2026-12-28). En Supabase solo existe lo
   de la 2.81 (revision + guardar_datos_revision) y guardar_aceptacion_politica.
   No existe nada de conflictos del P0-1 original.
2. IDs estables: HECHA Y PUBLICADA en la 2.86 (fase 2 + 2.1 + 2.2). Revisión
   de la 2.86 hecha (aprobada con cambios) y los 6 puntos corregidos en la
   fase 2.2 antes de publicar, con autorización expresa de Daniel.
3. Conflictos persistidos en servidor: HECHA Y PUBLICADA en la 2.87
   (2026-12-30, autorización expresa de Daniel). Tabla conflictos_sync
   + RPC guardar/listar/resolver/borrar, RLS propia, resolución
   atómica que borra la fila; cliente con recuperación al abrir.
   SQL ejecutado y verificado en Supabase el 2026-12-30.
4. CORS por lista de orígenes: PENDIENTE, va al final, pieza separada. No romper
   GitHub Pages ni dantal-app.pages.dev; bloque CORS completo en cada función.
5. Pruebas: PARCIAL. Falta herramienta entera en verde fuera de Windows y prueba
   de dos dispositivos/conflicto real antes de proponer publicación.

## Siguiente paso exacto
2.88 publicada el 2026-12-30 con autorización expresa de Daniel: corrige
el fallo al resolver el conflicto real de su móvil (salud, consentimiento)
que en la 2.87 respondía sin decir la causa. Pendiente: que Daniel cierre
y abra DanTal, exporte copia y resuelva el conflicto en Perfil → Tus
datos; después, prueba de dos dispositivos/conflicto real contra Supabase. Fase 4
CORS sigue pendiente al final. Fase 2.2 (2026-12-30): adoptarPerfilNube y llamadores respetan la
puerta sin desbloquear si falla; vincular nube no borra el heredado si la
copia falla; importación multiusuario con foto/rollback y error de espacio
en claro; aplicarContenidoNube espera la puerta siempre; guardar() exige
puerta del activo; entrarComo/formNuevaClave/cambiarUsuario coherentes.
Nadie publica, despliega ni ejecuta SQL sin autorización expresa
de Daniel para esa acción concreta. Aprobar una fase no autoriza la siguiente.

## No mezclar (esto confunde a las ventanas nuevas)
- Paquete aparcado hasta cerrar P0-1: Ciencia en claro revista/automática, globo
  idea/problema, corrección de errores, flechas sin texto, círculo i, nombre/vídeo,
  botón invisible, tabla de series A. Preparado/decidido, NO implantar ni publicar.
- Colisión 2.85: la 2.85 local de P0-1 y la 2.85 provisional aparcada de Ciencia
  en claro son cosas distintas. La 2.86 de P0-1 ya está publicada; la Ciencia
  en claro aparcada renumera cuando le toque.
- Material antiguo P0-1 (rama local-pc-20261228, documentos P0-1_* viejos, backups):
  referencia histórica, no copiar tal cual ni dar por vigente.
- Estudios (Google Health sin servidor, capacidad, mercado, servidor propio,
  España/Galicia, anti-copia, José): hoja aparte, sin implantar.

## Prohibiciones vigentes
- Sin commit/push/publicar/desplegar/SQL sin autorización expresa de Daniel.
- Remoto daniel, nunca origin. Sin npm ni compilación. Presupuesto 0.
- No tocar formUsuario/Perfil dentro del P0-1. No secretos en repo ni informes.
- Dos agentes nunca editan el mismo archivo a la vez; apuntar tarea en TAREAS.md
  antes de tocar código.
- Español claro en la app; Running/coach/Snack se quedan.

## Protocolo ventana nueva (OpenCode)
Al abrir: 1) leer este documento entero; 2) leer TAREAS.md; 3) leer solo los
bloques fechados recientes de ESTADO_ACTUAL.md; 4) git status y git log -3;
5) decir en una frase dónde estamos y cuál es el siguiente paso antes de actuar.
Si algo de tu memoria contradice esto, dilo y sigue esto.
Al cerrar o llenarse el contexto: actualizar este documento (estado, siguiente
paso, prohibiciones nuevas) y TAREAS.md con lo hecho y lo pendiente, con fecha.
Nunca dejar el estado solo en el chat.

## Equipo desde 2026-12-30 (decision de Daniel)
- GPT QUEDA FUERA del equipo: no recibe encargos, no decide, no se le pega nada.
  Sus documentos viejos son referencia historica, no instrucciones.
- Papanatas: programador senior y encargado. Revisa, integra y trae a Daniel
  solo la decision que le toca.
- OpenCode: apoyo con tareas acotadas en el PC, una cada vez, apuntadas en
  TAREAS.md antes de tocar codigo. Primero se agotan los tokens de OpenCode
  con tareas utiles y acotadas; cuando se acaben o no termine bien una tarea,
  sigue Papanatas directamente.
- Duende: colaborador en rama para revision de Papanatas, como hasta ahora.
- Protocolo OpenCode: leer este documento y TAREAS.md al abrir; decir en una
  frase donde estamos; tarea acotada con archivos nombrados; pruebas reales;
  informe corto (que cambio, que se probo, que falta, que decision toca);
  actualizar este documento y TAREAS.md al cerrar. Sin publicar, desplegar,
  SQL ni fase 3 sin autorizacion expresa de Daniel.

## Organizacion de carpetas (2026-12-30)
- `Proyectos open code\MiEntrenamiento`: repo vigente, raiz limpia.
- `Proyectos open code\_archivo`: historico movido (P0-1 viejo, documentacion
  historica no registrada, scripts historicos, sueltos). Registro completo en
  `_archivo\REGISTRO-ORGANIZACION-20261230.txt`.
- `Proyectos open code\_respaldos`: respaldos, incluidos los 46 `backups_*`
  y 53 archivos `.backup_` que estaban sueltos en el repo.
- `_respaldo-antes-de-sincronizar-20261228` y `Versiones`: fotos historicas
  BORRADAS el 2026-12-30 con autorizacion expresa de Daniel, tras comprobar
  archivo a archivo que casi todo estaba en git y rescatar los documentos
  unicos a `_archivo\rescate-fotos-historicas-20261230\`. Tambien se
  borraron las copias del .env y de fase1-6-db-password.txt que habia en
  el respaldo, en MiEntrenamiento\.tmp y en _respaldos.
- Documentos viejos de DOCUMENTACION registrados en git: se quedan donde estan;
  moverlos seria un cambio git y espera decision de Daniel.
- Borrar cualquier otra cosa sigue exigiendo autorizacion expresa de
  Daniel, caso por caso.
