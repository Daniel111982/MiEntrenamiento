// Edge Function admin-only para generación de códigos beta (FASE 1D).
// ---------------------------------------------------------------------
// - Solo admin autenticado puede generar códigos.
// - Código aleatorio, único, con caducidad y un solo uso.
// - Se guarda solo hash HMAC-SHA256 con BETA_CODIGO_PEPPER (secreto servidor).
// - El código en claro se devuelve una sola vez en la respuesta; no se persiste.
// - No expone secretos al cliente.
//
// NOTA: desplegada, pero la copia en Supabase perdió el bloque
// CORS (confirmado en registros el 2026-12-28): esta corrección
// está preparada en local, pendiente de redesplegar tal cual.
// =====================================================================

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


const json = (datos: unknown, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' },
  });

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
    headers: cabecerasServicio(serviceKey, { Accept: 'application/json' }),
  });
  if (!res.ok) return false;
  const filas = await res.json().catch(() => []);
  return Array.isArray(filas) && filas[0]?.admin === true;
}

async function manejar(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método no permitido.' }, 405);

  const supabaseUrl = String(Deno.env.get('SUPABASE_URL') ?? '').replace(/\/$/, '');
  const serviceKey = claveServicio();
  const anonKey = clavePublica();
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

  return conCors(req, json({ ok: false, error: 'No se pudo generar el código.' }, 500));
}

// Red de seguridad: ningún fallo inesperado sale como 500 desnudo
// sin CORS (el móvil lo vería como fallo de red). Se registra el
// motivo en el servidor, sin secretos, y se responde legible.
Deno.serve(async (req) => {
  try {
    return conCors(req, await manejar(req));
  } catch (e) {
    console.error('[beta-codigos]', e instanceof Error ? e.message : 'error interno');
    return conCors(req, json({ ok: false, error: 'La generación del código ha fallado en el servidor. Inténtalo de nuevo.' }, 500));
  }
});
