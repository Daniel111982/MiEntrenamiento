// Lint del catálogo de ejercicios (fase B, 2.46).
// Uso: node scripts/lint-catalogo.mjs
// Falla (exit 1) si un ejercicio base carece de técnica mínima según su
// familia, usa vocabulario fuera del cerrado o su técnica contradice el
// medio verificado (nombre de archivo del GIF anatómico registrado).
// Las discrepancias conocidas y pendientes de revisión se listan como
// aviso, no como fallo, para que no pasen desapercibidas.
import { readFileSync } from 'node:fs';
import { EJERCICIOS, TECNICA_VOCAB } from '../js/ejercicios.js';
import { SIN_GIF_EN_REPO } from '../js/verificacion-medios.js';

const errores = [];
const avisos = [];

// Discrepancias medio/técnica conocidas, pendientes de la fase D.
const EXCEPCIONES = {
  'gemelos-maquina': 'GIF sentado idéntico al de gemelos-sentado; decidir si es duplicado',
  'ytw': 'GIF con mancuernas tumbado; la ficha es peso corporal en banco inclinado',
  'bulgara': 'GIF con mancuernas; la ficha es peso corporal con banco',
  'plancha': 'GIF power-point (brazo/pierna); la ficha es plancha de antebrazos',
  'triceps-bandas': 'GIF de extensión lateral a una mano; la ficha es bilateral',
  'laterales-bandas': 'GIF front-lateral; la ficha es elevación lateral',
};

const gifsTxt = readFileSync(new URL('../js/gifs.js', import.meta.url), 'utf8');
const gifDe = id => gifsTxt.match(new RegExp(`'${id}': '([^']+)'`))?.[1] || null;

const EQUIPO_POR_IMPLEMENTO = {
  barra: 'barra', 'barra-z': 'barra', mancuernas: 'mancuernas', polea: 'polea',
  maquina: 'maquinas', banda: 'bandas', kettlebell: 'kettlebell',
  'barra-dominadas': 'dominadas', smith: 'maquinas',
};
const PATRONES_CON_AGARRE = ['empuje_h', 'empuje_v', 'tiron_h', 'tiron_v', 'biceps', 'triceps', 'antebrazo'];
const IMPLEMENTOS_CON_AGARRE = ['barra', 'barra-z', 'mancuernas', 'polea', 'banda', 'barra-dominadas', 'kettlebell'];

const base = EJERCICIOS.filter(e => !e.propio && !e.global);
if (base.length !== 161) errores.push(`Se esperaban 161 ejercicios base y hay ${base.length}`);
if (new Set(base.map(e => e.id)).size !== base.length) errores.push('Ids duplicados en el catálogo base');

for (const e of base) {
  const t = e.tecnica;
  const mal = msg => errores.push(`${e.id}: ${msg}`);
  if (!t) { mal('sin campo tecnica'); continue; }
  for (const campo of Object.keys(t)) {
    if (!['implemento', 'posicion', 'inclinacion', 'agarre', 'maneral', 'alturaPolea', 'lado', 'apoyo', 'nota'].includes(campo)) {
      mal(`campo de tecnica desconocido: ${campo}`);
    }
  }
  for (const campo of ['implemento', 'posicion', 'lado', 'apoyo']) {
    if (!t[campo]) mal(`falta tecnica.${campo} (mínimo de familia)`);
    else if (!TECNICA_VOCAB[campo][t[campo]]) mal(`tecnica.${campo} fuera del vocabulario: ${t[campo]}`);
  }
  for (const campo of ['agarre', 'maneral', 'alturaPolea']) {
    if (t[campo] && !TECNICA_VOCAB[campo][t[campo]]) mal(`tecnica.${campo} fuera del vocabulario: ${t[campo]}`);
  }
  if (t.inclinacion !== undefined && (typeof t.inclinacion !== 'number' || t.inclinacion < -30 || t.inclinacion > 90)) {
    mal(`inclinacion no válida: ${t.inclinacion}`);
  }
  if (t.nota && (typeof t.nota !== 'string' || t.nota.length > 70)) mal('nota demasiado larga o no es texto');
  if (t.implemento === 'polea' && (!t.alturaPolea || !t.maneral)) mal('polea sin alturaPolea o maneral');
  if (PATRONES_CON_AGARRE.includes(e.patron) && IMPLEMENTOS_CON_AGARRE.includes(t.implemento) && !t.agarre) {
    mal('familia con agarre pero tecnica.agarre ausente');
  }
  const equipoEsperado = EQUIPO_POR_IMPLEMENTO[t.implemento];
  if (equipoEsperado && !e.equipo.includes(equipoEsperado)) {
    mal(`implemento ${t.implemento} no cuadra con equipo [${e.equipo.join(', ')}]`);
  }
  if (t.implemento === 'corporal' && e.equipo.some(q => ['barra', 'mancuernas', 'polea', 'maquinas', 'kettlebell', 'bandas'].includes(q))) {
    mal(`implemento corporal con equipo de carga [${e.equipo.join(', ')}]`);
  }

  // Coherencia con el medio verificado: el nombre del GIF describe la variante.
  const gif = gifDe(e.id);
  if (!gif) {
    if (!SIN_GIF_EN_REPO[e.id]) mal('sin GIF y sin registrar en SIN_GIF_EN_REPO');
    continue;
  }
  const contra = [];
  const implGif = [['ez-bar', 'barra-z'], ['ez-barbell', 'barra-z'], ['barbell', 'barra'], ['dumbbell', 'mancuernas'], ['cable', 'polea'],
    ['lever', 'maquina'], ['sled', 'maquina'], ['kettlebell', 'kettlebell'],
    ['band', 'banda'], ['smith', 'smith']].find(([k]) => gif.includes(k));
  if (implGif && t.implemento !== implGif[1] && !(implGif[1] === 'banda' && t.implemento === 'banda')) {
    contra.push(`GIF ${gif} sugiere ${implGif[1]} y tecnica dice ${t.implemento}`);
  }
  if (gif.includes('seated') && t.posicion !== 'sentado') contra.push(`GIF seated y posicion ${t.posicion}`);
  if (gif.includes('lying') && !t.posicion.startsWith('tumbado')) contra.push(`GIF lying y posicion ${t.posicion}`);
  if (gif.includes('standing') && t.posicion !== 'de-pie') contra.push(`GIF standing y posicion ${t.posicion}`);
  if (gif.includes('kneeling') && t.posicion !== 'de-rodillas') contra.push(`GIF kneeling y posicion ${t.posicion}`);
  if ((gif.includes('one-arm') || gif.includes('single-leg')) && t.lado !== 'unilateral') {
    contra.push(`GIF unilateral y lado ${t.lado}`);
  }
  if (gif.includes('close-grip') && !String(t.agarre || '').includes('estrecho')) contra.push(`GIF close-grip y agarre ${t.agarre}`);
  if (gif.includes('wide') && !String(t.agarre || '').includes('ancho')) contra.push(`GIF wide y agarre ${t.agarre}`);
  if (gif.includes('rope') && t.maneral !== 'cuerda') contra.push(`GIF rope y maneral ${t.maneral}`);
  if (gif.includes('v-bar') && t.maneral !== 'barra-v') contra.push(`GIF v-bar y maneral ${t.maneral}`);
  if (gif.includes('chest') && gif.includes('pad') && t.apoyo !== 'pecho-apoyado') contra.push(`GIF chest-pad y apoyo ${t.apoyo}`);
  if (contra.length) {
    if (EXCEPCIONES[e.id]) avisos.push(`${e.id}: ${contra.join('; ')} — ${EXCEPCIONES[e.id]}`);
    else contra.forEach(c => mal(`contradice el medio verificado: ${c}`));
  }
}

for (const [id, motivo] of Object.entries(EXCEPCIONES)) {
  if (!avisos.some(a => a.startsWith(`${id}:`))) avisos.push(`${id}: ${motivo}`);
}
for (const a of avisos) console.log(`AVISO ${a}`);
if (errores.length) {
  for (const e of errores) console.error(`ERROR ${e}`);
  console.error(`Lint de catálogo: ${errores.length} errores`);
  process.exit(1);
}
console.log(`Lint de catálogo OK: ${base.length}/${base.length} con técnica válida (${avisos.length} avisos conocidos)`);
