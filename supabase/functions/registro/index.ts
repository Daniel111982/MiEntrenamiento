// Edge Function de registro controlado para DanTal (FASE 1B/1D).
// ---------------------------------------------------------------------
// - Registro normal solo si registro_normal_abierto=true en app_config.
// - Registro beta solo con código aleatorio de un solo uso, validado en
//   servidor mediante pepper privado (BETA_CODIGO_PEPPER). Sin secreto legacy.
// - Si falta el pepper, el registro beta se rechaza de forma segura.
// - No confía en metadatos/permisos enviados por el cliente.
// - No expone SUPABASE_SERVICE_ROLE_KEY ni BETA_CODIGO_PEPPER.
// - Exige la aceptación de la política de privacidad vigente y la guarda
//   junto a la cuenta (perfiles.politica_version / politica_aceptada_en,
//   vía RPC server-only guardar_aceptacion_politica). Sin aceptación
//   vigente no se crea la cuenta. Requiere haber ejecutado antes
//   supabase/esquema-politica-registro.sql en el proyecto.
//
// NOTA: desplegada en Supabase el 2026-12-26 (SQL primero, función
// después) y respondiendo bien. La alineación de claves/CORS de
// 2026-12-28 está preparada en local, pendiente de redesplegar.
// =====================================================================

// Versión vigente de la política de privacidad. Debe coincidir con
// POLITICA.version de js/rgpd.js: al publicar una política nueva hay que
// actualizar ambas y redesplegar esta función, o el registro rechazará
// la aceptación de la versión nueva.
const POLITICA_VERSION_VIGENTE = '1.5';

const CORS = {
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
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
function conCors(req: Request, res: Response): Response {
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


const json = (datos: unknown, estado = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', ...extra },
  });

// OJO AL DESPLEGAR: pegar este archivo entero tal cual en Supabase.
// El 2026-12-28 los registros confirmaron que beta-canjear y
// beta-codigos desplegadas caían con «CORS is not defined» en json()
// (igual que coach-ia el 2026-12-26); registro respondía bien. Esta
// corrección lo alinea con el mismo patrón sin cambiar su lógica ni
// POLITICA_VERSION_VIGENTE: CORS y json arriba y completos, sin BOM
// ni sangría base, y la herramienta caza la clase en las 5 funciones.
//
// Claves nuevas de Supabase: SUPABASE_SECRET_KEYS llega como JSON
// con la clave en `default` (patrón probado en google-health). Si no
// está, se cae a la variable en singular de siempre.
function clavePorDefecto(nombre: string): string {
  try {
    const datos = JSON.parse(Deno.env.get(nombre) || '{}');
    return typeof datos?.default === 'string' ? datos.default : '';
  } catch { return ''; }
}
function claveServicio(): string {
  return clavePorDefecto('SUPABASE_SECRET_KEYS')
    || String(Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
}
// Cabeceras de servicio en un único sitio: las claves nuevas sb_*
// solo valen como apikey; como Bearer PostgREST/Auth las rechaza
// (401 Invalid JWT). La clave legacy de servicio sí es un JWT y va
// en ambas cabeceras, como siempre.
function cabecerasServicio(serviceKey: string, extra: Record<string, string> = {}): Record<string, string> {
  const esClaveNueva = serviceKey.startsWith('sb_');
  return {
    apikey: serviceKey,
    ...(esClaveNueva ? {} : { Authorization: `Bearer ${serviceKey}` }),
    ...extra,
  };
}
type ConfigRegistro = { registro_normal_abierto: boolean };

type BetaValidacion =
  | { ok: true; dias: number; etiqueta: string; expira: string | null; codigoHash: string }
  | { ok: false; reason: 'missing_pepper' | 'invalid' | 'expired' | 'used' | 'revoked' };

function normalizarEmail(valor: unknown): string {
  return String(valor ?? '').trim().toLowerCase();
}

function emailValido(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

function normalizarNombre(valor: unknown): string {
  return String(valor ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24);
}

function normalizarPassword(valor: unknown): string {
  return String(valor ?? '');
}

function normalizarCodigo(valor: unknown): string {
  return String(valor ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '')
    .trim();
}

type PoliticaValidacion =
  | { ok: true; version: string }
  | { ok: false; error: string };

// La aceptación debe venir explícita y ser de la versión vigente.
// La fecha que manda el cliente no se persiste: se guarda la hora del
// servidor al crear la cuenta, que es la que acredita el registro.
function validarPolitica(valor: unknown): PoliticaValidacion {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) {
    return {
      ok: false,
      error: 'Para crear la cuenta tienes que aceptar la política de privacidad vigente. Actualiza la app e inténtalo de nuevo.',
    };
  }
  const politica = valor as Record<string, unknown>;
  if (politica.aceptada !== true) {
    return {
      ok: false,
      error: 'Para crear la cuenta tienes que aceptar la política de privacidad.',
    };
  }
  const version = String(politica.version ?? '').trim();
  if (version !== POLITICA_VERSION_VIGENTE) {
    return {
      ok: false,
      error: `La política aceptada no es la vigente (v${POLITICA_VERSION_VIGENTE}). Actualiza la app, lee la política actual y acéptala para crear la cuenta.`,
    };
  }
  return { ok: true, version };
}

function etiquetaDuracion(dias: number): string {
  const d = Math.max(0, Math.min(3650, Math.floor(Number(dias) || 0)));
  if (!d) return 'Sin límite';
  if (d === 1) return '1 día';
  if (d === 7) return '1 semana';
  if (d === 14) return '2 semanas';
  if (d === 30) return '1 mes';
  if (d === 90) return '3 meses';
  if (d === 180) return '6 meses';
  if (d === 365) return '1 año';
  return `${d} días`;
}

function sumarDiasIso(fechaIso: string, dias: number): string {
  const [a, m, d] = fechaIso.split('-').map(Number);
  const ms = Date.UTC(a, m - 1, d) + Math.max(0, Math.floor(dias)) * 86400000;
  const dt = new Date(ms);
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`;
}

function hoyIsoUtc(): string {
  return new Date().toISOString().slice(0, 10);
}

async function hmacSha256Hex(secreto: string, mensaje: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secreto),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(mensaje));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function getPepper(): string {
  return String(Deno.env.get('BETA_CODIGO_PEPPER') ?? '').trim();
}

async function hashCodigoBeta(codigoNormalizado: string): Promise<string | null> {
  const pepper = getPepper();
  if (!pepper) return null;
  return await hmacSha256Hex(pepper, `dantal.beta.v1|${codigoNormalizado}`);
}

function ipCliente(req: Request): string {
  const reenviada = String(req.headers.get('x-forwarded-for') ?? '');
  const primera = reenviada.split(',').map((parte) => parte.trim()).filter(Boolean)[0];
  return (req.headers.get('cf-connecting-ip') || primera || req.headers.get('x-real-ip') || 'desconocida').slice(0, 80);
}

async function sha256Hex(texto: string): Promise<string> {
  const firma = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(firma)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

type Limite = { permitido: boolean; contador: number } | null;

async function consumirLimite(
  supabaseUrl: string,
  serviceKey: string,
  clave: string,
  maximo: number,
  ventanaSegundos: number,
): Promise<Limite> {
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/rpc/consumir_limite`, {
      method: 'POST',
      headers: cabecerasServicio(serviceKey, { 'Content-Type': 'application/json', Accept: 'application/json', }),
      body: JSON.stringify({
        p_clave: clave,
        p_maximo: maximo,
        p_ventana_segundos: ventanaSegundos,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    if (!data || typeof data.permitido !== 'boolean') return null;
    return { permitido: data.permitido === true, contador: Number(data.contador) || 0 };
  } catch {
    // Fallo del limitador: se trata como no disponible (fallo cerrado).
    return null;
  }
}

function respuestaLimite(): Response {
  return json(
    { ok: false, error: 'Demasiados intentos. Espera unos minutos y vuelve a intentarlo.' },
    429,
    { 'Retry-After': '600' },
  );
}

function respuestaProteccionNoDisponible(): Response {
  return json(
    { ok: false, error: 'Protección temporalmente no disponible. Inténtalo de nuevo más tarde.' },
    503,
    { 'Retry-After': '60' },
  );
}

async function comprobarLimitesRegistro(
  req: Request,
  email: string,
  supabaseUrl: string,
  serviceKey: string,
): Promise<Response | null> {
  const ip = await sha256Hex(ipCliente(req));
  const porIp = await consumirLimite(supabaseUrl, serviceKey, `registro:ip:${ip}`, 15, 600);
  if (!porIp) return respuestaProteccionNoDisponible();
  if (!porIp.permitido) return respuestaLimite();

  const correo = await sha256Hex(email);
  const porCorreo = await consumirLimite(supabaseUrl, serviceKey, `registro:email:${correo}`, 5, 3600);
  if (!porCorreo) return respuestaProteccionNoDisponible();
  if (!porCorreo.permitido) return respuestaLimite();

  return null;
}

type AuthSettings = { mailerAutoconfirm: boolean };

async function leerAuthSettings(supabaseUrl: string, serviceKey: string): Promise<AuthSettings | null> {
  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: cabecerasServicio(serviceKey, { Accept: 'application/json' }),
    });
    if (!res.ok) return null;
    const datos = await res.json().catch(() => null);
    if (!datos || typeof datos !== 'object') return null;
    return { mailerAutoconfirm: datos.mailer_autoconfirm === true };
  } catch {
    return null;
  }
}

async function enviarConfirmacion(supabaseUrl: string, serviceKey: string, email: string): Promise<boolean> {
  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/resend`, {
      method: 'POST',
      headers: cabecerasServicio(serviceKey, { 'Content-Type': 'application/json', Accept: 'application/json', }),
      body: JSON.stringify({ type: 'signup', email }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function leerConfigRegistro(supabaseUrl: string, serviceKey: string): Promise<ConfigRegistro> {
  const res = await fetch(`${supabaseUrl}/rest/v1/app_config?select=valor&clave=eq.registro&limit=1`, {
    headers: cabecerasServicio(serviceKey, { Accept: 'application/json' }),
  });
  if (!res.ok) return { registro_normal_abierto: false };
  const filas = await res.json().catch(() => []);
  const valor = Array.isArray(filas) ? filas[0]?.valor : null;
  return { registro_normal_abierto: valor?.registro_normal_abierto === true };
}

async function validarCodigoBetaServidor(params: {
  supabaseUrl: string;
  serviceKey: string;
  codigo: unknown;
}): Promise<BetaValidacion> {
  const codigo = normalizarCodigo(params.codigo);
  if (!codigo || codigo.length < 8 || codigo.length > 64) return { ok: false, reason: 'invalid' };

  const codigoHash = await hashCodigoBeta(codigo);
  if (!codigoHash) return { ok: false, reason: 'missing_pepper' };

  const url = `${params.supabaseUrl}/rest/v1/codigos_beta?select=id,dias,etiqueta,caduca_en,usado_en,revocado_en&codigo_hash=eq.${encodeURIComponent(codigoHash)}&limit=1`;
  const res = await fetch(url, {
    headers: cabecerasServicio(params.serviceKey, { Accept: 'application/json' }),
  });
  if (!res.ok) return { ok: false, reason: 'invalid' };
  const filas = await res.json().catch(() => []);
  const row = Array.isArray(filas) ? filas[0] : null;
  if (!row) return { ok: false, reason: 'invalid' };
  if (row.revocado_en) return { ok: false, reason: 'revoked' };
  if (row.usado_en) return { ok: false, reason: 'used' };

  const ahora = Date.now();
  const caduca = Date.parse(String(row.caduca_en || ''));
  if (!Number.isFinite(caduca) || caduca <= ahora) return { ok: false, reason: 'expired' };

  const dias = Math.max(0, Math.min(3650, Math.floor(Number(row.dias) || 0)));
  const inicio = hoyIsoUtc();
  const expira = dias > 0 ? sumarDiasIso(inicio, dias) : null;
  const etiqueta = String(row.etiqueta || '').trim() || etiquetaDuracion(dias);
  return { ok: true, dias, etiqueta, expira, codigoHash };
}

async function crearUsuarioAuth(params: {
  supabaseUrl: string;
  serviceKey: string;
  email: string;
  password: string;
  nombre: string;
  emailConfirm: boolean;
}): Promise<{ ok: true; userId: string; emailConfirmado: boolean } | { ok: false; duplicate: boolean }> {
  const res = await fetch(`${params.supabaseUrl}/auth/v1/admin/users`, {
    method: 'POST',
    headers: cabecerasServicio(params.serviceKey, { 'Content-Type': 'application/json', Accept: 'application/json', }),
    body: JSON.stringify({
      email: params.email,
      password: params.password,
      email_confirm: params.emailConfirm,
      user_metadata: { nombre: params.nombre },
    }),
  });

  const texto = await res.text();
  let data: any = null;
  try { data = texto ? JSON.parse(texto) : null; } catch { data = null; }
  if (!res.ok) {
    const msg = String(data?.msg || data?.error_description || data?.message || data?.error || '').toLowerCase();
    const duplicate = res.status === 422 || msg.includes('already') || msg.includes('registered') || msg.includes('exists') || msg.includes('existe');
    return { ok: false, duplicate };
  }
  const userId = String(data?.id || data?.user?.id || '');
  if (!userId) return { ok: false, duplicate: false };
  return { ok: true, userId, emailConfirmado: params.emailConfirm };
}

async function activarBetaRegistro(params: {
  supabaseUrl: string;
  serviceKey: string;
  userId: string;
  codigoHash: string;
}): Promise<{ ok: true } | { ok: false; reason: string }> {
  for (let intento = 0; intento < 5; intento++) {
    const res = await fetch(`${params.supabaseUrl}/rest/v1/rpc/activar_beta_registro`, {
      method: 'POST',
      headers: cabecerasServicio(params.serviceKey, { 'Content-Type': 'application/json', Accept: 'application/json', }),
      body: JSON.stringify({ p_usuario: params.userId, p_codigo_hash: params.codigoHash }),
    });
    if (res.ok) return { ok: true };
    const texto = await res.text().catch(() => '');
    const msg = texto.toLowerCase();
    if (msg.includes('no existe el perfil') && intento < 4) {
      await new Promise((r) => setTimeout(r, 250 * (intento + 1)));
      continue;
    }
    if (msg.includes('utilizado')) return { ok: false, reason: 'used' };
    if (msg.includes('caducado')) return { ok: false, reason: 'expired' };
    return { ok: false, reason: 'invalid' };
  }
  return { ok: false, reason: 'invalid' };
}

// Guarda la aceptación junto a la cuenta (perfiles) mediante la RPC
// server-only de esquema-politica-registro.sql. El perfil lo crea un
// trigger al insertar en auth.users y puede tardar un instante: se
// reintenta igual que la activación beta.
async function guardarAceptacionPolitica(params: {
  supabaseUrl: string;
  serviceKey: string;
  userId: string;
  version: string;
}): Promise<{ ok: true; fecha: string } | { ok: false }> {
  for (let intento = 0; intento < 5; intento++) {
    try {
      const res = await fetch(`${params.supabaseUrl}/rest/v1/rpc/guardar_aceptacion_politica`, {
        method: 'POST',
        headers: cabecerasServicio(params.serviceKey, { 'Content-Type': 'application/json', Accept: 'application/json', }),
        body: JSON.stringify({ p_usuario: params.userId, p_version: params.version }),
      });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        return { ok: true, fecha: String(data?.politica_aceptada_en || new Date().toISOString()) };
      }
      const texto = await res.text().catch(() => '');
      if (texto.toLowerCase().includes('no existe el perfil') && intento < 4) {
        await new Promise((r) => setTimeout(r, 250 * (intento + 1)));
        continue;
      }
      return { ok: false };
    } catch {
      return { ok: false };
    }
  }
  return { ok: false };
}

async function borrarUsuarioAuth(supabaseUrl: string, serviceKey: string, userId: string): Promise<void> {
  try {
    await fetch(`${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`, {
      method: 'DELETE',
      headers: cabecerasServicio(serviceKey),
    });
  } catch { /* mejor esfuerzo */ }
}

async function manejar(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método no permitido.' }, 405);

  const supabaseUrl = String(Deno.env.get('SUPABASE_URL') ?? '').replace(/\/$/, '');
  const serviceKey = claveServicio();
  if (!supabaseUrl || !serviceKey) return json({ ok: false, error: 'Servicio no disponible.' }, 503);

  let body: any;
  try { body = await req.json(); } catch { return json({ ok: false, error: 'Solicitud inválida.' }, 400); }

  // Solo campos esperados; ignorar roles/admin/beta/plan enviados por cliente.
  const email = normalizarEmail(body?.email ?? body?.correo);
  const password = normalizarPassword(body?.password ?? body?.clave);
  const nombre = normalizarNombre(body?.nombre);
  const codigo = normalizarCodigo(body?.codigoBeta ?? body?.codigo ?? body?.betaCodigo ?? '');
  const quiereBeta = Boolean(codigo);

  if (!nombre || nombre.length < 2) return json({ ok: false, error: 'Indica un nombre válido.' }, 400);
  if (!emailValido(email)) return json({ ok: false, error: 'Indica un correo válido.' }, 400);
  if (password.length < 8 || password.length > 72) return json({ ok: false, error: 'La contraseña debe tener al menos 8 caracteres.' }, 400);

  // Sin aceptación de la política vigente no hay cuenta (también en beta).
  const politica = validarPolitica(body?.politica);
  if (!politica.ok) return json({ ok: false, error: politica.error }, 400);

  // Comportamiento real de Auth: si el proyecto confirma automáticamente los
  // correos, la cuenta se crea ya confirmada y no se promete ningún envío.
  const auth = await leerAuthSettings(supabaseUrl, serviceKey);
  if (!auth) return json({ ok: false, error: 'Servicio no disponible.' }, 503);

  const limite = await comprobarLimitesRegistro(req, email, supabaseUrl, serviceKey);
  if (limite) return limite;

  const config = await leerConfigRegistro(supabaseUrl, serviceKey);

  let beta: BetaValidacion | null = null;
  if (quiereBeta) {
    beta = await validarCodigoBetaServidor({ supabaseUrl, serviceKey, codigo });
    if (!beta.ok) {
      if (beta.reason === 'missing_pepper') {
        return json({ ok: false, error: 'El registro beta no está disponible temporalmente.' }, 503);
      }
      if (beta.reason === 'expired') return json({ ok: false, error: 'El código beta ha caducado.' }, 400);
      if (beta.reason === 'used') return json({ ok: false, error: 'El código beta ya ha sido utilizado.' }, 400);
      return json({ ok: false, error: 'El código beta no es válido.' }, 400);
    }
  }

  if (!config.registro_normal_abierto && !quiereBeta) {
    return json({ ok: false, error: 'El registro normal no está disponible actualmente.' }, 403);
  }

  const creado = await crearUsuarioAuth({
    supabaseUrl, serviceKey, email, password, nombre,
    emailConfirm: auth.mailerAutoconfirm,
  });
  if (!creado.ok) {
    if (creado.duplicate) return json({ ok: false, error: 'No se ha podido completar el registro con esos datos.' }, 409);
    return json({ ok: false, error: 'No se ha podido completar el registro.' }, 400);
  }

  // La aceptación queda guardada junto a la cuenta antes de seguir; si no
  // se puede guardar, no queda cuenta creada sin su registro.
  const aceptacion = await guardarAceptacionPolitica({
    supabaseUrl, serviceKey, userId: creado.userId, version: politica.version,
  });
  if (!aceptacion.ok) {
    await borrarUsuarioAuth(supabaseUrl, serviceKey, creado.userId);
    return json({
      ok: false,
      error: 'No se ha podido guardar la aceptación de la política. Inténtalo de nuevo más tarde.',
    }, 503);
  }

  // Solo se informa de "revisa tu correo" después de que Auth acepte el envío.
  if (!auth.mailerAutoconfirm) {
    const enviado = await enviarConfirmacion(supabaseUrl, serviceKey, email);
    if (!enviado) {
      await borrarUsuarioAuth(supabaseUrl, serviceKey, creado.userId);
      return json({
        ok: false,
        error: 'No se ha podido enviar el correo de confirmación. Inténtalo de nuevo más tarde.',
      }, 503);
    }
  }

  if (beta && beta.ok) {
    const activada = await activarBetaRegistro({ supabaseUrl, serviceKey, userId: creado.userId, codigoHash: beta.codigoHash });
    if (!activada.ok) {
      await borrarUsuarioAuth(supabaseUrl, serviceKey, creado.userId);
      if (activada.reason === 'used') return json({ ok: false, error: 'El código beta ya ha sido utilizado.' }, 409);
      if (activada.reason === 'expired') return json({ ok: false, error: 'El código beta ha caducado.' }, 400);
      return json({ ok: false, error: 'No se ha podido completar el registro beta.' }, 400);
    }
  }

  return json({
    ok: true,
    modo: beta && beta.ok ? 'beta' : 'normal',
    requiresEmailConfirmation: !auth.mailerAutoconfirm,
    beta: beta && beta.ok ? { dias: beta.dias, etiqueta: beta.etiqueta, expira: beta.expira } : null,
    politica: { version: politica.version, aceptada: true, fecha: aceptacion.fecha },
  }, 201);
}

// Red de seguridad: ningún fallo inesperado sale como 500 desnudo
// sin CORS (el móvil lo vería como fallo de red). Se registra el
// motivo en el servidor, sin secretos, y se responde legible.
Deno.serve(async (req) => {
  try {
    return conCors(req, await manejar(req));
  } catch (e) {
    console.error('[registro]', e instanceof Error ? e.message : 'error interno');
    return conCors(req, json({ ok: false, error: 'El registro ha fallado en el servidor. Inténtalo de nuevo.' }, 500));
  }
});
