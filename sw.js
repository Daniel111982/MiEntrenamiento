// Service worker: guarda la app en caché para que funcione sin conexión.
// Fase J (2.56), caché por capas: se precarga solo el NÚCLEO (antes
// 16,7 MiB atómicos en cada actualización; el catálogo HSN era el 65 %).
// Los catálogos pesados (HSN en piezas, alimentos naturales, recetas,
// imágenes anatómicas) se descargan al abrir su pantalla y quedan en la
// caché runtime, que se CONSERVA entre versiones: lo ya usado sigue
// funcionando sin conexión y actualizar ya no re-descarga todo.
// El núcleo de una versión nueva se prepara completo antes de activarse.
// Si falla algún archivo del núcleo, se descarta y sigue la anterior.
// La activación no sustituye a la app que está en uso sin que la persona lo
// acepte: se avisa a las ventanas y ellas piden skipWaiting al pulsar.
const VERSION = 'dantal-v10.121';
const PREFIJO = 'dantal-';
const RUNTIME = 'dantal-runtime-v1'; // catálogos diferidos ya descargados
const ESPERA_RED = 1800; // ms: si la red tarda, se sirve la copia local
const ARCHIVOS = [
  './', './index.html', './css/estilos.css', './manifest.webmanifest',
  // version-manifest.json no se precarga: el fetch lo pide siempre a red.
  './js/app.js', './js/carga-diferida.js', './js/hsn-catalogo.js', './js/ejercicios.js', './js/generador.js', './js/stats.js', './js/ayudas.js', './js/tecnica.js',
  './js/marca.js', './js/alimentos.js', './js/technogym.js', './js/videos.js', './js/ia.js', './js/incidencias.js', './js/asistente.js', './js/salud.js', './js/ciencia.js',
  './js/gifs.js', './js/verificacion-medios.js', './js/ejercicios-ampliacion.js', './js/medios-propios-ids.js', './js/cuerpo-real.js',
  './js/coach.js', './js/contexto-ia.js', './js/llm.js', './js/avatares.js', './js/carrera.js', './js/beta.js', './js/nube.js',
  './js/logros.js', './js/informe.js', './js/informe-nutricion.js', './js/menu.js', './js/escaner.js', './js/planificador.js', './js/rgpd.js', './js/graficos.js',
  './js/plan-comidas.js', './js/catalogo-idb.js', './js/dieta.js', './js/ver-mas.js', './js/iconos.js',
  './js/suplementos.js', './js/suplementos-idb.js', './js/suplementos-ui.js', './js/escaner-identidad.js', 
  './js/foto-comida.js', './js/calculadoras.js', './js/evolucion.js', './js/adaptacion.js',
  // icono.ico (favicon, 24 KiB) e icono-512.png (30 KiB) fuera de la
  // precarga: se piden a red y quedan en caché al primer uso; el
  // núcleo queda bajo el presupuesto de 3 MiB tras los pasos propios
  // de la tanda 7 resto (7G-1).
  './icons/icono.svg', './icons/icono-192.png',
  './icons/cuerpo-frente.webp', './icons/cuerpo-espalda.webp',
];

function avisar(mensaje) {
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(windows => windows.forEach(w => w.postMessage(mensaje)));
}

// Precarga atómica del núcleo: solo se publica la versión si TODOS entran.
async function prepararCache() {
  const c = await caches.open(VERSION);
  const resultados = await Promise.all(ARCHIVOS.map(async ruta => {
    const res = await fetch(new Request(ruta, { cache: 'no-store' }));
    if (!res || !res.ok || res.type === 'opaque') throw new Error(`No se pudo preparar ${ruta}`);
    await c.put(ruta, res.clone());
  }));
  if (resultados.length !== ARCHIVOS.length) throw new Error('Precarga incompleta');
  const claves = await c.keys();
  if (claves.length < ARCHIVOS.length) {
    await caches.delete(VERSION);
    throw new Error('Precarga incompleta');
  }
}

self.addEventListener('install', e => {
  e.waitUntil(prepararCache()
    .catch(err => caches.delete(VERSION).then(() => { throw err; })) // conserva la anterior
    .then(async () => {
      // Instalación inicial: no hay nadie usando la versión anterior.
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      if (!self.registration.active || !windows.length) await self.skipWaiting();
      else await avisar({ type: 'dantal:update-disponible', version: VERSION });
    }));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const claves = await caches.keys();
    // Nunca toca cachés de otras apps ni datos ajenos a DanTal.
    await Promise.all(claves.filter(k => k.startsWith(PREFIJO) && k !== VERSION && k !== RUNTIME).map(k => caches.delete(k)));
    await self.clients.claim();
    await avisar({ type: 'dantal:actualizado', version: VERSION });
  })());
});

// La página pide la activación solo después de que la persona haya aceptado.
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'dantal:actualizar') e.waitUntil(self.skipWaiting());
});

async function conPlazo(peticion, ms) {
  const control = new AbortController();
  const t = setTimeout(() => control.abort(), ms);
  try {
    return await fetch(peticion, { cache: 'no-store', signal: control.signal });
  } finally {
    clearTimeout(t);
  }
}

// Catálogos diferidos: viven en la caché runtime, no en la del núcleo.
const DIFERIDO = /(\/(hsn\/parte-\d+|alimentos-naturales|alimentos-importados|recetas-catalogo|recetas-biomusclelab|medios-locales)\.js$|\/assets\/medios-dantal\/[^/]+\.webp$)/;

// Medios propios: en el repo van como texto (.webp.b64, la vía de
// publicación no admite binarios sueltos); aquí se decodifican y se
// sirven como imagen, quedando la copia decodificada en runtime.
async function responderMedio(request, url) {
  const clave = new Request(url.href, { method: 'GET' });
  const runtime = await caches.open(RUNTIME);
  const guardado = await runtime.match(clave, { ignoreSearch: true });
  if (guardado) return guardado;
  try {
    const res = await fetch(url.pathname + '.b64', { cache: 'no-store' });
    if (!res || !res.ok) return new Response('', { status: 404, statusText: 'Medio no encontrado' });
    const binario = atob((await res.text()).trim());
    const bytes = new Uint8Array(binario.length);
    for (let i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i);
    const imagen = new Response(bytes, { headers: { 'Content-Type': 'image/webp' } });
    await runtime.put(clave, imagen.clone());
    return imagen;
  } catch {
    return new Response('', { status: 503, statusText: 'DanTal sin conexión' });
  }
}

async function responder(request) {
  const url = new URL(request.url);
  if (/\/assets\/medios-dantal\/[^/]+\.webp$/.test(url.pathname)) return responderMedio(request, url);
  const clave = new Request(url.href, { method: 'GET' }); // sin ?v= para reutilizar la copia
  const diferido = DIFERIDO.test(url.pathname);
  try {
    const res = await conPlazo(request, ESPERA_RED);
    if (res && res.ok && res.type === 'basic') {
      const copia = res.clone();
      const c = await caches.open(diferido ? RUNTIME : VERSION);
      await c.put(clave, copia);
    }
    return res;
  } catch {
    // Red caída o lenta: se sirve lo guardado (núcleo o catálogo ya
    // descargado). Nunca un error de red como error de datos, y la
    // navegación local sigue funcionando. Si el catálogo diferido aún
    // no se descargó, la app recibe el 503 y lo dice con honestidad.
    const nucleo = await caches.open(VERSION);
    const runtime = await caches.open(RUNTIME);
    const local = await nucleo.match(clave, { ignoreSearch: true })
      || await runtime.match(clave, { ignoreSearch: true })
      || (diferido ? null : await nucleo.match('./index.html'));
    return local || new Response('', { status: 503, statusText: 'DanTal sin conexión' });
  }
}

self.addEventListener('fetch', e => {
  const request = e.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // API y recursos externos: los gestiona la app
  if (url.pathname.endsWith('/sw.js')) return;      // el SW se actualiza siempre desde la red
  if (url.pathname.endsWith('/version-manifest.json')) return; // manifiesto de versiones: siempre red
  e.respondWith(responder(request));
});

// Al pulsar un recordatorio, abre la app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(ws => ws[0] ? ws[0].focus() : self.clients.openWindow('./')));
});
