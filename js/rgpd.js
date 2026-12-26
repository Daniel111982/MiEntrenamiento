// =====================================================================
// rgpd.js · Política de privacidad y registro del consentimiento
// ---------------------------------------------------------------------
// Sin dependencias: ni DOM, ni localStorage, ni fetch. Quien llama decide
// dónde guardar el registro que devuelve registrarConsentimiento.
// Los datos de contacto son los de la aplicación, no los de una persona.
// =====================================================================

export const POLITICA = {
  version: '1.2',
  responsable: 'DanTal',
  correo: 'dantal.admin@gmail.com',
  actualizada: '2026-12-26',

  finalidades: [
    {
      id: 'esencial',
      titulo: 'Funcionamiento esencial de la app',
      desc: 'Guardar tus datos en este dispositivo, mostrar el programa, las sesiones y las preferencias, y conservar los mensajes que tú escribas en la bandeja de ideas e incidencias (que se guardan solo en este dispositivo). Incluye entregar la app y sus archivos desde el hosting y, solo cuando tú usas esas funciones, cargar las animaciones de ejercicios, los vídeos de técnica y consultar el código de barras que escanees. Base jurídica: ejecución del contrato del servicio que has solicitado. Es obligatoria: sin ella la app no puede funcionar.',
      obligatoria: true,
    },
    {
      id: 'sincronizacion',
      titulo: 'Sincronización en la nube',
      desc: 'Conservar y sincronizar tus datos entre dispositivos mediante tu cuenta de Supabase: se sube una copia de tus datos de la app (perfil, programa, historial, medidas, diario de comidas, historial del coach y preferencias, entre otros). No se suben tu contraseña local, tus fotos de técnica ni tus fotos corporales, ni la clave de tu proveedor de IA, ni la bandeja de ideas e incidencias. La cuenta también sirve para validar códigos beta en el servidor. Los datos de seguimiento son datos de salud: se tratan con tu consentimiento explícito (artículo 9.2.a del RGPD). Es opcional y la app funciona sin ella.',
      obligatoria: false,
    },
    {
      id: 'analitica_ia',
      titulo: 'Asistencia con IA (opcional)',
      desc: 'Solo cuando tú usas estas funciones. Coach IA: se envían tus mensajes y un resumen de tus datos (objetivo, nivel, días y equipamiento de tu gimnasio, sesiones y racha, peso y su evolución, metas y consumo de nutrición de hoy y de los últimos días, alimentos frecuentes, preferencias de recetas, suplementos, carrera y plan) para que la respuesta tenga en cuenta tu situación. Cámara Mágica: si marcas la autorización y pulsas «Analizar con IA», se envía la foto de la comida (comprimida) para identificar los alimentos. El destino es el proveedor que hayas configurado con tu propia clave API (OpenAI, Google Gemini, Anthropic, Groq, OpenRouter o Mistral; la clave se guarda solo en tu dispositivo) o, si no tienes clave propia —y en la foto, si tu proveedor no analiza imágenes o falla—, la IA del servidor de DanTal en Supabase, que reenvía la petición a Google Gemini. Base jurídica: tu consentimiento y, al tratarse de datos de salud, tu consentimiento explícito. No usamos servicios de analítica de terceros.',
      obligatoria: false,
    },
  ],

  datos: [
    { titulo: 'Datos de cuenta', desc: 'Correo electrónico, nombre, identificador de usuario y preferencias de la app. Solo se crean si decides activar la sincronización. Si te registras o canjeas un código beta, ese código también viaja al servidor para validarlo.' },
    { titulo: 'Datos de salud y seguimiento', desc: 'Medidas corporales, peso, grasa, nutrición, sesiones de entrenamiento y respuestas al cuestionario inicial. Son datos de salud (categoría especial del artículo 9 del RGPD): se tratan con consentimiento explícito, con reglas RLS en la base de datos, cifrado TLS en el tránsito y clave pública en el cliente. La clave service_role nunca se usa en la app.' },
    { titulo: 'Datos que tú decides compartir', desc: 'Los mensajes de la bandeja de ideas e incidencias y, si los rellenas, tu correo o WhatsApp de contacto. Se guardan solo en este dispositivo y no se sincronizan. Solo salen de él si tú abres un enlace externo que la app te ofrece (por ejemplo, enviar el texto por WhatsApp).' },
    { titulo: 'Fotos de técnica y corporales', desc: 'Las fotos que añadas a los ejercicios y tus fotos de progreso se guardan solo en tu dispositivo: no se sincronizan con la nube.' },
    { titulo: 'Foto de comida (Cámara Mágica)', desc: 'La foto que hagas o elijas para analizar una comida vive solo en memoria mientras dura el análisis y DanTal no la guarda ni la sincroniza. Pero sí sale de tu dispositivo si marcas la autorización y pulsas «Analizar con IA»: se envía comprimida a tu proveedor de IA configurado (si analiza imágenes) o a la IA del servidor de DanTal en Supabase, que la reenvía a Google Gemini, con la única finalidad de identificar los alimentos. Sin esa autorización no se envía.' },
    { titulo: 'Código de barras escaneado', desc: 'Cuando escaneas un producto, solo se envía el código de barras a Open Food Facts para obtener su ficha nutricional. No se envían tu nombre, tu peso ni tu historial. La ficha recibida se guarda en la caché de tu dispositivo.' },
    { titulo: 'Resumen para el coach IA', desc: 'Cuando preguntas al coach IA, junto a tus mensajes viaja un resumen de salud y nutrición generado en tu dispositivo: objetivo, nivel, equipamiento, sesiones, racha y volumen, peso y cambio en 30 días, cintura si la has registrado, metas y consumo real de hoy y de los últimos 7, 30 y 90 días, alimentos frecuentes, preferencias de recetas, suplementos, carrera y planificador. El historial del chat se guarda en tu dispositivo y, si tienes la sincronización activada, también en Supabase como parte de tus datos.' },
    { titulo: 'Datos técnicos de conexión', desc: 'Como en cualquier web, los servidores que entregan la app y los contenidos que pides (hosting, animaciones, vídeos, Open Food Facts, Supabase y el proveedor de IA) reciben datos técnicos de la conexión, como tu dirección IP y el tipo de navegador, para poder responder.' },
    { titulo: 'Direcciones que tú configuras', desc: 'Si pegas una dirección para importar tus datos de salud, una foto de avatar o un vídeo propio, la app pide ese contenido al servidor de esa dirección, que recibe los datos técnicos de la conexión.' },
  ],

  destinatarios: [
    'Supabase, como encargado del tratamiento: autenticación, base de datos y sincronización de tu cuenta, validación de códigos beta y las funciones del servidor (registro, beta y coach IA). Cuando usas el coach o la Cámara Mágica sin clave propia, la petición —tus mensajes y el resumen, o la foto de la comida— pasa por Supabase antes de llegar a Google Gemini. Los datos se alojan en la región configurada en el proyecto; si no estuviera dentro del Espacio Económico Europeo, se aplican las garantías previstas en el RGPD.',
    'Cloudflare Pages y GitHub Pages, como hosting: entregan el sitio web y los archivos estáticos de la PWA y reciben los datos técnicos de tu conexión.',
    'Google Gemini, cuando usas el coach o la Cámara Mágica a través del servidor: recibe tus mensajes y el resumen de salud y nutrición, o la foto de la comida, para generar la respuesta o el análisis. La clave de acceso está en el servidor y nunca viaja a tu dispositivo.',
    'Solo si tú lo configuras: el proveedor de IA que elijas (OpenAI, Google Gemini, Anthropic, Groq, OpenRouter o Mistral), que recibe directamente tus mensajes y el resumen del coach y, si es Google Gemini, también la foto de la Cámara Mágica. Tu clave API se guarda solo en tu dispositivo y se envía a ese proveedor para autenticar tus peticiones.',
    'Open Food Facts, solo cuando escaneas un producto: recibe el código de barras y los datos técnicos de la conexión, y devuelve la ficha nutricional.',
    'jsDelivr, cuando se muestran las animaciones de ejercicios que sirve su red de distribución: recibe los datos técnicos de la conexión y qué animación se ha pedido.',
    'Google (YouTube), cuando se carga la miniatura o el vídeo de técnica de un ejercicio, y también si abres un enlace a YouTube o a su buscador: recibe los datos técnicos de la conexión y el vídeo solicitado.',
    'Los servidores de las direcciones que tú configures (importación de datos de salud, avatar o vídeo propio) y los servicios de los enlaces externos que tú abras, como WhatsApp. DanTal no vende tus datos ni los cede para publicidad.',
  ],

  transferencias: 'Si usas el coach o la Cámara Mágica, tus mensajes, el resumen de salud y nutrición o la foto de la comida se envían a Google Gemini o al proveedor que hayas configurado. Algunos de esos proveedores están en Estados Unidos y pueden acogerse al Marco de Privacidad de Datos UE-EE. UU. o a cláusulas contractuales tipo; puedes pedir información sobre las garantías aplicables escribiendo al correo de contacto. Cloudflare, GitHub, jsDelivr, YouTube y Open Food Facts también pueden tratar datos técnicos de conexión fuera del Espacio Económico Europeo para entregar sus contenidos. Tus datos de seguimiento permanecen en tu dispositivo salvo que actives la sincronización, uses el coach o la Cámara Mágica, escanees un código de barras o cargues contenidos externos como animaciones y vídeos, en cuyo caso viaja solo lo indicado en cada caso.',

  conservacion: [
    'Datos en el dispositivo: hasta que borres la cuenta, borres el contenido o desinstales la app.',
    'Datos sincronizados: mientras la cuenta esté activa. Si pides el borrado, los eliminamos de inmediato y purgamos los respaldos en el plazo técnico más corto posible.',
    'Mensajes de ideas e incidencias: hasta que se marquen como resueltos o archivados, o hasta que los borres.',
    'Foto de comida de la Cámara Mágica: DanTal no la conserva; se descarta al terminar o cancelar el análisis. El proveedor de IA que la analiza la trata según sus propias condiciones.',
    'Mensajes y resumen enviados al coach IA y foto enviada a la Cámara Mágica: el proveedor de IA que los recibe los trata según sus propias condiciones. El historial del chat que ves en la app se conserva como el resto de tus datos.',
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

  decisiones: 'La app elabora automáticamente un programa de entrenamiento orientativo a partir de tus respuestas (objetivo, días disponibles, equipo, nivel y preferencias). Es una recomendación, no una decisión con efectos jurídicos o significativos para ti, y puedes modificarla en cualquier momento desde la pantalla del programa. El coach con IA solo responde a lo que tú le pides y no decide por ti.',

  obligatoriedad: 'El correo y la contraseña solo son necesarios si activas la sincronización en la nube; sin ellos la app funciona en este dispositivo. Las medidas corporales y el resto de datos de seguimiento son opcionales y puedes usar la app sin rellenarlos.',

  cookies: 'DanTal no usa cookies de publicidad ni de analítica. Guardamos en el almacenamiento local de tu dispositivo (localStorage) tus datos de la app y los datos técnicos necesarios para que funcione: tema, sesión, registro del consentimiento, tus mensajes de ideas e incidencias, la caché de productos escaneados y, si tú la configuras, la clave de tu proveedor de IA; el borrador del chat del coach se guarda en el almacenamiento de la pestaña (sessionStorage). Nada de eso se usa para publicidad. Ten en cuenta que al cargar un vídeo o una miniatura de YouTube, Google puede tratar datos técnicos de tu conexión y usar sus propias cookies o almacenamiento según sus condiciones.',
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
<h2>Política de privacidad (RGPD)</h2>
<p>Versión ${esc(POLITICA.version)} · Actualizada el ${esc(POLITICA.actualizada)}.</p>

<h2>Responsable del tratamiento</h2>
<p>${esc(POLITICA.responsable)} es el responsable de tus datos. Puedes escribir a ${correoEnlace()} para cualquier duda o para ejercer tus derechos.</p>

<h2>Finalidades y base jurídica</h2>
<p>Tratamos tus datos solo para las finalidades indicadas. La base jurídica es la ejecución del contrato del servicio que has pedido para lo esencial —incluidos el hosting, las animaciones y vídeos que se cargan y la consulta del código de barras que escaneas—, y tu consentimiento para la sincronización y la asistencia con IA. La foto de la Cámara Mágica y el resumen del coach solo viajan cuando tú usas esas funciones.</p>
${finalidades}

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
    version: registro.version == null ? POLITICA.version : String(registro.version),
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
