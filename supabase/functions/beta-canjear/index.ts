// Edge Function: canje/activación beta para cuenta existente (FASE 1B).
// Reemplaza el canje legacy canjear_beta para el nuevo sistema de códigos
// aleatorios hash+pepper de un solo uso.
// - Requiere usuario autenticado.
// - Valida código en servidor con BETA_CODIGO_PEPPER.
// - Activa beta vía RPC service_role activar_beta_registro.
// No desplegada.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (datos: unknown, estado = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(datos), { status: estado, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', ...extra } });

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
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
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

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método no permitido.' }, 405);

  const supabaseUrl = String(Deno.env.get('SUPABASE_URL') ?? '').replace(/\/$/, '');
  const serviceKey = String(Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
  const anonKey = String(Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? '');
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
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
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
});