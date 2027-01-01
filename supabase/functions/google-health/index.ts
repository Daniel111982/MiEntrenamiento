// =====================================================================
// Edge Function `google-health` · Conexión de DanTal con Google Health
// ---------------------------------------------------------------------
// Paso 4 (2026-12-26). Solo lectura, con los 3 permisos ya configurados
// en Google Cloud (actividad, métricas de salud y sueño).
//
// Acciones (POST con JWT de Supabase, salvo el callback de Google):
//   { accion: 'estado' }      → ¿conectado?, última sincronización
//   { accion: 'conectar', retorno } → URL de autorización de Google
//     + vinculación aleatoria (la app la guarda en sessionStorage)
//   { accion: 'confirmar', vinculacion, confirmacion } → activa la
//     conexión pendiente si la sesión es la misma cuenta y coinciden
//     los hashes de ambas pruebas (caduca en 10 min)
//   { accion: 'sincronizar', desde, hasta } → datos normalizados por día
//   { accion: 'desconectar' } → revoca en Google y borra la conexión
// Callback (GET .../google-health/callback?code&state): lo llama Google
// sin JWT; valida el estado de un solo uso guardado en servidor.
//
// Seguridad:
// - El cliente nunca ve el refresh token ni el secreto de Google.
// - Refresh token y verificador PKCE cifrados con AES-GCM (clave
//   derivada por SHA-256 del secreto de cliente guardado en Supabase;
//   si ese secreto rota, habrá que reconectar: documentado).
// - Estado OAuth aleatorio, guardado por su hash, caduca en 10 min y
//   se consume una sola vez. PKCE S256 en el intercambio del código.
// - Vinculación segura: el callback NO activa la conexión, la deja
//   pendiente. Solo se activa cuando la app, ya autenticada como la
//   misma cuenta, confirma con la vinculación que guardó en
//   sessionStorage al empezar y con la confirmación de un solo uso
//   que el callback devuelve en la redirección. En la base de datos
//   solo viven los hashes (SHA-256) de ambas. Así, quien inicie el
//   flujo en su navegador no puede completar la vinculación con la
//   cuenta de Google de otra persona: le falta la confirmación que
//   llega al navegador que volvió de Google, y a esa persona le
//   faltan la vinculación y la sesión de la cuenta iniciadora.
// - Retorno a la app solo a orígenes permitidos (sin redirección abierta).
// - Tablas privadas sin acceso desde el cliente
//   (supabase/esquema-google-health.sql, ejecutar antes de desplegar).
//
// DESPLIEGUE: crear la función con verify_jwt = false, porque el
// callback de Google no lleva JWT. La propia función valida el JWT de
// Supabase en todas las demás acciones contra /auth/v1/user.
//
// API verificada en la documentación oficial de Google Health
// (developers.google.com/health, 2026-12-26): base
// https://health.googleapis.com/v4, dailyRollUp (rango máx. 14 días
// para total-calories y active-minutes, 90 para el resto), list con
// filtro AIP-160 en snake_case, int64 como string, distancia en
// milímetros, peso en gramos, sueño filtrado por fin de sesión.
// =====================================================================

const CORS = {
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

// CORS por lista de orígenes (P0-1 fase 4): solo la app publicada
// puede leer las respuestas desde el navegador. El bloque va completo
// en cada función (lección del «CORS is not defined»): no compartirlo
// ni recortarlo al desplegar. conCors envuelve TODA respuesta en
// Deno.serve: si el Origin está en la lista, se devuelve tal cual; si
// no, la respuesta sale sin Access-Control-Allow-Origin y el
// navegador ajeno no puede leerla. Sin Origin (servidor a servidor,
// callback de Google) no cambia nada.
const ORIGENES_PERMITIDOS = [
  'https://daniel111982.github.io',
  'https://dantal-app.pages.dev',
];
function conCors(req, res) {
  const origen = req.headers.get('origin') || '';
  const cabeceras = new Headers(res.headers);
  cabeceras.delete('Access-Control-Allow-Origin');
  if (ORIGENES_PERMITIDOS.includes(origen)) {
    cabeceras.set('Access-Control-Allow-Origin', origen);
  }
  cabeceras.append('Vary', 'Origin');
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: cabeceras,
  });
}


const json = (datos, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' },
  });

const PERMISOS = [
  'https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly',
  'https://www.googleapis.com/auth/googlehealth.health_metrics_and_measurements.readonly',
  'https://www.googleapis.com/auth/googlehealth.sleep.readonly',
];

// Solo se vuelve a la app publicada; nunca a una dirección que mande
// el cliente sin comprobar (redirección abierta).
const RETORNOS_PERMITIDOS = [
  'https://daniel111982.github.io/MiEntrenamiento/',
  'https://dantal-app.pages.dev/',
];
const RETORNO_DEFECTO = RETORNOS_PERMITIDOS[0];

const URL_AUTORIZACION = 'https://accounts.google.com/o/oauth2/v2/auth';
const URL_TOKEN = 'https://oauth2.googleapis.com/token';
const URL_REVOCAR = 'https://oauth2.googleapis.com/revoke';
const URL_HEALTH = 'https://health.googleapis.com/v4/users/me/dataTypes';

function entorno(nombre) {
  const d = globalThis.Deno;
  if (d?.env?.get) return String(d.env.get(nombre) ?? '');
  return String(globalThis.process?.env?.[nombre] ?? '');
}

// Claves nuevas de Supabase: SUPABASE_SECRET_KEYS y
// SUPABASE_PUBLISHABLE_KEYS llegan como JSON con la clave en
// `default`. Si no están (proyectos legacy), se cae a las variables
// en singular de siempre.
function clavePorDefecto(nombre) {
  try {
    const datos = JSON.parse(entorno(nombre) || '{}');
    return typeof datos?.default === 'string' ? datos.default : '';
  } catch { return ''; }
}

function config() {
  return {
    supabaseUrl: entorno('SUPABASE_URL').replace(/\/$/, ''),
    serviceKey: clavePorDefecto('SUPABASE_SECRET_KEYS')
      || entorno('SUPABASE_SERVICE_ROLE_KEY'),
    anonKey: clavePorDefecto('SUPABASE_PUBLISHABLE_KEYS')
      || entorno('SUPABASE_ANON_KEY') || entorno('SUPABASE_PUBLISHABLE_KEY'),
    clienteId: entorno('GOOGLE_HEALTH_CLIENT_ID'),
    clienteSecreto: entorno('GOOGLE_HEALTH_CLIENT_SECRET'),
  };
}

// La URI de redirección registrada en Google Cloud: se deriva de la
// URL del proyecto para no duplicarla en un secreto más.
const uriRedireccion = cfg => `${cfg.supabaseUrl}/functions/v1/google-health/callback`;

// --------------------------- Utilidades ---------------------------

const codificador = new TextEncoder();
const decodificador = new TextDecoder();

function aBase64Url(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function deBase64Url(texto) {
  const b64 = String(texto).replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}

const aleatorio = n => aBase64Url(crypto.getRandomValues(new Uint8Array(n)));

async function sha256Hex(texto) {
  const resumen = await crypto.subtle.digest('SHA-256', codificador.encode(texto));
  return [...new Uint8Array(resumen)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Clave de cifrado derivada del secreto de cliente de Google, que ya
// vive solo en los secretos de Supabase. Si ese secreto rota, lo
// guardado deja de poder descifrarse y habrá que reconectar.
async function claveCifrado(cfg) {
  const material = await crypto.subtle.digest(
    'SHA-256', codificador.encode(`dantal-google-health:${cfg.clienteSecreto}`));
  return crypto.subtle.importKey('raw', material, 'AES-GCM', false, ['encrypt', 'decrypt']);
}

async function cifrar(cfg, texto) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cifrado = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv }, await claveCifrado(cfg), codificador.encode(texto));
  return `v1.${aBase64Url(iv)}.${aBase64Url(new Uint8Array(cifrado))}`;
}

async function descifrar(cfg, guardado) {
  const partes = String(guardado || '').split('.');
  if (partes.length !== 3 || partes[0] !== 'v1') throw new Error('formato');
  const claro = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: deBase64Url(partes[1]) },
    await claveCifrado(cfg), deBase64Url(partes[2]));
  return decodificador.decode(claro);
}

const esFecha = f => /^\d{4}-\d{2}-\d{2}$/.test(String(f || ''));
const sumarDias = (fecha, dias) => {
  const d = new Date(`${fecha}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
};
const diasEntre = (desde, hasta) =>
  Math.round((Date.parse(`${hasta}T12:00:00Z`) - Date.parse(`${desde}T12:00:00Z`)) / 86400000);
const fechaCivil = civil => {
  const f = civil?.date;
  if (!f) return null;
  return `${f.year}-${String(f.month).padStart(2, '0')}-${String(f.day).padStart(2, '0')}`;
};
const entero = v => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : null;
};

// --------------------- Base de datos (servidor) ---------------------

async function bd(cfg, ruta, { metodo = 'GET', cuerpo, prefer } = {}, fetchFn) {
  // Las claves nuevas sb_secret_* solo valen como apikey: como Bearer
  // PostgREST las rechaza (401 Invalid JWT). La clave legacy de
  // servicio sí es un JWT y va en ambas cabeceras, como siempre.
  const esClaveNueva = cfg.serviceKey.startsWith('sb_');
  const res = await fetchFn(`${cfg.supabaseUrl}/rest/v1/${ruta}`, {
    method: metodo,
    headers: {
      apikey: cfg.serviceKey,
      ...(esClaveNueva ? {} : { Authorization: `Bearer ${cfg.serviceKey}` }),
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
  });
  const texto = await res.text();
  let datos = null;
  try { datos = texto ? JSON.parse(texto) : null; } catch { datos = null; }
  if (!res.ok) {
    // Detalle solo para el registro del servidor (ver catch de
    // manejar): al cliente nunca le llega más que el aviso genérico.
    const detalle = [datos?.code, datos?.message].filter(Boolean).join(' ');
    throw new Error(`bd ${res.status}${detalle ? `: ${detalle}` : ''}`);
  }
  return datos;
}

const leerConexion = async (cfg, usuarioId, fetchFn) => {
  const filas = await bd(cfg,
    `google_health_conexiones?usuario_id=eq.${encodeURIComponent(usuarioId)}&select=*`,
    {}, fetchFn);
  return Array.isArray(filas) && filas.length ? filas[0] : null;
};

async function usuarioDeLaPeticion(cfg, req, fetchFn) {
  const auth = req.headers.get('Authorization') || '';
  if (!/^Bearer\s+\S+$/.test(auth)) return null;
  // apikey: la publishable/anon del proyecto; Authorization: el JWT
  // de la persona, nunca una clave sb_*.
  const res = await fetchFn(`${cfg.supabaseUrl}/auth/v1/user`, {
    headers: { apikey: cfg.anonKey, Authorization: auth },
  });
  if (!res.ok) return null;
  const usuario = await res.json().catch(() => null);
  return usuario?.id ? usuario : null;
}

// ------------------------------ Google ------------------------------

async function tokenGoogle(cfg, campos, fetchFn) {
  const res = await fetchFn(URL_TOKEN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: cfg.clienteId,
      client_secret: cfg.clienteSecreto,
      ...campos,
    }).toString(),
  });
  const datos = await res.json().catch(() => null);
  return { ok: res.ok, estado: res.status, datos };
}

async function pedirHealth(token, ruta, { metodo = 'GET', cuerpo } = {}, fetchFn) {
  const res = await fetchFn(`${URL_HEALTH}/${ruta}`, {
    method: metodo,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(cuerpo ? { 'Content-Type': 'application/json' } : {}),
    },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
  });
  const datos = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(`health ${res.status}`);
    error.estado = res.status;
    throw error;
  }
  return datos || {};
}

// Resumen diario (dailyRollUp) en trozos del tamaño que admite cada
// tipo: 14 días para calorías totales y minutos activos, 90 el resto.
async function resumenDiario(token, tipo, desde, hasta, maxDias, fetchFn) {
  const puntos = [];
  let inicio = desde;
  while (inicio < hasta) {
    const fin = sumarDias(inicio, Math.min(maxDias, diasEntre(inicio, hasta)));
    let pagina = '';
    do {
      const datos = await pedirHealth(token, `${tipo}/dataPoints:dailyRollUp`, {
        metodo: 'POST',
        cuerpo: {
          range: {
            start: { date: partesFecha(inicio) },
            end: { date: partesFecha(fin) },
          },
          windowSizeDays: 1,
          pageSize: maxDias,
          ...(pagina ? { pageToken: pagina } : {}),
        },
      }, fetchFn);
      puntos.push(...(datos.rollupDataPoints || []));
      pagina = datos.nextPageToken || '';
    } while (pagina);
    inicio = fin;
  }
  return puntos;
}

const partesFecha = fecha => {
  const [year, month, day] = fecha.split('-').map(Number);
  return { year, month, day };
};

// Lista de puntos con filtro de fechas civiles y paginación acotada.
async function listar(token, tipo, filtro, pageSize, fetchFn) {
  const puntos = [];
  let pagina = '';
  for (let i = 0; i < 20; i++) {
    const params = new URLSearchParams({ filter: filtro, pageSize: String(pageSize) });
    if (pagina) params.set('pageToken', pagina);
    const datos = await pedirHealth(token, `${tipo}/dataPoints?${params}`, {}, fetchFn);
    puntos.push(...(datos.dataPoints || []));
    pagina = datos.nextPageToken || '';
    if (!pagina) break;
  }
  return puntos;
}

// --------------------------- Acciones ---------------------------

function retornoValido(retorno) {
  const r = String(retorno || '');
  return RETORNOS_PERMITIDOS.includes(r) ? r : RETORNO_DEFECTO;
}

async function accionConectar(cfg, usuario, cuerpo, fetchFn) {
  const retorno = retornoValido(cuerpo.retorno);
  const estado = aleatorio(32);
  const vinculacion = aleatorio(32);
  const verificador = aleatorio(48);
  const desafio = aBase64Url(new Uint8Array(
    await crypto.subtle.digest('SHA-256', codificador.encode(verificador))));
  // Limpiar estados caducados de esta persona antes de crear otro.
  await bd(cfg,
    `google_health_estados_oauth?usuario_id=eq.${encodeURIComponent(usuario.id)}&caduca_en=lt.${encodeURIComponent(new Date().toISOString())}`,
    { metodo: 'DELETE' }, fetchFn).catch(() => null);
  await bd(cfg, 'google_health_estados_oauth', {
    metodo: 'POST',
    cuerpo: {
      estado_hash: await sha256Hex(estado),
      vinculacion_hash: await sha256Hex(vinculacion),
      usuario_id: usuario.id,
      verificador_cifrado: await cifrar(cfg, verificador),
      retorno,
      caduca_en: new Date(Date.now() + 10 * 60000).toISOString(),
    },
  }, fetchFn);
  const params = new URLSearchParams({
    client_id: cfg.clienteId,
    redirect_uri: uriRedireccion(cfg),
    response_type: 'code',
    access_type: 'offline',
    prompt: 'consent',
    scope: PERMISOS.join(' '),
    state: estado,
    code_challenge: desafio,
    code_challenge_method: 'S256',
  });
  return json({ ok: true, url: `${URL_AUTORIZACION}?${params}`, vinculacion });
}

async function callback(cfg, url, fetchFn) {
  const volver = (retorno, resultado) =>
    new Response(null, {
      status: 302,
      headers: { Location: `${retorno}?google-health=${resultado}#ajustes/conexiones` },
    });
  const estado = url.searchParams.get('state') || '';
  const codigo = url.searchParams.get('code') || '';
  // Registro solo en servidor para diagnosticar el callback sin
  // exponer code, tokens ni secreto (2026-12-26: Google aceptaba y
  // la app volvía con «No se pudo conectar» sin motivo en logs).
  const registrar = (etiqueta, detalle = '') =>
    console.error(`[google-health callback] ${etiqueta}${detalle ? `: ${detalle}` : ''}`);
  if (!estado) { registrar('sin-estado'); return volver(RETORNO_DEFECTO, 'error'); }
  // Consumir el estado: se borra al leerlo, valga o no (un solo uso).
  let fila = null;
  try {
    const filas = await bd(cfg,
      `google_health_estados_oauth?estado_hash=eq.${await sha256Hex(estado)}&select=*`,
      {}, fetchFn);
    fila = Array.isArray(filas) && filas.length ? filas[0] : null;
    if (fila) {
      await bd(cfg,
        `google_health_estados_oauth?estado_hash=eq.${fila.estado_hash}`,
        { metodo: 'DELETE' }, fetchFn);
    }
  } catch (e) { registrar('estado-bd', e?.message || 'error'); }
  if (!fila || Date.parse(fila.caduca_en) < Date.now()) {
    registrar(fila ? 'estado-caducado' : 'estado-no-encontrado');
    return volver(retornoValido(fila?.retorno), 'error');
  }
  const retorno = retornoValido(fila.retorno);
  // Sin hash de vinculación (estado creado antes de esta versión) no
  // se activa nada: hay que volver a conectar con la app actualizada.
  if (!fila.vinculacion_hash) { registrar('sin-vinculacion'); return volver(retorno, 'error'); }
  const errorGoogle = url.searchParams.get('error');
  if (!codigo || errorGoogle) {
    registrar('google-error', errorGoogle || 'sin-codigo');
    return volver(retorno, 'cancelado');
  }
  let verificador;
  try { verificador = await descifrar(cfg, fila.verificador_cifrado); }
  catch (e) { registrar('verificador-descifrado', e?.name || 'error'); return volver(retorno, 'error'); }
  const intercambio = await tokenGoogle(cfg, {
    code: codigo,
    redirect_uri: uriRedireccion(cfg),
    grant_type: 'authorization_code',
    code_verifier: verificador,
  }, fetchFn);
  const refresh = intercambio.datos?.refresh_token;
  if (!intercambio.ok) {
    registrar('token-http',
      `${intercambio.estado} ${intercambio.datos?.error || ''} ${intercambio.datos?.error_description || ''}`.trim());
    return volver(retorno, 'error');
  }
  if (!refresh) {
    registrar('token-sin-refresh',
      `claves: ${Object.keys(intercambio.datos || {}).join(',') || 'ninguna'}`);
    return volver(retorno, 'error');
  }
  // Pendiente, no activa: la conexión solo se activa cuando la app
  // confirma autenticada como la misma cuenta (accionConfirmar).
  const confirmacion = aleatorio(32);
  try {
    await bd(cfg, 'google_health_vinculaciones_pendientes?on_conflict=usuario_id', {
      metodo: 'POST',
      prefer: 'resolution=merge-duplicates',
      cuerpo: {
        usuario_id: fila.usuario_id,
        refresh_token_cifrado: await cifrar(cfg, refresh),
        permisos: String(intercambio.datos.scope || ''),
        vinculacion_hash: fila.vinculacion_hash,
        confirmacion_hash: await sha256Hex(confirmacion),
        caduca_en: new Date(Date.now() + 10 * 60000).toISOString(),
        creado_en: new Date().toISOString(),
      },
    }, fetchFn);
  } catch (e) { registrar('guardar-pendiente', e?.message || 'error'); return volver(retorno, 'error'); }
  return new Response(null, {
    status: 302,
    headers: {
      Location: `${retorno}?google-health=confirmar&gh-confirmacion=${encodeURIComponent(confirmacion)}#ajustes/conexiones`,
    },
  });
}

async function accionConfirmar(cfg, usuario, cuerpo, fetchFn) {
  const vinculacion = String(cuerpo.vinculacion || '');
  const confirmacion = String(cuerpo.confirmacion || '');
  if (vinculacion.length < 20 || vinculacion.length > 200
    || confirmacion.length < 20 || confirmacion.length > 200) {
    return json({ error: 'La confirmación de Google Health no es válida. Vuelve a conectar.' }, 400);
  }
  // La RPC comprueba en una sola operación atómica: misma cuenta
  // (usuario autenticado), hashes de vinculación y confirmación y
  // caducidad de 10 minutos; consume la pendiente y activa la
  // conexión. En la base de datos solo se comparan hashes.
  const ok = await bd(cfg, 'rpc/confirmar_google_health', {
    metodo: 'POST',
    cuerpo: {
      p_usuario: usuario.id,
      p_vinculacion_hash: await sha256Hex(vinculacion),
      p_confirmacion_hash: await sha256Hex(confirmacion),
    },
  }, fetchFn);
  if (ok !== true) {
    return json({
      error: 'No se ha podido confirmar la conexión de Google Health: puede haber caducado (10 minutos) o haberse empezado en otro navegador. Vuelve a conectar desde esta app.',
      codigo: 'confirmar',
    }, 409);
  }
  return json({ ok: true, conectado: true });
}

async function accionSincronizar(cfg, usuario, cuerpo, fetchFn) {
  const conexion = await leerConexion(cfg, usuario.id, fetchFn);
  if (!conexion) return json({ error: 'Google Health no está conectado.' }, 409);
  const desde = String(cuerpo.desde || '');
  const hasta = String(cuerpo.hasta || '');
  if (!esFecha(desde) || !esFecha(hasta) || desde >= hasta || diasEntre(desde, hasta) > 31) {
    return json({ error: 'Elige un periodo válido de hasta 31 días.' }, 400);
  }
  let refresh;
  try { refresh = await descifrar(cfg, conexion.refresh_token_cifrado); }
  catch {
    return json({
      error: 'La conexión guardada ya no se puede usar. Vuelve a conectar Google Health.',
      codigo: 'reconectar',
    }, 401);
  }
  const renovado = await tokenGoogle(cfg, {
    refresh_token: refresh,
    grant_type: 'refresh_token',
  }, fetchFn);
  if (!renovado.ok || !renovado.datos?.access_token) {
    const caducada = renovado.datos?.error === 'invalid_grant';
    await bd(cfg,
      `google_health_conexiones?usuario_id=eq.${encodeURIComponent(usuario.id)}`,
      {
        metodo: 'PATCH',
        cuerpo: {
          estado: caducada ? 'caducada' : conexion.estado,
          ultimo_error: caducada
            ? 'Google ha caducado el acceso (en modo prueba dura 7 días).'
            : 'Google no ha renovado el acceso.',
          actualizado_en: new Date().toISOString(),
        },
      }, fetchFn).catch(() => null);
    return json({
      error: caducada
        ? 'El acceso a Google Health ha caducado. Vuelve a conectarlo: en modo prueba de Google dura 7 días.'
        : 'Google no ha renovado el acceso. Inténtalo de nuevo en un rato.',
      codigo: caducada ? 'reconectar' : 'google',
    }, caducada ? 401 : 502);
  }
  const token = renovado.datos.access_token;
  // Si Google rota el refresh token, se guarda el nuevo cifrado.
  if (renovado.datos.refresh_token && renovado.datos.refresh_token !== refresh) {
    await bd(cfg,
      `google_health_conexiones?usuario_id=eq.${encodeURIComponent(usuario.id)}`,
      {
        metodo: 'PATCH',
        cuerpo: {
          refresh_token_cifrado: await cifrar(cfg, renovado.datos.refresh_token),
          actualizado_en: new Date().toISOString(),
        },
      }, fetchFn).catch(() => null);
  }

  const actividad = new Map();
  const medidas = new Map();
  const avisos = [];
  const dia = fecha => {
    if (!actividad.has(fecha)) actividad.set(fecha, { fecha });
    return actividad.get(fecha);
  };
  const medida = fecha => {
    if (!medidas.has(fecha)) medidas.set(fecha, { fecha });
    return medidas.get(fecha);
  };
  // Cada tipo por separado: si falta un permiso, el resto sigue y se
  // avisa con honestidad en vez de inventar ceros.
  const intentar = async (nombre, trabajo) => {
    try { await trabajo(); }
    catch (e) {
      avisos.push(e?.estado === 403
        ? `Sin permiso para leer ${nombre} en Google Health.`
        : `No se pudo leer ${nombre} de Google Health.`);
    }
  };

  await intentar('los pasos', async () => {
    for (const p of await resumenDiario(token, 'steps', desde, hasta, 90, fetchFn)) {
      const fecha = fechaCivil(p.civilStartTime);
      const v = entero(p.steps?.countSum);
      if (fecha && v != null) dia(fecha).pasos = v;
    }
  });
  await intentar('la distancia', async () => {
    for (const p of await resumenDiario(token, 'distance', desde, hasta, 90, fetchFn)) {
      const fecha = fechaCivil(p.civilStartTime);
      const mm = Number(p.distance?.millimetersSum);
      if (fecha && Number.isFinite(mm)) dia(fecha).distancia = Math.round(mm / 10000) / 100;
    }
  });
  await intentar('las calorías', async () => {
    for (const p of await resumenDiario(token, 'total-calories', desde, hasta, 14, fetchFn)) {
      const fecha = fechaCivil(p.civilStartTime);
      const v = entero(p.totalCalories?.kcalSum);
      if (fecha && v != null) dia(fecha).calorias = v;
    }
  });
  await intentar('los minutos activos', async () => {
    for (const p of await resumenDiario(token, 'active-minutes', desde, hasta, 14, fetchFn)) {
      const fecha = fechaCivil(p.civilStartTime);
      const niveles = p.activeMinutes?.activeMinutesRollupByActivityLevel;
      if (!fecha || !Array.isArray(niveles)) continue;
      // Minutos activos = moderados + intensos (la actividad ligera no
      // cuenta, como define Google los minutos activos).
      let total = 0, hay = false;
      for (const n of niveles) {
        if (n.activityLevel !== 'MODERATE' && n.activityLevel !== 'VIGOROUS') continue;
        const v = entero(n.activeMinutesSum);
        if (v != null) { total += v; hay = true; }
      }
      if (hay) dia(fecha).minutos = total;
    }
  });
  await intentar('el peso', async () => {
    const filtro = `weight.sample_time.civil_time >= "${desde}" AND weight.sample_time.civil_time < "${hasta}"`;
    // La lista viene de más reciente a más antiguo: la primera de cada
    // día es la última pesada de ese día.
    for (const p of await listar(token, 'weight', filtro, 1000, fetchFn)) {
      const fecha = fechaCivil(p.weight?.sampleTime?.civilTime);
      const gramos = Number(p.weight?.weightGrams);
      if (fecha && Number.isFinite(gramos) && medida(fecha).peso == null) {
        medida(fecha).peso = Math.round(gramos / 10) / 100;
      }
    }
  });
  await intentar('la grasa corporal', async () => {
    const filtro = `body_fat.sample_time.civil_time >= "${desde}" AND body_fat.sample_time.civil_time < "${hasta}"`;
    for (const p of await listar(token, 'body-fat', filtro, 1000, fetchFn)) {
      const fecha = fechaCivil(p.bodyFat?.sampleTime?.civilTime);
      const v = Number(p.bodyFat?.percentage);
      if (fecha && Number.isFinite(v) && medida(fecha).grasa == null) {
        medida(fecha).grasa = Math.round(v * 10) / 10;
      }
    }
  });
  await intentar('el sueño', async () => {
    const filtro = `sleep.interval.civil_end_time >= "${desde}" AND sleep.interval.civil_end_time < "${hasta}"`;
    const porDia = new Map();
    for (const p of await listar(token, 'sleep', filtro, 25, fetchFn)) {
      const s = p.sleep;
      const fecha = fechaCivil(s?.interval?.civilEndTime);
      const minutos = entero(s?.summary?.minutesAsleep);
      if (!fecha || minutos == null || s?.metadata?.nap) continue;
      const actual = porDia.get(fecha);
      // La sesión principal manda; si no hay marca, la más larga.
      if (!actual || (s.metadata?.mainSleep && !actual.principal)
        || (!actual.principal && minutos > actual.minutos)) {
        porDia.set(fecha, { minutos, principal: Boolean(s.metadata?.mainSleep) });
      }
    }
    for (const [fecha, v] of porDia) dia(fecha).suenoMin = v.minutos;
  });
  await intentar('la frecuencia cardíaca en reposo', async () => {
    const filtro = `daily_resting_heart_rate.date >= "${desde}" AND daily_resting_heart_rate.date < "${hasta}"`;
    for (const p of await listar(token, 'daily-resting-heart-rate', filtro, 1000, fetchFn)) {
      const fecha = fechaCivil({ date: p.dailyRestingHeartRate?.date });
      const v = entero(p.dailyRestingHeartRate?.beatsPerMinute);
      if (fecha && v != null) dia(fecha).fcReposo = v;
    }
  });

  const ahora = new Date().toISOString();
  await bd(cfg,
    `google_health_conexiones?usuario_id=eq.${encodeURIComponent(usuario.id)}`,
    {
      metodo: 'PATCH',
      cuerpo: {
        estado: 'conectada',
        ultima_sincronizacion: ahora,
        ultimo_error: avisos.length ? avisos.join(' ') : null,
        actualizado_en: ahora,
      },
    }, fetchFn).catch(() => null);

  const ordena = mapa => [...mapa.values()].sort((a, b) => a.fecha.localeCompare(b.fecha));
  return json({
    ok: true,
    desde,
    hasta,
    actividad: ordena(actividad),
    medidas: ordena(medidas),
    avisos,
    ultimaSincronizacion: ahora,
  });
}

async function accionDesconectar(cfg, usuario, fetchFn) {
  await bd(cfg,
    `google_health_vinculaciones_pendientes?usuario_id=eq.${encodeURIComponent(usuario.id)}`,
    { metodo: 'DELETE' }, fetchFn).catch(() => null);
  const conexion = await leerConexion(cfg, usuario.id, fetchFn);
  let aviso = '';
  if (conexion) {
    try {
      const refresh = await descifrar(cfg, conexion.refresh_token_cifrado);
      const res = await fetchFn(URL_REVOCAR, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ token: refresh }).toString(),
      });
      if (!res.ok) aviso = 'Google no confirmó la revocación; la conexión se ha borrado de DanTal igualmente.';
    } catch {
      aviso = 'No se pudo avisar a Google; la conexión se ha borrado de DanTal igualmente.';
    }
    await bd(cfg,
      `google_health_conexiones?usuario_id=eq.${encodeURIComponent(usuario.id)}`,
      { metodo: 'DELETE' }, fetchFn);
  }
  return json({ ok: true, aviso });
}

// --------------------------- Entrada ---------------------------

export async function manejar(req, fetchFn = fetch) {
  const cfg = config();
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (!cfg.supabaseUrl || !cfg.serviceKey || !cfg.clienteId || !cfg.clienteSecreto) {
    return json({ error: 'La conexión con Google Health no está configurada en el servidor.' }, 503);
  }
  const url = new URL(req.url);
  if (req.method === 'GET' && url.pathname.endsWith('/callback')) {
    return callback(cfg, url, fetchFn);
  }
  if (req.method !== 'POST') return json({ error: 'Método no permitido.' }, 405);
  const usuario = await usuarioDeLaPeticion(cfg, req, fetchFn);
  if (!usuario) return json({ error: 'Inicia sesión para usar Google Health.' }, 401);
  const cuerpo = await req.json().catch(() => ({}));
  const accion = String(cuerpo.accion || '');
  try {
    switch (cuerpo.accion) {
      case 'estado': {
        const c = await leerConexion(cfg, usuario.id, fetchFn);
        return json({
          ok: true,
          conectado: Boolean(c),
          estado: c?.estado || '',
          conectadoEn: c?.conectado_en || '',
          ultimaSincronizacion: c?.ultima_sincronizacion || '',
          ultimoError: c?.ultimo_error || '',
        });
      }
      case 'conectar': return await accionConectar(cfg, usuario, cuerpo, fetchFn);
      case 'confirmar': return await accionConfirmar(cfg, usuario, cuerpo, fetchFn);
      case 'sincronizar': return await accionSincronizar(cfg, usuario, cuerpo, fetchFn);
      case 'desconectar': return await accionDesconectar(cfg, usuario, fetchFn);
      default: return json({ error: 'Acción no reconocida.' }, 400);
    }
  } catch (e) {
    // Solo servidor: acción y error, sin tokens ni cuerpo de la
    // petición. Al cliente, el aviso genérico de siempre.
    console.error('google-health', accion || '(sin acción)',
      e instanceof Error ? e.message : String(e));
    return json({ error: 'Algo ha fallado en el servidor. Inténtalo de nuevo en un rato.' }, 500);
  }
}

if (globalThis.Deno?.serve) {
  Deno.serve(async (req) => conCors(req, await manejar(req)));
}
