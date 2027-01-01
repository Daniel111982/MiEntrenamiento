# Continuidad DanTal — leer primero en cada ventana nueva

Actualizado: 2026-12-30 por Papanatas. Este documento es el resumen corto y vigente.
Si contradice a documentos viejos o a tu memoria de otra ventana, manda este documento,
después DOCUMENTACION/TAREAS.md y la cabecera reciente de ESTADO_ACTUAL.md.
Los bloques fechados 2026-12-29 y 2026-12-30 son los vigentes.

## Seguro anti-subida de estado vacío publicado como 2.108 (2027-01-01)
- Fallo: navegador nuevo vacío aceptó la política 1.5; estadoVacio
  contaba rgpd como dato y el atajo sin base común
  (pendiente && tRemoto<=tMarca) subió el estado casi vacío
  sobrescribiendo la nube completa. Reaceptar guardaba y sincronizaba
  sin descargar antes en la práctica.
- Seguro publicado como 2.108 (dantal-v10.86) con autorización expresa de Daniel 2027-01-01 01:06: estadoVacio ya no cuenta rgpd (el
  consentimiento solo no es dato); estadoCasiVacio nuevo (solo
  configuración, sin registros) fuera del atajo sin base; local vacío
  y nube con datos siempre baja/fusiona conservando la aceptación
  local más nueva (baseRemota+continuar sube después la fusión
  completa, nunca el vacío); guarda dura en planificarSincronizacion
  y al aplicar el plan (ningún plan sube vacío sobre nube con datos);
  nube vacía no recibe el vacío aunque haya pendiente;
  programarGuardadoNube no marca pendiente ni programa subida con el
  estado vacío, y reaceptar sincroniza leyendo primero (baja/fusiona
  antes de subir). Fusión sin base: la aceptación más nueva manda
  entera sin conflicto. Resolver un conflicto eligiendo este
  dispositivo sigue siendo decisión explícita del usuario, fuera del
  seguro automático.
- Detector detectarSeguroSubidaVacio + prueba funcional con el código
  real extraído (local solo rgpd + remoto completo + pendiente
  reciente => bajar con historial remoto y rgpd 1.5; con base tampoco
  sube; casi vacío fusiona; el código anterior reconstruido subía el
  vacío y el detector lo caza). Registro de regresiones a 44 clases.
  --rapido: 74 pasan, 0 fallan, 1 omitida. Contra HEAD 2.107 el caso
  daba plan «subir» con historial []; con el seguro, «bajar».
- Publicada con autorización expresa de Daniel 2027-01-01 01:06.
  Sin SQL ni restauración todavía: recuperar su progreso es el paso
  siguiente, con la mejor copia disponible.

## Crear receta con buscador publicada como 2.107 (2026-12-31)
- Capturas de Daniel 16:42: crear receta solo pintaba 3 huecos
  (Alimento 1/2/3) con un select interminable sin buscador y el
  guardado cortaba a 12 ingredientes (editar una duplicada con más
  los perdía). Autorización expresa de Daniel 16:49: procesar la
  copia local pese al riesgo, preparar la corrección y publicar la
  siguiente versión tras la 2.105; la fila de comida salió como
  2.106 en paralelo, así que esta es la 2.107 (dantal-v10.85).
- Buscador de registrar comida reutilizado con destino diario|receta
  (sin Habituales en receta), botón «＋ Añadir ingrediente», filas
  sin límite con nombre que envuelve, gramos editables con
  decimales y «Quitar» con texto; borrador volcado antes de abrir
  el buscador y antes de repintar al añadir/quitar (nada de lo
  escrito se pierde); guardado dinámico de todas las filas, exige
  al menos un ingrediente y al guardar navega a la ficha.
  Ingrediente de supermercado sin catálogo descargado se conserva
  con su nombre y aviso «sin datos todavía», intentando cargar los
  catálogos una vez por receta y sesión.
- Detector `detectarCrearReceta` en scripts/probar-app.mjs con
  autoprueba que caza el código de la captura (≥10 hallazgos);
  registro de regresiones a 43 clases. --rapido: 73 pasan, 0
  fallan, 1 omitida. Pendiente: prueba en el móvil de Daniel.

## Puerta de publicación de catálogo (preparada en local, sin publicar)
- Daniel, 2026-12-31: «La herramienta debe comprobar estas cosas con cada
  publicación». `scripts/probar-app.mjs --rapido` incluye siempre las cinco
  comprobaciones de catálogo de las tandas 1-3 y la puerta
  «puerta de publicación: coherencia de catálogo tandas 1-3 completa»:
  si alguna falta o no pasa, sale con 1 y no se publica. Registro de
  regresiones a 40 clases. Espera autorización expresa para publicar.

## Nutre fases 1 y 3 (preparadas en local, sin publicar)
- Fase 1 buscador y fase 3 unidades como se toma (bebidas ml taza
  120/240 vaso 330, proteína cazo 30/medio, huevo/pan por unidad,
  chips de cantidad, memoria de última cantidad, ración declarada
  del envase alimenta la cantidad inicial). Detectores en
  `scripts/probar-app.mjs`, registro a 41 clases. Espera autorización
  expresa de Daniel para publicar junto a la puerta de publicación.

## Estado real hoy
- Publicado: 2.89 (dantal-v10.67), bloque 1 + Tabata sobre la 2.88 (dantal-v10.66) en main el 2026-12-30, con autorización expresa
  de Daniel («Autorizo publicar la 2.88»): resolver el conflicto entre
  dispositivos ya no falla sin decir por qué. Incluye la 2.87 con P0-1
  Fase 3 (conflictos persistidos en servidor).
  SQL de la fase 3 ejecutado y verificado en Supabase el 2026-12-30
  (tabla conflictos_sync + RPC guardar/listar/resolver/borrar).
- Incluye P0-1 fase 2 (IDs estables, 2026-12-29) + fase 2.1 (4 reservas) + fase 2.2
  (6 puntos de la revisión/auditoría, 2026-12-30, hecha por Papanatas).
- Daniel probó la 2.87 en su móvil y con dos dispositivos reales
  (conflicto real contra Supabase) y confirmó «Todo ok» el 2026-12-30.
- Fase 4 CORS DESPLEGADA el 2026-12-30 con autorización expresa de
  Daniel («Autorizo redesplegar las 5 funciones»): beta-canjear,
  beta-codigos, coach-ia, google-health y registro redesplegadas en
  Supabase pegando cada index.ts entero. Sondas OPTIONS verificadas
  por Papanatas en las 5: Origin https://dantal-app.pages.dev y
  Origin https://daniel111982.github.io devuelven ese origen en
  Access-Control-Allow-Origin; un Origin ajeno sale sin esa cabecera.
- Pruebas en PC (2.87 local): --rapido 50/51 sin fallos (1 omitida);
  completa 70/84, 13 fallos y 1 omitida (fallos = hueco Windows de
  rutas ESM al pintar pantallas, no regresión). Limitación conocida
  que sigue: herramienta entera en verde fuera de Windows.

## Bloque 2 publicado como 2.90 (2026-12-30)
- Opción A de Daniel (2026-12-28): atrás/adelante como flechas
  circulares ‹/› de 44×44 px sin texto visible, en la misma fila que
  el título centrado; el destino va solo en aria-label («Volver a …»
  / «Adelante a …»). Si falta una flecha se reserva su hueco
  (.atras-hueco, 44 px) para que el título no salte. Sin atrás falso
  en entrada directa: la lógica origen real o padre no cambió.
  Hecho sobre la 2.89 y publicado como 2.90 (dantal-v10.68) el
  2026-12-30 con autorización expresa de Daniel («Autorizo publicar
  el bloque 2 como 2.90»), sin tocar servidor.
- Archivos: js/app.js (pagina()), css/estilos.css (.atras circular,
  .atras-hueco, .barra.con-nav), scripts/probar-app.mjs
  (detectarBloque2 nuevo, detectarVuelta invertido a flecha sola,
  viaje y autoprueba actualizados, registro de regresiones 25→26).
- Pruebas: detector contra el código anterior (2.89) 12 hallazgos y
  0 con el bloque 2; autoprueba reconstruyendo el código anterior
  caza 8. --rapido: 54 pasan, 0 fallan, 1 omitida (pintar
  pantallas). Completa: 97 pasan, 7 fallan, 0 omitidas; los 7 son
  del coach («sigue pensando») y ya fallaban igual en la base 2.89
  sin tocar en este entorno (96 pasan, 7 fallan), no son del bloque
  2. En la completa, supervisión de navegación: 92 pantallas con
  origen real con su flecha, y contraste de flechas en claro y
  oscuro en verde. Sin comprobar: centrado en píxeles y vistazo en
  el móvil real de Daniel (tras publicar).

## P0-1: TERMINADO el 2026-12-30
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
4. CORS por lista de orígenes: HECHA Y DESPLEGADA el 2026-12-30 con
   autorización expresa de Daniel. Las 5 Edge Functions solo devuelven
   CORS a https://daniel111982.github.io y https://dantal-app.pages.dev,
   bloque completo en cada función; sondas OPTIONS verificadas en las 5
   (ambos orígenes devueltos, Origin ajeno sin cabecera).
5. Pruebas: HECHAS para cerrar el P0-1. Herramienta --rapido 50/51 sin
   fallos en el PC, simulación de las 5 funciones y sondas reales tras
   desplegar; Daniel probó la 2.87 en su móvil y con dos dispositivos
   reales y confirmó «Todo ok» el 2026-12-30. Sigue como limitación
   conocida, ya fuera del P0-1, la herramienta entera en verde fuera
   de Windows (hueco ESM al pintar pantallas).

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
P0-1 TERMINADO el 2026-12-30: 2.86 y 2.87 publicadas, SQL de la fase 3
ejecutado y verificado, prueba real con dos dispositivos confirmada por
Daniel («Todo ok») y fase 4 CORS desplegada y verificada con sondas.
El paquete que estaba aparcado hasta cerrar el P0-1 queda desbloqueado,
pero NO autorizado en bloque: siguiente paso es traer a Daniel el orden
propuesto y que él decida por dónde empezar. Nada se publica, despliega
ni ejecuta en SQL sin autorización expresa de Daniel para esa acción
concreta. Aprobar una fase no autoriza la siguiente.

## Contador Tabata restaurado en local (2026-12-30, SIN publicar)
- Captura de Daniel (Pierna A, Burpees): no había forma de lanzar los
  intervalos. Causa: desde el rediseño 2.39 (2026-12-25) el botón solo
  vivía en el panel guiado de arriba del todo y solo si el Tabata era
  la siguiente serie en orden; en su tarjeta no existía. El contador en
  grande (8 rondas, 20 s trabajo / 10 s descanso) seguía en el código.
- Arreglo local en el PC: botón grande «Empezar los intervalos · 8 ×
  20 s trabajo / 10 s descanso» dentro de la tarjeta del ejercicio,
  donde se marca la serie (como el «Cronometrar» de tiempo); fuera el
  panel guiado de arriba y su código muerto (guiado/stepper/
  siguienteTexto). Detector nuevo en scripts/probar-app.mjs que caza el
  código de antes (2 hallazgos) y pasa con la corrección; registro de
  regresiones pasa a 21 clases. --rapido en el PC: 51 pasan, 0 fallan,
  1 omitida. Respaldo previo en el escritorio:
  respaldo-papanatas-tabata-20261230.
- Similares revisados: métodos solo normal/pirámide/descendente/Tabata
  (no hay EMOM/AMRAP/HIIT); ejercicios por tiempo conservan su
  «Cronometrar» en la tarjeta y el detector lo vigila.
- SIN publicar, sin commit: publicar requiere autorización expresa
  aparte de Daniel. Ojo al integrar: el PC va sobre la 2.87 y el
  remoto ya publicó la 2.88 (a41c4d7, conflictos) sin tocar la zona
  Tabata; el arreglo se integra encima sin pisarla.

## No mezclar (esto confunde a las ventanas nuevas)
- Paquete que estaba aparcado hasta cerrar P0-1 (ya cerrado el 2026-12-30):
  Ciencia en claro revista/automática, globo idea/problema y corrección de
  errores siguen esperando el orden y la autorización de Daniel. El
  bloque 1 (círculo i, nombre/vídeo, botón invisible, tabla de series A)
  se publicó en la 2.89 y el bloque 2 (flechas sin texto) en la 2.90
  (ver arriba).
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

## Fase 4 CORS desplegada (2026-12-30) — P0-1 terminado
Las 5 Edge Functions (beta-canjear, beta-codigos, coach-ia,
google-health y registro) solo devuelven CORS a
https://daniel111982.github.io y https://dantal-app.pages.dev, bloque
completo en cada función, herramienta --rapido 50/51 sin fallos.
Redesplegadas en Supabase el 2026-12-30 con autorización expresa de
Daniel («Autorizo redesplegar las 5 funciones»), pegando cada index.ts
entero, sin tocar configuración, secretos ni datos. Sondas OPTIONS
verificadas por Papanatas en las 5: ambos orígenes permitidos se
devuelven en Access-Control-Allow-Origin y un Origin ajeno sale sin
esa cabecera. Sin publicar versión nueva por esta acción: publicar
sigue necesitando autorización expresa aparte de Daniel. Con esto el
P0-1 queda TERMINADO.

## Bloque 3 publicado como 2.91 (2026-12-30)
- Globo A+C: botón redondo bombilla desactivable (Perfil → Ayuda),
  tarjeta destacada en Hoy (al final) y Perfil, entrada Perfil y botón
  en el coach, sobre el formulario/bandeja existentes.
- Envío a Supabase por RPC (sin Edge Function nueva):
  supabase/esquema-incidencias.sql ejecutado en Supabase con autorización expresa de Daniel («Success. No rows returned», tabla incidencias verificada). Cola local
  «pendiente» sin sesión/red/SQL; idempotente por cliente_id; RLS,
  admin por perfiles.admin, límite 10/hora.
- Corrección supervisada: auto-resolver solo problema con coincidencia
  real y puntos>=4 (idea o pista IA sola escalan); cierre del círculo
  «¿Quedó resuelto?»; si sigue, vuelve a escalada.
- Detector bloque 3, regresiones 27. --rapido 55/56, 0 fallos, 1 omitida.
- Publicado como 2.91 (dantal-v10.69) el 2026-12-30 con autorización expresa de Daniel. Pendiente prueba real envío/bandeja/confirmación y vistazo en su móvil.

## Bloque 4 Ciencia en claro publicado como 2.92 (2026-12-30)
- Revista en Hoy: cabecera con «Ver todo» y carrusel de 8 piezas con
  categoría/evidencia; guardar piezas (local, filtro Guardadas).
- Automática A: Supabase fuente viva, SQL preparado en
  supabase/esquema-ciencia.sql ejecutado el 2026-12-30 con autorización expresa («Success. No rows returned», tabla ciencia_piezas verificada) (tabla ciencia_piezas con
  estados en_cola/publicada/archivada, lectura pública solo
  publicadas con fecha llegada, escritura solo admin, máximo
  2/semana en servidor, fuente primaria PMID obligatoria).
  Cliente: consulta como mucho 1 vez/día con caché local; sin SQL o
  sin red, piezas de serie. Publicado como 2.92 (dantal-v10.70) el 2026-12-30 con autorización expresa de Daniel. Pendiente: prueba real metiendo pieza en cola y publicándola, y vistazo en su móvil.
- Pruebas --rapido: 56 pasan, 0 fallan, 1 omitida. Detector bloque 4
  caza el código anterior; registro de regresiones 27→28.

## Bloque 5 seguridad anti-copia gratuita (preparado en local 2026-12-30, sin publicar)
- AVISO_DERECHOS.md + aviso en README + tarjeta «Derechos de DanTal» en Perfil → Cómo funciona.
- DOCUMENTACION/CONDICIONES_USO_BORRADOR.md: no mostrar ni pedir aceptación hasta titular/contacto legal y revisión profesional.
- DOCUMENTACION/SEGURIDAD_ANTICOPIA.md: lista doble factor para que Daniel la active cuenta a cuenta (no activado), especificación pruebas entre cuentas y copia restaurada solo con autorización aparte, y lo de pago a futuro solo con usuarios/ingresos.
- Detector bloque 5 en scripts/probar-app.mjs (registro 29 clases); --rapido 57 pasan, 0 fallan, 1 omitida.

## 2.96 publicada: cabeceras enteras y supervisión que caza lo que cazaba Daniel (2026-12-30)
- Captura de Daniel 18:48: «¿Una idea o un probl...» descuadrado y
  sin leerse entero. Causa: `.barra.con-nav h1` con nowrap+ellipsis
  desde el bloque 2. Auditoría: 85 llamadas a pagina() (76 con
  subtítulo), títulos literales más largos «Privacidad y protección
  de datos (RGPD)», «Configuración de tu coach con IA», «¿Una idea
  o un problema?»; la herramienta visual ya medía 20 recortes de h1
  en 6 pantallas fotografiadas (idea, sesión, ciencia, conexiones,
  ejercicio, saludo de Hoy) pero «texto cortado» no bloqueaba.
- Corrección patrón único: título en dos líneas equilibradas
  (text-wrap: balance, sin nowrap/elipsis), subtítulo alineado en
  la misma caja y flex-basis 170 px para que «En línea» baje de
  fila en vez de estrangular el título. Detector detectarCabecera
  en probar-app y cabeceras bloqueantes en la herramienta visual
  (h1 nowrap/elipsis, h1 que no cabe, centros título/subtítulo).
- Daniel 18:51: «La herramienta debería detectar este tipo de
  fallos que estoy detectando». Revisión de los recientes:
  icono como texto (modal no fotografiado ni barrido de código;
  cubierto desde 2.84), conflicto/SQL ambiguo (la RPC se simulaba
  en el cliente y el SQL nunca se ejecutaba; detector nuevo
  detectarSqlAmbiguo sobre todo supabase/*.sql y repo alineado con
  el SQL ya corregido en servidor), nombre personal (nadie barría
  textos visibles buscando identidad del administrador; cubierto
  desde 2.94), «Tus mensajes» que no desplegaba (se fotografiaba
  abierto por código, sin tocar; toque real desde 2.95 y carrera
  de espera de ruta corregida en la herramienta), título recortado
  (se medía pero no bloqueaba; bloqueante desde 2.96). El viaje
  visual esperaba aún el texto de píldora anterior al bloque 2
  (12 falsos avisos): ahora lee el destino en aria-label.
- Pruebas: --rapido 61 pasan, 0 fallan, 1 omitida; completa
  103/111 con los 8 fallos coach/Hoy ya presentes en la base;
  visual 56 capturas, cortados 0, cabeceras 0 y viaje 15 pasos
  0 problemas, salida 0.
- Huecos honestos: móvil real y PWA instalada de Daniel, cuenta
  real y servidor en vivo (SQL ejecutado contra Postgres, RLS
  entre cuentas, borrado real), gesto atrás físico, teclado,
  micrófono y temporizador sobre la serie. Se cubren con prueba
  real de Daniel tras publicar y autorizaciones concretas; no se
  fingen en la herramienta.
- Publicada el 2026-12-30 con autorización expresa de Daniel («Autorizo publicar la 2.96»); pendiente su prueba en el móvil.

## 2.97 publicada: cabecera centrada de verdad (2026-12-30)
- Captura de Daniel 19:38 sobre la 2.96: título entero pero «no
  queda bien centrado». Causa: la fila flex dejaba flecha de 44 px
  a la izquierda y «En línea» + hueco de adelante a la derecha;
  la caja título+subtítulo nacía desplazada. El detector solo
  comparaba título y subtítulo entre sí y la herramienta solo
  fotografiaba 360/320, donde «En línea» baja de fila.
- Medición con detector nuevo de desviación del centro real de
  la pantalla y viewport 393x852 (ancho de su móvil): 30 de 84
  capturas descentradas 26–39 px a la izquierda, en 12 pantallas;
  «¿Una idea o un problema?» 39 px a 393.
- Corrección patrón único: lados agrupados (.barra-lado) en
  columnas iguales 1fr auto 1fr; el título queda en el centro
  exacto sin que flechas, «En línea» o el extra lo desplacen.
  Detector bloqueante de desviación >4 px en la herramienta
  visual (360, 320 y 393), detectarCabecera exige las columnas
  iguales y registro de regresiones 34 clases.
- Pruebas: --rapido 61 pasan, 0 fallan, 1 omitida; visual 84
  capturas, cabeceras 0, salida 0.
- Publicada el 2026-12-30 con autorización expresa de Daniel
  («Autorizo publicar la 2.97»); pendiente su prueba en el móvil.

## 2.98 publicada: cabecera simétrica opción A (2026-12-31)
- Capturas de Daniel 00:14 sobre la 2.97: en Hoy la flecha
  adelante caía a otra fila por «En línea» + avatar; en Ciencia
  el título largo quedaba pisado y recortado. Pidió simetría.
- Auditoría: lado derecho con flex-wrap; detector nuevo sobre la
  2.97: 12 de 84 capturas con control por encima de las letras.
- Tres opciones visuales con sus datos; Daniel eligió la A el
  2026-12-31: utilidad («En línea» y avatar/extra) en los
  extremos y título entero centrado entre flechas en la misma
  fila y altura, rejilla 44px 1fr 44px con huecos reservados.
- Detector bloqueante de flechas en filas distintas y solape
  control/título; registro de regresiones 35 clases.
- Pruebas: --rapido 61 pasan, 0 fallan, 1 omitida; visual 84
  capturas, cabeceras 0, salida 0.
- Publicada el 2026-12-31 con autorización expresa de Daniel
  («Autorizo publicar la 2.98»); pendiente su prueba en el móvil
  en Hoy y en la pieza de Ciencia.

## 2.99 publicada: tanda 1 de incoherencias de catálogo (2026-12-31)
- Daniel confirmó orden 1-2-3 con alcance: tanda 1 completa
  (nombre/técnica + guías por patrón + vídeo Technogym preset casa),
  tanda 2 mínima y tanda 3 títulos/generador primero. Reparto con
  Duende sin duplicar; su listado de tanda 2/3 va en texto.
- Auditoría ejercicio a ejercicio sobre los 228: guías 85 correctas,
  66 genéricas aceptables y 77 mal guiadas (44 de otro movimiento y
  33 con frase errónea); nombre/técnica 15 contradicciones
  confirmadas y 14 entradas dudosas.
- Corrección: guías propias (abductores, aductores, patada de glúteo,
  core en flexión/elevación/antirrotación, rueda, dead bug,
  antebrazo, agarre, pullover, fondos, frontal, salto, cardio,
  tibial, sissy, nórdico, prensa, isométrico, deslizante, thruster,
  landmine, unilateral de pierna, pike), GUIA_EJERCICIO desacoplado
  del dibujo y reedición neutra de bíceps/bisagra/empuje/tirón.
  Nombre/técnica: 15 confirmadas corregidas (unidades, equipo,
  apoyos, búlgara con peso corporal, aductores y tibial como
  músculos propios, tobillera, agarre estrecho, zancadas alternadas)
  y dudosas claras; prensa horizontal y press militar quedan como
  estaban porque el medio verificado (GIF lying/wide) manda.
- Vídeo Technogym: con preset casa/corporal se ocultaba la tarjeta
  y también el reproductor (21 ejercicios sin vídeo en ficha).
  Ahora tarjetaTechnogymVisible decide solo la máquina; el vídeo
  de técnica se ve siempre.
- Detector permanente en lint-catalogo (guiaClave por patrón +
  contradicciones nombre/técnica/desc), autoprueba cazando el alias
  viejo abductores→zancada; registro de regresiones 36 clases.
  Sin tocar ids, historial ni récords.
- Pruebas: lint 228/228; --rapido 63 pasan, 0 fallan, 1 omitida;
  completa 105/113 con los 8 fallos coach/Hoy ya presentes en la
  base; visual 84 capturas salida 0 y fichas abductores/crunch con
  preset casa fotografiadas con vídeo presente (iframe) y guía propia.
  Publicada el 2026-12-31 con autorización expresa de Daniel
  («Publica», tras aparcarla por el problema del ordenador);
  pendiente su prueba en el móvil.

## 2.100 publicada: selector Automático | Manual (2026-12-31)
- Captura de Daniel 13:35 sobre la 2.99, «Calorías y proteína»:
  el botón «Ajustar según mi evolución» era un óvalo enorme con
  las letras fuera tapando «Objetivo fijo» y no se sabía si estaba
  en automático o manual. Tres opciones visuales; Daniel eligió
  la A el 2026-12-31 y autorizó procesar la copia local.
- Selector Automático | Manual a todo el ancho, mitad elegida en
  teal, estado «Estás en automático/manual» junto al control y
  «Objetivo fijo (kcal, solo en manual)» debajo, deshabilitado
  fuera de manual. Los tres modos reales se ordenan en dos sin
  cambiar cálculo ni datos: manual = kcalManual con número;
  automático = sin fijo, conservando adaptativo (ajuste según
  evolución) o cálculo base según lo guardado, y la frase lo dice.
- Detector permanente detectarSelectorModoKcal en el repo y
  bloqueante visual de letras fuera/solape/modo sin estado;
  registro de regresiones 37 clases.
- Pruebas: --rapido 64 pasan, 0 fallan, 1 omitida; visual 90
  capturas salida 0 con botones/modo 0; toque real automático →
  manual (2400) → automático verificado con datos de Daniel,
  guardado adaptativo=true y kcalManual=null al volver.
- Publicada el 2026-12-31 con autorización expresa de Daniel
  («Autorizo publicar la 2.100»); pendiente su prueba en el
  móvil. Tanda 2 y 3 de catálogo después.

## Tanda 2 mínima preparada en local, sin publicar (2026-12-31)
- Sobre la 2.100 (fa7bc52), con confirmación expresa de Daniel de seguir
  pese al aviso. Alcance mínimo acordado: de los 62 ejercicios con pasos
  genéricos, solo los que describían otro ejercicio o no decían nada del
  suyo. 17 con pasos propios nuevos en js/tecnica.js (jalón con banda de
  rodillas, lateral en polea a un brazo, press de pecho/inclinado en
  máquina sentado, hip thrust con banco y barra, hack squat apoyado,
  remo a una mano con apoyo, remo en polea sin apoyo, flexiones cerradas
  manos juntas, zancada atrás, superman en Y, press de hombros con
  banda/máquina, curl con banda alternando y sentadillas goblet/peso
  corporal). El resto de genéricos correctos quedan intactos.
- Detector nuevo en scripts/probar-app.mjs: falla con el código anterior
  (64 pasan, 1 falla) y pasa con la corrección. --rapido: 65 pasan,
  0 fallan, 1 omitida. Sin publicar: publicada con autorización expresa de Daniel el 2026-12-31 expresa de
  Daniel para salir como siguiente versión (2.101).

## Tanda 3 publicada como 2.102 (2026-12-31)
- Sobre la 2.101 publicada: títulos de vídeo con el nombre del
  ejercicio (miniatura, botón de vídeos y tarjeta Vídeo) y
  scripts/generar-gifs.mjs puesto al día con los 192 GIF en uso
  (antes 75, con el jalón viejo); regenerar ya no borraría GIF
  válidos. Sin vídeo nuevo. Detector nuevo en probar-app.mjs;
  --rapido 66 pasan, 0 fallan, 1 omitida. Publicada como 2.102
  (dantal-v10.80) con autorización expresa de Daniel el 2026-12-31.

## Tarjeta de ejercicio opción A publicada como 2.103 (2026-12-31)
- Captura de Daniel 15:12 (Torso B): el nombre parecía texto y
  llevaba a cómo se hace; «Pirámide» parecía botón y no se tocaba,
  «sugerido 80 s» al revés; rayo y ⇄ sin texto; nombre largo pisado.
  «Esto pasara en más revisa todo y pásalo a la herramienta» (15:13).
  Daniel eligió la opción A con símbolo en «Cómo se hace» (15:16).
- Sobre la 2.102 publicada (tandas 2 y 3 ya en main): tarjeta por
  ejercicio con nombre en negrita, etiqueta suave, descanso agrupado
  con «Usar sugerido» y botones ▶ Cómo se hace / ⚡ Método /
  ⇄ Cambiar; misma clase en sesión en curso y en toda la app
  (iconos no universales con texto, enlace fuerte con caja, hueco
  inferior para que el globo no tape). Sin leyenda recortada.
- Herramienta: detector bloqueante nuevo de tocables en la visual
  (tocable sin caja, etiqueta rellena, botón sin verbo, icono sin
  texto, texto pisado, globo tapando) con la sesión sembrada con
  los nombres más largos; contra la 2.102 cazó 207 en 90 capturas
  y la demo de la captura caza 5 con la sesión actual en 0.
  Detector estático en probar-app y registro de regresiones 38.
- Pruebas: --rapido 67 pasan, 0 fallan, 1 omitida; visual 90
  capturas salida 0 con tocables 0. Publicada como 2.103
  (dantal-v10.81, commit ed5a2cc0772f3ec198ea68c305f9bf96d5a4b169)
  con autorización expresa de Daniel el 2026-12-31 y verificada
  en vivo en GitHub Pages y dantal-app.pages.dev.

## Puerta de sesión publicada como 2.104 (2026-12-31)
- Captura de Daniel 16:07: antes entraba directamente; la instalada
  pedía acceso y respondía «No hay conexión con el servidor. Revisa
  tu internet» con 4G funcionando, y en Chrome con el enlace entraba.
  Causa: con sesión guardada, si validar el perfil fallaba por red y
  navigator.onLine era true, la puerta local no abría y caía a login.
- Corrección: fallo de red o 5xx al validar la sesión abre la app en
  local con los datos del dispositivo y reintenta la nube (30 s,
  primer plano, online); sesión rechazada (401/403) sigue pidiendo
  acceso. El error ya no culpa a su internet.
- Herramienta: detector detectarPuertaSesion con autoprueba que caza
  el código de la captura, registro de regresiones 39, y escenario
  en la visual con sesión sembrada y servidor inalcanzable que debe
  entrar en local (bloqueante).
- Pruebas: --rapido 68 pasan, 0 fallan, 1 omitida; visual 90
  capturas salida 0 y puerta de sesión 0 problemas. Publicada como
  2.104 (dantal-v10.82, commit
  e05662c7fe5e2124ee9b9fcce11a977c582206c7) con autorización
  expresa de Daniel el 2026-12-31 16:08 y verificada en vivo en
  GitHub Pages y dantal-app.pages.dev; pendiente su prueba en la
  instalada.
