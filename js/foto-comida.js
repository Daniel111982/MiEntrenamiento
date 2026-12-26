// Análisis nutricional de comidas por fotografía (FASE 8).
//
// Límites deliberados de este módulo:
// - La cámara solo se abre cuando la persona pulsa el botón. La imagen vive
// en memoria (blob + object URL) y se libera al descartar, cancelar,
// reemplazar, cerrar o guardar. Nunca se escribe en localStorage/IndexedDB.
// - El análisis con IA solo se ejecuta tras marcar la autorización. La imagen
// se envía como base64 ({ dataUrl }) al proveedor propio configurado
// y, solo si este falla, a la IA del servidor (coach-ia, modo visión). Este
// módulo NO simula un análisis, NO inventa alimentos ni cantidades y NO guarda
// la imagen. Si la IA falla o no está disponible, permite identificar los
// alimentos a mano sin perder el borrador.
// - Todos los cálculos salen de alimentos.js: macrosDe, macrosEntrada,
// microsEntrada, sumarMacros, sumarMicros y aporteNutricional (clasificación
// de lo declarado, sin calcular).
import {
  COMIDAS, alimentoPorId, buscarAlimentos, macrosDe, macrosEntrada,
  microsEntrada, sumarMacros, sumarMicros,
} from './alimentos.js';
import { aporteNutricional } from './informe-nutricion.js';
import { ico } from './iconos.js';

export const MAX_BYTES = 12 * 1024 * 1024;
export const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_LADO = 1400;
const CALIDAD = 0.82;
// La Edge Function valida un máximo de 1.000.000 caracteres base64. Se deja
// margen para que la imagen siempre pase la validación del servidor.
const LIMITE_BASE64 = 980000;
const MACROS = [
  ['kcal', 'Energía', 'kcal'], ['prot', 'Proteínas', 'g'], ['carbs', 'Hidratos', 'g'],
  ['grasa', 'Grasas', 'g'], ['fibra', 'Fibra', 'g'],
];
const CONFIANZAS = [
  ['alta', 'Alta · alimento reconocible'],
  ['probable', 'Probable · hipótesis visual'],
  ['desconocido', 'No verificable'],
];
const CANTIDADES = [
  ['estimada', 'Cantidad estimada'],
  ['confirmada', 'Cantidad confirmada por ti'],
];
const PORCIONES = [50, 100, 150, 200];

const texto = v => String(v ?? '').trim();
const numero = v => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};
const etiquetaMacro = k => MACROS.find(m => m[0] === k)?.[1] || k;

export function crearAnalisisId() {
  return `foto-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

// ---------------------------------------------------------------------
// Validación y preparación temporal de la imagen (sin persistencia)
// ---------------------------------------------------------------------
export function validarImagen(file) {
  if (!file) return { ok: false, error: 'No se ha seleccionado ninguna imagen.' };
  const tipo = String(file.type || '').toLowerCase();
  if (!tipo.startsWith('image/') || !TIPOS_PERMITIDOS.includes(tipo)) {
    return { ok: false, error: 'Formato no admitido. Usa una imagen JPG, PNG o WebP.' };
  }
  if (!Number(file.size)) return { ok: false, error: 'La imagen está vacía.' };
  if (Number(file.size) > MAX_BYTES) {
    return { ok: false, error: `La imagen es demasiado grande (${Math.ceil(file.size / 1048576)} MB). El límite es 12 MB.` };
  }
  return { ok: true };
}

function imageBitmapALienzo(bitmap, lado = MAX_LADO) {
  const escala = Math.min(1, lado / Math.max(bitmap.width || 1, bitmap.height || 1));
  const w = Math.max(1, Math.round((bitmap.width || 1) * escala));
  const h = Math.max(1, Math.round((bitmap.height || 1) * escala));
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  return canvas;
}

function canvasABlob(canvas, calidad = CALIDAD) {
  return new Promise((resolve, reject) => {
    if (canvas.toBlob) {
      canvas.toBlob(b => b ? resolve(b) : reject(new Error('No se pudo comprimir la imagen.')), 'image/jpeg', calidad);
    } else {
      try {
        const data = canvas.toDataURL('image/jpeg', calidad);
        const bin = atob(data.split(',')[1]);
        const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
        resolve(new Blob([bytes], { type: 'image/jpeg' }));
      } catch (e) { reject(e); }
    }
  });
}

async function bitmapDesdeArchivo(file) {
  if (typeof createImageBitmap === 'function') return createImageBitmap(file);
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Convierte un Blob a base64 (base64) usando FileReader.
function blobADataUrl(blob) {
  return new Promise((resolve, reject) => {
    if (!blob || !(blob instanceof Blob) || blob.size === 0) {
      reject(new Error('No hay una imagen válida para convertir.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string' && /^data:image\/[a-z+.-]+;base64,/.test(result)) {
        resolve(result);
      } else {
        reject(new Error('No se pudo preparar la imagen.'));
      }
    };
    reader.onerror = () => reject(new Error('No se pudo leer la imagen.'));
    reader.readAsDataURL(blob);
  });
}

// Fallback: convierte una object URL (blob:...) a base64 vía fetch + FileReader.
async function objectUrlADataUrl(objectUrl) {
  if (!objectUrl || typeof objectUrl !== 'string' || !objectUrl.startsWith('blob:')) {
    throw new Error('La dirección temporal de la imagen no es válida.');
  }
  const resp = await fetch(objectUrl);
  if (!resp.ok) throw new Error('No se pudo leer la imagen temporal.');
  const blob = await resp.blob();
  if (!blob || !(blob instanceof Blob) || blob.size === 0) {
    throw new Error('La imagen temporal está vacía.');
  }
  return blobADataUrl(blob);
}

function longitudBase64(dataUrl) {
  const i = String(dataUrl || '').indexOf(',');
  return i >= 0 ? String(dataUrl).length - i - 1 : 0;
}

// Genera una base64 JPEG que cumple el límite de la Edge Function. Si la
// compresión inicial se pasa del límite, recompone la imagen con menos lado y
// calidad en lugar de enviar algo que el servidor rechazaría.
async function dataUrlParaIA(blob) {
  let dataUrl = await blobADataUrl(blob);
  if (longitudBase64(dataUrl) <= LIMITE_BASE64) return dataUrl;

  const intentos = [
    { lado: 1200, calidad: 0.75 },
    { lado: 1000, calidad: 0.66 },
    { lado: 820, calidad: 0.55 },
  ];
  let bitmap = null;
  try {
    bitmap = await bitmapDesdeArchivo(blob);
    for (const intento of intentos) {
      const reducido = await canvasABlob(imageBitmapALienzo(bitmap, intento.lado), intento.calidad);
      const candidato = await blobADataUrl(reducido);
      if (longitudBase64(candidato) <= LIMITE_BASE64) return candidato;
    }
  } catch (_) {
    // Si no se puede recomprimir, se devuelve la mejor opción disponible y la
    // validación posterior dará un mensaje claro.
  } finally {
    if (bitmap?.close) bitmap.close();
  }
  return dataUrl;
}

// Devuelve un blob comprimido y una object URL. El llamador es responsable de
// llamar a liberarImagen() con el resultado.
export async function prepararImagen(file, origen = 'galería') {
  const valida = validarImagen(file);
  if (!valida.ok) throw new Error(valida.error);
  const bitmap = await bitmapDesdeArchivo(file);
  try {
    const blob = await canvasABlob(imageBitmapALienzo(bitmap));
    return {
      blob, url: URL.createObjectURL(blob), bytes: blob.size,
      nombre: texto(file.name) || 'foto-comida', origen,
    };
  } finally {
    if (bitmap.close) bitmap.close();
  }
}

export async function capturarDeVideo(video, origen = 'cámara') {
  if (!video || !video.videoWidth || !video.videoHeight) throw new Error('La cámara aún no ha entregado una imagen. Inténtalo de nuevo.');
  const canvas = document.createElement('canvas');
  const escala = Math.min(1, MAX_LADO / Math.max(video.videoWidth, video.videoHeight));
  canvas.width = Math.max(1, Math.round(video.videoWidth * escala));
  canvas.height = Math.max(1, Math.round(video.videoHeight * escala));
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const blob = await canvasABlob(canvas);
  return { blob, url: URL.createObjectURL(blob), bytes: blob.size, nombre: 'foto-camara.jpg', origen };
}

export function liberarImagen(foto) {
  if (foto?.url) {
    try { URL.revokeObjectURL(foto.url); } catch (_) { /* nada */ }
  }
}

export function mensajeErrorCamara(err) {
  const nombre = String(err?.name || err?.message || '');
  if (/NotAllowedError|PermissionDeniedError|SecurityError/i.test(nombre)) {
    return 'Permiso de cámara denegado. Puedes elegir una foto de la galería o revisar los permisos del navegador.';
  }
  if (/NotFoundError|DevicesNotFoundError|OverconstrainedError/i.test(nombre)) {
    return 'No hay una cámara disponible en este dispositivo. Puedes usar la galería.';
  }
  if (/NotReadableError|TrackStartError|AbortError/i.test(nombre)) {
    return 'La cámara está ocupada o no se ha podido iniciar. Ciérrala en otra app e inténtalo de nuevo.';
  }
  return 'No se ha podido abrir la cámara. Puedes elegir una foto de la galería.';
}

// ---------------------------------------------------------------------
// Cálculo: exclusivamente con alimentos.js
// ---------------------------------------------------------------------
export function snapshotDe(alimento) {
  const out = {};
  for (const k of ['kcal', 'prot', 'carbs', 'grasa', 'fibra', 'azucares', 'saturada', 'sal', 'sodio']) {
    const v = Number(alimento?.[k]);
    if (alimento && k in alimento && alimento[k] != null && Number.isFinite(v)) out[k] = v;
  }
  return out;
}

// Construye una entrada del Diario autocontenida. Si el alimento no está en
// el catálogo NO se inventa: se devuelve null y se avisa en la interfaz.
export function entradaDe(ingrediente, opciones = {}) {
  const resolver = opciones.resolver || alimentoPorId;
  const alimento = resolver(ingrediente?.alimentoId);
  if (!alimento) return null;
  const gramos = numero(ingrediente?.gramos);
  const macros100 = snapshotDe(alimento);
  return {
    tipoEntrada: 'alimento',
    analisisId: opciones.analisisId || '',
    id: alimento.id,
    alimentoId: alimento.id,
    nombre: texto(ingrediente?.nombre) || alimento.nombre,
    gramos,
    marca: texto(alimento.marca),
    ean: texto(alimento.ean),
    fuente: texto(alimento.fuente || alimento.origen || 'catálogo DANTAL'),
    origen: 'analisis_fotografico',
    confianzaIdentificacion: CONFIANZAS.some(c => c[0] === ingrediente?.confianza) ? ingrediente.confianza : 'alta',
    cantidadTipo: CANTIDADES.some(c => c[0] === ingrediente?.cantidadTipo) ? ingrediente.cantidadTipo : (gramos ? 'confirmada' : 'estimada'),
    preparacion: texto(opciones.preparacion),
    ingredientesOcultos: texto(opciones.ingredientesOcultos),
    macros100,
    micros100: { ...(alimento.micros100 || {}) },
    snapshot: {
      porGramos: gramos,
      declaradoEn: texto(alimento.fuente || alimento.origen || 'catálogo DANTAL'),
      macros: macrosDe(macros100, gramos),
      micros: microsEntrada({ macros100, micros100: { ...(alimento.micros100 || {}) }, gramos }),
    },
  };
}

// Suma solo nutrientes declarados. Los ausentes se listan como no disponibles
// y se muestran como «—» en la interfaz: nunca se presentan como cero.
export function totalesDe(entradas = []) {
  const lista = (entradas || []).filter(Boolean);
  const declaradas = new Set();
  const microDeclarados = new Set();
  for (const e of lista) {
    for (const k of aporteNutricional(e).macros) declaradas.add(k);
    for (const k of Object.keys(e.macros100 || {})) {
      if (Number.isFinite(Number(e.macros100[k]))) declaradas.add(k);
    }
    for (const k of Object.keys(e.micros100 || {})) {
      if (Number.isFinite(Number(e.micros100[k]))) microDeclarados.add(k);
    }
  }
  const macros = {};
  for (const [k] of MACROS) {
    const partes = lista.filter(e => k in (e.macros100 || {})).map(e => macrosDe(e.macros100, e.gramos));
    if (partes.length) macros[k] = sumarMacros(partes)[k];
  }
  const microsall = lista.filter(e => Object.keys(e.micros100 || {}).length).map(microsEntrada);
  const micros = sumarMicros(microsall);
  const noDisponible = MACROS.filter(([k]) => !declaradas.has(k)).map(([k, nombre]) => nombre);
  const estados = lista.map(aporteNutricional).map(a => a.estado);
  return {
    macros, micros, noDisponible,
    estado: !lista.length ? 'desconocido'
      : estados.includes('desconocido') ? 'desconocido'
        : estados.includes('parcial') || noDisponible.length ? 'parcial' : 'conocido',
  };
}

// ---------------------------------------------------------------------
// Interfaz
// ---------------------------------------------------------------------
let api = null;
let ui = null;
let delegado = false;

function esc(s) { return api?.esc ? api.esc(s) : texto(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const fmtDec = v => api?.fmtDec ? api.fmtDec(v) : String(v ?? '');
const fmtNum = v => api?.fmtNum ? api.fmtNum(v) : String(Math.round(Number(v) || 0));

function filaVacia() {
  return { alimentoId: '', nombre: '', gramos: '', confianza: 'alta', cantidadTipo: 'confirmada' };
}

function limpiar(recoger = true) {
  if (!ui) return;
  if (ui.stream) {
    try { ui.stream.getTracks().forEach(t => t.stop()); } catch (_) { /* nada */ }
    ui.stream = null;
  }
  if (ui.foto) { liberarImagen(ui.foto); ui.foto = null; }
  ui.video = null;
  if (recoger) ui = null;
}

function cerrar() {
  const avisar = ui?.error;
  limpiar();
  try { api?.cerrarModal?.(); } catch (_) { /* nada */ }
  return avisar;
}

function opcionesComida(seleccionada) {
  return Object.entries(COMIDAS).map(([k, c]) =>
    `<option value="${esc(k)}"${k === seleccionada ? ' selected' : ''}>${esc(c.icono)} ${esc(c.nombre)}</option>`).join('');
}

function catalogoDatalist() {
  let lista = [];
  try { lista = api?.buscarAlimentos?.('') || []; } catch (_) { /* nada */ }
  return `<datalist id="fcCatalogo">${lista.slice(0, 120).map(a =>
    `<option value="${esc(a.nombre)}"></option>`).join('')}</datalist>`;
}

function filaHTML(ing, idx) {
  return `<div class="fc-ing" data-fc-ing data-i="${idx}">
    <div class="fila"><b>Ingrediente ${idx + 1}</b>
      <button type="button" class="icono peq" data-fc-a="quitarIng" data-i="${idx}" title="Quitar este ingrediente">${ico('papelera')}</button>
    </div>
    <label>Alimento
      <input name="nombre" list="fcCatalogo" autocomplete="off" placeholder="Escribe para buscar en el catálogo" value="${esc(ing.nombre)}">
      <input type="hidden" name="alimentoId" value="${esc(ing.alimentoId)}">
    </label>
    <label>Gramos
      <input type="number" name="gramos" min="0" step="1" inputmode="numeric" placeholder="Sin estimar" value="${esc(ing.gramos)}">
    </label>
    <div class="fc-porciones">${PORCIONES.map(g =>
      `<button type="button" class="chip" data-fc-a="porcion" data-i="${idx}" data-g="${g}">${g} g</button>`).join('')}
      <small class="tenue">porción orientativa</small>
    </div>
    <label>Confianza
      <select name="confianza">${CONFIANZAS.map(([v, t]) =>
        `<option value="${v}"${v === ing.confianza ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
    </label>
    <label>Cantidad
      <select name="cantidadTipo">${CANTIDADES.map(([v, t]) =>
        `<option value="${v}"${v === ing.cantidadTipo ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
    </label>
    <p class="tenue fc-resolver" hidden>Alimento no encontrado en el catálogo: no se inventarán nutrientes.</p>
  </div>`;
}

function renderPaso() {
  if (!ui || !api) return;
  const error = ui.error ? `<p class="aviso">${ico('aviso')} ${esc(ui.error)}</p>` : '';
  const acciones = (extra = '') => `<div class="botones fc-acciones">${extra}</div>`;

  if (ui.paso === 'elegir') {
    api.modal(`<h2>${ico('camara')} Cámara mágica</h2>
      <p><b>Foto al plato y te estima las calorías</b> y los macros. Después revisas y corriges los alimentos y los gramos: nada se apunta en el Diario hasta que tú lo confirmas.</p>
      <p class="tenue">La imagen se procesa solo mientras dura el análisis: no se guarda en la app, no se sincroniza y se descarta al cancelar. La cámara se abre únicamente cuando pulsas el botón.</p>
      ${error}
      ${acciones(`
        <button class="btn" data-fc-a="camara">${ico('camara')} Abrir cámara</button>
        <label class="btn sec" for="fcArchivo">${ico('imagen')} Elegir de la galería</label>
        <button class="btn sec" data-fc-a="cancelar">Cancelar</button>`)}
      <input id="fcArchivo" class="fc-oculto" type="file" data-fc-archivo accept="image/jpeg,image/png,image/webp,image/*">
      <p class="tenue">JPG, PNG o WebP · máximo 12 MB · se reduce a 1400 px para conservar detalle sin almacenarla.</p>`);
    return;
  }

  if (ui.paso === 'camara') {
    api.modal(`<h2> Tomar la foto</h2>
      <video id="fcVideo" class="fc-video" autoplay muted playsinline></video>
      ${error}
      ${acciones(`
        <button class="btn" data-fc-a="capturar"> Capturar</button>
        <button class="btn sec" data-fc-a="repetir">Repetir / elegir otra</button>
        <button class="btn sec" data-fc-a="cancelar">Cancelar</button>`)}`);
    return;
  }

  if (ui.paso === 'preview') {
    const enLinea = navigator.onLine !== false;
    api.modal(`<h2>Previsualización</h2>
      <img class="fc-preview" src="${esc(ui.foto?.url || '')}" alt="Foto de la comida seleccionada">
      <p class="tenue">${esc(ui.foto?.origen || '')} · ${fmtNum(ui.foto?.bytes || 0)} bytes tras comprimir · solo en memoria.</p>
      <label class="fc-consent"><input type="checkbox" data-fc-a="consentir"${ui.consentido ? ' checked' : ''}>
        Autorizo enviar esta imagen a un servicio externo de IA para analizarla.</label>
      <p class="tenue">El análisis con IA estima los alimentos visibles y los gramos; después podrás corregirlos. Los totales se calculan con el catálogo y el motor de la app, no con la estimación de la IA.</p>
      ${enLinea ? '' : '<p class="aviso"> Sin conexión: el análisis con IA requiere red. Puedes identificar los alimentos a mano sin perder la foto todavía.</p>'}
      ${ui.consentido ? '' : '<p class="tenue">Sin marcar la autorización no se envía nada: el botón de analizar queda apagado y puedes registrar los alimentos a mano.</p>'}
      ${error}
      ${acciones(`
        <button class="btn" data-fc-a="analizar"${ui.consentido && enLinea && !ui.analizando ? '' : ' disabled'}>${ui.analizando ? 'Analizando tu plato…' : 'Analizar con IA'}</button>
        <button class="btn sec" data-fc-a="manual"${ui.analizando ? ' disabled' : ''}>Registrar los alimentos a mano</button>
        <button class="btn sec" data-fc-a="repetir"${ui.analizando ? ' disabled' : ''}>Repetir foto</button>
        <button class="btn sec" data-fc-a="cancelar"${ui.analizando ? ' disabled' : ''}>Descartar y volver al Diario</button>`)}`);
    return;
  }

  if (ui.paso === 'editar') {
    if (!ui.borrador.ingredientes.length) ui.borrador.ingredientes.push(filaVacia());
    api.modal(`<h2>Revisa y corrige antes de guardar</h2>
      <p class="tenue">La IA ha hecho una estimación visual. Revisa los alimentos, corrige los gramos y añade los ingredientes ocultos que conozcas. Los nutrientes salen del catálogo; el Diario no se modifica hasta confirmar.</p>
      ${error}
      <form id="formFotoComida" class="fc-form">
        <label>Comida <select name="comida">${opcionesComida(ui.borrador.comida)}</select></label>
        ${catalogoDatalist()}
        <div id="fcIngredientes">${ui.borrador.ingredientes.map(filaHTML).join('')}</div>
        <button type="button" class="btn sec" data-fc-a="aniadirIng">＋ Añadir ingrediente</button>
        <label>Preparación aparente / corregida
          <input name="preparacion" maxlength="120" placeholder="Ej.: a la plancha, sin salsa" value="${esc(ui.borrador.preparacion)}">
        </label>
        <label>Ingredientes no visibles o difíciles de distinguir
          <input name="ocultos" maxlength="160" placeholder="Ej.: aceite de oliva, sal" value="${esc(ui.borrador.ocultos)}">
        </label>
        <div id="fcTotales"></div>
        <div class="botones fc-acciones">
          <button type="submit" class="btn"${ui.guardado ? ' disabled' : ''}>Confirmar y guardar en el Diario</button>
          <button type="button" class="btn sec" data-fc-a="cancelar">Cancelar (no guarda)</button>
        </div>
      </form>`);
    actualizarTotales();
  }
}

function leerFormulario() {
  const form = document.getElementById('formFotoComida');
  if (!form || !ui) return;
  ui.borrador.comida = form.querySelector('[name="comida"]')?.value || '';
  ui.borrador.preparacion = form.querySelector('[name="preparacion"]')?.value || '';
  ui.borrador.ocultos = form.querySelector('[name="ocultos"]')?.value || '';
  ui.borrador.ingredientes = [...form.querySelectorAll('[data-fc-ing]')].map(row => ({
    alimentoId: row.querySelector('[name="alimentoId"]')?.value || '',
    nombre: row.querySelector('[name="nombre"]')?.value || '',
    gramos: row.querySelector('[name="gramos"]')?.value || '',
    confianza: row.querySelector('[name="confianza"]')?.value || 'alta',
    cantidadTipo: row.querySelector('[name="cantidadTipo"]')?.value || 'confirmada',
  }));
}

function resolverNombre(nombre) {
  const q = texto(nombre).toLowerCase();
  if (!q) return null;
  let lista = [];
  try { lista = api?.buscarAlimentos?.(q) || []; } catch (_) { /* nada */ }
  return lista.find(a => texto(a.nombre).toLowerCase() === q)
    || lista.find(a => texto(a.nombre).toLowerCase().startsWith(q))
    || null;
}

function entradasDelBorrador() {
  return ui.borrador.ingredientes.map(ing => entradaDe(ing, {
    analisisId: ui.analisisId,
    resolver: id => id ? api.alimentoPorId?.(id) : null,
    preparacion: ui.borrador.preparacion,
    ingredientesOcultos: ui.borrador.ocultos,
  })).filter(e => e && numero(e.gramos));
}

function actualizarTotales() {
  const panel = document.getElementById('fcTotales');
  if (!panel || !ui) return;
  const entradas = entradasDelBorrador();
  const totales = totalesDe(entradas);
  const avisos = [];
  if (ui.borrador.ingredientes.some(i => !i.alimentoId && texto(i.nombre))) {
    avisos.push('Hay alimentos escritos que no se han encontrado en el catálogo: no se inventarán nutrientes para ellos.');
  }
  if (ui.borrador.ingredientes.some(i => i.alimentoId && !numero(i.gramos))) {
    avisos.push('Falta indicar gramos en algún alimento. Elige una porción orientativa o escribe el peso; no se contará como cero.');
  }
  const macrosHTML = MACROS.map(([k, nombre, uni]) => {
    const valor = totales.macros[k];
    return `<span class="fc-macro"><small>${esc(nombre)}</small><b>${valor == null ? '—' : fmtDec(valor)} ${uni}</b></span>`;
  }).join('');
  const microsHTML = Object.entries(totales.micros).filter(([, v]) => Number.isFinite(v))
    .map(([k, v]) => `<span class="fc-macro"><small>${esc(k)}</small><b>${fmtDec(v)}</b></span>`).join('');
  panel.innerHTML = `<h3>Totales calculados con el motor de la app</h3>
 <div class="fc-totales">${macrosHTML}</div>
 ${microsHTML ? `<div class="fc-totales fc-micros">${microsHTML}</div>` : ''}
 ${totales.noDisponible.length ? `<p class="tenue">Datos no disponibles: ${esc(totales.noDisponible.join(', '))}. No se han contado como cero.</p>` : ''}
 ${avisos.length ? `<p class="aviso">${ico('aviso')} ${avisos.map(esc).join(' ')}</p>` : ''}`;
}

async function iniciarCamara() {
  if (!ui || ui.paso !== 'camara') return;
  if (!navigator.mediaDevices?.getUserMedia) {
    ui.error = 'Este navegador no ofrece acceso a la cámara. Puedes elegir una foto de la galería.';
    ui.paso = 'elegir'; renderPaso(); return;
  }
  try {
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
    } catch (err) {
      if (/Overconstrained|NotFound|NotReadable/i.test(String(err?.name || ''))) {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      } else {
        throw err;
      }
    }
    if (!ui || ui.paso !== 'camara') { stream.getTracks().forEach(t => t.stop()); return; }
    ui.stream = stream;
    const video = document.getElementById('fcVideo');
    if (!video) { stream.getTracks().forEach(t => t.stop()); return; }
    video.srcObject = stream;
    await video.play();
    // Esperar a que haya imagen real antes de permitir capturar.
    await new Promise(r => {
      if (video.videoWidth > 0 && video.videoHeight > 0) return r();
      let hecho = false;
      const fin = () => { if (hecho) return; hecho = true; clearTimeout(t); r(); };
      video.addEventListener('loadedmetadata', fin, { once: true });
      video.addEventListener('canplay', fin, { once: true });
      const t = setTimeout(fin, 2500);
    });
    if (ui) ui.video = video;
  } catch (err) {
    if (!ui) return;
    ui.error = mensajeErrorCamara(err);
    ui.paso = 'elegir';
    renderPaso();
  }
}

function irAEditar() {
  if (!ui) return;
  ui.error = '';
  ui.sinVision = false;
  if (!ui.borrador.ingredientes.length) ui.borrador.ingredientes.push(filaVacia());
  ui.paso = 'editar';
  renderPaso();
}

async function analizar() {
  if (!ui || !ui.foto || ui.analizando) return;
  if (navigator.onLine === false) {
    ui.error = 'Sin conexión: el análisis con IA requiere red. Puedes identificar los alimentos a mano.';
    renderPaso(); return;
  }
  if (!ui.consentido) {
    ui.error = 'Marca la autorización para enviar la imagen antes de analizarla. Sin marcarla no se ha enviado nada.';
    renderPaso(); return;
  }
  if (typeof api.analizarImagen !== 'function') {
    ui.sinVision = true;
    ui.error = 'El servicio de visión de IA aún no está disponible. Puedes registrar los alimentos a mano.';
    renderPaso(); return;
  }
  ui.analizando = true; ui.error = ''; renderPaso();
  try {
    // Validar que tenemos un blob válido
    if (!ui.foto?.blob || !(ui.foto.blob instanceof Blob) || ui.foto.blob.size === 0) {
      throw new Error('No hay imagen válida para analizar (blob vacío o inválido).');
    }
    const mime = ui.foto.blob.type || 'image/jpeg';
    if (!TIPOS_PERMITIDOS.includes(mime)) {
      throw new Error('Tipo de imagen no admitido para análisis: ' + mime);
    }
    if (ui.foto.blob.size > MAX_BYTES) {
      throw new Error('Imagen demasiado grande para análisis (>12 MB).');
    }

    // Convertir el blob a una base64 válida y dentro del límite del servidor.
    // Método principal: FileReader.readAsDataURL.
    // Fallback: leer la object URL y convertirla a base64.
    let dataUrl;
    try {
      dataUrl = await dataUrlParaIA(ui.foto.blob);
    } catch (e) {
      console.warn('[foto-comida] no se pudo convertir el blob; probando object URL');
      if (ui.foto?.url && ui.foto.url.startsWith('blob:')) {
        dataUrl = await objectUrlADataUrl(ui.foto.url);
      } else {
        throw e;
      }
    }
    // Validación estricta del dataUrl resultante (mismo contrato que coach-ia).
    const mimeMatch = dataUrl.match(/^data:([^;]+);base64,([\s\S]+)$/);
    if (!mimeMatch) {
      throw new Error('No se pudo preparar la imagen en el formato que espera la IA.');
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeMatch[1])) {
      throw new Error('La imagen preparada tiene un formato no admitido: ' + mimeMatch[1]);
    }
    if (mimeMatch[2].length > 1000000) {
      throw new Error('La imagen sigue siendo demasiado grande para la IA. Prueba con otra foto.');
    }
    console.log('[foto-comida] imagen preparada: MIME=' + mimeMatch[1] + ', base64 length=' + mimeMatch[2].length);

    // Contrato único con llm.js: objeto { dataUrl } (no una cadena suelta).
    const resultado = await api.analizarImagen({ dataUrl });
    if (!resultado?.ok || !Array.isArray(resultado.alimentos)) {
      throw new Error(resultado?.error || 'El analizador no ha devuelto una lista de alimentos válida.');
    }

    // Convertir la respuesta de IA al formato interno. Si el alimento existe en
    // el catálogo local se enlaza automáticamente para que el motor nutricional
    // calcule los totales sin obligar a corregir cada fila.
    ui.borrador.ingredientes = resultado.alimentos.map(p => {
      const encontrado = resolverNombre(p.nombre);
      return {
        alimentoId: encontrado?.id || '',
        nombre: encontrado?.nombre || texto(p.nombre),
        gramos: p.gramos && p.gramos > 0 ? String(p.gramos) : '',
        confianza: CONFIANZAS.some(c => c[0] === p.confianza) ? p.confianza : 'probable',
        cantidadTipo: CANTIDADES.some(c => c[0] === p.cantidadTipo) ? p.cantidadTipo : 'estimada',
      };
    });
    if (!ui.borrador.ingredientes.length) {
      ui.borrador.ingredientes.push(filaVacia());
      ui.error = 'La IA no ha reconocido alimentos con claridad. Añádelos a mano o prueba otra foto.';
    }
    // Si la IA sugiere una comida, usarla por defecto
    if (resultado.comida && COMIDAS[resultado.comida] && !ui.borrador.comida) {
      ui.borrador.comida = resultado.comida;
    }

    // Mostrar notas generales si las hay
    if (resultado.notasGenerales) {
      ui.borrador.ocultos = (ui.borrador.ocultos ? ui.borrador.ocultos + '. ' : '') + resultado.notasGenerales;
    }

    ui.analizando = false;
    irAEditar();
  } catch (err) {
    if (ui) ui.analizando = false;
    ui.error = err.message || 'No se ha podido analizar la imagen. Inténtalo de nuevo o registra los alimentos a mano.';
    renderPaso();
  }
}

function guardar() {
  if (!ui || ui.guardado) return;
  leerFormulario();
  const comida = ui.borrador.comida;
  if (!COMIDAS[comida]) { ui.error = 'Elige una comida válida.'; renderPaso(); return; }
  if (!ui.borrador.ingredientes.some(i => i.alimentoId && numero(i.gramos))) {
    ui.error = 'Necesitas al menos un alimento del catálogo con gramos indicados. No se guardan cantidades desconocidas como cero.';
    renderPaso(); return;
  }
  let yaGuardado = false;
  try { yaGuardado = (api.entradasDelDia?.(ui.borrador.fecha) || []).some(e => e.analisisId === ui.analisisId); } catch (_) { /* nada */ }
  if (yaGuardado) {
    ui.guardado = true;
    cerrar();
    api.toast?.('Este análisis ya estaba guardado. No se ha duplicado.');
    return;
  }
  const entradas = entradasDelBorrador().filter(e => numero(e.gramos));
  for (const e of entradas) api.anadirEntrada?.(comida, e, ui.borrador.fecha);
  ui.guardado = true;
  cerrar();
  api.toast?.(`${entradas.length} ${entradas.length === 1 ? 'alimento guardado' : 'alimentos guardados'} en ${COMIDAS[comida].nombre}`);
}

function registrarListeners() {
  if (delegado) return;
  delegado = true;

  document.addEventListener('click', ev => {
    if (!ui) return;
    const b = ev.target.closest('[data-fc-a]');
    if (!b) return;
    const a = b.dataset.fcA;
    if (a === 'consentir') { ui.consentido = b.checked; return; }
    ev.preventDefault();
    const idx = Number(b.dataset.i);
    switch (a) {
      case 'camara':
        ui.error = ''; ui.paso = 'camara'; renderPaso(); iniciarCamara(); break;
      case 'capturar':
        (async () => {
          try {
            const foto = await capturarDeVideo(ui.video);
            if (!ui) { liberarImagen(foto); return; }
            if (ui.foto) liberarImagen(ui.foto);
            ui.foto = foto;
            if (ui.stream) { ui.stream.getTracks().forEach(t => t.stop()); ui.stream = null; }
            ui.error = ''; ui.paso = 'preview'; renderPaso();
          } catch (err) {
            ui.error = err.message || 'No se ha podido capturar la foto. Inténtalo de nuevo.';
            renderPaso();
          }
        })();
        break;
      case 'repetir':
        if (ui.foto) { liberarImagen(ui.foto); ui.foto = null; }
        if (ui.stream) { ui.stream.getTracks().forEach(t => t.stop()); ui.stream = null; }
        ui.error = ''; ui.consentido = false; ui.sinVision = false; ui.paso = 'elegir'; renderPaso(); break;
      case 'descartar':
        cerrar(); api.toast?.('Imagen descartada. No se ha guardado nada.'); break;
      case 'cancelar':
        cerrar(); api.toast?.('Análisis cancelado. No se ha guardado nada.'); break;
      case 'analizar': analizar(); break;
      case 'manual': irAEditar(); break;
      case 'aniadirIng':
        leerFormulario(); ui.borrador.ingredientes.push(filaVacia()); ui.error = ''; renderPaso(); break;
      case 'quitarIng':
        leerFormulario();
        if (ui.borrador.ingredientes.length > 1) ui.borrador.ingredientes.splice(idx, 1);
        else ui.borrador.ingredientes = [filaVacia()];
        renderPaso(); break;
      case 'porcion': {
        leerFormulario();
        const fila = document.querySelectorAll('[data-fc-ing]')[idx];
        const input = fila?.querySelector('[name="gramos"]');
        if (input) {
          input.value = b.dataset.g;
          ui.borrador.ingredientes[idx].gramos = b.dataset.g;
          ui.borrador.ingredientes[idx].cantidadTipo = 'estimada';
          const sel = fila.querySelector('[name="cantidadTipo"]');
          if (sel) sel.value = 'estimada';
          actualizarTotales();
        }
        break;
      }
      case 'recalcular': leerFormulario(); actualizarTotales(); break;
      default: break;
    }
  });

  document.addEventListener('change', async ev => {
    const t = ev.target;
    if (!ui) return;
    if (t.dataset?.fcA === 'consentir') { ui.consentido = t.checked; ui.error = ''; renderPaso(); return; }
    if (t.dataset?.fcArchivo !== undefined && t.files?.[0]) {
      const file = t.files[0];
      t.value = '';
      try {
        const foto = await prepararImagen(file, 'galería');
        if (!ui) { liberarImagen(foto); return; }
        if (ui.foto) liberarImagen(ui.foto);
        ui.foto = foto; ui.error = ''; ui.consentido = false; ui.paso = 'preview'; renderPaso();
      } catch (err) {
        ui.error = err.message || 'No he podido leer esa imagen.';
        if (ui.paso !== 'preview') ui.paso = 'elegir';
        renderPaso();
      }
      return;
    }
    if (t.form?.id === 'formFotoComida') {
      if (t.name === 'nombre') {
        const fila = t.closest('[data-fc-ing]');
        const oculto = fila?.querySelector('[name="alimentoId"]');
        const aviso = fila?.querySelector('.fc-resolver');
        const encontrado = resolverNombre(t.value);
        if (oculto) oculto.value = encontrado?.id || '';
        if (aviso) aviso.hidden = !texto(t.value) || Boolean(encontrado);
      }
      leerFormulario(); actualizarTotales();
    }
  });

  document.addEventListener('input', ev => {
    if (!ui) return;
    if (ev.target.form?.id === 'formFotoComida') { leerFormulario(); actualizarTotales(); }
  });

  document.addEventListener('submit', ev => {
    if (!ui || ev.target.id !== 'formFotoComida') return;
    ev.preventDefault();
    guardar();
  });

  const dialog = document.getElementById('modal');
  dialog?.addEventListener('close', () => { if (ui) limpiar(); });
  dialog?.addEventListener('cancel', () => { if (ui) limpiar(); });
}

export function configurarFotoComidaUI(config = {}) {
  api = config;
  registrarListeners();
  return { abrir: abrirFotoComida };
}

export function abrirFotoComida({ comida = '', fecha = null } = {}) {
  if (!api) return false;
  limpiar();
  const hoy = api.hoy?.();
  ui = {
    paso: 'elegir', foto: null, stream: null, video: null, consentido: false, analizando: false,
    sinVision: false, guardado: false, error: '', analisisId: crearAnalisisId(),
    borrador: {
      comida: COMIDAS[comida] ? comida : '', fecha: fecha || hoy || '',
      ingredientes: [], preparacion: '', ocultos: '',
    },
  };
  renderPaso();
  return true;
}
