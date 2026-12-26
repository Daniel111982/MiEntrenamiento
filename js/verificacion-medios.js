// Verificación de medios del catálogo (fase A, 2026-12-25; 2.45: todas las
// miniaturas anatómicas, sin imágenes de fondo azul).
// Decisión de Daniel: la animación principal es el GIF anatómico con los
// músculos marcados del repositorio que ya usa la app (Exercise Gym GIFs DB,
// github.com/JahelCuadrado/ExerciseGymGifsDB). 2.48, decisión de Daniel:
// TODAS las imágenes son anatómicas con los músculos marcados; las
// ilustraciones fotográficas quedaron eliminadas. Nada de dibujos
// esquemáticos. Registro auditable por id; se aplica también cuando un
// global de Supabase con el mismo id reemplaza al ejercicio base.

// GIF sustituidos en la 2.43 por el correcto del MISMO repositorio,
// verificado visualmente fotograma a fotograma (movimiento, implemento,
// posición y apoyo). Antes -> ahora.
import { crearCargaDiferida } from './carga-diferida.js';

export const GIF_VERIFICADOS = {
  'sentadilla-peso': ['glutes/bodyweight-drop-jump-squat.gif', 'abs/potty-squat.gif', 'Sentadilla peso corporal brazos al frente, sin salto'],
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
// fundido de la imagen anatómica inicio/fin propia de DanTal (2.48).
export const SIN_GIF_EN_REPO = {
  'zancada-atras': 'Solo hay zancada atrás con barra o mancuernas; el ejercicio es sin material',
  'superman': 'lower-back-curl eleva solo el pecho con brazos atrás; no es superman con brazos en Y',
  'sentadilla-pared': 'march-sit-wall marcha en la pared; no es el aguante isométrico',
  'curl-femoral-fitball': 'Solo deslizante a una pierna en plataforma; el ejercicio es bilateral con toalla',
  'curl-toalla': 'No hay curl isométrico con toalla pisada',
  'hip-thrust-maquina': 'No hay hip thrust en máquina dedicada; lever-hip-extension es la patada de glúteo',
  'remo-alto-maquina': 'lever-high-row es remo alto sentado, no remo al cuello con codos fuera y arriba',
  // Fase C (2.47): sin GIF exacto; desde la 2.48, imagen anatómica propia.
  'press-suelo-mancuernas': 'No hay press de suelo bilateral con mancuernas en el catálogo: solo kettlebell-one-arm-floor-press y barbell-one-arm-floor-press (unilaterales, otro implemento). Los candidatos con',
  'press-landmine': 'No hay press landmine en el catálogo: solo abs/landmine-180 y delts/landmine-lateral-raise. ez-barbell-anti-gravity-press es otro ejercicio (apoyado en banco inclinado), verificado',
  'remo-t-barra': 'No hay remo en T con barra libre/anclada: lever-t-bar-row es máquina de palanca en T (verificado: agarre neutro estrecho y posición coinciden, pero el implemento es palanca, no bar',
  'remo-invertido-supino': 'Los remos invertidos del catálogo (inverted-row, -v-2, -on-bench, -bent-knees) no muestran agarre supino verificable; inverted-row se ve con agarre prono/medio en barra baja de Smi',
  'remo-kettlebell-una-mano': 'El único remo kettlebell a una mano (upper-back/kettlebell-one-arm-row.gif) se apoya con la mano libre en la rodilla/muslo, sin banco; no hay variante con apoyo en banco en la list',
  'sentadilla-sumo-mancuerna': 'No hay sentadilla sumo con una mancuerna: dumbbell-sumo-pull-through es bisagra/pull-through con mancuerna entre piernas (torso inclinado), smith-sumo-squat es multipower y dumbbel',
  'rumano-una-pierna': 'Sin exacto con una mancuerna libre: dumbbell-single-leg-deadlift lleva DOS mancuernas; dumbbell-single-leg-deadlift-with-stepbox-support lleva una pero con pie trasero apoyado en s',
  'hip-thrust-mancuerna': 'No hay hip thrust con mancuerna y espalda en banco: los glute-bridge on bench apoyan los pies en el banco y espalda en suelo (con barra o sin carga), y barbell-glute-bridge es en s',
  'zancadas-caminando': 'walking-lunge.gif es sin carga, manos en caderas; dumbbell-lunge es zancada estática con mancuernas, no caminando.',
  'zancada-lateral': 'Solo hay barbell-lateral-lunge (barra tras nuca); weighted-cossack-squats es sentadilla cosaca profunda con disco, otro ejercicio. Sin versión con mancuerna.',
  'pistol-asistida': 'No hay pistol asistida con apoyo: single-leg-squat-pistol-male y dumbbell-single-leg-squat son sin apoyo (la segunda con mancuerna), potty-squat-with-support es bilateral agarrado ',
  'zancada-inversa-smith': 'Sin zancada inversa (paso atrás) en Smith: smith-sprint-lunge es zancada estática en split sin paso atrás y smith-single-leg-split-squat es split búlgaro con pie trasero en banco.',
  'extension-cuadriceps-una-pierna': 'Solo existe extensión en máquina bilateral (lever-leg-extension, ambas piernas a la vez); no hay variante a una pierna.',
  'curl-femoral-pie-una-pierna': 'standing-single-leg-curl es de pie a una pierna pero sin máquina/peso; lever-kneeling-leg-curl es en máquina a una pierna pero de rodillas apoyado, no de pie.',
  'abduccion-polea': 'No hay abducción de cadera en polea en la lista; el único cable de cadera lateral es cable-hip-adduction (aducción, movimiento contrario).',
  'lateral-inclinado-una-mano': 'Sin leaning lateral raise: dumbbell-one-arm-lateral-raise-with-support es vertical con mano en banco sin inclinarse; dumbbell-incline-one-arm-lateral-raise es tumbado de lado en ba',
  'frontal-polea-cuerda': 'cable-front-raise usa barra EZ/corta como maneral en polea baja, no cuerda (verificado con zoom).',
  'press-jm-smith': 'Sin GIF exacto: solo existen press JM con barra recta (triceps/barbell-jm-bench-press.gif) y barra Z (triceps/ez-barbell-jm-bench-press.gif), ninguno en multipower Smith.',
  'press-pallof': 'Sin GIF exacto: el press Pallof solo existe con banda elástica (abs/band-horizontal-pallof-press.gif, abs/band-vertical-pallof-press.gif), ninguno en polea.',
  'thruster-mancuernas': 'Sin GIF exacto: solo existen thruster con barra (delts/barbell-thruster.gif) y con kettlebells (delts/kettlebell-thruster.gif), ninguno con mancuernas.',
  // Fase D (2.49): GIF del repositorio de otra variante; imagen anatómica propia.
  'bulgara': 'dumbbell-single-leg-split-squat es con mancuernas (es bulgara-mancuernas); la ficha es sin material',
  'gemelos-maquina': 'lever-seated-calf-raise es sentado (es gemelos-sentado); la ficha es de pie en máquina y no hay GIF de pie en máquina dedicada',
  'ytw': 'dumbbell-lying-rear-lateral-raise es con mancuernas tumbado; la ficha es Y-T-W sin material en banco inclinado',
  'plancha': 'power-point-plank levanta brazo y pierna contrarios; la ficha es plancha de antebrazos',
  'plancha-lateral': 'bodyweight-incline-side-plank es inclinada con apoyo elevado y casi estática; la ficha es en el suelo sobre antebrazo',
  'triceps-bandas': 'band-side-triceps-extension es lateral a una mano; la ficha es bilateral con anclaje alto',
  'laterales-bandas': 'band-front-lateral-raise eleva al frente; la ficha es elevación lateral pisando la banda',
  'elevacion-rodillas-colgado': 'hanging-leg-raise es piernas rectas (es elevacion-piernas); no hay GIF de rodillas al pecho colgado',
  'remo-ergometro': 'Sin GIF exacto: no hay máquina de remo/ergómetro de remo en el catálogo; el único ergómetro es de esquí (triceps/ski-ergometer.gif), ejercicio distinto.',
};

// 2.48/2.49: ejercicios sin GIF exacto en el repositorio (SIN_GIF_EN_REPO)
// con imagen anatómica propia inicio/fin creada en el
// mismo estilo ExerciseGymGifsDB (figura gris, músculos en rojo, fondo
// blanco), verificada visualmente par a par. Animación por fundido.
export const ANATOMICOS_CREADOS = new Set([
  'zancada-atras', 'superman', 'sentadilla-pared', 'curl-femoral-fitball', 'curl-toalla', 'hip-thrust-maquina', 'remo-alto-maquina', 'press-suelo-mancuernas', 'press-landmine', 'remo-t-barra', 'remo-invertido-supino', 'remo-kettlebell-una-mano', 'sentadilla-sumo-mancuerna', 'rumano-una-pierna', 'hip-thrust-mancuerna', 'zancadas-caminando', 'zancada-lateral', 'pistol-asistida', 'zancada-inversa-smith', 'extension-cuadriceps-una-pierna', 'curl-femoral-pie-una-pierna', 'abduccion-polea', 'lateral-inclinado-una-mano', 'frontal-polea-cuerda', 'press-jm-smith', 'press-pallof', 'thruster-mancuernas', 'remo-ergometro', 'plancha-lateral',
  // Fase D (2.49): dudosos resueltos con imagen anatómica propia exacta.
  'bulgara', 'gemelos-maquina', 'ytw', 'plancha', 'triceps-bandas', 'laterales-bandas', 'elevacion-rodillas-colgado',
]);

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
// propio) o la imagen anatómica propia de los ejercicios sin GIF exacto
// (más plancha lateral, cuyo GIF es casi estático). 228/228 anatómicos. Las imágenes de fondo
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
  // Fase C (2.47): los 79 nuevos, mismo estándar anatómico.
  'press-inclinado-barra', 'press-inclinado-mancuernas', 'press-declinado-mancuernas', 'press-banca-estrecho', 'press-banca-smith', 'press-suelo-mancuernas', 'flexiones-pies-elevados', 'press-militar-sentado', 'press-arnold', 'press-hombros-smith', 'press-landmine', 'aperturas-polea-baja', 'aperturas-inclinadas-mancuernas', 'cruce-poleas-alto', 'remo-pecho-apoyado-mancuernas', 'remo-t-barra', 'remo-polea-barra-ancha', 'remo-polea-una-mano', 'remo-smith-inclinado', 'remo-invertido-supino', 'remo-kettlebell-una-mano', 'dominadas-supinas', 'dominadas-neutras', 'jalon-neutro-estrecho', 'jalon-supino', 'pullover-polea-cuerda', 'sentadilla-frontal', 'sentadilla-smith', 'sentadilla-sumo-mancuerna', 'sentadilla-zercher', 'peso-muerto-sumo', 'rumano-una-pierna', 'buenos-dias', 'hip-thrust-mancuerna', 'extension-lumbar-romano', 'zancadas-caminando', 'zancada-lateral', 'subida-cajon', 'bulgara-mancuernas', 'pistol-asistida', 'zancada-inversa-smith', 'extension-cuadriceps-una-pierna', 'sentadilla-sissy', 'curl-femoral-sentado', 'curl-femoral-pie-una-pierna', 'abduccion-polea', 'patada-gluteo-polea', 'puente-gluteo-una-pierna', 'gemelos-prensa', 'gemelos-una-pierna', 'tibial-banda', 'lateral-inclinado-una-mano', 'laterales-maquina', 'aperturas-posteriores-maquina', 'pajaros-polea-cruzada', 'frontal-polea-cuerda', 'curl-barra-z', 'curl-inclinado-mancuernas', 'curl-predicador-barra-z', 'curl-martillo', 'curl-martillo-cuerda', 'curl-concentrado', 'press-frances-barra-z', 'extension-triceps-cuerda', 'extension-triceps-cabeza-cuerda', 'fondos-paralelas', 'patada-triceps-polea', 'press-jm-smith', 'curl-muneca', 'curl-inverso-barra-z', 'paseo-granjero', 'rueda-abdominal', 'press-pallof', 'rotacion-polea', 'elevacion-rodillas-colgado', 'crunch-inverso', 'plancha-toque-hombro', 'thruster-mancuernas', 'remo-ergometro',
  // Fase F (2.51): los 67 nuevos, mismo estándar anatómico.
  'press-declinado-barra', 'press-inclinado-smith', 'flexiones-arquero', 'press-suelo-kettlebell-una-mano',
  'flexiones-manos-elevadas', 'press-tras-nuca-barra', 'press-kettlebell-una-mano', 'press-alterno-mancuernas-pie',
  'press-hombros-polea', 'press-hombros-bandas-sentado', 'aperturas-declinadas-mancuernas', 'aperturas-polea-media',
  'aperturas-tumbado-polea', 'elevacion-frontal-bandas', 'elevaciones-laterales-sentado', 'remo-al-cuello-barra',
  'remo-pendlay-barra', 'remo-alto-pecho-maquina', 'remo-renegado-kettlebell', 'remo-banda-sentado',
  'remo-barra-supino', 'dominadas-lastradas', 'dominadas-asistidas-banda', 'jalon-maquina',
  'jalon-unilateral-polea', 'pullover-barra-inclinado', 'extension-muneca-barra', 'curl-muneca-banda',
  'rodillo-muneca', 'sentadilla-banda', 'sentadilla-frontal-kettlebell', 'sentadilla-mancuernas-lados',
  'pull-through-polea', 'peso-muerto-banda', 'peso-muerto-mancuernas', 'puente-gluteo-barra',
  'bulgara-barra', 'zancada-inversa-mancuernas', 'zancada-barra', 'zancada-cruzada',
  'bulgara-banda', 'extension-cuadriceps-banda', 'sentadilla-sissy-mancuerna', 'curl-nordico-asistido',
  'curl-femoral-arrodillado-maquina', 'abduccion-banda-sentado', 'patada-gluteo-banda', 'gemelos-banda',
  'gemelos-sentado-mancuernas', 'curl-prono-inclinado-mancuernas', 'curl-zottman-mancuernas', 'curl-polea-alta-dos-manos',
  'curl-concentrado-banda', 'patada-triceps-mancuerna', 'extension-triceps-mancuernas-tumbado', 'extension-triceps-polea-una-mano',
  'fondos-maquina-sentado', 'extension-triceps-corporal-rodillas', 'crunch-suelo', 'crunch-bicicleta',
  'giro-ruso', 'toque-talones-alterno', 'jackknife-suelo', 'elevacion-piernas-banco',
  'bicicleta-estatica', 'salto-comba', 'ergometro-esqui',
]);

// Fase J (2.56): las 456 imágenes anatómicas (2,25 MB en base64) ya no
// se parsean antes de pintar Hoy. Se descargan al abrir Entrena,
// Ejercicios o una ficha/sesión y quedan en la caché runtime del
// service worker para verse después sin conexión. Hasta que llegan,
// medioLocal devuelve null y la miniatura usa el GIF anatómico del
// repositorio (nunca fondo azul ni monigote); en la ficha, paso 1 y
// paso 2 se completan al terminar la descarga y re-renderizar.
let datosMedios = null;
const cargaMedios = crearCargaDiferida('imágenes de ejercicios', async () => {
  const mod = await import('./medios-locales.js');
  datosMedios = mod.MEDIOS_LOCALES_DATOS || {};
});
export const cargarMediosLocales = () => cargaMedios.cargar();
export const mediosLocalesListos = () => cargaMedios.listo();
export const estadoMediosLocales = () => cargaMedios.estado();
export const mensajeMediosSinDescargar = () => cargaMedios.mensajeError();
export const medioLocal = (id, cual) =>
  (datosMedios && MEDIOS_LOCALES.has(id) ? (datosMedios[`${id}-${cual}`] || null) : null);

export const medioOculto = (id, medio) =>
  Boolean(id && (medio === 'gif' ? GIF_OCULTOS[id] : medio === 'repdb' ? REPDB_OCULTOS[id] : false));

// Fase D (2.49): vídeos retirados porque el título no coincide con la
// variante exacta de la ficha y no se pudo verificar el contenido; la
// ficha queda completa con animación anatómica y pasos, y ofrece buscar
// o guardar un vídeo. id -> motivo.
export const VIDEOS_RETIRADOS = {
  'bulgara': 'Título genérico; la ficha es sin material y el vídeo no lo garantiza',
  'remo-maquina': '«Remo horizontal en máquina» genérico; la ficha es con pecho apoyado',
  'flexiones-bandas': '«Press de pecho con bandas» genérico; la ficha es sentado con banda anclada a la espalda',
  'press-hombro-mancuernas': 'Título genérico; la ficha es sentado con respaldo',
  'remo-bandas': '«Remo con banda elástica» genérico; la ficha es a una mano con anclaje bajo',
  'curl-femoral': 'El vídeo es curl femoral sentado; la ficha es tumbado en máquina',
  'curl-femoral-fitball': 'El vídeo es con fitball; la ficha es deslizante con toalla',
  'gemelos-maquina': '«Gemelos en máquina» genérico; la ficha es de pie en máquina',
  'curl-biceps-maquina': 'Título genérico; la ficha es predicador en máquina',
  'triceps-bandas': 'Título genérico; la ficha es bilateral con anclaje alto',
};
