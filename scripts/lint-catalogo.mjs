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
  empuje_v: ['empuje_v', 'flexion', 'landmine', 'pike'], tiron_h: ['tiron_h'],
  tiron_v: ['tiron_v', 'pullover', 'superman'], cuadriceps_aisl: ['cuadriceps_aisl', 'sentadilla', 'sissy', 'isometrico', 'pared_isometrica'],
  femoral: ['femoral', 'deslizante', 'nordico'], gemelo: ['gemelo', 'tibial'],
  pecho_aisl: ['pecho_aisl', 'flexion'], hombro_lat: ['frontal', 'frontal_elevacion'],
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
// propio (fundido incrustado de 1,32 s por ciclo) ya no se sirve y el
// único GIF del repositorio servido es bicicleta-estatica, sin medio
// propio, con la velocidad que fija su archivo (un <img> animado no
// admite gobernarla desde la app; ver js/gifs.js). Si esto cambia, hay
// que decidirlo y actualizar aquí, no que vuelva en silencio.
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
if (JSON.stringify(gifRepoServidos) !== JSON.stringify(['bicicleta-estatica'])) {
  errores.push(`GIF del repositorio servidos sin decidir su velocidad: ${gifRepoServidos.join(', ') || 'ninguno'} (esperado solo bicicleta-estatica)`);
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
  'gemelos-pie': ['67e9cf504c6114d9', '3771371adcd5c57b', 'f543d9c6884a476f', 'Talones por debajo', 'De puntillas'],
  'triceps-bandas': ['fdfa789665e92d66', '733b21f30fe92b7d', '3338f84459424933', 'codos pegados y flexionados', 'Extiende ambos brazos'],
  'press-inclinado-maquina': ['d0be972171340152', 'd50537e1f24537e9', 'c3525d5a0c8e80d8', 'asas a la altura del pecho alto', 'diagonal hacia arriba'],
  'flexiones-pies-elevados': ['0f211a51470ac59c', '8a84d5cf5432a64b', '806cfe2a2c0a5684', 'brazos extendidos', 'Pecho casi al suelo'],
  'sentadilla-banda': ['c634348499c34305', 'e21f367f23ce41e4', '64948892ca2de7c2', 'De pie pisando la banda', 'muslos paralelos'],
  'sentadilla-frontal-kettlebell': ['0ba39ed7b0daa6ab', '6414b9881bec5498', '562ac72428229839', 'De pie, dos pesas rusas', 'Abajo profundo'],
  'puente-gluteo-barra': ['ac9e6595c3fb1b56', '94c1e4a39f18fc17', '963cfc89754512db', 'cadera en el suelo', 'Cadera arriba'],
  'patada-gluteo-banda': ['4ae253e5b1ce6efe', '7e72e66ca1e18ce0', '5b2503b2407a1a5d', 'pierna de trabajo abajo', 'extendida atrás'],
  'puente-gluteo': ['cb8d4c9bd8a8427e', '38332d5b893e1377', 'bb1bc000f4726758', 'rodillas flexionadas', 'Cadera arriba'],
  'gemelos-maquina': ['eebb49a35341c5cd', 'c46e24aaeef58db0', 'c3a4bf612ec79cab', 'talones bajos', 'De puntillas al máximo'],
  'gemelos-prensa': ['b51969b9bf068a50', '1a2d60ad9a499e6a', '5cee865e4bd8fa8f', 'talones bajos', 'Empuja con las puntas'],
  'gemelos-una-pierna': ['4effdf8ca973fe3c', '4f9247aec93689ee', 'e277465441fd39bc', 'talón bajo', 'lo más alto posible'],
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

for (const a of avisos) console.log(`AVISO ${a}`);
if (errores.length) {
  for (const e of errores) console.error(`ERROR ${e}`);
  console.error(`Lint de catálogo: ${errores.length} errores`);
  process.exit(1);
}
console.log(`Lint de catálogo OK: ${base.length}/${base.length} completos + ${biblioteca.length} solo-biblioteca, sin avisos`);
