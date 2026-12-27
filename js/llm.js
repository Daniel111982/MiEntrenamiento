// =====================================================================
// Entrenador con IA opcional · conexión con un IA externa real
// ---------------------------------------------------------------------
// DanTal es una app estática (no hay servidor propio), así que la clave
// nunca puede venir dentro del código: la pegas tú en Ajustes y se guarda
// SOLO en este navegador, en la clave de dispositivo «mientrenamiento:coachIA».
// No forma parte de tus datos de usuario, no se exporta y no se sincroniza.
//
// Sin clave, el chat usa la IA del servidor de DanTal (si hay cuenta) y,
// si no, la respuesta sin conexión (js/coach.js). Así siempre hay respuesta.
// =====================================================================
import { consultarCoachIA, haySesionNube } from './nube.js';
import { limpiarRutasCoach } from './asistente.js';

export const CLAVE_IA = 'mientrenamiento:coachIA';

// Proveedores compatibles con la API de OpenAI (chat/completions).
const COMPATIBLES = {
  openai: { url: 'https://api.openai.com/v1/chat/completions', extraHeaders: {} },
  groq: { url: 'https://api.groq.com/openai/v1/chat/completions', extraHeaders: {} },
  mistral: { url: 'https://api.mistral.ai/v1/chat/completions', extraHeaders: {} },
  openrouter: {
    url: 'https://openrouter.ai/api/v1/chat/completions',
    extraHeaders: { 'HTTP-Referer': 'https://dantal-app.pages.dev', 'X-Title': 'DanTal' },
  },
};

export const PROVEEDORES = {
  openai: {
    nombre: 'OpenAI', icono: 'info', tipo: 'compatible',
    claveUrl: 'https://platform.openai.com/api-keys',
    claveEjemplo: 'sk-…',
    modelos: ['gpt-4o-mini', 'gpt-4o', 'gpt-4.1-mini', 'gpt-4.1'],
    defecto: 'gpt-4o-mini',
  },
  gemini: {
    nombre: 'Google Gemini', icono: 'info', tipo: 'gemini',
    claveUrl: 'https://aistudio.google.com/apikey',
    claveEjemplo: 'AIza…',
    modelos: ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash', 'gemini-flash-latest'],
    defecto: 'gemini-3.5-flash',
  },
  anthropic: {
    nombre: 'Anthropic Claude', icono: 'info', tipo: 'anthropic',
    claveUrl: 'https://console.anthropic.com/settings/keys',
    claveEjemplo: 'sk-ant-…',
    modelos: ['claude-3-5-haiku-latest', 'claude-3-5-sonnet-latest', 'claude-3-7-sonnet-latest'],
    defecto: 'claude-3-5-haiku-latest',
  },
  groq: {
    nombre: 'Groq', icono: 'rayo', tipo: 'compatible',
    claveUrl: 'https://console.groq.com/keys',
    claveEjemplo: 'gsk_…',
    modelos: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768'],
    defecto: 'llama-3.3-70b-versatile',
  },
  openrouter: {
    nombre: 'OpenRouter', icono: 'intercambio', tipo: 'compatible',
    claveUrl: 'https://openrouter.ai/keys',
    claveEjemplo: 'sk-or-…',
    modelos: ['openai/gpt-4o-mini', 'google/gemini-2.0-flash-001', 'anthropic/claude-3.5-haiku', 'meta-llama/llama-3.3-70b-instruct'],
    defecto: 'openai/gpt-4o-mini',
  },
  mistral: {
    nombre: 'Mistral', icono: 'viento', tipo: 'compatible',
    claveUrl: 'https://console.mistral.ai/api-keys',
    claveEjemplo: '…',
    modelos: ['mistral-small-latest', 'mistral-large-latest', 'open-mistral-nemo'],
    defecto: 'mistral-small-latest',
  },
};

// ---------------------------------------------------------------------
// Configuración guardada en el dispositivo
// ---------------------------------------------------------------------
export function leerConfig() {
  try {
    const c = JSON.parse(localStorage.getItem(CLAVE_IA));
    if (c && typeof c === 'object' && PROVEEDORES[c.proveedor]) {
      return { proveedor: c.proveedor, clave: String(c.clave || ''), modelo: String(c.modelo || PROVEEDORES[c.proveedor].defecto) };
    }
  } catch { /* configuración ausente o corrupta */ }
  return { proveedor: '', clave: '', modelo: '' };
}

export function guardarConfig({ proveedor, clave, modelo }) {
  const p = PROVEEDORES[proveedor];
  const cfg = {
    proveedor,
    clave: String(clave || '').trim(),
    modelo: String(modelo || '').trim() || p?.defecto || '',
  };
  localStorage.setItem(CLAVE_IA, JSON.stringify(cfg));
  return cfg;
}

export function borrarConfig() { localStorage.removeItem(CLAVE_IA); }

export function proveedorDe(cfg = leerConfig()) { return PROVEEDORES[cfg.proveedor] || null; }

// ---------------------------------------------------------------------
// Instrucciones del sistema (quién es y cómo responde)
// ---------------------------------------------------------------------
export function instrucciones(contexto = '') {
  return [
    'Eres DanTal, el coach personal y de nutrición de esta app de entrenamiento.',
    'Hablas siempre en español de España, cercano, claro y directo, tuteando al usuario.',
    'Tu trabajo es explicar CUÁNTO (series, repeticiones, kilos, descanso, calorías) y POR QUÉ (el motivo fisiológico o de método), y proponer ajustes concretos.',
    'Reglas:',
    '- Sé breve: 3-6 frases o una lista corta. Nada de discursos largos.',
    '- Responde también preguntas generales de entrenamiento, nutrición y de la app (alimentos, especias, suplementos, horarios, mitos) con conocimiento general y matices: que algo no esté en los datos del usuario no es motivo para rechazarla ni para derivar a sus objetivos.',
    '- Los DATOS DEL USUARIO son para lo personal: si un dato suyo no está, dilo en vez de inventarlo, y no conviertas una respuesta general en consejo médico personal. Ante medicación, embarazo o enfermedad, recomienda consultar a un profesional.',
    '- Distingue siempre el DATO REAL (lo que el usuario ha registrado) de la ESTIMACIÓN (cálculos).',
    '- Da cifras concretas cuando puedas (kg, reps, segundos, kcal, gramos).',
    '- No eres un servicio médico: si hay dolor, lesión o un tema clínico, recomienda parar y consultar a un profesional.',
    '- No prometas resultados ni recomiendes suplementos ni fármacos.',
    '- Usa como mucho **negritas** y listas con "- ". No uses títulos con #.',
    '- Nombra las pantallas como se ven en la app, con su sección («Entrena → Semana», «Perfil → Objetivo y programa»). Nunca escribas rutas internas, almohadillas, identificadores ni nombres de archivo: quien usa DanTal no los ve en ninguna pantalla.',
    '',
    'DATOS ACTUALES DEL USUARIO:',
    contexto || '(sin datos todavía)',
  ].join('\n');
}

// ---------------------------------------------------------------------
// Llamada al modelo
// ---------------------------------------------------------------------
const normalizar = mensajes => (mensajes || [])
  .filter(m => m && m.texto)
  .map(m => ({ rol: m.rol === 'coach' || m.rol === 'assistant' ? 'assistant' : 'user', texto: String(m.texto) }));

async function pedir(cfg, mensajes, { system, timeoutMs = 45000 } = {}) {
  const p = PROVEEDORES[cfg.proveedor];
  if (!p) throw new Error('Proveedor no configurado.');
  if (!cfg.clave) throw new Error('Falta la clave de la API.');

  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    let url, headers, body;

    if (p.tipo === 'gemini') {
      const modelo = cfg.modelo || p.defecto;
      url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelo)}:generateContent?key=${encodeURIComponent(cfg.clave)}`;
      headers = { 'Content-Type': 'application/json' };
      body = {
        systemInstruction: { parts: [{ text: system }] },
        contents: mensajes.map(m => ({ role: m.rol === 'assistant' ? 'model' : 'user', parts: [{ text: m.texto }] })),
        generationConfig: { temperature: 0.6, maxOutputTokens: 700 },
      };
    } else if (p.tipo === 'anthropic') {
      url = 'https://api.anthropic.com/v1/messages';
      headers = {
        'Content-Type': 'application/json',
        'x-api-key': cfg.clave,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      };
      body = {
        model: cfg.modelo || p.defecto,
        max_tokens: 700,
        system,
        messages: mensajes.map(m => ({ role: m.rol, content: m.texto })),
      };
    } else {
      const c = COMPATIBLES[cfg.proveedor];
      url = c.url;
      headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.clave}`, ...c.extraHeaders };
      body = {
        model: cfg.modelo || p.defecto,
        temperature: 0.6,
        max_tokens: 700,
        messages: [{ role: 'system', content: system }, ...mensajes.map(m => ({ role: m.rol, content: m.texto }))],
      };
    }

    const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body), signal: ctrl.signal });
    const txt = await r.text();
    let datos = null;
    try { datos = JSON.parse(txt); } catch { /* respuesta no JSON */ }
    if (!r.ok) {
      const msg = datos?.error?.message || datos?.message || `Error ${r.status}`;
      throw new Error(msg);
    }

    let salida = '';
    if (p.tipo === 'gemini') salida = datos?.candidates?.[0]?.content?.parts?.map(x => x.text).join('') || '';
    else if (p.tipo === 'anthropic') salida = datos?.content?.map(x => x.text).join('') || '';
    else salida = datos?.choices?.[0]?.message?.content || '';
    // 2.76: ninguna ruta interna llega a la pantalla aunque el modelo
    // la escriba; se traduce a su nombre visible al salir de aquí.
    salida = limpiarRutasCoach(String(salida).trim());
    if (!salida) throw new Error('El modelo no devolvió texto.');
    return salida;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('El modelo tardó demasiado en responder.');
    if (e instanceof TypeError) throw new Error('No he podido conectar. Comprueba tu conexión o la clave.');
    throw e;
  } finally {
    clearTimeout(t);
  }
}

/**
 * Conversa con el IA externa.
 * @param {object} o
 * @param {Array<{rol:string,texto:string}>} o.mensajes  Historial (sin el sistema).
 * @param {string} o.contexto  Resumen de datos del usuario (resumenParaIA).
 * @param {object} [o.cfg]  Configuración; por defecto, la guardada.
 * @returns {Promise<{ok:boolean, texto?:string, error?:string, fuente?:string}>}
 */
export async function chatear({ mensajes, contexto = '', cfg = leerConfig() } = {}) {
  const msgs = normalizar(mensajes);
  if (!msgs.length) return { ok: false, error: 'No hay nada que preguntar.' };

  // 1) Clave propia configurada: es la que manda.
  if (cfg.proveedor && cfg.clave) {
    try {
      const texto = await pedir(cfg, msgs, { system: instrucciones(contexto) });
      return { ok: true, texto, fuente: 'clave' };
    } catch (e) {
      return { ok: false, error: e.message || 'No he podido hablar con el modelo.' };
    }
  }

  // 2) IA del servidor de DanTal: incluida, sin clave y para todas las cuentas.
  let errorServidor = '';
  if (haySesionNube()) {
    try {
      // 2.66: aunque la petición ya lleva su límite, esta red garantiza
      // que chatear() siempre vuelve y el chat nunca se queda colgado.
      let temporizador;
      const texto = await Promise.race([
        consultarCoachIA({ mensajes: msgs, contexto }),
        new Promise((_, rechazar) => {
          temporizador = setTimeout(
            () => rechazar(new Error('La IA ha tardado demasiado en responder. Inténtalo de nuevo.')), 65000);
        }),
      ]).finally(() => clearTimeout(temporizador));
      return { ok: true, texto: limpiarRutasCoach(texto), fuente: 'servidor' };
    } catch (e) {
      errorServidor = /failed to fetch|networkerror/i.test(e?.message || '')
        ? 'No he podido conectar con la IA de DanTal: puede ser tu conexión o el servidor. Inténtalo de nuevo.'
        : (e?.message || 'La IA de DanTal no responde ahora.');
    }
  }

  return { ok: false, error: errorServidor || 'El coach con IA no está disponible ahora.' };
}

/** Comprueba que la clave y el modelo funcionan (mensaje mínimo). */
export async function probar(cfg = leerConfig()) {
  try {
    const texto = await pedir(cfg, [{ rol: 'user', texto: 'Responde solo con la palabra: listo' }], {
      system: 'Eres un asistente de prueba. Responde muy breve.',
      timeoutMs: 30000,
    });
    return { ok: true, texto };
  } catch (e) {
    return { ok: false, error: e.message || 'La prueba ha fallado.' };
  }
}

/**
 * Analiza una imagen de comida usando el proveedor configurado (si soporta visión)
 * o la IA del servidor de DanTal.
 * Acepta el contrato canónico `{ dataUrl, contexto, cfg }` y, por compatibilidad,
 * también una cadena `data:image/...;base64,...` directamente.
 * @param {object|string} entrada
 * @returns {Promise<{ok:boolean, alimentos?:Array, comida?:string, notasGenerales?:string, error?:string, fuente?:string}>}
 */
export async function analizarImagen(entrada = {}) {
  let dataUrl = '';
  let contexto = '';
  let cfg = leerConfig();
  if (typeof entrada === 'string') {
    dataUrl = entrada;
  } else if (entrada && typeof entrada === 'object') {
    dataUrl = typeof entrada.dataUrl === 'string' ? entrada.dataUrl : '';
    contexto = String(entrada.contexto || '');
    cfg = entrada.cfg || leerConfig();
  }

  const mimeMatch = dataUrl.match(/^data:([^;]+);base64,([\s\S]+)$/);
  if (!mimeMatch) {
    console.warn('[llm.js] imagen rechazada: no es una base64 válida');
    return { ok: false, error: 'Imagen no válida: elige otra foto.' };
  }
  const mimeType = mimeMatch[1];
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
    console.warn('[llm.js] imagen rechazada: MIME no admitido =', mimeType);
    return { ok: false, error: 'Tipo de imagen no admitido. Use JPEG, PNG o WebP.' };
  }
  const base64 = mimeMatch[2];
  if (!base64 || base64.length > 1000000) {
    console.warn('[llm.js] imagen rechazada: longitud base64 =', base64 ? base64.length : 0);
    return { ok: false, error: 'Imagen demasiado grande: prueba con una foto más pequeña.' };
  }
  console.log('[llm.js] imagen válida: MIME=' + mimeType + ', base64 length=' + base64.length);

  const SISTEMA_VISION = [
    'Eres DanTal, analizador nutricional de comidas por fotografía.',
    'Recibes una imagen de comida y debes identificar los alimentos visibles.',
    'Devuelve SOLO un JSON válido con esta estructura exacta:',
    '{',
    '  "alimentos": [',
    '    {',
    '      "nombre": "string",',
    '      "gramos": number,',
    '      "confianza": "alta" | "probable" | "baja",',
    '      "cantidadTipo": "estimada" | "confirmada",',
    '      "notas": "string"',
    '    }',
    '  ],',
    '  "comida": "desayuno" | "comida" | "snack" | "cena" | "desconocida",',
    '  "notasGenerales": "string"',
    '}',
    '',
    'REGLAS ESTRICTAS:',
    '- Identifica SOLO lo que ves con claridad. Si no estás seguro, usa confianza "probable" o "baja".',
    '- NO inventes alimentos que no se ven. Si hay ingredientes ocultos probables (aceite, sal, salsas), menciónalos en "notas" o "notasGenerales".',
    '- Los gramos son ESTIMACIONES visuales. Redondea a múltiplos de 50g cuando sea posible. 0 si no se puede estimar.',
    '- Separa componentes distintos del plato como alimentos separados.',
    '- Si la imagen no es de comida o no se ve nada identificable, devuelve "alimentos": [] y explica en "notasGenerales".',
    '- La respuesta DEBE ser JSON válido. Nada de texto extra, markdown ni explicaciones fuera del JSON.',
  ].join('\n');

  // 1) Clave propia configurada: intentar con proveedor si soporta visión (Gemini)
  if (cfg.proveedor && cfg.clave) {
    const p = PROVEEDORES[cfg.proveedor];
    if (p && p.tipo === 'gemini') {
      try {
        const modelo = cfg.modelo || p.defecto;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelo)}:generateContent?key=${encodeURIComponent(cfg.clave)}`;
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 60000);
        try {
          const r = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SISTEMA_VISION }] },
              contents: [{
                role: 'user',
                parts: [
                  { text: 'Analiza esta fotografía de comida e identifica los alimentos visibles. Devuelve SOLO el JSON solicitado.' },
                  { inline_data: { mime_type: mimeType, data: base64 } },
                ],
              }],
              generationConfig: { maxOutputTokens: 1500, temperature: 0.3 },
            }),
            signal: ctrl.signal,
          });
          clearTimeout(t);
          const txt = await r.text();
          let datos = null;
          try { datos = JSON.parse(txt); } catch { /* no JSON */ }
          if (!r.ok) {
            const msg = datos?.error?.message || datos?.message || `Error ${r.status}`;
            throw new Error(msg);
          }
          const texto = String(datos?.candidates?.[0]?.content?.parts
            ?.filter(par => par?.text && !par.thought)
            .map(par => par.text)
            .join('') || '').trim();
          if (!texto) throw new Error('El modelo no devolvió análisis.');

          // Parsear JSON
          let analisis;
          try {
            const jsonMatch = texto.match(/\{[\s\S]*\}/);
            const jsonStr = jsonMatch ? jsonMatch[0] : texto;
            analisis = JSON.parse(jsonStr);
          } catch {
            throw new Error('La IA no devolvió un JSON válido.');
          }
          if (!Array.isArray(analisis.alimentos)) throw new Error('Respuesta inválida: falta lista alimentos.');

          const alimentosValidos = analisis.alimentos
            .filter(a => a && typeof a.nombre === 'string' && a.nombre.trim())
            .map(a => ({
              nombre: a.nombre.trim().slice(0, 100),
              gramos: Number.isFinite(a.gramos) && a.gramos > 0 ? Math.round(a.gramos) : 0,
              confianza: ['alta', 'probable', 'baja'].includes(a.confianza) ? a.confianza : 'probable',
              cantidadTipo: a.cantidadTipo === 'confirmada' ? 'confirmada' : 'estimada',
              notas: typeof a.notas === 'string' ? a.notas.slice(0, 200) : '',
            }));

          return {
            ok: true,
            alimentos: alimentosValidos,
            comida: ['desayuno', 'comida', 'snack', 'cena'].includes(analisis.comida) ? analisis.comida : 'desconocida',
            notasGenerales: typeof analisis.notasGenerales === 'string' ? analisis.notasGenerales.slice(0, 500) : '',
            fuente: 'clave',
          };
        } catch (e) {
          clearTimeout(t);
          if (e.name === 'AbortError') throw new Error('El modelo tardó demasiado en responder.');
          throw e;
        }
      } catch (e) {
        // Si falla la clave propia, seguimos probando con el servidor
        console.warn('[analizarImagen] Falló clave propia, probando servidor:', e.message);
      }
    }
  }

  // 2) IA del servidor de DanTal (Edge Function coach-ia)
  try {
    const { analizarImagenComida } = await import('./nube.js');
    const resultado = await analizarImagenComida(dataUrl);
    return { ok: true, ...resultado, fuente: 'servidor' };
  } catch (e) {
    const msg = /failed to fetch|networkerror/i.test(e?.message || '')
      ? 'No he podido conectar con la IA de DanTal: puede ser tu conexión o el servidor. Inténtalo de nuevo.'
      : (e?.message || 'La IA de DanTal no responde ahora.');
    return { ok: false, error: msg };
  }
}
