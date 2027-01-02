// Detector textual de coherencia de instrucciones (auditoría 884).
// Lee js/ejercicios.js, js/ejercicios-ampliacion.js, js/tecnica.js y
// js/app.js como texto: no importa ni ejecuta módulos del repo.
// Uso: node scripts/lint-instrucciones.mjs
// FALLO = incoherencia confirmada nombre/técnica/pasos/músculos/equipo.
// AVISO = hueco honesto conocido (biblioteca sin paso a paso, guía sin
// familia, implemento no deducible del nombre): se cuenta, no se inventa.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const leer = f => readFileSync(join(raiz, f), 'utf8');
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const fallos = [];
const avisos = [];
const fallo = (regla, ej, detalle = '') => fallos.push(`${regla}: ${ej.id} «${ej.nombre}» ${detalle}`);
const aviso = (regla, ids) => avisos.push(`${regla}: ${ids.length}${ids.length ? ` (${ids.join(', ')})` : ''}`);

// ---- Catálogo base (texto) ----
const tEj = leer('js/ejercicios.js');
const base = [];
for (const m of tEj.matchAll(/\{ id: '([^']+)', nombre: '([^']+)', patron: '([^']+)', musculos: \[([^\]]*)\], equipo: \[([^\]]*)\], compuesto: (true|false)[^}]*?\n\s*tecnica: \{([^}]*)\},\n\s*desc: '((?:[^'\\]|\\.)*)' \}/g)) {
  const tecnica = {};
  for (const kv of m[7].matchAll(/(\w+):\s*(?:'([^']*)'|(-?\d+))/g)) tecnica[kv[1]] = kv[2] ?? Number(kv[3]);
  base.push({
    id: m[1], nombre: m[2], patron: m[3],
    musculos: [...m[4].matchAll(/'([^']+)'/g)].map(x => x[1]),
    equipo: [...m[5].matchAll(/'([^']+)'/g)].map(x => x[1]),
    compuesto: m[6] === 'true', tecnica, desc: m[8], soloBiblioteca: false,
  });
}

// ---- Ampliación biblioteca (tuplas compactas) ----
const tAmp = leer('js/ejercicios-ampliacion.js');
const dicc = nombre => JSON.parse(tAmp.match(new RegExp(`const ${nombre} = (\\[.*?\\]);`))[1]);
const PAT = dicc('PATRONES_BIB'), MUS = dicc('MUSCULOS_BIB'), EQ = dicc('EQUIPOS_BIB'), IMP = dicc('IMPLEMENTOS_BIB');
const filas = JSON.parse(tAmp.match(/const FILAS = (\[.*\]);\nconst idDe/s)[1]);
// Id estable al corregir un nombre (tanda 7): el id no siempre es el slug.
const idEstable = Object.fromEntries([...(tAmp.match(/const ID_ESTABLE = \{([^}]*)\}/)?.[1] || '')
  .matchAll(/'([^']+)': '([\w-]+)'/g)].map(m => [m[1], m[2]]));
const amp = filas.map(([nombre, p, musc, eq, comp, imp, lado, tipo]) => ({
  id: idEstable[nombre] || slug(nombre), nombre, patron: PAT[p],
  musculos: musc.map(i => MUS[i]), equipo: eq.map(i => EQ[i]),
  compuesto: Boolean(comp), tipo: tipo || null, desc: '', soloBiblioteca: true,
  tecnica: {
    ...(imp >= 0 ? { implemento: IMP[imp] } : {}),
    lado: lado === 2 ? 'alternado' : lado ? 'unilateral' : 'bilateral',
  },
}));
const todos = [...base, ...amp];

// ---- Técnica: reglas de movimiento, guías y pasos propios (texto) ----
const tTec = leer('js/tecnica.js');
const movimientos = [...tTec.matchAll(/\[\/([^/]+)\/, (null|'(\w+)'), '([^']*)', '([^']*)'\]/g)]
  .map(m => ({ re: new RegExp(m[1]), guia: m[3] ?? null, ini: m[4], fin: m[5] }));
const guiaKeys = new Set([...tTec.split('const GUIA = {')[1].split('\n};')[0].matchAll(/^  (\w+): \{/gm)].map(m => m[1]));
const idsDe = seccion => [...tTec.split(`const ${seccion} = {`)[1].split('\n};')[0].matchAll(/'([\w-]+)':/g)].map(m => m[1]);
const pasosPropios = new Set(idsDe('PASOS_EJERCICIO'));
const guiaEjercicio = Object.fromEntries(
  [...tTec.split('const GUIA_EJERCICIO = {')[1].split('\n};')[0].matchAll(/'([\w-]+)': '(\w+)'/g)].map(m => [m[1], m[2]]));

// ---- Conteos y duplicados ----
console.log(`ejercicios: ${todos.length} (base ${base.length} + biblioteca ${amp.length})`);
for (const [campo, clave] of [['id', e => e.id], ['nombre', e => norm(e.nombre)]]) {
  const vistos = new Map();
  for (const e of todos) {
    if (vistos.has(clave(e))) fallo(`duplicado-${campo}`, e, `también ${vistos.get(clave(e))}`);
    vistos.set(clave(e), e.id);
  }
}
aviso('biblioteca-sin-desc-ni-paso-a-paso', amp.filter(e => !e.desc).map(e => e.id));
aviso('base-sin-pasos-propios-inicio-fin', base.filter(e => !pasosPropios.has(e.id)).map(e => e.id));
aviso('implemento-no-deducible-del-nombre', todos.filter(e => !e.tecnica.implemento).map(e => e.id));
for (const id of [...pasosPropios, ...Object.keys(guiaEjercicio)]) {
  if (!todos.some(e => e.id === id)) fallos.push(`referencia-tecnica-inexistente: ${id}`);
}
// Asignaciones de guía que describían otro movimiento (auditoría 884).
for (const [id, guia] of [['rotacion-polea', 'core_antirrotacion'], ['giro-ruso', 'core_antirrotacion'],
  ['sentadilla-pared', 'isometrico'], ['press-jm-smith', 'fondos'],
  ['extension-triceps-corporal-rodillas', 'fondos'], ['curl-inverso-barra-z', 'antebrazo']]) {
  if (guiaEjercicio[id] === guia) fallos.push(`guia-contradictoria: ${id} -> ${guia}`);
}
if (!leer('js/app.js').includes('Paso a paso en revisión técnica')) {
  fallos.push('app: la ficha no avisa cuando no hay paso a paso (lista vacía)');
}

// ---- Reglas por ejercicio ----
const PRIMARIO = {
  empuje_h: ['pecho', 'triceps'], pecho_aisl: ['pecho'], tiron_h: ['espalda'], tiron_v: ['espalda'],
  empuje_v: ['hombros'], hombro_lat: ['hombros'], hombro_front: ['hombros'], hombro_post: ['hombros'], biceps: ['biceps'],
  triceps: ['triceps'], sentadilla: ['cuadriceps', 'gluteos'], zancada: ['cuadriceps', 'gluteos'],
  bisagra: ['femorales', 'gluteos', 'espalda'], femoral: ['femorales'], cuadriceps_aisl: ['cuadriceps'],
  gemelo: ['gemelos', 'tibial'], gluteos_aisl: ['gluteos', 'aductores'], aductores: ['aductores'],
  tibial: ['tibial'], trapecio: ['espalda'], rotadores: ['hombros'], antebrazo: ['antebrazos'], core: ['abdomen'],
};
const EQUIPO_NOMBRE = [
  [/\bmancuernas?\b/, 'mancuernas'], [/\bpoleas?\b/, 'polea'], [/\bmaquina\b/, 'maquinas'],
  [/\bbandas?\b/, 'bandas'], [/\b(pesa rusa|pesas rusas|kettlebell)\b/, 'kettlebell'],
  [/\bdisco\b/, 'disco'], [/\banillas\b/, 'anillas'], [/\bsuspension\b/, 'suspension'],
  [/\bparalelas\b/, 'paralelas'], [/\bcajon\b/, 'cajon'], [/\bchaleco\b/, 'chaleco'],
  [/\bcomba\b/, 'comba'], [/\brueda\b/, 'rueda'], [/\btrineo\b/, 'trineo'],
];
const guiaNula = [];
for (const e of todos) {
  const nom = norm(e.nombre);
  const imp = e.tecnica.implemento;
  const lado = e.tecnica.lado;
  if (!e.soloBiblioteca && !e.desc) fallo('base-sin-desc', e);
  if (!e.musculos.length) fallo('sin-musculos', e);
  if (PRIMARIO[e.patron] && !PRIMARIO[e.patron].includes(e.musculos[0])) {
    fallo('musculo-primario-vs-patron', e, `${e.patron} / ${e.musculos.join(',')}`);
  }
  // Patrón que contradice el movimiento nombrado.
  if (/^(press|fondos)\b/.test(nom) && e.patron === 'pecho_aisl') fallo('press-fondos-en-pecho_aisl', e);
  if (/elevacion(es)? frontal|tiron a la cara|elevacion en [ytw]\b/.test(nom) && e.patron === 'empuje_v') fallo('aislado-hombro-en-empuje_v', e);
  if (/^encogimiento (en|de)\b/.test(nom) && e.patron === 'trapecio') fallo('encogimiento-core-en-trapecio', e);
  if (nom.startsWith('pullover') && e.patron === 'tiron_h') fallo('pullover-en-tiron_h', e, 'base: tiron_v');
  if (nom.startsWith('extension lumbar') && e.patron === 'tiron_h') fallo('extension-lumbar-en-tiron_h', e);
  if (nom.startsWith('jalon') && e.equipo.includes('dominadas')) fallo('jalon-con-equipo-dominadas', e, 'jalón = polea/máquina/banda');
  // Equipo e implemento nombrados.
  for (const [re, eq] of EQUIPO_NOMBRE) {
    if (re.test(nom) && !e.equipo.includes(eq)) fallo(`equipo-falta-${eq}`, e, `equipo=${e.equipo.join(',') || '-'}`);
  }
  if (nom.includes('multipower') && imp !== 'smith') fallo('multipower-sin-implemento-smith', e, `implemento=${imp}`);
  if (nom.includes('barra z') && !nom.includes('polea') && imp !== 'barra-z') fallo('barra-z-sin-implemento-barra-z', e, `implemento=${imp}`);
  if (/en polea con barra (recta|en v|z)/.test(nom) && e.equipo.includes('barra')) {
    fallo('maneral-de-polea-como-equipo-barra', e, 'la barra del maneral no es barra y discos');
  }
  // Banco omitido donde el nombre lo exige (convención del catálogo base).
  const exigeBanco = (/^press (de banca|inclinado|declinado|cerrado|jm|tate|frances)\b/.test(nom) && imp !== 'maquina')
    || (/^curl (predicador|arana|inclinado|martillo inclinado)\b/.test(nom) && imp !== 'maquina')
    || (nom.startsWith('hip thrust') && imp !== 'maquina')
    || nom.includes('bulgara')
    || (nom.includes('pecho apoyado') && imp !== 'maquina');
  if (e.soloBiblioteca && exigeBanco && !e.equipo.includes('banco')) fallo('equipo-banco-omitido', e);
  // Lado: alterno, unilateral por nombre y familias unilaterales.
  if (/\b(alterno|alterna|alternas)\b/.test(nom) && lado !== 'alternado') fallo('alterno-no-alternado', e, `lado=${lado}`);
  if (/\b(a una mano|una mano|un brazo|una pierna|a un lado|unilateral)\b/.test(nom)
      && !/\b(alterno|alterna|alternas)\b/.test(nom) && lado !== 'unilateral') fallo('unilateral-no-unilateral', e, `lado=${lado}`);
  if (e.soloBiblioteca && lado === 'bilateral'
      && (/zancada|bulgara|sentadilla dividida|subida (al|lateral al|alta al)|sentadilla cosaca/.test(nom)
        || /plancha (lateral|copenhague)/.test(nom)
        || ((/patada (de gluteo|lateral)|abduccion de cadera|almeja/.test(nom) && !nom.includes('suspension'))
        || (/^aduccion/.test(nom) && !/en maquina sentado|en puente|isometrica|suspension/.test(nom)
          // Tanda 7 banda 7E-1: tumbado/sentado con banda junta las dos
          // piernas en la imagen auditada, bilateral de verdad.
          && !/con banda (tumbado|sentado)/.test(nom))))) {
    fallo('familia-unilateral-en-bilateral', e);
  }
  // Guía e inicio/fin por movimiento: biblioteca siempre con regla propia.
  const mov = movimientos.find(m => m.re.test(nom));
  if (e.soloBiblioteca && !mov) fallo('biblioteca-sin-regla-de-movimiento', e, 'caería en el genérico por patrón');
  if (mov) {
    if (mov.guia && !guiaKeys.has(mov.guia)) fallo('guia-de-movimiento-inexistente', e, mov.guia);
    if (!mov.guia && !guiaEjercicio[e.id]) guiaNula.push(e.id);
    const cap = norm(`${mov.ini} ${mov.fin}`);
    if (cap.startsWith('sentado') && /\b(de pie|tumbado|colgado|arrodillado)\b/.test(nom)) fallo('inicio-fin-sentado-vs-nombre', e, mov.ini);
    if (cap.startsWith('colgado') && !/colgado|dominada/.test(nom)) fallo('inicio-fin-colgado-vs-nombre', e, mov.ini);
  }
}
aviso('guia-sin-familia-honesta-respiracion-neutra', guiaNula);

for (const a of avisos) console.log(`AVISO ${a}`);
if (fallos.length) {
  for (const f of fallos) console.log(`FALLO ${f}`);
  console.log(`\n${fallos.length} fallos de coherencia`);
  process.exit(1);
}
console.log('sin fallos de coherencia nombre/técnica/pasos/músculos/equipo');
