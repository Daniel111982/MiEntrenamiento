import { ico } from './iconos.js';
// =====================================================================
// Escáner de códigos de barras para la pantalla de nutrición.
// Privacidad: solo se envía el código leído a Open Food Facts.
// Nunca se envían datos personales, peso ni historial de la app.
// Usamos la API v3 (recomendada) y una caché local: 1 petición = 1 escaneo.
// =====================================================================

const FORMATOS = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'qr_code'];
const API_BASE = 'https://world.openfoodfacts.org/api/v3/product';
const CAMPOS = [
  'code', 'product_name', 'product_name_es', 'product_name_en', 'generic_name',
  'abbreviated_product_name', 'brands', 'nutriments', 'ingredients_text',
  'allergens', 'traces', 'quantity', 'serving_quantity', 'serving_size',
  'nutrition_data_per', 'completeness', 'image_front_small_url',
].join(',');

// Vitaminas y minerales que Open Food Facts puede declarar por 100 g.
// Solo se guardan si vienen en la ficha: nunca se inventan ni se estiman.
const MICROS_OFF = {
  calcio: 'calcium_100g',
  hierro: 'iron_100g',
  potasio: 'potassium_100g',
  magnesio: 'magnesium_100g',
  fosforo: 'phosphorus_100g',
  zinc: 'zinc_100g',
  vitA: 'vitamin-a_100g',
  vitC: 'vitamin-c_100g',
  vitD: 'vitamin-d_100g',
  vitE: 'vitamin-e_100g',
  vitB1: 'vitamin-b1_100g',
  vitB2: 'vitamin-b2_100g',
  vitB6: 'vitamin-b6_100g',
  vitB12: 'vitamin-b12_100g',
  folato: 'folates_100g',
};
export const CLAVES_MICROS = Object.keys(MICROS_OFF);

// Configuración del escáner
const ESCANER_CONFIG = {
  // Tiempo máximo de escaneo (ms). Al agotarse se libera la cámara.
  TIEMPO_MAXIMO: 30000,
  // Intervalo entre detecciones (ms): evita saturar el detector sin retrasar la lectura.
  INTERVALO_DETECCION: 220,
  // Ventana para ignorar la misma lectura repetida (ms).
  INTERVALO_DEDUP: 1500,
};

// Overlay visible de cámara: el usuario debe VER lo que enfoca.
function crearOverlayCamara() {
  const el = document.createElement('div');
  el.className = 'esc-cam';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Escáner de códigos de barras');
  el.innerHTML = `
 <video class="esc-cam-video" autoplay muted playsinline webkit-playsinline></video>
 <div class="esc-cam-capa">
 <p class="esc-cam-titulo">${ico('camara')} Escanear código de barras</p>
 <div class="esc-cam-guia" aria-hidden="true"><span></span></div>
 <p class="esc-cam-estado" data-esc-estado>Acerca el código y encuádralo dentro del marco.</p>
 <div class="esc-cam-botones">
 <button type="button" class="esc-cam-btn" data-esc-cancelar>Cancelar</button>
 <button type="button" class="esc-cam-btn sec" data-esc-manual>Escribir a mano</button>
 </div>
 </div>`;
  return el;
}

// Prueba primero una configuración razonable y después alternativas más
// simples: algunas cámaras Android rechazan resoluciones o FPS concretos.
async function abrirCamara() {
  const intentos = [
    { video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
    { video: { facingMode: 'environment' }, audio: false },
    { video: true, audio: false },
  ];
  let ultimoError = null;
  for (const intento of intentos) {
    try {
      return await navigator.mediaDevices.getUserMedia(intento);
    } catch (e) {
      ultimoError = e;
      // Sin permiso no tiene sentido seguir probando configuraciones.
      if (/NotAllowedError|PermissionDeniedError|SecurityError/i.test(String(e?.name || ''))) break;
    }
  }
  throw ultimoError || new Error('No se pudo abrir la cámara.');
}

function esperarVideoListo(video, ms = 3000) {
  return new Promise(resolve => {
    if (video.videoWidth > 0 && video.videoHeight > 0) return resolve(true);
    let hecho = false;
    const fin = ok => {
      if (hecho) return;
      hecho = true;
      clearTimeout(t);
      video.removeEventListener('loadedmetadata', comprobar);
      video.removeEventListener('canplay', comprobar);
      resolve(ok);
    };
    const comprobar = () => { if (video.videoWidth > 0 && video.videoHeight > 0) fin(true); };
    video.addEventListener('loadedmetadata', comprobar);
    video.addEventListener('canplay', comprobar);
    const t = setTimeout(() => fin(video.videoWidth > 0 && video.videoHeight > 0), ms);
  });
}

async function crearDetector() {
  if (!window.BarcodeDetector) return null;
  let formatos = FORMATOS;
  try {
    if (typeof window.BarcodeDetector.getSupportedFormats === 'function') {
      const soportados = await window.BarcodeDetector.getSupportedFormats();
      if (Array.isArray(soportados) && soportados.length) {
        const filtrados = FORMATOS.filter(f => soportados.includes(f));
        if (filtrados.length) formatos = filtrados;
      }
    }
  } catch (_) { /* seguimos con todos los formatos */ }
  try {
    return new window.BarcodeDetector({ formats: formatos });
  } catch (_) {
    try { return new window.BarcodeDetector(); } catch (_) { return null; }
  }
}

// Escanea con la cámara hasta leer un código o agotar `tiempo` (ms).
// Muestra la imagen en directo y devuelve el código o null; nunca lanza:
// la UI ofrecerá escribirlo a mano.
export async function escanearCodigo({ tiempo = ESCANER_CONFIG.TIEMPO_MAXIMO } = {}) {
  if (!soportaCodigos()) return null;

  return new Promise(resolve => {
    let stream = null;
    let video = null;
    let overlay = null;
    let intervalo = 0;
    let timer = 0;
    let listo = false;
    let detectando = false;
    let ultimoCodigo = null;
    let ultimoTiempo = 0;
    let overflowPrevio = '';

    const estado = mensaje => {
      const p = overlay?.querySelector('[data-esc-estado]');
      if (p) p.textContent = mensaje;
    };

    function limpiar() {
      if (intervalo) { clearInterval(intervalo); intervalo = 0; }
      if (timer) { clearTimeout(timer); timer = 0; }
      if (stream) {
        try { stream.getTracks().forEach(t => t.stop()); } catch (_) { /* nada */ }
        stream = null;
      }
      if (video) {
        try { video.pause(); video.srcObject = null; } catch (_) { /* nada */ }
        video = null;
      }
      if (overlay) {
        try { overlay.remove(); } catch (_) { /* nada */ }
        overlay = null;
      }
      try { document.body.style.overflow = overflowPrevio; } catch (_) { /* nada */ }
    }

    const terminar = valor => {
      if (listo) return;
      listo = true;
      limpiar();
      resolve(valor);
    };

    // Montar la previsualización ANTES de pedir la cámara.
    overlay = crearOverlayCamara();
    video = overlay.querySelector('video');
    document.body.appendChild(overlay);
    try {
      overflowPrevio = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    } catch (_) { /* nada */ }
    overlay.querySelector('[data-esc-cancelar]')?.addEventListener('click', () => terminar(null));
    overlay.querySelector('[data-esc-manual]')?.addEventListener('click', () => terminar(null));

    const duracion = Math.max(5000, Number(tiempo) || ESCANER_CONFIG.TIEMPO_MAXIMO);
    timer = setTimeout(() => {
      estado('No se ha detectado ningún código. Acércalo o escríbelo a mano.');
      setTimeout(() => terminar(null), 900);
    }, duracion);

    (async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          estado('Este navegador no ofrece cámara. Escribe el código a mano.');
          setTimeout(() => terminar(null), 1500);
          return;
        }

        stream = await abrirCamara();
        if (!listo) {
          video.srcObject = stream;
          try {
            await video.play();
          } catch (_) {
            estado('El navegador ha bloqueado la cámara. Toca la pantalla e inténtalo de nuevo.');
            setTimeout(() => terminar(null), 2200);
            return;
          }
        }
        if (listo) return;

        const hayImagen = await esperarVideoListo(video);
        if (listo) return;
        if (!hayImagen) {
          estado('La cámara no entrega imagen. Ciérrala en otras apps y vuelve a probar.');
          setTimeout(() => terminar(null), 2200);
          return;
        }

        const detector = await crearDetector();
        if (listo) return;
        if (!detector) {
          estado('Este navegador no puede leer códigos automáticamente. Escríbelo a mano.');
          setTimeout(() => terminar(null), 2200);
          return;
        }

        estado('Buscando el código… mantén el móvil estable.');
        intervalo = setInterval(async () => {
          if (listo || detectando || !video || video.readyState < 2) return;
          detectando = true;
          try {
            const hallazgos = await detector.detect(video);
            if (listo) return;
            const codigo = (hallazgos || [])
              .map(h => String(h?.rawValue || '').trim())
              .find(Boolean);
            if (!codigo) return;
            const limpio = limpiarCodigo(codigo);
            if (limpio.length < 6) return;
            const ahora = Date.now();
            if (limpio === ultimoCodigo && ahora - ultimoTiempo < ESCANER_CONFIG.INTERVALO_DEDUP) return;
            ultimoCodigo = limpio;
            ultimoTiempo = ahora;
            if (intervalo) { clearInterval(intervalo); intervalo = 0; }
            if (timer) { clearTimeout(timer); timer = 0; }
            estado('Código leído: ' + limpio);
            setTimeout(() => terminar(limpio), 380);
          } catch (_) {
            // Un fotograma fallido no aborta el escaneo.
          } finally {
            detectando = false;
          }
        }, ESCANER_CONFIG.INTERVALO_DETECCION);
      } catch (e) {
        const nombre = String(e?.name || '');
        if (/NotAllowedError|PermissionDeniedError|SecurityError/i.test(nombre)) {
          estado('Permiso de cámara denegado. Actívalo en el navegador o escribe el código a mano.');
        } else if (/NotFoundError|DevicesNotFoundError|OverconstrainedError/i.test(nombre)) {
          estado('No se ha encontrado una cámara disponible. Escribe el código a mano.');
        } else if (/NotReadableError|TrackStartError|AbortError/i.test(nombre)) {
          estado('La cámara está ocupada. Ciérrala en otra app e inténtalo de nuevo.');
        } else {
          estado('No se pudo abrir la cámara. Escribe el código a mano.');
        }
        setTimeout(() => terminar(null), 2600);
      }
    })();
  });
}


function microNumero(x) {
  const v = Number(x);
  if (!Number.isFinite(v) || v < 0) return null;
  const redondeado = Math.round(v * 100) / 100;
  return redondeado || (v > 0 ? Math.round(v * 1000) / 1000 : 0);
}

function leerMicros(nutriments = {}, datos = null) {
  const n = datos || nutriments || {};
  const out = {};
  for (const [clave, campo] of Object.entries(MICROS_OFF)) {
    const valor = microNumero(n[datos ? clave : campo]);
    if (valor != null) out[clave] = valor;
  }
  return out;
}

// Claves nuevas: no se tocan las claves históricas de la app.
export const CLAVE_CACHE_ESCANER = 'mientrenamiento:escaner-cache';
export const CLAVE_HISTORIAL_ESCANER = 'mientrenamiento:escaner-historial';

const TTL_CACHE = 30 * 24 * 60 * 60 * 1000; // 30 días
const MAX_CACHE = 400;
const MAX_HISTORIAL = 50;

function leerJSON(clave, porDefecto) {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : porDefecto;
  } catch (_) {
    return porDefecto;
  }
}

function escribirJSON(clave, valor) {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (_) { /* sin espacio */ }
}

function podarCache(cache) {
  const entradas = Object.entries(cache);
  if (entradas.length <= MAX_CACHE) return;
  const viejas = entradas
    .filter(([, v]) => !v?.manual)
    .sort((a, b) => (a[1]?.fecha || 0) - (b[1]?.fecha || 0));
  const aBorrar = viejas.slice(0, Math.max(0, entradas.length - MAX_CACHE));
  for (const [codigo] of aBorrar) delete cache[codigo];
}

function anadirHistorial(producto) {
  if (!producto?.codigo) return;
  const actual = leerJSON(CLAVE_HISTORIAL_ESCANER, []).filter(x => x?.codigo !== producto.codigo);
  actual.unshift({
    codigo: producto.codigo,
    nombre: producto.nombre || 'Producto sin nombre',
    marca: producto.marca || '',
    kcal: producto.kcal || 0,
    porcion: producto.porcion || 100,
    fuente: producto.fuente || 'Open Food Facts',
    fecha: new Date().toISOString(),
  });
  escribirJSON(CLAVE_HISTORIAL_ESCANER, actual.slice(0, MAX_HISTORIAL));
}

// Devuelve los últimos productos consultados, primero el más reciente.
export function historialEscaner() {
  const h = leerJSON(CLAVE_HISTORIAL_ESCANER, []);
  return Array.isArray(h) ? h : [];
}

// Borra el historial y la caché consultada. Conserva los productos creados a mano.
export function limpiarHistorialEscaner() {
  try { localStorage.removeItem(CLAVE_HISTORIAL_ESCANER); } catch (_) { /* nada */ }
  const cache = leerJSON(CLAVE_CACHE_ESCANER, {});
  for (const [codigo, entry] of Object.entries(cache)) {
    if (!entry?.manual) delete cache[codigo];
  }
  escribirJSON(CLAVE_CACHE_ESCANER, cache);
}

// El navegador debe exponer BarcodeDetector para poder escanear.
export function soportaCodigos() {
  return typeof window !== 'undefined' && !!window.BarcodeDetector;
}

const limpiarCodigo = valor => String(valor || '').replace(/[^0-9A-Za-z]/g, '');

const redondear = valor => {
  const x = Number(valor);
  return Number.isFinite(x) ? Math.round(x * 10) / 10 : 0;
};

// Normaliza tanto una ficha de Open Food Facts como un producto escrito a mano.
function normalizar(p = {}, codigo = '') {
  const n = p.nutriments || {};
  const racion = Number(p.serving_quantity);
  const porcion = Number.isFinite(racion) && racion > 0 ? redondear(racion) : 100;
  const nombre = [p.product_name_es, p.product_name, p.generic_name,
    p.abbreviated_product_name, p.product_name_en]
    .map(x => String(x || '').trim()).find(Boolean) || '';

  return {
    codigo,
    nombre,
    marca: String(p.brands || '').trim(),
    kcal: redondear(n['energy-kcal_100g']),
    prot: redondear(n.proteins_100g),
    carbs: redondear(n.carbohydrates_100g),
    grasa: redondear(n.fat_100g),
    fibra: redondear(n.fiber_100g),
    azucares: redondear(n.sugars_100g),
    saturada: redondear(n['saturated-fat_100g']),
    sal: redondear(n.salt_100g),
    micros100: leerMicros(n),
    porcion,
    cantidad: String(p.quantity || '').trim(),
    ingredientes: String(p.ingredients_text || '').trim(),
    alergenos: String(p.allergens || '').trim(),
    trazas: String(p.traces || '').trim(),
    imagen: String(p.image_front_small_url || ''),
    completa: Number(p.completeness) || 0,
    sinDatos: String(p.nutrition_data || '') !== 'on' && !n['energy-kcal_100g'],
    fuente: 'Open Food Facts',
    url: `https://world.openfoodfacts.org/product/${encodeURIComponent(codigo)}`,
  };
}

// Consulta el producto. Solo viaja el código de barras; se guarda en caché.
// `soloCache` permite rellenar la ficha sin red (útil al abrir el historial).
export async function buscarAlimento(codigo, { soloCache = false } = {}) {
  const limpio = limpiarCodigo(codigo);
  if (!limpio) return null;

  const cache = leerJSON(CLAVE_CACHE_ESCANER, {});
  const entrada = cache[limpio];
  const ahora = Date.now();
  const sirve = entrada?.producto && (entrada.manual || ahora - (entrada.fecha || 0) < TTL_CACHE);
  if (sirve) return entrada.producto;
  if (soloCache) return entrada?.producto || null;

  try {
    const url = `${API_BASE}/${encodeURIComponent(limpio)}?fields=${CAMPOS}&cc=es&lc=es`;
    const respuesta = await fetch(url, { cache: 'no-store' });
    if (!respuesta || !respuesta.ok) return entrada?.producto || null;

    const datos = await respuesta.json();
    if (!datos || datos.status !== 'success' || !datos.product) return entrada?.producto || null;

    const producto = normalizar(datos.product, limpio);
    cache[limpio] = { producto, fecha: ahora };
    podarCache(cache);
    escribirJSON(CLAVE_CACHE_ESCANER, cache);
    anadirHistorial(producto);
    return producto;
  } catch (_) {
    return entrada?.producto || null;
  }
}

// Crea un producto cuando el código no está en Open Food Facts o hay que corregirlo.
export function productoManual(datos = {}) {
  const codigo = limpiarCodigo(datos.codigo) || `man${Date.now()}`;
  return {
    codigo,
    nombre: String(datos.nombre || '').trim() || 'Producto sin nombre',
    marca: String(datos.marca || '').trim(),
    kcal: redondear(datos.kcal),
    prot: redondear(datos.prot),
    carbs: redondear(datos.carbs),
    grasa: redondear(datos.grasa),
    fibra: redondear(datos.fibra),
    azucares: redondear(datos.azucares),
    saturada: redondear(datos.saturada),
    sal: redondear(datos.sal),
    micros100: leerMicros({}, datos.micros100 || {}),
    porcion: Math.max(1, redondear(datos.porcion) || 100),
    ingredientes: String(datos.ingredientes || '').trim(),
    alergenos: String(datos.alergenos || '').trim(),
    trazas: String(datos.trazas || '').trim(),
    imagen: '',
    completa: 1,
    sinDatos: false,
    fuente: 'Mis productos',
    url: '',
    manual: true,
  };
}

// Guarda un producto propio en la caché y en el historial, sin enviarlo a ningún servidor.
export function guardarProductoLocal(producto) {
  const limpio = limpiarCodigo(producto?.codigo);
  if (!limpio) return producto;
  const final = { ...producto, codigo: limpio, manual: true, fuente: producto.fuente || 'Mis productos' };
  const cache = leerJSON(CLAVE_CACHE_ESCANER, {});
  cache[limpio] = { producto: final, fecha: Date.now(), manual: true };
  podarCache(cache);
  escribirJSON(CLAVE_CACHE_ESCANER, cache);
  anadirHistorial(final);
  return final;
}

// Enlace público a la ficha del producto (útil como respaldo manual).
export function urlProducto(codigo) {
  return `https://world.openfoodfacts.org/product/${encodeURIComponent(limpiarCodigo(codigo))}`;
}
