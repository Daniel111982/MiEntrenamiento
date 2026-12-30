// =====================================================================
// Asistente automático de ideas e incidencias + base de conocimiento
// =====================================================================
// Motor de reglas puro (sin DOM y sin tocar nada): lee el mensaje que ha
// enviado un usuario y decide si hay una solución sencilla y segura que la
// propia app pueda aplicar sola. Lo que no reconoce, o lo que implicaría
// cambios de fondo, se escala para que lo apruebe la cuenta maestra.
//
// Fase H: CASOS es además la base de conocimiento de la app que usa el
// coach (js/coach.js). Cada tema lleva sus rutas reales (las del bloque
// RUTAS de app.js), una respuesta breve con los nombres visibles y un
// «para qué» corto del que se genera el mapa de DanTal para la IA.
// Los temas marcados `soloChat` responden en el chat de tu entrenador pero NO
// resuelven incidencias por sí solos: una idea o un fallo sobre esa
// pantalla se sigue escalando a la cuenta maestra como hasta ahora.
//
// Aquí solo hay lógica: quien aplica la acción de verdad es app.js, que
// además puede enriquecer la decisión con la IA de tu entrenador si está activada.

// Quita acentos, mayúsculas y signos: así «Contraseña» y «contrasena» coinciden.
const sinAcentos = t => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const normalizar = t => sinAcentos(t).replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------------
// Acciones que la app puede hacer por sí sola.
// Solo se listan las seguras y reversibles: nada de borrar datos ni de
// cambiar el programa del usuario sin que lo pida.
// ---------------------------------------------------------------------
export const ACCIONES = {
  actualizar_app: {
    nombre: 'Actualizar la app',
    segura: true,
    recarga: true,
    descripcion: 'Se limpia la copia guardada para que cargue la última versión publicada.',
  },
  limpiar_cache: {
    nombre: 'Limpiar y recargar',
    segura: true,
    recarga: true,
    descripcion: 'Se vacía la copia guardada y se recarga la app para dejarla como nueva.',
  },
  activar_avisos: {
    nombre: 'Activar los avisos',
    segura: true,
    descripcion: 'Se activan los recordatorios y se pide permiso al navegador para poder avisarte.',
  },
  responder: {
    nombre: 'Responder con una guía',
    segura: true,
    descripcion: 'Se responde con los pasos a seguir y el enlace a la pantalla correcta.',
  },
};

export const esAccionSegura = a => Boolean(ACCIONES[a]?.segura);

// ---------------------------------------------------------------------
// Catálogo de casos / temas de la app. Las claves van ya normalizadas
// (sin acentos ni mayúsculas). Las frases largas puntúan más que las
// palabras sueltas. `enlaces` son rutas hash SIN «#» que existen en el
// bloque RUTAS de app.js; `texto` es el nombre visible de destino.
// `respuesta` es lo que se dice al resolver una incidencia (puede dar
// por hecho que app.js ha aplicado la acción); `respuestaChat`, cuando
// existe, es la versión honesta para el chat, donde no se ha aplicado
// nada todavía.
// ---------------------------------------------------------------------
export const CASOS = [
  // --- Problemas que la app puede arreglar sola ---
  {
    id: 'actualizar_app',
    nombre: 'Forzar la actualización',
    corto: 'Actualizar la app',
    paraQue: 'versión y novedades',
    accion: 'actualizar_app',
    categorias: ['app'],
    enlaces: [
      { ruta: 'ajustes/acerca', texto: 'Cómo funciona · versión y actualizaciones' },
      { ruta: 'ajustes/versiones', texto: 'Historial de versiones' },
    ],
    claves: [
      'no se actualiza', 'no me actualiza', 'no se me actualiza', 'no se ha actualizado', 'no se me ha actualizado',
      'sigue la version antigua', 'version antigua', 'version vieja', 'no veo los cambios', 'no veo los nuevos cambios',
      'sigue igual que antes', 'no sale la version nueva', 'no aparece lo nuevo', 'no veo lo nuevo', 'no me sale lo nuevo',
      'sigo viendo lo mismo', 'no carga la version nueva', 'actualizar la app', 'como actualizo', 'actualizar dantal',
      'que version tengo', 'version instalada', 'hay una version nueva',
    ],
    respuesta: 'He limpiado la copia guardada para que cargue la última versión. Toca «Recargar la app» y verás los cambios.',
    respuestaChat: 'Si no ves la versión nueva, entra en Perfil → Ayuda → «Cómo funciona»: abajo tienes la versión instalada y el botón «Actualizar ahora» si hay una disponible. El historial de cambios está en «Información y versión».',
  },
  {
    id: 'limpiar_cache',
    nombre: 'Limpiar y recargar',
    corto: 'Si la app va mal',
    paraQue: 'recargar la app',
    accion: 'limpiar_cache',
    categorias: ['app'],
    enlaces: [{ ruta: 'ajustes/acerca', texto: 'Cómo funciona' }],
    claves: [
      'va muy lento', 'va lento', 'se queda en blanco', 'pantalla en blanco', 'se queda cargando', 'se queda pensando',
      'se queda pillada', 'se queda colgada', 'se queda atascada', 'se cierra sola', 'se cierra de golpe', 'no abre',
      'no me abre', 'falla al abrir', 'va rara', 'va raro', 'se ve raro', 'se ve mal', 'no funciona bien', 'no responde',
      'se bloquea', 'no me carga bien',
    ],
    respuesta: 'He vaciado la copia guardada y he dejado la app limpia. Toca «Recargar la app» y debería ir fina otra vez.',
    respuestaChat: 'Prueba primero a cerrar y reabrir la app. Si sigue yendo mal, cuéntamelo desde Perfil → Ayuda → «¿Una idea o un problema?» y la app puede limpiar su copia guardada y recargar sin tocar tus datos.',
  },
  {
    id: 'activar_avisos',
    nombre: 'Activar los avisos',
    corto: 'Avisos que no llegan',
    paraQue: 'permiso de avisos',
    accion: 'activar_avisos',
    categorias: ['app', 'entrenamiento'],
    enlaces: [{ ruta: 'ajustes/recordatorios', texto: 'Recordatorios' }],
    claves: [
      'no me avisa', 'no me avisan', 'no me llega el aviso', 'no me llegan los avisos', 'no me llega el recordatorio',
      'no me llegan los recordatorios', 'no me suena', 'no recibo notificaciones', 'no me salen las notificaciones',
      'no me notifica', 'no me notifican', 'recordatorio no funciona', 'los recordatorios no funcionan',
      'no me avisa para entrenar', 'no me avisa de entrenar', 'no me avisa los dias',
    ],
    respuesta: 'He activado los recordatorios y el permiso de avisos. A partir de ahora te avisaré los días de entreno a tu hora.',
    respuestaChat: 'Revisa Perfil → Recordatorios: ahí activas el aviso de los días de entreno y su hora. El aviso llega si la app está abierta o instalada en segundo plano, y el navegador tiene que tener concedido el permiso de notificaciones; si lo denegó, se cambia desde los ajustes del navegador.',
  },

  // --- Dudas que se resuelven respondiendo con una guía ---
  {
    id: 'cambiar_clave',
    nombre: 'Contraseña y cuenta',
    corto: 'Contraseña/cuenta',
    paraQue: 'recuperar acceso',
    accion: 'responder',
    enlaces: [
      { ruta: 'recuperar-clave', texto: 'Recuperar contraseña' },
      { ruta: 'ajustes/seguridad', texto: 'Seguridad (bloqueo local)' },
      { ruta: 'login', texto: 'Iniciar sesión' },
    ],
    claves: [
      'cambiar la contrasena', 'cambiar contrasena', 'cambiar mi clave', 'cambiar la clave', 'no recuerdo la contrasena',
      'he olvidado la contrasena', 'olvide la contrasena', 'recuperar la contrasena', 'recuperar contrasena',
      'poner contrasena', 'quitar la contrasena', 'quitar contrasena', 'bloquear la app', 'contrasena', 'clave de acceso',
      'no puedo entrar', 'cerrar sesion', 'iniciar sesion', 'mi cuenta', 'borrar mi cuenta', 'eliminar mi cuenta',
    ],
    respuesta: 'Si tu cuenta es en la nube, recupera la contraseña desde la pantalla de acceso («Recuperar contraseña» te manda un correo). El bloqueo con contraseña de este dispositivo se gestiona en Perfil → Seguridad.',
  },
  {
    id: 'exportar_datos',
    nombre: 'Copia de seguridad',
    corto: 'Copia de seguridad',
    accion: 'responder',
    enlaces: [{ ruta: 'ajustes/datos', texto: 'Tus datos' }],
    claves: [
      'exportar los datos', 'exportar mis datos', 'copia de seguridad', 'hacer una copia', 'guardar mis datos',
      'perder mis datos', 'pasar los datos a otro movil', 'pasar los datos a otro telefono', 'cambiar de movil',
      'cambiar de telefono', 'recuperar mis datos', 'descargar mis datos', 'importar una copia', 'exportar a csv',
      'descargar el historial',
    ],
    respuesta: 'En Perfil → Datos y privacidad → «Tus datos» descargas una copia de seguridad de todos tus datos y puedes volver a importarla en otro dispositivo. Ahí también está la descarga del historial en CSV.',
  },
  {
    id: 'cambiar_programa',
    nombre: 'Generar o cambiar el programa',
    corto: 'Programa/objetivo',
    paraQue: 'objetivo y días',
    accion: 'responder',
    enlaces: [
      { ruta: 'ajustes/perfil', texto: 'Objetivo y programa' },
      { ruta: 'programa/sesiones', texto: 'Entrena · Semana' },
    ],
    claves: [
      'cambiar el programa', 'cambiar mi rutina', 'cambiar la rutina', 'cambiar los dias', 'cambiar de dias',
      'cambiar el objetivo', 'otro programa', 'rehacer el programa', 'cambiar el entrenamiento', 'cambiar el perfil',
      'generar un programa', 'generar programa', 'crear un programa', 'nuevo programa', 'programa nuevo',
      'regenerar el programa', 'empezar un ciclo', 'nuevo ciclo', 'cambiar la frecuencia', 'cambiar la duracion',
    ],
    respuesta: 'En Perfil → «Objetivo y programa» cambias objetivo, días, frecuencia, duración, material y enfoque; al guardar se crea un programa nuevo sin perder tu historial ni tus récords. El generador usa el equipamiento de «Tu gimnasio».',
  },
  {
    id: 'nuevo_ejercicio',
    nombre: 'Crear un ejercicio propio',
    corto: 'Ejercicio propio',
    paraQue: 'crear los tuyos',
    accion: 'responder',
    enlaces: [
      { ruta: 'ejercicios/nuevo', texto: 'Crear ejercicio' },
      { ruta: 'ejercicios/mios', texto: 'Mis ejercicios' },
      { ruta: 'ejercicios', texto: 'Entrena · Ejercicios' },
    ],
    claves: [
      'crear un ejercicio', 'anadir un ejercicio', 'nuevo ejercicio', 'agregar un ejercicio', 'no encuentro un ejercicio',
      'falta un ejercicio', 'crear mi ejercicio', 'ejercicio propio', 'anadir ejercicios', 'meter un ejercicio',
      'crear una maquina', 'no encuentro una maquina', 'mis ejercicios', 'editar mi ejercicio',
    ],
    respuesta: 'En Entrena → Ejercicios → «Crear ejercicio» añades tus propias máquinas o variantes, con su músculo y material, y aparecen junto al resto del catálogo para usarlas en tus sesiones. Las tuyas se listan en «Mis ejercicios».',
  },
  {
    id: 'registrar_comida',
    nombre: 'Registrar la comida',
    corto: 'Diario de comida',
    accion: 'responder',
    enlaces: [
      { ruta: 'nutricion', texto: 'Nutre · Diario' },
      { ruta: 'nutricion/escaner', texto: 'Escáner' },
      { ruta: 'nutricion/foto-comida', texto: 'Cámara mágica' },
    ],
    claves: [
      'registrar la comida', 'apuntar la comida', 'anadir comida', 'registrar lo que como', 'apuntar lo que como',
      'diario de comidas', 'donde apunto la merienda', 'registrar un snack', 'apuntar el snack', 'no se como apuntar la comida', 'contar calorias', 'contar las calorias', 'contar macros',
      'anotar lo que como', 'donde apunto lo que como', 'apuntar una comida', 'registrar una comida', 'donde registro una comida', 'registro una comida',
    ],
    respuesta: 'En Nutre → Diario apuntas lo que comes y bebes por comida (desayuno, comida, snack y cena) y la app calcula calorías, proteína, hidratos y grasa. También puedes registrar con el Escáner de código de barras o con la Cámara mágica: foto al plato y te estima las calorías.',
  },
  {
    id: 'ver_progreso',
    nombre: 'Progreso, historial y récords',
    corto: 'Progreso/récords',
    paraQue: 'historial y marcas',
    accion: 'responder',
    enlaces: [
      { ruta: 'seguimiento/records', texto: 'Récords' },
      { ruta: 'seguimiento/historial', texto: 'Historial de sesiones' },
      { ruta: 'seguimiento/progreso', texto: 'Progreso por ejercicio' },
      { ruta: 'seguimiento/informe', texto: 'Informe semanal' },
    ],
    claves: [
      'ver mi progreso', 'ver el progreso', 'ver mis records', 'ver mis marcas', 'ver la evolucion', 'ver mi evolucion',
      'graficas de progreso', 'ver mis medidas', 'ver mi historial', 'mi historial', 'mis records',
      'informe semanal', 'mis logros', 'ver mis sesiones',
    ],
    respuesta: 'En Evoluciona tienes tu resumen, y en Fuerza el progreso por ejercicio y tus Récords; el Historial guarda cada sesión hecha y el Informe semanal resume tu semana. Toca un ejercicio en Progreso para ver su gráfica.',
  },
  {
    id: 'cambiar_usuario',
    nombre: 'Cambiar de usuario',
    corto: 'Usuarios del dispositivo',
    paraQue: 'varias cuentas',
    accion: 'responder',
    enlaces: [{ ruta: 'usuarios', texto: 'Usuarios de este dispositivo' }],
    claves: [
      'cambiar de usuario', 'anadir otro usuario', 'otra persona', 'crear otro usuario', 'cambiar de cuenta',
      'varios usuarios', 'otro perfil', 'usar la app dos personas',
    ],
    respuesta: 'Sin cuenta en la nube puedes tener varios usuarios en el mismo dispositivo: en Perfil → «Usuarios de este dispositivo» cambias de uno a otro o creas uno nuevo, cada uno con su programa e historial.',
  },
  {
    id: 'como_funciona',
    nombre: 'Cómo funciona la app',
    corto: 'Cómo funciona',
    paraQue: 'ciclos y ayuda',
    accion: 'responder',
    enlaces: [
      { ruta: 'ajustes/acerca', texto: 'Cómo funciona' },
      { ruta: 'ajustes/idea', texto: '¿Una idea o un problema?' },
      { ruta: 'ajustes/avisos', texto: 'Avisos' },
    ],
    claves: [
      'como funciona', 'no se como funciona', 'no entiendo la app', 'no se usar', 'no se como usar', 'como se usa',
      'ayuda para usar', 'manual', 'tutorial', 'explicame', 'no entiendo nada', 'reportar un fallo',
      'sugerir una mejora', 'enviar una idea', 'donde escribo una idea',
    ],
    respuesta: 'En Perfil → Ayuda → «Cómo funciona» te explico los ciclos, las cargas sugeridas, la nutrición y la seguridad. También tienes iconos ⓘ por toda la app, y en «¿Una idea o un problema?» me cuentas lo que mejorarías; la respuesta te llega a «Avisos».',
  },

  // --- Temas de la app para el chat de tu entrenador (soloChat) ---
  {
    id: 'ciencia_en_claro',
    nombre: 'Ciencia en claro',
    corto: 'Ciencia en claro',
    paraQue: 'noticias y datos con estudios detrás',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'ciencia', texto: 'Ciencia en claro' }],
    claves: [
      'ciencia en claro', 'noticias de entrenamiento', 'noticias de nutricion', 'datos interesantes',
      'que dice la ciencia', 'estudios de entrenamiento', 'estudios de nutricion', 'seccion de noticias',
      'donde estan las noticias', 'articulos de ciencia', 'evidencia cientifica',
    ],
    respuesta: '«Ciencia en claro» es la sección de DanTal con noticias y datos de entrenamiento, nutrición, suplementos y descanso, solo cuando hay estudios serios detrás. Cada pieza dice qué se encontró, qué significa para ti, el matiz y la fuente original. La tienes en Hoy y en Perfil → Ayuda.',
  },
  {
    id: 'importar_salud',
    nombre: 'Importar datos de salud',
    corto: 'Importar salud',
    paraQue: 'CSV/JSON u hoja',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'ajustes/salud', texto: 'Datos de salud' },
      { ruta: 'seguimiento/pasos', texto: 'Actividad diaria' },
      { ruta: 'seguimiento/medidas', texto: 'Peso y medidas' },
    ],
    claves: [
      'importar salud', 'importar datos de salud', 'datos de salud', 'health connect', 'google fit',
      'importar el peso', 'importar mi peso', 'traer mi peso', 'importar pasos',
      'traer los pasos', 'archivo csv de salud', 'sincronizar una hoja', 'hoja de google',
    ],
    respuesta: 'En Perfil → Conexiones → «Datos de salud» importas un archivo CSV (hoja de cálculo) o JSON (archivos de datos de otra aplicación) exportado de Google Fit, Health Connect, tu reloj u otra app: DanTal lee el peso, la grasa, los perímetros y la actividad diaria que encuentre, y te pide confirmación antes de guardar. Y si usas Google Health, puedes conectarlo en Perfil → Conexiones para que pasos, sueño, peso y pulso en reposo lleguen solos.',
  },
  {
    id: 'google_health',
    nombre: 'Conectar Google Health',
    corto: 'Google Health',
    paraQue: 'reloj y sueño',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'ajustes/conexiones', texto: 'Conexiones · Google Health' },
      { ruta: 'seguimiento/pasos', texto: 'Actividad diaria' },
    ],
    claves: [
      'google health', 'conectar google health', 'conectar mi reloj', 'conecto mi reloj', 'mi reloj', 'pixel watch', 'fitbit',
      'sincronizar google health', 'desconectar google health', 'borrar lo importado',
      'pasos del reloj', 'sueno del reloj', 'pulso en reposo', 'frecuencia cardiaca en reposo',
    ],
    respuesta: 'En Perfil → Conexiones conectas Google Health con tu consentimiento: DanTal lee, solo en lectura, tus pasos, distancia, calorías, minutos activos, peso, grasa, sueño y pulso en reposo (la primera vez, 30 días). Lo que apuntes a mano manda y no se pisa. Desde la misma pantalla sincronizas cuando quieras, desconectas y borras lo traído. Hace falta tu cuenta de DanTal en la nube, porque el acceso a Google se guarda cifrado en el servidor, nunca en tu móvil. Mientras la conexión esté en modo prueba en Google, el acceso puede caducar a los 7 días y habrá que volver a conectar.',
  },
  {
    id: 'tu_gimnasio',
    nombre: 'Tu gimnasio y equipamiento',
    corto: 'Tu gimnasio',
    paraQue: 'tu material',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'ajustes', texto: 'Perfil · Tu gimnasio' },
      { ruta: 'ejercicios', texto: 'Entrena · Ejercicios' },
    ],
    claves: [
      'tu gimnasio', 'mi gimnasio', 'equipamiento', 'que material tengo', 'cambiar el material', 'material de mi gimnasio',
      'extras que si tienes', 'que maquinas tengo', 'technogym',
    ],
    respuesta: 'En Perfil, grupo «Tu gimnasio», eliges tu Equipamiento (y los extras que sí tienes). Eso filtra los programas nuevos, las sustituciones de ejercicios y lo que tu coach te recomienda; tu programa actual y tus récords no cambian. Sin elegir, se usa el material del cuestionario.',
  },
  {
    id: 'beta',
    nombre: 'Acceso de prueba',
    corto: 'Beta',
    paraQue: 'código y caducidad',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'beta', texto: 'Usar código de invitación' },
      { ruta: 'beta/fin', texto: 'Fin del acceso de prueba' },
    ],
    claves: [
      'como funciona la beta', 'codigo beta', 'mi beta', 'acceso de prueba', 'cuando caduca mi beta', 'beta caducada', 'canjear un codigo',
      'codigo de invitacion', 'beta',
    ],
    respuesta: 'El acceso de prueba se activa con el código de invitación en la pantalla «Usar código de invitación» al entrar; cada cuenta de prueba tiene su fecha de fin y, al llegar, la cuenta se bloquea sola pero tus datos se conservan. Si tu acceso de prueba ha caducado, la app te lleva a la pantalla de fin de acceso para renovarla con un código nuevo.',
  },
  {
    id: 'tema_oscuro',
    nombre: 'Tema claro u oscuro',
    corto: 'Tema',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'ajustes', texto: 'Perfil · Tema' }],
    claves: [
      'tema oscuro', 'modo oscuro', 'tema claro', 'modo claro', 'cambiar el tema', 'poner el tema', 'app en oscuro',
      'app en claro', 'tema de la app', 'seguir el tema del movil', 'tema a oscuro', 'tema a claro', 'cambio el tema', 'poner oscuro', 'poner claro', 'modo noche',
    ],
    respuesta: 'En Perfil, grupo «Apariencia», eliges el Tema: Claro, Oscuro o Sistema (el que tenga tu móvil). Es una preferencia de este dispositivo y se aplica al momento.',
  },
  {
    id: 'camara_magica',
    nombre: 'Cámara mágica',
    corto: 'Cámara mágica',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'nutricion/foto-comida', texto: 'Cámara mágica' }],
    claves: [
      'camara magica', 'foto de la comida', 'foto a la comida', 'registrar con una foto', 'foto del plato',
      'escanear la comida con foto', 'calorias de una foto', 'calorias del plato', 'foto y calorias',
      'calorias tiene este plato', 'calorias de este plato',
    ],
    respuesta: 'La Cámara mágica está en Nutre → Diario, encima de la tarjeta de hoy (y también en Nutre → Más y en la estrella de registro): foto al plato y te estima las calorías y los macros. Propone qué alimentos son y sus gramos para que los revises y corrijas antes de apuntarlo en el diario; nada se guarda solo. Es una estimación a partir de la foto, así que revisa las cantidades. La foto solo se envía a la IA si marcas la autorización de ese uso; sin marcarla no se envía nada y puedes registrar los alimentos a mano.',
  },
  {
    id: 'escaner',
    nombre: 'Escáner de código de barras',
    corto: 'Escáner',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'nutricion/escaner', texto: 'Escáner' }],
    claves: [
      'escaner', 'escanear', 'escaneo', 'codigo de barras', 'escanear un producto', 'escanear alimentos',
    ],
    respuesta: 'El Escáner está en Nutre → Más: apuntas al código de barras, la app identifica el producto y te enseña su ficha para que confirmes la cantidad antes de apuntarlo en el diario. Si no lo reconoce, puedes introducirlo a mano.',
  },
  {
    id: 'recordatorios',
    nombre: 'Recordatorios',
    corto: 'Recordatorios',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'ajustes/recordatorios', texto: 'Recordatorios' }],
    claves: [
      'recordatorios', 'recordatorio', 'activar los avisos', 'avisos de entrenamiento', 'recordarme entrenar',
      'recordatorio de peso', 'notificaciones',
    ],
    respuesta: 'En Perfil → Recordatorios activas el aviso de los días de entreno con su hora, y los recordatorios corporales (peso y medidas) con su frecuencia. El aviso llega si la app está abierta o instalada en segundo plano y el navegador tiene concedido el permiso; no se usa ningún servidor externo.',
  },
  {
    id: 'planificador',
    nombre: 'Planificador y menú semanal',
    corto: 'Planificador',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'nutricion/planificador', texto: 'Planificador' },
      { ruta: 'nutricion/menu', texto: 'Menú semanal' },
      { ruta: 'nutricion/compra', texto: 'Lista de la compra' },
    ],
    claves: [
      'planificador', 'planificar las comidas', 'planificar mi semana de comidas', 'menu semanal',
      'plan de comidas de la semana', 'organizar mis comidas',
    ],
    respuesta: 'En Nutre → Plan tienes el Menú semanal (lo que la app propone) y el Planificador (tu plan: organizas tu semana comida a comida). Lo planificado no entra en el Diario hasta que tú lo confirmas, y de ahí sale la Lista de la compra.',
  },
  {
    id: 'registrar_peso',
    nombre: 'Registrar peso y medidas',
    corto: 'Peso y medidas',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'seguimiento/medidas', texto: 'Peso y medidas' },
      { ruta: 'seguimiento/evolucion', texto: 'Evolución corporal' },
      { ruta: 'seguimiento/fotos', texto: 'Fotos de progreso' },
      { ruta: 'seguimiento/objetivo', texto: 'Meta corporal' },
    ],
    claves: [
      'registrar mi peso', 'registro mi peso', 'registrar el peso', 'registro el peso', 'apuntar mi peso', 'anotar mi peso', 'apuntar el peso',
      'registrar medidas', 'apuntar medidas', 'donde me peso', 'peso y medidas', 'veo mi peso', 'fotos de progreso', 'meta corporal',
    ],
    respuesta: 'En Evoluciona → Cuerpo → «Peso y medidas» apuntas tu peso y perímetros con su fecha; la tendencia se ve en «Evolución corporal». También puedes traerlos importando datos de salud, y guardar tus fotos en «Fotos de progreso».',
  },
  {
    id: 'sesion_carta',
    nombre: 'Sesión a la carta y mis sesiones',
    corto: 'Sesión a la carta',
    paraQue: 'montar una sesión a tu gusto',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'programa/carta', texto: 'Sesión a la carta' },
      { ruta: 'programa/mias', texto: 'Mis sesiones' },
      { ruta: 'programa', texto: 'Entrena · Hoy' },
    ],
    claves: [
      'sesion a la carta', 'a la carta', 'crear una sesion', 'mi propia sesion', 'mis sesiones',
      'guardar una sesion', 'sesion personalizada', 'empezar a entrenar', 'sesion de hoy',
    ],
    respuesta: 'En Entrena → Semana → «Sesión a la carta» montas una sesión a tu gusto y la empiezas al momento o la guardas en «Mis sesiones» para repetirla. Tu sesión programada de hoy está en Entrena → Hoy.',
  },
  {
    // 2.76: mover un descanso o una sesión no estaba en la base y la IA
    // lo mandaba a «Sesión a la carta», que no mueve nada. El camino
    // real desde la 2.71 es el botón ⇆ de Semana (o «Mover de día» en
    // Hoy): día libre = mover y el origen queda descanso; día ocupado
    // = intercambiar; también saltar, todo con Deshacer.
    id: 'mover_sesion',
    nombre: 'Mover una sesión o un descanso',
    corto: 'Mover sesión/descanso',
    paraQue: 'mover, intercambiar o saltar sesiones y descansos de la semana',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'programa/sesiones', texto: 'Entrena · Semana' },
      { ruta: 'programa', texto: 'Entrena · Hoy' },
    ],
    claves: [
      'mover un descanso', 'mover el descanso', 'mover una sesion', 'mover la sesion', 'mover mi sesion',
      'mover una sesion de la semana', 'mover un descanso o una sesion', 'cambiar una sesion de dia',
      'cambiar la sesion de dia', 'cambiar el dia de entrenamiento', 'cambiar de dia una sesion',
      'intercambiar sesiones', 'intercambiar una sesion', 'saltar una sesion', 'saltar la sesion',
      'mover mi entrenamiento', 'pasar la sesion a otro dia', 'pasar el descanso a otro dia',
      'reorganizar mi semana', 'reorganizar la semana',
    ],
    respuesta: 'En Entrena → Semana, toca el botón ⇆ junto a la sesión pendiente y elige el día: si está libre se mueve ahí y su día queda de descanso (así mueves también el descanso); si ese día tiene otra sesión, se intercambian. En la misma ventana puedes saltar la sesión, y todo se puede deshacer. La sesión de hoy también se mueve desde Entrena → Hoy con «Mover de día».',
  },
  {
    id: 'running_app',
    nombre: 'Running en DanTal',
    corto: 'Running',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'carrera', texto: 'Running' },
      { ruta: 'carrera/plan', texto: 'Plan de running' },
      { ruta: 'carrera/nueva', texto: 'Registrar carrera' },
      { ruta: 'carrera/historial', texto: 'Historial de running' },
    ],
    claves: [
      'donde registro una carrera', 'registrar una carrera', 'plan de carrera', 'plan de running', 'donde esta running', 'donde esta la carrera', 'historial de running',
      'salir a correr', 'entrenar running', 'fartlek', 'que es el fartlek', 'cambios de ritmo', 'tempo', 'que es el tempo', 'ritmo fuerte controlado', 'que es un rodaje', 'carrera suave', 'preparar una carrera', 'calculadora de ritmos',
    ],
    respuesta: 'El running vive dentro de Entrena: ahí tienes tu plan de running, el registro de carreras (guiado o a mano), el historial y la calculadora de ritmos a partir de una marca real.',
  },
  {
    id: 'suplementos_app',
    nombre: 'Suplementos',
    corto: 'Suplementos',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'nutricion/suplementos', texto: 'Suplementos' }],
    claves: [
      'donde registro los suplementos', 'como registro los suplementos', 'registro los suplementos', 'registrar suplementos', 'apuntar suplementos', 'catalogo de suplementos',
      'anadir un suplemento', 'mis suplementos donde',
    ],
    respuesta: 'En Nutre → Más → Suplementos tienes el catálogo y apuntas tus tomas del día. Las tomas sin composición declarada se quedan como dato desconocido: no añaden cifras inventadas a tu resumen.',
  },
  {
    id: 'agua_app',
    nombre: 'Agua e hidratación',
    corto: 'Agua',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'nutricion/hidratacion', texto: 'Agua · Hidratación' }],
    claves: [
      'donde apunto el agua', 'apuntar el agua', 'registrar el agua', 'hidratacion', 'vasos de agua donde',
      'anotar el agua que bebo',
    ],
    respuesta: 'En Nutre → Más → Agua apuntas los vasos que bebes (cada vaso son 250 ml) y ves tu hidratación del día frente a tu objetivo estimado.',
  },
  {
    id: 'objetivos_macros',
    nombre: 'Objetivos y macros',
    corto: 'Objetivos/macros',
    paraQue: 'macros y adaptación',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'nutricion/objetivos', texto: 'Objetivos' },
      { ruta: 'nutricion/adaptacion', texto: 'Adaptación' },
    ],
    claves: [
      'objetivos y macros', 'cambiar mis macros', 'cambiar mis objetivos', 'donde estan mis objetivos',
      'ajustar mis calorias objetivo', 'adaptacion inteligente', 'gasto diario donde',
    ],
    respuesta: 'En Nutre → Más → Objetivos se calculan tu gasto y tus macros, fibra y agua a partir de sexo, edad, altura, peso y actividad; sin esos datos no se inventa ninguna meta. En «Adaptación» ves los ajustes graduales propuestos con tus datos reales, que solo se aplican si los aceptas.',
  },
  {
    id: 'recetas_app',
    nombre: 'Recetas',
    corto: 'Recetas',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'nutricion/recetas', texto: 'Recetas' },
      { ruta: 'nutricion/recetas/nueva', texto: 'Nueva receta' },
    ],
    claves: [
      'donde estan las recetas', 'ver recetas', 'crear una receta', 'mi receta', 'recetas de la app',
      'buscar una receta', 'anadir una receta',
    ],
    respuesta: 'En Nutre → Recetas tienes el catálogo con sus nutrientes principales calculados desde los ingredientes, filtrable por comida; puedes marcar favoritas, excluir las que no quieres y crear las tuyas en «Nueva receta».',
  },
  {
    id: 'lista_compra',
    nombre: 'Lista de la compra',
    corto: 'Lista de la compra',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'nutricion/compra', texto: 'Lista de la compra' }],
    claves: [
      'lista de la compra', 'lista del super', 'que tengo que comprar', 'hacer la compra',
    ],
    respuesta: 'La Lista de la compra está en Nutre → Plan: reúne los ingredientes de tu menú y tu planificador para que compres de una vez lo de la semana.',
  },
  {
    id: 'privacidad',
    nombre: 'Privacidad y protección de datos (RGPD)',
    corto: 'Privacidad/RGPD',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'ajustes/privacidad', texto: 'Privacidad y protección de datos (RGPD)' },
      { ruta: 'ajustes/datos', texto: 'Tus datos' },
    ],
    claves: [
      'privacidad', 'rgpd', 'politica de privacidad', 'mis derechos', 'que datos guarda', 'que datos envia',
      'consentimiento', 'proteccion de datos', 'edad minima', 'menor de edad', 'mayor de edad', '18 anos',
    ],
    respuesta: 'En Perfil → Datos y privacidad → «Privacidad y protección de datos (RGPD)» tienes la política completa: qué datos se guardan en tu dispositivo, qué se envía si usas la cuenta en la nube o el coach con IA, tu consentimiento y cómo ejercer tus derechos, incluido el borrado de la cuenta. DanTal es solo para mayores de 18 años.',
  },
  {
    id: 'sincronizacion',
    nombre: 'Sincronización y nube',
    corto: 'Sincronización',
    paraQue: 'nube y conflictos',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'ajustes/datos', texto: 'Tus datos' },
      { ruta: 'ajustes/salud', texto: 'Datos de salud' },
    ],
    claves: [
      'sincronizar', 'sincronizo', 'sincroniza', 'sincronizacion', 'sincronizar mis datos', 'sincronizar con la nube', 'datos en la nube', 'pasar a la nube', 'conflicto de sincronizacion',
      'no se sincroniza', 'otro dispositivo con mi cuenta',
    ],
    respuesta: 'Con cuenta en la nube, tus datos se sincronizan entre dispositivos y en Perfil → «Tus datos» ves si hay un conflicto pendiente de resolver (tú eliges qué copia manda). Sin cuenta, todo vive en este dispositivo y la copia de seguridad es tu red; los pasos pueden traerse solos conectando una hoja en «Datos de salud».',
  },
  {
    id: 'calculadoras',
    nombre: 'Calculadoras',
    corto: 'Calculadoras',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'seguimiento/calculadora', texto: 'Calculadoras' },
      { ruta: 'seguimiento/calculadora/fuerza', texto: 'Calculadora de fuerza (1RM)' },
      { ruta: 'carrera/calculadora', texto: 'Calculadora de ritmos' },
    ],
    claves: [
      'calculadora', 'calculadoras', 'calcular mi 1rm', 'calculadora de 1rm', 'calcular el imc',
      'calcular mis calorias a mano',
    ],
    respuesta: 'Las Calculadoras están en Evoluciona (energía y nutrición a mano, y fuerza con tu peso máximo estimado y la tabla de porcentajes) y la de ritmos de carrera en Entrena → Running. Son cálculos con las fórmulas a la vista: no cambian tus objetivos por sí solas.',
  },
  {
    id: 'temporizador',
    nombre: 'Temporizador de descanso',
    corto: 'Descanso/temporizador',
    paraQue: 'entre series',
    accion: 'responder', soloChat: true,
    enlaces: [{ ruta: 'sesion', texto: 'Sesión en curso' }],
    claves: [
      'temporizador', 'cuenta atras', 'cronometro de descanso', 'donde esta el descanso', 'aviso de descanso',
      'descanso entre series donde',
    ],
    respuesta: 'El temporizador de descanso aparece en grande en la propia sesión al marcar una serie como hecha, donde estás registrando, sin tener que deslizar: cuenta atrás con aviso al terminar y botones para sumar o quitar 15 s, saltarlo o deshacer la serie.',
  },
  {
    id: 'registrar_comida_voz',
    nombre: 'Registrar comida hablando con tu coach',
    corto: 'Comida por voz',
    paraQue: 'dictar o escribir tu comida',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'coach', texto: 'Tu coach' },
      { ruta: 'nutricion', texto: 'Nutre · Diario' },
    ],
    claves: [
      'registrar comida hablando', 'registro una comida hablando', 'registrar una comida hablando', 'comida por voz', 'dictar comida', 'hablar con el coach', 'microfono del coach',
      'anadir comida hablando', 'registrar hablando', 'dictado por voz', 'anade al desayuno como',
    ],
    respuesta: 'Sí: dile o escríbele a tu coach una frase como «Añade al desayuno 20 g de nueces, un yogur natural y un kiwi». DanTal la interpreta en tu dispositivo contra su catálogo, te enseña la propuesta con calorías y macros y nada se guarda hasta que pulses «Añadir al desayuno»; si algo no está en el catálogo o es ambiguo, te lo dice y queda fuera. Con el botón del micrófono puedes dictarla: al pulsarlo, tu navegador convierte tu voz en texto (en Chrome el audio viaja a Google; DanTal no guarda el audio) y revisas el texto antes de enviarlo. También vale el micrófono de tu teclado.',
  },
  {
    id: 'coach_ia',
    nombre: 'Coach con IA y su clave',
    corto: 'Coach con IA',
    paraQue: 'clave y respuesta sin conexión',
    accion: 'responder', soloChat: true,
    enlaces: [
      { ruta: 'ajustes/coach', texto: 'Configuración de tu coach con IA' },
      { ruta: 'coach', texto: 'Tu coach' },
      { ruta: 'nutricion/ia', texto: 'Coach con IA nutricional' },
    ],
    claves: [
      'clave del coach', 'clave del entrenador', 'conectar la ia', 'configurar el coach', 'configurar el entrenador', 'donde configuro el coach', 'donde configuro mi entrenador', 'donde configuro el entrenador', 'coach ia donde', 'entrenador ia donde', 'mi clave de ia',
      'activar la ia', 'IA externa', 'donde esta el chat del coach',
    ],
    respuesta: 'La configuración del coach con IA está en Perfil → Conexiones → «Coach con IA»: ahí conectas tu clave si quieres una IA externa (inteligencia artificial de otra empresa); con cuenta en la nube la IA de DanTal viene incluida, y sin ninguna de las dos responde tu coach sin conexión, con reglas basadas en tus datos. La conversación es la pantalla «Tu coach».',
  },
];

// Cuánto pesa una clave: las frases valen más que las palabras sueltas,
// pero una palabra larga y distintiva («planificador», «contraseña»)
// ya basta para reconocer el tema en el chat.
const peso = clave => (clave.includes(' ') ? 2 : clave.length >= 8 ? 2 : 1) + Math.min(2, Math.floor(clave.length / 14));
const MIN_PUNTOS = 2;

const buscarCaso = id => CASOS.find(c => c.id === id) || null;

// Coincidencia por frase completa sobre el texto normalizado con bordes:
// así «beta» no salta dentro de otra palabra y «ceno» no es «cenar».
const coincide = (texto, clave) => ` ${texto} `.includes(` ${clave} `);

// Texto que se le muestra al usuario cuando su mensaje se escala.
export const respuestaEscalada = () =>
  'Gracias por contármelo. Esto necesita que lo revise la persona que administra la app; te avisaré aquí dentro en cuanto esté resuelto.';

// ---------------------------------------------------------------------
// analizar(item, { pista })
// ---------------------------------------------------------------------
// Devuelve siempre un objeto. Si `segura` es true y hay `accion`, la app
// puede aplicarla sola. Si no, el mensaje se escala. Los temas soloChat
// no participan: son para el chat, no resuelven incidencias.
export function analizar(item = {}, { pista = null } = {}) {
  const texto = normalizar(`${item.titulo || ''} ${item.texto || ''}`);
  const cat = String(item.categoria || '');
  let mejor = null;
  for (const caso of CASOS) {
    if (caso.soloChat) continue;
    let puntos = 0;
    const halladas = [];
    for (const clave of caso.claves) {
      if (texto.includes(clave)) { puntos += peso(clave); halladas.push(clave); }
    }
    const esPista = caso.id === pista;
    if (!halladas.length && !esPista) continue;
    if ((caso.categorias || []).includes(cat)) puntos += 1;
    if (esPista) puntos += 5;
    if (!mejor || puntos > mejor.puntos) mejor = { caso, puntos, halladas, esPista };
  }

  if (!mejor || mejor.puntos < MIN_PUNTOS) {
    return {
      caso: null, nombre: null, accion: 'ninguna', segura: false, puntos: mejor?.puntos || 0,
      coincidencias: mejor?.halladas || [], respuesta: respuestaEscalada(), enlace: null,
      motivo: 'No reconozco una solución automática que sea segura.',
    };
  }

  const { caso } = mejor;
  // Corrección supervisada (bloque 3): auto-resolver exige problema (no
  // idea), coincidencia real en el texto y confianza alta; la pista de
  // IA sola nunca basta. Lo demás se escala a la persona administradora.
  const segura = esAccionSegura(caso.accion) && item.tipo === 'problema'
    && mejor.halladas.length >= 1 && mejor.puntos >= 4;
  const motivo = mejor.esPista && !mejor.halladas.length
    ? 'Lo ha reconocido la IA de tu coach.'
    : `Coincide con «${caso.nombre}» (${mejor.halladas.slice(0, 3).join(', ')}).`;
  const ruta = caso.enlaces?.[0]?.ruta || null;
  return {
    caso: caso.id,
    nombre: caso.nombre,
    accion: caso.accion,
    segura,
    puntos: mejor.puntos,
    coincidencias: mejor.halladas,
    respuesta: caso.respuesta,
    enlace: ruta ? `#${ruta}` : null,
    motivo,
  };
}

// ---------------------------------------------------------------------
// buscarTemaApp(pregunta): tema de la app para el router de tu entrenador.
// Devuelve { caso, puntos, coincidencias } o null. Una palabra suelta
// muy distintiva («beta», «escáner», «planificador») ya basta; las
// frases pesan más, así «no me llegan los recordatorios» gana a
// «recordatorios» a secas.
// ---------------------------------------------------------------------
export function buscarTemaApp(pregunta) {
  const texto = normalizar(pregunta);
  if (!texto) return null;
  let mejor = null;
  for (const caso of CASOS) {
    let puntos = 0;
    const halladas = [];
    for (const clave of caso.claves) {
      if (coincide(texto, clave)) { puntos += peso(clave); halladas.push(clave); }
    }
    if (!halladas.length) continue;
    if (!mejor || puntos > mejor.puntos) mejor = { caso, puntos, coincidencias: halladas };
  }
  return mejor && mejor.puntos >= 2 ? mejor : null;
}

// ---------------------------------------------------------------------
// Nombre visible de cada pantalla, tal como la ve quien usa la app.
// 2.76: el mapa para la IA mandaba las rutas internas («#programa/
// carta») y la IA las repetía en la respuesta (captura de Daniel,
// 2026-12-27), de la misma clase que los textos técnicos retirados
// en la 2.74. La ruta interna es para los botones de la app, nunca
// para el texto: a la IA se le dan nombres visibles y, por si aun
// así escribe una ruta, limpiarRutasCoach() la traduce al mostrarla.
// ---------------------------------------------------------------------
const NOMBRE_VISIBLE_EXTRA = {
  inicio: 'Hoy',
  programa: 'Entrena → Hoy',
  'programa/sesiones': 'Entrena → Semana',
  'programa/carta': 'Entrena → Semana → Sesión a la carta',
  'programa/mias': 'Entrena → Semana → Mis sesiones',
  'programa/cita': 'Entrena → Semana',
  ejercicios: 'Entrena → Ejercicios',
  ejercicio: 'Entrena → Ejercicios',
  sesion: 'Sesión en curso',
  carrera: 'Entrena → Running',
  nutricion: 'Nutre → Diario',
  'nutricion/receta': 'Nutre → Recetas',
  seguimiento: 'Evoluciona',
  historial: 'Evoluciona → Historial de sesiones',
  ajustes: 'Perfil',
  'ajustes/perfil': 'Perfil → Objetivo y programa',
  coach: 'Tu coach',
  ciencia: 'Ciencia en claro',
  'ajustes/recordatorios': 'Perfil → Recordatorios',
  'ajustes/datos': 'Perfil → Datos y privacidad → Tus datos',
  'ajustes/acerca': 'Perfil → Ayuda → Cómo funciona',
  'ajustes/salud': 'Perfil → Conexiones → Datos de salud',
  'ajustes/conexiones': 'Perfil → Conexiones',
  'ajustes/privacidad': 'Perfil → Datos y privacidad',
  'ajustes/coach': 'Perfil → Conexiones → Coach con IA',
  'nutricion/foto-comida': 'Nutre → Cámara mágica',
  'nutricion/escaner': 'Nutre → Escáner',
  'nutricion/planificador': 'Nutre → Plan → Planificador',
  'nutricion/suplementos': 'Nutre → Más → Suplementos',
  'nutricion/hidratacion': 'Nutre → Más → Agua',
  'nutricion/objetivos': 'Nutre → Más → Objetivos',
  'nutricion/recetas': 'Nutre → Recetas',
  'nutricion/compra': 'Nutre → Plan → Lista de la compra',
  'seguimiento/medidas': 'Evoluciona → Cuerpo → Peso y medidas',
  'seguimiento/records': 'Evoluciona → Récords',
  'seguimiento/calculadora': 'Evoluciona → Calculadoras',
  'ejercicios/nuevo': 'Entrena → Ejercicios → Crear ejercicio',
  login: 'Iniciar sesión',
  beta: 'Acceso de prueba',
  usuarios: 'Perfil → Usuarios de este dispositivo',
};

export const NOMBRE_VISIBLE_RUTA = (() => {
  const mapa = { ...NOMBRE_VISIBLE_EXTRA };
  for (const caso of CASOS) {
    for (const e of caso.enlaces || []) {
      if (e.ruta && e.texto && !mapa[e.ruta]) mapa[e.ruta] = e.texto;
    }
  }
  return mapa;
})();

// Nombre visible de una ruta interna (con parámetros vale el prefijo
// conocido más largo: nutricion/receta/pos_012 → Nutre → Recetas).
export function nombreVisibleRuta(ruta) {
  const limpia = String(ruta || '').replace(/^#/, '').replace(/\/+$/, '');
  if (!limpia) return null;
  if (NOMBRE_VISIBLE_RUTA[limpia]) return NOMBRE_VISIBLE_RUTA[limpia];
  const partes = limpia.split('/');
  for (let n = partes.length - 1; n >= 1; n--) {
    const prefijo = partes.slice(0, n).join('/');
    if (NOMBRE_VISIBLE_RUTA[prefijo]) return NOMBRE_VISIBLE_RUTA[prefijo];
  }
  return null;
}

// Saneado de la respuesta del coach antes de mostrarla y de guardarla:
// ninguna ruta interna, identificador ni nombre de archivo llega a la
// pantalla, venga de la IA, de una clave externa o del historial
// guardado por versiones anteriores. Las rutas conocidas se traducen
// a su nombre visible; las desconocidas se retiran sin romper la frase.
export function limpiarRutasCoach(texto) {
  let t = String(texto ?? '');
  if (!t) return t;
  // Enlaces markdown a rutas internas: se queda el texto visible.
  t = t.replace(/\[([^\]]+)\]\(#[^)]*\)/g, '$1');
  // Títulos markdown con almohadilla: fuera la marca, se queda el texto.
  t = t.replace(/^#{1,6}\s+/gm, '');
  const traducir = (ruta, resto) => {
    const nombre = nombreVisibleRuta(ruta);
    if (!nombre) return '';
    // «#programa/carta (Sesión a la carta)»: el paréntesis ya lo dice
    // el nombre visible; no se duplica.
    const parentesis = resto.match(/^[\s*]*\(([^)]{2,60})\)/);
    if (parentesis && nombre.toLowerCase().includes(parentesis[1].trim().toLowerCase())) {
      // Se conserva el cierre de negrita que iba tras la ruta.
      return nombre + (resto.startsWith('**') ? '**' : '');
    }
    return nombre + resto;
  };
  // Rutas con almohadilla, con o sin paréntesis detrás (la negrita de
  // la captura iba entre la ruta y el paréntesis: **#ruta** (Nombre)).
  t = t.replace(/#([\w-]+(?:\/[\w-]+)*)(\**\s*\([^)]{2,60}\))?/g,
    (todo, ruta, parentesis) => traducir(ruta, parentesis || ''));
  // Rutas conocidas sin almohadilla («ve a programa/carta»).
  const conocidas = Object.keys(NOMBRE_VISIBLE_RUTA)
    .filter(r => r.includes('/'))
    .sort((a, b) => b.length - a.length);
  for (const ruta of conocidas) {
    const re = new RegExp(`(^|[\\s«"'(])${ruta.replace(/[/-]/g, '\\$&')}(?=$|[\\s.,;:!?)»"'])`, 'g');
    t = t.replace(re, (todo, antes) => antes + NOMBRE_VISIBLE_RUTA[ruta]);
  }
  // Identificadores internos y nombres de archivo sueltos.
  t = t.replace(/\b[\w-]+\.(?:json|js|html|css|ts)\b/g, '');
  t = t.replace(/\b[a-z]{2,}_\d+\b/g, '');
  // Limpieza de los huecos que deja retirar una ruta desconocida.
  t = t.replace(/[ \t]{2,}/g, ' ')
    .replace(/\b(en|a|desde|hasta|de|y|o)\s*([.,;:])/gi, '$2')
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+\b(en|a|desde|hasta|de|y)\s*$/i, '')
    .trim();
  return t;
}

// ---------------------------------------------------------------------
// Mapa de DanTal para la IA: nombre visible → para qué, generado desde
// la misma base. Compacto a propósito (el resumen que viaja a la IA
// tiene límite): una entrada por pantalla principal, temas que
// comparten pantalla agrupados. Sin rutas internas (2.76): la IA
// nombra las pantallas como se ven en la app.
// ---------------------------------------------------------------------
export function mapaDanTalParaIA() {
  const porRuta = new Map();
  for (const caso of CASOS) {
    const ruta = caso.enlaces?.[0]?.ruta;
    if (!ruta) continue;
    if (!porRuta.has(ruta)) porRuta.set(ruta, []);
    porRuta.get(ruta).push(caso);
  }
  const entradas = [...porRuta.entries()].map(([ruta, casos]) => {
    const nombre = nombreVisibleRuta(ruta) || casos[0].corto || casos[0].nombre;
    const paraQue = casos.map(c => c.paraQue).filter(Boolean).join('; ');
    return `«${nombre}»${paraQue ? ` (${paraQue})` : ''}`;
  });
  return [
    'MAPA DE DANTAL (solo estas pantallas existen; nómbralas tal como se ven en la app, con su sección):',
    entradas.join(' · ') + '.',
    'El sueño y el pulso en reposo solo existen si la persona conectó Google Health (Perfil → Conexiones) o los apuntó a mano; sin dato, no inventes cifras. REGLA: nunca escribas rutas internas, almohadillas, identificadores ni nombres de archivo; no inventes pantallas ni funciones fuera del mapa, y si algo no está, dilo y ofrece la pantalla real más cercana por su nombre visible.',
  ].join('\n');
}

// ---------------------------------------------------------------------
// Apoyo opcional a la IA de tu entrenador (si está configurada).
// ---------------------------------------------------------------------
export function promptClasificar(item = {}) {
  const lista = CASOS.filter(c => !c.soloChat).map(c => `- ${c.id}: ${c.nombre}`).join('\n');
  return `Clasifica el siguiente mensaje de un usuario de una app de entrenamiento y nutrición en UNA sola de estas categorías:
${lista}
- ninguna: no encaja en ninguna de las anteriores

Mensaje:
Título: ${item.titulo || '(sin título)'}
Texto: ${item.texto || '(sin texto)'}

Responde únicamente con el id de la categoría, sin explicaciones.`;
}

// Interpreta la respuesta de la IA y devuelve un id del catálogo (o null).
export function interpretarIA(texto) {
  const t = normalizar(texto);
  if (!t || t.includes('ninguna')) return null;
  for (const c of CASOS) {
    if (c.soloChat) continue;
    if (t.includes(normalizar(c.id)) || t.includes(normalizar(c.nombre))) return c.id;
  }
  return null;
}

export const casoPorId = buscarCaso;
