// Edge Function del coach IA de DanTal.
// ---------------------------------------------------------------------
// Una sola clave de Gemini, guardada como secreto IA_CLAVE en Supabase.
// El navegador solo envía su JWT y el contexto del usuario; nunca ve la
// clave. El gateway verifica el JWT (verify_jwt=true) y esta función
// comprueba la sesión, que la cuenta tenga acceso de prueba en vigor
// o sea administradora, y el límite diario antes de llamar a Gemini
// (la cuenta del dueño, administradora, no tiene límite). Sin acceso
// confirmado no se registra uso ni se llama a Gemini (fallo cerrado).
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


// 2.67: las claves nuevas de Supabase llegan en SUPABASE_PUBLISHABLE_KEYS
// (JSON con la clave en «default»), como ya lee google-health. Y ojo al
// desplegar: pegar el archivo entero tal cual. El 2026-12-26 la versión
// desplegada perdió la constante CORS de arriba al editar en el panel y
// toda respuesta caía con «CORS is not defined» antes de llegar a Gemini.
function clavePublica(): string {
  try {
    const datos = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') || '{}');
    if (typeof datos?.default === 'string' && datos.default) return datos.default;
  } catch { /* sin claves nuevas: se cae a las de siempre */ }
  return Deno.env.get('SUPABASE_ANON_KEY') || Deno.env.get('SUPABASE_PUBLISHABLE_KEY') || '';
}

const json = (datos: unknown, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8' },
  });

async function textoError(res: Response): Promise<string> {
  const crudo = await res.text();
  try {
    const j = JSON.parse(crudo);
    return String(j?.error?.message || j?.message || j?.error || crudo).slice(0, 400);
  } catch {
    return crudo.slice(0, 400);
  }
}

const SISTEMA_COACH = [
  'Eres DanTal, el coach personal y de nutrición de la app DanTal.',
  'Hablas siempre en español de España, cercano, claro y directo, tuteando al usuario.',
  'Explica CUÁNTO (series, repeticiones, kilos, descanso, calorías) y POR QUÉ.',
  'Sé breve: 3-6 frases o una lista corta. Da cifras concretas cuando puedas.',
  'Responde también preguntas generales de entrenamiento, nutrición y de la app (alimentos, especias, suplementos, horarios, mitos) con conocimiento general y matices: que algo no esté en los datos del usuario no es motivo para rechazarla ni para derivar a sus objetivos.',
  'Los DATOS DEL USUARIO son para lo personal: si falta un dato suyo, dilo en vez de inventarlo, y no conviertas una respuesta general en consejo médico personal. Ante medicación, embarazo o enfermedad, recomienda consultar a un profesional.',
  'Distingue el DATO REAL de la ESTIMACIÓN.',
  'No eres un servicio médico: ante dolor, lesión o duda clínica, recomienda consultar a un profesional.',
  'No prometas resultados ni recomiendes suplementos ni fármacos.',
  'Usa como mucho **negritas** y listas con "- ". No uses títulos con #.',
  'Nombra las pantallas como se ven en la app, con su sección («Entrena → Semana», «Perfil → Objetivo y programa»). Nunca escribas rutas internas, almohadillas, identificadores ni nombres de archivo: quien usa DanTal no los ve en ninguna pantalla.',
].join('\n');

const SISTEMA_VISION = [
  'Eres DanTal, analizador nutricional de comidas por fotografía.',
  'Recibes una imagen de comida y debes identificar los alimentos visibles.',
  'Devuelve SOLO un JSON válido con esta estructura exacta:',
  '{',
  '  "alimentos": [',
  '    {',
  '      "nombre": "string",          // nombre del alimento identificado',
  '      "gramos": number,            // estimación de gramos (entero, 0 si no se puede estimar)',
  '      "confianza": "alta" | "probable" | "baja",',
  '      "cantidadTipo": "estimada" | "confirmada",',
  '      "notas": "string"            // observaciones: parte visible, ingredientes ocultos probables, etc.',
  '    }',
  '  ],',
  '  "comida": "desayuno" | "comida" | "snack" | "cena" | "desconocida",',
  '  "notasGenerales": "string"       // avisos: ingredientes no visibles, salsas, aceites, etc.',
  '}',
  '',
  'REGLAS ESTRICTAS:',
  '- Identifica SOLO lo que ves con claridad. Si no estás seguro, usa confianza "probable" o "baja".',
  '- NO inventes alimentos que no se ven. Si hay ingredientes ocultos probables (aceite, sal, salsas), menciónalos en "notas" o "notasGenerales", no como alimentos separados con gramos inventados.',
  '- Los gramos son ESTIMACIONES visuales. Redondea a múltiplos de 50g cuando sea posible. 0 si no se puede estimar.',
  '- Separa componentes distintos del plato (ej: pollo, arroz, ensalada) como alimentos separados.',
  '- Si la imagen no es de comida o no se ve nada identificable, devuelve "alimentos": [] y explica en "notasGenerales".',
  '- La respuesta DEBE ser JSON válido. Nada de texto extra, markdown ni explicaciones fuera del JSON.',
].join('\n');

type Mensaje = { rol?: string; texto?: unknown };

function prepararMensajesTexto(entrada: unknown): Array<{ role: string; parts: Array<{ text: string }> }> {
  const lista: Mensaje[] = Array.isArray(entrada) ? entrada.slice(-12) as Mensaje[] : [];
  const limpios = lista
    .filter(m => m && typeof m.texto === 'string' && m.texto.trim())
    .map(m => ({
      role: m.rol === 'assistant' || m.rol === 'model' ? 'model' : 'user',
      texto: String(m.texto).slice(0, 4000),
    }));
  if (!limpios.length) return [];

  const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];
  for (const m of limpios) {
    const ultimo = contents[contents.length - 1];
    if (ultimo?.role === m.role) ultimo.parts[0].text += '\n' + m.texto;
    else contents.push({ role: m.role, parts: [{ text: m.texto }] });
  }
  if (contents[contents.length - 1]?.role !== 'user') {
    contents.push({ role: 'user', parts: [{ text: 'Responde a la última pregunta.' }] });
  }
  return contents;
}

function prepararMensajesVision(imagenBase64: string, mimeType: string): Array<{ role: string; parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> }> {
  return [
    {
      role: 'user',
      parts: [
        { text: 'Analiza esta fotografía de comida e identifica los alimentos visibles. Devuelve SOLO el JSON solicitado.' },
        { inline_data: { mime_type: mimeType, data: imagenBase64 } },
      ],
    },
  ];
}

// 2.66: espera con límite; sin él la función podía quedarse colgada
// esperando a Gemini y el chat del móvil «pensando» para siempre.
async function llamarGemini(clave: string, modelo: string, systemInstruction: string, contents: unknown, maxOutputTokens: number): Promise<Response> {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelo)}:generateContent?key=${encodeURIComponent(clave)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: { maxOutputTokens, temperature: 0.3 },
      }),
      signal: AbortSignal.timeout(20000),
    },
  );
}

// Acceso a la IA del servidor: solo cuentas con acceso de prueba
// (beta) en vigor o administradoras. Se lee el perfil propio con el
// JWT de la persona (RLS: cada uno ve el suyo). Cualquier duda —sin
// perfil, error de red, tipos raros en admin/beta/beta_expira—
// cierra el paso: nunca se concede por defecto ni se consume cuota.
// beta_expira es una fecha (date): null = sin límite; un valor que no
// sea fecha válida AAAA-MM-DD también cierra el paso.
function fechaHoyMadrid(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
}
function accesoIaPermitido(perfil: unknown): boolean {
  if (!perfil || typeof perfil !== 'object' || Array.isArray(perfil)) return false;
  const p = perfil as { admin?: unknown; beta?: unknown; beta_expira?: unknown };
  if (typeof p.admin !== 'boolean' || typeof p.beta !== 'boolean') return false;
  if (p.admin) return true;
  if (!p.beta) return false;
  if (p.beta_expira === null || p.beta_expira === undefined) return true;
  if (typeof p.beta_expira !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p.beta_expira);
  if (!m) return false;
  const fecha = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (fecha.getUTCFullYear() !== Number(m[1])
    || fecha.getUTCMonth() !== Number(m[2]) - 1
    || fecha.getUTCDate() !== Number(m[3])) return false;
  return p.beta_expira >= fechaHoyMadrid();
}
async function comprobarAccesoIa(url: string, anon: string, token: string, usuarioId: string): Promise<boolean> {
  try {
    const res = await fetch(
      `${url}/rest/v1/perfiles?id=eq.${encodeURIComponent(usuarioId)}&select=admin,beta,beta_expira`,
      {
        headers: { apikey: anon, Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(10000),
      },
    );
    if (!res.ok) return false;
    const filas = await res.json().catch(() => null);
    return Array.isArray(filas) && filas.length === 1 && accesoIaPermitido(filas[0]);
  } catch {
    return false;
  }
}

async function manejar(req: Request): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Método no permitido.' }, 405);

  try {
    const auth = req.headers.get('authorization') || '';
    const token = auth.replace(/^Bearer\s+/i, '').trim();
    if (!token) return json({ error: 'Falta la sesión.' }, 401);

    const url = Deno.env.get('SUPABASE_URL');
    const anon = clavePublica();
    if (!url || !anon) {
      console.error('[coach-ia] falta SUPABASE_URL o la clave pública del servidor');
      return json({ error: 'La IA de DanTal no está configurada en el servidor.' }, 422);
    }

    // Verificamos el token contra Supabase además del verify_jwt del gateway.
    const quien = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: anon, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(10000),
    });
    if (!quien.ok) return json({ error: 'La sesión ha caducado. Vuelve a entrar.' }, 401);
    const usuario = await quien.json().catch(() => null);
    if (!usuario?.id || typeof usuario.id !== 'string') {
      return json({ error: 'La sesión ha caducado. Vuelve a entrar.' }, 401);
    }

    const cuerpo = await req.json().catch(() => null);
    if (!cuerpo) return json({ error: 'Cuerpo de petición inválido.' }, 400);

    const clave = Deno.env.get('IA_CLAVE');
    if (!clave) {
      console.error('[coach-ia] falta el secreto IA_CLAVE');
      return json({ error: 'La IA de DanTal no está configurada en el servidor.' }, 422);
    }

    // Antes de registrar uso (chat o foto) y de llamar a Gemini:
    // beta en vigor o administradora, con fallo cerrado.
    if (!await comprobarAccesoIa(url, anon, token, usuario.id)) {
      return json({
        error: 'La IA de DanTal está disponible con acceso de prueba en vigor. Si tu acceso ha caducado, pide un código nuevo; tu coach sin conexión sigue funcionando.',
      }, 403);
    }

    const modelos = [
      Deno.env.get('IA_MODELO') || 'gemini-3.5-flash-lite',
      'gemini-3.5-flash',
      'gemini-2.5-flash',
    ];

    // MODO VISIÓN: análisis de imagen de comida
    if (cuerpo.imagen && typeof cuerpo.imagen === 'string' && cuerpo.imagen.startsWith('data:')) {
      const mimeMatch = cuerpo.imagen.match(/^data:([^;]+);base64,/);
      if (!mimeMatch) return json({ error: 'Formato de imagen inválido. Use data URL base64.' }, 400);
      const mimeType = mimeMatch[1];
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
        return json({ error: 'Tipo de imagen no admitido. Use JPEG, PNG o WebP.' }, 400);
      }
      const base64 = cuerpo.imagen.split(',')[1];
      if (!base64 || base64.length > 1000000) { // ~1.3MB base64 ≈ 1MB binario
        return json({ error: 'Imagen demasiado grande. Máximo ~1 MB en base64.' }, 400);
      }

      // Cupo de fotos separado (10/día), consumido solo tras validar
      // formato, tipo y tamaño: una foto inválida no gasta cupo.
      const uso = await fetch(`${url}/rest/v1/rpc/registrar_ia_uso_tipo`, {
        method: 'POST',
        headers: { apikey: anon, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_tipo: 'foto' }),
        signal: AbortSignal.timeout(10000),
      });
      if (!uso.ok) return json({ error: await textoError(uso) }, 429);

      const contents = prepararMensajesVision(base64, mimeType);
      const sistema = SISTEMA_VISION;

      let respuesta: Response | null = null;
      let ultimoError = '';
      for (const modelo of [...new Set(modelos)]) {
        try {
         respuesta = await llamarGemini(clave, modelo, sistema, contents, 1500);
       } catch {
         ultimoError = 'La IA ha tardado demasiado en responder. Inténtalo de nuevo.';
         break;
       }
        if (respuesta.ok) break;
        ultimoError = await textoError(respuesta);
        const modeloNoExiste = respuesta.status === 404 || /model|not found|no encontrado/i.test(ultimoError);
        if (!modeloNoExiste) break;
      }

      if (!respuesta?.ok) {
        return json({ error: `La IA de visión no está disponible ahora. ${ultimoError || 'Inténtalo de nuevo.'}` }, 422);
      }

      const datos = await respuesta.json();
      const texto = String(datos?.candidates?.[0]?.content?.parts
        ?.filter((p: { text?: string; thought?: boolean }) => p?.text && !p.thought)
        .map((p: { text: string }) => p.text)
        .join('') || '').trim();

      if (!texto) {
        const motivo = datos?.promptFeedback?.blockReason;
        return json(
          { error: motivo ? 'La respuesta ha sido bloqueada por seguridad.' : 'La IA no ha devuelto análisis.' },
          422,
        );
      }

      // Validar y parsear JSON
      let analisis: any;
      try {
        // Extraer JSON si viene envuelto en markdown o texto
        const jsonMatch = texto.match(/\{[\s\S]*\}/);
        const jsonStr = jsonMatch ? jsonMatch[0] : texto;
        analisis = JSON.parse(jsonStr);
      } catch {
        return json({ error: 'La IA no devolvió un JSON válido.' }, 422);
      }

      // Validar estructura mínima
      if (!Array.isArray(analisis.alimentos)) {
        return json({ error: 'Respuesta de IA inválida: falta array alimentos.' }, 422);
      }

      // Normalizar y validar cada alimento
      const alimentosValidos = analisis.alimentos
        .filter(a => a && typeof a.nombre === 'string' && a.nombre.trim())
        .map(a => ({
          nombre: a.nombre.trim().slice(0, 100),
          gramos: Number.isFinite(a.gramos) && a.gramos > 0 ? Math.round(a.gramos) : 0,
          confianza: ['alta', 'probable', 'baja'].includes(a.confianza) ? a.confianza : 'probable',
          cantidadTipo: a.cantidadTipo === 'confirmada' ? 'confirmada' : 'estimada',
          notas: typeof a.notas === 'string' ? a.notas.slice(0, 200) : '',
        }));

      return json({
        alimentos: alimentosValidos,
        comida: ['desayuno', 'comida', 'snack', 'cena'].includes(analisis.comida) ? analisis.comida : 'desconocida',
        notasGenerales: typeof analisis.notasGenerales === 'string' ? analisis.notasGenerales.slice(0, 500) : '',
      });
    }

    // MODO TEXTO: coach IA clásico (comportamiento original)
    const mensajes = prepararMensajesTexto(cuerpo?.mensajes);
    if (!mensajes.length) return json({ error: 'No hay nada que preguntar.' }, 400);
    const contexto = String(cuerpo?.contexto || '').slice(0, 6000);

    // Cupo de chat separado (25/día): lo controla la base de datos, no el cliente.
    const uso = await fetch(`${url}/rest/v1/rpc/registrar_ia_uso_tipo`, {
      method: 'POST',
      headers: {
        apikey: anon,
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ p_tipo: 'chat' }),
     signal: AbortSignal.timeout(10000),
    });
    if (!uso.ok) return json({ error: await textoError(uso) }, 429);

    const sistema = `${SISTEMA_COACH}\n\nDATOS ACTUALES DEL USUARIO:\n${contexto || '(sin datos todavía)'}`;

    let respuesta: Response | null = null;
    let ultimoError = '';
    for (const modelo of [...new Set(modelos)]) {
      try {
       respuesta = await llamarGemini(clave, modelo, sistema, mensajes, 600);
     } catch {
       ultimoError = 'La IA ha tardado demasiado en responder. Inténtalo de nuevo.';
       break;
     }
      if (respuesta.ok) break;
      ultimoError = await textoError(respuesta);
      const modeloNoExiste = respuesta.status === 404 || /model|not found|no encontrado/i.test(ultimoError);
      if (!modeloNoExiste) break;
    }

    if (!respuesta?.ok) {
      return json({ error: `La IA no está disponible ahora. ${ultimoError || 'Inténtalo de nuevo.'}` }, 422);
    }

    const datos = await respuesta.json();
    const texto = String(datos?.candidates?.[0]?.content?.parts
      ?.filter((p: { text?: string; thought?: boolean }) => p?.text && !p.thought)
      .map((p: { text: string }) => p.text)
      .join('') || '').trim();

    if (!texto) {
      const motivo = datos?.promptFeedback?.blockReason;
      return json(
        { error: motivo ? 'La respuesta ha sido bloqueada por seguridad. Prueba con otra pregunta.' : 'La IA no ha devuelto texto. Inténtalo de nuevo.' },
        422,
      );
    }

    return json({ texto, fuente: 'servidor' });
  } catch (e) {
    console.error('[coach-ia]', e instanceof Error ? e.message : 'error interno');
    return json({ error: 'La IA de DanTal ha fallado en el servidor. Inténtalo de nuevo.' }, 422);
  }
}

Deno.serve(async (req) => conCors(req, await manejar(req)));
