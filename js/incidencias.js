// =====================================================================
// Ideas e incidencias («¿Una idea o un problema?»)
// =====================================================================
// Los usuarios pueden mandar ideas o avisar de problemas. Se guardan en
// este dispositivo bajo una única clave compartida, no por usuario, porque
// los lee el dueño de la app (la cuenta marcada como administradora).
// Estructura: { items: [...], correo: '', whatsapp: '' }
export const CLAVE_INCIDENCIAS = 'mientrenamiento:incidencias';

// Qué es: una idea o un problema.
export const TIPOS_INCIDENCIA = {
  idea: { nombre: 'Idea', icono: 'bombilla' },
  problema: { nombre: 'Problema', icono: 'aviso' },
};

// Sobre qué trata el mensaje.
export const CATEGORIAS_INCIDENCIA = {
  app: 'La app en general',
  entrenamiento: 'Entrenamiento y programa',
  nutricion: 'Nutrición',
  seguimiento: 'Seguimiento y medidas',
  videos: 'Vídeos de técnica',
  otro: 'Otro',
};

// Estado de cada mensaje dentro de la bandeja del dueño.
export const ESTADOS_INCIDENCIA = {
  nueva: { nombre: 'Nueva', icono: 'nuevo' },
  leida: { nombre: 'Leída', icono: 'ojo' },
  escalada: { nombre: 'Pide permiso', icono: 'mano' },
  resuelta: { nombre: 'Resuelta', icono: 'brillo' },
  hecha: { nombre: 'Hecha', icono: 'hecho' },
  archivada: { nombre: 'Archivada', icono: 'caja' },
};

export function cargarIncidencias() {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE_INCIDENCIAS));
    if (d && typeof d === 'object') {
      return {
        items: Array.isArray(d.items) ? d.items : [],
        correo: String(d.correo || ''),
        whatsapp: String(d.whatsapp || ''),
      };
    }
  } catch { /* datos corruptos: se empieza de cero */ }
  return { items: [], correo: '', whatsapp: '' };
}

export function guardarIncidencias(datos) {
  localStorage.setItem(CLAVE_INCIDENCIAS, JSON.stringify(datos));
}

// Mensajes sin leer (los que aún no ha abierto el dueño).
export const contarNuevas = (datos = cargarIncidencias()) => datos.items.filter(i => i.estado === 'nueva').length;

// Mensajes que piden permiso a la cuenta maestra (los escaló el asistente).
export const contarEscaladas = (datos = cargarIncidencias()) => datos.items.filter(i => i.estado === 'escalada').length;

// Todo lo que el dueño tiene pendiente de atender.
export const contarPendientes = (datos = cargarIncidencias()) =>
  datos.items.filter(i => i.estado === 'nueva' || i.estado === 'escalada').length;

export function nuevaIncidencia({ tipo, categoria, titulo, texto, autorId, autorNombre, pantalla = '', versionApp = '' }) {
  const datos = cargarIncidencias();
  const item = {
    id: 'inc' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
    tipo: TIPOS_INCIDENCIA[tipo] ? tipo : 'idea',
    categoria: CATEGORIAS_INCIDENCIA[categoria] ? categoria : 'otro',
    titulo: String(titulo || '').slice(0, 70),
    texto: String(texto || '').slice(0, 1500),
    autorId: autorId || null,
    autorNombre: String(autorNombre || 'Anónimo'),
    fecha: new Date().toISOString(),
    estado: 'nueva',
    pantalla: String(pantalla || '').slice(0, 80),
    versionApp: String(versionApp || '').slice(0, 20),
    envio: 'pendiente', servidorId: null, respuesta: '', confirmacion: null,
  };
  datos.items.unshift(item);
  guardarIncidencias(datos);
  return item;
}

export const nombreCategoria = c => CATEGORIAS_INCIDENCIA[c] || CATEGORIAS_INCIDENCIA.otro;

// Texto plano de un mensaje, para copiarlo o enviarlo por correo o WhatsApp.
export function textoIncidencia(item = {}) {
  const tipo = TIPOS_INCIDENCIA[item.tipo]?.nombre || 'Mensaje';
  const cuando = item.fecha ? new Date(item.fecha).toLocaleString('es-ES') : '';
  return `[${tipo}] ${item.titulo || ''}\n\n${item.texto || ''}\n\n— ${item.autorNombre || ''}${cuando ? ` · ${cuando}` : ''}`;
}

// =====================================================================
// Ayudantes del asistente automático
// =====================================================================
// Cambia campos de un mensaje sin perder el resto. Siempre se trabaja sobre
// la misma copia que se guarda, para no pisar cambios.
function cambiar(id, cambios) {
  const datos = cargarIncidencias();
  const item = datos.items.find(i => i.id === id);
  if (!item) return null;
  Object.assign(item, cambios);
  guardarIncidencias(datos);
  return item;
}

export const actualizarIncidencia = (id, cambios = {}) => cambiar(id, cambios);

// El asistente resolvió el mensaje solo (o el dueño lo aprobó).
export function resolverIncidencia(id, { respuesta = '', accion = 'ninguna', porIA = false } = {}) {
  return cambiar(id, {
    estado: 'resuelta',
    resueltoEn: new Date().toISOString(),
    respuesta: String(respuesta || ''),
    accion,
    porIA: Boolean(porIA),
  });
}

// El asistente no se atreve: se pide permiso a la cuenta maestra.
export function escalarIncidencia(id, { motivo = '', accion = 'ninguna', caso = null, confianza = 0, porIA = false } = {}) {
  return cambiar(id, {
    estado: 'escalada',
    triage: { caso, accion, confianza, motivo, porIA: Boolean(porIA), fecha: new Date().toISOString() },
    permiso: { estado: 'pendiente', fecha: new Date().toISOString() },
  });
}

// El dueño decide. Si aprueba, el mensaje queda resuelto con su respuesta;
// si no, vuelve a «leída» para que pueda archivarlo cuando quiera.
export function decidirPermiso(id, aprobado, { nota = '', respuesta = '' } = {}) {
  return cambiar(id, {
    permiso: { estado: aprobado ? 'aprobado' : 'rechazado', fecha: new Date().toISOString(), ...(nota ? { nota } : {}) },
    ...(aprobado
      ? { estado: 'resuelta', resueltoEn: new Date().toISOString(), respuesta: String(respuesta || ''), accion: 'manual' }
      : { estado: 'leida' }),
  });
}

// Fusiona filas del servidor sin perder mensajes solo locales: la clave
// es servidorId o el id de cliente que viajó al enviar (idempotente).
export function fusionarIncidenciasServidor(filas = []) {
  const datos = cargarIncidencias();
  for (const f of Array.isArray(filas) ? filas : []) {
    const i = datos.items.find(x => x.servidorId === f.id || x.id === f.cliente_id);
    const cambios = { servidorId: f.id, envio: 'enviada', estado: f.estado || 'nueva',
      respuesta: f.respuesta || '', confirmacion: f.confirmacion || null,
      resueltoEn: ['resuelta','hecha'].includes(f.estado) ? (f.actualizado_en || null) : null,
      autorNombre: f.autor_nombre || i?.autorNombre || 'Anónimo' };
    if (i) Object.assign(i, cambios);
    else datos.items.push({ id: f.cliente_id || ('srv' + f.id), tipo: f.tipo, categoria: f.categoria,
      titulo: f.titulo, texto: f.texto, autorId: f.autor_id || null, fecha: f.creado_en,
      pantalla: f.pantalla || '', versionApp: f.version_app || '', ...cambios });
  }
  datos.items.sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
  guardarIncidencias(datos); return datos;
}
