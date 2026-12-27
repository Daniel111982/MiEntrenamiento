// Lint del catálogo de ejercicios (fase B 2.46; endurecido en fase D 2.49).
// Uso: node scripts/lint-catalogo.mjs
// Falla (exit 1) si un ejercicio base carece de técnica mínima según su
// familia, usa vocabulario fuera del cerrado o su técnica contradice el
// medio verificado (nombre de archivo del GIF anatómico registrado).
// Fase D: ya no hay excepciones conocidas; toda discrepancia es error.
import { readFileSync } from 'node:fs';
import { EJERCICIOS, EQUIPOS, TECNICA_VOCAB } from '../js/ejercicios.js';
import { SIN_GIF_EN_REPO, ANATOMICOS_CREADOS, VIDEOS_RETIRADOS } from '../js/verificacion-medios.js';

const errores = [];
const avisos = [];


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
if (base.length !== 228) errores.push(`Se esperaban 228 ejercicios base y hay ${base.length}`);
if (new Set(base.map(e => e.id)).size !== base.length) errores.push('Ids duplicados en el catálogo base');

for (const e of base) {
  const t = e.tecnica;
  const mal = msg => errores.push(`${e.id}: ${msg}`);
  if (!t) { mal('sin campo tecnica'); continue; }
  for (const campo of Object.keys(t)) {
    if (!['implemento', 'unidades', 'posicion', 'inclinacion', 'agarre', 'maneral', 'alturaPolea', 'lado', 'apoyo', 'nota'].includes(campo)) {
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
  // Equipo completo (idea MoveKit, 2.75): todo el material que la técnica
  // exige va en equipo, no solo la pieza principal; si no, el generador
  // puede proponer un ejercicio imposible con el material declarado.
  for (const q of e.equipo) if (!EQUIPOS[q]) mal(`equipo desconocido: ${q}`);
  if (t.apoyo === 'banco' && !e.equipo.includes('banco') && !e.equipo.includes('maquinas')) {
    mal(`apoyo en banco sin banco en equipo [${e.equipo.join(', ')}]`);
  }
  if (typeof t.inclinacion === 'number' && !e.equipo.includes('banco')) mal('inclinación de banco sin banco en equipo');
  if (t.posicion === 'colgado' && !e.equipo.includes('dominadas')) mal('colgado sin barra de dominadas en equipo');
  if (t.maneral && !e.equipo.some(q => ['polea', 'maquinas'].includes(q))) mal('maneral sin polea ni máquina en equipo');
  if (['mancuernas', 'kettlebell'].includes(t.implemento) && ![1, 2].includes(t.unidades)) {
    mal(`sin unidades (una o dos) para ${t.implemento}`);
  }
  if (!['mancuernas', 'kettlebell'].includes(t.implemento) && t.unidades) mal('unidades en implemento que no las usa');
  const MATERIAL_PROPIO = { 'fondos-paralelas': 'paralelas', 'rueda-abdominal': 'rueda', 'salto-comba': 'comba' };
  if (MATERIAL_PROPIO[e.id] && !e.equipo.includes(MATERIAL_PROPIO[e.id])) {
    mal(`necesita ${MATERIAL_PROPIO[e.id]} y no va en equipo [${e.equipo.join(', ')}]`);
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
  if (implGif && t.implemento !== implGif[1] && !(implGif[1] === 'banda' && (t.implemento === 'banda' || gif.includes('band-assisted')))) {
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
  if (gif.includes('rope') && t.implemento === 'polea' && t.maneral !== 'cuerda') contra.push(`GIF rope y maneral ${t.maneral}`);
  if (gif.includes('v-bar') && t.maneral !== 'barra-v') contra.push(`GIF v-bar y maneral ${t.maneral}`);
  if (gif.includes('chest') && gif.includes('pad') && t.apoyo !== 'pecho-apoyado') contra.push(`GIF chest-pad y apoyo ${t.apoyo}`);
  contra.forEach(c => mal(`contradice el medio verificado: ${c}`));
}

// Fase D: un mismo GIF no puede servir a dos ejercicios (variantes
// distintas con el mismo medio fue el origen de varios dudosos), un
// ejercicio con imagen anatómica propia no puede tener GIF asignado y un
// vídeo retirado por dudoso no puede reaparecer en js/videos.js.
const gifVisto = new Map();
for (const e of base) {
  const gif = gifDe(e.id);
  if (gif && gifVisto.has(gif)) errores.push(`${e.id}: GIF ${gif} compartido con ${gifVisto.get(gif)}`);
  else if (gif) gifVisto.set(gif, e.id);
  if (gif && ANATOMICOS_CREADOS.has(e.id)) errores.push(`${e.id}: imagen anatómica propia pero con GIF ${gif} asignado`);
  if (!gif && !ANATOMICOS_CREADOS.has(e.id)) errores.push(`${e.id}: sin GIF y sin imagen anatómica propia registrada`);
}
const videosTxt = readFileSync(new URL('../js/videos.js', import.meta.url), 'utf8');
for (const id of Object.keys(VIDEOS_RETIRADOS)) {
  if (new RegExp(`^  '${id}':`, 'm').test(videosTxt)) errores.push(`${id}: vídeo retirado por dudoso presente en js/videos.js`);
}
for (const a of avisos) console.log(`AVISO ${a}`);
if (errores.length) {
  for (const e of errores) console.error(`ERROR ${e}`);
  console.error(`Lint de catálogo: ${errores.length} errores`);
  process.exit(1);
}
console.log(`Lint de catálogo OK: ${base.length}/${base.length} con técnica válida, sin avisos`);
