// Edge Function admin-only para generación de códigos beta (FASE 1D).
// ---------------------------------------------------------------------
// - Solo admin autenticado puede generar códigos.
// - Código aleatorio, único, con caducidad y un solo uso.
// - Se guarda solo hash HMAC-SHA256 con BETA_CODIGO_PEPPER (secreto servidor).
// - El código en claro se devuelve una sola vez en la respuesta; no se persiste.
// - No expone secretos al cliente.
//
// NOTA: No desplegada. Revisión local.
// =====================================================================

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (datos: unknown, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' },
  });

const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sin I,O,0,1

function normalizarDias(valor: unknown): number {
  const n = Math.floor(Number(valor));
  if (!Number.isFinite(n)) return 30;
  return Math.max(0, Math.min(3650, n));
}

function etiquetaDuracion(dias: number): string {
  if (dias === 0) return 'Sin límite';
  if (dias === 1) return '1 día';
  if (dias === 7) return '1 semana';
  if (dias === 14) return '2 semanas';
  if (dias === 30) return '1 mes';
  if (dias === 90) return '3 meses';
  if (dias === 180) return '6 meses';
  if (dias === 365) return '1 año';
  return `${dias} días`;
}

function randomCodigo(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  const chars = [...bytes].map((b) => ALFABETO[b % ALFABETO.length]).join('');
  // Formato legible, no DTB legacy.
  return `DNTB-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}

function normalizarCodigo(codigo: string): string {
  return codigo.toUpperCase().replace(/[^A-Z0-9]+/g, '');
}

async function hmacSha256Hex(secreto: string, mensaje: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(mensaje));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function obtenerUsuario(req: Request, supabaseUrl: string, anonKey: string) {
  const auth = req.headers.get('Authorization') ?? '';
  if (!auth.startsWith('Bearer ')) return null;
  const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { apikey: anonKey, Authorization: auth },
  });
  if (!res.ok) return null;
  const user = await res.json().catch(() => null);
  return user?.id ? { id: String(user.id), jwt: auth } : null;
}

async function esAdmin(supabaseUrl: string, serviceKey: string, userId: string): Promise<boolean> {
  const res = await fetch(`${supabaseUrl}/rest/v1/perfiles?select=admin&id=eq.${encodeURIComponent(userId)}&limit=1`, {
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, Accept: 'application/json' },
  });
  if (!res.ok) return false;
  const filas = await res.json().catch(() => []);
  return Array.isArray(filas) && filas[0]?.admin === true;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método no permitido.' }, 405);

  const supabaseUrl = String(Deno.env.get('SUPABASE_URL') ?? '').replace(/\/$/, '');
  const serviceKey = String(Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
  const anonKey = String(Deno.env.get('SUPABASE_ANON_KEY') ?? Deno.env.get('SUPABASE_PUBLISHABLE_KEY') ?? '');
  const pepper = String(Deno.env.get('BETA_CODIGO_PEPPER') ?? '').trim();
  if (!supabaseUrl || !serviceKey || !anonKey) return json({ ok: false, error: 'Servicio no disponible.' }, 503);
  if (!pepper) return json({ ok: false, error: 'Generación beta no disponible.' }, 503);

  const usuario = await obtenerUsuario(req, supabaseUrl, anonKey);
  if (!usuario) return json({ ok: false, error: 'No autorizado.' }, 401);
  if (!(await esAdmin(supabaseUrl, serviceKey, usuario.id))) {
    return json({ ok: false, error: 'No autorizado.' }, 403);
  }

  let body: any;
  try { body = await req.json(); } catch { return json({ ok: false, error: 'Solicitud inválida.' }, 400); }

  const dias = normalizarDias(body?.dias ?? 30);
  const etiqueta = String(body?.etiqueta ?? '').trim().slice(0, 40) || etiquetaDuracion(dias);
  const caducaDias = Math.max(1, Math.min(365, Math.floor(Number(body?.caducaDias ?? 30) || 30)));
  const caducaEn = new Date(Date.now() + caducaDias * 86400000).toISOString();
  const nota = String(body?.nota ?? '').trim().slice(0, 120) || null;

  // Generar código aleatorio único; guardar solo hash.
  for (let intento = 0; intento < 5; intento++) {
    const codigo = randomCodigo();
    const codigoHash = await hmacSha256Hex(pepper, `dantal.beta.v1|${normalizarCodigo(codigo)}`);

    const res = await fetch(`${supabaseUrl}/rest/v1/rpc/registrar_codigo_beta`, {
      method: 'POST',
      headers: {
        apikey: anonKey,
        Authorization: usuario.jwt, // RPC admin-only; auth.uid() = admin
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        p_codigo_hash: codigoHash,
        p_dias: dias,
        p_etiqueta: etiqueta,
        p_caduca_en: caducaEn,
        p_nota: nota,
      }),
    });

    if (res.ok) {
      const data = await res.json().catch(() => ({}));
      return json({
        ok: true,
        codigo, // se muestra una sola vez; no se guarda en claro
        id: data?.id,
        dias,
        etiqueta,
        caducaEn,
      }, 201);
    }

    const texto = await res.text().catch(() => '');
    if (res.status === 409 || texto.toLowerCase().includes('duplicate') || texto.toLowerCase().includes('unique')) {
      continue; // colisión extremadamente improbable, reintentar
    }
    return json({ ok: false, error: 'No se pudo generar el código.' }, 400);
  }

  return json({ ok: false, error: 'No se pudo generar el código.' }, 500);
});