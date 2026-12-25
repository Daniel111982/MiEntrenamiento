// Verificación de medios del catálogo (fase A, 2026-12-25; corrección 2.43).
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

// Paquetes RepDB (imágenes azules inicio/fin) claramente de otro ejercicio:
// no se muestran; el inicio/fin sale de js/medios-locales.js (fotogramas del GIF
// correcto o ilustración realista).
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
// ilustración realista en los 7 sin GIF y fotogramas extremos del GIF
// correcto en el resto (verificados visualmente).
export const MEDIOS_LOCALES = new Set([
  'zancada-atras', 'superman', 'sentadilla-pared', 'curl-femoral-fitball',
  'curl-toalla', 'hip-thrust-maquina', 'remo-alto-maquina',
  'sentadilla-barra', 'press-inclinado-maquina', 'pajaro',
  'laterales-bandas', 'triceps-bandas', 'remo-maquina', 'patada-gluteo',
  'pullover-maquina',
  // 2.44: pares paso 1/paso 2 propios (fotogramas extremos del GIF
  // correcto o ilustración realista) donde antes salía el GIF animado en
  // los dos pasos o faltaba el paso 2.
  'flexiones-bandas', 'press-hombro-bandas', 'jalon-bandas', 'curl-femoral',
  'curl-bandas', 'aperturas-bandas', 'ytw', 'aductores-maquina',
  'plancha', 'plancha-lateral', 'burpees',
]);

// Pares paso 1/paso 2 locales que mandan sobre RepDB en la ficha. En
// superman y zancada-atras el par RepDB azul es correcto y se conserva
// (la ilustración local solo anima el fundido de esos dos sin GIF).
export const PASOS_LOCALES_PRIORITARIOS = new Set(
  [...MEDIOS_LOCALES].filter(id => id !== 'superman' && id !== 'zancada-atras'));

// Paquetes RepDB con inicio y fin intercambiados respecto al texto de los
// pasos (verificado visualmente en la auditoría 2.44): la ficha muestra
// media_url_end como paso 1 y media_url como paso 2.
export const PASOS_REPDB_INVERTIDOS = new Set([
  'peso-muerto', 'press-mancuernas', 'press-maquina', 'flexiones',
  'hack-squat',
]);
export const medioLocal = (id, cual) =>
  MEDIOS_LOCALES.has(id) ? (MEDIOS_LOCALES_DATOS[`${id}-${cual}`] || null) : null;

export const medioOculto = (id, medio) =>
  Boolean(id && (medio === 'gif' ? GIF_OCULTOS[id] : medio === 'repdb' ? REPDB_OCULTOS[id] : false));
