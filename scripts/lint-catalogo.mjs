// Lint del catálogo de ejercicios (fase B 2.46; endurecido en fase D 2.49).
// Uso: node scripts/lint-catalogo.mjs
// Falla (exit 1) si un ejercicio base carece de técnica mínima según su
// familia, usa vocabulario fuera del cerrado o su técnica contradice el
// medio verificado (nombre de archivo del GIF anatómico registrado).
// Fase D: ya no hay excepciones conocidas; toda discrepancia es error.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { EJERCICIOS, EQUIPOS, TECNICA_VOCAB } from '../js/ejercicios.js';
import { SIN_GIF_EN_REPO, ANATOMICOS_CREADOS, VIDEOS_RETIRADOS, SIN_FUNDIDO_ESCENA_DISTINTA } from '../js/verificacion-medios.js';
import { MEDIOS_PROPIOS_IDS } from '../js/medios-propios-ids.js';
import { esGifDelRepositorio } from '../js/gifs.js';
import { VIDEOS_TECNICA } from '../js/videos.js';
import { guiaClave, guiaEjercicio, pasosDibujo } from '../js/tecnica.js';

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

const base = EJERCICIOS.filter(e => !e.propio && !e.global && !e.soloBiblioteca);
const biblioteca = EJERCICIOS.filter(e => e.soloBiblioteca);
if (base.length !== 228) errores.push(`Se esperaban 228 ejercicios base y hay ${base.length}`);
if (biblioteca.length !== 656) errores.push(`Se esperaban 656 solo-biblioteca y hay ${biblioteca.length}`);
for (const e of biblioteca) {
  if (!e.nombre || !e.musculos?.length) errores.push(`${e.id}: biblioteca sin nombre/músculos`);
  for (const q of e.equipo || []) if (!EQUIPOS[q]) errores.push(`${e.id}: equipo desconocido: ${q}`);
  const t = e.tecnica || {};
  if (t.implemento && !TECNICA_VOCAB.implemento[t.implemento]) errores.push(`${e.id}: implemento fuera de vocabulario: ${t.implemento}`);
  if (e.desc) errores.push(`${e.id}: desc de biblioteca no vacía sin revisar`);
}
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
// Tanda 1 de catálogo (2026-12-31): la guía (claves/errores/respiración)
// debe ser la del ejercicio, no la de otro patrón, y nombre/técnica/desc
// no pueden contradecirse. Antes: abductores con guía de zancada, todo el
// core con guía de plancha, antebrazo con guía de bíceps, «Dos mancuernas»
// en un ejercicio de una, tobillera mostrada como «Agarre en D»…
const GUIAS_POR_PATRON = {
  sentadilla: ['sentadilla', 'prensa'], bisagra: ['bisagra', 'puente', 'superman'],
  zancada: ['zancada', 'unilateral_pierna'], empuje_h: ['empuje_h', 'flexion'],
  empuje_v: ['empuje_v', 'flexion', 'landmine', 'pike'], tiron_h: ['tiron_h', 'escapular'],
  tiron_v: ['tiron_v', 'pullover', 'superman'], cuadriceps_aisl: ['cuadriceps_aisl', 'sentadilla', 'sissy', 'isometrico', 'pared_isometrica'],
  femoral: ['femoral', 'deslizante', 'nordico'], gemelo: ['gemelo', 'tibial'],
  pecho_aisl: ['pecho_aisl', 'flexion'], hombro_lat: ['frontal', 'frontal_elevacion'],
  hombro_front: ['frontal_elevacion', 'frontal'],
  hombro_post: ['hombro_post', 'superman'], biceps: ['biceps', 'isometrico'],
  triceps: ['triceps', 'fondos'], antebrazo: ['antebrazo', 'agarre', 'curl_inverso'],
  gluteos_aisl: ['abductores', 'aductores', 'patada_gluteo', 'puente'],
  core: ['plancha', 'deadbug', 'core_crunch', 'core_elevacion', 'core_antirrotacion', 'core_rotacion', 'core_lateral', 'rueda'],
  metabolico: ['metabolico', 'plancha', 'salto', 'thruster', 'cardio'],
};
for (const e of base) {
  const mal = msg => errores.push(`${e.id}: ${msg}`);
  const clave = guiaClave(e);
  if (!clave) mal('sin guía resuelta (claves/errores vacíos en la ficha)');
  else if (GUIAS_POR_PATRON[e.patron] && !GUIAS_POR_PATRON[e.patron].includes(clave)) {
    mal(`guía «${clave}» no es de su patrón ${e.patron}: describe otro ejercicio`);
  }
  const g = guiaEjercicio(e);
  if (!g.claves.length || !g.errores.length) mal('guía sin claves o sin errores comunes');
  const t = e.tecnica || {};
  const texto = `${e.nombre} ${t.nota || ''} ${e.desc}`;
  if (t.unidades === 2 && /una mancuerna(?![^.,]*\bcada\b)|una pesa rusa/i.test(texto)) mal('unidades 2 pero nombre/nota/desc dicen una');
  if (t.unidades === 1 && /una mancuerna en cada mano|dos mancuernas/i.test(texto)) mal('unidades 1 pero el texto dice dos');
  if (/tobillera/i.test(texto) && t.maneral && t.maneral !== 'tobillera') mal(`tobillera en el texto pero maneral ${t.maneral}`);
  if (/agarrado a un apoyo/i.test(texto) && t.apoyo === 'sin-apoyo') mal('asistido/agarrado pero apoyo sin-apoyo');
  if (/alterna/i.test(`${t.nota || ''} ${e.desc}`) && t.lado === 'unilateral') mal('el texto dice alterna pero lado unilateral');
  if (/sin material/i.test(e.nombre) && e.equipo.length) mal(`nombre «sin material» pero equipo [${e.equipo.join(', ')}]`);
  if (e.id.startsWith('aductores') && !e.musculos.includes('aductores')) mal('aductores sin músculo aductores');
  if (e.id.startsWith('tibial') && !e.musculos.includes('tibial')) mal('tibial sin músculo tibial');
}

// Tanda 1 graves de la auditoría de los 228 (Daniel, 2027-01-01 22:34:
// «Empieza por graves»). Los 17 que enseñaban otro ejercicio/variante
// quedan fijados: nombre/técnica/pasos de la variante exacta y huella
// del medio propio inicio/fin/movimiento revisado visualmente contra
// la 2.127 (12 ya correctos con medio propio; 4 regenerados a la
// variante exacta y curl-muneca con texto a lo que muestra). Si un
// medio se sustituye, hay que mirarlo y actualizar la huella aquí;
// el GIF viejo del repositorio ya no manda (medio propio primero),
// pero su nombre no puede volver a ser el medio servido.
const GRAVES_17 = {
  // id: [huella inicio, huella fin, huella movimiento] (sha256, 16)
  'pike': ['e89b468298563512', '994e1e4609502731', '836ede09cc365657'],
  'remo-mancuerna': ['c8d531bf3a344c41', 'a78efbb54cf20aaa', '4baec4ad0006c297'],
  'remo-invertido': ['85c7633f0ce14165', 'ffad172bfa67c303', 'c1a0b95c81f218cf'],
  'jalon-bandas': ['56f61a5c493bd7ae', '171e043562de8269', '4727b7bf32e54633'],
  'laterales-polea': ['b6eafbe859c2e5b9', 'c077341494c2a77a', 'c7cd92bb983dc4d2'],
  'pajaro': ['ca149c7f3f725ad9', '80a16f0a84e57fb9', 'c00f0848cab0a2dc'],
  'jumping-jacks': ['978079f8008a8b5a', 'f23ee358b5b7aef7', 'e482b89737daf090'],
  'patada-gluteo': ['b94b7ccb4e946fd5', '8e341c5744975dc2', 'a296a4fff139abb9'],
  'remo-alto-maquina': ['e938ce21916878dc', '7c906441a6dc102a', '0a23e30bfc219a94'],
  'press-suelo-mancuernas': ['8f57697d526b47b4', '61c31d26daf89313', '7398ad9415cff96c'],
  'remo-pecho-apoyado-mancuernas': ['3d45bbb28a9a0cea', '34c5060925515da4', 'a536756840dcb6c4'],
  'tibial-banda': ['f8d63171707d1ec0', 'b8234fbf0c923fa1', '3d175749b6e915a5'],
  'fondos-paralelas': ['ac2b8b675f593930', '02b15824a8d922d5', '8546ee45e07124a5'],
  'curl-muneca': ['511967638eaafcd3', 'f70a0cf7e49be59f', '09b445e89b2da773'],
  'rueda-abdominal': ['5a9af41137a19c2f', '353dbf5bddcfc040', '9ddff566c4685e75'],
  'curl-nordico-asistido': ['2f4086d2f299b565', '0d84bd54ad3d8bdb', '631a686da1fe91bc'],
  'patada-triceps-mancuerna': ['2cbfee4198fb2215', '825f486514b29b31', '3ec42e6174c3f51d'],
};
const VARIANTE_GRAVE = {
  'pike': e => e.tecnica.posicion === 'prono',
  'remo-mancuerna': e => e.tecnica.unidades === 1 && e.tecnica.lado === 'unilateral',
  'remo-invertido': e => /mesa/i.test(e.nombre) && /mesa/i.test(e.desc),
  'jalon-bandas': e => e.tecnica.posicion === 'de-rodillas',
  'laterales-polea': e => e.tecnica.lado === 'unilateral',
  'pajaro': e => e.tecnica.posicion === 'inclinado' && e.tecnica.apoyo === 'sin-apoyo',
  'jumping-jacks': e => /tijera/i.test(e.nombre),
  'patada-gluteo': e => e.tecnica.implemento === 'maquina' && e.tecnica.posicion === 'de-pie',
  'remo-alto-maquina': e => e.tecnica.implemento === 'maquina' && e.tecnica.posicion === 'sentado',
  'press-suelo-mancuernas': e => e.tecnica.unidades === 2 && e.tecnica.lado === 'bilateral',
  'remo-pecho-apoyado-mancuernas': e => e.tecnica.unidades === 2 && e.tecnica.lado === 'bilateral' && e.tecnica.apoyo === 'pecho-apoyado',
  'tibial-banda': e => e.tecnica.posicion === 'sentado' && e.tecnica.lado === 'unilateral',
  'fondos-paralelas': e => e.equipo.includes('paralelas') && e.tecnica.posicion === 'suspendido',
  'curl-muneca': e => e.tecnica.implemento === 'barra' && e.tecnica.posicion === 'sentado' && /muslos/i.test(e.desc),
  'rueda-abdominal': e => e.tecnica.posicion === 'de-rodillas',
  'curl-nordico-asistido': e => e.tecnica.implemento === 'corporal' && /manos/i.test(e.desc),
  'patada-triceps-mancuerna': e => e.tecnica.unidades === 1 && e.tecnica.apoyo === 'banco',
};
for (const [id, huellas] of Object.entries(GRAVES_17)) {
  const e = base.find(x => x.id === id);
  if (!e) { errores.push(`${id}: grave de la auditoría 228 fuera del catálogo base`); continue; }
  if (!VARIANTE_GRAVE[id](e)) errores.push(`${id}: nombre/técnica ya no describen la variante exacta revisada`);
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, revisada ${huellas[i]})`);
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio revisado`);
  });
}

// Tanda 2 animación de la auditoría de los 228 (Daniel, 2027-01-01
// 22:27: «el movimiento se ve mal muy rápido y la máquina se descompone
// en varias piezas» y «eso pasa en más ejercicios»). La animación de la
// ficha se gobierna en CSS: fundido inicio/fin a 3,8 s con pausa en los
// extremos; prohibido fundir donde inicio/fin no comparten escena (los
// 7 de SIN_FUNDIDO_ESCENA_DISTINTA van con corte seco). El -mov.webp
// propio (fundido incrustado de 1,32 s por ciclo) ya no se sirve. En la
// tanda 2 el único GIF del repositorio servido era bicicleta-estatica,
// sin medio propio; desde la tanda 5 dudosos tiene medio propio y ya no
// se sirve ninguno (un <img> animado no admite gobernar su velocidad
// desde la app; ver js/gifs.js). Si esto cambia, hay que decidirlo y
// actualizar aquí, no que vuelva en silencio.
const SIN_FUNDIDO_ESPERADOS = ['bulgara', 'sentadilla-pared', 'laterales-bandas', 'ytw',
  'hip-thrust-maquina', 'press-suelo-mancuernas', 'thruster-mancuernas'];
if (JSON.stringify(Object.keys(SIN_FUNDIDO_ESCENA_DISTINTA).sort()) !== JSON.stringify([...SIN_FUNDIDO_ESPERADOS].sort())) {
  errores.push(`SIN_FUNDIDO_ESCENA_DISTINTA ya no son los 7 de la auditoría: ${Object.keys(SIN_FUNDIDO_ESCENA_DISTINTA).join(', ')}`);
}
for (const id of SIN_FUNDIDO_ESPERADOS) {
  if (!base.some(e => e.id === id)) errores.push(`${id}: sin fundido pero fuera del catálogo base`);
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: sin fundido pero sin medio propio inicio/fin para el corte seco`);
  if (!SIN_FUNDIDO_ESCENA_DISTINTA[id]) errores.push(`${id}: sin motivo registrado para prohibir el fundido`);
}
const gifRepoServidos = EJERCICIOS.filter(e => esGifDelRepositorio(e.id)).map(e => e.id);
if (JSON.stringify(gifRepoServidos) !== JSON.stringify([])) {
  errores.push(`GIF del repositorio servidos sin decidir su velocidad: ${gifRepoServidos.join(', ') || 'ninguno'} (esperado ninguno desde la tanda 5)`);
}
const cssAnim = readFileSync(new URL('../css/estilos.css', import.meta.url), 'utf8');
if (!/\.visor-fundido \.fundido-b \{ animation: fundido-medios 3\.8s ease-in-out infinite alternate; \}/.test(cssAnim)) {
  errores.push('fundido de la ficha ya no va a 3,8 s en alternancia');
}
if (!/@keyframes fundido-medios \{ 0%, 35% \{ opacity: 0; \} 65%, 100% \{ opacity: 1; \} \}/.test(cssAnim)) {
  errores.push('fundido de la ficha sin pausa del 35 % en los extremos');
}
if (!/\.visor-corte \.fundido-b \{ animation: corte-medios 3\.8s linear infinite alternate; \}/.test(cssAnim)
  || !/@keyframes corte-medios \{ 0%, 49\.9% \{ opacity: 0; \} 50%, 100% \{ opacity: 1; \} \}/.test(cssAnim)) {
  errores.push('corte seco de los 7 sin escena compartida ausente o con mezcla de posturas');
}
if (/fundido-medios 2\.4s/.test(cssAnim)) errores.push('vuelve el fundido rápido de 2,4 s');
const appAnim = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
if (!appAnim.includes('SIN_FUNDIDO_ESCENA_DISTINTA[e.id]') || !appAnim.includes('visor-corte')) {
  errores.push('la ficha no aplica el corte seco a los 7 sin escena compartida');
}
const iFundido = appAnim.indexOf('mediaIni && mediaFin && !esGifDelRepositorio(e.id)');
const iGif = appAnim.indexOf("capaVisor(gif, `Animación del movimiento");
if (iFundido < 0 || iGif < 0 || iFundido > iGif) {
  errores.push('la ficha vuelve a servir el medio animado (-mov.webp/GIF) antes que el fundido gobernado');
}
const generadorMedios = readFileSync(new URL('./generar-medios-propios.py', import.meta.url), 'utf8');
if (/duration=110/.test(generadorMedios)) errores.push('el generador de medios vuelve a crear el -mov.webp a 110 ms por fotograma');

// Tanda 3 invertidos/inicio≈fin de la auditoría de los 228 (orden
// confirmado por Daniel, 2027-01-01 22:34: «Empieza por graves.
// Seguimos el orden que dices»). La auditoría era sobre la 2.113; los
// 14 se revisaron visualmente contra la 2.129 (lámina inicio/fin y
// zoom de gemelos, medios-corregidos/lamina-tanda3-invertidos.jpg) y
// ya estaban bien con el medio propio de la 2.126/2.127: inicio es la
// postura del paso 1, fin la del paso 2 y el recorrido se ve en los
// 14 (también en gemelos-prensa, el más sutil). No se regeneró ningún
// medio. Quedan fijados por huella: cruzar inicio/fin, igualarlos
// (inicio≈fin sin recorrido) o sustituirlos sin revisión visual
// rompe el lint. El -mov.webp de respaldo va de inicio (fotograma 0)
// a fin (fotograma 6), verificado fotograma a fotograma.
const TANDA3_INVERTIDOS = {
  // id: [huella inicio, huella fin, huella movimiento, paso 1, paso 2]
  'press-maquina': ['d21a22aa28c79437', 'acdcc27eb3fd941c', '8f571b5d218d9860', 'asas a la altura del pecho', 'Empuja al frente'],
  'gemelos-pie': ['67e9cf504c6114d9', '3771371adcd5c57b', 'f543d9c6884a476f', 'Pie plano en el escalón', 'De puntillas'],
  'triceps-bandas': ['fdfa789665e92d66', '733b21f30fe92b7d', '3338f84459424933', 'codos pegados y flexionados', 'Extiende ambos brazos'],
  'press-inclinado-maquina': ['d0be972171340152', 'd50537e1f24537e9', 'c3525d5a0c8e80d8', 'asas a la altura del pecho alto', 'diagonal hacia arriba'],
  'flexiones-pies-elevados': ['0f211a51470ac59c', '8a84d5cf5432a64b', '806cfe2a2c0a5684', 'brazos extendidos', 'Pecho casi al suelo'],
  'sentadilla-banda': ['c634348499c34305', 'e21f367f23ce41e4', '64948892ca2de7c2', 'De pie pisando la banda', 'muslos paralelos'],
  'sentadilla-frontal-kettlebell': ['0ba39ed7b0daa6ab', '6414b9881bec5498', '562ac72428229839', 'De pie, dos pesas rusas', 'Abajo profundo'],
  'puente-gluteo-barra': ['ac9e6595c3fb1b56', '94c1e4a39f18fc17', '963cfc89754512db', 'cadera en el suelo', 'Cadera arriba'],
  'patada-gluteo-banda': ['4ae253e5b1ce6efe', '7e72e66ca1e18ce0', '5b2503b2407a1a5d', 'pierna de trabajo abajo', 'extendida atrás'],
  'puente-gluteo': ['cb8d4c9bd8a8427e', '38332d5b893e1377', 'bb1bc000f4726758', 'rodillas flexionadas', 'Cadera arriba'],
  'gemelos-maquina': ['eebb49a35341c5cd', 'c46e24aaeef58db0', 'c3a4bf612ec79cab', 'pie plano en la plataforma', 'De puntillas al máximo'],
  'gemelos-prensa': ['b51969b9bf068a50', '1a2d60ad9a499e6a', '5cee865e4bd8fa8f', 'Pie plano en la plataforma', 'Empuja con las puntas'],
  'gemelos-una-pierna': ['4effdf8ca973fe3c', '4f9247aec93689ee', 'e277465441fd39bc', 'Pie plano en el escalón', 'lo más alto posible'],
  'press-pallof': ['7305d8701a2b3a7c', '2827d118386049d2', 'b76dbc13196f06c8', 'Manos al pecho', 'Brazos extendidos al frente'],
};
for (const [id, [hIni, hFin, hMov, paso1, paso2]] of Object.entries(TANDA3_INVERTIDOS)) {
  const e = base.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 3 fuera del catálogo base`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 3 sin medio propio inicio/fin`);
  const pasos = pasosDibujo(e);
  if (!pasos[0]?.includes(paso1) || !pasos[1]?.includes(paso2)) {
    errores.push(`${id}: pasos ya no describen el orden inicio/fin revisado («${pasos.join(' | ')}»)`);
  }
  if (hIni === hFin) errores.push(`${id}: inicio y fin revisados idénticos (sin recorrido)`);
  [['inicio', hIni], ['fin', hFin], ['mov', hMov]].forEach(([sufijo, esperada]) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella === (sufijo === 'inicio' ? hFin : sufijo === 'fin' ? hIni : null)) {
      errores.push(`${id}: recorrido invertido, el ${sufijo} servido es el otro extremo revisado`);
    } else if (huella !== esperada) {
      errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, revisada ${esperada})`);
    }
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio revisado`);
  });
}

// Tanda 4 resto MAL de la auditoría de los 228 (orden confirmado por
// Daniel, 2027-01-01 22:34: «Empieza por graves. Seguimos el orden que
// dices»): 31 de texto/pasos contra imagen y 3 de músculo marcado mal,
// revisados visualmente contra la 2.130 (lámina inicio/fin en
// medios-corregidos/lamina-tanda4-resto-mal.jpg). 19 ya estaban bien
// con el medio propio de la 2.126/2.127 (sentadilla-barra con barra
// sobre trapecios, pullover-polea-cuerda con cuerda, crunch-inverso en
// banco y los 3 de músculo marcado, entre otros) y 15 se corrigieron:
// texto/pasos/técnica a lo que muestra el medio (face-pull de pie, ytw
// en el suelo, curl femoral con balón, prensa sentado, pájaros en
// polea alta, curl de mancuernas bilateral…) y flexiones-diamante con
// medio regenerado a manos juntas. Matiz de gemelos: el inicio es pie
// plano, no «talones por debajo del escalón» (gemelos-pie, -maquina,
// -prensa y -una-pierna, esta además sin mancuerna y agarrada a un
// apoyo, como muestra su medio). Quedan fijados por huella y por
// variante: sustituir un medio o volver al texto anterior rompe el lint.
const TANDA4_RESTO_MAL = {
  'sentadilla-barra': ['9d51837128700087', '19ac8c39369af3fb', '55efd7eb9765952d'],
  'sentadilla-peso': ['0362834c00f23085', '6d536a022d91f0db', '204e8136cedac767'],
  'remo-bandas': ['8030c38fa27a14c9', 'a699734b561a51ca', '3dd7d4b9114b9015'],
  'superman': ['c1f87190ed8d3c9f', 'f43d375a78751b0f', '4b1cb56a55eb2bdc'],
  'sentadilla-pared': ['9d9704e3e4bada85', '23ab2a96b4a50d78', 'baf4e03228b0a5df'],
  'curl-femoral-fitball': ['3ed6cc716cbf143d', '14a26e07574550e0', 'ae7af23e8983fd45'],
  'cruce-poleas': ['ad2091ce653e02fd', '275a37c6721ab9a8', '5da9068ebef3a669'],
  'flexiones-diamante': ['b242985da1995310', '689f78a1c257bab1', 'ac9c31c2097c25f3'],
  'curl-mancuernas': ['d68b0ad775adfdac', '8d487af0971aeb9a', '631c975ce4dedfa9'],
  'fondos-banco': ['902d3f8b83c6d3c9', 'de393679111ac80f', 'fc56333768b36de4'],
  'face-pull': ['ba0436c4b3b06859', '29afa2c42eca7881', '10eefcabdea8e20c'],
  'ytw': ['ec065ad496a4be43', '14058bfd996e1c5a', '8c8f43503962741e'],
  'burpees': ['119b32d883d83662', '3897e58933e4bd74', 'a8c8333c65a4be8d'],
  'prensa-horizontal': ['3a7124d27a896e19', '77f41dbff4476103', 'f63770a48d5ce3e3'],
  'press-militar-sentado': ['702594ee9c5a11fd', 'a1ca0748dada79fa', '90b5814d58655343'],
  'aperturas-polea-baja': ['e80c87341951db04', '671203765fad0586', '0e8232e5d4a62e9f'],
  'pullover-polea-cuerda': ['207782b4ddfa1c6a', '21594768494f589d', '957ddab126895a49'],
  'subida-cajon': ['bc5107cc51f56822', 'a2957bbe022105c1', '53b98f3a5e5100e3'],
  'sentadilla-sissy': ['5cc84c99a8eab143', '4d380ab951856ab0', '4b9865b6fbc22dca'],
  'pajaros-polea-cruzada': ['04d2bdf35a3e9605', '194f7b92e78bbbcc', 'b74b41d5abed5d67'],
  'press-frances-barra-z': ['a4f5972d59b6ea37', '7144e6e3d6b1606e', '46808c03d8da38fa'],
  'crunch-inverso': ['7bd6af48068ce6cc', 'a460145e0363b7e1', 'e92ed380921499e4'],
  'elevacion-frontal-bandas': ['7a04239fc9a0be40', '2072ab4d47a052db', '0c4583d32cb970c1'],
  'remo-pendlay-barra': ['3aa0795e52f86d50', '28891b926f44e26c', '5b85236d30cca98a'],
  'remo-banda-sentado': ['e3f88d07bbe12e91', '09a08c5006bf52f1', '6bb78e61ad92eb7b'],
  'dominadas-asistidas-banda': ['a449a513b8779160', '5e67fab0bf699de5', '0aece6d0b27971f3'],
  'curl-muneca-banda': ['12bc0cfa4d6f3e29', '9830643b994f5b01', 'e09abb49266b8dc9'],
  'sentadilla-mancuernas-lados': ['411c36e856755bb9', 'a60319ccf9030548', '0dffeba22f6338d0'],
  'curl-concentrado-banda': ['9f6ea5548425bbbc', '8fa203e2981a68cf', '1c4e1e9e92943fa1'],
  'crunch-suelo': ['9b51a8320ff52d7a', 'be4b33015670ef1a', 'e77ebc837b40daba'],
  'jackknife-suelo': ['805b04379a9f7a45', 'd1fbc7a427171281', 'b189605be3260b45'],
  'paseo-granjero': ['bdd09878d5a2c1da', '08a978ea4203055c', '00c6933ea95e8a61'],
  'dominadas-lastradas': ['79d46eda692e8608', '0b86a1964933aa65', '6f0ae556c5d68be7'],
  'toque-talones-alterno': ['44d33c0f99e21060', 'f6340a80b821a8cf', '32556769c07d72ed'],
  'gemelos-pie': ['67e9cf504c6114d9', '3771371adcd5c57b', 'f543d9c6884a476f'],
  'gemelos-maquina': ['eebb49a35341c5cd', 'c46e24aaeef58db0', 'c3a4bf612ec79cab'],
  'gemelos-prensa': ['b51969b9bf068a50', '1a2d60ad9a499e6a', '5cee865e4bd8fa8f'],
  'gemelos-una-pierna': ['4effdf8ca973fe3c', '4f9247aec93689ee', 'e277465441fd39bc'],
};
const VARIANTE_TANDA4 = {
  'sentadilla-barra': e => /sobre los trapecios/i.test(e.desc),
  'sentadilla-peso': e => /brazos a los lados/i.test(pasosDibujo(e)[0]),
  'remo-bandas': e => /tronco inclinado/i.test(e.desc) && e.tecnica.lado === 'unilateral',
  'superman': e => !/y lleva los codos hacia las costillas/i.test(`${e.desc} ${pasosDibujo(e).join(' ')}`),
  'curl-femoral-fitball': e => e.equipo.includes('balon') && /balón/i.test(e.nombre) && !/toalla/i.test(e.desc),
  'flexiones-diamante': e => /manos juntas/i.test(e.desc) && e.tecnica.agarre === 'estrecho',
  'curl-mancuernas': e => e.tecnica.lado === 'bilateral' && !/alterna|girando/i.test(e.desc),
  'fondos-banco': e => /piernas extendidas/i.test(e.desc) && !/silla/i.test(`${e.desc} ${pasosDibujo(e).join(' ')}`),
  'face-pull': e => e.tecnica.posicion === 'de-pie' && e.tecnica.maneral === 'cuerda' && !/de rodillas/i.test(e.desc),
  'ytw': e => e.tecnica.apoyo === 'suelo' && !e.equipo.includes('banco') && !/banco inclinado/i.test(`${e.desc} ${pasosDibujo(e).join(' ')}`),
  'burpees': e => /plancha/i.test(pasosDibujo(e)[1]),
  'prensa-horizontal': e => e.tecnica.posicion === 'sentado' && /^Sentado/.test(pasosDibujo(e)[0]),
  'pullover-polea-cuerda': e => e.tecnica.maneral === 'cuerda' && e.tecnica.alturaPolea === 'alta',
  'pajaros-polea-cruzada': e => e.tecnica.alturaPolea === 'alta' && /poleas altas/i.test(e.desc),
  'press-frances-barra-z': e => /extendidos/.test(pasosDibujo(e)[0]) && /hacia la frente/.test(pasosDibujo(e)[1]),
  'crunch-inverso': e => e.tecnica.apoyo === 'banco' && /banco/i.test(e.nombre),
  'elevacion-frontal-bandas': e => /asas/i.test(e.desc),
  'paseo-granjero': e => e.musculos.includes('antebrazos') && !e.musculos.includes('cuadriceps') && !e.musculos.includes('gemelos'),
  'dominadas-lastradas': e => e.musculos.includes('espalda') && !e.musculos.includes('pecho'),
  'toque-talones-alterno': e => e.musculos.includes('abdomen') && !e.musculos.includes('pecho')
    && /brazos a los lados/i.test(pasosDibujo(e)[0]),
  'gemelos-pie': e => /pie plano/i.test(pasosDibujo(e)[0]) && !/baja estirando los talones por debajo/i.test(e.desc),
  'gemelos-maquina': e => /pie plano/i.test(pasosDibujo(e)[0]),
  'gemelos-prensa': e => /pie plano/i.test(pasosDibujo(e)[0]),
  'gemelos-una-pierna': e => /pie plano/i.test(pasosDibujo(e)[0]) && e.tecnica.apoyo === 'agarrado'
    && !e.equipo.includes('mancuernas') && !/mancuerna/i.test(e.desc),
};
for (const [id, huellas] of Object.entries(TANDA4_RESTO_MAL)) {
  const e = base.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 4 fuera del catálogo base`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 4 sin medio propio inicio/fin`);
  if (VARIANTE_TANDA4[id] && !VARIANTE_TANDA4[id](e)) {
    errores.push(`${id}: nombre/texto/pasos ya no describen el medio revisado de la tanda 4`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, revisada ${huellas[i]})`);
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio revisado`);
  });
}

// Tanda 5 dudosos de la auditoría de los 228 (orden confirmado por
// Daniel, 2027-01-01 22:34: «Empieza por graves. Seguimos el orden que
// dices»): los 15 que la miniatura no resolvía, ampliados y revisados
// visualmente inicio/fin/movimiento contra la 2.131 (láminas en
// medios-corregidos/lamina-tanda5-dudosos-*.jpg y zoom). 9 ya estaban
// bien con el medio propio de la 2.126/2.127 (peso muerto rumano,
// jalón abierto al pecho, piernas rectas colgado, crunch de rodillas,
// remo invertido supino, dominadas supinas, predicador con barra Z,
// press de hombros en poleas bajas y pullover inclinado) y 6 se
// corrigieron: curl-toalla y sentadilla-sissy-mancuerna con medio
// regenerado a la variante exacta (toalla pisada en el centro con los
// dos extremos tensos en V y codos a 90°, sin extremo suelto; sissy de
// puntillas con una mancuerna, mano en el banco e inclinada atrás),
// remo-alto-pecho-maquina con texto/técnica a lo que muestra (espalda
// en el respaldo, no pecho apoyado), remo-maquina con pasos propios de
// pecho apoyado (fuera el «o espalda recta» genérico),
// extension-triceps-polea con maneral barra recta como su medio y GIF
// en V retirado, y bicicleta-estatica con medio propio inicio/fin
// (fuera el último GIF del repositorio, cuya velocidad no se podía
// gobernar). Quedan fijados por huella y variante: sustituir un medio
// o volver al texto anterior rompe el lint.
const TANDA5_DUDOSOS = {
  'peso-muerto-rumano': ['8c9408a18ed5fb86', 'e8fdddf83c93b474', 'b0e7b941871bbc4d'],
  'remo-maquina': ['3f748d6b42ffce56', '728b3eadd69c7231', '641853295b5a9012'],
  'jalon': ['6e270e87e2c9be9b', 'c3e73ad9a5eae68e', '19377ea811017e4f'],
  'curl-toalla': ['ed1e49abeb2ff5b0', 'd8fa413b529dde8d', 'ebd2863c2e72da4c'],
  'extension-triceps-polea': ['254d3a752bfdf09b', '98212ff7bc0acf97', 'e6cccc6f33e24d29'],
  'elevacion-piernas': ['bc360c88c8d98c63', 'f1054dd8dd7e0e6d', 'a6f13649fca65052'],
  'crunch-polea': ['7acb3ac7c1bb2fad', 'c4254eac7f5e2a14', '822ebdd2ff0d1bfb'],
  'remo-invertido-supino': ['9d132dd5daba4a55', '98aab55d44e7a519', 'c790a5a758a2cb23'],
  'dominadas-supinas': ['72af3f8ea189d7fd', '9af8e7f762e23ae3', '87663d4b15167c15'],
  'curl-predicador-barra-z': ['d4a21fbbfae8bfa8', 'c41c35fbc854b2e7', '9e71d399d8e849c8'],
  'press-hombros-polea': ['366e785c07c079fc', '06961662b0326781', '9cde36ddb264678e'],
  'remo-alto-pecho-maquina': ['fca738c488b413b5', '4a01eae00ec5fd4b', '8e8dcddd5faa0576'],
  'pullover-barra-inclinado': ['c07582a4d342dff9', 'ca2a0521b5ce4580', '179a274362e73b75'],
  'sentadilla-sissy-mancuerna': ['68dce502cba9a38b', '78657e175f718132', 'e90951a2d62afd02'],
  'bicicleta-estatica': ['68877443568315a8', '6b9feb51b0900ba2', 'd9b6c61bb0093e8d'],
};
const VARIANTE_TANDA5 = {
  'peso-muerto-rumano': e => e.tecnica.implemento === 'barra' && /cadera atrás/i.test(e.desc),
  'remo-maquina': e => e.tecnica.apoyo === 'pecho-apoyado' && /pecho apoyado/i.test(pasosDibujo(e)[0]) && !/o espalda recta/i.test(pasosDibujo(e).join(' ')),
  'jalon': e => e.tecnica.agarre === 'ancho-prono' && e.tecnica.maneral === 'barra-ancha',
  'curl-toalla': e => e.tecnica.posicion === 'de-pie' && /codos a 90/i.test(`${e.tecnica.nota || ''} ${pasosDibujo(e).join(' ')}`),
  'extension-triceps-polea': e => e.tecnica.maneral === 'barra-recta' && /barra recta/i.test(e.desc),
  'elevacion-piernas': e => e.tecnica.posicion === 'colgado' && /piernas rectas/i.test(e.desc),
  'crunch-polea': e => e.tecnica.posicion === 'de-rodillas' && e.tecnica.maneral === 'cuerda',
  'remo-invertido-supino': e => e.tecnica.agarre === 'medio-supino' && /palmas hacia ti/i.test(e.desc),
  'dominadas-supinas': e => e.tecnica.agarre === 'medio-supino' && e.tecnica.posicion === 'colgado',
  'curl-predicador-barra-z': e => e.tecnica.implemento === 'barra-z' && /pupitre predicador/i.test(e.desc),
  'press-hombros-polea': e => e.tecnica.alturaPolea === 'baja' && e.tecnica.posicion === 'de-pie',
  'remo-alto-pecho-maquina': e => e.tecnica.apoyo === 'espalda-apoyada' && /espalda apoyada en el respaldo/i.test(e.desc) && !/pecho apoyado/i.test(`${e.desc} ${pasosDibujo(e).join(' ')}`),
  'pullover-barra-inclinado': e => /banco inclinado/i.test(e.nombre) && /detrás de la cabeza/i.test(e.desc),
  'sentadilla-sissy-mancuerna': e => e.tecnica.unidades === 1 && e.tecnica.apoyo === 'banco' && e.equipo.includes('banco') && /mano libre apoyada en un banco/i.test(e.desc),
  'bicicleta-estatica': e => MEDIOS_PROPIOS_IDS.has(e.id) && e.tecnica.posicion === 'sentado',
};
for (const [id, huellas] of Object.entries(TANDA5_DUDOSOS)) {
  const e = base.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 5 fuera del catálogo base`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 5 sin medio propio inicio/fin`);
  if (!VARIANTE_TANDA5[id](e)) errores.push(`${id}: nombre/texto/pasos ya no describen el medio revisado de la tanda 5`);
  if (gifDe(id) && ['extension-triceps-polea', 'bicicleta-estatica'].includes(id)) {
    errores.push(`${id}: GIF del repositorio retirado en la tanda 5 de vuelta en js/gifs.js`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, revisada ${huellas[i]})`);
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio revisado`);
  });
}

// Tanda 6 vídeos de la auditoría de los 228 (orden confirmado por
// Daniel, 2027-01-01 22:34: «Empieza por graves. Seguimos el orden que
// dices»): los 70 vídeos que quedaban verificados viendo su contenido
// (tres fotogramas y portada por vídeo contra nombre/técnica, láminas
// en medios-corregidos/lamina-tanda6-*.jpg). 61 enseñaban su variante,
// 7 enseñaban otra y están retirados en VIDEOS_RETIRADOS
// (zancada-mancuernas sin mancuernas, jalon-bandas sentado, gemelos-pie
// en máquina/polea, curl-toalla de rodillas, press-frances de pie,
// pajaro con pecho apoyado, patada-gluteo de rodillas en la máquina) y
// 2 se reasignaron a la ficha que sí enseñan (curl con soga a
// curl-martillo-cuerda, extensión con cuerda a
// extension-triceps-cuerda). El mapa verificado queda fijado exacto:
// añadir, quitar o cambiar un vídeo sin revisión visual de su contenido
// rompe el lint. Los 165 base sin vídeo y los 656 de ampliación quedan
// con su medio propio inicio/fin, pasos y guía (decisión preparada en
// js/videos.js: sin importar en bloque ni pagar nada).
const TANDA6_VIDEOS_VERIFICADOS = {
  'sentadilla-barra': 'qsAkuNORgmk', 'prensa': 'hl-EJUQ2yuc', 'sentadilla-goblet': 'dB3TCDQFUtQ',
  'sentadilla-goblet-kb': 'bkuQd3HEOcU', 'sentadilla-peso': 'YeETM1mffxQ', 'prensa-horizontal': 'D63zdwUzhXQ',
  'hack-squat': 'D5NAofeaa58', 'peso-muerto-rumano': 'rjvlSfZ-PQw', 'peso-muerto': '7Sjfm61-HC4',
  'rumano-mancuernas': 'yxLk9X5C7RU', 'swing-kb': '12v0lWy_qT0', 'puente-gluteo': 'NUFvi-gPojg',
  'hip-thrust': 'efe-QObKAZU', 'hip-thrust-maquina': 'gdUC0EFGWfQ', 'zancada-atras': 'iQcb_o9kNiE',
  'press-banca': 'jlFl7WJ1TzI', 'press-mancuernas': 'v-oZh21hDyI', 'press-maquina': 'd-gwsl5BlMQ',
  'flexiones': 'b2UagYWNErY', 'press-inclinado-maquina': 'O1hoMf5FtDQ', 'press-militar': '4I6gCfiIHlw',
  'press-hombro-maquina': 'A20O8ZMn190', 'pike': 'C0Yrir9kSXQ', 'press-hombro-bandas': 'VZyPv405b6E',
  'remo-barra': 'zmeGZ4I-C8w', 'remo-mancuerna': 'Pkr1WW3p05A', 'remo-polea': 'nwdptbhYjTw',
  'dominadas': 'ZZbQ8x9BW4U', 'jalon': 'EO9AmI-bu_0', 'pullover-mancuerna': 'NfCTdUmWYx0',
  'pullover-maquina': 'IgA67VlbiGc', 'superman': 'C6j6bza795E', 'extension-cuadriceps': 'GMFFZnDz6wE',
  'sentadilla-pared': '4W6u3Q_Nj2s', 'gemelos-sentado': 'rfkYC-mbQus', 'aperturas-mancuernas': 'OrlXQdNwNwM',
  'cruce-poleas': 'WNtBIde3Qks', 'flexiones-diamante': 'NO3fnbQr5nk', 'pec-deck': 'StdxZNWZeUI',
  'elevaciones-laterales': 'hgLpdwMtEEs', 'laterales-polea': 'jp070OTX3pA', 'laterales-bandas': 'eLQy1G8EaXM',
  'curl-barra': 'oHO6dV7aQbE', 'curl-mancuernas': 'qERAhN-qpaU', 'curl-martillo-cuerda': 'lI5r6DnQhC4',
  'curl-bandas': 'eBXEQ3v8fSY', 'extension-triceps-cuerda': 'HAS8uy73HqM', 'fondos-banco': 'H6r0fh2-YNU',
  'extension-triceps-maquina': 'w8SgkepYfME', 'face-pull': 'X-xCQ1gh-kA', 'aperturas-bandas': 'dGf0e8XriNc',
  'ytw': 'rGpqCrupSGA', 'plancha': 'hAqEhJb9oDs', 'dead-bug': 'XkTtXA3-IqU',
  'elevacion-piernas': '_QMu7MSAYQg', 'crunch-polea': 'ui3iEsYbXtI', 'plancha-lateral': '45t3tTcRcKE',
  'crunch-maquina': 'NpCfRO6RCl0', 'burpees': 'awbFx6HqWns', 'escaladores': '_0rXcBZjd7w',
  'jumping-jacks': '8cLAFjNtjDU', 'abductores-maquina': '-g5AF8wA740', 'aductores-maquina': 'udHXS4AD2iI',
};
for (const [id, vid] of Object.entries(TANDA6_VIDEOS_VERIFICADOS)) {
  if (VIDEOS_TECNICA[id] !== vid) {
    errores.push(`${id}: vídeo ${VIDEOS_TECNICA[id] || 'ausente'} distinto del verificado por contenido en la tanda 6 (${vid})`);
  }
  if (!base.some(e => e.id === id)) errores.push(`${id}: vídeo verificado fuera del catálogo base`);
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: con vídeo pero sin medio propio de reserva`);
}
for (const id of Object.keys(VIDEOS_TECNICA)) {
  if (!(id in TANDA6_VIDEOS_VERIFICADOS)) {
    errores.push(`${id}: vídeo sin verificar por contenido (tanda 6): no se añade por el título`);
  }
}
if (Object.keys(VIDEOS_TECNICA).length !== 63) {
  errores.push(`vídeos verificados: ${Object.keys(VIDEOS_TECNICA).length}, se esperaban 63 de 228 (165 sin vídeo con medio propio)`);
}
for (const e of base) {
  if (!VIDEOS_TECNICA[e.id] && !MEDIOS_PROPIOS_IDS.has(e.id)) {
    errores.push(`${e.id}: sin vídeo y sin medio propio inicio/fin que cubra la ficha`);
  }
}


// Tanda 7 máquinas+polea, texto/datos (auditoría 656, 2027-01-02;
// Daniel 12:51: preparar en local sin generar imágenes). Los 181
// auditados (85 máquina + 96 polea) enseñaban su ejercicio salvo los
// medios MAL/MAL-GRAVE de recorrido/estilo, que quedan para regenerar
// (7A-2+7B-2) y no se tocan aquí. Lo corregido sin tocar medios:
// pasos propios en estos 30 donde el genérico contradecía la imagen
// (invertidos de multipower en el orden de la imagen, escapular con
// brazos rectos, prensa a una pierna/pies bajos, extensión de cadera
// desde abajo/de rodillas, press de polea baja desde la cadera,
// aperturas a una mano, rotación interna desde fuera, curl en polea
// alta con el codo al hombro, extensión sobre la cabeza/tras la nuca,
// patada lateral, abducción a una pierna, rodillo de pie, hip thrust
// con la espalda en el banco o sentado reclinado, tibial a un pie,
// frontal a una mano), lado unilateral de curl femoral de pie y
// tibial en polea, nombre sentado (no tumbado) en gemelos en prensa
// horizontal con id estable, y patrón hombro_front para la elevación
// frontal (10: 2 base + 8 biblioteca, antes hombro_lat). Quedan
// fijados por huella y variante: sustituir un medio sin revisión
// visual o volver al texto/dato anterior rompe el lint.
const TANDA7_TEXTO_DATOS = {
  'press-cerrado-en-multipower': ['c29e79b25e0764fc', '3ff7909ba26d30bd', '868e323df551acb0'],
  'extension-de-triceps-con-peso-corporal-en-multipower': ['f904f3050554b3f5', '6a31822c03af09b3', '5e95cfc439aadd50'],
  'extension-de-triceps-tumbado-en-multipower-con-agarre-estrecho': ['310777fd2d699ea2', '6fa881a7304ee3ca', 'ed46bac14b581754'],
  'curl-femoral-en-maquina-de-palanca-de-pie': ['b53aa4a913a79f9d', '86f7caa155ce4aac', '9544a82f745a23f0'],
  'elevacion-de-gemelos-tumbado-en-prensa-horizontal': ['462e3a15803b4b26', 'a94858ab9d699e03', '24d0677062cd0fb7'],
  'remo-escapular-en-maquina-con-pecho-apoyado': ['823cc528445eeff5', '9c57138a007809e5', 'c011d48f4f0f04fe'],
  'prensa-de-piernas-a-una-pierna': ['1fba0bf37b0b4c9c', '6751624f9dfb93f1', '26f20853c48cfc51'],
  'prensa-de-piernas-con-pies-bajos': ['78a5e0604b2ee0f5', '80c22c53da3824e7', 'c7e3d5593d96905d'],
  'extension-inversa-de-cadera-en-multipower': ['ad8b475235f57fd2', '5cdeee38ba10ce05', 'a3afb1a677596565'],
  'extension-inversa-de-cadera-en-maquina': ['6b57d35d0076fc62', '0efa2fafd00e9840', '4df6af310a796a76'],
  'extension-de-cadera-en-maquina-de-pie': ['04ff931466ee58e5', 'bebe1303a2d5b699', '5432bba1b7f95c08'],
  'extension-de-cadera-de-rodillas-en-multipower': ['280f73ede2e4a7b5', 'b9804aac0622f247', 'f15cbf00d4b7a9f4'],
  'extension-de-cadera-en-maquina-a-una-pierna-de-pie': ['7f009f3c5e2cab6f', '9015fa1325c27947', 'c0767518c14bfd83'],
  'hip-thrust-a-una-pierna-en-maquina': ['5e304cf8a8ec020d', '1a656babb98c4618', 'cb14452cc49654e6'],
  'press-de-pecho-en-polea-baja-hacia-arriba': ['990e48ac332611a5', 'af12492e5138b225', '9b8f2523191cb8f7'],
  'aperturas-en-polea-alta-a-una-mano': ['04c21208adc69468', '0bde6f1cad7ada7b', '2ef5a927d052421d'],
  'retraccion-escapular-en-polea-sentado': ['6a25d2fbb6c98e30', '34149ff2e5c81535', '90a15ca2b67e78de'],
  'rotacion-interna-en-polea-a-una-mano': ['3eb0f666ccdc117d', '68d4bebbc860f4fc', 'cd248ec4fd923517'],
  'curl-en-polea-alta-a-una-mano': ['52f2f47008f8410a', '4645f5e8a0deca54', '7ff4765de3777230'],
  'curl-en-polea-alta-alterno': ['bb92c3ca354327b0', '579de60c2b30ece3', 'ac3988c9dc469218'],
  'extension-de-triceps-sobre-la-cabeza-en-polea-baja': ['60e3e8c66b49cb14', 'b1490f790d48ebe3', '5a98e6b3a1c0facb'],
  'extension-de-triceps-en-polea-tras-la-nuca-a-una-mano': ['b39be622168b41b9', '36dee3f4ea4389b0', '040b4804e20f646d'],
  'patada-lateral-de-gluteo-en-polea-baja': ['2415e1e335b3978e', 'ce94018320bf9bd6', '1c0949391550505c'],
  'abduccion-de-cadera-en-polea-sentado': ['1a9ee7524746e462', 'ed1d5388695adb6f', '4ac183a1218a0dcc'],
  'rodillo-de-muneca-en-polea': ['2bb58ac1220a363a', '850ae11be560ff19', '316c7c7114cdbb03'],
  'hip-thrust-en-polea': ['ae443dec0fb6ac18', '1465cc19c14dbae4', 'c45e73d7f29e3055'],
  'elevacion-tibial-anterior-en-polea-sentado': ['56e1181f386a9cae', '41f91f12016ce1ed', 'ad40213111a5e002'],
  'elevacion-tibial-anterior-en-polea-de-pie': ['dea91e4e2aca44b6', 'a4e728029b004f8c', 'a2abb1ffe9b67222'],
  'elevacion-frontal-en-polea-a-una-mano': ['f6bf9c83e7184632', 'e455a263272cd7e6', 'b9bed30f8b862193'],
  'extension-de-cadera-en-polea-a-una-pierna-inclinado': ['1e8b31dbf6e61244', 'dda2390c0da72738', '83110ce5e3c57225'],
};
const VARIANTE_TANDA7 = {
  'press-cerrado-en-multipower': e => /brazos extendidos/.test(pasosDibujo(e)[0]) && /Baja la barra al pecho/.test(pasosDibujo(e)[1]),
  'extension-de-triceps-con-peso-corporal-en-multipower': e => /brazos extendidos/.test(pasosDibujo(e)[0]) && /Flexiona los codos/.test(pasosDibujo(e)[1]),
  'extension-de-triceps-tumbado-en-multipower-con-agarre-estrecho': e => /brazos extendidos/.test(pasosDibujo(e)[0]) && /hacia la frente/.test(pasosDibujo(e)[1]),
  'curl-femoral-en-maquina-de-palanca-de-pie': e => e.tecnica?.lado === 'unilateral' && /una pierna apoyada/.test(pasosDibujo(e)[0]),
  'elevacion-de-gemelos-tumbado-en-prensa-horizontal': e => /sentado en prensa horizontal/i.test(e.nombre) && !/tumbado/i.test(e.nombre) && /^Sentado reclinado/.test(pasosDibujo(e)[0]),
  'remo-escapular-en-maquina-con-pecho-apoyado': e => guiaClave(e) === 'escapular' && /sin flexionar los codos/.test(pasosDibujo(e)[1]),
  'prensa-de-piernas-a-una-pierna': e => /un pie en el centro/.test(pasosDibujo(e)[0]),
  'prensa-de-piernas-con-pies-bajos': e => /pies bajos/.test(pasosDibujo(e)[0]) && !/centro de la plataforma/.test(pasosDibujo(e).join(' ')),
  'extension-inversa-de-cadera-en-multipower': e => /piernas abajo flexionadas/.test(pasosDibujo(e)[0]),
  'extension-inversa-de-cadera-en-maquina': e => /piernas abajo flexionadas/.test(pasosDibujo(e)[0]),
  'extension-de-cadera-en-maquina-de-pie': e => /adelantada en la plataforma/.test(pasosDibujo(e)[0]),
  'extension-de-cadera-de-rodillas-en-multipower': e => /^De rodillas/.test(pasosDibujo(e)[0]),
  'extension-de-cadera-en-maquina-a-una-pierna-de-pie': e => /a una pierna/.test(pasosDibujo(e)[0]) && /adelantada/.test(pasosDibujo(e)[0]),
  'hip-thrust-a-una-pierna-en-maquina': e => /^Sentado reclinado/.test(pasosDibujo(e)[0]) && !/tumbado/i.test(pasosDibujo(e).join(' ')),
  'press-de-pecho-en-polea-baja-hacia-arriba': e => /junto a la cadera/.test(pasosDibujo(e)[0]) && /hacia arriba/.test(pasosDibujo(e)[1]),
  'aperturas-en-polea-alta-a-una-mano': e => /brazo abierto arriba/.test(pasosDibujo(e)[0]) && /frente del abdomen/.test(pasosDibujo(e)[1]),
  'retraccion-escapular-en-polea-sentado': e => guiaClave(e) === 'escapular' && /sin flexionar los codos/.test(pasosDibujo(e)[1]),
  'rotacion-interna-en-polea-a-una-mano': e => /girado hacia fuera/.test(pasosDibujo(e)[0]) && /hacia dentro/.test(pasosDibujo(e)[1]),
  'curl-en-polea-alta-a-una-mano': e => /codo a la altura del hombro/.test(pasosDibujo(e)[0]) && !/codos pegados/.test(pasosDibujo(e).join(' ')),
  'curl-en-polea-alta-alterno': e => /codos a la altura de los hombros/.test(pasosDibujo(e)[0]) && /alterna/.test(pasosDibujo(e)[1]),
  'extension-de-triceps-sobre-la-cabeza-en-polea-baja': e => /junto a la cabeza/.test(pasosDibujo(e)[0]) && /sobre la cabeza/.test(pasosDibujo(e)[1]),
  'extension-de-triceps-en-polea-tras-la-nuca-a-una-mano': e => /tras la nuca/.test(pasosDibujo(e)[0]) && /sobre la cabeza/.test(pasosDibujo(e)[1]),
  'patada-lateral-de-gluteo-en-polea-baja': e => guiaClave(e) === 'abductores' && /hacia el lado/.test(pasosDibujo(e)[1]) && !/pierna de trabajo atrás/.test(pasosDibujo(e).join(' ')),
  'abduccion-de-cadera-en-polea-sentado': e => /pierna que trabaja/.test(pasosDibujo(e)[0]) && !/Abre las piernas/.test(pasosDibujo(e).join(' ')),
  'rodillo-de-muneca-en-polea': e => guiaClave(e) === 'antebrazo_giro' && /^De pie, brazos al frente/.test(pasosDibujo(e)[0]) && !/antebrazo apoyado/i.test(pasosDibujo(e).join(' ')),
  'hip-thrust-en-polea': e => /Espalda alta en el banco/.test(pasosDibujo(e)[0]) && !/tumbado/i.test(pasosDibujo(e).join(' ')),
  'elevacion-tibial-anterior-en-polea-sentado': e => e.tecnica?.lado === 'unilateral' && /un pie con el cable/.test(pasosDibujo(e)[0]),
  'elevacion-tibial-anterior-en-polea-de-pie': e => e.tecnica?.lado === 'unilateral' && /un pie con el cable/.test(pasosDibujo(e)[0]),
  'elevacion-frontal-en-polea-a-una-mano': e => e.patron === 'hombro_front' && /al frente hasta la altura del hombro/.test(pasosDibujo(e)[1]),
  'extension-de-cadera-en-polea-a-una-pierna-inclinado': e => /pierna que trabaja abajo/.test(pasosDibujo(e)[0]) && !/pierna de trabajo atrás/.test(pasosDibujo(e).join(' ')),
};
for (const [id, huellas] of Object.entries(TANDA7_TEXTO_DATOS)) {
  const e = biblioteca.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 7 fuera de la biblioteca 656`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 7 sin medio propio inicio/fin`);
  if (!VARIANTE_TANDA7[id](e)) {
    errores.push(`${id}: nombre/texto/pasos/lado/patrón ya no describen el medio auditado de la tanda 7`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) {
      errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, auditada ${huellas[i]})`);
    }
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio auditado`);
  });
}
// Patrón frontal: ninguna elevación frontal queda en hombro_lat y
// ningún lateral se cuela en hombro_front (tanda 7, dato de 34 polea).
for (const e of EJERCICIOS) {
  if (/^elevaci/i.test(e.nombre) && /frontal/i.test(e.nombre) && e.patron !== 'hombro_front') {
    errores.push(`${e.id}: elevación frontal con patrón ${e.patron}, no hombro_front`);
  }
  if (e.patron === 'hombro_front' && !/frontal/i.test(e.nombre)) {
    errores.push(`${e.id}: patrón hombro_front sin frontal en el nombre`);
  }
}


// Tanda 7 barra y barra Z 7C-1, texto/datos (auditoría 656,
// 2027-01-02; Daniel 13:07: preparar en local sin generar imágenes).
// Los 71 auditados (61 barra + 10 barra Z) enseñaban su ejercicio
// salvo los medios MAL de recorrido/escena (6, 14, 54), que quedan
// para regenerar (7C-2) y no se tocan aquí. Lo corregido sin tocar
// medios: pasos propios en 27 donde el genérico contradecía la
// imagen (8 invertidos en el orden de la imagen, 4 pausas dichas y
// 15 donde el genérico contradecía la variante o la postura), lado
// unilateral de encogimientos y peso muerto con barra anclada,
// patrón bisagra del tirón parcial desde soportes, hexagonal como
// sentadilla con su guía y guía propia en press anclado a dos manos,
// curl arrastrado y talones elevados. Quedan fijados por huella y
// variante: sustituir un medio sin revisión visual o volver al
// texto/dato anterior rompe el lint.
const TANDA7_BARRA_TEXTO_DATOS = {
  'tiron-parcial-con-barra-desde-soportes': ['9fb529689513b4a9', 'efbae04863330f58', '7bf7e8f80fec7582'],
  'press-cerrado-con-barra-z': ['b388a62d95bd58a5', '02c13696ba44d8b0', 'd32603ea273a352d'],
  'press-de-suelo-con-agarre-estrecho-con-barra': ['4d006d91019eee20', '1b6d1a68ee082e53', 'ac3d912fbb1ebbf3'],
  'press-jm-con-barra-libre': ['333cd45327e43901', 'c36f8b64ca24348e', '07d9bee07258146f'],
  'peso-muerto-con-barra-hexagonal': ['0d23ca2bcb3d9d9f', 'ab6f3f7aced5bb7e', 'f35ceb032a1d1d6a'],
  'peso-muerto-con-barra-desde-bloques': ['230f98799d1a13da', '2b3915d05c1dd148', '4bdaa8fd6d6b887e'],
  'peso-muerto-con-barra-y-deficit': ['e72871eb44d70502', 'c98b51634af8c08c', '9cf9bd63694a44e4'],
  'peso-muerto-con-barra-anclada': ['91705367a128216e', 'dd25e17f80d41696', 'd60f45a85a6a10e5'],
  'encogimientos-de-hombros-con-barra-anclada': ['ea500c26a4af75d2', '96f40c215e14cc57', 'db30e3bd901bf49b'],
  'press-de-banca-con-barra-y-pausa-en-el-pecho': ['5371c40d9875ebd8', '73c1a8c679230cd7', '15bfe6eeec351092'],
  'press-militar-con-barra-y-pausa': ['f4b2031e30bad364', '571ee13e5895465a', '4b41787e5ccf8211'],
  'sentadilla-con-barra-y-pausa-abajo': ['49293fbd28b4c4e1', '6e44c26aa6273963', 'e895437ec2209b38'],
  'peso-muerto-rumano-con-barra-y-pausa-bajo-la-rodilla': ['7f8715760900e552', 'cbfce68f0f584313', 'd72f539b0a1c5f4f'],
  'press-con-barra-anclada-a-dos-manos-de-pie-para-pecho': ['c50766c05eaa484b', 'e4663301645bf33c', 'e8c35641df8124e3'],
  'press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho': ['09985cd88ceb3a35', '872693c5a02d81db', '70205e4d532382a7'],
  'press-tras-nuca-sentado-con-barra': ['8665fe4512a43953', '37cc0d03cf7ec679', '84b338a985530285'],
  'curl-de-biceps-con-barra-y-agarre-ancho': ['7db28b8e40803806', '635c9201e2d061e8', 'beb9faeaa429936c'],
  'curl-arana-con-barra-z': ['7237ef2fe77d9bcf', '985846c16dfba8f2', 'dd860d2339773119'],
  'curl-arrastrado-con-barra': ['b2a8bdca9d19b603', '1d187a294def4dd0', '82b0c5052c57a503'],
  'extension-de-triceps-sobre-la-cabeza-con-barra-z-sentado': ['b3f66d7ae0616c10', 'e70f99eefb1c145f', '912e7a695a40847a'],
  'extension-de-triceps-con-peso-corporal-en-barra-baja': ['2149fd829943865e', 'e597bccdd233a3fa', '8127a158f8ed343e'],
  'sentadilla-sobre-la-cabeza-con-barra': ['e2451c55fd4544c6', 'dd2226ae815147d9', '7b7544ad3e6bdf03'],
  'sentadilla-con-barra-y-talones-elevados': ['5fb401526cd40031', '549ed98efa5a1be8', '53193378e762b158'],
  'sentadilla-dividida-con-barra': ['5a76591a2fea0b28', 'e66a62b33514e4de', '854415bac9f9b914'],
  'sentadilla-dividida-con-pie-delantero-elevado-con-barra': ['ad7c847f652750be', 'c7104305b337547a', '6d94eb2d4ef22f81'],
  'buenos-dias-sentado-con-barra': ['5fc4401fa102d9a8', '3141a6c2c645ac8e', '06ce886543a598bd'],
  'buenos-dias-con-barra-anclada': ['50b912e5d1d2bd0a', 'dd2b1e3c1db97e77', '11efb3880f9ff4c2'],
  'hip-thrust-con-barra-anclada': ['5a13d71069f1e365', '7aa1b036627da689', '3b3a51e886fbe73b'],
};
const VARIANTE_TANDA7_BARRA = {
  'tiron-parcial-con-barra-desde-soportes': e => e.patron === 'bisagra' && /en los soportes/.test(pasosDibujo(e)[0]) && /de pie erguido/.test(pasosDibujo(e)[1]),
  'press-cerrado-con-barra-z': e => /brazos extendidos/.test(pasosDibujo(e)[0]) && /barra Z al pecho/.test(pasosDibujo(e)[1]),
  'press-de-suelo-con-agarre-estrecho-con-barra': e => /en el suelo/.test(pasosDibujo(e)[0]) && /barra al pecho/.test(pasosDibujo(e)[1]),
  'press-jm-con-barra-libre': e => /brazos extendidos/.test(pasosDibujo(e)[0]) && /hacia la garganta/.test(pasosDibujo(e)[1]),
  'peso-muerto-con-barra-hexagonal': e => e.patron === 'sentadilla' && guiaClave(e) === 'sentadilla' && /barra hexagonal/.test(pasosDibujo(e).join(' ')) && !/rodillas casi fijas/.test(pasosDibujo(e).join(' ')),
  'peso-muerto-con-barra-desde-bloques': e => /sobre los bloques/.test(pasosDibujo(e)[0]) && /de pie erguido/.test(pasosDibujo(e)[1]),
  'peso-muerto-con-barra-y-deficit': e => /plataforma de déficit/.test(pasosDibujo(e)[0]) && /de pie erguido/.test(pasosDibujo(e)[1]),
  'peso-muerto-con-barra-anclada': e => e.tecnica?.lado === 'unilateral' && /con una mano/.test(pasosDibujo(e)[0]),
  'encogimientos-de-hombros-con-barra-anclada': e => e.tecnica?.lado === 'unilateral',
  'press-de-banca-con-barra-y-pausa-en-el-pecho': e => /pausa/.test(pasosDibujo(e).join(' ')) && /en el pecho/.test(pasosDibujo(e)[0]),
  'press-militar-con-barra-y-pausa': e => /pausa/.test(pasosDibujo(e)[0]),
  'sentadilla-con-barra-y-pausa-abajo': e => /pausa abajo/.test(pasosDibujo(e)[1]),
  'peso-muerto-rumano-con-barra-y-pausa-bajo-la-rodilla': e => /bajo la rodilla, pausa/.test(pasosDibujo(e)[1]),
  'press-con-barra-anclada-a-dos-manos-de-pie-para-pecho': e => guiaClave(e) === 'empuje_h' && /a dos manos/.test(pasosDibujo(e)[0]) && /los dos brazos/.test(pasosDibujo(e)[1]),
  'press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho': e => guiaClave(e) === 'empuje_h' && /^Arrodillado/.test(pasosDibujo(e)[0]) && /a dos manos/.test(pasosDibujo(e)[0]),
  'press-tras-nuca-sentado-con-barra': e => /tras la nuca/.test(pasosDibujo(e)[0]),
  'curl-de-biceps-con-barra-y-agarre-ancho': e => /codos fuera/.test(pasosDibujo(e).join(' ')) && !/codos pegados/.test(pasosDibujo(e).join(' ')),
  'curl-arana-con-barra-z': e => /brazos colgando libres/.test(pasosDibujo(e)[0]),
  'curl-arrastrado-con-barra': e => guiaClave(e) === 'curl_arrastrado' && /codos atrás/.test(pasosDibujo(e)[1]) && /pegada al cuerpo/.test(pasosDibujo(e)[1]),
  'extension-de-triceps-sobre-la-cabeza-con-barra-z-sentado': e => /junto a la cabeza/.test(pasosDibujo(e)[0]) && !/junto al cuerpo/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-con-peso-corporal-en-barra-baja': e => /cabeza bajo la barra/.test(pasosDibujo(e)[0]) && !/junto al cuerpo/.test(pasosDibujo(e).join(' ')),
  'sentadilla-sobre-la-cabeza-con-barra': e => /barra sobre la cabeza con los brazos extendidos/.test(pasosDibujo(e)[0]),
  'sentadilla-con-barra-y-talones-elevados': e => guiaClave(e) === 'sentadilla_talones' && /talones apoyados en la cuña/.test(pasosDibujo(e)[0]) && !/todo el pie/.test(pasosDibujo(e).join(' ')),
  'sentadilla-dividida-con-barra': e => /^Ya en posición dividida/.test(pasosDibujo(e)[0]),
  'sentadilla-dividida-con-pie-delantero-elevado-con-barra': e => /pie delantero elevado/.test(pasosDibujo(e)[0]),
  'buenos-dias-sentado-con-barra': e => /^Sentado en el banco/.test(pasosDibujo(e)[0]) && /Inclínate sentado/.test(pasosDibujo(e)[1]),
  'buenos-dias-con-barra-anclada': e => /extremo de la barra anclada agarrado al pecho/.test(pasosDibujo(e)[0]),
  'hip-thrust-con-barra-anclada': e => /^Espalda alta en el banco/.test(pasosDibujo(e)[0]) && !/tumbado/i.test(pasosDibujo(e).join(' ')),
};
for (const [id, huellas] of Object.entries(TANDA7_BARRA_TEXTO_DATOS)) {
  const e = biblioteca.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 7 barra fuera de la biblioteca 656`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 7 barra sin medio propio inicio/fin`);
  if (!VARIANTE_TANDA7_BARRA[id](e)) {
    errores.push(`${id}: nombre/texto/pasos/lado/patrón ya no describen el medio auditado de la tanda 7 barra`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) {
      errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, auditada ${huellas[i]})`);
    }
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio auditado`);
  });
}

// Tanda 7 mancuernas 7D-1, texto/datos (auditoría 656, 2027-01-02;
// Daniel 13:20: preparar en local sin generar imágenes). Los 115
// auditados enseñaban su ejercicio salvo los medios MAL-GRAVE/MAL de
// recorrido/estilo/variante (103, 21, 22, 24, 23, 84), que quedan para
// regenerar (7D-2) y no se tocan aquí; la retracción 23 tampoco se
// renombra sin decisión de Daniel. Lo corregido sin tocar medios:
// pasos propios en 50 donde el genérico contradecía la imagen (3
// invertidos en el orden de la imagen, alternos, pausa y sujeciones
// dichas y el resto de variantes/posturas), lado alternado del curl
// martillo cruzado y guía propia en arrastrado, talones elevados y
// las 4 inclinadas adelante. Quedan fijados por huella y variante.
const TANDA7_MANCUERNAS_TEXTO_DATOS = {
  'pullover-con-mancuerna-en-banco-inclinado': ['0c47c4fb7d95d708', '91ff6876809fc9b4', '84a4064251e480f9'],
  'curl-excentrico-a-una-mano-asistido-con-mancuerna': ['5123a359d62aff0c', '75448401f12430ff', '255dbf22328bbd27'],
  'press-jm-con-mancuernas': ['0d6cc396f3c5f17f', '33ef6e63813a3638', '65460a2b5d074c9e'],
  'press-de-banca-alterno-con-mancuernas': ['61f1f294ad5bc928', '827b2c7757c118fd', '045fa103b9b709da'],
  'press-inclinado-alterno-con-mancuernas': ['bbe6e457f083c3c5', 'a14b7bdeb5f1401d', 'cde55324794cc607'],
  'elevaciones-frontales-alternas-con-mancuernas': ['4ef74b68deb14fde', 'b21e46f009efc6d8', '2188bca02c2279de'],
  'curl-de-biceps-alterno-con-mancuernas-de-pie': ['26364fc2bed133f5', '634ea3db0ec2ca76', '59e557194e0ff9bf'],
  'curl-de-biceps-sentado-alterno-con-mancuernas': ['ada56221141ad223', '68a0ef2e4a67dbe5', 'cd82c9712ee9b1b6'],
  'curl-martillo-alterno-con-mancuernas': ['c68c4827c2fca09f', 'e1626a8f83036144', 'a24b069c68cc085f'],
  'curl-martillo-cruzado-al-pecho-con-mancuernas': ['52bb77e862825b54', 'd600e29cf5383043', '6cbc28d63e0876c6'],
  'peso-muerto-rumano-con-mancuernas-y-pausa-bajo-la-rodilla': ['a0b1895d6165e3d5', '21503c46d79c9f72', '537e6a74417d32a8'],
  'peso-muerto-rumano-isometrico-a-una-pierna-con-mancuerna': ['66f656cf96349c1c', 'c7f614b3f38e074d', 'd24955dc3be07b67'],
  'sujecion-de-puntillas-con-mancuerna-a-una-pierna': ['a6664d9aacb32ced', 'f7269aee28feff69', 'ff8dbb15f46f7444'],
  'press-con-mancuernas-juntas-en-banco-inclinado': ['243d1db3951218a1', '30a7f1bcf2faa029', '4d8b5a9e056ae578'],
  'press-cruzado-tumbado-a-una-mano-con-mancuerna': ['63adc6da61f476d4', 'cb1ccc68d4bcd049', 'e095957b9d1e05ba'],
  'elevaciones-laterales-con-recorrido-parcial-con-mancuernas': ['33d6723c73efa49f', '064aaa0e596e46fa', '423cecca854ef271'],
  'elevacion-frontal-con-pecho-apoyado-con-mancuernas': ['d104adb48fe8a965', 'a54a6c2c52d00702', 'e5508699ed31e45e'],
  'press-cubano-con-mancuernas': ['4d29ff612ecf46f6', '37397c9346a49777', '288464f72d44a10b'],
  'curl-inclinado-a-una-mano-con-mancuerna': ['5a5dd4a794e9ce75', 'd8951747eab8f367', 'df37e5bbc63987a2'],
  'curl-predicador-a-una-mano-con-mancuerna': ['32b22a61291244a0', '9f2c63236ba65210', '412c76c31e0ce32b'],
  'curl-arana-a-una-mano-con-mancuerna': ['b50b23ab361c6718', '4ac5b75040e0a0af', '3ca8f21403d99258'],
  'curl-martillo-inclinado-con-mancuernas': ['7a7765ef1363dc4d', '9d532c6cb3f75a4b', '6c40edc7c8c2fdf8'],
  'curl-zottman-sentado-con-mancuernas': ['96de1eb26c615a63', 'c9418b63e36e0a7f', '8351af1a9340d03a'],
  'curl-zottman-a-una-mano-con-mancuerna': ['e773f9e02ab233cf', 'd28b9ad3b3290dbd', 'aaffbbeeedf9632e'],
  'curl-de-biceps-con-mancuernas-y-rotacion-de-muneca': ['aef931f1d035c83e', 'ab3b07ec381643a7', 'ecca6606314e8a1e'],
  'curl-arrastrado-con-mancuernas': ['f1562b4074ffcbab', '619aa70310683441', '6aedf4f445180b8e'],
  'extension-de-triceps-sobre-la-cabeza-con-mancuerna-a-dos-manos': ['8b56539f22fd7753', '98ade58fbfe53a4d', '75adc53d1ba60ab2'],
  'extension-de-triceps-tumbado-a-una-mano-cruzada-con-mancuerna': ['ff06f8f50668b04e', 'cbdd6b4e10e091f9', 'ba661f33e2ca56ca'],
  'press-tate-con-mancuernas': ['f01d49a1087b8858', '6a378b529b6ab1e8', '2472f1a88b34f8cb'],
  'sentadilla-sobre-la-cabeza-con-mancuerna-a-una-mano': ['82ec21bb28945f87', 'efd0580f6126cbb0', '3b24f47d1735ec02'],
  'sentadilla-con-mancuerna-al-pecho-y-talones-elevados': ['08e78540aa55d71c', '69a75b55cfea4dc1', '1c1ee6a85f3d3e12'],
  'sentadilla-dividida-con-mancuernas': ['b5702f79801ffc89', 'a0cf4e9ce47d2e0d', 'c87a20d64d0e4c74'],
  'sentadilla-dividida-con-pie-delantero-elevado-con-mancuernas': ['4821e1ff0aac3f6a', '608adaccf221bb55', '9dbeed4ee6cc0a45'],
  'sentadilla-bulgara-inclinado-adelante-con-mancuernas': ['9ee53b9cc11a41b7', '684c3086751a1cea', '941773bfac35056d'],
  'sentadilla-dividida-inclinado-adelante-con-mancuernas': ['d9cdb7d3659e6b44', '0a36e644158537dd', 'ffaf288a3f521425'],
  'zancada-con-pie-delantero-elevado-con-mancuernas': ['445586b2194fcd4c', '7fee56c1b2200d7f', '34b049c470f547b2'],
  'sentadilla-a-una-pierna-con-mancuerna': ['85b4235c0adb607a', '40dee180be9353ff', '5e98018f3c608a43'],
  'sentadilla-con-salto-con-mancuernas': ['4e0745e2ce05adc3', 'eea39300f2d24842', '09fcc533b4137185'],
  'buenos-dias-con-mancuernas': ['0fff54e13c7e0c92', '6264d49d5ef61a4c', 'f8adaafff1fd3386'],
  'puente-rana-con-mancuerna': ['c8f6edcb3a21b7ed', '50392e149c786599', '1826ca63a7b39324'],
  'zancada-inversa-inclinado-adelante-con-mancuernas': ['173ef1d25769cf19', '062662d12ac67a64', 'dc1a0ce6f2dc0916'],
  'zancada-caminando-inclinado-adelante-con-mancuernas': ['58c01392c5ef5380', '901039f8cafb9465', '17c91a5d8c7afc5d'],
  'subida-al-cajon-inclinado-adelante-con-mancuernas': ['64165e3f2d00f27a', '8d60a46ef2eec8c3', 'd042050d23668e13'],
  'zancada-lateral-inclinado-adelante-con-mancuerna': ['92acb174cb03bb5e', '3de9709916debfc5', 'f6ee80a1f981ccb2'],
  'zancada-lateral-profunda-con-mancuerna-para-aductores': ['19d022e7b662d426', '8f6e19eeba35c33b', 'd5bb7c442d6a886a'],
  'elevacion-de-soleo-de-pie-con-rodillas-flexionadas-con-mancuernas': ['926af05e04579822', 'ec05dab41a92a5d2', '27d8e81116180c88'],
  'lenador-con-mancuerna': ['2d890d4684a49dbd', 'b456cd5781bb7f73', '6b335266436b5b72'],
  'brazo-y-pierna-contrarios-boca-arriba-con-mancuerna': ['2113f42bc11fab16', '853c72efa62be379', 'ea55325be70a2e88'],
  'sujecion-lateral-con-mancuerna-de-pie': ['17e11b8c0a6ec992', '0cc18e08d5a68a27', '7e966e7e512c6512'],
  'hip-thrust-a-una-pierna-con-mancuerna': ['78990af5fbadc311', '12fff23e58bbb055', '325c351bbba751de'],
};
const VARIANTE_TANDA7_MANCUERNAS = {
  'pullover-con-mancuerna-en-banco-inclinado': e => /sobre el pecho/.test(pasosDibujo(e)[0]) && /tras la cabeza/.test(pasosDibujo(e)[1]),
  'curl-excentrico-a-una-mano-asistido-con-mancuerna': e => /asiste para subir/.test(pasosDibujo(e)[0]) && /Baja despacio/.test(pasosDibujo(e)[1]),
  'press-jm-con-mancuernas': e => /brazos extendidos/.test(pasosDibujo(e)[0]) && /hacia la garganta/.test(pasosDibujo(e)[1]),
  'press-de-banca-alterno-con-mancuernas': e => /una mancuerna arriba/.test(pasosDibujo(e)[0]) && /alterna/.test(pasosDibujo(e)[1]),
  'press-inclinado-alterno-con-mancuernas': e => /una mancuerna arriba/.test(pasosDibujo(e)[0]) && /alterna/.test(pasosDibujo(e)[1]),
  'elevaciones-frontales-alternas-con-mancuernas': e => /mancuernas abajo/.test(pasosDibujo(e)[0]) && /alterna/.test(pasosDibujo(e)[1]),
  'curl-de-biceps-alterno-con-mancuernas-de-pie': e => /brazos estirados/.test(pasosDibujo(e)[0]) && /alterna/.test(pasosDibujo(e)[1]),
  'curl-de-biceps-sentado-alterno-con-mancuernas': e => /Sentado/.test(pasosDibujo(e)[0]) && /alterna/.test(pasosDibujo(e)[1]),
  'curl-martillo-alterno-con-mancuernas': e => /agarre martillo/.test(pasosDibujo(e)[0]) && /alterna/.test(pasosDibujo(e)[1]),
  'curl-martillo-cruzado-al-pecho-con-mancuernas': e => e.tecnica?.lado === 'alternado' && /agarre martillo/.test(pasosDibujo(e)[0]) && /Cruza una mancuerna al pecho contrario/.test(pasosDibujo(e)[1]),
  'peso-muerto-rumano-con-mancuernas-y-pausa-bajo-la-rodilla': e => /Erguido/.test(pasosDibujo(e)[0]) && /bajo la rodilla, pausa/.test(pasosDibujo(e)[1]),
  'peso-muerto-rumano-isometrico-a-una-pierna-con-mancuerna': e => /a una pierna/.test(pasosDibujo(e)[0]) && /aguanta la posición/.test(pasosDibujo(e)[1]),
  'sujecion-de-puntillas-con-mancuerna-a-una-pierna': e => /ya de puntillas/.test(pasosDibujo(e)[0]) && /Aguanta de puntillas/.test(pasosDibujo(e)[1]),
  'press-con-mancuernas-juntas-en-banco-inclinado': e => /mancuernas juntas/.test(pasosDibujo(e)[0]) && /manteniendo las mancuernas juntas/.test(pasosDibujo(e)[1]),
  'press-cruzado-tumbado-a-una-mano-con-mancuerna': e => /junto al pecho/.test(pasosDibujo(e)[0]) && /cruzando el brazo sobre el pecho/.test(pasosDibujo(e)[1]),
  'elevaciones-laterales-con-recorrido-parcial-con-mancuernas': e => /mancuernas a los lados/.test(pasosDibujo(e)[0]) && /recorrido parcial/.test(pasosDibujo(e)[1]),
  'elevacion-frontal-con-pecho-apoyado-con-mancuernas': e => /Pecho apoyado/.test(pasosDibujo(e)[0]) && /solo hasta la altura de los hombros/.test(pasosDibujo(e)[1]),
  'press-cubano-con-mancuernas': e => /remo al cuello/.test(pasosDibujo(e)[0]) && /sobre la cabeza/.test(pasosDibujo(e)[1]),
  'curl-inclinado-a-una-mano-con-mancuerna': e => /colgando tras el tronco/.test(pasosDibujo(e)[0]) && /sin adelantar el codo/.test(pasosDibujo(e)[1]),
  'curl-predicador-a-una-mano-con-mancuerna': e => /almohadilla predicador/.test(pasosDibujo(e)[0]) && /sin despegar el codo/.test(pasosDibujo(e)[1]),
  'curl-arana-a-una-mano-con-mancuerna': e => /colgando libre/.test(pasosDibujo(e)[0]) && /sin adelantar el codo/.test(pasosDibujo(e)[1]),
  'curl-martillo-inclinado-con-mancuernas': e => /colgando tras el tronco/.test(pasosDibujo(e)[0]) && /sin adelantar los codos/.test(pasosDibujo(e)[1]),
  'curl-zottman-sentado-con-mancuernas': e => /palmas hacia delante/.test(pasosDibujo(e)[0]) && /gira las muñecas/.test(pasosDibujo(e)[1]),
  'curl-zottman-a-una-mano-con-mancuerna': e => /palma hacia delante/.test(pasosDibujo(e)[0]) && /gira la muñeca/.test(pasosDibujo(e)[1]),
  'curl-de-biceps-con-mancuernas-y-rotacion-de-muneca': e => /agarre neutro/.test(pasosDibujo(e)[0]) && /girando las muñecas/.test(pasosDibujo(e)[1]),
  'curl-arrastrado-con-mancuernas': e => guiaClave(e) === 'curl_arrastrado' && /pegadas a los muslos/.test(pasosDibujo(e)[0]) && /codos atrás/.test(pasosDibujo(e)[1]),
  'extension-de-triceps-sobre-la-cabeza-con-mancuerna-a-dos-manos': e => /junto a la cabeza/.test(pasosDibujo(e)[0]) && /sobre la cabeza/.test(pasosDibujo(e)[1]),
  'extension-de-triceps-tumbado-a-una-mano-cruzada-con-mancuerna': e => /junto a la cabeza/.test(pasosDibujo(e)[0]) && /cruzando la mano/.test(pasosDibujo(e)[1]),
  'press-tate-con-mancuernas': e => /codos fuera/.test(pasosDibujo(e)[0]) && /sin cerrar los codos/.test(pasosDibujo(e)[1]),
  'sentadilla-sobre-la-cabeza-con-mancuerna-a-una-mano': e => /sobre la cabeza con el brazo extendido/.test(pasosDibujo(e)[0]) && /sobre la cabeza/.test(pasosDibujo(e)[1]),
  'sentadilla-con-mancuerna-al-pecho-y-talones-elevados': e => guiaClave(e) === 'sentadilla_talones' && /talones apoyados en la cuña/.test(pasosDibujo(e)[0]) && /peso en el antepié/.test(pasosDibujo(e)[1]),
  'sentadilla-dividida-con-mancuernas': e => /Ya en posición dividida/.test(pasosDibujo(e)[0]) && /sin juntar los pies/.test(pasosDibujo(e)[1]),
  'sentadilla-dividida-con-pie-delantero-elevado-con-mancuernas': e => /pie delantero elevado/.test(pasosDibujo(e)[0]) && /sin bajar el pie delantero/.test(pasosDibujo(e)[1]),
  'sentadilla-bulgara-inclinado-adelante-con-mancuernas': e => guiaClave(e) === 'zancada_inclinada' && /posición búlgara/.test(pasosDibujo(e)[0]) && /tronco inclinado adelante/.test(pasosDibujo(e)[1]),
  'sentadilla-dividida-inclinado-adelante-con-mancuernas': e => guiaClave(e) === 'zancada_inclinada' && /Ya en posición dividida/.test(pasosDibujo(e)[0]) && /tronco inclinado adelante/.test(pasosDibujo(e)[1]),
  'zancada-con-pie-delantero-elevado-con-mancuernas': e => /frente a la plataforma/.test(pasosDibujo(e)[0]) && /sobre la plataforma/.test(pasosDibujo(e)[1]),
  'sentadilla-a-una-pierna-con-mancuerna': e => /pierna libre extendida al frente/.test(pasosDibujo(e)[0]) && /con la libre al frente/.test(pasosDibujo(e)[1]),
  'sentadilla-con-salto-con-mancuernas': e => /Abajo en sentadilla/.test(pasosDibujo(e)[0]) && /en el aire/.test(pasosDibujo(e)[1]),
  'buenos-dias-con-mancuernas': e => /mancuernas agarradas al pecho/.test(pasosDibujo(e)[0]) && /mancuernas al pecho/.test(pasosDibujo(e)[1]),
  'puente-rana-con-mancuerna': e => /plantas de los pies juntas/.test(pasosDibujo(e)[0]) && /plantas juntas/.test(pasosDibujo(e)[1]),
  'zancada-inversa-inclinado-adelante-con-mancuernas': e => guiaClave(e) === 'zancada_inclinada' && /tronco inclinado adelante/.test(pasosDibujo(e)[0]) && /tronco inclinado adelante/.test(pasosDibujo(e)[1]),
  'zancada-caminando-inclinado-adelante-con-mancuernas': e => guiaClave(e) === 'zancada_inclinada' && /tronco inclinado adelante/.test(pasosDibujo(e)[0]) && /tronco inclinado adelante/.test(pasosDibujo(e)[1]),
  'subida-al-cajon-inclinado-adelante-con-mancuernas': e => /tronco inclinado adelante/.test(pasosDibujo(e)[0]) && /inclinado adelante/.test(pasosDibujo(e)[1]),
  'zancada-lateral-inclinado-adelante-con-mancuerna': e => /a dos manos/.test(pasosDibujo(e)[0]) && /Paso lateral inclinado adelante/.test(pasosDibujo(e)[1]),
  'zancada-lateral-profunda-con-mancuerna-para-aductores': e => /pies anchos/.test(pasosDibujo(e)[0]) && /zancada lateral profunda/.test(pasosDibujo(e)[1]),
  'elevacion-de-soleo-de-pie-con-rodillas-flexionadas-con-mancuernas': e => /rodillas flexionadas/.test(pasosDibujo(e)[0]) && /sin estirar las rodillas flexionadas/.test(pasosDibujo(e)[1]),
  'lenador-con-mancuerna': e => /arriba a un lado/.test(pasosDibujo(e)[0]) && /en diagonal/.test(pasosDibujo(e)[1]),
  'brazo-y-pierna-contrarios-boca-arriba-con-mancuerna': e => /Boca arriba/.test(pasosDibujo(e)[0]) && /pierna contraria/.test(pasosDibujo(e)[1]),
  'sujecion-lateral-con-mancuerna-de-pie': e => /como una maleta/.test(pasosDibujo(e)[0]) && /sin inclinarte hacia la mancuerna/.test(pasosDibujo(e)[1]),
  'hip-thrust-a-una-pierna-con-mancuerna': e => /Espalda alta en el banco/.test(pasosDibujo(e)[0]) && /a una pierna/.test(pasosDibujo(e)[1]) && !/tumbado/i.test(pasosDibujo(e).join(' ')),
};
for (const [id, huellas] of Object.entries(TANDA7_MANCUERNAS_TEXTO_DATOS)) {
  const e = biblioteca.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 7 mancuernas fuera de la biblioteca 656`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 7 mancuernas sin medio propio inicio/fin`);
  if (!VARIANTE_TANDA7_MANCUERNAS[id](e)) {
    errores.push(`${id}: nombre/texto/pasos/lado/guía ya no describen el medio auditado de la tanda 7 mancuernas`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) {
      errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, auditada ${huellas[i]})`);
    }
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio auditado`);
  });
}

// Tanda 7 banda 7E-1 (auditoría 656, 2027-01-02): 68 fichas con
// pasos propios/lado/patrón/guía contra su medio auditado; huella del
// medio para que sustituirlo exija revisión visual. Sin tocar medios:
// encogimientos 14 y rotación 78 quedan para regenerar en 7E-2.
const TANDA7_BANDA_TEXTO_DATOS = {
  'press-de-pecho-con-banda-a-una-mano-de-pie': ['4ca898cc885339ea', '047e2afc4a290743', '088836f644ecb188'],
  'press-de-pecho-inclinado-con-banda': ['bc12fe8b3a6539ff', 'c64c3155944d0cf7', '50913e02be791d72'],
  'aperturas-con-banda-a-una-mano-de-pie': ['0273e428f6827e5b', 'e662546c71e329c3', 'fdfb0cff5ef588cd'],
  'flexiones-a-una-mano-asistidas-con-banda': ['558cca2d999ae020', '33c50f330ef049ab', 'ae0491f17a230407'],
  'jalon-con-banda-a-una-mano-arrodillado': ['2dbe8675ad1b7dbd', 'd40c26834a927f37', '3552ddd5b81a9729'],
  'remo-inclinado-con-banda-a-dos-manos': ['6f89f7a24e53318f', '1c9b17e3360e807a', '8620c18650cf1218'],
  'extension-lumbar-con-banda-de-pie': ['d09a7fe081f8d887', 'dbc9853f64857ed9', 'dbe24fa510436e7c'],
  'press-de-hombros-con-banda-a-una-mano': ['a0a636074d064af5', 'a41bb1d8f972c29a', 'bbe810329b284c62'],
  'elevacion-lateral-con-banda-a-una-mano': ['cc02402acee9618e', '860295a8a5cbf7e9', 'aa4f7ddd967912ac'],
  'pajaros-inclinado-con-banda': ['9b51954ab067e338', '2af34dc545042003', '1fecd1935b772f9b'],
  'aperturas-posteriores-con-banda-a-una-mano': ['91434d6ddc66b209', 'ef80e95ab05d2e3e', '77e98a6f5a9748cb'],
  'tiron-a-la-cara-con-banda': ['3e4894e2161bc106', '23a1b97518430d3c', 'd0a38650615a4e50'],
  'elevacion-en-y-con-banda': ['5cf9452833f34370', 'f3a0127b9961aba6', 'cfc1178c45843ed8'],
  'curl-predicador-con-banda': ['e190d1bd682780fc', 'f4419cf69adbf931', 'a478d056a10031c7'],
  'curl-de-biceps-sentado-con-banda-a-dos-manos': ['2a2d704fd777c504', '350cd3503cca35d1', '33b8c23cb0538add'],
  'curl-de-biceps-con-banda-tras-la-espalda': ['af488fdc40520077', 'ce56fec27ccfb81c', '9db03696309ef69a'],
  'curl-martillo-con-banda': ['9a0f92b8d10d487c', 'cc91a81708415461', 'a68e3ba606202512'],
  'curl-con-banda-a-una-mano-arrodillado': ['68b16ab479be933b', '52ab36e245a4d6e5', '45143f48c82dcddb'],
  'curl-de-biceps-arrodillado-con-banda-a-dos-manos': ['0f35b832390a082e', 'a08187a9769bd7c6', '13b7cfc901b7e231'],
  'extension-de-triceps-sobre-la-cabeza-con-banda': ['e66cf7681430533d', '01513a87b2b75e0d', 'bee93c9ad74c9c3d'],
  'patada-de-triceps-con-banda-a-una-mano': ['b17bff10a882a957', '0a3fd45b4c94a239', '3e52b0f022446015'],
  'extension-de-triceps-con-banda-a-una-mano-de-pie': ['746b90f927a523d3', '325bda1ea9e023ef', '4bb5ecf6cc72e050'],
  'extension-de-triceps-inclinado-con-banda-a-dos-manos': ['4277e2c77f46973e', 'c5531223fe5d766e', 'c56273b8848b61aa'],
  'extension-de-triceps-con-banda-sobre-la-cabeza-a-una-mano': ['88722055922109b1', '274910ebeb08ed96', 'caa7f5b698b6eb31'],
  'sentadilla-frontal-con-banda': ['c781bfd5e7a98bd9', '2297e489dde4e364', '4287a7013f42f59f'],
  'sentadilla-con-banda-y-talones-elevados': ['f79391427e0a7d54', 'b6ad4b6dc839cd49', '81f449e779e7130b'],
  'sentadilla-dividida-con-banda': ['c180510dc845690e', '79992fafffe1b30e', 'f533e570d658e86a'],
  'sentadilla-a-una-pierna-asistida-con-banda': ['259eef070a03fb3f', '26ec57d154e97d36', '31f0dbdf981f4e65'],
  'extension-de-cuadriceps-con-banda-a-una-pierna': ['789310d3802cb594', '4547b4bcd134445d', '829aff09585ba1a9'],
  'peso-muerto-rumano-con-banda-a-una-pierna': ['74c7c2d56490fbaf', '3f5b752bbe594345', '66e438f7f985ae4a'],
  'buenos-dias-con-banda': ['4e9b93fcb8d94294', 'e0445fc33091dca7', '68c69ee4a6c70a37'],
  'peso-muerto-a-una-pierna-con-banda': ['e83e33ac787bd495', '34d2f9bf9efc5fde', 'f30ef16f4ab79d8d'],
  'peso-muerto-con-banda-desde-el-suelo': ['899b8d9c85d73604', 'f1bae4a826d345b6', 'eecd36590ecd8620'],
  'curl-femoral-con-banda-de-pie': ['28e4b66d4184771f', 'aebd01e5f1720659', '9bd1e7d8ce1a033c'],
  'curl-femoral-tumbado-con-banda-a-una-pierna': ['4c091ed4cc4c3d30', '58549401e077dbae', '6ae28252134d117b'],
  'curl-femoral-arrodillado-con-banda-a-una-pierna': ['05e3c26ecb468cfa', 'a0d6eebc5de415a0', '2fa269439d4df366'],
  'curl-femoral-sentado-con-banda': ['a5361071e98114eb', '069663e63427983c', '7732b700d419bb7b'],
  'deslizamiento-de-talones-con-banda': ['4c5975ac2af66b75', '3e6bef22acd9c1e0', '34383ed784797f53'],
  'hip-thrust-con-banda': ['050dc55e1b13aeb7', 'eb01d81e7c02aa86', '0a729a22e26a15be'],
  'puente-de-gluteo-a-una-pierna-con-banda': ['b67c40d55e3d81ec', 'e1adc1ad473954eb', '77c032e6841291eb'],
  'extension-de-cadera-en-banco-romano-con-banda': ['7988cb2a9fb03353', '1ce3c518a6f34642', '1009905a2afa9a1e'],
  'extension-de-cadera-con-banda-de-pie': ['51e52a412c138e5b', '1d453a3e2c9ddc20', 'add057f0dd6f83fb'],
  'patada-de-gluteo-en-cuadrupedia-con-banda': ['5bee4b9a164b847b', '943c9674dce1ba61', '08adcaecfc2b0753'],
  'abduccion-de-cadera-con-banda-de-pie': ['750a3f244cdf87ad', 'e8454d3d08ef3bc7', '8776f6a4c5be797e'],
  'abduccion-de-cadera-tumbado-de-lado-con-banda': ['24fdfed79c79f365', '0363dec3f423014f', 'f5e48e9e1def04a7'],
  'almeja-con-banda-tumbado-de-lado': ['e5784665ae108ded', 'd1f5a752a32f25d2', '022510958f3697b2'],
  'abduccion-en-puente-de-gluteo-con-banda': ['cd41f5c099902496', '70dfb0dcc2491055', 'ad6634a3ced61dca'],
  'sentadilla-con-banda-en-las-rodillas': ['ff5297b91e73515e', '6c5acee230b0e0fa', 'e87d801f4e0cde88'],
  'sentadilla-sumo-con-banda-en-las-rodillas': ['cac6c3f1be82fba7', 'cafc424ad3a78589', 'b335b42c99b59cc2'],
  'peso-muerto-sumo-con-banda-para-gluteos': ['b58de7cae8a49891', '7b486f7f519375f6', '69339864303a9629'],
  'sentadilla-bulgara-con-banda-inclinado-adelante': ['f689fe2b06924e51', '6f61f53047390cae', '8cd54cc5821a5a9a'],
  'puente-de-gluteo-con-pies-en-banco-y-banda': ['655706f4564c9f4f', '143a723e9b008629', 'fdffaab05db3433e'],
  'elevacion-de-gemelos-sentado-con-banda': ['5a3b0d20f3a8d080', '13310625d5f5c510', '1f70d938e4ffa767'],
  'elevacion-de-gemelos-de-pie-con-banda-a-una-pierna': ['f9a8f946f8bf9353', '5de06c752352679e', 'ea08fc919b54adc6'],
  'lenador-con-banda': ['df31d8707a065afc', '9b1b798b6a2232bc', '7f304e056caccd98'],
  'brazo-y-pierna-contrarios-boca-arriba-con-banda': ['f914fc5727fdb35d', '04e3c37ce300fd6f', 'cfb7fda629d89a02'],
  'brazo-y-pierna-contrarios-en-cuadrupedia-con-banda': ['9de0e8c2c03ab740', '651f99cec99659c8', '9b9ea69fe5ccf36d'],
  'pronacion-de-antebrazo-con-banda': ['586261a9e4fabf88', '19c71a9d2157fc36', '01d14577db8c0fb2'],
  'supinacion-de-antebrazo-con-banda': ['bcc2daa4c495ab4d', '57828149bd63f426', '01db6be555ef1407'],
  'extension-de-dedos-con-banda': ['6a253198794bbba9', 'de0f683c84bbae95', 'f5f6051a15e13db2'],
  'apertura-de-mano-con-banda': ['a79e65881dd3dbdc', 'ad9b8f86e2bc4492', '5bf4e064a5562222'],
  'aduccion-de-cadera-con-banda-tumbado': ['f58bc3cc3adbadc5', '8a5cd974788b7a08', '5f18b223d153c654'],
  'aduccion-de-cadera-con-banda-sentado': ['dfc549d00bb95efe', 'a699652f7114d673', '14340a4b068a4528'],
  'desplazamiento-lateral-profundo-con-banda-para-aductores': ['6b89702491c0af5a', 'ffe6f5bc07c78918', 'b580d4c3dbcae50b'],
  'elevacion-tibial-anterior-sentado-con-banda-a-dos-pies': ['d47a3b116a3b3776', 'be6d181534567d29', '0f19c43c0b56698a'],
  'elevacion-tibial-anterior-sentado-con-banda-a-una-pierna': ['8ebbdeea84e97f86', 'e4d1f03855d3471a', '2c439f8465be0d68'],
  'dorsiflexion-con-banda-tumbado': ['94ac4f5ac0182994', '057dde4a97d874b3', '390da689fe52ebab'],
  'elevacion-tibial-anterior-con-banda-y-talones-en-escalon': ['5c39191e089d07f8', '979b0b1a9bbc58d8', '44e9374cc8b3310f'],
};
const VARIANTE_TANDA7_BANDA = {
  'press-de-pecho-con-banda-a-una-mano-de-pie': e => /ese\ brazo/.test(pasosDibujo(e).join(' ')),
  'press-de-pecho-inclinado-con-banda': e => /inclinado\ hacia\ arriba/.test(pasosDibujo(e).join(' ')),
  'aperturas-con-banda-a-una-mano-de-pie': e => /esa\ mano/.test(pasosDibujo(e).join(' ')),
  'flexiones-a-una-mano-asistidas-con-banda': e => /banda\ asistiendo/.test(pasosDibujo(e).join(' ')),
  'jalon-con-banda-a-una-mano-arrodillado': e => /Arrodillado,\ brazo/.test(pasosDibujo(e).join(' ')),
  'remo-inclinado-con-banda-a-dos-manos': e => /banda\ bajo\ los\ pies/.test(pasosDibujo(e).join(' ')),
  'extension-lumbar-con-banda-de-pie': e => /banda\ tras\ el\ cuello/.test(pasosDibujo(e).join(' ')),
  'press-de-hombros-con-banda-a-una-mano': e => /ese\ brazo/.test(pasosDibujo(e).join(' ')),
  'elevacion-lateral-con-banda-a-una-mano': e => /ese\ brazo/.test(pasosDibujo(e).join(' ')),
  'pajaros-inclinado-con-banda': e => /Tronco\ inclinado,\ brazos\ colgando/.test(pasosDibujo(e).join(' ')),
  'aperturas-posteriores-con-banda-a-una-mano': e => /ese\ brazo/.test(pasosDibujo(e).join(' ')),
  'tiron-a-la-cara-con-banda': e => /hacia\ la\ cara/.test(pasosDibujo(e).join(' ')),
  'elevacion-en-y-con-banda': e => /en\ Y/.test(pasosDibujo(e).join(' ')),
  'curl-predicador-con-banda': e => /pupitre\ predicador/.test(pasosDibujo(e).join(' ')),
  'curl-de-biceps-sentado-con-banda-a-dos-manos': e => /Flexiona\ sentado/.test(pasosDibujo(e).join(' ')),
  'curl-de-biceps-con-banda-tras-la-espalda': e => /tras\ la\ espalda/.test(pasosDibujo(e).join(' ')),
  'curl-martillo-con-banda': e => /Agarre\ martillo/.test(pasosDibujo(e).join(' ')),
  'curl-con-banda-a-una-mano-arrodillado': e => /Arrodillado,\ brazo/.test(pasosDibujo(e).join(' ')),
  'curl-de-biceps-arrodillado-con-banda-a-dos-manos': e => /Flexiona\ arrodillado/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-sobre-la-cabeza-con-banda': e => /sobre\ la\ cabeza/.test(pasosDibujo(e).join(' ')),
  'patada-de-triceps-con-banda-a-una-mano': e => /Tronco\ inclinado,\ codo\ pegado/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-con-banda-a-una-mano-de-pie': e => /ese\ brazo\ sobre\ la\ cabeza/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-inclinado-con-banda-a-dos-manos': e => /Tronco\ inclinado,\ codos\ pegados/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-con-banda-sobre-la-cabeza-a-una-mano': e => /ese\ brazo\ sobre\ la\ cabeza/.test(pasosDibujo(e).join(' ')),
  'sentadilla-frontal-con-banda': e => /banda\ frontal\ al\ pecho/.test(pasosDibujo(e).join(' ')),
  'sentadilla-con-banda-y-talones-elevados': e => /talones\ apoyados\ en\ la\ cuña/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sentadilla_talones',
  'sentadilla-dividida-con-banda': e => /Ya\ en\ posición\ dividida/.test(pasosDibujo(e).join(' ')),
  'sentadilla-a-una-pierna-asistida-con-banda': e => /banda\ asistiendo/.test(pasosDibujo(e).join(' ')),
  'extension-de-cuadriceps-con-banda-a-una-pierna': e => /esa\ pierna/.test(pasosDibujo(e).join(' ')),
  'peso-muerto-rumano-con-banda-a-una-pierna': e => /a\ una\ pierna,\ banda/.test(pasosDibujo(e).join(' ')),
  'buenos-dias-con-banda': e => /banda\ tras\ el\ cuello/.test(pasosDibujo(e).join(' ')),
  'peso-muerto-a-una-pierna-con-banda': e => /Ya\ en\ bisagra\ a\ una\ pierna/.test(pasosDibujo(e).join(' ')),
  'peso-muerto-con-banda-desde-el-suelo': e => /desde\ el\ suelo/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-con-banda-de-pie': e => /una\ pierna\ apoyada/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'unilateral',
  'curl-femoral-tumbado-con-banda-a-una-pierna': e => /una\ pierna\ estirada/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-arrodillado-con-banda-a-una-pierna': e => /Arrodillado\ con\ apoyo/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-sentado-con-banda': e => /Sentado,\ piernas\ estiradas/.test(pasosDibujo(e).join(' ')),
  'deslizamiento-de-talones-con-banda': e => /cadera\ en\ el\ suelo/.test(pasosDibujo(e).join(' ')),
  'hip-thrust-con-banda': e => /Espalda\ alta\ en\ el\ banco/.test(pasosDibujo(e).join(' ')),
  'puente-de-gluteo-a-una-pierna-con-banda': e => /Ya\ con\ la\ cadera\ arriba/.test(pasosDibujo(e).join(' ')),
  'extension-de-cadera-en-banco-romano-con-banda': e => /banco\ romano/.test(pasosDibujo(e).join(' ')),
  'extension-de-cadera-con-banda-de-pie': e => /piernas\ juntas/.test(pasosDibujo(e).join(' ')),
  'patada-de-gluteo-en-cuadrupedia-con-banda': e => /En\ cuadrupedia/.test(pasosDibujo(e).join(' ')),
  'abduccion-de-cadera-con-banda-de-pie': e => /Abre\ una\ pierna/.test(pasosDibujo(e).join(' ')),
  'abduccion-de-cadera-tumbado-de-lado-con-banda': e => /Tumbado\ de\ lado/.test(pasosDibujo(e).join(' ')),
  'almeja-con-banda-tumbado-de-lado': e => /como\ una\ almeja/.test(pasosDibujo(e).join(' ')),
  'abduccion-en-puente-de-gluteo-con-banda': e => /Ya\ en\ puente/.test(pasosDibujo(e).join(' ')),
  'sentadilla-con-banda-en-las-rodillas': e => /banda\ en\ las\ rodillas/.test(pasosDibujo(e).join(' ')),
  'sentadilla-sumo-con-banda-en-las-rodillas': e => /en\ sumo,\ pies\ anchos/.test(pasosDibujo(e).join(' ')),
  'peso-muerto-sumo-con-banda-para-gluteos': e => /Abajo\ en\ sumo/.test(pasosDibujo(e).join(' ')) && e.patron === 'bisagra',
  'sentadilla-bulgara-con-banda-inclinado-adelante': e => /Ya\ en\ posición\ búlgara/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'zancada_inclinada',
  'puente-de-gluteo-con-pies-en-banco-y-banda': e => /pies\ en\ el\ banco/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-gemelos-sentado-con-banda': e => /Sentado\ con\ piernas\ estiradas/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-gemelos-de-pie-con-banda-a-una-pierna': e => /con\ esa\ pierna/.test(pasosDibujo(e).join(' ')),
  'lenador-con-banda': e => /en\ diagonal/.test(pasosDibujo(e).join(' ')),
  'brazo-y-pierna-contrarios-boca-arriba-con-banda': e => /brazos\ arriba\ con\ la\ banda/.test(pasosDibujo(e).join(' ')),
  'brazo-y-pierna-contrarios-en-cuadrupedia-con-banda': e => /En\ cuadrupedia,\ banda/.test(pasosDibujo(e).join(' ')),
  'pronacion-de-antebrazo-con-banda': e => /una\ mano\ agarrando/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'unilateral',
  'supinacion-de-antebrazo-con-banda': e => /una\ mano\ agarrando/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'unilateral',
  'extension-de-dedos-con-banda': e => /Una\ mano\ con\ la\ banda/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'unilateral',
  'apertura-de-mano-con-banda': e => /Abre\ la\ mano/.test(pasosDibujo(e).join(' ')),
  'aduccion-de-cadera-con-banda-tumbado': e => /Junta\ las\ dos\ piernas/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'bilateral',
  'aduccion-de-cadera-con-banda-sentado': e => /Sentado,\ piernas\ abiertas/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'bilateral',
  'desplazamiento-lateral-profundo-con-banda-para-aductores': e => /desplazamiento\ lateral\ profundo/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'cosaca',
  'elevacion-tibial-anterior-sentado-con-banda-a-dos-pies': e => /las\ dos\ puntas/.test(pasosDibujo(e).join(' ')),
  'elevacion-tibial-anterior-sentado-con-banda-a-una-pierna': e => /esa\ punta/.test(pasosDibujo(e).join(' ')),
  'dorsiflexion-con-banda-tumbado': e => /Tumbado,\ talones\ apoyados/.test(pasosDibujo(e).join(' ')),
  'elevacion-tibial-anterior-con-banda-y-talones-en-escalon': e => /Talones\ en\ el\ escalón/.test(pasosDibujo(e).join(' ')),
};
for (const [id, huellas] of Object.entries(TANDA7_BANDA_TEXTO_DATOS)) {
  const e = biblioteca.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 7 banda fuera de la biblioteca 656`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 7 banda sin medio propio inicio/fin`);
  if (!VARIANTE_TANDA7_BANDA[id](e)) {
    errores.push(`${id}: nombre/texto/pasos/lado/guía ya no describen el medio auditado de la tanda 7 banda`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) {
      errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, auditada ${huellas[i]})`);
    }
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio auditado`);
  });
}

// Tanda 7 corporal 7F-1 (auditoría 656, 2027-01-02): 87 fichas con
// pasos propios/lado/patrón/equipo/guía contra su medio auditado;
// huella del medio para que sustituirlo exija revisión visual. Sin
// tocar medios: remo invertido a una mano asistido 26 (MAL-GRAVE),
// curl nórdico completo 50 y sentadilla cosaca 104 (músculo marcado)
// quedan para regenerar en 7F-2.
const TANDA7_CORPORAL_TEXTO_DATOS = {
  'flexiones-de-rodillas': ['ec7bc00a6277b249', '189d689757727d53', '8b75f249fe02c25a'],
  'flexiones-con-manos-en-bloques-y-recorrido-amplio': ['047379401c4dcedc', '7ad186a8bad3fe45', 'bba753cbbae5c2ff'],
  'flexiones-con-palmada': ['2246e3ca74e2a709', 'cb832603bf2547da', '24a307cb78eabe79'],
  'flexiones-en-suspension': ['b6fd1c681ec7f819', 'd561a0edc11df935', '60caa72a7a30f372'],
  'flexiones-con-desplazamiento-lateral': ['d93e99d758be2a86', '01e9087017b02d23', '990866c45199db42'],
  'flexiones-escalonadas-alternas': ['a04cf9e816619d26', '076dc177662eed07', '7e7d44f90f244945'],
  'flexiones-con-un-pie-elevado': ['d45f6eaeb940929d', '53f5b8facb4bc345', '889ac7cb890a921c'],
  'fondos-en-paralelas-inclinado-adelante-para-pecho': ['09bbc6372e676d21', '1f62a81ddeb100c0', 'c8a4ff4f79dd31b1'],
  'fondos-en-anillas-inclinado-adelante': ['44dd929612ce5bf0', '9c774a363cda20e2', 'e3447f5531917177'],
  'fondos-lastrados-en-paralelas-para-pecho': ['0cce32db57413128', '961302f8d5ebde61', '4649e6b9f8519fe3'],
  'dominadas-en-anillas': ['2a45eedc042dcf4a', 'd2199c8f4eb21c84', '90b9f44175435ae3'],
  'dominadas-escapulares-colgado-de-la-barra': ['2be09fb47794a70f', '8b55d97fc9b2302d', 'b25e1bb8f8caf656'],
  'dominadas-con-agarre-mixto': ['4786e3ceafcfe920', '799acc57a747ab37', '8abe8d01595b68c0'],
  'dominadas-con-toalla': ['df45a578ea5b2125', '721e70396a3d21e5', 'b895de1a22b339b8'],
  'dominadas-excentricas-lentas': ['6b19bf11de7efb11', '64a9b71330364fb0', '059438df4d87d3fa'],
  'sujecion-isometrica-en-dominada-con-barbilla-sobre-la-barra': ['9f9eb91908d3da97', '7b736bf7c3d53826', '2ba9fc1c8e627c90'],
  'remo-invertido-con-agarre-ancho': ['e1c8e477f91f4573', '59470ab1f61e3e90', 'd6d0d75947106d86'],
  'remo-invertido-con-pies-elevados': ['d909c602196f96d5', 'f59fb1524bb2df3c', '4d6ab96b7d16ca3c'],
  'tiron-horizontal-en-suspension-a-una-mano': ['bcaf4f68d655791c', 'e67f97227b495662', 'cde8a3f3406a5d75'],
  'extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo': ['fd432f74c903101d', '3245e73e40f28a41', 'a167b41a4ea794b4'],
  'retraccion-escapular-colgado-en-anillas': ['f3d3880e46dd8376', 'a52739f32ecfed0d', '6b4d551ee143fa81'],
  'curl-de-biceps-en-suspension': ['5656f3634d4b59dd', '269ac56f78ee651e', '314172180a1af47f'],
  'curl-de-biceps-en-anillas': ['2fdc3ddb121e3427', '223de0420fe2e929', '7973c082d84da835'],
  'extension-de-triceps-con-peso-corporal-en-anillas': ['01892c1138053d6d', 'eb6e7f475ae993cb', '41edc04ca68a15e2'],
  'extension-de-triceps-con-peso-corporal-en-suspension': ['3368e03400cd08ee', '64bedebe88eb5609', 'e6587dc52486f700'],
  'fondos-en-banco-con-pies-elevados': ['1de85efa5a17c730', '8aa12ce8351bb3c9', '88aaf47f47ca4765'],
  'fondos-en-banco-lastrados': ['d8299bfdfdedd897', 'de7c313f30b2d103', '15cd72c2819bf5ce'],
  'fondos-en-paralelas-con-agarre-estrecho': ['10fffe5ba469c910', '11673c17dbd7e7f6', 'a5b5e06148d94466'],
  'extension-de-triceps-con-peso-corporal-de-rodillas-en-banco': ['e0f956f4cc03f8df', '793b898e057bc9cc', 'e056dacbd9687240'],
  'fondos-entre-bancos-con-peso': ['262ca650372456ab', '3f493f11a06e54a8', '9b59a01965b022be'],
  'extension-de-triceps-en-suspension-a-una-mano': ['c051ab0e15648246', '3358a4ba631486e4', 'e0c720cf1e5ba53d'],
  'extension-de-triceps-en-anillas-a-una-mano': ['38cb8b4b085aada9', '738bd710ad929053', '283cd4995b8a6007'],
  'fondos-en-paralelas-lastrados-para-triceps': ['d28e765d90d9a53b', '18208e073296cd3a', '0c5229c5580b0ac2'],
  'sentadilla-bulgara-con-pie-delantero-elevado': ['fb157895b7eba7ef', 'f02b48b1e4c5a627', 'fdc785edbcdd8423'],
  'sentadilla-patinador-a-una-pierna': ['cf86417efc4d43ab', 'bc3ae77dbea2f7ee', '96565b0277d81849'],
  'sentadilla-isometrica-a-una-pierna-en-pared': ['34de2eb2ee94d64d', '826067c11500809f', 'e599f6652707654d'],
  'sentadilla-con-salto': ['2f3f95f8d966a57d', 'a5400da7ca6e835d', '6ecb793c0b342f71'],
  'sentadilla-pliometrica-lateral': ['75c030d862132a5d', '2ee5ac058e61a883', '665203fa0ca0c785'],
  'curl-femoral-deslizante-a-una-pierna-en-puente-de-gluteo': ['dee4c255697c9a2c', '37d5fe4d7468f1b3', '3aa1e419e042cb04'],
  'curl-femoral-en-suspension': ['e2010009284705aa', 'ccb227950fbbde7c', '7b0778662328581c'],
  'curl-femoral-en-anillas': ['661048e1f979b8bc', 'ed926917ff9a29d9', 'fa4c2357e31d643b'],
  'curl-femoral-isometrico-en-puente': ['0ac5934e5c64a45c', 'b1eec9c6cf38d4c8', 'd813d4a570cbf01b'],
  'sujecion-isometrica-nordica': ['75bae4adf5e94342', 'a5110320cba68c23', '22b9238cb4c07e0f'],
  'hip-thrust-a-una-pierna-con-peso-corporal': ['0e2127fdb341ebdc', '9639f2dd1b918c47', '413cf2b019c207cc'],
  'puente-de-gluteo-con-pies-elevados': ['82fd7d0cddc7cd37', 'cd3288effba3bc45', '66b6e623c8177d0b'],
  'extension-inversa-de-cadera-con-peso-corporal': ['dbd56f5452367497', '5a13cfee16a92e53', 'f45d43fe8e6dd15e'],
  'abduccion-de-cadera-en-suspension': ['4434cc5a6bec94bb', '1f70e3e107bbf32c', '6bb5ccee9e635587'],
  'patada-de-gluteo-en-suspension-a-una-pierna': ['81e3bd4f9dc37d84', '3d0f6caec6799b8b', '90051deaec1183aa'],
  'elevacion-de-gemelos-a-una-pierna-en-escalon': ['6c1ee8c4baf12663', 'debcce7aaf60b7fc', 'a14a3a7236eb634b'],
  'saltos-de-puntillas-en-el-sitio': ['8c6b7984e8f211b6', 'd938d717b9c36274', '529257e4efbe6f26'],
  'elevacion-de-gemelos-isometrica-a-una-pierna': ['1fadbe68e6dc42f6', 'dc18218d2e4c9e42', '84c076297b0cd25f'],
  'elevacion-de-gemelos-excentrica-en-escalon': ['d75a747adffecb4d', '2868f1d89fd62b90', 'aa9e0ce2eb6bc4a3'],
  'plancha-lateral-con-rotacion': ['0f6890f18aad3c83', '97f35de1084e5c1a', '7a5c029c56a5801a'],
  'plancha-lateral-con-elevacion-de-pierna': ['e6fe6999a18f0fa2', '9897ff5c05d9aab5', 'd2bc20cd5e39f421'],
  'plancha-lateral-de-rodillas': ['7dd27519902e55ba', '01acd5b4b3d00e92', 'b38dd99243fa3ae0'],
  'plancha-inversa-en-el-suelo': ['4cbde4cff8fd2872', '273043ce8c6f3352', '5abb1403423cafe7'],
  'plancha-con-desplazamiento-de-manos': ['1d5f81e32d90c7bb', '451490b1636e3904', '8163f78038f73579'],
  'plancha-en-suspension': ['3d5f52a18e119dfb', 'e7fd7c63089133b3', '1a2edd3bc61391d4'],
  'crunch-en-banco-declinado': ['61e194b9b49c68d5', 'ed6942eb1c8fb5b7', 'b0f07f0f91e29460'],
  'tijeras-tumbado-boca-arriba': ['1a20a278b15b8c68', '42ac56f2064e16f7', 'c69fd9d46575fe0b'],
  'patadas-alternas-tumbado-boca-arriba': ['9d809f196eef56f3', '34f57d5d9df190da', '619a5a8fe09d751a'],
  'toque-de-puntas-tumbado-boca-arriba': ['eb4227c72389a373', '5150b6cf6a151c40', '06623de2c179eede'],
  'deslizamiento-de-manos-en-el-suelo-desde-rodillas': ['675fa5b5bf3c990c', '14ae1359232f7acf', '631c0440b387daf4'],
  'flexion-lateral-en-banco-romano': ['8b1547dadd93f596', '670b867a6d31bd0c', '7f4e7f342c3c9429'],
  'sujecion-hueca-boca-arriba': ['ca4f1ff061bd4998', 'e35862b634975344', 'c65f812582ea9953'],
  'sujecion-hueca-con-brazos-extendidos': ['6d06a7ae633b6960', 'df7421dc9df4527d', '4229ce24a8f574f5'],
  'encogimiento-de-rodillas-en-anillas': ['895508a0403530a2', 'c82a57856404281c', '3209b46c7adfcee0'],
  'rodillas-al-pecho-en-suspension': ['8458dcfcb3146f82', '9c10d89a1f668fcd', '731663afb194f3d4'],
  'sujecion-en-l-en-paralelas': ['32cf4e661974fe45', '01c51681c771dd4d', '3ed2b5ddce52dad2'],
  'sujecion-en-l-en-el-suelo': ['0600473d6fd0126e', 'fa5f10dadcfba1b8', 'a39ac06e091b70ec'],
  'compresion-de-piernas-sentado': ['04be36d32eb94918', 'a7389387449f60bc', 'fb1c6d9e960c9d85'],
  'plancha-con-toque-de-rodilla-contraria': ['10ff299e1874fed5', '4c6bb273d2cc3488', 'f00e18d7ed6dc407'],
  'escaladores-cruzados': ['3c0cfd7df03f464b', '7a1f867f506e977f', 'a0e06d0b8a0e52f4'],
  'sujecion-colgado-de-barra': ['dcc89ba95f6cb30c', 'b20061f0d8d79ac4', 'a26a2e18006e1545'],
  'sujecion-colgado-a-una-mano-asistido': ['1b82d25649240d83', '0549618675063c06', 'ab4550082b6d6d50'],
  'sujecion-colgado-con-toalla': ['e26682fe626ebeef', '294a1598503c552b', '8819e3bb3f1d8ea3'],
  'aduccion-de-cadera-tumbado-de-lado-con-pierna-inferior': ['9daf466ba0fd1725', '3b8df667249c1cd8', '5bfef5e7f033bc64'],
  'plancha-copenhague-con-apoyo-corto': ['4c53e716b573e13c', '8d1ca3e04d135c82', '48bce992e0b7bb72'],
  'plancha-copenhague-con-apoyo-largo': ['b3dc0e763adfd9dd', 'e41333e6a10a25a9', '9a971547a2d44d6f'],
  'plancha-copenhague-con-movimiento-de-pierna': ['b83bb3efadfca3d4', 'f77d6f8af40ef089', 'e1ea4d5beea328a8'],
  'plancha-copenhague-con-rodilla-apoyada': ['4e63bd694629308b', '9ab1ecc43c77d9c4', '4bf7484941854743'],
  'aduccion-isometrica-con-bloque-entre-las-rodillas-en-puente': ['bba853760b1d4ec3', 'd9453aa59ad6f0ee', '839638853773a4dc'],
  'elevacion-tibial-anterior-en-pared-con-talones-apoyados': ['489427889bba850e', 'a5f1269bf47f3a19', '269fad87c69f2630'],
  'elevacion-tibial-anterior-en-pared-a-una-pierna': ['a975bd4870108eac', '3ca4ed989ad11a06', '7b85f50cb9293260'],
  'caminata-sobre-los-talones-hacia-atras': ['4f98726e55d34f23', '9e6386ced65034a5', '2e9cc38e89030b72'],
  'elevacion-de-puntas-en-escalon-apoyando-los-talones': ['ed4a9c5ef4ca6335', 'bdbc64c9d12f2173', '33bfc2071828ea85'],
  'dorsiflexion-isometrica-contra-la-pared': ['a8de04d65eabe50a', '1c8d776e1980f611', 'e98a65ef2b2241a3'],
};
const VARIANTE_TANDA7_CORPORAL = {
  'flexiones-de-rodillas': e => /De\ rodillas,\ brazos\ extendidos/.test(pasosDibujo(e).join(' ')),
  'flexiones-con-manos-en-bloques-y-recorrido-amplio': e => /Manos\ en\ los\ bloques/.test(pasosDibujo(e).join(' ')),
  'flexiones-con-palmada': e => /palmada\ en\ el\ aire/.test(pasosDibujo(e).join(' ')),
  'flexiones-en-suspension': e => /Inclinado\ en\ suspensión/.test(pasosDibujo(e).join(' ')),
  'flexiones-con-desplazamiento-lateral': e => /desplaza\ la\ mano\ de\ lado/.test(pasosDibujo(e).join(' ')),
  'flexiones-escalonadas-alternas': e => /Manos\ escalonadas/.test(pasosDibujo(e).join(' ')),
  'flexiones-con-un-pie-elevado': e => /Un\ pie\ elevado\ en\ el\ bloque/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'unilateral',
  'fondos-en-paralelas-inclinado-adelante-para-pecho': e => /Inclínate\ adelante\ para\ pecho/.test(pasosDibujo(e).join(' ')),
  'fondos-en-anillas-inclinado-adelante': e => /Inclínate\ adelante\ al\ bajar\ en\ las\ anillas/.test(pasosDibujo(e).join(' ')),
  'fondos-lastrados-en-paralelas-para-pecho': e => /disco\ de\ lastre/.test(pasosDibujo(e).join(' ')),
  'dominadas-en-anillas': e => /barbilla\ hacia\ las\ anillas/.test(pasosDibujo(e).join(' ')),
  'dominadas-escapulares-colgado-de-la-barra': e => /sin\ flexionar\ los\ codos/.test(pasosDibujo(e).join(' ')),
  'dominadas-con-agarre-mixto': e => /agarre\ mixto/.test(pasosDibujo(e).join(' ')),
  'dominadas-con-toalla': e => /agarrando\ las\ toallas/.test(pasosDibujo(e).join(' ')),
  'dominadas-excentricas-lentas': e => /Baja\ despacio\ en\ excéntrica/.test(pasosDibujo(e).join(' ')),
  'sujecion-isometrica-en-dominada-con-barbilla-sobre-la-barra': e => /Aguanta\ arriba\ con\ la\ barbilla/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sujecion_arriba',
  'remo-invertido-con-agarre-ancho': e => /Bajo\ la\ barra,\ cuerpo\ inclinado,\ agarre\ ancho/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('dominadas') && e.tecnica.implemento === 'barra-dominadas',
  'remo-invertido-con-pies-elevados': e => /pies\ elevados\ en\ el\ banco/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('dominadas') && e.tecnica.implemento === 'barra-dominadas',
  'tiron-horizontal-en-suspension-a-una-mano': e => /un\ brazo\ estirado\ agarrando\ el\ asa/.test(pasosDibujo(e).join(' ')),
  'extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo': e => /brazo\ y\ pierna\ contrarios\ boca\ abajo/.test(pasosDibujo(e).join(' ')) && e.patron === 'tiron_v' && guiaClave(e) === 'superman',
  'retraccion-escapular-colgado-en-anillas': e => /Junta\ las\ escápulas\ en\ las\ anillas/.test(pasosDibujo(e).join(' ')),
  'curl-de-biceps-en-suspension': e => /llevando\ las\ manos\ hacia\ la\ frente/.test(pasosDibujo(e).join(' ')),
  'curl-de-biceps-en-anillas': e => /Inclinado\ en\ anillas,\ brazos\ estirados\ al\ frente/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-con-peso-corporal-en-anillas': e => /cabeza\ entre\ las\ anillas/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-con-peso-corporal-en-suspension': e => /cabeza\ entre\ las\ asas/.test(pasosDibujo(e).join(' ')),
  'fondos-en-banco-con-pies-elevados': e => /pies\ elevados\ en\ otro\ banco/.test(pasosDibujo(e).join(' ')),
  'fondos-en-banco-lastrados': e => /disco\ de\ lastre\ en\ el\ regazo/.test(pasosDibujo(e).join(' ')),
  'fondos-en-paralelas-con-agarre-estrecho': e => /agarre\ estrecho,\ brazos\ extendidos/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-con-peso-corporal-de-rodillas-en-banco': e => /cabeza\ hacia\ el\ banco/.test(pasosDibujo(e).join(' ')),
  'fondos-entre-bancos-con-peso': e => /Entre\ bancos,\ manos\ en\ un\ banco/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-en-suspension-a-una-mano': e => /un\ brazo\ extendido\ al\ frente\ agarrando\ el\ asa/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-en-anillas-a-una-mano': e => /agarrando\ una\ anilla/.test(pasosDibujo(e).join(' ')),
  'fondos-en-paralelas-lastrados-para-triceps': e => /tronco\ vertical\ flexionando\ los\ codos/.test(pasosDibujo(e).join(' ')),
  'sentadilla-bulgara-con-pie-delantero-elevado': e => /pie\ delantero\ elevado\ en\ el\ bloque/.test(pasosDibujo(e).join(' ')),
  'sentadilla-patinador-a-una-pierna': e => /sentadilla\ patinador\ sobre\ esa\ pierna/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'patinador',
  'sentadilla-isometrica-a-una-pierna-en-pared': e => /aguanta\ a\ una\ pierna\ en\ la\ pared/.test(pasosDibujo(e).join(' ')),
  'sentadilla-con-salto': e => /queda\ en\ el\ aire/.test(pasosDibujo(e).join(' ')),
  'sentadilla-pliometrica-lateral': e => /Salta\ de\ lado\ en\ el\ aire/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-deslizante-a-una-pierna-en-puente-de-gluteo': e => /Desliza\ ese\ talón\ lejos/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-en-suspension': e => /talones\ en\ suspensión\ y\ cadera\ en\ el\ suelo/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-en-anillas': e => /talones\ en\ las\ anillas/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-isometrico-en-puente': e => /aguanta\ la\ cadera\ arriba\ apretando\ femorales/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'puente',
  'sujecion-isometrica-nordica': e => /aguanta\ la\ sujeción\ nórdica/.test(pasosDibujo(e).join(' ')) && e.patron === 'femoral',
  'hip-thrust-a-una-pierna-con-peso-corporal': e => /Espalda\ alta\ en\ el\ taburete/.test(pasosDibujo(e).join(' ')),
  'puente-de-gluteo-con-pies-elevados': e => /pies\ elevados\ en\ el\ bloque/.test(pasosDibujo(e).join(' ')),
  'extension-inversa-de-cadera-con-peso-corporal': e => /Eleva\ las\ dos\ piernas\ atrás/.test(pasosDibujo(e).join(' ')),
  'abduccion-de-cadera-en-suspension': e => /suspensión\ como\ apoyo,\ piernas\ juntas/.test(pasosDibujo(e).join(' ')) && e.tecnica.lado === 'unilateral',
  'patada-de-gluteo-en-suspension-a-una-pierna': e => /Empuja\ una\ pierna\ atrás\ apretando\ el\ glúteo/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-gemelos-a-una-pierna-en-escalon': e => /con\ esa\ pierna\ lo\ más\ alto\ posible/.test(pasosDibujo(e).join(' ')),
  'saltos-de-puntillas-en-el-sitio': e => /Salta\ de\ puntillas\ en\ el\ sitio/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-gemelos-isometrica-a-una-pierna': e => /Aguanta\ de\ puntillas\ a\ una\ pierna/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-gemelos-excentrica-en-escalon': e => /Baja\ despacio\ en\ excéntrica\ hasta\ dejar\ los\ talones/.test(pasosDibujo(e).join(' ')),
  'plancha-lateral-con-rotacion': e => /Rota\ el\ tronco\ llevando\ el\ brazo\ libre/.test(pasosDibujo(e).join(' ')),
  'plancha-lateral-con-elevacion-de-pierna': e => /eleva\ la\ pierna\ de\ arriba/.test(pasosDibujo(e).join(' ')),
  'plancha-lateral-de-rodillas': e => /apoyando\ las\ rodillas/.test(pasosDibujo(e).join(' ')),
  'plancha-inversa-en-el-suelo': e => /Sentado,\ manos\ tras\ el\ cuerpo/.test(pasosDibujo(e).join(' ')),
  'plancha-con-desplazamiento-de-manos': e => /Desplaza\ una\ mano\ adelante/.test(pasosDibujo(e).join(' ')),
  'plancha-en-suspension': e => /Pies\ en\ suspensión,\ manos\ en\ el\ suelo/.test(pasosDibujo(e).join(' ')),
  'crunch-en-banco-declinado': e => /banco\ declinado,\ pies\ anclados/.test(pasosDibujo(e).join(' ')),
  'tijeras-tumbado-boca-arriba': e => /Alterna\ las\ piernas\ en\ tijeras/.test(pasosDibujo(e).join(' ')),
  'patadas-alternas-tumbado-boca-arriba': e => /Alterna\ patadas\ cortas/.test(pasosDibujo(e).join(' ')),
  'toque-de-puntas-tumbado-boca-arriba': e => /Toca\ las\ puntas\ con\ las\ manos/.test(pasosDibujo(e).join(' ')),
  'deslizamiento-de-manos-en-el-suelo-desde-rodillas': e => /De\ rodillas\ erguido,\ manos\ en\ el\ suelo/.test(pasosDibujo(e).join(' ')),
  'flexion-lateral-en-banco-romano': e => /banco\ romano\ de\ lado/.test(pasosDibujo(e).join(' ')),
  'sujecion-hueca-boca-arriba': e => /Aguanta\ la\ sujeción\ hueca/.test(pasosDibujo(e).join(' ')),
  'sujecion-hueca-con-brazos-extendidos': e => /brazos\ extendidos\ tras\ la\ cabeza/.test(pasosDibujo(e).join(' ')),
  'encogimiento-de-rodillas-en-anillas': e => /rodillas\ al\ pecho\ colgado\ de\ las\ anillas/.test(pasosDibujo(e).join(' ')),
  'rodillas-al-pecho-en-suspension': e => /rodillas\ al\ pecho\ con\ los\ pies\ en\ suspensión/.test(pasosDibujo(e).join(' ')),
  'sujecion-en-l-en-paralelas': e => /Aguanta\ la\ L\ en\ paralelas/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sujecion_l',
  'sujecion-en-l-en-el-suelo': e => /Aguanta\ la\ L\ en\ el\ suelo/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sujecion_l',
  'compresion-de-piernas-sentado': e => /Sube\ las\ piernas\ sentado\ sin\ mover\ el\ tronco/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'core_elevacion',
  'plancha-con-toque-de-rodilla-contraria': e => /rodilla\ hacia\ el\ codo\ contrario/.test(pasosDibujo(e).join(' ')),
  'escaladores-cruzados': e => /rodilla\ cruzada\ hacia\ el\ codo\ contrario/.test(pasosDibujo(e).join(' ')),
  'sujecion-colgado-de-barra': e => /Aguanta\ colgado\ de\ la\ barra/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sujecion_colgado',
  'sujecion-colgado-a-una-mano-asistido': e => /otra\ mano\ asistiendo\ en\ la\ muñeca/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sujecion_colgado',
  'sujecion-colgado-con-toalla': e => /Aguanta\ colgado\ de\ las\ toallas/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sujecion_colgado',
  'aduccion-de-cadera-tumbado-de-lado-con-pierna-inferior': e => /Sube\ la\ pierna\ inferior/.test(pasosDibujo(e).join(' ')),
  'plancha-copenhague-con-apoyo-corto': e => /Copenhague\ con\ apoyo\ corto/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'aductores_isometrico',
  'plancha-copenhague-con-apoyo-largo': e => /Copenhague\ con\ apoyo\ largo/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'aductores_isometrico',
  'plancha-copenhague-con-movimiento-de-pierna': e => /pierna\ inferior\ en\ Copenhague/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'aductores_isometrico',
  'plancha-copenhague-con-rodilla-apoyada': e => /Copenhague\ con\ rodilla\ apoyada/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'aductores_isometrico',
  'aduccion-isometrica-con-bloque-entre-las-rodillas-en-puente': e => /bloque\ entre\ las\ rodillas\ en\ puente/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'aductores_isometrico',
  'elevacion-tibial-anterior-en-pared-con-talones-apoyados': e => /Espalda\ en\ la\ pared,\ talones\ apoyados/.test(pasosDibujo(e).join(' ')),
  'elevacion-tibial-anterior-en-pared-a-una-pierna': e => /pared\ a\ una\ pierna,\ talón\ apoyado/.test(pasosDibujo(e).join(' ')),
  'caminata-sobre-los-talones-hacia-atras': e => /Camina\ hacia\ atrás\ sobre\ los\ talones/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-puntas-en-escalon-apoyando-los-talones': e => /Talones\ en\ el\ escalón,\ puntas\ alejadas/.test(pasosDibujo(e).join(' ')),
  'dorsiflexion-isometrica-contra-la-pared': e => /Aguanta\ las\ puntas\ arriba\ contra\ la\ pared/.test(pasosDibujo(e).join(' ')),
};
for (const [id, huellas] of Object.entries(TANDA7_CORPORAL_TEXTO_DATOS)) {
  const e = biblioteca.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 7 corporal fuera de la biblioteca 656`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 7 corporal sin medio propio inicio/fin`);
  if (!VARIANTE_TANDA7_CORPORAL[id](e)) {
    errores.push(`${id}: nombre/texto/pasos/lado/patrón/equipo/guía ya no describen el medio auditado de la tanda 7 corporal`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) {
      errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, auditada ${huellas[i]})`);
    }
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio auditado`);
  });
}

// Tanda 7 resto 7G-1 (auditoría 656, 2027-01-02): 53 fichas con
// pasos propios/lado/equipo/implemento/guía contra su medio auditado;
// huella del medio para que sustituirlo exija revisión visual. Sin
// tocar medios: recorrido casi nulo 8 y 31, recorte 26, balón que
// desaparece 64 y músculo en naranja 20 quedan para regenerar en 7G-2.
const TANDA7_RESTO_TEXTO_DATOS = {
  'press-inclinado-con-pesas-rusas': ['2442f46ba78955c5', '60256bce7d21f527', '0cbb0716248f8ad8'],
  'press-declinado-con-pesas-rusas': ['f3c8e36f91177ec5', 'cd03d120650526d8', '7889cced662e337a'],
  'press-de-suelo-con-dos-pesas-rusas': ['8b41fd0727059f9f', '5040573ba33b6116', 'f6ae474106489136'],
  'remo-con-pesa-rusa-con-pecho-apoyado': ['84ad3510bb312c74', 'cc7e1fb4b30d3649', 'eec76fe745b5d5b1'],
  'remo-alterno-inclinado-con-pesas-rusas': ['570c881ac502d6ad', '556a7140b5795d81', '5e7601614eda70c6'],
  'press-de-hombros-sentado-con-pesa-rusa-a-una-mano': ['7a923386bf1d87e6', '29a9ce4ee2dfdec9', '9cd5fd143a6d0ab5'],
  'press-con-empuje-de-piernas-con-pesa-rusa-a-una-mano': ['ba9882dad6821996', '485569df22b0750e', 'a79276371cfb602c'],
  'curl-de-biceps-con-pesa-rusa-a-una-mano': ['3e5a5264852e41d2', 'cd85096977323668', 'ec82a7dca0578a5a'],
  'curl-martillo-con-pesas-rusas': ['fd76a4c798ae661b', '158856622cb5fb85', '0f61e139f27b7a78'],
  'extension-de-triceps-sobre-la-cabeza-con-pesa-rusa': ['5431236a79911e95', 'ada4e44a34d3f792', 'b51728032790cabc'],
  'sentadilla-con-pesas-rusas-y-talones-elevados': ['6de1ff4de55b55a4', '69b3a6c0cee69f4a', '7fd41b68ced946a2'],
  'sentadilla-bulgara-con-pesa-rusa': ['4a2e937c038c36ef', '87252995ed4c2988', '0cf675ee8afc3d14'],
  'zancada-inversa-con-pesa-rusa': ['4885e3692e99e8f1', 'df673ea39af191ab', 'abdcd63cb9566c21'],
  'zancadas-caminando-con-pesa-rusa': ['b72eaa97bd7720d3', '51a7767b6973eab8', 'fde08bd9b9a0c506'],
  'subida-al-cajon-con-pesa-rusa': ['ce8b0ce113bc5391', '60e305af11b2efa7', '7f0cdbabd6421dab'],
  'buenos-dias-con-pesa-rusa': ['140b7fe338b59295', 'b94d1d863605188f', 'e875e4abd70da96b'],
  'peso-muerto-con-dos-pesas-rusas': ['1b8ba8cd98b250ee', '26baa1e0a149a736', 'c6a0548fed1150f1'],
  'peso-muerto-con-piernas-rigidas-con-pesas-rusas': ['85dff3f8febbd396', 'd0c546151922686b', 'c1ab575ac68eeb1a'],
  'elevacion-tibial-anterior-con-pesa-rusa-colgando-del-pie-sentado': ['50215f9d8f8b7ba0', '69b61f3aa3f61464', '1b9c4ddaf75d53e5'],
  'encogimientos-de-hombros-con-disco-a-una-mano': ['111979df79383581', 'a497772e60155a76', '6cac75ebef6050a4'],
  'elevacion-lateral-con-disco-a-una-mano': ['cd1e4953e708133b', '9c835e3f286d9d62', '6d1e863bf7327f2f'],
  'extension-de-triceps-con-disco-sobre-la-cabeza': ['c232e5f131c002aa', '73fb2d3ec6551611', 'a621c1abb4e24706'],
  'sentadilla-sobre-la-cabeza-con-disco': ['fa86f41acb99ff30', 'ae9ba0115287d756', 'da422ea46a99d355'],
  'sentadilla-con-cinturon-y-disco-entre-bancos': ['9cc18f7f043518ad', 'f20181223069c537', '08a891b2c661a3e6'],
  'sentadilla-con-disco-al-pecho': ['d330a1f4a772ece9', 'c7adfc6dc1b0a169', 'f6ae9dffb01f4a1e'],
  'deslizamiento-de-talones-con-discos': ['063a3723298a6139', '5654e41ffe7e92ab', 'a50202cc7bbe0d61'],
  'buenos-dias-con-disco-al-pecho': ['29b8065f3ae12058', '35f858dedda5f2e4', 'c121a4de4bc4f44a'],
  'elevacion-de-gemelos-sentado-con-disco': ['30e4f7a7619970a2', '252643a6fc3b6d85', '1fb5e31638748c9d'],
  'elevacion-de-gemelos-de-pie-con-disco-en-cinturon': ['e9e815701a2b4021', '6f087dc103b4eda6', '96cec0572dc459ce'],
  'sujecion-de-disco-con-pinza-de-dedos': ['a3954f1f178a8558', '2305a2bbb8df92f9', '7e4ad29313038605'],
  'sujecion-de-dos-discos-con-pinza-de-dedos': ['9dd2bcc323fbed73', 'f66eef5a52535bc3', 'c8b85e6c3103ee5d'],
  'aduccion-de-cadera-tumbado-de-lado-con-disco': ['1e12669e0e318158', 'f01e3e4cc77292cc', 'eec1ae3967a69cb2'],
  'elevacion-tibial-anterior-sentado-con-disco-sobre-los-pies': ['8767cd6b34b72660', '53e184452ebfff06', '32181eb259382911'],
  'flexiones-explosivas-con-manos-en-cajon': ['a9a2c7faa8e61e9b', '9bae1c536602c73e', '4fc425e795723e79'],
  'subida-alta-al-cajon-sin-impulso': ['d48cb92acfb187a7', 'c2e0e5a240d1c477', '9a03367acd1030b2'],
  'descenso-de-cajon-a-una-pierna': ['5d8b0f761955af6b', '2c581de15baa998e', '2fd06dd533516d79'],
  'sentadilla-a-una-pierna-en-cajon': ['fdaa8c5af923f51d', 'cc383bbd483c4286', '9efc994a2a7bcc09'],
  'curl-femoral-con-balon-entre-los-talones-tumbado': ['4f33aa855d7404d7', '91dde40f8b6e830a', 'f7e7eb0d4ce1a054'],
  'plancha-con-pies-en-balon': ['7261f0dec78da7a6', '59cfce06f6d6b7d6', '275cc4ad2a81a022'],
  'crunch-en-balon': ['ad1414b4c785e9b3', '3c52e14efec7dbe5', '701636c8afe82838'],
  'aduccion-isometrica-con-balon-sentado': ['cb04124be915d6c1', '2ff83a7b351651a6', '0c261ce8bf63b622'],
  'elevacion-lateral-tumbado-de-lado-en-el-suelo': ['d176638724e5aaa0', '8d52b0b31b4bddba', 'ba46df04cbf82d60'],
  'extension-de-triceps-sobre-la-cabeza-a-una-mano-sentado': ['7ca405aff92c5d78', '67cf53f8d56c0678', '1ed4bb0632a8b6f5'],
  'extension-de-triceps-sobre-la-cabeza-a-una-mano-de-pie': ['eb040101d0b25502', 'b386fdc52b836c09', '919d7a7f2cd42d3e'],
  'elevacion-de-gemelos-en-escalon-con-mochila-lastrada': ['0a29bd3c0d3e18b2', 'e8fbf6540fb4285b', '31f265945dfde13e'],
  'enrollado-de-toalla-con-peso': ['aedb04e6c29d7062', 'bfd9caff69462346', 'a9b238a03e34b521'],
  'zancada-inversa-con-chaleco-lastrado': ['a6a991755595907a', '4843a9cec9888dac', '7f4c2d3aeac6010d'],
  'salto-a-la-comba-a-una-pierna': ['6d088f9e0dfb1645', '35901edd4dd5e4da', 'dfd5740d29a1613d'],
  'salto-a-la-comba-alterno': ['1d66aa4fdfa61add', '85bcb7afa1323645', '10755d69ff007561'],
  'arrastre-de-trineo-hacia-atras': ['b2602b90016366e5', 'a07f90d935ec782d', '329060d182a34a24'],
  'elevacion-lateral-tumbado-de-lado-en-banco-inclinado': ['fde74a525664c9aa', '40591a61bf664609', 'b3088d471821b04a'],
  'curl-con-agarre-neutro-en-banco-inclinado': ['3210292f5ec10b63', '2ada36a7898f31d1', '12ad47d49775aa9d'],
  'rueda-abdominal-de-pie-asistida-con-banda': ['0b9987619c1dba65', 'cc004d38b3311349', '299663c802b8d856'],
};
const VARIANTE_TANDA7_RESTO = {
  'press-inclinado-con-pesas-rusas': e => /banco inclinado.*pecho alto/.test(pasosDibujo(e).join(' ')),
  'press-declinado-con-pesas-rusas': e => /banco declinado con los pies anclados/.test(pasosDibujo(e).join(' ')),
  'press-de-suelo-con-dos-pesas-rusas': e => /codos apoyados en el suelo/.test(pasosDibujo(e).join(' ')),
  'remo-con-pesa-rusa-con-pecho-apoyado': e => /Pecho apoyado en el banco inclinado, un brazo/.test(pasosDibujo(e).join(' ')),
  'remo-alterno-inclinado-con-pesas-rusas': e => /alterna con el otro/.test(pasosDibujo(e).join(' ')),
  'press-de-hombros-sentado-con-pesa-rusa-a-una-mano': e => /^Sentado, pesa rusa junto a un hombro/.test(pasosDibujo(e).join(' ')),
  'press-con-empuje-de-piernas-con-pesa-rusa-a-una-mano': e => /junto a un hombro/.test(pasosDibujo(e).join(' ')),
  'curl-de-biceps-con-pesa-rusa-a-una-mano': e => /^Un brazo estirado/.test(pasosDibujo(e).join(' ')),
  'curl-martillo-con-pesas-rusas': e => /Agarre martillo con palmas enfrentadas/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-sobre-la-cabeza-con-pesa-rusa': e => /junto a la cabeza.*tras la cabeza/.test(pasosDibujo(e).join(' ')),
  'sentadilla-con-pesas-rusas-y-talones-elevados': e => /talones apoyados en la cuña/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sentadilla_talones',
  'sentadilla-bulgara-con-pesa-rusa': e => /Ya en posición búlgara.*pesa rusa al pecho/.test(pasosDibujo(e).join(' ')),
  'zancada-inversa-con-pesa-rusa': e => /Paso atrás/.test(pasosDibujo(e).join(' ')),
  'zancadas-caminando-con-pesa-rusa': e => /una pesa rusa en cada mano.*caminando, alternando/.test(pasosDibujo(e).join(' ')),
  'subida-al-cajon-con-pesa-rusa': e => /Ya con un pie en el cajón/.test(pasosDibujo(e).join(' ')),
  'buenos-dias-con-pesa-rusa': e => /pesa rusa agarrada al pecho/.test(pasosDibujo(e).join(' ')),
  'peso-muerto-con-dos-pesas-rusas': e => /Abajo agarrando las dos pesas rusas/.test(pasosDibujo(e).join(' ')),
  'peso-muerto-con-piernas-rigidas-con-pesas-rusas': e => /piernas rígidas, casi sin flexionar/.test(pasosDibujo(e).join(' ')),
  'elevacion-tibial-anterior-con-pesa-rusa-colgando-del-pie-sentado': e => /colgando de un pie/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('banco'),
  'encogimientos-de-hombros-con-disco-a-una-mano': e => /^Hombro abajo, brazo estirado con el disco a una mano/.test(pasosDibujo(e).join(' ')),
  'elevacion-lateral-con-disco-a-una-mano': e => /^Brazo a un lado con el disco/.test(pasosDibujo(e).join(' ')),
  'extension-de-triceps-con-disco-sobre-la-cabeza': e => /junto a la cabeza, disco tras la cabeza/.test(pasosDibujo(e).join(' ')),
  'sentadilla-sobre-la-cabeza-con-disco': e => /disco sobre la cabeza con los brazos extendidos/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'sentadilla_sobrecabeza',
  'sentadilla-con-cinturon-y-disco-entre-bancos': e => /cinturón con cadena y disco colgando/.test(pasosDibujo(e).join(' ')),
  'sentadilla-con-disco-al-pecho': e => /disco agarrado al pecho/.test(pasosDibujo(e).join(' ')),
  'deslizamiento-de-talones-con-discos': e => /talones cerca con los discos.*cadera arriba/.test(pasosDibujo(e).join(' ')),
  'buenos-dias-con-disco-al-pecho': e => /disco agarrado al pecho/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-gemelos-sentado-con-disco': e => /Sentado en el banco, disco en los muslos/.test(pasosDibujo(e).join(' ')),
  'elevacion-de-gemelos-de-pie-con-disco-en-cinturon': e => /disco en el cinturón con cadena/.test(pasosDibujo(e).join(' ')),
  'sujecion-de-disco-con-pinza-de-dedos': e => /pinza de dedos a una mano/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'pinza_isometrica' && e.tecnica.lado === 'unilateral',
  'sujecion-de-dos-discos-con-pinza-de-dedos': e => /dos discos pegados en pinza/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'pinza_isometrica' && e.tecnica.lado === 'unilateral',
  'aduccion-de-cadera-tumbado-de-lado-con-disco': e => /disco en el muslo de arriba/.test(pasosDibujo(e).join(' ')),
  'elevacion-tibial-anterior-sentado-con-disco-sobre-los-pies': e => /disco sobre los dos pies/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('banco'),
  'flexiones-explosivas-con-manos-en-cajon': e => /manos en el suelo junto al cajón/.test(pasosDibujo(e).join(' ')),
  'subida-alta-al-cajon-sin-impulso': e => /cajón alto, sin impulso/.test(pasosDibujo(e).join(' ')),
  'descenso-de-cajon-a-una-pierna': e => /descenso a una pierna/.test(pasosDibujo(e).join(' ')),
  'sentadilla-a-una-pierna-en-cajon': e => /sentarte en el cajón/.test(pasosDibujo(e).join(' ')),
  'curl-femoral-con-balon-entre-los-talones-tumbado': e => /balón entre los talones/.test(pasosDibujo(e).join(' ')),
  'plancha-con-pies-en-balon': e => /pies en el balón y rodillas flexionadas/.test(pasosDibujo(e).join(' ')),
  'crunch-en-balon': e => /Espalda apoyada en el balón/.test(pasosDibujo(e).join(' ')),
  'aduccion-isometrica-con-balon-sentado': e => /Ya sentado con el balón entre las rodillas/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'aductores_isometrico',
  'elevacion-lateral-tumbado-de-lado-en-el-suelo': e => /Tumbado de lado en el suelo, mancuerna/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('mancuernas') && e.tecnica.implemento === 'mancuernas',
  'extension-de-triceps-sobre-la-cabeza-a-una-mano-sentado': e => /Sentado en el banco, codo flexionado arriba/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('mancuernas') && e.equipo.includes('banco') && e.tecnica.implemento === 'mancuernas',
  'extension-de-triceps-sobre-la-cabeza-a-una-mano-de-pie': e => /^De pie, codo flexionado arriba/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('mancuernas') && e.tecnica.implemento === 'mancuernas',
  'elevacion-de-gemelos-en-escalon-con-mochila-lastrada': e => /mochila lastrada, mano en un apoyo/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('mochila') && e.tecnica.implemento === 'mochila',
  'enrollado-de-toalla-con-peso': e => /Enrolla la toalla girando las muñecas/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'antebrazo_giro' && e.equipo.includes('disco') && e.tecnica.implemento === 'disco',
  'zancada-inversa-con-chaleco-lastrado': e => /Paso atrás con el chaleco/.test(pasosDibujo(e).join(' ')),
  'salto-a-la-comba-a-una-pierna': e => /Ya saltando a la comba a una pierna/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'comba',
  'salto-a-la-comba-alterno': e => /Ya saltando a la comba alternando piernas/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'comba',
  'arrastre-de-trineo-hacia-atras': e => /De espaldas al trineo, correas/.test(pasosDibujo(e).join(' ')),
  'elevacion-lateral-tumbado-de-lado-en-banco-inclinado': e => /banco inclinado, mancuerna abajo/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('mancuernas') && e.equipo.includes('banco') && e.tecnica.implemento === 'mancuernas',
  'curl-con-agarre-neutro-en-banco-inclinado': e => /agarre neutro con mancuernas/.test(pasosDibujo(e).join(' ')) && e.equipo.includes('mancuernas') && e.equipo.includes('banco') && e.tecnica.implemento === 'mancuernas',
  'rueda-abdominal-de-pie-asistida-con-banda': e => /banda a la cadera asistiendo/.test(pasosDibujo(e).join(' ')) && guiaClave(e) === 'rueda_de_pie',
};
for (const [id, huellas] of Object.entries(TANDA7_RESTO_TEXTO_DATOS)) {
  const e = biblioteca.find(x => x.id === id);
  if (!e) { errores.push(`${id}: tanda 7 resto fuera de la biblioteca 656`); continue; }
  if (!MEDIOS_PROPIOS_IDS.has(id)) errores.push(`${id}: tanda 7 resto sin medio propio inicio/fin`);
  if (!VARIANTE_TANDA7_RESTO[id](e)) {
    errores.push(`${id}: nombre/texto/pasos/lado/equipo/implemento/guía ya no describen el medio auditado de la tanda 7 resto`);
  }
  ['inicio', 'fin', 'mov'].forEach((sufijo, i) => {
    let datos;
    try { datos = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp`, import.meta.url)); }
    catch { errores.push(`${id}: falta medio propio ${sufijo}`); return; }
    const huella = createHash('sha256').update(datos).digest('hex').slice(0, 16);
    if (huella !== huellas[i]) {
      errores.push(`${id}: medio ${sufijo} sustituido sin revisión visual (huella ${huella}, auditada ${huellas[i]})`);
    }
    const b64 = readFileSync(new URL(`../assets/medios-dantal/${id}-${sufijo}.webp.b64`, import.meta.url), 'utf8');
    if (Buffer.from(b64, 'base64').compare(datos) !== 0) errores.push(`${id}: ${sufijo}.webp.b64 no coincide con el medio auditado`);
  });
}

for (const a of avisos) console.log(`AVISO ${a}`);
if (errores.length) {
  for (const e of errores) console.error(`ERROR ${e}`);
  console.error(`Lint de catálogo: ${errores.length} errores`);
  process.exit(1);
}
console.log(`Lint de catálogo OK: ${base.length}/${base.length} completos + ${biblioteca.length} solo-biblioteca, sin avisos`);
