// Verificación de medios: un paquete RepDB contradictorio no se copia.
import { medioOculto } from './verificacion-medios.js';

// Biblioteca de ejercicios de MiEntrenamiento.
// patron: hueco del programa que puede ocupar el ejercicio.
// equipo: material necesario (todo). Lista vacía = peso corporal.
// tipo: 'reps' (series x repeticiones) o 'tiempo' (segundos).

export const EQUIPOS = {
  barra: 'Barra y discos',
  mancuernas: 'Mancuernas',
  banco: 'Banco',
  maquinas: 'Máquinas guiadas',
  polea: 'Polea',
  dominadas: 'Barra de dominadas',
  kettlebell: 'Kettlebell',
  bandas: 'Bandas elásticas',
};

export const MUSCULOS = {
  pecho: 'Pecho',
  espalda: 'Espalda',
  hombros: 'Hombros',
  biceps: 'Bíceps',
  triceps: 'Tríceps',
  cuadriceps: 'Cuádriceps',
  femorales: 'Femorales',
  gluteos: 'Glúteos',
  gemelos: 'Gemelos',
  abdomen: 'Abdomen', antebrazos: 'Antebrazos',
};

// Técnica estructurada (fase B del catálogo, 2.46): la variante canónica de
// cada ejercicio, deducida del nombre, la animación y los pasos verificados.
// Vocabulario cerrado: scripts/lint-catalogo.mjs falla si un valor sale de
// aquí o si falta la técnica mínima. Un campo ausente = no deducible con
// seguridad; nunca se rellena con un genérico. La marca del gimnasio no va
// aquí: es una equivalencia opcional (js/technogym.js).
export const TECNICA_VOCAB = {
  implemento: {
    barra: 'Barra', 'barra-z': 'Barra Z', mancuernas: 'Mancuernas', polea: 'Polea',
    maquina: 'Máquina', smith: 'Multipower (Smith)', banda: 'Banda elástica',
    corporal: 'Peso corporal', kettlebell: 'Kettlebell', 'barra-dominadas': 'Barra de dominadas',
  },
  posicion: {
    'de-pie': 'De pie', sentado: 'Sentado', 'tumbado-boca-arriba': 'Tumbado boca arriba',
    'tumbado-boca-abajo': 'Tumbado boca abajo', inclinado: 'Tronco inclinado',
    'de-rodillas': 'De rodillas', colgado: 'Colgado', prono: 'En plancha', 'de-lado': 'De lado',
  },
  agarre: {
    'ancho-prono': 'Agarre ancho prono', 'medio-prono': 'Agarre medio prono',
    'estrecho-prono': 'Agarre estrecho prono', 'medio-supino': 'Agarre medio supino', 'estrecho-supino': 'Agarre estrecho supino',
    supino: 'Agarre supino', prono: 'Agarre prono', neutro: 'Agarre neutro', 'estrecho-neutro': 'Agarre estrecho neutro',
    mixto: 'Agarre mixto', ancho: 'Manos anchas', medio: 'Manos a la anchura de los hombros',
    estrecho: 'Manos juntas',
  },
  maneral: {
    'barra-ancha': 'Barra ancha', 'barra-recta': 'Barra recta', 'barra-v': 'Barra en V',
    cuerda: 'Cuerda', 'agarre-d': 'Agarre en D', asas: 'Asas de la máquina',
  },
  alturaPolea: { alta: 'Polea alta', media: 'Polea media', baja: 'Polea baja' },
  lado: { bilateral: 'Bilateral', unilateral: 'Unilateral', alternado: 'Alternado' },
  apoyo: {
    'pecho-apoyado': 'Pecho apoyado', 'espalda-apoyada': 'Espalda apoyada',
    'sin-apoyo': 'Sin apoyo', banco: 'Con banco', pared: 'Espalda en la pared',
    suelo: 'En el suelo', talones: 'Apoyo en talones', antebrazos: 'Apoyo en antebrazos',
    'manos-en-suelo': 'Manos en el suelo',
  },
};

// Chips de técnica para la ficha, en orden de lectura: con qué, cómo y agarre.
export function tecnicaChips(ej) {
  const t = ej?.tecnica;
  if (!t) return [];
  const v = TECNICA_VOCAB;
  const chips = [];
  if (t.implemento) chips.push(v.implemento[t.implemento] || t.implemento);
  if (t.posicion) chips.push(v.posicion[t.posicion] || t.posicion);
  if (typeof t.inclinacion === 'number') chips.push(t.inclinacion === 0 ? 'Banco plano (0°)' : `Banco a ${t.inclinacion}°`);
  if (t.agarre) chips.push(v.agarre[t.agarre] || t.agarre);
  if (t.maneral) chips.push(v.maneral[t.maneral] || t.maneral);
  if (t.alturaPolea) chips.push(t.implemento === 'banda'
    ? `Anclaje ${t.alturaPolea === 'alta' ? 'alto' : t.alturaPolea === 'baja' ? 'bajo' : 'a media altura'}`
    : v.alturaPolea[t.alturaPolea] || t.alturaPolea);
  if (t.lado && t.lado !== 'bilateral') chips.push(v.lado[t.lado] || t.lado);
  if (t.apoyo && t.apoyo !== 'sin-apoyo') chips.push(v.apoyo[t.apoyo] || t.apoyo);
  if (t.nota) chips.push(t.nota);
  return chips;
}

// Línea corta para sesión, programa y listados: agarre + posición/inclinación.
export function tecnicaLinea(ej) {
  const t = ej?.tecnica;
  if (!t) return '';
  const v = TECNICA_VOCAB;
  const partes = [];
  if (t.agarre) partes.push(v.agarre[t.agarre] || t.agarre);
  if (t.maneral && t.implemento === 'polea') partes.push((v.maneral[t.maneral] || t.maneral).toLowerCase());
  if (t.alturaPolea && t.implemento === 'polea') partes.push((v.alturaPolea[t.alturaPolea] || '').toLowerCase());
  if (typeof t.inclinacion === 'number') partes.push(t.inclinacion === 0 ? 'banco plano' : `banco a ${t.inclinacion}°`);
  else if (t.posicion && t.posicion !== 'de-pie') partes.push((v.posicion[t.posicion] || t.posicion).toLowerCase());
  if (t.apoyo === 'pecho-apoyado') partes.push('pecho apoyado');
  if (t.lado === 'unilateral') partes.push('unilateral');
  return partes.filter(Boolean).join(' · ');
}

export const EJERCICIOS = [
  // Sentadilla
  { id: 'sentadilla-barra', nombre: 'Sentadilla con barra', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['barra'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Barra sobre los trapecios' },
    desc: 'Barra sobre los trapecios, pies a la anchura de los hombros. Baja con la espalda neutra hasta que los muslos queden al menos paralelos al suelo y sube empujando con todo el pie.' },
  { id: 'prensa', nombre: 'Prensa de piernas', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Plataforma a 45°' },
    desc: 'Pies en el centro de la plataforma. Baja controlando hasta unos 90° de rodilla sin despegar la zona lumbar del respaldo y empuja sin bloquear las rodillas.' },
  { id: 'sentadilla-goblet', nombre: 'Sentadilla goblet', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Una mancuerna vertical al pecho' },
    desc: 'Sujeta una mancuerna vertical pegada al pecho. Baja entre las piernas manteniendo el torso erguido y los codos por dentro de las rodillas.' },
  { id: 'sentadilla-goblet-kb', nombre: 'Sentadilla goblet con kettlebell', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['kettlebell'], compuesto: true,
    tecnica: { implemento: 'kettlebell', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Por las asas, al pecho' },
    desc: 'Kettlebell sujeta por las asas a la altura del pecho. Baja profundo con el pecho alto y sube empujando el suelo.' },
  { id: 'sentadilla-peso', nombre: 'Sentadilla con peso corporal', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: [], compuesto: true,
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Brazos al frente para equilibrar. Baja lo más profundo que puedas con la espalda recta y los talones en el suelo. Para progresar, haz pausas abajo o baja en 3 segundos.' },

  // Bisagra de cadera
  { id: 'peso-muerto-rumano', nombre: 'Peso muerto rumano', patron: 'bisagra', musculos: ['femorales', 'gluteos', 'espalda'], equipo: ['barra'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Rodillas ligeramente flexionadas. Lleva la cadera atrás deslizando la barra pegada a las piernas hasta notar estiramiento en los femorales y vuelve apretando glúteos.' },
  { id: 'peso-muerto', nombre: 'Peso muerto', patron: 'bisagra', musculos: ['femorales', 'gluteos', 'espalda'], equipo: ['barra'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Barra en el suelo al empezar' },
    desc: 'Barra sobre el medio del pie. Agarra, tensa la espalda y empuja el suelo con las piernas manteniendo la barra pegada al cuerpo hasta quedar erguido.' },
  { id: 'rumano-mancuernas', nombre: 'Peso muerto rumano con mancuernas', patron: 'bisagra', musculos: ['femorales', 'gluteos'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Mancuernas delante de los muslos. Lleva la cadera atrás con la espalda neutra hasta media tibia y vuelve a la posición inicial.' },
  { id: 'swing-kb', nombre: 'Swing con kettlebell', patron: 'bisagra', musculos: ['gluteos', 'femorales'], equipo: ['kettlebell'], compuesto: true,
    tecnica: { implemento: 'kettlebell', posicion: 'de-pie', agarre: 'prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Dos manos en el asa' },
    desc: 'Balancea la kettlebell entre las piernas llevando la cadera atrás y proyéctala hasta la altura del pecho con un golpe explosivo de cadera.' },
  { id: 'puente-gluteo', nombre: 'Puente de glúteo', patron: 'bisagra', musculos: ['gluteos', 'femorales'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-arriba', lado: 'bilateral', apoyo: 'suelo' },
    desc: 'Tumbado boca arriba con las rodillas flexionadas. Eleva la cadera apretando glúteos hasta alinear rodillas, cadera y hombros. Pausa 1 segundo arriba.' },
  { id: 'hip-thrust', nombre: 'Hip thrust con barra', patron: 'bisagra', musculos: ['gluteos'], equipo: ['barra', 'banco'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'tumbado-boca-arriba', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Espalda alta en el banco, barra en la cadera' },
    desc: 'Espalda alta apoyada en el banco, barra sobre la cadera. Empuja hasta la extensión completa de cadera con la barbilla recogida.' },

  // Zancada / unilateral
  { id: 'zancada-mancuernas', nombre: 'Zancadas con mancuernas', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Alterna piernas' },
    desc: 'Da un paso largo hacia delante y baja hasta que la rodilla trasera casi toque el suelo. Alterna piernas.' },
  { id: 'bulgara', nombre: 'Sentadilla búlgara sin material', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: ['banco'], compuesto: true,
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'unilateral', apoyo: 'banco', nota: 'Empeine trasero en el banco' },
    desc: 'Sin material, empeine trasero apoyado en el banco. Baja en vertical sobre la pierna delantera y sube empujando con el talón.' },
  { id: 'zancada-atras', nombre: 'Zancada hacia atrás', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: [], compuesto: true,
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Paso atrás, alterna piernas' },
    desc: 'Da un paso atrás y baja la rodilla trasera hacia el suelo. Vuelve empujando con el talón de la pierna delantera.' },

  // Empuje horizontal
  { id: 'press-banca', nombre: 'Press de banca', patron: 'empuje_h', musculos: ['pecho', 'triceps', 'hombros'], equipo: ['barra', 'banco'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'medio-prono', lado: 'bilateral', apoyo: 'banco' },
    desc: 'Escápulas juntas y pies firmes. Baja la barra controlada hasta el pecho, a la altura del esternón, y empuja hasta extender los brazos.' },
  { id: 'press-mancuernas', nombre: 'Press de banca con mancuernas', patron: 'empuje_h', musculos: ['pecho', 'triceps', 'hombros'], equipo: ['mancuernas', 'banco'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'prono', lado: 'bilateral', apoyo: 'banco' },
    desc: 'Mancuernas a los lados del pecho con los codos a unos 45°. Empuja hacia arriba juntándolas ligeramente.' },
  { id: 'press-maquina', nombre: 'Press de pecho en máquina', patron: 'empuje_h', musculos: ['pecho', 'triceps'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'sentado', maneral: 'asas', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Asas a la altura del pecho' },
    desc: 'Ajusta el asiento para que las asas queden a la altura del pecho. Empuja sin despegar la espalda y vuelve controlando.' },
  { id: 'flexiones', nombre: 'Flexiones', patron: 'empuje_h', musculos: ['pecho', 'triceps', 'hombros'], equipo: [], compuesto: true,
    tecnica: { implemento: 'corporal', posicion: 'prono', agarre: 'ancho', lado: 'bilateral', apoyo: 'manos-en-suelo', nota: 'Manos algo más abiertas que los hombros' },
    desc: 'Manos algo más abiertas que los hombros y cuerpo en línea recta. Baja hasta casi tocar el suelo con el pecho. Si cuestan, apoya las rodillas o las manos en un lugar elevado.' },
  { id: 'flexiones-bandas', nombre: 'Press de pecho con banda', patron: 'empuje_h', musculos: ['pecho', 'triceps'], equipo: ['bandas'], compuesto: true,
    tecnica: { implemento: 'banda', posicion: 'sentado', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Banda anclada a la espalda' },
    desc: 'Sentado con la banda anclada a la espalda. Empuja hacia delante hasta extender los brazos y vuelve despacio.' },

  // Empuje vertical
  { id: 'press-militar', nombre: 'Press militar con barra', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: ['barra'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'ancho-prono', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'De pie, glúteos y abdomen apretados. Empuja la barra desde la clavícula hasta encima de la cabeza, metiendo la cabeza bajo la barra al final.' },
  { id: 'press-hombro-mancuernas', nombre: 'Press de hombros sentado con mancuernas', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'sentado', agarre: 'prono', lado: 'bilateral', apoyo: 'espalda-apoyada' },
    desc: 'Sentado con la espalda apoyada, mancuernas a la altura de las orejas. Empuja hacia arriba sin arquear la zona lumbar.' },
  { id: 'press-hombro-maquina', nombre: 'Press de hombros en máquina', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'sentado', maneral: 'asas', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Asas a la altura de los hombros' },
    desc: 'Asas a la altura de los hombros. Empuja hacia arriba y baja controlando.' },
  { id: 'pike', nombre: 'Flexiones pike', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: [], compuesto: true,
    tecnica: { implemento: 'corporal', posicion: 'prono', agarre: 'medio', lado: 'bilateral', apoyo: 'manos-en-suelo', nota: 'Cadera alta en V invertida' },
    desc: 'Cadera alta formando una V invertida. Flexiona los codos llevando la cabeza hacia el suelo entre las manos y empuja.' },
  { id: 'press-hombro-bandas', nombre: 'Press de hombros con banda', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: ['bandas'], compuesto: true,
    tecnica: { implemento: 'banda', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Pisa la banda' },
    desc: 'Pisa la banda y empuja los extremos desde los hombros hasta arriba.' },

  // Tirón horizontal
  { id: 'remo-barra', nombre: 'Remo con barra', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['barra'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'inclinado', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Torso inclinado unos 45°' },
    desc: 'Torso inclinado unos 45° con la espalda neutra. Tira de la barra hacia el ombligo juntando las escápulas.' },
  { id: 'remo-mancuerna', nombre: 'Remo con mancuerna a una mano', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'inclinado', agarre: 'neutro', lado: 'unilateral', apoyo: 'banco', nota: 'Rodilla y mano en el banco' },
    desc: 'Rodilla y mano apoyadas en un banco o silla. Tira de la mancuerna hacia la cadera con el codo pegado.' },
  { id: 'remo-polea', nombre: 'Remo sentado en polea', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['polea'], compuesto: true,
    tecnica: { implemento: 'polea', posicion: 'sentado', agarre: 'estrecho-neutro', maneral: 'barra-v', alturaPolea: 'baja', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Tira hacia el abdomen' },
    desc: 'Espalda recta. Tira del agarre hacia el abdomen llevando los codos atrás y vuelve estirando sin encorvarte.' },
  { id: 'remo-maquina', nombre: 'Remo en máquina con pecho apoyado', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'sentado', agarre: 'neutro', maneral: 'asas', lado: 'bilateral', apoyo: 'pecho-apoyado' },
    desc: 'Pecho apoyado en el respaldo. Tira de las asas juntando las escápulas.' },
  { id: 'remo-bandas', nombre: 'Remo con banda a una mano', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['bandas'], compuesto: true,
    tecnica: { implemento: 'banda', posicion: 'de-pie', agarre: 'neutro', alturaPolea: 'baja', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Anclaje bajo, una mano' },
    desc: 'De pie con la banda anclada en bajo. Tira con una mano hacia la cadera llevando el codo atrás y juntando la escápula.' },
  { id: 'remo-invertido', nombre: 'Remo invertido bajo mesa', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: [], compuesto: true,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-arriba', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'talones', nota: 'Bajo mesa o barra baja' },
    desc: 'Túmbate bajo una mesa robusta y agárrate al borde. Con el cuerpo recto, tira del pecho hacia la mesa. Asegúrate de que la mesa no vuelca.' },

  // Tirón vertical
  { id: 'dominadas', nombre: 'Dominadas', patron: 'tiron_v', musculos: ['espalda', 'biceps'], equipo: ['dominadas'], compuesto: true,
    tecnica: { implemento: 'barra-dominadas', posicion: 'colgado', agarre: 'ancho-prono', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Agarre algo más ancho que los hombros. Tira hasta pasar la barbilla por encima de la barra y baja hasta extender los brazos. Si no puedes, haz solo la bajada en 4 segundos.' },
  { id: 'jalon', nombre: 'Jalón al pecho', patron: 'tiron_v', musculos: ['espalda', 'biceps'], equipo: ['polea'], compuesto: true,
    tecnica: { implemento: 'polea', posicion: 'sentado', agarre: 'ancho-prono', maneral: 'barra-ancha', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Barra a la parte alta del pecho' },
    desc: 'Tira de la barra hacia la parte alta del pecho llevando los codos hacia abajo y atrás, sin balancearte.' },
  { id: 'jalon-bandas', nombre: 'Jalón con banda', patron: 'tiron_v', musculos: ['espalda', 'biceps'], equipo: ['bandas'], compuesto: true,
    tecnica: { implemento: 'banda', posicion: 'de-rodillas', agarre: 'estrecho-prono', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Anclaje alto' },
    desc: 'Banda anclada en alto. De rodillas, tira hacia el pecho llevando los codos a los costados.' },
  { id: 'pullover-mancuerna', nombre: 'Pullover con mancuerna', patron: 'tiron_v', musculos: ['espalda', 'pecho'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'neutro', lado: 'bilateral', apoyo: 'banco', nota: 'Una mancuerna con ambas manos' },
    desc: 'Tumbado con una mancuerna sobre el pecho. Llévala detrás de la cabeza con los brazos casi rectos y vuelve.' },
  { id: 'superman', nombre: 'Superman en el suelo', patron: 'tiron_v', musculos: ['espalda'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-abajo', lado: 'bilateral', apoyo: 'suelo' },
    desc: 'Boca abajo, brazos en Y. Eleva pecho y brazos del suelo apretando la espalda y lleva los codos hacia las costillas.' },

  // Aislamiento pierna
  { id: 'extension-cuadriceps', nombre: 'Extensión de cuádriceps', patron: 'cuadriceps_aisl', musculos: ['cuadriceps'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Rodillo sobre el empeine' },
    desc: 'Extiende las rodillas por completo, aprieta 1 segundo y baja controlando.' },
  { id: 'sentadilla-pared', nombre: 'Sentadilla isométrica en pared', patron: 'cuadriceps_aisl', musculos: ['cuadriceps'], equipo: [], compuesto: false, tipo: 'tiempo',
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'bilateral', apoyo: 'pared', nota: 'Rodillas a 90°' },
    desc: 'Espalda contra la pared y rodillas a 90°. Aguanta la posición.' },
  { id: 'curl-femoral', nombre: 'Curl femoral tumbado en máquina', patron: 'femoral', musculos: ['femorales'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'tumbado-boca-abajo', lado: 'bilateral', apoyo: 'suelo', nota: 'Rodillo sobre el talón' },
    desc: 'Flexiona las rodillas llevando los talones hacia los glúteos y vuelve despacio.' },
  { id: 'curl-femoral-fitball', nombre: 'Curl femoral deslizante', patron: 'femoral', musculos: ['femorales'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-arriba', lado: 'bilateral', apoyo: 'talones', nota: 'Talones sobre toalla deslizante' },
    desc: 'Boca arriba con los talones sobre una toalla en suelo liso. Eleva la cadera y desliza los talones hacia ti y lejos.' },
  { id: 'gemelos-pie', nombre: 'Elevación de gemelos de pie', patron: 'gemelo', musculos: ['gemelos'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Puntas en un escalón' },
    desc: 'Puntas sobre un escalón. Sube lo más alto posible, pausa y baja estirando los talones por debajo del escalón. Sujeta mancuernas para añadir carga.' },
  { id: 'gemelos-maquina', nombre: 'Elevación de gemelos de pie en máquina', patron: 'gemelo', musculos: ['gemelos'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'de-pie', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Almohadillas sobre los hombros, puntas en la plataforma' },
    desc: 'De pie con las almohadillas sobre los hombros y las puntas en la plataforma. Estira los talones abajo y sube al máximo con pausa arriba.' },

  // Aislamiento tren superior
  { id: 'aperturas-mancuernas', nombre: 'Aperturas con mancuernas', patron: 'pecho_aisl', musculos: ['pecho'], equipo: ['mancuernas', 'banco'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'prono', lado: 'bilateral', apoyo: 'banco' },
    desc: 'Codos ligeramente flexionados. Abre los brazos hasta notar estiramiento en el pecho y vuelve como si abrazaras un árbol.' },
  { id: 'cruce-poleas', nombre: 'Cruce de poleas', patron: 'pecho_aisl', musculos: ['pecho'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Un paso al frente' },
    desc: 'Lleva las manos desde los lados hacia el frente del pecho con los codos fijos.' },
  { id: 'flexiones-diamante', nombre: 'Flexiones cerradas', patron: 'pecho_aisl', musculos: ['pecho', 'triceps'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'prono', agarre: 'estrecho', lado: 'bilateral', apoyo: 'manos-en-suelo', nota: 'Manos juntas bajo el pecho' },
    desc: 'Manos juntas bajo el pecho. Baja con los codos pegados al cuerpo.' },
  { id: 'elevaciones-laterales', nombre: 'Elevaciones laterales', patron: 'hombro_lat', musculos: ['hombros'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Eleva las mancuernas hacia los lados hasta la altura de los hombros con los codos algo flexionados.' },
  { id: 'laterales-polea', nombre: 'Elevación lateral en polea', patron: 'hombro_lat', musculos: ['hombros'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'baja', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'De lado a la polea' },
    desc: 'Polea baja, de lado. Eleva el brazo hasta la altura del hombro.' },
  { id: 'laterales-bandas', nombre: 'Elevaciones laterales con banda', patron: 'hombro_lat', musculos: ['hombros'], equipo: ['bandas'], compuesto: false,
    tecnica: { implemento: 'banda', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Pisa la banda' },
    desc: 'Pisa la banda y eleva los brazos hacia los lados.' },
  { id: 'curl-barra', nombre: 'Curl de bíceps con barra', patron: 'biceps', musculos: ['biceps'], equipo: ['barra'], compuesto: false,
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-supino', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Codos pegados al cuerpo. Flexiona sin balancear y baja controlando.' },
  { id: 'curl-mancuernas', nombre: 'Curl de bíceps con mancuernas', patron: 'biceps', musculos: ['biceps'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'supino', lado: 'alternado', apoyo: 'sin-apoyo', nota: 'Gira las palmas al subir' },
    desc: 'Alterna o a la vez, girando las palmas hacia arriba al subir.' },
  { id: 'curl-polea', nombre: 'Curl de bíceps en polea', patron: 'biceps', musculos: ['biceps'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'medio-supino', maneral: 'barra-recta', alturaPolea: 'baja', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Polea baja. Flexiona los codos manteniéndolos fijos.' },
  { id: 'curl-bandas', nombre: 'Curl de bíceps con banda', patron: 'biceps', musculos: ['biceps'], equipo: ['bandas'], compuesto: false,
    tecnica: { implemento: 'banda', posicion: 'de-pie', agarre: 'supino', lado: 'alternado', apoyo: 'sin-apoyo', nota: 'Pisa la banda' },
    desc: 'Pisa la banda y flexiona los codos.' },
  { id: 'curl-toalla', nombre: 'Curl isométrico con toalla', patron: 'biceps', musculos: ['biceps'], equipo: [], compuesto: false, tipo: 'tiempo',
    tecnica: { implemento: 'corporal', posicion: 'de-pie', agarre: 'supino', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Pisa la toalla, codos a 90°' },
    desc: 'Pisa una toalla y tira de ella con los codos a 90° con toda tu fuerza. Aguanta.' },
  { id: 'extension-triceps-polea', nombre: 'Extensión de tríceps en polea', patron: 'triceps', musculos: ['triceps'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'estrecho-prono', maneral: 'barra-v', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Codos pegados. Extiende los brazos hacia abajo por completo.' },
  { id: 'press-frances', nombre: 'Extensión de tríceps sentado con mancuerna', patron: 'triceps', musculos: ['triceps'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'sentado', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Una mancuerna con ambas manos tras la nuca' },
    desc: 'Mancuerna sobre la cabeza con ambas manos. Baja detrás de la nuca flexionando solo los codos.' },
  { id: 'fondos-banco', nombre: 'Fondos en banco o silla', patron: 'triceps', musculos: ['triceps'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'sentado', agarre: 'medio', lado: 'bilateral', apoyo: 'banco', nota: 'Manos en el borde, pies en el suelo' },
    desc: 'Manos en el borde de una silla estable. Baja flexionando los codos hacia atrás hasta 90°.' },
  { id: 'triceps-bandas', nombre: 'Extensión de tríceps con banda', patron: 'triceps', musculos: ['triceps'], equipo: ['bandas'], compuesto: false,
    tecnica: { implemento: 'banda', posicion: 'de-pie', agarre: 'prono', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Anclaje alto' },
    desc: 'Banda anclada en alto. Extiende los codos hacia abajo.' },
  { id: 'face-pull', nombre: 'Face pull', patron: 'hombro_post', musculos: ['hombros', 'espalda'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-rodillas', agarre: 'neutro', maneral: 'cuerda', alturaPolea: 'media', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Cuerda a la altura de la cara' },
    desc: 'De rodillas con la cuerda a la altura de la cara. Tira hacia la frente separando las manos y llevando los codos altos.' },
  { id: 'pajaro', nombre: 'Pájaros con mancuernas', patron: 'hombro_post', musculos: ['hombros', 'espalda'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'inclinado', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Torso inclinado' },
    desc: 'Torso inclinado. Abre los brazos hacia los lados juntando las escápulas.' },
  { id: 'aperturas-bandas', nombre: 'Aperturas posteriores con banda', patron: 'hombro_post', musculos: ['hombros', 'espalda'], equipo: ['bandas'], compuesto: false,
    tecnica: { implemento: 'banda', posicion: 'de-pie', agarre: 'prono', alturaPolea: 'media', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Anclaje delante, a la altura del pecho' },
    desc: 'Banda delante con los brazos extendidos. Ábrela hasta tocar el pecho.' },
  { id: 'ytw', nombre: 'Elevaciones Y-T-W boca abajo', patron: 'hombro_post', musculos: ['hombros', 'espalda'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-abajo', lado: 'bilateral', apoyo: 'banco', nota: 'Pecho apoyado en banco inclinado' },
    desc: 'Boca abajo, eleva los brazos formando una Y, luego una T y luego una W. Eso es una repetición.' },

  // Core
  { id: 'plancha', nombre: 'Plancha', patron: 'core', musculos: ['abdomen'], equipo: [], compuesto: false, tipo: 'tiempo',
    tecnica: { implemento: 'corporal', posicion: 'prono', lado: 'bilateral', apoyo: 'antebrazos' },
    desc: 'Antebrazos en el suelo, cuerpo recto de la cabeza a los talones. Aprieta abdomen y glúteos.' },
  { id: 'dead-bug', nombre: 'Dead bug', patron: 'core', musculos: ['abdomen'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-arriba', lado: 'alternado', apoyo: 'suelo', nota: 'Brazo y pierna contrarios' },
    desc: 'Boca arriba con brazos y piernas en el aire. Extiende brazo y pierna contrarios sin despegar la zona lumbar del suelo.' },
  { id: 'elevacion-piernas', nombre: 'Elevación de piernas colgado', patron: 'core', musculos: ['abdomen'], equipo: ['dominadas'], compuesto: false, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra-dominadas', posicion: 'colgado', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Colgado de la barra, eleva las rodillas o las piernas rectas sin balancearte.' },
  { id: 'crunch-polea', nombre: 'Crunch en polea', patron: 'core', musculos: ['abdomen'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-rodillas', agarre: 'neutro', maneral: 'cuerda', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Cuerda junto a la cabeza' },
    desc: 'De rodillas con la cuerda junto a la cabeza. Flexiona el tronco llevando los codos a los muslos.' },
  { id: 'plancha-lateral', nombre: 'Plancha lateral', patron: 'core', musculos: ['abdomen'], equipo: [], compuesto: false, tipo: 'tiempo',
    tecnica: { implemento: 'corporal', posicion: 'de-lado', lado: 'unilateral', apoyo: 'antebrazos', nota: 'Cambia de lado a mitad de tiempo' },
    desc: 'Apoyado en un antebrazo y el lateral del pie, cadera alta. Cambia de lado a mitad de tiempo.' },

  // Cardio metabólico (para pérdida de peso)
  { id: 'burpees', nombre: 'Burpees', patron: 'metabolico', musculos: ['cuadriceps', 'pecho'], equipo: [], compuesto: true,
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Agáchate, lleva los pies atrás a plancha, vuelve y salta con los brazos arriba.' },
  { id: 'escaladores', nombre: 'Escaladores', patron: 'metabolico', musculos: ['abdomen', 'cuadriceps'], equipo: [], compuesto: false, tipo: 'tiempo',
    tecnica: { implemento: 'corporal', posicion: 'prono', lado: 'alternado', apoyo: 'manos-en-suelo', nota: 'Plancha alta' },
    desc: 'En plancha alta, lleva las rodillas al pecho alternando a ritmo rápido.' },
  { id: 'jumping-jacks', nombre: 'Saltos de tijera', patron: 'metabolico', musculos: ['gemelos'], equipo: [], compuesto: false, tipo: 'tiempo',
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Salta abriendo piernas y brazos y vuelve a cerrar. Ritmo constante.' },

  // ---- Máquinas guiadas (Technogym Selection 900 / Pure Strength) ----
  { id: 'prensa-horizontal', nombre: 'Prensa horizontal', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'tumbado-boca-arriba', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Empuje horizontal, pies en la plataforma' },
    desc: 'Pies en el centro de la plataforma. Baja hasta unos 90° de rodilla sin despegar la zona lumbar del respaldo y empuja sin bloquear las rodillas.' },
  { id: 'hack-squat', nombre: 'Hack squat', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'de-pie', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Espalda y hombros en el respaldo inclinado' },
    desc: 'Espalda y hombros apoyados. Baja controlando hasta que los muslos queden paralelos y empuja con todo el pie.' },
  { id: 'hip-thrust-maquina', nombre: 'Hip thrust en máquina', patron: 'bisagra', musculos: ['gluteos', 'femorales'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Almohadilla sobre la cadera' },
    desc: 'Espalda alta en el respaldo y almohadilla sobre la cadera. Extiende la cadera apretando glúteos sin arquear la lumbar.' },
  { id: 'abductores-maquina', nombre: 'Abductores en máquina', patron: 'gluteos_aisl', musculos: ['gluteos'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada' },
    desc: 'Sentado con las piernas en las almohadillas. Abre las piernas contra la resistencia y vuelve despacio.' },
  { id: 'aductores-maquina', nombre: 'Aductores en máquina', patron: 'gluteos_aisl', musculos: ['gluteos'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada' },
    desc: 'Sentado con las piernas abiertas. Cierra las piernas contra la resistencia y vuelve controlando.' },
  { id: 'patada-gluteo', nombre: 'Patada de glúteo en máquina', patron: 'gluteos_aisl', musculos: ['gluteos'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'de-pie', lado: 'unilateral', apoyo: 'pecho-apoyado', nota: 'Apoyado en la máquina, una pierna' },
    desc: 'Apoyado en la máquina, empuja la pierna hacia atrás hasta extender la cadera. Aprieta el glúteo arriba.' },
  { id: 'pec-deck', nombre: 'Aperturas en máquina (pec deck)', patron: 'pecho_aisl', musculos: ['pecho'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', maneral: 'asas', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Codos a la altura del pecho' },
    desc: 'Codos a la altura del pecho. Junta los brazos al frente apretando el pecho y vuelve controlando el estiramiento.' },
  { id: 'press-inclinado-maquina', nombre: 'Press inclinado en máquina', patron: 'empuje_h', musculos: ['pecho', 'hombros', 'triceps'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'maquina', posicion: 'sentado', maneral: 'asas', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Empuje diagonal ascendente' },
    desc: 'Asiento bajo para empujar en diagonal. Escápulas juntas y recorrido completo.' },
  { id: 'pullover-maquina', nombre: 'Pullover en máquina', patron: 'tiron_v', musculos: ['espalda', 'pecho'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Codos en la almohadilla' },
    desc: 'Codos sobre la almohadilla. Baja los brazos en arco hasta las caderas llevando los codos al cuerpo.' },
  { id: 'remo-alto-maquina', nombre: 'Remo al cuello en máquina', patron: 'hombro_post', musculos: ['hombros', 'espalda'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', maneral: 'asas', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Asas altas, codos fuera y arriba' },
    desc: 'Asas altas. Tira llevando los codos hacia fuera y arriba, juntando las escápulas.' },
  { id: 'curl-biceps-maquina', nombre: 'Curl de bíceps predicador en máquina', patron: 'biceps', musculos: ['biceps'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', agarre: 'supino', maneral: 'asas', lado: 'bilateral', apoyo: 'banco', nota: 'Codos en la almohadilla predicadora' },
    desc: 'Codos apoyados en la almohadilla. Flexiona sin mover los hombros y baja controlando.' },
  { id: 'extension-triceps-maquina', nombre: 'Extensión de tríceps en máquina', patron: 'triceps', musculos: ['triceps'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', maneral: 'asas', lado: 'bilateral', apoyo: 'espalda-apoyada' },
    desc: 'Codos fijos. Extiende los brazos por completo y vuelve despacio sin mover los hombros.' },
  { id: 'gemelos-sentado', nombre: 'Gemelos sentado en máquina', patron: 'gemelo', musculos: ['gemelos'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Rodillas bajo la almohadilla' },
    desc: 'Rodillas bajo la almohadilla y puntas en la plataforma. Estira abajo y sube al máximo con pausa.' },
  { id: 'crunch-maquina', nombre: 'Crunch en máquina', patron: 'core', musculos: ['abdomen'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'pecho-apoyado', nota: 'Pecho en la almohadilla, pies fijos' },
    desc: 'Sujeto con los brazos y los pies fijos. Flexiona el tronco llevando el esternón hacia la pelvis.' },
  // ---- Primera ampliación (fase C, 2.47): 79 ejercicios verificados ----
  { id: 'press-inclinado-barra', nombre: 'Press inclinado con barra', patron: 'empuje_h', musculos: ['pecho', 'hombros', 'triceps'], equipo: ['barra', 'banco'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'tumbado-boca-arriba', inclinacion: 30, agarre: 'medio-prono', lado: 'bilateral', apoyo: 'banco' },
    desc: 'Banco a 30°. Baja la barra controlada a la parte alta del pecho y empuja hasta extender sin despegar la espalda del banco.' },
  { id: 'press-inclinado-mancuernas', nombre: 'Press inclinado con mancuernas', patron: 'empuje_h', musculos: ['pecho', 'hombros', 'triceps'], equipo: ['mancuernas', 'banco'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', inclinacion: 45, agarre: 'neutro', lado: 'bilateral', apoyo: 'banco', nota: 'Palmas enfrentadas' },
    desc: 'Banco a 45° y palmas enfrentadas. Baja las mancuernas a los lados del pecho alto y empuja juntándolas arriba.' },
  { id: 'press-declinado-mancuernas', nombre: 'Press declinado con mancuernas', patron: 'empuje_h', musculos: ['pecho', 'triceps'], equipo: ['mancuernas', 'banco'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', inclinacion: -30, agarre: 'prono', lado: 'bilateral', apoyo: 'banco', nota: 'Pies sujetos en el banco' },
    desc: 'Banco declinado a −30° con los pies sujetos. Baja las mancuernas a la parte baja del pecho y empuja hacia arriba.' },
  { id: 'press-banca-estrecho', nombre: 'Press de banca con agarre estrecho', patron: 'empuje_h', musculos: ['triceps', 'pecho', 'hombros'], equipo: ['barra', 'banco'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'estrecho-prono', lado: 'bilateral', apoyo: 'banco', nota: 'Manos a la anchura de los hombros' },
    desc: 'Agarre a la anchura de los hombros. Baja la barra a la parte baja del pecho con los codos pegados y empuja extendiendo los tríceps.' },
  { id: 'press-banca-smith', nombre: 'Press de banca en multipower', patron: 'empuje_h', musculos: ['pecho', 'triceps', 'hombros'], equipo: ['maquinas', 'banco'], compuesto: true,
    tecnica: { implemento: 'smith', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'medio-prono', lado: 'bilateral', apoyo: 'banco' },
    desc: 'Banco plano centrado bajo la barra guiada. Baja hasta el pecho y empuja en vertical; gira la barra para bloquearla al terminar.' },
  { id: 'press-suelo-mancuernas', nombre: 'Press de suelo con mancuernas', patron: 'empuje_h', musculos: ['pecho', 'triceps'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', agarre: 'neutro', lado: 'bilateral', apoyo: 'suelo', nota: 'Palmas enfrentadas, codos tocan el suelo' },
    desc: 'Tumbado en el suelo con palmas enfrentadas. Baja hasta que los codos toquen el suelo, pausa breve y empuja.' },
  { id: 'flexiones-pies-elevados', nombre: 'Flexiones con pies elevados', patron: 'empuje_h', musculos: ['pecho', 'hombros', 'triceps'], equipo: ['banco'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'corporal', posicion: 'prono', agarre: 'ancho', lado: 'bilateral', apoyo: 'manos-en-suelo', nota: 'Pies en banco o silla' },
    desc: 'Pies apoyados en un banco y cuerpo en línea recta. Baja el pecho casi al suelo y empuja sin hundir la cadera.' },
  { id: 'press-militar-sentado', nombre: 'Press militar sentado con barra', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: ['barra', 'banco'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'sentado', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Sentado en banco plano' },
    desc: 'Sentado con la espalda apoyada. Empuja la barra desde la clavícula hasta encima de la cabeza sin arquear la lumbar.' },
  { id: 'press-arnold', nombre: 'Press Arnold con mancuernas', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: ['mancuernas', 'banco'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'sentado', agarre: 'supino', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Gira las palmas al empujar' },
    desc: 'Empieza con las palmas hacia ti a la altura de la cara. Gira las muñecas al empujar hasta terminar con las palmas al frente arriba.' },
  { id: 'press-hombros-smith', nombre: 'Press de hombros en multipower', patron: 'empuje_v', musculos: ['hombros', 'triceps'], equipo: ['maquinas', 'banco'], compuesto: true,
    tecnica: { implemento: 'smith', posicion: 'sentado', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'espalda-apoyada' },
    desc: 'Sentado bajo la barra guiada. Empuja desde la altura de la barbilla hasta extender los brazos sin arquear la espalda.' },
  { id: 'press-landmine', nombre: 'Press landmine a una mano', patron: 'empuje_v', musculos: ['hombros', 'pecho', 'triceps'], equipo: ['barra'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Extremo de la barra anclado en el suelo' },
    desc: 'Un extremo de la barra anclado en el suelo o en una esquina. Empuja el otro extremo hacia arriba y al frente con una mano.' },
  { id: 'aperturas-polea-baja', nombre: 'Aperturas en polea baja hacia arriba', patron: 'pecho_aisl', musculos: ['pecho', 'hombros'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'baja', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'De abajo arriba, un paso al frente' },
    desc: 'Poleas bajas y un paso al frente. Sube las manos en arco hasta juntarlas a la altura de la cara con los codos algo flexionados.' },
  { id: 'aperturas-inclinadas-mancuernas', nombre: 'Aperturas inclinadas con mancuernas', patron: 'pecho_aisl', musculos: ['pecho'], equipo: ['mancuernas', 'banco'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', inclinacion: 45, agarre: 'neutro', lado: 'bilateral', apoyo: 'banco' },
    desc: 'Banco a 45°. Abre los brazos con los codos algo flexionados hasta notar estiramiento en el pecho alto y vuelve abrazando.' },
  { id: 'cruce-poleas-alto', nombre: 'Cruce de poleas alto', patron: 'pecho_aisl', musculos: ['pecho'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'De arriba abajo, cruza al frente' },
    desc: 'Poleas altas y un paso al frente. Lleva las manos hacia abajo y al frente cruzándolas bajo el pecho, apretando al final.' },
  { id: 'remo-pecho-apoyado-mancuernas', nombre: 'Remo con pecho apoyado con mancuernas', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['mancuernas', 'banco'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'inclinado', inclinacion: 30, agarre: 'neutro', lado: 'bilateral', apoyo: 'pecho-apoyado', nota: 'Banco inclinado a 30°' },
    desc: 'Pecho apoyado en un banco inclinado a 30°. Tira de las mancuernas hacia las caderas juntando las escápulas.' },
  { id: 'remo-t-barra', nombre: 'Remo en T con barra', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['barra'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra', posicion: 'inclinado', agarre: 'estrecho-neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Extremo anclado, agarre en V' },
    desc: 'Extremo de la barra anclado y agarre en V bajo el otro. Tronco inclinado, tira hacia el abdomen juntando escápulas.' },
  { id: 'remo-polea-barra-ancha', nombre: 'Remo en polea con barra ancha', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['polea'], compuesto: true,
    tecnica: { implemento: 'polea', posicion: 'sentado', agarre: 'ancho-prono', maneral: 'barra-ancha', alturaPolea: 'baja', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Tira hacia el pecho bajo' },
    desc: 'Sentado con barra ancha y agarre prono. Tira hacia la parte baja del pecho llevando los codos atrás y arriba.' },
  { id: 'remo-polea-una-mano', nombre: 'Remo en polea a una mano', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['polea'], compuesto: true,
    tecnica: { implemento: 'polea', posicion: 'sentado', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'baja', lado: 'unilateral', apoyo: 'sin-apoyo' },
    desc: 'Sentado frente a la polea baja. Tira con una mano hacia la cadera girando apenas el tronco y vuelve estirando.' },
  { id: 'remo-smith-inclinado', nombre: 'Remo inclinado en multipower', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'smith', posicion: 'inclinado', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Torso inclinado unos 45°' },
    desc: 'Torso inclinado unos 45° sobre la barra guiada. Tira hacia el ombligo juntando las escápulas.' },
  { id: 'remo-invertido-supino', nombre: 'Remo invertido con agarre supino', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['barra'], compuesto: true,
    tecnica: { implemento: 'barra', posicion: 'tumbado-boca-arriba', agarre: 'medio-supino', lado: 'bilateral', apoyo: 'talones', nota: 'Barra baja en el rack' },
    desc: 'Barra baja en el rack y cuerpo recto apoyado en los talones. Tira del pecho hacia la barra con las palmas hacia ti.' },
  { id: 'remo-kettlebell-una-mano', nombre: 'Remo con kettlebell a una mano', patron: 'tiron_h', musculos: ['espalda', 'biceps'], equipo: ['kettlebell', 'banco'], compuesto: true,
    tecnica: { implemento: 'kettlebell', posicion: 'inclinado', agarre: 'neutro', lado: 'unilateral', apoyo: 'banco', nota: 'Mano libre en el banco' },
    desc: 'Mano y rodilla de apoyo en el banco. Tira de la kettlebell hacia la cadera con el codo pegado.' },
  { id: 'dominadas-supinas', nombre: 'Dominadas supinas', patron: 'tiron_v', musculos: ['espalda', 'biceps'], equipo: ['dominadas'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra-dominadas', posicion: 'colgado', agarre: 'medio-supino', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Palmas hacia ti a la anchura de los hombros. Tira hasta pasar la barbilla y baja hasta extender los brazos.' },
  { id: 'dominadas-neutras', nombre: 'Dominadas con agarre neutro', patron: 'tiron_v', musculos: ['espalda', 'biceps'], equipo: ['dominadas'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra-dominadas', posicion: 'colgado', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Palmas enfrentadas' },
    desc: 'Palmas enfrentadas en las asas paralelas. Tira llevando el pecho a la barra y baja controlando.' },
  { id: 'jalon-neutro-estrecho', nombre: 'Jalón al pecho neutro estrecho', patron: 'tiron_v', musculos: ['espalda', 'biceps'], equipo: ['polea'], compuesto: true,
    tecnica: { implemento: 'polea', posicion: 'sentado', agarre: 'estrecho-neutro', maneral: 'barra-v', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Agarre triángulo' },
    desc: 'Agarre triángulo con palmas enfrentadas. Tira hacia el pecho llevando los codos pegados al cuerpo.' },
  { id: 'jalon-supino', nombre: 'Jalón al pecho con agarre supino', patron: 'tiron_v', musculos: ['espalda', 'biceps'], equipo: ['polea'], compuesto: true,
    tecnica: { implemento: 'polea', posicion: 'sentado', agarre: 'medio-supino', maneral: 'barra-recta', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Palmas hacia ti a la anchura de los hombros. Tira la barra a la parte alta del pecho sin balancearte.' },
  { id: 'pullover-polea-cuerda', nombre: 'Pullover en polea alta con cuerda', patron: 'tiron_v', musculos: ['espalda'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'cuerda', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Brazos casi rectos' },
    desc: 'De pie frente a la polea alta, brazos casi rectos. Baja la cuerda en arco hasta los muslos apretando la espalda.' },
  { id: 'sentadilla-frontal', nombre: 'Sentadilla frontal con barra', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['barra'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Barra sobre los hombros, codos altos' },
    desc: 'Barra apoyada sobre los hombros con los codos altos. Baja con el torso vertical y sube empujando con todo el pie.' },
  { id: 'sentadilla-smith', nombre: 'Sentadilla en multipower', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'smith', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Pies algo adelantados' },
    desc: 'Pies algo adelantados bajo la barra guiada. Baja hasta muslos paralelos y empuja sin bloquear las rodillas.' },
  { id: 'sentadilla-sumo-mancuerna', nombre: 'Sentadilla sumo con mancuerna', patron: 'sentadilla', musculos: ['gluteos', 'cuadriceps'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Pies anchos, puntas fuera, una mancuerna entre las piernas' },
    desc: 'Pies anchos con las puntas hacia fuera y una mancuerna colgando entre las piernas. Baja con el torso erguido y aprieta glúteos al subir.' },
  { id: 'sentadilla-zercher', nombre: 'Sentadilla Zercher con barra', patron: 'sentadilla', musculos: ['cuadriceps', 'gluteos', 'espalda'], equipo: ['barra'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Barra en el hueco de los codos' },
    desc: 'Barra apoyada en el hueco de los codos pegada al abdomen. Baja con el torso erguido y sube empujando el suelo.' },
  { id: 'peso-muerto-sumo', nombre: 'Peso muerto sumo con barra', patron: 'bisagra', musculos: ['gluteos', 'femorales', 'cuadriceps'], equipo: ['barra'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Pies anchos, manos por dentro de las rodillas' },
    desc: 'Pies anchos con puntas fuera y manos por dentro de las rodillas. Empuja el suelo separando las rodillas hasta quedar erguido.' },
  { id: 'rumano-una-pierna', nombre: 'Peso muerto rumano a una pierna', patron: 'bisagra', musculos: ['femorales', 'gluteos'], equipo: ['mancuernas'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Pierna libre atrás en línea con el tronco' },
    desc: 'Sobre una pierna, lleva la cadera atrás y la pierna libre hacia atrás en línea con el tronco. Vuelve apretando el glúteo.' },
  { id: 'buenos-dias', nombre: 'Buenos días con barra', patron: 'bisagra', musculos: ['femorales', 'gluteos', 'espalda'], equipo: ['barra'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'barra', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Barra sobre los trapecios, rodillas casi fijas' },
    desc: 'Barra sobre los trapecios y rodillas casi fijas. Inclina el tronco llevando la cadera atrás con la espalda neutra y vuelve.' },
  { id: 'hip-thrust-mancuerna', nombre: 'Hip thrust con mancuerna', patron: 'bisagra', musculos: ['gluteos', 'femorales'], equipo: ['mancuernas', 'banco'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', agarre: 'neutro', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Espalda alta en el banco, mancuerna en la cadera' },
    desc: 'Espalda alta en el banco y una mancuerna sobre la cadera. Empuja hasta extender la cadera apretando glúteos.' },
  { id: 'extension-lumbar-romano', nombre: 'Extensión lumbar en banco romano', patron: 'bisagra', musculos: ['espalda', 'gluteos', 'femorales'], equipo: ['banco'], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'inclinado', lado: 'bilateral', apoyo: 'banco', nota: 'Banco romano a 45°, talones sujetos' },
    desc: 'Cadera en el borde del banco romano a 45° y talones sujetos. Baja el tronco y sube hasta alinearlo con las piernas.' },
  { id: 'zancadas-caminando', nombre: 'Zancadas caminando con mancuernas', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'alternado', apoyo: 'sin-apoyo', nota: 'Avanzando, alterna piernas' },
    desc: 'Avanza dando pasos largos y bajando la rodilla trasera hacia el suelo en cada zancada, sin detenerte.' },
  { id: 'zancada-lateral', nombre: 'Zancada lateral con mancuerna', patron: 'zancada', musculos: ['gluteos', 'cuadriceps'], equipo: ['mancuernas'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Una mancuerna al pecho' },
    desc: 'Paso ancho hacia un lado flexionando esa rodilla y manteniendo la otra pierna recta. Vuelve empujando con el talón.' },
  { id: 'subida-cajon', nombre: 'Subida al cajón con mancuernas', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: ['mancuernas', 'banco'], compuesto: true,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Cajón a la altura de la rodilla' },
    desc: 'Pie completo sobre el cajón. Sube empujando solo con esa pierna hasta extenderla y baja controlando.' },
  { id: 'bulgara-mancuernas', nombre: 'Sentadilla búlgara con mancuernas', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: ['mancuernas', 'banco'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'banco', nota: 'Empeine trasero en el banco' },
    desc: 'Empeine trasero en el banco y una mancuerna en cada mano. Baja en vertical sobre la pierna delantera.' },
  { id: 'pistol-asistida', nombre: 'Sentadilla pistol asistida', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: [], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Agarrado a un apoyo o TRX' },
    desc: 'Agarrado a un apoyo firme, baja sobre una pierna con la otra extendida al frente y sube ayudándote lo justo.' },
  { id: 'zancada-inversa-smith', nombre: 'Zancada inversa en multipower', patron: 'zancada', musculos: ['cuadriceps', 'gluteos'], equipo: ['maquinas'], compuesto: true,
    tecnica: { implemento: 'smith', posicion: 'de-pie', agarre: 'medio-prono', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Paso atrás bajo la barra guiada' },
    desc: 'Barra guiada sobre los trapecios. Da un paso atrás y baja la rodilla trasera hacia el suelo; vuelve empujando con la pierna delantera.' },
  { id: 'extension-cuadriceps-una-pierna', nombre: 'Extensión de cuádriceps a una pierna', patron: 'cuadriceps_aisl', musculos: ['cuadriceps'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'unilateral', apoyo: 'espalda-apoyada', nota: 'Rodillo sobre el empeine' },
    desc: 'Extiende una rodilla por completo, aprieta 1 segundo y baja controlando. Completa un lado antes de cambiar.' },
  { id: 'sentadilla-sissy', nombre: 'Sentadilla sissy asistida', patron: 'cuadriceps_aisl', musculos: ['cuadriceps'], equipo: [], compuesto: false, nivelMin: 'intermedio',
    tecnica: { implemento: 'corporal', posicion: 'de-pie', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Agarrado a un apoyo, talones elevados' },
    desc: 'Agarrado a un apoyo y de puntillas, inclina el cuerpo atrás flexionando las rodillas sin doblar la cadera.' },
  { id: 'curl-femoral-sentado', nombre: 'Curl femoral sentado en máquina', patron: 'femoral', musculos: ['femorales'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Rodillo tras los tobillos, muslos sujetos' },
    desc: 'Sentado con los muslos sujetos. Flexiona las rodillas llevando el rodillo hacia abajo y atrás y vuelve despacio.' },
  { id: 'curl-femoral-pie-una-pierna', nombre: 'Curl femoral de pie a una pierna', patron: 'femoral', musculos: ['femorales'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'de-pie', lado: 'unilateral', apoyo: 'pecho-apoyado', nota: 'Apoyado en la máquina' },
    desc: 'Apoyado en la máquina, flexiona una rodilla llevando el talón hacia el glúteo sin mover la cadera.' },
  { id: 'abduccion-polea', nombre: 'Abducción de cadera en polea baja', patron: 'gluteos_aisl', musculos: ['gluteos'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', maneral: 'agarre-d', alturaPolea: 'baja', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Tobillera en la polea baja' },
    desc: 'Tobillera en la polea baja y de lado al aparato. Abre la pierna hacia fuera sin inclinar el tronco.' },
  { id: 'patada-gluteo-polea', nombre: 'Patada de glúteo en polea baja', patron: 'gluteos_aisl', musculos: ['gluteos'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', maneral: 'agarre-d', alturaPolea: 'baja', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Tobillera, tronco algo inclinado' },
    desc: 'Tobillera en la polea baja, tronco algo inclinado. Empuja la pierna hacia atrás hasta extender la cadera apretando el glúteo.' },
  { id: 'puente-gluteo-una-pierna', nombre: 'Puente de glúteo a una pierna', patron: 'gluteos_aisl', musculos: ['gluteos', 'femorales'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-arriba', lado: 'unilateral', apoyo: 'suelo', nota: 'Una pierna extendida o flexionada en el aire' },
    desc: 'Boca arriba con un pie en el suelo. Eleva la cadera apretando el glúteo manteniendo la pelvis nivelada.' },
  { id: 'gemelos-prensa', nombre: 'Elevación de gemelos en prensa', patron: 'gemelo', musculos: ['gemelos'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Puntas en el borde bajo de la plataforma' },
    desc: 'Puntas en el borde bajo de la plataforma y rodillas casi extendidas. Empuja con las puntas y baja estirando.' },
  { id: 'gemelos-una-pierna', nombre: 'Elevación de gemelos a una pierna', patron: 'gemelo', musculos: ['gemelos'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Punta en un escalón, mancuerna en la mano del mismo lado' },
    desc: 'Punta de un pie en un escalón y mancuerna en esa mano. Sube lo más alto posible, pausa y baja estirando.' },
  { id: 'tibial-banda', nombre: 'Elevación tibial anterior con banda', patron: 'gemelo', musculos: ['gemelos'], equipo: ['bandas'], compuesto: false,
    tecnica: { implemento: 'banda', posicion: 'sentado', alturaPolea: 'baja', lado: 'unilateral', apoyo: 'suelo', nota: 'Banda sobre el empeine, anclaje al frente' },
    desc: 'Sentado con la banda sobre el empeine y anclada al frente. Tira de la punta del pie hacia ti y vuelve despacio.' },
  { id: 'lateral-inclinado-una-mano', nombre: 'Elevación lateral inclinado a una mano', patron: 'hombro_lat', musculos: ['hombros'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Agarrado a un poste, cuerpo inclinado' },
    desc: 'Agarrado a un poste con el cuerpo inclinado. Eleva la mancuerna hacia el lado hasta la altura del hombro.' },
  { id: 'laterales-maquina', nombre: 'Elevaciones laterales en máquina', patron: 'hombro_lat', musculos: ['hombros'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', maneral: 'asas', lado: 'bilateral', apoyo: 'espalda-apoyada', nota: 'Almohadillas en los antebrazos' },
    desc: 'Sentado con los antebrazos en las almohadillas. Abre los brazos hasta la altura de los hombros y baja controlando.' },
  { id: 'aperturas-posteriores-maquina', nombre: 'Aperturas posteriores en máquina', patron: 'hombro_post', musculos: ['hombros', 'espalda'], equipo: ['maquinas'], compuesto: false,
    tecnica: { implemento: 'maquina', posicion: 'sentado', agarre: 'prono', maneral: 'asas', lado: 'bilateral', apoyo: 'pecho-apoyado', nota: 'Pec deck inverso, pecho en el respaldo' },
    desc: 'Pecho en el respaldo del pec deck inverso. Abre los brazos hacia atrás juntando las escápulas.' },
  { id: 'pajaros-polea-cruzada', nombre: 'Pájaros en polea cruzada', patron: 'hombro_post', musculos: ['hombros', 'espalda'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'media', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Poleas cruzadas a la altura del pecho' },
    desc: 'Poleas a la altura del pecho y cables cruzados. Abre los brazos hacia atrás con los codos algo flexionados.' },
  { id: 'frontal-polea-cuerda', nombre: 'Elevación frontal en polea baja con cuerda', patron: 'hombro_lat', musculos: ['hombros'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'cuerda', alturaPolea: 'baja', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'De espaldas a la polea, cuerda entre las piernas' },
    desc: 'De espaldas a la polea baja con la cuerda entre las piernas. Eleva los brazos al frente hasta la altura de los hombros.' },
  { id: 'curl-barra-z', nombre: 'Curl con barra Z', patron: 'biceps', musculos: ['biceps'], equipo: ['barra'], compuesto: false,
    tecnica: { implemento: 'barra-z', posicion: 'de-pie', agarre: 'medio-supino', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Agarre en la parte ondulada de la barra Z, codos pegados. Flexiona sin balancear y baja controlando.' },
  { id: 'curl-inclinado-mancuernas', nombre: 'Curl inclinado con mancuernas', patron: 'biceps', musculos: ['biceps'], equipo: ['mancuernas', 'banco'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'tumbado-boca-arriba', inclinacion: 45, agarre: 'supino', lado: 'bilateral', apoyo: 'banco', nota: 'Brazos colgando tras el torso' },
    desc: 'Banco a 45° con los brazos colgando tras el torso. Flexiona sin adelantar los codos y baja hasta estirar.' },
  { id: 'curl-predicador-barra-z', nombre: 'Curl predicador con barra Z', patron: 'biceps', musculos: ['biceps'], equipo: ['barra', 'banco'], compuesto: false,
    tecnica: { implemento: 'barra-z', posicion: 'sentado', agarre: 'estrecho-supino', lado: 'bilateral', apoyo: 'banco', nota: 'Codos en el pupitre predicador' },
    desc: 'Codos apoyados en el pupitre predicador. Flexiona la barra Z sin mover los hombros y baja controlando.' },
  { id: 'curl-martillo', nombre: 'Curl martillo con mancuernas', patron: 'biceps', musculos: ['biceps'], equipo: ['mancuernas'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Palmas enfrentadas, ambos brazos a la vez' },
    desc: 'Palmas enfrentadas durante todo el recorrido. Flexiona ambos brazos a la vez sin balancear el cuerpo.' },
  { id: 'curl-martillo-cuerda', nombre: 'Curl martillo con cuerda en polea', patron: 'biceps', musculos: ['biceps'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'cuerda', alturaPolea: 'baja', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Polea baja con cuerda y palmas enfrentadas. Flexiona los codos manteniéndolos pegados al cuerpo.' },
  { id: 'curl-concentrado', nombre: 'Curl concentrado con mancuerna', patron: 'biceps', musculos: ['biceps'], equipo: ['mancuernas', 'banco'], compuesto: false,
    tecnica: { implemento: 'mancuernas', posicion: 'sentado', agarre: 'supino', lado: 'unilateral', apoyo: 'banco', nota: 'Codo apoyado en el muslo' },
    desc: 'Sentado con el codo apoyado en la cara interna del muslo. Flexiona apretando el bíceps arriba y baja despacio.' },
  { id: 'press-frances-barra-z', nombre: 'Press francés con barra Z', patron: 'triceps', musculos: ['triceps'], equipo: ['barra', 'banco'], compuesto: false,
    tecnica: { implemento: 'barra-z', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'estrecho-prono', lado: 'bilateral', apoyo: 'banco' },
    desc: 'Tumbado en banco plano con la barra Z. Baja tras la cabeza flexionando solo los codos y extiende sin abrirlos.' },
  { id: 'extension-triceps-cuerda', nombre: 'Extensión de tríceps con cuerda', patron: 'triceps', musculos: ['triceps'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'cuerda', alturaPolea: 'alta', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Separa la cuerda al final' },
    desc: 'Polea alta con cuerda y codos pegados. Extiende separando los extremos de la cuerda al final del recorrido.' },
  { id: 'extension-triceps-cabeza-cuerda', nombre: 'Extensión de tríceps sobre la cabeza con cuerda', patron: 'triceps', musculos: ['triceps'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'cuerda', alturaPolea: 'baja', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'De espaldas a la polea, cuerda tras la nuca' },
    desc: 'De espaldas a la polea baja con la cuerda tras la nuca. Extiende los brazos hacia arriba sin mover los codos.' },
  { id: 'fondos-paralelas', nombre: 'Fondos en paralelas', patron: 'triceps', musculos: ['triceps', 'pecho', 'hombros'], equipo: [], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'corporal', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Barras paralelas, tronco vertical' },
    desc: 'En barras paralelas con el tronco vertical. Baja hasta que los brazos queden paralelos al suelo y empuja.' },
  { id: 'patada-triceps-polea', nombre: 'Patada de tríceps en polea a una mano', patron: 'triceps', musculos: ['triceps'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'inclinado', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'baja', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Codo fijo junto al torso' },
    desc: 'Tronco inclinado y codo fijo junto al torso. Extiende el brazo hacia atrás hasta bloquear el codo.' },
  { id: 'press-jm-smith', nombre: 'Press JM en multipower', patron: 'triceps', musculos: ['triceps', 'pecho'], equipo: ['maquinas', 'banco'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'smith', posicion: 'tumbado-boca-arriba', inclinacion: 0, agarre: 'estrecho-prono', lado: 'bilateral', apoyo: 'banco', nota: 'Baja hacia la barbilla con codos cerrados' },
    desc: 'Agarre estrecho en la barra guiada. Baja hacia la barbilla dejando que los codos se desplacen y empuja extendiendo los tríceps.' },
  { id: 'curl-muneca', nombre: 'Curl de muñeca con barra', patron: 'antebrazo', musculos: ['antebrazos'], equipo: ['barra', 'banco'], compuesto: false,
    tecnica: { implemento: 'barra', posicion: 'sentado', agarre: 'medio-supino', lado: 'bilateral', apoyo: 'banco', nota: 'Antebrazos apoyados, muñecas libres' },
    desc: 'Antebrazos apoyados en el banco con las muñecas libres. Deja caer la barra a los dedos y cierra flexionando las muñecas.' },
  { id: 'curl-inverso-barra-z', nombre: 'Curl inverso con barra Z', patron: 'antebrazo', musculos: ['antebrazos', 'biceps'], equipo: ['barra'], compuesto: false,
    tecnica: { implemento: 'barra-z', posicion: 'de-pie', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Palmas hacia abajo' },
    desc: 'Palmas hacia abajo en la barra Z y codos pegados. Flexiona sin balancear manteniendo las muñecas rectas.' },
  { id: 'paseo-granjero', nombre: 'Paseo del granjero con mancuernas', patron: 'antebrazo', musculos: ['antebrazos', 'espalda'], equipo: ['mancuernas'], compuesto: true, tipo: 'tiempo',
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Camina erguido sin balancearte' },
    desc: 'Una mancuerna pesada en cada mano. Camina erguido con pasos cortos y el abdomen apretado sin balancearte.' },
  { id: 'rueda-abdominal', nombre: 'Rueda abdominal de rodillas', patron: 'core', musculos: ['abdomen'], equipo: [], compuesto: false, nivelMin: 'intermedio',
    tecnica: { implemento: 'corporal', posicion: 'de-rodillas', agarre: 'neutro', lado: 'bilateral', apoyo: 'suelo', nota: 'Rueda abdominal, cadera extendida' },
    desc: 'De rodillas con la rueda bajo los hombros. Rueda hacia delante extendiendo el cuerpo sin arquear la lumbar y vuelve.' },
  { id: 'press-pallof', nombre: 'Press Pallof en polea', patron: 'core', musculos: ['abdomen'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'media', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'De lado a la polea, a la altura del pecho' },
    desc: 'De lado a la polea a la altura del pecho. Extiende los brazos al frente sin que el tronco gire y vuelve.' },
  { id: 'rotacion-polea', nombre: 'Rotación en polea de pie', patron: 'core', musculos: ['abdomen'], equipo: ['polea'], compuesto: false,
    tecnica: { implemento: 'polea', posicion: 'de-pie', agarre: 'neutro', maneral: 'agarre-d', alturaPolea: 'alta', lado: 'unilateral', apoyo: 'sin-apoyo', nota: 'Leñador: de arriba a un lado a abajo al contrario' },
    desc: 'Polea alta a un lado. Gira el tronco llevando las manos en diagonal hacia la cadera contraria con los brazos casi rectos.' },
  { id: 'elevacion-rodillas-colgado', nombre: 'Elevación de rodillas colgado', patron: 'core', musculos: ['abdomen'], equipo: ['dominadas'], compuesto: false,
    tecnica: { implemento: 'barra-dominadas', posicion: 'colgado', agarre: 'medio-prono', lado: 'bilateral', apoyo: 'sin-apoyo' },
    desc: 'Colgado de la barra sin balancearte. Sube las rodillas hacia el pecho inclinando la pelvis y baja despacio.' },
  { id: 'crunch-inverso', nombre: 'Crunch inverso en banco', patron: 'core', musculos: ['abdomen'], equipo: ['banco'], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'tumbado-boca-arriba', lado: 'bilateral', apoyo: 'banco', nota: 'Manos agarradas al banco tras la cabeza' },
    desc: 'Tumbado en el banco agarrado tras la cabeza. Lleva las rodillas al pecho elevando la cadera y baja sin apoyar de golpe.' },
  { id: 'plancha-toque-hombro', nombre: 'Plancha con toque de hombro', patron: 'core', musculos: ['abdomen', 'hombros'], equipo: [], compuesto: false,
    tecnica: { implemento: 'corporal', posicion: 'prono', lado: 'alternado', apoyo: 'manos-en-suelo', nota: 'Plancha alta, cadera quieta' },
    desc: 'En plancha alta, toca el hombro contrario con una mano sin girar la cadera. Alterna lados.' },
  { id: 'thruster-mancuernas', nombre: 'Thruster con mancuernas', patron: 'metabolico', musculos: ['cuadriceps', 'hombros', 'gluteos'], equipo: ['mancuernas'], compuesto: true, nivelMin: 'intermedio',
    tecnica: { implemento: 'mancuernas', posicion: 'de-pie', agarre: 'neutro', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Sentadilla frontal y empuje en un movimiento' },
    desc: 'Mancuernas a la altura de los hombros. Baja a sentadilla y sube empujando las mancuernas sobre la cabeza en un solo movimiento.' },
  { id: 'remo-ergometro', nombre: 'Remo ergómetro', patron: 'metabolico', musculos: ['espalda', 'cuadriceps', 'gluteos'], equipo: ['maquinas'], compuesto: true, tipo: 'tiempo',
    tecnica: { implemento: 'maquina', posicion: 'sentado', agarre: 'medio-prono', maneral: 'asas', lado: 'bilateral', apoyo: 'sin-apoyo', nota: 'Intervalos: empuja con piernas, luego tronco y brazos' },
    desc: 'Empuja primero con las piernas, inclina el tronco y tira con los brazos; vuelve en orden inverso. Ritmo de intervalos.' },
];

export const PATRONES = {
  sentadilla: 'Sentadilla', bisagra: 'Bisagra de cadera', zancada: 'Unilateral de pierna',
  empuje_h: 'Empuje horizontal', empuje_v: 'Empuje vertical', tiron_h: 'Tirón horizontal', tiron_v: 'Tirón vertical',
  cuadriceps_aisl: 'Cuádriceps', femoral: 'Femoral', gemelo: 'Gemelos', pecho_aisl: 'Pecho',
  hombro_lat: 'Hombro lateral', hombro_post: 'Hombro posterior', biceps: 'Bíceps', triceps: 'Tríceps',
  gluteos_aisl: 'Glúteos (aislamiento)', core: 'Core', metabolico: 'Metabólico', antebrazo: 'Antebrazo y agarre',
};

// Copia de los ejercicios de serie. Los ejercicios propios del usuario se añaden
// después y se pueden quitar sin tocar esta base.
export const EJERCICIOS_BASE = EJERCICIOS.map(e => ({ ...e }));

export const porId = Object.fromEntries(EJERCICIOS.map(e => [e.id, e]));

// Añade (o reemplaza) los ejercicios propios del usuario. Muta EJERCICIOS y porId
// en el sitio para que los enlaces vivos de los demás módulos sigan siendo válidos.
export function sincronizarEjerciciosUsuario(propios = []) {
  for (let i = EJERCICIOS.length - 1; i >= 0; i--) {
    if (EJERCICIOS[i].propio) { delete porId[EJERCICIOS[i].id]; EJERCICIOS.splice(i, 1); }
  }
  for (const e of propios) {
    if (!e?.id || porId[e.id]) continue;
    const ej = {
      id: e.id, nombre: e.nombre, patron: e.patron, musculos: e.musculos || [],
      equipo: (e.equipo || []).filter(q => q in EQUIPOS), compuesto: Boolean(e.compuesto), desc: e.desc || '',
      tipo: e.tipo === 'tiempo' ? 'tiempo' : undefined,
      ...(e.nivelMin ? { nivelMin: e.nivelMin } : {}),
      ...(e.tecnica ? { tecnica: e.tecnica } : {}),
      ...(e.videoCustom ? { videoCustom: e.videoCustom } : {}),
      ...(e.maquinaCustom ? {
        maquinaCustom: e.maquinaCustom, lineaCustom: e.lineaCustom,
        musculoCustom: e.musculoCustom, ajusteCustom: e.ajusteCustom,
      } : {}),
      propio: true,
    };
    if (ej.tipo === undefined) delete ej.tipo;
    EJERCICIOS.push(ej);
    porId[ej.id] = ej;
  }
}

// Añade los ejercicios que publica el dueño desde el panel de administración.
// Se reconstruyen en cada carga: si el dueño borra uno, desaparece aquí.
// Los ejercicios propios del usuario tienen prioridad y nunca se pisan.
export function sincronizarEjerciciosGlobales(lista = []) {
  for (let i = EJERCICIOS.length - 1; i >= 0; i--) {
    if (EJERCICIOS[i].global) { delete porId[EJERCICIOS[i].id]; EJERCICIOS.splice(i, 1); }
  }
  for (const e of lista) {
    if (!e?.id) continue;
    const actual = porId[e.id];
    if (actual?.propio) continue;
    if (actual) {
      const i = EJERCICIOS.findIndex(x => x.id === e.id);
      if (i >= 0) EJERCICIOS.splice(i, 1);
      delete porId[e.id];
    }
    const ej = {
      id: e.id, nombre: e.nombre, patron: e.patron, musculos: e.musculos || [],
      equipo: (e.equipo || []).filter(q => q in EQUIPOS), compuesto: Boolean(e.compuesto), desc: e.desc || '',
      ...((e.nivelMin || actual?.nivelMin) ? { nivelMin: e.nivelMin || actual.nivelMin } : {}),
      // La técnica canónica no se pierde si el panel publica sin ella.
      ...((e.tecnica || actual?.tecnica) ? { tecnica: e.tecnica || actual.tecnica } : {}),
      ...(e.tipo === 'tiempo' ? { tipo: 'tiempo' } : {}),
      ...(e.videoCustom ? { videoCustom: e.videoCustom } : {}),
      ...(e.maquinaCustom ? {
        maquinaCustom: e.maquinaCustom, lineaCustom: e.lineaCustom,
        musculoCustom: e.musculoCustom, ajusteCustom: e.ajusteCustom,
      } : {}),
      ...(e.media_url && !medioOculto(e.id, 'repdb') ? { media_url: e.media_url } : {}),
      ...(e.media_url_end && !medioOculto(e.id, 'repdb') ? { media_url_end: e.media_url_end } : {}),
      ...(e.primary_muscles && !medioOculto(e.id, 'repdb') ? { primary_muscles: e.primary_muscles } : {}),
      ...(e.secondary_muscles && !medioOculto(e.id, 'repdb') ? { secondary_muscles: e.secondary_muscles } : {}),
      ...(e.execution_steps && !medioOculto(e.id, 'repdb') ? { execution_steps: e.execution_steps } : {}),
      ...(e.fuente_media && !medioOculto(e.id, 'repdb') ? { fuente_media: e.fuente_media } : {}),
      global: true,
    };
    EJERCICIOS.push(ej);
    porId[ej.id] = ej;
  }
}
