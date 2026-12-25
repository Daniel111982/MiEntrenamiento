// Verificación de medios del catálogo (fase A, 2026-12-25; 2.45: todas las
// miniaturas anatómicas, sin imágenes de fondo azul).
// Decisión de Daniel: la animación principal es el GIF anatómico con los
// músculos marcados del repositorio que ya usa la app (Exercise Gym GIFs DB,
// github.com/JahelCuadrado/ExerciseGymGifsDB); las ilustraciones realistas
// de inicio/fin valen para miniaturas e inicio/fin. Nada de dibujos
// esquemáticos. Registro auditable por id; se aplica también cuando un
// global de Supabase con el mismo id reemplaza al ejercicio base.

// GIF sustituidos en la 2.43 por el correcto del MISMO repositorio,
// verificado visualmente fotograma a fotograma (movimiento, implemento,
// posición y apoyo). Antes -> ahora.
import { MEDIOS_LOCALES_DATOS } from './medios-locales.js';

export const GIF_VERIFICADOS = {
  'sentadilla-peso': ['glutes/bodyweight-drop-jump-squat.gif', 'abs/potty-squat.gif', 'Sentadilla peso corporal brazos al frente, sin salto'],
  'bulgara': ['quads/barbell-squat-jump-step-rear-lunge.gif', 'quads/dumbbell-single-leg-split-squat.gif', 'Búlgara con empeine en banco y mancuernas'],
  'remo-maquina': ['upper-back/smith-one-arm-row.gif', 'upper-back/lever-seated-row.gif', 'Remo sentado en máquina con pecho apoyado, bilateral'],
  'press-frances': ['triceps/dumbbell-lying-triceps-extension.gif', 'triceps/dumbbell-seated-triceps-extension.gif', 'Una mancuerna sobre la cabeza con ambas manos'],
  'prensa-horizontal': ['glutes/lever-horizontal-one-leg-press.gif', 'glutes/sled-lying-squat.gif', 'Prensa horizontal tumbado bilateral'],
  'patada-gluteo': ['glutes/lever-reverse-hyperextension.gif', 'glutes/lever-hip-extension-v-2.gif', 'Patada de glúteo en máquina con torso apoyado (estaba asignado al hip thrust)'],
  'pec-deck': ['pectorals/machine-inner-chest-press.gif', 'pectorals/lever-seated-fly.gif', 'Aperturas sentado en máquina pec deck'],
  'pullover-maquina': ['lats/barbell-bent-arm-pullover.gif', 'lats/lever-pullover.gif', 'Pullover en máquina con codos en almohadilla'],
  'curl-biceps-maquina': ['biceps/smith-machine-bicep-curl.gif', 'biceps/lever-preacher-curl.gif', 'Curl en máquina con codos en almohadilla'],
  'extension-triceps-maquina': ['triceps/smith-machine-incline-tricep-extension.gif', 'triceps/lever-triceps-extension.gif', 'Extensión de tríceps en máquina con codos fijos'],
};

// Sin GIF exacto en ExerciseGymGifsDB v1.1.0 (1323 GIF revisados por nombre
// y candidatos vistos fotograma a fotograma): la animación principal es el
// fundido de la ilustración realista inicio/fin propia de DanTal.
export const SIN_GIF_EN_REPO = {
  'zancada-atras': 'Solo hay zancada atrás con barra o mancuernas; el ejercicio es sin material',
  'superman': 'lower-back-curl eleva solo el pecho con brazos atrás; no es superman con brazos en Y',
  'sentadilla-pared': 'march-sit-wall marcha en la pared; no es el aguante isométrico',
  'curl-femoral-fitball': 'Solo deslizante a una pierna en plataforma; el ejercicio es bilateral con toalla',
  'curl-toalla': 'No hay curl isométrico con toalla pisada',
  'hip-thrust-maquina': 'No hay hip thrust en máquina dedicada; lever-hip-extension es la patada de glúteo',
  'remo-alto-maquina': 'lever-high-row es remo alto sentado, no remo al cuello con codos fuera y arriba',
};

// GIF que no deben mostrarse nunca (los de SIN_GIF_EN_REPO ya no están en
// js/gifs.js; esto protege también si un global trae otro mapeo).
export const GIF_OCULTOS = Object.fromEntries(Object.entries(SIN_GIF_EN_REPO));

// Paquetes RepDB claramente de otro ejercicio: su dato (músculos/pasos) no
// se copia a la ficha. Desde la 2.45 ninguna imagen RepDB se muestra.
export const REPDB_OCULTOS = {
  'sentadilla-barra': 'RepDB: sentadilla overhead con barra sobre la cabeza',
  'remo-maquina': 'RepDB: ergómetro de remo, no remo en máquina con pecho apoyado',
  'patada-gluteo': 'RepDB: patada a cuatro patas, no en máquina',
  'hip-thrust-maquina': 'RepDB: hip thrust en Smith, no máquina dedicada',
  'press-inclinado-maquina': 'RepDB: press inclinado en Smith, no máquina dedicada',
  'sentadilla-pared': 'RepDB: sentadilla isométrica libre sin pared',
  'pajaro': 'RepDB: bird-dog, no pájaros con mancuernas',
  'laterales-bandas': 'RepDB: caminata lateral con banda, no elevación lateral',
  'remo-alto-maquina': 'RepDB: jalón tras nuca, no remo al cuello en máquina',
  'triceps-bandas': 'RepDB: extensión TRX, no extensión con banda anclada en alto',
  'pullover-maquina': 'RepDB: pullover con disco tumbado, no pullover en máquina',
};

// Imágenes locales inicio/fin (js/medios-locales.js, WebP incrustados):
// 2.45, decisión de Daniel: TODAS las miniaturas paso 1/paso 2 y de
// listados/sesión son anatómicas (fotogramas extremos verificados del GIF
// propio) o la ilustración realista de los ejercicios sin GIF exacto
// (más plancha lateral, cuyo GIF es casi estático). Las imágenes de fondo
// azul (RepDB) ya no se muestran en ninguna ficha, listado ni sesión; el
// dato puede seguir en Supabase sin usarse para presentar.
export const MEDIOS_LOCALES = new Set([
  'sentadilla-barra', 'prensa', 'sentadilla-goblet', 'sentadilla-goblet-kb',
  'sentadilla-peso', 'peso-muerto-rumano', 'peso-muerto', 'rumano-mancuernas',
  'swing-kb', 'puente-gluteo', 'hip-thrust', 'zancada-mancuernas',
  'bulgara', 'zancada-atras', 'press-banca', 'press-mancuernas',
  'press-maquina', 'flexiones', 'flexiones-bandas', 'press-militar',
  'press-hombro-mancuernas', 'press-hombro-maquina', 'pike', 'press-hombro-bandas',
  'remo-barra', 'remo-mancuerna', 'remo-polea', 'remo-maquina',
  'remo-bandas', 'remo-invertido', 'dominadas', 'jalon',
  'jalon-bandas', 'pullover-mancuerna', 'superman', 'extension-cuadriceps',
  'sentadilla-pared', 'curl-femoral', 'curl-femoral-fitball', 'gemelos-pie',
  'gemelos-maquina', 'aperturas-mancuernas', 'cruce-poleas', 'flexiones-diamante',
  'elevaciones-laterales', 'laterales-polea', 'laterales-bandas', 'curl-barra',
  'curl-mancuernas', 'curl-polea', 'curl-bandas', 'curl-toalla',
  'extension-triceps-polea', 'press-frances', 'fondos-banco', 'triceps-bandas',
  'face-pull', 'pajaro', 'aperturas-bandas', 'ytw',
  'plancha', 'dead-bug', 'elevacion-piernas', 'crunch-polea',
  'plancha-lateral', 'burpees', 'escaladores', 'jumping-jacks',
  'prensa-horizontal', 'hack-squat', 'hip-thrust-maquina', 'abductores-maquina',
  'aductores-maquina', 'patada-gluteo', 'pec-deck', 'press-inclinado-maquina',
  'pullover-maquina', 'remo-alto-maquina', 'curl-biceps-maquina', 'extension-triceps-maquina',
  'gemelos-sentado', 'crunch-maquina',
]);

export const medioLocal = (id, cual) =>
  MEDIOS_LOCALES.has(id) ? (MEDIOS_LOCALES_DATOS[`${id}-${cual}`] || null) : null;

export const medioOculto = (id, medio) =>
  Boolean(id && (medio === 'gif' ? GIF_OCULTOS[id] : medio === 'repdb' ? REPDB_OCULTOS[id] : false));
