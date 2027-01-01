// Equivalencias por marca de DanTal (fase B, 2.46).
// El ejercicio canónico es genérico (js/ejercicios.js, campo tecnica) y sirve
// para todos los gimnasios; esto es solo la capa opcional «en tu gimnasio»:
// si tu gimnasio es Technogym, qué máquina equivale y cómo ajustarla.
// Estructura preparada para más marcas: EQUIVALENCIAS[marca][idEjercicio].
// Solo se listan máquinas que corresponden a la variante canónica; la
// equivalencia de curl femoral se retiró en la 2.46 porque el ejercicio es
// tumbado y la Leg Curl de Selection es sentada.
//
// Los vídeos de técnica de VIDEOS_TECHNOGYM salen de js/videos.js por id
// exacto (sin heredar el vídeo de una variante hermana) y se verificaron
// (existencia e incrustación) el 17/11/2026. Auditoría 2027-01-01: 35
// equivalencias, 21 con vídeo y 14 sin vídeo (gemelos-maquina, remo-maquina,
// curl-biceps-maquina, curl-femoral-sentado, extension-cuadriceps-una-pierna,
// gemelos-prensa, aperturas-posteriores-maquina, cruce-poleas-alto,
// jalon-neutro-estrecho, jalon-supino, remo-polea-barra-ancha,
// remo-polea-una-mano, extension-triceps-cuerda y remo-ergometro); los tres
// primeros están en VIDEOS_RETIRADOS y no deben recuperar vídeo genérico.
// Si algún vídeo deja de estar disponible, basta cambiar su valor en
// js/videos.js por el identificador de 11 caracteres del vídeo de YouTube
// (la parte de la URL tras "v=").

import { COLORES_MARCA } from './marca.js';
import { VIDEOS_TECNICA } from './videos.js';

// ---------------------------------------------------------------------
// Máquinas: id del ejercicio -> línea, máquina y ajuste recomendado.
// ---------------------------------------------------------------------
const EQUIVALENCIAS_TECHNOGYM = {
  // ---- Pierna ----
  'prensa': { linea: 'Selection 900', maquina: 'Prensa de piernas', musculo: 'Cuádriceps y glúteos', ajuste: 'Respaldo atrás, pies a la anchura de los hombros en el centro de la plataforma. Rodillas a 90° sin despegar la lumbar.' },
  'extension-cuadriceps': { linea: 'Selection 900', maquina: 'Leg Extension', musculo: 'Cuádriceps', ajuste: 'Eje de la rodilla alineado con el pivote de la máquina. Rodillo justo encima del empeine.' },
  'gemelos-maquina': { linea: 'Selection 900', maquina: 'Calf Raise', musculo: 'Gemelos', ajuste: 'Almohadillas sobre los hombros y puntas sobre la plataforma. Recorrido completo: estira abajo y pausa arriba.' },
  'hip-thrust-maquina': { linea: 'Pure Strength', maquina: 'Hip Thrust', musculo: 'Glúteos', ajuste: 'Espalda alta en el respaldo, almohadilla sobre la cadera. Extiende sin arquear la lumbar.' },

  // ---- Empuje ----
  'press-maquina': { linea: 'Selection 900', maquina: 'Chest Press', musculo: 'Pecho y tríceps', ajuste: 'Asiento para que las asas queden a la altura del pecho. Escápulas juntas y retraídas.' },
  'press-hombro-maquina': { linea: 'Selection 900', maquina: 'Shoulder Press', musculo: 'Hombros y tríceps', ajuste: 'Asas a la altura de los hombros. Empuja en vertical sin arquear la espalda.' },
  'cruce-poleas': { linea: 'Kinesis One', maquina: 'Cable Crossover', musculo: 'Pecho', ajuste: 'Poleas altas, un paso al frente. Lleva las manos frente al pecho con los codos ligeramente flexionados y fijos.' },

  // ---- Tirón ----
  'remo-maquina': { linea: 'Selection 900', maquina: 'Low Row', musculo: 'Espalda y bíceps', ajuste: 'Pecho apoyado en el respaldo y agarre neutro en las asas. Tira juntando las escápulas, sin encoger los hombros.' },
  'jalon': { linea: 'Selection 900', maquina: 'Lat Machine', musculo: 'Espalda y bíceps', ajuste: 'Rodillas bajo el tope y barra ancha con agarre abierto. Tira hacia la parte alta del pecho llevando los codos abajo.' },
  'remo-polea': { linea: 'Selection 900', maquina: 'Seated Row', musculo: 'Espalda y bíceps', ajuste: 'Barra en V con agarre estrecho y palmas enfrentadas. Espalda recta, ligera inclinación atrás; tira hacia el abdomen.' },
  'face-pull': { linea: 'Kinesis One', maquina: 'Face Pull', musculo: 'Hombro posterior y espalda', ajuste: 'De rodillas, cuerda a la altura de la cara. Codos altos, separa las manos hacia la frente.' },

  // ---- Brazos y hombro ----
  'curl-polea': { linea: 'Selection 900', maquina: 'Cable Curl', musculo: 'Bíceps', ajuste: 'Polea baja con barra recta. Codos pegados al cuerpo; flexiona sin balancear y baja controlando.' },
  'extension-triceps-polea': { linea: 'Selection 900', maquina: 'Triceps Pushdown', musculo: 'Tríceps', ajuste: 'Polea alta con barra en V. Codos fijos al costado; extiende por completo y aprieta abajo.' },
  'laterales-polea': { linea: 'Kinesis One', maquina: 'Cable Lateral Raise', musculo: 'Hombro lateral', ajuste: 'Polea baja, de lado al aparato. Eleva el brazo hasta la altura del hombro.' },

  // ---- Máquinas guiadas del catálogo ----
  'hack-squat': { linea: 'Pure Strength', maquina: 'Hack Squat', musculo: 'Cuádriceps y glúteos', ajuste: 'Espalda y hombros en el respaldo inclinado. Baja hasta muslos paralelos y empuja con todo el pie.' },
  'abductores-maquina': { linea: 'Selection 900', maquina: 'Abductor', musculo: 'Glúteos', ajuste: 'Sentado con las piernas en las almohadillas. Abre contra la resistencia y vuelve despacio.' },
  'aductores-maquina': { linea: 'Selection 900', maquina: 'Adductor', musculo: 'Aductores', ajuste: 'Sentado con las piernas abiertas. Cierra contra la resistencia y vuelve controlando.' },
  'pec-deck': { linea: 'Selection 900', maquina: 'Pectoral', musculo: 'Pecho', ajuste: 'Asiento para que las asas queden a la altura del pecho. Junta los brazos al frente.' },
  'press-inclinado-maquina': { linea: 'Pure Strength', maquina: 'Incline Chest Press', musculo: 'Pecho superior y hombros', ajuste: 'Asiento bajo para empujar en diagonal ascendente. Escápulas juntas.' },
  'curl-biceps-maquina': { linea: 'Selection 900', maquina: 'Arm Curl', musculo: 'Bíceps', ajuste: 'Codos en la almohadilla predicadora. Flexiona sin mover los hombros.' },
  'extension-triceps-maquina': { linea: 'Selection 900', maquina: 'Arm Extension', musculo: 'Tríceps', ajuste: 'Codos fijos junto al cuerpo. Extiende por completo y vuelve despacio.' },
  'gemelos-sentado': { linea: 'Pure Strength', maquina: 'Seated Calf Raise', musculo: 'Gemelos (sóleo)', ajuste: 'Rodillas bajo la almohadilla y puntas en la plataforma. Estira abajo y pausa arriba.' },
  'crunch-maquina': { linea: 'Selection 900', maquina: 'Abdominal Crunch', musculo: 'Abdomen', ajuste: 'Pecho en la almohadilla y pies fijos. Flexiona el tronco llevando el esternón a la pelvis.' },

  // ---- Core ----
  'crunch-polea': { linea: 'Kinesis One', maquina: 'Cable Crunch', musculo: 'Abdomen', ajuste: 'De rodillas con la cuerda junto a la cabeza. Flexiona el tronco llevando los codos a los muslos.' },
  // ---- Fase C (2.47): equivalencias que corresponden a la variante ----
  'curl-femoral-sentado': { linea: 'Selection 900', maquina: 'Leg Curl', musculo: 'Femorales', ajuste: 'Sentado con los muslos sujetos. Rodillo tras los tobillos; flexiona llevando los talones abajo y atrás.' },
  'extension-cuadriceps-una-pierna': { linea: 'Selection 900', maquina: 'Leg Extension', musculo: 'Cuádriceps', ajuste: 'Una pierna cada vez, eje de la rodilla alineado con el pivote y rodillo sobre el empeine.' },
  'gemelos-prensa': { linea: 'Selection 900', maquina: 'Prensa de piernas', musculo: 'Gemelos', ajuste: 'Puntas en el borde bajo de la plataforma y rodillas casi extendidas. Empuja con las puntas.' },
  'aperturas-posteriores-maquina': { linea: 'Selection 900', maquina: 'Pectoral (inverso)', musculo: 'Hombro posterior y espalda', ajuste: 'Pecho en el respaldo y asas al frente. Abre hacia atrás juntando las escápulas.' },
  'cruce-poleas-alto': { linea: 'Kinesis One', maquina: 'Cable Crossover', musculo: 'Pecho', ajuste: 'Poleas altas, un paso al frente. Cruza las manos abajo al frente apretando el pecho.' },
  'jalon-neutro-estrecho': { linea: 'Selection 900', maquina: 'Lat Machine', musculo: 'Espalda y bíceps', ajuste: 'Agarre triángulo neutro. Tira al pecho con los codos pegados al cuerpo.' },
  'jalon-supino': { linea: 'Selection 900', maquina: 'Lat Machine', musculo: 'Espalda y bíceps', ajuste: 'Palmas hacia ti. Tira a la parte alta del pecho sin balancearte.' },
  'remo-polea-barra-ancha': { linea: 'Selection 900', maquina: 'Seated Row', musculo: 'Espalda y bíceps', ajuste: 'Barra ancha con agarre prono. Tira hacia el pecho bajo con los codos atrás.' },
  'remo-polea-una-mano': { linea: 'Selection 900', maquina: 'Seated Row', musculo: 'Espalda y bíceps', ajuste: 'Agarre en D a una mano. Tira hacia la cadera y vuelve estirando.' },
  'extension-triceps-cuerda': { linea: 'Selection 900', maquina: 'Triceps Pushdown', musculo: 'Tríceps', ajuste: 'Cuerda en polea alta y codos pegados. Extiende separando la cuerda al final.' },
  'remo-ergometro': { linea: 'Skill Line', maquina: 'Skillrow', musculo: 'Espalda, piernas y glúteos', ajuste: 'Pies sujetos y correa firme. Empuja con piernas, luego tronco y brazos; vuelve en orden inverso.' },
};

export const EQUIVALENCIAS = { technogym: EQUIVALENCIAS_TECHNOGYM };
export const EQUIPO_TECHNOGYM = EQUIVALENCIAS.technogym;

// Vídeos de técnica por máquina. Salen del catálogo general (js/videos.js), que
// reúne un vídeo en español por ejercicio (verificado el 17/11/2026).
export const VIDEOS_TECHNOGYM = Object.fromEntries(
  Object.keys(EQUIPO_TECHNOGYM).map(id => [id, VIDEOS_TECNICA[id]]).filter(([, v]) => v),
);

// URL lista para incrustar (sin cookies de seguimiento).
export const urlVideoTechnogym = id => id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;

// Ficha completa de un ejercicio: prioriza los datos personalizados del usuario.
export function infoTechnogym(ej) {
  if (!ej) return null;
  if (ej.maquinaCustom) {
    return {
      linea: ej.lineaCustom || 'Personalizada',
      maquina: ej.maquinaCustom,
      musculo: ej.musculoCustom || '',
      ajuste: ej.ajusteCustom || '',
      video: ej.videoCustom || null,
      personalizada: true,
    };
  }
  const eq = EQUIPO_TECHNOGYM[ej.id];
  if (!eq) return null;
  return { ...eq, video: VIDEOS_TECHNOGYM[ej.id] || null, personalizada: false };
}

export const esTechnogym = ej => Boolean(ej && (EQUIPO_TECHNOGYM[ej.id] || ej.maquinaCustom));

// ---------------------------------------------------------------------
// Ilustración biomecánica: chasis gris petróleo, levas en ámbar,
// músculo activo en turquesa y flecha de recorrido en turquesa luminoso.
// ---------------------------------------------------------------------
const GRIS = '#3A4A52';
const GRIS_OSCURO = '#2A363C';
const AMBAR = '#F4B446';
const TURQUESA = COLORES_MARCA.turquesa;   // #087F91
const TURQUESA_LUM = COLORES_MARCA.turquesaLum; // #42C4C5

// Tipo de máquina a partir del patrón del ejercicio.
function tipoMaquina(ej) {
  switch (ej?.patron) {
    case 'sentadilla': return 'pierna';
    case 'femoral': case 'gemelo': return 'pierna';
    case 'cuadriceps_aisl': return 'pierna';
    case 'bisagra': return 'cadera';
    case 'empuje_h': return 'empuje';
    case 'empuje_v': return 'hombro';
    case 'pecho_aisl': return 'apertura';
    case 'tiron_h': return 'tiron';
    case 'tiron_v': return 'jalon';
    case 'hombro_post': return 'cara';
    case 'hombro_lat': return 'lateral';
    case 'biceps': return 'curl';
    case 'triceps': return 'triceps';
    case 'core': return 'core';
    default: return 'empuje';
  }
}

// Postura A (inicio) y B (final) del mecanismo, por tipo de máquina.
function posturas(tipo) {
  const base = {
    pierna: { A: { ang: 70, carro: 26 }, B: { ang: 4, carro: 60 } },
    cadera: { A: { ang: 62, carro: 30 }, B: { ang: 10, carro: 54 } },
    empuje: { A: { ang: 58, carro: 24 }, B: { ang: 6, carro: 62 } },
    hombro: { A: { ang: 66, carro: 28 }, B: { ang: 8, carro: 64 } },
    apertura: { A: { ang: 74, carro: 22 }, B: { ang: 12, carro: 58 } },
    tiron: { A: { ang: 22, carro: 22 }, B: { ang: 70, carro: 58 } },
    jalon: { A: { ang: 12, carro: 66 }, B: { ang: 64, carro: 26 } },
    cara: { A: { ang: 18, carro: 22 }, B: { ang: 62, carro: 54 } },
    lateral: { A: { ang: 76, carro: 22 }, B: { ang: 18, carro: 52 } },
    curl: { A: { ang: 76, carro: 24 }, B: { ang: 16, carro: 56 } },
    triceps: { A: { ang: 66, carro: 30 }, B: { ang: 10, carro: 62 } },
    core: { A: { ang: 70, carro: 26 }, B: { ang: 24, carro: 56 } },
  };
  return base[tipo] || base.empuje;
}

// Dibuja el cuerpo de perfil con el músculo activo resaltado.
function cuerpoPerfil(postura) {
  const A = postura === 'A';
  const cadera = A ? [86, 118] : [78, 112];
  const hombro = A ? [78, 76] : [70, 74];
  const cabeza = A ? [82, 62] : [74, 60];
  const rodilla = A ? [118, 118] : [104, 116];
  const pie = A ? [120, 150] : [112, 150];
  const codo = A ? [96, 96] : [92, 88];
  return `
 <g stroke="${TURQUESA}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".95">
 <path d="M${hombro[0]} ${hombro[1]} L${cadera[0]} ${cadera[1]}"/>
 <path d="M${cadera[0]} ${cadera[1]} L${rodilla[0]} ${rodilla[1]} L${pie[0]} ${pie[1]}"/>
 <path d="M${hombro[0]} ${hombro[1]} L${codo[0]} ${codo[1]}"/>
 </g>
 <circle cx="${cabeza[0]}" cy="${cabeza[1]}" r="11" fill="${TURQUESA}"/>`;
}

export function ilustracionTechnogymSVG(ej, { postura = 'A', ancho = 220 } = {}) {
  const tipo = tipoMaquina(ej);
  const p = posturas(tipo)[postura] || posturas(tipo).A;
  const id = `tg${Math.abs(hash(ej?.id || tipo)).toString(36)}${postura}`;
  const carroY = 44 + (p.carro / 70) * 78;
  // Brazo de leva: gira sobre el pivote según el ángulo.
  const pivote = [54, 116];
  const rad = (p.ang * Math.PI) / 180;
  const largo = 74;
  const extremo = [pivote[0] + Math.cos(rad) * largo, pivote[1] - Math.sin(rad) * largo];
  return `<svg class="tg-ilus" viewBox="0 0 200 170" width="${ancho}" role="img" aria-label="Máquina Technogym: ${ej?.nombre || ''}" style="max-width:100%">
 <defs>
 <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
 <stop offset="0" stop-color="${GRIS}"/><stop offset="1" stop-color="${GRIS_OSCURO}"/>
 </linearGradient>
 </defs>
 <!-- Chasis -->
 <rect x="18" y="150" width="164" height="8" rx="4" fill="${GRIS_OSCURO}"/>
 <rect x="24" y="30" width="12" height="122" rx="5" fill="url(#${id})"/>
 <rect x="24" y="30" width="12" height="10" rx="4" fill="${AMBAR}"/>
 <!-- Pila de placas -->
 <g fill="url(#${id})">
 <rect x="34" y="${carroY}" width="26" height="7" rx="2"/>
 <rect x="34" y="${carroY + 9}" width="26" height="7" rx="2"/>
 <rect x="34" y="${carroY + 18}" width="26" height="7" rx="2"/>
 </g>
 <!-- Asiento -->
 <rect x="66" y="126" width="40" height="10" rx="5" fill="url(#${id})"/>
 <rect x="80" y="136" width="10" height="14" rx="3" fill="${GRIS_OSCURO}"/>
 <!-- Brazo de leva con leva (cam) -->
 <line x1="${pivote[0]}" y1="${pivote[1]}" x2="${extremo[0].toFixed(1)}" y2="${extremo[1].toFixed(1)}" stroke="${GRIS}" stroke-width="8" stroke-linecap="round"/>
 <circle cx="${pivote[0]}" cy="${pivote[1]}" r="9" fill="${AMBAR}"/>
 <circle cx="${pivote[0]}" cy="${pivote[1]}" r="3.5" fill="${GRIS_OSCURO}"/>
 <!-- Cuerpo -->
 ${cuerpoPerfil(postura)}
 <!-- Flecha de recorrido -->
 <path d="M150 60 q16 18 0 40" stroke="${TURQUESA_LUM}" stroke-width="4" fill="none" marker-end="url(#${id}-a)"/>
 <defs><marker id="${id}-a" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${TURQUESA_LUM}"/></marker></defs>
 </svg>`;
}

// Hash sencillo y estable para generar ids únicos de degradado.
function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}
