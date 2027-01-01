// =====================================================================
// nube.js · Conexión con Supabase (el servidor en la nube)
// ---------------------------------------------------------------------
// Sin dependencias externas: habla directamente con la API de Supabase
// usando fetch. Guarda la sesión en el propio dispositivo.
//
// CONFIGURACIÓN: rellena URL y ANON con los datos del proyecto.
// · URL → https://xxxxxxxx.supabase.co
// · ANON → la clave "anon public"
// La clave ANON es pública por diseño: va dentro de la app y la seguridad
// la pone la propia base de datos (las reglas del archivo esquema.sql).
// NUNCA poner aquí la clave service_role.
// =====================================================================

export const NUBE = {
  url: 'https://xeblpmdrqbaalkkwqaxh.supabase.co',
  anon: 'sb_publishable_x_jgGp3cBoqYr-E9vCK6hQ_PJjBW3T9',
};

const CLAVE_SESION = 'mientrenamiento:nube:sesion';

export const nubeConfigurada = () => Boolean(NUBE.url && NUBE.anon);

let sesion = null;
try { sesion = JSON.parse(localStorage.getItem(CLAVE_SESION)) || null; } catch { sesion = null; }

const guardarSesion = s => {
  sesion = s;
  try { if (s) localStorage.setItem(CLAVE_SESION, JSON.stringify(s)); else localStorage.removeItem(CLAVE_SESION); } catch { /* sin espacio */ }
};

export const usuarioNube = () => sesion?.user || null;
export const haySesionNube = () => Boolean(sesion?.access_token);

// Petición genérica. `auth: false` para las rutas públicas (registro y acceso).
// Si el access token ha caducado con la app abierta (401), refresca la
// sesión una sola vez y reintenta la petición original con el token nuevo.
async function peticionInterna(ruta, { metodo = 'GET', cuerpo, auth = true, cabeceras = {}, timeoutMs = 0 } = {}) {
  if (!nubeConfigurada()) throw new Error('La nube no está configurada todavía.');
  const h = { apikey: NUBE.anon, 'Content-Type': 'application/json', ...cabeceras };
  if (auth && sesion?.access_token) h.Authorization = `Bearer ${sesion.access_token}`;
  // 2.66: espera con límite cuando se pide (coach IA): sin él, una red
  // lenta dejaba el chat «pensando» para siempre y sin respuesta.
  const ctrl = timeoutMs > 0 && typeof AbortController !== 'undefined' ? new AbortController() : null;
  const temporizador = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
  let res;
  try {
    res = await fetch(`${NUBE.url}${ruta}`, {
      method: metodo,
      headers: h,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      ...(ctrl ? { signal: ctrl.signal } : {}),
    });
  } catch (e) {
    if (e?.name === 'AbortError') throw new Error('La IA ha tardado demasiado en responder. Inténtalo de nuevo.');
    throw e;
  } finally {
    if (temporizador) clearTimeout(temporizador);
  }
  const texto = await res.text();
  let datos = null;
  try { datos = texto ? JSON.parse(texto) : null; } catch { datos = texto; }
  if (!res.ok) {
    const msg = datos?.msg || datos?.error_description || datos?.message || datos?.error || `Error ${res.status}`;
    const error = new Error(msg);
    error.status = res.status;
    throw error;
  }
  return datos;
}

let refrescoEnCurso = null;
function refrescarSesion() {
  if (!sesion?.refresh_token) return Promise.resolve(null);
  // Varias peticiones pueden fallar a la vez con 401: comparten un único
  // refresco para no invalidar el refresh token rotándolo en paralelo.
  if (!refrescoEnCurso) {
    refrescoEnCurso = peticionInterna('/auth/v1/token?grant_type=refresh_token', {
      metodo: 'POST', auth: false, timeoutMs: 15000,
      cuerpo: { refresh_token: sesion.refresh_token },
    }).then(d => { guardarSesion(d); return d; })
      .finally(() => { refrescoEnCurso = null; });
  }
  return refrescoEnCurso;
}

export async function peticion(ruta, opciones = {}) {
  try {
    return await peticionInterna(ruta, opciones);
  } catch (error) {
    const conSesion = opciones.auth !== false && sesion?.refresh_token;
    if (error?.status !== 401 || !conSesion) throw error;
    try {
      await refrescarSesion();
    } catch {
      throw error; // el refresco también falló: se propaga el 401 original
    }
    return peticionInterna(ruta, opciones);
  }
}

// ---------------------------------------------------------------- Acceso
// Registro controlado por Edge Function (FASE 1B). No usa /auth/v1/signup.
export async function registrarNube(correo, clave, nombre, codigoBeta = '', politica = null) {
  const cuerpo = {
    email: String(correo || '').trim(),
    password: String(clave || ''),
    nombre: String(nombre || '').trim(),
  };
  const codigo = String(codigoBeta || '').trim();
  if (codigo) cuerpo.codigoBeta = codigo;
  // Aceptación de la política (versión, fecha): la Edge Function
  // `registro` la valida y la guarda junto a la cuenta (desplegado el
  // 2026-12-26). El cliente también guarda el registro en estado.rgpd.
  if (politica) cuerpo.politica = politica;
  const d = await peticion('/functions/v1/registro', {
    metodo: 'POST', auth: false, cuerpo,
  });
  // La Edge Function no devuelve tokens de sesión. El caller decide si
  // iniciar sesión o mostrar confirmación de correo.
  return d;
}

// Recuperación de contraseña (cuentas nube). Mensaje neutro en UI: no revela
// si el correo existe. redirectTo debe apuntar a la app para completar el flujo.
export async function solicitarRecuperacionNube(correo, redirectTo) {
  const email = String(correo || '').trim();
  if (!email) throw new Error('Indica tu correo.');
  const cuerpo = { email };
  const redir = String(redirectTo || '').trim();
  if (redir) cuerpo.redirect_to = redir;
  return peticion('/auth/v1/recover', { metodo: 'POST', auth: false, cuerpo });
}

// Establece nueva contraseña usando el access_token de recuperación (sesión temporal).
export async function actualizarClaveRecuperacionNube(accessToken, password) {
  const token = String(accessToken || '').trim();
  const clave = String(password || '');
  if (!token) throw new Error('El enlace de recuperación no es válido o ha caducado.');
  if (clave.length < 8) throw new Error('Usa al menos 8 caracteres en la contraseña.');
  return peticion('/auth/v1/user', {
    metodo: 'PUT',
    auth: false,
    cuerpo: { password: clave },
    cabeceras: { Authorization: `Bearer ${token}` },
  });
}

export const estadoRegistroNube = () =>
  peticion('/rest/v1/rpc/estado_registro', { metodo: 'POST', auth: false, cuerpo: {} });

export const actualizarConfigRegistroNube = registro_normal_abierto =>
  peticion('/rest/v1/rpc/actualizar_config_registro', {
    metodo: 'POST',
    cuerpo: { p_registro_normal_abierto: Boolean(registro_normal_abierto) },
  });

export const generarCodigoBetaNube = ({ dias = 30, caducaDias = 30, etiqueta = '', nota = '' } = {}) =>
  peticion('/functions/v1/beta-codigos', {
    metodo: 'POST',
    cuerpo: { dias, caducaDias, etiqueta, nota },
  });

export async function entrarNube(correo, clave) {
  const d = await peticion('/auth/v1/token?grant_type=password', {
    metodo: 'POST', auth: false,
    cuerpo: { email: correo, password: clave },
  });
  guardarSesion(d);
  return d;
}

export async function refrescarNube() {
  return refrescarSesion();
}

export async function salirNube() {
  try { if (sesion?.access_token) await peticion('/auth/v1/logout', { metodo: 'POST' }); } catch { /* da igual */ }
  guardarSesion(null);
}

// ---------------------------------------------------------------- Perfiles
export async function miPerfilNube() {
  const uid = usuarioNube()?.id;
  if (!uid) return null;
  const filas = await peticion(`/rest/v1/perfiles?id=eq.${uid}&select=*`);
  return filas?.[0] || null;
}

// Solo el administrador recibe más de una fila (lo controla la base de datos).
export const listarPerfilesNube = () =>
  peticion('/rest/v1/perfiles?select=*&order=creado.asc');

export const actualizarPerfilNube = (id, campos) =>
  peticion(`/rest/v1/perfiles?id=eq.${id}`, {
    metodo: 'PATCH', cuerpo: campos,
    cabeceras: { Prefer: 'return=representation' },
  });

export const actualizarMiPerfilNube = campos =>
  actualizarPerfilNube(usuarioNube()?.id, campos);

// ---------------------------------------------------------------- Entrenador con IA
// La Edge Function de DanTal comprueba la sesión y el límite diario.
// La clave de Gemini vive solo en Supabase: nunca llega a la app.
export async function consultarCoachIA({ mensajes = [], contexto = '' } = {}) {
  if (!haySesionNube()) throw new Error('Entra con tu cuenta para usar la IA de DanTal.');
  const historial = (mensajes || [])
    .filter(m => m && m.texto)
    .slice(-12)
    .map(m => ({
      rol: m.rol === 'coach' || m.rol === 'assistant' ? 'assistant' : 'user',
      texto: String(m.texto).slice(0, 4000),
    }));
  if (!historial.length) throw new Error('No hay nada que preguntar.');
  const res = await peticion('/functions/v1/coach-ia', {
    metodo: 'POST', timeoutMs: 60000,
    cuerpo: { mensajes: historial, contexto: String(contexto || '').slice(0, 6000) },
  });
  if (!res?.texto) throw new Error(res?.error || 'El servidor de IA no ha devuelto respuesta.');
  return res.texto;
}

// Análisis de imagen de comida (Cámara Mágica).
// Envía la imagen (base64) a la Edge Function coach-ia en modo visión.
// Devuelve { alimentos: [{nombre, gramos, confianza, cantidadTipo, notas}], comida, notasGenerales }.
export async function analizarImagenComida(dataUrl) {
  if (!haySesionNube()) throw new Error('Entra con tu cuenta para usar el análisis por foto.');
  const m = String(dataUrl || '').match(/^data:([^;]+);base64,([\s\S]+)$/);
  if (!m) throw new Error('Imagen no válida: elige otra foto.');
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(m[1])) {
    throw new Error('Tipo de imagen no admitido. Use JPEG, PNG o WebP.');
  }
  if (!m[2] || m[2].length > 1000000) {
    throw new Error('Imagen demasiado grande: prueba con una foto más pequeña.');
  }
  console.log('[nube.js] enviando imagen a coach-ia: MIME=' + m[1] + ', base64 length=' + m[2].length);
  const res = await peticion('/functions/v1/coach-ia', {
    metodo: 'POST', timeoutMs: 60000,
    cuerpo: { imagen: dataUrl },
  });
  if (!res || !Array.isArray(res.alimentos)) {
    throw new Error(res?.error || 'El servidor no ha devuelto un análisis válido.');
  }
  return {
    alimentos: res.alimentos,
    comida: res.comida || 'desconocida',
    notasGenerales: res.notasGenerales || '',
  };
}

// Canje beta para cuenta existente autenticada (nuevo sistema hash+pepper).
export const canjearBetaNube = codigo =>
  peticion('/functions/v1/beta-canjear', { metodo: 'POST', cuerpo: { codigo } });

// ------------------------------------------------------------- Contenidos
// Textos globales que publica el dueño (tabla `avisos`). Cualquier cuenta
// autenticada puede leer los activos; solo el administrador puede escribir.
export const listarContenidosNube = () =>
  peticion('/rest/v1/avisos?select=*&order=orden.asc,actualizado.desc');

export const guardarContenidoNube = contenido =>
  peticion('/rest/v1/avisos', {
    metodo: 'POST',
    cuerpo: { ...contenido, autor: usuarioNube()?.id, actualizado: new Date().toISOString() },
    cabeceras: { Prefer: 'resolution=merge-duplicates,return=minimal' },
  });

export const borrarContenidoNube = id =>
  peticion(`/rest/v1/avisos?id=eq.${encodeURIComponent(id)}`, { metodo: 'DELETE' });

// ------------------------------------------------------- Catálogo global
// Ejercicios, alimentos y rutinas que el dueño publica para todas las
// cuentas. Los usuarios normales solo pueden LEER los activos (lo decide
// la base de datos); el dueño ve también los ocultos y puede escribir.
export const listarCatalogoNube = tipo =>
  peticion(`/rest/v1/catalogos?tipo=eq.${encodeURIComponent(tipo)}&select=*&order=orden.asc,id.asc`);

// Cuenta honesta de un catálogo global (2.72, captura de Daniel: el panel
// enseñaba 67 ejercicios y 563 alimentos como si fueran todo el catálogo).
// Esas cifras eran solo las filas del servidor (tabla `catalogos`): lo que
// el dueño ha publicado o editado desde el panel. El catálogo que ven las
// cuentas es el de serie de la app MÁS lo visible del servidor, contando
// una sola vez cada id: una fila visible con id de serie sustituye a la de
// serie (la edita, no suma otro), una con id nuevo sí suma y una oculta
// no la ve ninguna cuenta. Invariantes: serie + nuevos = total y
// visibles del servidor = nuevos + editados.
export function cuentaCatalogoGlobal(idsSerie = [], filasServidor = []) {
  const serie = new Set((idsSerie || []).filter(Boolean));
  const visibles = new Set();
  const ocultos = new Set();
  for (const fila of filasServidor || []) {
    const id = fila?.id || fila?.datos?.id;
    if (!id) continue;
    if (fila.activo === false) ocultos.add(id); else visibles.add(id);
  }
  for (const id of visibles) ocultos.delete(id);
  const nuevos = [...visibles].filter(id => !serie.has(id)).length;
  const editados = visibles.size - nuevos;
  return {
    serie: serie.size,
    servidor: visibles.size + ocultos.size,
    visiblesServidor: visibles.size,
    ocultosServidor: ocultos.size,
    nuevos,
    editados,
    total: serie.size + nuevos,
  };
}

// Visibles/ocultos de una lista del servidor sin catálogo de serie detrás
// (rutinas globales y avisos): lo que ven las cuentas es solo lo visible.
export function cuentaVisiblesOcultos(filas = []) {
  const visibles = new Set();
  const ocultos = new Set();
  for (const fila of filas || []) {
    const id = fila?.id || fila?.datos?.id;
    if (!id) continue;
    if (fila.activo === false) ocultos.add(id); else visibles.add(id);
  }
  for (const id of visibles) ocultos.delete(id);
  return { visibles: visibles.size, ocultos: ocultos.size, total: visibles.size + ocultos.size };
}

export const guardarCatalogoNube = fila =>
  peticion('/rest/v1/catalogos', {
    metodo: 'POST',
    cuerpo: { ...fila, autor: usuarioNube()?.id, actualizado: new Date().toISOString() },
    cabeceras: { Prefer: 'resolution=merge-duplicates,return=minimal' },
  });

export const borrarCatalogoNube = (tipo, id) =>
  peticion(`/rest/v1/catalogos?tipo=eq.${encodeURIComponent(tipo)}&id=eq.${encodeURIComponent(id)}`, { metodo: 'DELETE' });

// Borra una cuenta desde el panel del dueño. La base de datos comprueba
// que quien llama es administrador y que no se borra a sí mismo.
export const borrarUsuarioAdminNube = id =>
  peticion('/rest/v1/rpc/borrar_usuario_admin', { metodo: 'POST', cuerpo: { p_id: id } });

// ---------------------------------------------------------------- Datos
// Control de revisión (2.81, P0-1 versión simple): cada fila de `datos`
// lleva una `revision` que el servidor incrementa en cada escritura. Al
// guardar se exige la revisión leída; si otro dispositivo escribió entre
// la lectura y la escritura, el servidor no pisa nada y devuelve
// conflicto para que la app relea, fusione y reintente. Si el SQL aún no
// está ejecutado en Supabase (columna o RPC ausentes), se cae al camino
// anterior sin control: la app sigue sincronizando como en la 2.80 y la
// protección empieza en cuanto se ejecuta el SQL.
const sinControlRevision = e =>
  /revision|guardar_datos_revision|PGRST20[24]|schema cache/i.test(`${e?.message || ''} ${e?.status || ''}`);

export async function leerDatosNube() {
  const uid = usuarioNube()?.id;
  if (!uid) return null;
  try {
    const filas = await peticion(`/rest/v1/datos?usuario=eq.${uid}&select=contenido,actualizado,revision`);
    const fila = filas?.[0] || null;
    return fila ? { ...fila, revision: Number.isFinite(Number(fila.revision)) ? Number(fila.revision) : null } : null;
  } catch (e) {
    if (!sinControlRevision(e)) throw e;
    const filas = await peticion(`/rest/v1/datos?usuario=eq.${uid}&select=contenido,actualizado`);
    const fila = filas?.[0] || null;
    return fila ? { ...fila, revision: null } : null;
  }
}

// Escritura anterior sin control de revisión. La usan los clientes
// antiguos (no conocen la columna) y el camino de reserva si el SQL de
// la 2.81 aún no está ejecutado. El disparador del servidor incrementa
// la revisión también en estas escrituras, así que un cliente nuevo que
// leyó antes detecta el cambio y no pisa.
export const guardarDatosNube = contenido =>
  peticion('/rest/v1/datos', {
    metodo: 'POST',
    cuerpo: { usuario: usuarioNube().id, contenido, actualizado: new Date().toISOString() },
    cabeceras: { Prefer: 'resolution=merge-duplicates,return=minimal' },
  });

// Guardado condicional. `revisionEsperada` es la revisión leída (null si
// no había fila). Devuelve { estado: 'ok'|'conflicto'|'sin-control',
// revision, contenido, actualizado }: en conflicto trae la copia actual
// del servidor sin haber escrito nada; 'sin-control' significa que el
// SQL aún no está en el servidor y se guardó por el camino anterior.
export async function guardarDatosNubeRevision(contenido, revisionEsperada) {
  if (revisionEsperada === undefined) {
    await guardarDatosNube(contenido);
    return { estado: 'sin-control', revision: null, contenido: null, actualizado: null };
  }
  let filas;
  try {
    filas = await peticion('/rest/v1/rpc/guardar_datos_revision', {
      metodo: 'POST',
      cuerpo: { p_contenido: contenido, p_revision_esperada: revisionEsperada },
    });
  } catch (e) {
    if (!sinControlRevision(e)) throw e;
    await guardarDatosNube(contenido);
    return { estado: 'sin-control', revision: null, contenido: null, actualizado: null };
  }
  const fila = Array.isArray(filas) ? filas[0] : filas;
  if (!fila || !['ok', 'conflicto'].includes(fila.estado)) {
    throw new Error('El servidor no ha confirmado el guardado de tus datos.');
  }
  return {
    estado: fila.estado,
    revision: Number.isFinite(Number(fila.revision)) ? Number(fila.revision) : null,
    contenido: fila.contenido || null,
    actualizado: fila.actualizado || null,
  };
}

// ------------------------------------------------- Conflictos (Fase 3)
// Conflictos entre dispositivos persistidos en el servidor
// (supabase/esquema-conflictos-sync.sql): el aviso ya no vive solo en
// el navegador que lo detectó; cualquier dispositivo de la cuenta lo
// recupera al abrir. Si el SQL aún no está ejecutado, estas funciones
// devuelven null/[] y la app sigue con el conflicto solo local de la
// 2.86: nadie queda bloqueado por publicar antes de ejecutar el SQL.
const sinConflictosServidor = e =>
  /conflictos_sync|guardar_conflicto_sync|listar_conflictos_sync|resolver_conflicto_sync|borrar_conflicto_sync|PGRST20[24]|schema cache/i
    .test(`${e?.message || ''} ${e?.status || ''}`);

const filaConflicto = fila => fila ? {
  id: fila.id || null,
  clave: fila.clave || null,
  local: fila.contenido_local || null,
  remoto: fila.contenido_remoto || null,
  campos: Array.isArray(fila.campos) ? fila.campos : [],
  revisionRemota: Number.isFinite(Number(fila.revision_remota)) && fila.revision_remota !== null
    ? Number(fila.revision_remota) : null,
  creado: fila.creado || null,
  actualizado: fila.actualizado || null,
} : null;

// Guarda o actualiza el conflicto pendiente. Idempotente por clave:
// reintentar no duplica. Devuelve la fila o null si el servidor aún
// no tiene la Fase 3.
export async function guardarConflictoNubeServidor({ clave, local, remoto, campos, revisionRemota }) {
  try {
    const filas = await peticion('/rest/v1/rpc/guardar_conflicto_sync', {
      metodo: 'POST',
      cuerpo: {
        p_clave: clave, p_local: local, p_remoto: remoto,
        p_campos: campos || [], p_revision_remota: revisionRemota ?? null,
      },
    });
    const fila = Array.isArray(filas) ? filas[0] : filas;
    return fila?.id ? { id: fila.id, estado: fila.estado, actualizado: fila.actualizado } : null;
  } catch (e) {
    if (sinConflictosServidor(e)) return null;
    throw e;
  }
}

// Conflictos pendientes de la cuenta, para recuperarlos al abrir.
// [] si no hay ninguno o si el servidor aún no tiene la Fase 3.
export async function listarConflictosNubeServidor() {
  try {
    const filas = await peticion('/rest/v1/rpc/listar_conflictos_sync', {
      metodo: 'POST', cuerpo: {},
    });
    return (Array.isArray(filas) ? filas : []).map(filaConflicto).filter(Boolean);
  } catch (e) {
    if (sinConflictosServidor(e)) return [];
    throw e;
  }
}

// Resolución atómica en el servidor: solo escribe si la revisión
// remota sigue siendo la del aviso. Devuelve
// { estado: 'ok'|'cambio-remoto'|'sin-conflicto', revision, contenido }
// o null si el servidor aún no tiene la Fase 3 (la app resuelve por
// el camino local de siempre).
export async function resolverConflictoNubeServidor(id, modo, contenido) {
  try {
    const filas = await peticion('/rest/v1/rpc/resolver_conflicto_sync', {
      metodo: 'POST',
      cuerpo: { p_id: id, p_modo: modo, p_contenido: contenido ?? null },
    });
    const fila = Array.isArray(filas) ? filas[0] : filas;
    if (!fila || !['ok', 'cambio-remoto', 'sin-conflicto'].includes(fila.estado)) return null;
    return {
      estado: fila.estado,
      revision: Number.isFinite(Number(fila.revision)) && fila.revision !== null
        ? Number(fila.revision) : null,
      contenido: fila.contenido || null,
    };
  } catch (e) {
    if (sinConflictosServidor(e)) return null;
    throw e;
  }
}

export async function borrarConflictoNubeServidor(id) {
  try {
    return await peticion('/rest/v1/rpc/borrar_conflicto_sync', {
      metodo: 'POST', cuerpo: { p_id: id },
    });
  } catch (e) {
    if (sinConflictosServidor(e)) return null;
    throw e;
  }
}

// ---------------------------------------------------------------- RGPD
// Borra la cuenta del usuario autenticado (perfil, datos copiados y acceso).
// La base de datos comprueba auth.uid(): nunca se usa service_role aquí.
export async function borrarCuentaNube() {
  if (!haySesionNube()) throw new Error('No hay ninguna sesión abierta.');
  await peticion('/rest/v1/rpc/borrar_mi_cuenta', { metodo: 'POST', cuerpo: {} });
  guardarSesion(null);
}

// Google Health: todo pasa por la Edge Function `google-health`. El
// cliente nunca ve el refresh token ni el secreto de Google; solo
// recibe el estado de la conexión o los datos ya normalizados por día.
// Acciones del contrato: estado | conectar | sincronizar | desconectar
// (las mismas que el switch de supabase/functions/google-health).
// Si el servidor desplegado es de otra versión y no reconoce la acción,
// se dice con claridad en vez de enseñar su error interno tal cual
// («Acción desconocida», visto en el móvil el 2026-12-26 con la 2.62:
// la función desplegada no era la del repositorio).
export async function googleHealthNube(accion, extra = {}) {
  try {
    return await peticion('/functions/v1/google-health', {
      metodo: 'POST',
      cuerpo: { accion, ...extra },
    });
  } catch (e) {
    if (/acci[oó]n (desconocida|no reconocida)/i.test(e?.message || '')) {
      throw new Error('El servidor de DanTal no reconoce la conexión de Google Health: la función del servidor es de otra versión que la app y hay que actualizarla en Supabase. Tus datos no se han tocado.');
    }
    throw e;
  }
}

// Ideas/problemas (bloque 3): RPC con JWT; RLS y admin en servidor.
// Sin SQL ejecutado, estas llamadas fallan y la app conserva la cola local.
export const enviarIncidenciaNube = item => peticion('/rest/v1/rpc/enviar_incidencia', { metodo:'POST', timeoutMs:15000, cuerpo:{
  p_cliente_id:item.id, p_tipo:item.tipo, p_categoria:item.categoria, p_titulo:item.titulo,
  p_texto:item.texto, p_autor_nombre:item.autorNombre, p_pantalla:item.pantalla||'', p_version_app:item.versionApp||'' }});
export const listarMisIncidenciasNube = () => peticion('/rest/v1/rpc/listar_mis_incidencias', { metodo:'POST', cuerpo:{}, timeoutMs:15000 });
export const listarIncidenciasAdminNube = () => peticion('/rest/v1/rpc/listar_incidencias_admin', { metodo:'POST', cuerpo:{}, timeoutMs:15000 });
export const actualizarIncidenciaAdminNube = (id, estado, respuesta='') => peticion('/rest/v1/rpc/actualizar_incidencia_admin', { metodo:'POST', cuerpo:{p_id:id,p_estado:estado,p_respuesta:respuesta}, timeoutMs:15000 });
export const borrarMiIncidenciaNube = id => peticion('/rest/v1/rpc/borrar_mi_incidencia', { metodo:'POST', cuerpo:{p_id:id}, timeoutMs:15000 });
export const confirmarIncidenciaNube = (id, resuelta) => peticion('/rest/v1/rpc/confirmar_incidencia', { metodo:'POST', cuerpo:{p_id:id,p_resuelta:Boolean(resuelta)}, timeoutMs:15000 });

// Ciencia en claro automática A (bloque 4): lectura pública solo de
// piezas publicadas con fecha llegada (la impone el servidor). Sin
// SQL ejecutado la RPC no existe y la app sigue con las de serie.
export const listarCienciaNube = () => peticion('/rest/v1/rpc/listar_ciencia_publicada', { metodo:'POST', auth:false, cuerpo:{}, timeoutMs:10000 });

// Reaceptación de la política: constancia junto a la cuenta. La RPC
// aceptar_mi_politica (SQL separado, esquema-politica-aceptar-mi.sql)
// actúa solo sobre el perfil de la persona autenticada y respeta el
// trigger que protege politica_*; la fecha la pone el servidor.
export const aceptarMiPoliticaNube = version =>
  peticion('/rest/v1/rpc/aceptar_mi_politica', {
    metodo: 'POST', cuerpo: { p_version: String(version || '') }, timeoutMs: 15000,
  });
