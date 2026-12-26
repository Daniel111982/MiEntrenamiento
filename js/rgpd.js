// =====================================================================
// rgpd.js · Política de privacidad y registro del consentimiento
// ---------------------------------------------------------------------
// Sin dependencias: ni DOM, ni localStorage, ni fetch. Quien llama decide
// dónde guardar el registro que devuelve registrarConsentimiento.
// Los datos de contacto son los de la aplicación, no los de una persona.
// =====================================================================

export const POLITICA = {
  version: '1.5',
  responsable: 'DanTal',
  correo: 'dantal.admin@gmail.com',
  actualizada: '2026-12-26',
  cambios: [
    'Nueva conexión opcional con Google Health: solo si la conectas tú en Perfil → Conexiones y marcas tu consentimiento, DanTal lee de tu cuenta de Google tus pasos, distancia, calorías, minutos activos, peso, grasa corporal, sueño y pulso en reposo para mostrarlos en la app. Solo lectura: DanTal nunca escribe en tu Google Health. El acceso queda cifrado en el servidor y puedes desconectar y borrar lo traído cuando quieras.',
    'Se explica que, cuando la política cambie de forma importante, la app pedirá aceptarla de nuevo antes de seguir usándola, con un resumen de lo que cambia.',
    'La edad mínima es 18 años: DanTal es solo para personas adultas. También se aclara qué pasa al retirar un consentimiento y qué queda en tu dispositivo al borrar la cuenta.',
  ],
  edad: 'DanTal es solo para personas mayores de 18 años. No está dirigida a menores de edad y no debes crear una cuenta si tienes menos de 18 años.',
  reaceptacion: 'Cuando cambiemos esta política de forma importante (nuevas finalidades, nuevos destinatarios, nuevas categorías de datos o cambios que afecten a tus derechos), al abrir la app verás un mensaje con el resumen de lo que cambia y podrás leer la política completa. No podrás seguir usando la app hasta aceptarla; si no la aceptas, podrás descargar una copia de tus datos, cerrar sesión o borrar tu cuenta. Los cambios menores de redacción que no afecten a tus datos se publicarán con nueva fecha sin bloquear el uso. Aceptar la política no activa por sí solo la sincronización, la asistencia con IA ni Google Health: esas finalidades se deciden por separado y puedes retirarlas en Perfil · Privacidad y protección de datos (RGPD), con efecto desde ese momento y sin afectar a lo ya tratado legalmente.',

  finalidades: [
    {
      id: 'esencial',
      titulo: 'Funcionamiento esencial de la app',
      desc: 'Guardar tus datos en este dispositivo, mostrar el programa, las sesiones y las preferencias, y conservar los mensajes que tú escribas en la bandeja de ideas e incidencias en este dispositivo. Incluye entregar la app y sus archivos desde el servidor que entrega la aplicación; al mostrar listas y fichas se cargan animaciones de ejercicios, miniaturas e imágenes de recetas y, al abrir una ficha, el reproductor de vídeo; y solo cuando escaneas, se consulta el código de barras. Base jurídica: ejecución del contrato del servicio que has solicitado. Es obligatoria: sin ella la app no puede funcionar. Solo si pulsas el micrófono de tu coach, se usa el reconocimiento de voz de tu navegador para convertir tu voz en texto; es opcional y sin pulsarlo no se capta audio.',
      obligatoria: true,
    },
    {
      id: 'sincronizacion',
      titulo: 'Sincronización en la nube',
      desc: 'Conservar y sincronizar tus datos entre dispositivos mediante tu cuenta de Supabase: se sube una copia de tus datos de la app (perfil, programa, historial, medidas, diario de comidas, historial de tu coach y preferencias, entre otros). No se suben tu contraseña local, tus fotos de técnica ni tus fotos corporales, ni la clave de tu proveedor de IA, ni la bandeja de ideas e incidencias. La cuenta también sirve para validar códigos de invitación en el servidor. Si configuras una dirección para importar datos de salud, esa dirección también se sincroniza: no pongas en ella claves ni datos que no quieras copiar a tu cuenta. La persona administradora de DanTal puede ver los datos de perfil de las cuentas (nombre, correo, acceso de prueba y plan) para gestionar el servicio. Se hace una copia de seguridad cifrada del servidor que se conserva 30 días. Los datos de seguimiento son datos de salud: se tratan con tu consentimiento explícito (artículo 9.2.a del RGPD). Es opcional y la app funciona sin ella.',
      obligatoria: false,
    },
    {
      id: 'analitica_ia',
      titulo: 'Asistencia con IA (opcional)',
      desc: 'Solo cuando tú usas estas funciones. Coach con IA: se envían tus mensajes y un resumen de tus datos (objetivo, nivel, días y equipamiento de tu gimnasio, sesiones y racha, peso y su evolución, metas y consumo de nutrición de hoy y de los últimos días, alimentos frecuentes, preferencias de recetas, suplementos, running y plan) para que la respuesta tenga en cuenta tu situación. Si autorizas la asistencia con IA, también puede usarse para clasificar los mensajes de ideas e incidencias que escribas. Cámara Mágica: si marcas la autorización y pulsas «Analizar con IA», se envía la foto de la comida (comprimida) para identificar los alimentos. El destino es el proveedor que hayas configurado con tu propia clave de acceso (API) (OpenAI, Google Gemini, Anthropic, Groq, OpenRouter o Mistral; la clave se guarda solo en tu dispositivo) o, si no tienes clave propia —y en la foto, si tu proveedor no analiza imágenes o falla—, la IA del servidor de DanTal en Supabase, que reenvía la petición a Google Gemini. Base jurídica: tu consentimiento y, al tratarse de datos de salud, tu consentimiento explícito. Con tu propia clave puede enviarse el historial reciente de la conversación (hasta 60 mensajes); con la IA del servidor, los últimos 12. No usamos servicios de analítica ni publicidad de terceros, y retirar esta autorización detiene estos envíos desde ese momento.',
      obligatoria: false,
    },
    {
      id: 'google_health',
      titulo: 'Google Health (opcional)',
      desc: 'Solo si conectas tu cuenta de Google en Perfil → Conexiones y marcas tu consentimiento explícito. DanTal lee de Google Health, a través de su servidor, tus pasos, distancia, calorías totales del día, minutos activos, peso, grasa corporal, sueño y pulso en reposo, y los guarda como el resto de tus datos de seguimiento para mostrarlos en la app. Es solo lectura: DanTal nunca escribe ni borra nada en tu Google Health, y no lee tus sesiones de ejercicio del reloj. El acceso que concede Google (un token de renovación) se guarda cifrado en una tabla privada del servidor, sin acceso desde la app, y nunca viaja a tu dispositivo. Puedes retirar este consentimiento cuando quieras desconectando en Perfil → Conexiones (se revoca el acceso en Google y se borra la conexión del servidor) o apagando esta finalidad en Privacidad; los datos ya traídos se quedan en DanTal hasta que los borres con «Borrar lo traído de Google Health» o borres tu cuenta. Base jurídica: tu consentimiento explícito para datos de salud (artículo 9.2.a del RGPD). Sin conectar, no se lee nada de Google.',
      obligatoria: false,
    },
  ],

  datos: [
    { titulo: 'Datos de cuenta', desc: 'Correo electrónico, nombre, identificador de usuario y preferencias de la app. Solo se crean si decides activar la sincronización. Si te registras o canjeas un código de invitación, ese código también viaja al servidor para validarlo.' },
    { titulo: 'Datos de salud y seguimiento', desc: 'Medidas corporales, peso, grasa, nutrición, sesiones de entrenamiento y respuestas al cuestionario inicial. Son datos de salud (categoría especial del artículo 9 del RGPD): se tratan con consentimiento explícito, con reglas RLS en la base de datos, cifrado TLS en el tránsito y clave pública en el cliente. La clave service_role nunca se usa en la app.' },
    { titulo: 'Datos que tú decides compartir', desc: 'Los mensajes de la bandeja de ideas e incidencias y, si los rellenas, tu correo o WhatsApp de contacto. Se guardan solo en este dispositivo y no se sincronizan. Solo salen de él si tú abres un enlace externo que la app te ofrece (por ejemplo, enviar el texto por WhatsApp).' },
    { titulo: 'Fotos de técnica y corporales', desc: 'Las fotos que añadas a los ejercicios y tus fotos de progreso se guardan solo en tu dispositivo: no se sincronizan con la nube.' },
    { titulo: 'Foto de comida (Cámara Mágica)', desc: 'La foto que hagas o elijas para analizar una comida vive solo en memoria mientras dura el análisis y DanTal no la guarda ni la sincroniza. Pero sí sale de tu dispositivo si marcas la autorización y pulsas «Analizar con IA»: se envía comprimida a tu proveedor de IA configurado (si analiza imágenes) o a la IA del servidor de DanTal en Supabase, que la reenvía a Google Gemini, con la única finalidad de identificar los alimentos. Sin esa autorización no se envía.' },
    { titulo: 'Dictado por voz en tu coach', desc: 'Solo si pulsas el botón del micrófono y concedes el permiso: tu navegador capta tu voz y la convierte en texto para que puedas dictar una frase, por ejemplo registrar una comida. En Chrome el audio viaja a Google para reconocerlo; en otros navegadores depende de su proveedor de reconocimiento. DanTal no guarda el audio ni lo sincroniza: solo queda el texto, en el campo de tu coach, para que lo revises antes de enviarlo. Si no pulsas el micrófono, no se capta audio. También puedes dictar con el micrófono de tu teclado, que depende de tu teclado y no de DanTal.' },
    { titulo: 'Código de barras escaneado', desc: 'Cuando escaneas un producto, solo se envía el código de barras a Open Food Facts para obtener su ficha nutricional. No se envían tu nombre, tu peso ni tu historial. La ficha recibida se guarda en la caché de tu dispositivo.' },
    { titulo: 'Resumen para el coach con IA', desc: 'Cuando preguntas al coach con IA, junto a tus mensajes viaja un resumen de salud y nutrición generado en tu dispositivo: objetivo, nivel, equipamiento, sesiones, racha y volumen, peso y cambio en 30 días, cintura si la has registrado, metas y consumo real de hoy y de los últimos 7, 30 y 90 días, alimentos frecuentes, preferencias de recetas, suplementos (con marca y componentes), running (fechas, distancia y ritmo), planificador, actividad y pasos, pantalla en la que estás y sesión en curso con el ejercicio actual. El historial de la conversación se guarda en tu dispositivo y, si tienes la sincronización activada, también en Supabase como parte de tus datos.' },
    { titulo: 'Datos traídos de Google Health', desc: 'Solo si conectas Google Health: pasos, distancia, calorías totales, minutos activos, peso, grasa corporal, sueño y pulso en reposo por día, marcados como traídos de Google Health para poder borrarlos aparte. Se guardan como el resto de tus datos de seguimiento (en tu dispositivo y, si tienes la sincronización activada, en tu cuenta). El acceso a Google se guarda cifrado en el servidor y no forma parte de tus datos de la app.' },
    { titulo: 'Datos de uso del servidor', desc: 'Contadores de consultas de IA por día y registros técnicos de límites de uso (huellas cifradas de la dirección IP, el correo o el usuario) para evitar abusos. No contienen tus datos de salud.' },
    { titulo: 'Notificaciones locales', desc: 'Si activas recordatorios, el aviso se genera en tu dispositivo, sin servidor de notificaciones. El texto puede mostrar el nombre de tu sesión o el motivo del recordatorio en la pantalla de bloqueo.' },
    { titulo: 'Datos técnicos de conexión', desc: 'Como en cualquier web, los servidores que entregan la app y los contenidos que pides (servidor que entrega la aplicación, animaciones, vídeos, Open Food Facts, Supabase y el proveedor de IA) reciben datos técnicos de la conexión, como tu dirección IP y el tipo de navegador, para poder responder.' },
    { titulo: 'Direcciones que tú configuras', desc: 'Si pegas una dirección para importar tus datos de salud, una foto de avatar o un vídeo propio, la app pide ese contenido al servidor de esa dirección, que recibe los datos técnicos de la conexión.' },
  ],

  destinatarios: [
    'Supabase, como encargado del tratamiento: autenticación, base de datos y sincronización de tu cuenta, validación de códigos de invitación y las funciones del servidor (registro, beta y coach con IA). Cuando usas tu coach o la Cámara Mágica sin clave propia, la petición —tus mensajes y el resumen, o la foto de la comida— pasa por Supabase antes de llegar a Google Gemini. Los datos se alojan en la región configurada en el proyecto; si no estuviera dentro del Espacio Económico Europeo, se aplican las garantías previstas en el RGPD.',
    'Cloudflare Pages y GitHub Pages, como servidor que entrega la aplicación: entregan el sitio web y los archivos de la aplicación y reciben los datos técnicos de tu conexión.',
    'Google Gemini, cuando usas tu coach o la Cámara Mágica a través del servidor: recibe tus mensajes y el resumen de salud y nutrición, o la foto de la comida, para generar la respuesta o el análisis. La clave de acceso está en el servidor y nunca viaja a tu dispositivo.',
    'Solo si tú lo configuras: el proveedor de IA que elijas (OpenAI, Google Gemini, Anthropic, Groq, OpenRouter o Mistral), que recibe directamente tus mensajes y el resumen de tu coach y, si es Google Gemini, también la foto de la Cámara Mágica. Tu clave de acceso (API) se guarda solo en tu dispositivo y se envía a ese proveedor para autenticar tus peticiones.',
    'Google (Google Health), solo si conectas tu cuenta: DanTal le pide los datos de salud indicados en la finalidad «Google Health» a través de su servidor en Supabase, con los permisos de solo lectura que tú concedas en la pantalla de Google. Google trata tu cuenta y tus datos de salud según sus propias condiciones.',
    'El proveedor de reconocimiento de voz de tu navegador (en Chrome, Google), solo si pulsas el micrófono de tu coach: recibe el audio de tu frase para devolverlo en texto. DanTal no guarda ese audio.',
    'Open Food Facts, solo cuando escaneas un producto: recibe el código de barras y los datos técnicos de la conexión, y devuelve la ficha nutricional.',
    'jsDelivr, cuando se muestran las animaciones de ejercicios que sirve su red de distribución: recibe los datos técnicos de la conexión y qué animación se ha pedido.',
    'Google (YouTube), cuando se carga la miniatura o el vídeo de técnica de un ejercicio, y también si abres un enlace a YouTube o a su buscador: recibe los datos técnicos de la conexión y el vídeo solicitado.',
    'theunitools.com, al mostrar listas y fichas de recetas: recibe los datos técnicos de la conexión y qué imagen de receta se ha pedido.',
    'GitHub, además de entregar la app cuando se usa GitHub Pages, guarda la copia de seguridad cifrada del servidor durante 30 días.',
    'Los servidores de las direcciones que tú configures (importación de datos de salud, avatar o vídeo propio) y los servicios de los enlaces externos que tú abras, como WhatsApp. DanTal no vende tus datos ni los cede para publicidad.',
  ],

  transferencias: 'Si usas tu coach o la Cámara Mágica, tus mensajes, el resumen de salud y nutrición o la foto de la comida se envían a Google Gemini o al proveedor que hayas configurado. Algunos de esos proveedores están en Estados Unidos y pueden acogerse al Marco de Privacidad de Datos UE-EE. UU. o a cláusulas contractuales tipo; puedes pedir información sobre las garantías aplicables escribiendo al correo de contacto. Cloudflare, GitHub, jsDelivr, YouTube y Open Food Facts también pueden tratar datos técnicos de conexión fuera del Espacio Económico Europeo para entregar sus contenidos. Tus datos de seguimiento permanecen en tu dispositivo salvo que actives la sincronización, conectes Google Health, uses tu coach o la Cámara Mágica, pulses el micrófono para dictar, escanees un código de barras o cargues contenidos externos como animaciones y vídeos, en cuyo caso viaja solo lo indicado en cada caso.',

  conservacion: [
    'Datos en el dispositivo: hasta que borres la cuenta, borres el contenido o desinstales la app.',
    'Datos sincronizados: mientras la cuenta esté activa. Si pides el borrado, se eliminan de la base de datos activa y salen de la copia de seguridad cifrada cuando esta caduca, como máximo a los 30 días. En tu dispositivo pueden quedar la caché de la app, productos escaneados, suplementos guardados, tu clave de IA si la configuraste y mensajes de incidencias: bórralos desde los ajustes de tu navegador o desinstalando la app.',
    'Mensajes de ideas e incidencias: hasta que se marquen como resueltos o archivados, o hasta que los borres.',
    'Foto de comida de la Cámara Mágica: DanTal no la conserva; se descarta al terminar o cancelar el análisis. El proveedor de IA que la analiza la trata según sus propias condiciones.',
    'Mensajes y resumen enviados al coach con IA y foto enviada a la Cámara Mágica: el proveedor de IA que los recibe los trata según sus propias condiciones. El historial de la conversación que ves en la app se conserva como el resto de tus datos.',
    'Conexión con Google Health: el acceso cifrado se conserva en el servidor mientras la conexión esté activa; al desconectar se revoca en Google y se borra del servidor. Los datos ya traídos se conservan como el resto de tus datos hasta que los borres o borres tu cuenta.',
    'Audio del dictado por voz: DanTal no lo conserva; el proveedor de reconocimiento de tu navegador lo trata según sus propias condiciones.',
    'Fichas de productos escaneados: en la caché de tu dispositivo, hasta que borres los datos de la app.',
    'Registro del consentimiento: mientras sea válido y durante el tiempo necesario para acreditar su otorgamiento.',
  ],

  derechos: [
    'Acceso: puedes pedir una copia de tus datos.',
    'Rectificación: puedes corregir los datos inexactos.',
    'Supresión: puedes pedir que borremos tus datos.',
    'Limitación: puedes pedir que se deje de tratar tus datos mientras se resuelve una reclamación.',
    'Portabilidad: puedes recibir tus datos en un formato estructurado y legible.',
    'Oposición: puedes oponerte al tratamiento opcional.',
    'Retirada del consentimiento: puedes retirarlo en cualquier momento sin afectar al tratamiento anterior realizado legalmente.',
    'Reclamación: puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) o ante la autoridad de control de tu lugar de residencia o trabajo.',
  ],

  decisiones: 'La app elabora automáticamente un programa de entrenamiento orientativo a partir de tus respuestas (objetivo, días disponibles, equipo, nivel y preferencias). Es una recomendación, no una decisión con efectos jurídicos o significativos para ti, y puedes modificarla en cualquier momento desde la pantalla del programa. Tu coach con IA solo responde a lo que tú le pides y no decide por ti.',

  obligatoriedad: 'El correo y la contraseña solo son necesarios si activas la sincronización en la nube; sin ellos la app funciona en este dispositivo. Las medidas corporales y el resto de datos de seguimiento son opcionales y puedes usar la app sin rellenarlos.',

  cookies: 'DanTal no usa cookies de publicidad ni de analítica. Guardamos en el almacenamiento local de tu dispositivo  tus datos de la app y los datos técnicos necesarios para que funcione: tema, sesión, registro del consentimiento, tus mensajes de ideas e incidencias, la copia guardada e historial de productos escaneados, suplementos que guardes, copias técnicas de sincronización (pueden duplicar tus datos en este dispositivo y quedan al cerrar sesión), los datos de sesión de tu cuenta y, si tú la configuras, la clave de tu proveedor de IA; el borrador de la conversación de tu coach se guarda en el almacenamiento de la pestaña . Nada de eso se usa para publicidad. Ten en cuenta que al cargar un vídeo o una miniatura de YouTube, Google puede tratar datos técnicos de tu conexión y usar sus propias cookies o almacenamiento según sus condiciones.',
};

// Escapa el texto interno antes de insertarlo en el HTML.
const esc = valor => String(valor)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

// Siempre 'esencial' primero, el resto sin duplicados y en orden de llegada.
function normalizarFinalidades(valores) {
  const lista = Array.isArray(valores) ? valores : [valores];
  const vistos = new Set(['esencial']);
  const salida = ['esencial'];
  for (const valor of lista) {
    const id = valor == null ? '' : String(valor).trim();
    if (id && !vistos.has(id)) {
      vistos.add(id);
      salida.push(id);
    }
  }
  return salida;
}

const correoEnlace = () => `<a href="mailto:${esc(POLITICA.correo)}">${esc(POLITICA.correo)}</a>`;
const lista = (valores, pintar = x => `<li>${esc(x)}</li>`) => `<ul>${valores.map(pintar).join('')}</ul>`;

// Política completa en HTML estático, generada solo desde POLITICA.
export function politicaHTML() {
  const finalidades = lista(POLITICA.finalidades, f => {
    const base = f.obligatoria ? 'ejecución del contrato' : 'consentimiento';
    const nota = f.obligatoria ? 'Obligatoria.' : 'Opcional; puedes retirarla cuando quieras.';
    return `<li><strong>${esc(f.titulo)}</strong> — ${esc(f.desc)} Base jurídica: ${base}. ${nota}</li>`;
  });

  const datos = lista(POLITICA.datos, d =>
    `<li><strong>${esc(d.titulo)}:</strong> ${esc(d.desc)}</li>`
  );

  return `
<h2>Política de privacidad y protección de datos (RGPD)</h2>
<p>Versión ${esc(POLITICA.version)} · Actualizada el ${esc(POLITICA.actualizada)}.</p>

<h2>Responsable del tratamiento</h2>
<p>${esc(POLITICA.responsable)} es el responsable de tus datos. Puedes escribir a ${correoEnlace()} para cualquier duda o para ejercer tus derechos.</p>

<h2>Finalidades y base jurídica</h2>
<p>Tratamos tus datos solo para las finalidades indicadas. La base jurídica es la ejecución del contrato del servicio que has pedido para lo esencial —incluidos el servidor que entrega la aplicación, las animaciones y vídeos que se cargan y la consulta del código de barras que escaneas—, y tu consentimiento para la sincronización, la asistencia con IA y Google Health. La foto de la Cámara Mágica y el resumen de tu coach solo viajan cuando tú usas esas funciones.</p>
${finalidades}

<h2>Edad mínima</h2>
<p>${esc(POLITICA.edad)}</p>

<h2>Cambios en esta política</h2>
<p>${esc(POLITICA.reaceptacion)}</p>
<p>Qué cambia en la versión ${esc(POLITICA.version)}:</p>
${lista(POLITICA.cambios)}

<h2>Datos obligatorios y opcionales</h2>
<p>${esc(POLITICA.obligatoriedad)}</p>

<h2>Categorías de datos y seguridad</h2>
${datos}
<p>Medidas técnicas: reglas RLS en la base de datos, cifrado TLS en las comunicaciones, clave pública en el cliente y sin service_role en el cliente. La clave service_role nunca se usa en la app.</p>
<p><strong>Aviso sobre las fotos:</strong> tus fotos de técnica y corporales no se sincronizan con la nube y permanecen solo en tu dispositivo. La foto de comida de la Cámara Mágica tampoco se guarda ni se sincroniza, pero si marcas la autorización y pulsas «Analizar con IA» se envía a tu proveedor de IA configurado o, a través de Supabase, a Google Gemini para identificar los alimentos.</p>

<h2>Destinatarios</h2>
${lista(POLITICA.destinatarios)}

<h2>Transferencias internacionales</h2>
<p>${esc(POLITICA.transferencias)}</p>

<h2>Conservación</h2>
${lista(POLITICA.conservacion)}

<h2>Decisiones automatizadas y elaboración de perfiles</h2>
<p>${esc(POLITICA.decisiones)}</p>

<h2>Tus derechos</h2>
${lista(POLITICA.derechos)}
<p>Para ejercerlos, escribe a ${correoEnlace()}. Te responderemos en el plazo de un mes. Si no estás conforme, puedes reclamar ante la <a href="https://www.aepd.es" target="_blank" rel="noopener">AEPD</a>. Retirar el consentimiento no afecta a los tratamientos anteriores realizados legalmente.</p>

<h2>Cookies y almacenamiento local</h2>
<p>${esc(POLITICA.cookies)}</p>
`.trim();
}

// Devuelve el consentimiento guardado en estado.rgpd, o null si no existe.
export function consentimiento(estado) {
 const registro = estado && typeof estado === 'object' ? estado.rgpd : null;
 if (!registro || typeof registro !== 'object' || Array.isArray(registro)) return null;
 return {
 version: registro.version == null ? '' : String(registro.version),
 fecha: registro.fecha == null ? '' : String(registro.fecha),
 aceptado: Boolean(registro.aceptado),
 finalidades: normalizarFinalidades(registro.finalidades),
 };
}

// Crea el registro listo para guardar: fecha ISO y finalidades normalizadas.
export function registrarConsentimiento(aceptado, opciones = {}) {
 const { finalidades = [] } = opciones && typeof opciones === 'object' ? opciones : {};
 return {
 version: POLITICA.version,
 fecha: new Date().toISOString(),
 aceptado: Boolean(aceptado),
 finalidades: normalizarFinalidades(finalidades),
 };
}

// ¿Hay que pedir aceptación de la política vigente antes de seguir?
// Sí si no hay registro, no consta aceptada o es de una versión anterior.
// Solo los cambios importantes publican una versión nueva que bloquea
// (ver POLITICA.reaceptacion). Sin cuenta creada no se llama a esta
// función: la aceptación se pide al crear la cuenta.
export function necesitaReaceptacion(estado) {
 const c = consentimiento(estado);
 return !c || !c.aceptado || c.version !== POLITICA.version;
}

// ¿Está autorizada una finalidad opcional en la versión vigente?
export function finalidadAutorizada(estado, id) {
 const c = consentimiento(estado);
 return Boolean(c && c.aceptado && c.version === POLITICA.version && c.finalidades.includes(id));
}
