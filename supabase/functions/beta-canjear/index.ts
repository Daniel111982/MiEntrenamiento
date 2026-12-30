// Edge Function: canje/activación beta para cuenta existente (FASE 1B).
// Reemplaza el canje legacy canjear_beta para el nuevo sistema de códigos
// aleatorios hash+pepper de un solo uso.
// - Requiere usuario autenticado.
// - Valida código en servidor con BETA_CODIGO_PEPPER.
// - Activa beta vía RPC service_role activar_beta_registro.
// Desplegada, pero la copia en Supabase perdió el bloque CORS
// (confirmado en registros el 2026-12-28): esta corrección está
// preparada en local, pendiente de redesplegar tal cual.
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
  new Response(JSON.stringify(datos), { status: estado, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', ...extra } });

// OJO AL DESPLEGAR: pegar este archivo entero tal cual en Supabase.
// El 2026-12-28 los registros confirmaron que beta-canjear y
// beta-codigos desplegadas caían con «CORS is not defined» en json()
// (igual que coach-ia el 2026-12-26): el bloque CORS se perdió al
// editar en el panel. Por eso CORS y json van arriba y completos,
// sin BOM ni sangría base, y la herramienta de pruebas caza la clase
// en las 5 Edge Functions.
//
// Claves nuevas de Supabase: SUPABASE_SECRET_KEYS y
// SUPABASE_PUBLISHABLE_KEYS llegan como JSON con la clave en
// `default` (patrón probado en google-health/coach-ia). Si no están,
// se cae a las variables en singular de siempre.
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
function clavePublica(): string {
  return clavePorDefecto('SUPABASE_PUBLISHABLE_KEYS')
    || String(Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? '');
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

function normalizarCodigo(valor: unknown): string {
  return String(valor ?? '').toUpperCase().replace(/[^A-Z0-9]+/g, '').trim();
}
async function hmacSha256Hex(secreto: string, mensaje: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(mensaje));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function manejar(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método no permitido.' }, 405);

  const supabaseUrl = String(Deno.env.get('SUPABASE_URL') ?? '').replace(/\/$/, '');
  const serviceKey = claveServicio();
  const anonKey = clavePublica();
  const pepper = String(Deno.env.get('BETA_CODIGO_PEPPER') ?? '').trim();
  if (!supabaseUrl || !serviceKey || !anonKey) return json({ ok: false, error: 'Servicio no disponible.' }, 503);
  if (!pepper) return json({ ok: false, error: 'El canje beta no está disponible temporalmente.' }, 503);

  const ip = await sha256Hex(ipCliente(req));
  const limiteIp = await consumirLimite(supabaseUrl, serviceKey, `canje:ip:${ip}`, 40, 600);
  if (!limiteIp) return respuestaProteccionNoDisponible();
  if (!limiteIp.permitido) return respuestaLimite();

  const auth = req.headers.get('Authorization') ?? '';
  if (!auth.startsWith('Bearer ')) return json({ ok: false, error: 'No autorizado.' }, 401);
  const uRes = await fetch(`${supabaseUrl}/auth/v1/user`, { headers: { apikey: anonKey, Authorization: auth } });
  if (!uRes.ok) return json({ ok: false, error: 'No autorizado.' }, 401);
  const user = await uRes.json().catch(() => null);
  const userId = String(user?.id || '');
  if (!userId) return json({ ok: false, error: 'No autorizado.' }, 401);

  const limiteUsuario = await consumirLimite(supabaseUrl, serviceKey, `canje:usuario:${await sha256Hex(userId)}`, 10, 600);
  if (!limiteUsuario) return respuestaProteccionNoDisponible();
  if (!limiteUsuario.permitido) return respuestaLimite();

  let body: any;
  try { body = await req.json(); } catch { return json({ ok: false, error: 'Solicitud inválida.' }, 400); }
  const codigo = normalizarCodigo(body?.codigo ?? body?.p_codigo ?? body?.codigoBeta ?? '');
  if (codigo.length < 8) return json({ ok: false, error: 'El código beta no es válido.' }, 400);

  const codigoHash = await hmacSha256Hex(pepper, `dantal.beta.v1|${codigo}`);
  const res = await fetch(`${supabaseUrl}/rest/v1/rpc/activar_beta_registro`, {
    method: 'POST',
    headers: cabecerasServicio(serviceKey, { 'Content-Type': 'application/json', Accept: 'application/json', }),
    body: JSON.stringify({ p_usuario: userId, p_codigo_hash: codigoHash }),
  });

  const texto = await res.text().catch(() => '');
  let data: any = null;
  try { data = texto ? JSON.parse(texto) : null; } catch { data = null; }
  if (!res.ok) {
    const msg = String(texto || '').toLowerCase();
    if (msg.includes('utilizado')) return json({ ok: false, error: 'El código beta ya ha sido utilizado.' }, 400);
    if (msg.includes('caducado')) return json({ ok: false, error: 'El código beta ha caducado.' }, 400);
    return json({ ok: false, error: 'El código beta no es válido.' }, 400);
  }
  const respuesta = {
    ok: true,
    dias: Math.max(0, Math.floor(Number(data?.dias ?? 0) || 0)),
    etiqueta: typeof data?.etiqueta === 'string' ? data.etiqueta : '',
    expira: typeof data?.expira === 'string' ? data.expira : null,
  };
  return json(respuesta);
}

// Red de seguridad: ningún fallo inesperado sale como 500 desnudo
// sin CORS (el móvil lo vería como fallo de red). Se registra el
// motivo en el servidor, sin secretos, y se responde legible.
Deno.serve(async (req) => {
  try {
    return conCors(req, await manejar(req));
  } catch (e) {
    console.error('[beta-canjear]', e instanceof Error ? e.message : 'error interno');
    return conCors(req, json({ ok: false, error: 'El canje del código ha fallado en el servidor. Inténtalo de nuevo.' }, 500));
  }
});
