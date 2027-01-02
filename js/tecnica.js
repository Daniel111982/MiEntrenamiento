// Técnica de los ejercicios: dibujos animados del movimiento y guía paso a paso.
import { porId } from './ejercicios.js';

// ---------------------------------------------------------------------
// Dibujos: cada uno define segmentos entre puntos y dos posturas (A = inicio, B = final).
// Lienzo de 200 x 200, suelo en y = 188. «H» es la cabeza y «W»/«W2» donde se dibuja el peso.
// ---------------------------------------------------------------------
const PIERNA = [['P', 'K'], ['K', 'F']];
const LATERAL = [['N', 'P'], ['N', 'E'], ['E', 'W'], ...PIERNA];
const DE_PIE = { H: [100, 38], N: [100, 54], E: [110, 80], W: [114, 103], P: [100, 106], K: [101, 146], F: [100, 186] };

const DIBUJOS = {
  sentadilla: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [86, 70], W: [96, 56] },
    B: { H: [108, 80], N: [104, 95], E: [88, 106], W: [99, 92], P: [76, 140], K: [120, 146], F: [100, 186] },
    pasos: ['De pie, peso sobre todo el pie', 'Abajo: muslos paralelos, espalda neutra'],
  },
  bisagra: {
    seg: LATERAL,
    A: { ...DE_PIE },
    B: { H: [140, 72], N: [126, 80], E: [126, 104], W: [126, 128], P: [80, 108], K: [94, 146], F: [100, 186] },
    pasos: ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
  },
  zancada: {
    seg: [...LATERAL, ['P', 'K2'], ['K2', 'F2']],
    A: { ...DE_PIE, K2: [99, 146], F2: [100, 186] },
    B: { H: [100, 82], N: [100, 98], E: [101, 122], W: [102, 144], P: [100, 140], K: [130, 146], F: [130, 186], K2: [80, 180], F2: [60, 186] },
    pasos: ['De pie, pies a la anchura de la cadera', 'Rodilla trasera cerca del suelo, tronco vertical'],
  },
  empuje_h: {
    seg: LATERAL, banco: true,
    A: { H: [150, 124], N: [134, 128], E: [134, 104], W: [134, 80], P: [80, 130], K: [52, 116], F: [44, 186] },
    B: { H: [150, 124], N: [134, 128], E: [118, 146], W: [134, 118], P: [80, 130], K: [52, 116], F: [44, 186] },
    pasos: ['Brazos extendidos sobre el pecho', 'Peso al pecho, codos a unos 45°'],
  },
  flexion: {
    seg: [['N', 'P'], ['N', 'E'], ['E', 'W'], ['P', 'K'], ['K', 'F']],
    A: { H: [152, 118], N: [138, 126], E: [140, 152], W: [140, 182], P: [88, 140], K: [60, 156], F: [30, 176] },
    B: { H: [154, 150], N: [140, 158], E: [120, 158], W: [140, 182], P: [90, 166], K: [60, 172], F: [30, 178] },
    pasos: ['Brazos extendidos, cuerpo en línea recta', 'Pecho casi al suelo, sin hundir la cadera'],
  },
  empuje_v: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [90, 72], W: [102, 56] },
    B: { ...DE_PIE, E: [104, 30], W: [104, 8] },
    pasos: ['Peso a la altura de los hombros', 'Brazos extendidos sobre la cabeza'],
  },
  tiron_h: {
    seg: LATERAL,
    A: { H: [142, 74], N: [128, 84], E: [128, 108], W: [128, 132], P: [84, 110], K: [98, 146], F: [100, 186] },
    B: { H: [142, 74], N: [128, 84], E: [104, 96], W: [114, 114], P: [84, 110], K: [98, 146], F: [100, 186] },
    pasos: ['Tronco inclinado, brazos estirados', 'Codos atrás, escápulas juntas'],
  },
  tiron_v: {
    seg: LATERAL, barra: true,
    A: { H: [100, 46], N: [100, 62], E: [100, 36], W: [100, 12], P: [100, 112], K: [100, 150], F: [100, 186] },
    B: { H: [104, 6], N: [100, 26], E: [84, 36], W: [100, 12], P: [100, 76], K: [100, 116], F: [100, 152] },
    pasos: ['Colgado con los brazos extendidos', 'Barbilla por encima de la barra'],
  },
  colgado: {
    seg: LATERAL, barra: true,
    A: { H: [100, 46], N: [100, 62], E: [100, 36], W: [100, 12], P: [100, 112], K: [100, 150], F: [100, 186] },
    B: { H: [100, 46], N: [100, 62], E: [100, 36], W: [100, 12], P: [100, 112], K: [136, 112], F: [172, 112] },
    pasos: ['Colgado, piernas abajo', 'Piernas arriba sin balancearte'],
  },
  cuadriceps_aisl: {
    seg: LATERAL, asiento: true,
    A: { H: [88, 50], N: [88, 66], E: [92, 92], W: [108, 112], P: [88, 120], K: [124, 120], F: [124, 162] },
    B: { H: [88, 50], N: [88, 66], E: [92, 92], W: [108, 112], P: [88, 120], K: [124, 120], F: [164, 116] },
    pasos: ['Sentado, rodillas a 90°', 'Piernas extendidas, aprieta arriba'],
  },
  femoral: {
    seg: LATERAL,
    A: { H: [170, 168], N: [154, 172], E: [168, 182], W: [184, 182], P: [104, 176], K: [64, 178], F: [26, 178] },
    B: { H: [170, 168], N: [154, 172], E: [168, 182], W: [184, 182], P: [104, 176], K: [64, 178], F: [62, 138] },
    pasos: ['Piernas estiradas', 'Talones hacia los glúteos'],
  },
  gemelo: {
    seg: LATERAL, escalon: true,
    A: { ...DE_PIE, H: [100, 42], N: [100, 58], E: [102, 84], W: [104, 108], P: [100, 110], K: [101, 150], F: [100, 182] },
    B: { H: [100, 30], N: [100, 46], E: [102, 72], W: [104, 96], P: [100, 98], K: [101, 138], F: [100, 170] },
    pasos: ['Pie plano en el escalón', 'De puntillas, lo más alto posible'],
  },
  pecho_aisl: {
    seg: LATERAL, banco: true,
    A: { H: [150, 124], N: [134, 128], E: [128, 102], W: [134, 80], P: [80, 130], K: [52, 116], F: [44, 186] },
    B: { H: [150, 124], N: [134, 128], E: [112, 136], W: [96, 142], P: [80, 130], K: [52, 116], F: [44, 186] },
    pasos: ['Brazos arriba, codos algo flexionados', 'Abre hasta notar estiramiento en el pecho'],
  },
  frontal: { // vista de frente para elevaciones laterales
    seg: [['N', 'P'], ['SL', 'SR'], ['SL', 'EL'], ['EL', 'W'], ['SR', 'ER'], ['ER', 'W2'], ['PL', 'PR'], ['PL', 'KL'], ['KL', 'FL'], ['PR', 'KR'], ['KR', 'FR']],
    A: { H: [100, 38], N: [100, 56], SL: [86, 62], SR: [114, 62], EL: [82, 86], W: [80, 108], ER: [118, 86], W2: [120, 108], P: [100, 106], PL: [92, 108], PR: [108, 108], KL: [90, 148], KR: [110, 148], FL: [88, 186], FR: [112, 186] },
    B: { H: [100, 38], N: [100, 56], SL: [86, 62], SR: [114, 62], EL: [64, 62], W: [44, 64], ER: [136, 62], W2: [156, 64], P: [100, 106], PL: [92, 108], PR: [108, 108], KL: [90, 148], KR: [110, 148], FL: [88, 186], FR: [112, 186] },
    pasos: ['Brazos a los lados', 'Brazos en cruz a la altura de los hombros'],
  },
  hombro_post: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [124, 60], W: [148, 58] },
    B: { ...DE_PIE, E: [90, 52], W: [110, 40] },
    pasos: ['Brazos al frente', 'Tira hacia la cara, codos altos'],
  },
  biceps: {
    seg: LATERAL,
    A: { ...DE_PIE },
    B: { ...DE_PIE, W: [118, 62] },
    pasos: ['Brazos estirados, codos pegados', 'Flexiona sin mover los codos'],
  },
  triceps: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [104, 82], W: [120, 70] },
    B: { ...DE_PIE, E: [104, 82], W: [108, 108] },
    pasos: ['Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
  },
  plancha: {
    seg: LATERAL,
    A: { H: [156, 154], N: [140, 160], E: [140, 182], W: [164, 182], P: [90, 166], K: [60, 174], F: [28, 180] },
    B: { H: [156, 153], N: [140, 159], E: [140, 182], W: [164, 182], P: [90, 164], K: [60, 173], F: [28, 180] },
    pasos: ['Antebrazos bajo los hombros', 'Cuerpo recto, abdomen y glúteos apretados'],
  },
  puente: {
    seg: LATERAL,
    A: { H: [168, 174], N: [150, 176], E: [130, 182], W: [114, 184], P: [104, 178], K: [76, 150], F: [62, 184] },
    B: { H: [168, 174], N: [150, 172], E: [130, 182], W: [114, 184], P: [104, 146], K: [78, 138], F: [62, 184] },
    pasos: ['Tumbado, rodillas flexionadas', 'Cadera arriba: rodilla, cadera y hombro en línea'],
  },
  superman: {
    seg: LATERAL,
    A: { H: [160, 174], N: [144, 178], E: [166, 182], W: [186, 182], P: [100, 180], K: [62, 182], F: [26, 182] },
    B: { H: [158, 160], N: [142, 168], E: [162, 158], W: [182, 150], P: [100, 180], K: [62, 178], F: [26, 168] },
    pasos: ['Boca abajo, brazos estirados', 'Pecho, brazos y piernas arriba'],
  },
  metabolico: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [104, 24], W: [106, 4] },
    B: { H: [120, 112], N: [110, 122], E: [118, 152], W: [124, 182], P: [80, 140], K: [104, 150], F: [92, 186] },
    pasos: ['De pie, brazos arriba', 'Agáchate y apoya las manos'],
  },
  // ---- Tipos específicos (fase A): cada ejercicio con su movimiento ----
  remo_sentado: {
    seg: LATERAL, asiento: true,
    A: { H: [92, 52], N: [92, 68], E: [116, 88], W: [142, 92], P: [92, 118], K: [128, 122], F: [150, 150] },
    B: { H: [92, 52], N: [92, 68], E: [74, 92], W: [100, 100], P: [92, 118], K: [128, 122], F: [150, 150] },
    pasos: ['Sentado, pecho apoyado o espalda recta, brazos estirados', 'Codos atrás, escápulas juntas'],
  },
  jalon_sentado: {
    seg: LATERAL, asiento: true,
    A: { H: [96, 58], N: [96, 74], E: [118, 52], W: [132, 26], P: [96, 118], K: [128, 122], F: [128, 158] },
    B: { H: [96, 58], N: [96, 74], E: [78, 96], W: [104, 72], P: [96, 118], K: [128, 122], F: [128, 158] },
    pasos: ['Sentado, brazos estirados hacia arriba', 'Barra al pecho, codos abajo y atrás'],
  },
  pec_deck: {
    seg: [['N', 'P'], ['SL', 'SR'], ['SL', 'EL'], ['EL', 'W'], ['SR', 'ER'], ['ER', 'W2'], ['PL', 'PR'], ['PL', 'KL'], ['KL', 'FL'], ['PR', 'KR'], ['KR', 'FR']],
    A: { H: [100, 40], N: [100, 58], SL: [84, 64], SR: [116, 64], EL: [58, 74], W: [40, 58], ER: [142, 74], W2: [160, 58], P: [100, 112], PL: [90, 114], PR: [110, 114], KL: [88, 142], KR: [112, 142], FL: [86, 176], FR: [114, 176] },
    B: { H: [100, 40], N: [100, 58], SL: [84, 64], SR: [116, 64], EL: [86, 84], W: [98, 66], ER: [114, 84], W2: [102, 66], P: [100, 112], PL: [90, 114], PR: [110, 114], KL: [88, 142], KR: [112, 142], FL: [86, 176], FR: [114, 176] },
    pasos: ['Sentado, brazos abiertos a la altura del pecho', 'Junta los brazos al frente apretando el pecho'],
  },
  prensa_sentado: {
    seg: LATERAL, asiento: true,
    A: { H: [70, 56], N: [72, 72], E: [84, 96], W: [96, 112], P: [76, 118], K: [116, 104], F: [146, 118] },
    B: { H: [70, 56], N: [72, 72], E: [84, 96], W: [96, 112], P: [76, 118], K: [122, 126], F: [162, 118] },
    pasos: ['Sentado, pies en el centro de la plataforma, rodillas a 90°', 'Empuja sin bloquear las rodillas'],
  },
  hip_maquina: {
    seg: LATERAL, asiento: true,
    A: { H: [76, 66], N: [82, 82], E: [96, 102], W: [112, 108], P: [88, 126], K: [124, 122], F: [124, 160] },
    B: { H: [74, 60], N: [82, 76], E: [96, 98], W: [112, 104], P: [92, 112], K: [124, 120], F: [124, 160] },
    pasos: ['Espalda apoyada, almohadilla sobre la cadera', 'Extiende la cadera apretando glúteos'],
  },
  pullover_maquina: {
    seg: LATERAL, asiento: true,
    A: { H: [92, 54], N: [92, 70], E: [112, 46], W: [132, 30], P: [92, 118], K: [124, 122], F: [124, 158] },
    B: { H: [92, 54], N: [92, 70], E: [104, 98], W: [122, 118], P: [92, 118], K: [124, 122], F: [124, 158] },
    pasos: ['Sentado, codos en la almohadilla y brazos arriba', 'Baja en arco hasta las caderas'],
  },
  remo_alto: {
    seg: LATERAL, asiento: true,
    A: { H: [94, 54], N: [94, 70], E: [112, 92], W: [140, 86], P: [94, 118], K: [126, 122], F: [126, 158] },
    B: { H: [94, 54], N: [94, 70], E: [76, 62], W: [108, 66], P: [94, 118], K: [126, 122], F: [126, 158] },
    pasos: ['Sentado frente a las asas altas', 'Codos fuera y arriba, escápulas juntas'],
  },
  curl_maquina: {
    seg: LATERAL, asiento: true,
    A: { H: [90, 52], N: [90, 68], E: [112, 92], W: [142, 98], P: [90, 118], K: [122, 122], F: [122, 158] },
    B: { H: [90, 52], N: [90, 68], E: [112, 92], W: [122, 64], P: [90, 118], K: [122, 122], F: [122, 158] },
    pasos: ['Sentado, codos apoyados en la almohadilla', 'Flexiona sin mover los hombros'],
  },
  extension_maquina: {
    seg: LATERAL, asiento: true,
    A: { H: [90, 52], N: [90, 68], E: [106, 90], W: [124, 66], P: [90, 118], K: [122, 122], F: [122, 158] },
    B: { H: [90, 52], N: [90, 68], E: [106, 90], W: [134, 104], P: [90, 118], K: [122, 122], F: [122, 158] },
    pasos: ['Sentado, codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
  },
  gemelos_sentado: {
    seg: LATERAL, asiento: true,
    A: { H: [88, 52], N: [88, 68], E: [100, 92], W: [116, 108], P: [88, 118], K: [124, 120], F: [140, 156] },
    B: { H: [88, 52], N: [88, 68], E: [100, 92], W: [116, 108], P: [88, 118], K: [124, 116], F: [140, 140] },
    pasos: ['Sentado, rodillas bajo la almohadilla, talones abajo', 'Sube de puntillas al máximo y pausa'],
  },
  abductores: {
    seg: [['N', 'P'], ['SL', 'SR'], ['SL', 'EL'], ['EL', 'W'], ['SR', 'ER'], ['ER', 'W2'], ['PL', 'PR'], ['PL', 'KL'], ['KL', 'FL'], ['PR', 'KR'], ['KR', 'FR']],
    A: { H: [100, 40], N: [100, 58], SL: [84, 64], SR: [116, 64], EL: [76, 90], W: [82, 112], ER: [124, 90], W2: [118, 112], P: [100, 112], PL: [90, 114], PR: [110, 114], KL: [86, 140], KR: [114, 140], FL: [84, 174], FR: [116, 174] },
    B: { H: [100, 40], N: [100, 58], SL: [84, 64], SR: [116, 64], EL: [76, 90], W: [82, 112], ER: [124, 90], W2: [118, 112], P: [100, 112], PL: [90, 114], PR: [110, 114], KL: [64, 134], KR: [136, 134], FL: [58, 170], FR: [142, 170] },
    pasos: ['Sentado, piernas juntas en las almohadillas', 'Abre las piernas contra la resistencia'],
  },
  aductores: {
    seg: [['N', 'P'], ['SL', 'SR'], ['SL', 'EL'], ['EL', 'W'], ['SR', 'ER'], ['ER', 'W2'], ['PL', 'PR'], ['PL', 'KL'], ['KL', 'FL'], ['PR', 'KR'], ['KR', 'FR']],
    A: { H: [100, 40], N: [100, 58], SL: [84, 64], SR: [116, 64], EL: [76, 90], W: [82, 112], ER: [124, 90], W2: [118, 112], P: [100, 112], PL: [90, 114], PR: [110, 114], KL: [64, 134], KR: [136, 134], FL: [58, 170], FR: [142, 170] },
    B: { H: [100, 40], N: [100, 58], SL: [84, 64], SR: [116, 64], EL: [76, 90], W: [82, 112], ER: [124, 90], W2: [118, 112], P: [100, 112], PL: [90, 114], PR: [110, 114], KL: [88, 140], KR: [112, 140], FL: [86, 174], FR: [114, 174] },
    pasos: ['Sentado, piernas abiertas en las almohadillas', 'Cierra las piernas contra la resistencia'],
  },
  patada_maquina: {
    seg: [...LATERAL, ['P', 'K2'], ['K2', 'F2']],
    A: { H: [128, 66], N: [116, 80], E: [124, 106], W: [132, 128], P: [96, 112], K: [98, 148], F: [98, 186], K2: [98, 148], F2: [98, 186] },
    B: { H: [128, 66], N: [116, 80], E: [124, 106], W: [132, 128], P: [96, 112], K: [98, 148], F: [98, 186], K2: [70, 128], F2: [44, 118] },
    pasos: ['Apoyado en la máquina, pierna en la plataforma', 'Empuja atrás hasta extender la cadera'],
  },
  crunch_maquina: {
    seg: LATERAL, asiento: true,
    A: { H: [92, 50], N: [92, 66], E: [108, 54], W: [118, 76], P: [92, 118], K: [124, 122], F: [124, 158] },
    B: { H: [108, 74], N: [100, 86], E: [116, 76], W: [122, 96], P: [92, 118], K: [124, 122], F: [124, 158] },
    pasos: ['Sentado, pies fijos y brazos en las asas', 'Flexiona el tronco: esternón hacia la pelvis'],
  },
  pared: {
    seg: LATERAL,
    A: { H: [76, 62], N: [76, 78], E: [92, 100], W: [108, 116], P: [76, 122], K: [112, 122], F: [112, 186] },
    B: { H: [76, 64], N: [76, 80], E: [92, 102], W: [108, 118], P: [76, 124], K: [112, 124], F: [112, 186] },
    pasos: ['Espalda contra la pared, rodillas a 90°', 'Aguanta la posición sin moverte'],
  },
  bulgara: {
    seg: [...LATERAL, ['P', 'K2'], ['K2', 'F2']], banco: true,
    A: { H: [104, 44], N: [104, 60], E: [112, 84], W: [116, 108], P: [104, 104], K: [118, 142], F: [118, 186], K2: [82, 128], F2: [66, 132] },
    B: { H: [106, 70], N: [106, 86], E: [114, 108], W: [118, 132], P: [102, 132], K: [128, 148], F: [124, 186], K2: [80, 156], F2: [66, 132] },
    pasos: ['Empeine trasero apoyado en el banco', 'Baja en vertical sobre la pierna delantera'],
  },
  deslizante: {
    seg: LATERAL,
    A: { H: [166, 168], N: [150, 172], E: [162, 182], W: [180, 182], P: [108, 150], K: [72, 158], F: [34, 182] },
    B: { H: [166, 168], N: [150, 172], E: [162, 182], W: [180, 182], P: [108, 146], K: [78, 128], F: [66, 180] },
    pasos: ['Boca arriba, cadera arriba y talones lejos', 'Desliza los talones hacia ti sin bajar la cadera'],
  },
  isometrico_biceps: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [112, 82], W: [126, 62] },
    B: { ...DE_PIE, E: [112, 84], W: [128, 60] },
    pasos: ['Pisa la toalla, codos a 90°', 'Tira con toda tu fuerza y aguanta'],
  },
  overhead_triceps: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [104, 44], W: [92, 22] },
    B: { ...DE_PIE, E: [104, 44], W: [84, 58] },
    pasos: ['Mancuerna sobre la cabeza con ambas manos', 'Baja detrás de la nuca solo flexionando codos'],
  },
  pajaro: {
    seg: LATERAL,
    A: { H: [140, 72], N: [126, 82], E: [124, 108], W: [124, 132], P: [84, 108], K: [98, 146], F: [100, 186] },
    B: { H: [140, 72], N: [126, 82], E: [140, 88], W: [158, 82], P: [84, 108], K: [98, 146], F: [100, 186] },
    pasos: ['Torso inclinado, brazos colgando', 'Abre los brazos juntando las escápulas'],
  },
  invertido: {
    seg: LATERAL, barra: true,
    A: { H: [150, 96], N: [134, 104], E: [140, 74], W: [142, 48], P: [92, 128], K: [58, 150], F: [30, 182] },
    B: { H: [146, 66], N: [132, 76], E: [122, 56], W: [142, 48], P: [92, 112], K: [58, 142], F: [30, 182] },
    pasos: ['Bajo la mesa o barra, cuerpo recto y brazos estirados', 'Tira del pecho hacia la mesa'],
  },
  fondos: {
    seg: LATERAL, banco: true,
    A: { H: [96, 48], N: [96, 64], E: [88, 88], W: [76, 110], P: [98, 106], K: [124, 128], F: [142, 168] },
    B: { H: [96, 72], N: [96, 88], E: [76, 96], W: [76, 110], P: [98, 130], K: [126, 146], F: [144, 178] },
    pasos: ['Manos en el borde de la silla, brazos extendidos', 'Baja flexionando los codos hacia atrás'],
  },
  deadbug: {
    seg: [...LATERAL, ['P', 'K2'], ['K2', 'F2']],
    A: { H: [168, 170], N: [152, 174], E: [148, 148], W: [146, 122], P: [104, 176], K: [104, 140], F: [132, 128], K2: [104, 140], F2: [132, 128] },
    B: { H: [168, 170], N: [152, 174], E: [174, 162], W: [192, 158], P: [104, 176], K: [72, 168], F: [36, 178], K2: [104, 140], F2: [132, 128] },
    pasos: ['Boca arriba, brazos y piernas en el aire', 'Extiende brazo y pierna contrarios'],
  },
  press_banda: {
    seg: LATERAL,
    A: { ...DE_PIE, E: [92, 78], W: [104, 82] },
    B: { ...DE_PIE, E: [122, 72], W: [148, 72] },
    pasos: ['Banda anclada a la espalda, manos al pecho', 'Empuja hacia delante hasta extender'],
  },
  generico: {
    seg: LATERAL,
    A: { ...DE_PIE },
    B: { ...DE_PIE, E: [112, 76], W: [124, 58] },
    pasos: ['Posición inicial', 'Posición final'],
  },
};

// Dibujo propio para algunos ejercicios concretos.
const DIBUJO_EJERCICIO = {
  'flexiones': 'flexion', 'flexiones-diamante': 'flexion', 'pike': 'flexion', 'burpees': 'metabolico', 'escaladores': 'plancha',
  'puente-gluteo': 'puente', 'hip-thrust': 'puente', 'superman': 'superman', 'elevacion-piernas': 'colgado',
  'elevaciones-laterales': 'frontal', 'laterales-polea': 'frontal', 'laterales-bandas': 'frontal', 'jumping-jacks': 'frontal',
  'plancha': 'plancha', 'plancha-lateral': 'plancha', 'dead-bug': 'deadbug', 'crunch-polea': 'crunch_maquina', 'ytw': 'superman',
  'curl-femoral-fitball': 'deslizante', 'remo-invertido': 'invertido', 'pullover-mancuerna': 'pecho_aisl', 'pajaro': 'pajaro',
  'remo-polea': 'remo_sentado', 'remo-maquina': 'remo_sentado', 'jalon': 'jalon_sentado', 'jalon-bandas': 'jalon_sentado',
  'pec-deck': 'pec_deck', 'prensa': 'prensa_sentado', 'prensa-horizontal': 'prensa_sentado',
  'hip-thrust-maquina': 'hip_maquina', 'pullover-maquina': 'pullover_maquina', 'remo-alto-maquina': 'remo_alto',
  'curl-biceps-maquina': 'curl_maquina', 'extension-triceps-maquina': 'extension_maquina',
  'gemelos-sentado': 'gemelos_sentado', 'abductores-maquina': 'abductores', 'aductores-maquina': 'aductores',
  'patada-gluteo': 'patada_maquina', 'crunch-maquina': 'crunch_maquina', 'sentadilla-pared': 'pared',
  'bulgara': 'bulgara', 'curl-toalla': 'isometrico_biceps', 'press-frances': 'overhead_triceps',
  'fondos-banco': 'fondos', 'flexiones-bandas': 'press_banda',
};

const DIBUJO_PATRON = { hombro_lat: 'frontal', hombro_front: 'frontal', gluteos_aisl: 'abductores', core: 'crunch_maquina', antebrazo: 'biceps' };
// Sin fallback a sentadilla: un patrón desconocido usa el dibujo genérico,
// nunca el de otro movimiento.
export const tipoDibujo = ej => DIBUJO_EJERCICIO[ej?.id] || DIBUJO_PATRON[ej?.patron] ||
  (DIBUJOS[ej?.patron] ? ej.patron : 'generico');

function props(d, tamano) {
  let s = '<line x1="8" y1="189" x2="192" y2="189" class="suelo"/>';
  if (d.banco) s += '<rect x="56" y="134" width="104" height="8" rx="3" class="mueble"/><line x1="66" y1="142" x2="66" y2="188" class="mueble-l"/><line x1="150" y1="142" x2="150" y2="188" class="mueble-l"/>';
  if (d.barra) s += '<line x1="56" y1="12" x2="144" y2="12" class="mueble-l gruesa"/>';
  if (d.asiento) s += '<rect x="70" y="124" width="58" height="8" rx="3" class="mueble"/><line x1="80" y1="132" x2="80" y2="188" class="mueble-l"/>';
  if (d.escalon) s += '<rect x="78" y="182" width="44" height="7" rx="2" class="mueble"/>';
  return s;
}

function peso(ej, x, y) {
  const eq = ej.equipo;
  if (eq.includes('barra')) return `<circle cx="${x}" cy="${y}" r="11" class="peso"/><circle cx="${x}" cy="${y}" r="3" class="peso-c"/>`;
  if (eq.includes('mancuernas')) return `<rect x="${x - 9}" y="${y - 4}" width="18" height="8" rx="3" class="peso"/>`;
  if (eq.includes('kettlebell')) return `<circle cx="${x}" cy="${y + 7}" r="8" class="peso"/>`;
  if (eq.includes('polea') || eq.includes('bandas')) return `<circle cx="${x}" cy="${y}" r="4" class="peso"/>`;
  return '';
}

/**
 * Dibujo de la técnica. postura: 'A' o 'B' para una imagen fija; sin postura, animado.
 */
export function dibujoSVG(ej, { postura = null, clase = '' } = {}) {
  const d = DIBUJOS[tipoDibujo(ej)];
  const dur = '2.8s';
  const val = (k, i) => `${d.A[k][i]};${d.B[k][i]};${d.A[k][i]}`;
  const anim = (attr, k, i) => postura ? '' :
    `<animate attributeName="${attr}" values="${val(k, i)}" dur="${dur}" repeatCount="indefinite" keyTimes="0;0.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;
  const p = postura ? d[postura] : d.A;
  // Brazos y pierna lejana en otro tono para que no se confundan con el tronco.
  const BRAZO = ['E', 'W', 'W2', 'EL', 'ER', 'SL', 'SR'];
  const tono = (a, b) => [a, b].some(k => ['K2', 'F2'].includes(k)) ? 'lejos' : [a, b].some(k => BRAZO.includes(k)) && !(a === 'SL' && b === 'SR') ? 'brazo' : '';
  // Se dibuja primero la pierna lejana, luego el cuerpo y por último los brazos.
  const orden = [...d.seg].sort((x, y) => ({ lejos: 0, '': 1, brazo: 2 }[tono(...x)] - { lejos: 0, '': 1, brazo: 2 }[tono(...y)]));
  const lineas = orden.map(([a, b]) => `<line x1="${p[a][0]}" y1="${p[a][1]}" x2="${p[b][0]}" y2="${p[b][1]}" class="hueso ${tono(a, b)}">
 ${anim('x1', a, 0)}${anim('y1', a, 1)}${anim('x2', b, 0)}${anim('y2', b, 1)}</line>`).join('');
  const cabeza = `<circle cx="${p.H[0]}" cy="${p.H[1]}" r="11" class="cabeza">${anim('cx', 'H', 0)}${anim('cy', 'H', 1)}</circle>`;
  const pesoEn = k => {
    if (!p[k]) return '';
    const g = peso(ej, 0, 0);
    if (!g) return '';
    if (postura) return `<g transform="translate(${p[k][0]} ${p[k][1]})">${g}</g>`;
    return `<g>${g}<animateTransform attributeName="transform" type="translate" values="${d.A[k].join(' ')};${d.B[k].join(' ')};${d.A[k].join(' ')}" dur="${dur}" repeatCount="indefinite" keyTimes="0;0.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></g>`;
  };
  return `<svg viewBox="0 0 200 200" class="dibujo ${clase}" role="img" aria-label="${postura ? (postura === 'A' ? 'Posición inicial' : 'Posición final') : 'Animación del movimiento'}">
 ${props(d)}${lineas}${cabeza}${pesoEn('W')}${pesoEn('W2')}</svg>`;
}

// Movimiento deducido del nombre (auditoría 884): la biblioteca no tiene
// descripción propia y el genérico por patrón describía otro ejercicio
// (core con crunch en máquina, glúteo con abductores, antebrazo con
// bíceps, jalón colgado…). Cada regla reutiliza la guía y los textos de
// inicio/fin de la familia que el nombre sí describe; guía null = sin
// familia honesta en GUIA, mejor respiración neutra que claves de otro
// movimiento. Orden: de lo específico a lo general.
const MOVIMIENTOS_NOMBRE = [
  [/extension de cadera en polea baja con cuerda/, 'bisagra', 'De espaldas a la polea, cuerda entre las piernas y cadera atrás', 'Empuja la cadera al frente hasta quedar erguido apretando glúteos'],
  [/pullover|extension de hombro en polea/, 'pullover', 'Brazos casi rectos en el estiramiento', 'Baja en arco apretando la espalda'],
  [/patada (de gluteo|lateral)|extension (inversa )?de cadera/, 'patada_gluteo', 'Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
  [/caminata (lateral|hacia adelante) con banda/, 'abductores', 'Banda tensa, tronco quieto y pelvis nivelada', 'Da pasos sin juntar los pies, contra la banda'],
  [/abduccion|abductores|almeja/, 'abductores', 'Piernas juntas o cerca, tronco quieto', 'Abre las piernas contra la resistencia y vuelve despacio'],
  [/^aduccion|aductores en maquina|plancha copenhague/, 'aductores', 'Piernas abiertas o apoyo lateral, tronco quieto', 'Aprieta la cara interna del muslo y vuelve controlando'],
  [/sujecion isometrica nordica/, 'nordico', 'De rodillas erguido, talones anclados y cuerpo recto', 'Aguanta la inclinación sin doblar la cadera'],
  [/nordic/, 'nordico', 'De rodillas erguido, talones anclados y cuerpo recto', 'Baja en línea recta frenando con los femorales'],
  [/deslizante|deslizamiento de talones/, 'deslizante', 'Boca arriba, cadera arriba y talones lejos', 'Desliza los talones hacia ti sin bajar la cadera'],
  [/curl femoral/, 'femoral', 'Piernas estiradas, cadera quieta', 'Talones hacia los glúteos y vuelta despacio'],
  [/hip thrust|puente/, 'puente', 'Tumbado, rodillas flexionadas y cadera baja', 'Cadera arriba: rodilla, cadera y hombro en línea'],
  [/press pallof|sujecion lateral/, 'core_antirrotacion', 'De lado a la carga, abdomen y glúteos apretados', 'Extiende o aguanta sin que el tronco gire'],
  [/rotacion (con|en polea)|lenador|giro ruso/, 'core_rotacion', 'Tronco girado hacia un lado, con control', 'Gira el tronco hacia el lado contrario'],
  [/rueda abdominal|deslizamiento de manos/, 'rueda', 'Manos bajo los hombros, cuerpo en línea', 'Aléjate extendiendo el cuerpo sin arquear la lumbar y vuelve'],
  [/remo en plancha/, 'tiron_h', 'En plancha, brazos estirados y cadera quieta', 'Rema llevando el codo atrás sin girar la cadera'],
  [/escaladores/, 'plancha', 'En plancha alta, cuerpo recto', 'Lleva una rodilla al pecho y alterna sin subir la cadera'],
  [/brazo y pierna contrarios en cuadrupedia/, 'cuadrupedia', 'En cuadrupedia, espalda neutra y mirada al suelo', 'Extiende brazo y pierna contrarios sin girar la cadera y alterna'],
  [/brazo y pierna contrarios/, 'deadbug', 'Espalda neutra, brazo y pierna listos', 'Extiende brazo y pierna contrarios y alterna'],
  [/plancha inversa/, 'plancha', 'Boca arriba, manos tras el cuerpo', 'Eleva la cadera: cuerpo recto, glúteos apretados'],
  [/plancha|sujecion hueca/, 'plancha', 'Apoyo firme, cuerpo en línea recta', 'Aguanta con abdomen y glúteos apretados'],
  [/crunch inverso|rodillas al pecho|encogimiento de rodillas/, 'core_elevacion', 'Piernas flexionadas, pelvis neutra', 'Lleva las rodillas al pecho inclinando la pelvis'],
  [/elevacion de (piernas|rodillas)|sujecion en l|tijeras|patadas alternas/, 'core_elevacion', 'Piernas abajo o extendidas, sin balancearte', 'Sube las piernas inclinando la pelvis y baja despacio'],
  [/encogimiento en v|toque de puntas/, 'core_crunch', 'Tumbado, brazos y piernas extendidos', 'Elévate en V llevando las manos hacia los pies'],
  [/inclinacion lateral|flexion lateral|crunch oblicuo/, 'core_lateral', 'Tronco erguido o de lado, con control', 'Flexiona el tronco hacia un lado y vuelve despacio'],
  [/toque de talones/, 'core_lateral', 'Tumbado, rodillas flexionadas y hombros despegados', 'Inclina el tronco tocando un talón y luego el otro'],
  [/crunch|compresion de piernas/, 'core_crunch', 'Tronco extendido, abdomen listo', 'Flexiona el tronco: esternón hacia la pelvis'],
  [/extension de cuadriceps/, 'cuadriceps_aisl', 'Sentado, rodillas a 90°', 'Piernas extendidas, aprieta arriba'],
  [/sentadilla (espanola|inclinada atras)/, 'sissy', 'De pie, cuerpo recto de rodillas a hombros', 'Inclínate atrás flexionando las rodillas sin doblar la cadera'],
  [/sentadilla isometrica/, 'pared_isometrica', 'Espalda contra la pared, pies adelantados', 'Desliza hasta la posición y aguanta sin moverte'],
  [/extension lumbar/, 'extension_lumbar', 'Tronco inclinado o boca abajo, con control', 'Extiende hasta alinear el tronco y baja despacio'],
  [/peso muerto|buenos dias|balanceo|tiron parcial/, 'bisagra', 'Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
  [/press con empuje de piernas/, 'empuje_v', 'Peso a la altura de los hombros, rodillas listas', 'Empuja con piernas y brazos hasta extender sobre la cabeza'],
  [/salto|sentadilla con salto|pliometrica/, 'salto', 'De pie, cadera atrás y brazos listos', 'Salta y aterriza suave flexionando las rodillas'],
  [/trineo/, 'cardio', 'Tronco inclinado, manos firmes en el trineo', 'Empuja o arrastra con pasos firmes y ritmo constante'],
  [/^prensa (de piernas|vertical|horizontal)/, 'prensa', 'Pies en el centro de la plataforma, rodillas a 90°', 'Empuja sin bloquear las rodillas'],
  [/sentadilla cosaca/, 'cosaca', 'Pies muy anchos, puntas al frente', 'Baja hacia un lado flexionando esa rodilla y deja la otra pierna recta'],
  [/patinador/, 'salto', 'De pie sobre una pierna, cadera atrás', 'Salta de lado y aterriza suave sobre la otra pierna'],
  [/zancada lateral|desplazamiento lateral profundo|subida|descenso de cajon|sentadilla a una pierna|prensa de piernas a una pierna/, 'unilateral_pierna', 'De pie, peso sobre la pierna que trabaja', 'Baja o sube empujando solo con esa pierna'],
  [/zancada|bulgara|sentadilla dividida/, 'zancada', 'De pie, pies a la anchura de la cadera', 'Rodilla trasera cerca del suelo, tronco vertical'],
  [/caminata de puntillas/, 'gemelo', 'De puntillas, tronco erguido', 'Camina sin bajar los talones'],
  [/gemelos|soleo|saltos de puntillas|sujecion de puntillas/, 'gemelo', 'Talones abajo, estirando', 'Sube de puntillas lo más alto posible y pausa'],
  [/caminata sobre los talones/, 'tibial', 'Sobre los talones, puntas arriba', 'Camina sin bajar las puntas'],
  [/tibial|dorsiflexion|elevacion de puntas en escalon/, 'tibial', 'Talón apoyado, punta alejada', 'Tira de la punta del pie hacia ti y vuelve despacio'],
  [/sentadilla/, 'sentadilla', 'De pie, peso sobre todo el pie', 'Abajo: muslos paralelos, espalda neutra'],
  [/dominadas escapulares|retraccion escapular colgado|sujecion isometrica en dominada/, 'escapular_colgado', 'Colgado con los brazos extendidos', 'Junta las escápulas o aguanta la posición sin balancearte'],
  [/dominadas/, 'tiron_v', 'Colgado con los brazos extendidos', 'Barbilla por encima de la barra'],
  [/jalon/, 'tiron_v', 'Brazos estirados hacia arriba', 'Agarre al pecho, codos abajo y atrás'],
  [/remo al cuello/, 'hombro_post', 'Peso junto a los muslos, brazos estirados', 'Tira llevando los codos fuera y arriba'],
  [/tiron a la cara|pajaros|aperturas posteriores|elevacion en [ytw]\b/, 'hombro_post', 'Brazos al frente o colgando, escápulas sueltas', 'Abre o tira juntando las escápulas, codos altos'],
  [/remo|tiron horizontal|retraccion escapular/, 'tiron_h', 'Brazos estirados, escápulas sueltas', 'Codos atrás, escápulas juntas'],
  [/elevacion(es)? frontal/, 'frontal_elevacion', 'Brazos abajo, peso ligero', 'Brazos al frente a la altura de los hombros'],
  [/elevacion(es)? lateral/, 'frontal', 'Brazos a los lados', 'Brazos en cruz a la altura de los hombros'],
  [/encogimientos? (de hombros|inclinado)/, 'trapecio', 'Hombros abajo, brazos estirados', 'Sube los hombros hacia las orejas y baja despacio'],
  [/rotacion externa/, 'rotadores', 'Codo pegado al cuerpo, antebrazo al frente', 'Gira el antebrazo hacia fuera sin mover el codo'],
  [/rotacion interna/, 'rotadores', 'Codo pegado al cuerpo, antebrazo al frente', 'Gira el antebrazo hacia dentro sin mover el codo'],
  [/flexiones verticales/, 'pike', 'Manos en el suelo y pies apoyados en la pared, cuerpo recto', 'Baja la cabeza hacia el suelo flexionando los codos y empuja'],
  [/flexiones en v/, 'pike', 'Cadera arriba en V invertida, brazos estirados', 'Baja la cabeza hacia el suelo flexionando los codos'],
  [/flexiones/, 'flexion', 'Brazos extendidos, cuerpo en línea recta', 'Pecho casi al suelo, sin hundir la cadera'],
  [/fondos/, 'fondos', 'Brazos extendidos en el apoyo', 'Baja flexionando los codos hacia atrás'],
  [/press (frances|jm|tate|cerrado|de suelo con agarre estrecho|de triceps)/, 'triceps', 'Codos cerrados y fijos, antebrazos flexionados', 'Extiende los brazos sin abrir los codos'],
  [/extension de triceps|patada de triceps/, 'triceps', 'Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
  [/press con barra anclada/, 'landmine', 'Extremo de la barra al hombro, abdomen apretado', 'Empuja en diagonal hasta extender el brazo'],
  [/paseo con (pesa rusa|mancuerna) sobre la cabeza/, 'agarre', 'Carga sobre la cabeza, brazo extendido', 'Camina erguido sin inclinar el tronco'],
  [/press cubano/, 'empuje_v', 'Mancuernas junto a los hombros, palmas hacia ti', 'Gira las muñecas y empuja sobre la cabeza'],
  [/press (de hombros|militar|tras nuca|alterno de pie|arnold|con pesa rusa a una mano)/, 'empuje_v', 'Peso a la altura de los hombros', 'Brazos extendidos sobre la cabeza'],
  [/aperturas|cruce de poleas/, 'pecho_aisl', 'Brazos abiertos, codos algo flexionados', 'Junta los brazos apretando el pecho'],
  [/press/, 'empuje_h', 'Manos a la altura del pecho, codos flexionados', 'Empuja hasta extender los brazos'],
  [/curl de muneca|extension de muneca|rodillo de muneca|enrollado de toalla/, 'antebrazo', 'Antebrazo apoyado y quieto', 'Mueve solo la muñeca en todo el recorrido'],
  [/pronacion|supinacion/, 'antebrazo_giro', 'Antebrazo apoyado, mano con la carga', 'Gira el antebrazo sin mover el codo'],
  [/paseo|sujecion colgado/, 'agarre', 'Carga en las manos, hombros abajo y pecho alto', 'Camina o aguanta sin balancear las cargas'],
  [/pinza de dedos|curl de dedos|extension de dedos|apertura de mano/, 'dedos', 'Dedos en la carga, muñeca firme', 'Aprieta o abre los dedos sin mover la muñeca'],
  [/sujecion isometrica en curl|curl isometrico/, 'isometrico', 'Codos a 90° y pegados al cuerpo', 'Tira o aguanta con fuerza constante sin mover los codos'],
  [/curl inverso/, 'curl_inverso', 'Brazos estirados, palmas hacia abajo y codos pegados', 'Flexiona sin mover los codos ni doblar las muñecas'],
  [/curl/, 'biceps', 'Brazos estirados, codos pegados', 'Flexiona sin mover los codos'],
  [/burpees/, 'metabolico', 'De pie, brazos arriba', 'Agáchate, apoya las manos y salta al volver'],
];
function movimientoNombre(ej) {
  const n = (ej?.nombre || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return MOVIMIENTOS_NOMBRE.find(([re]) => re.test(n)) || null;
}

// Textos de paso 1/paso 2 propios donde el texto genérico del patrón no
// describía las imágenes del ejercicio (auditoría visual 2.44).
const PASOS_EJERCICIO = {
  'swing-kb': ['Cadera atrás, pesa rusa entre las piernas', 'Golpe de cadera: pesa rusa a la altura del pecho'],
  'pullover-mancuerna': ['Brazos tras la cabeza, codos algo flexionados', 'Lleva la mancuerna sobre el pecho en arco'],
  'cruce-poleas': ['Brazos abiertos a la altura del pecho', 'Cruza las manos al frente apretando el pecho'],
  'crunch-polea': ['De rodillas, cuerda junto a la cabeza', 'Flexiona el tronco: esternón hacia la pelvis'],
  'escaladores': ['En plancha alta, cuerpo recto', 'Lleva una rodilla al pecho y alterna sin subir la cadera'],
  'jumping-jacks': ['De pie, brazos a los lados y pies juntos', 'Salta abriendo piernas y brazos y aterriza suave'],
  'remo-bandas': ['Tronco inclinado, brazo estirado hacia el anclaje bajo', 'Codo atrás hacia la cadera, escápula junta'],
  'aperturas-bandas': ['Brazos al frente con la banda tensa', 'Abre los brazos en cruz juntando escápulas'],
  'ytw': ['Boca abajo en el suelo, brazos a los lados sin material', 'Eleva los brazos en Y apretando la espalda alta'],
  'plancha': ['Antebrazos en el suelo bajo los hombros, rodillas apoyadas', 'Cuerpo recto de cabeza a talones, abdomen y glúteos apretados'],
  'plancha-lateral': ['De lado, antebrazo bajo el hombro y cadera en el suelo', 'Eleva la cadera: cuerpo recto de cabeza a pies'],
  'sentadilla-pared': ['Espalda contra la pared, pies adelantados', 'Desliza hasta 90° y aguanta sin moverte'],
  'curl-toalla': ['Pisa la toalla, codos a 90°', 'Tira con toda tu fuerza y aguanta'],
  'burpees': ['De pie', 'Pies atrás a plancha, pecho cerca del suelo; vuelve y salta'],
  'bulgara': ['Peso corporal, empeine trasero en el banco, pierna delantera extendida', 'Abajo en vertical sobre la pierna delantera'],
  'gemelos-maquina': ['De pie en la máquina, pie plano en la plataforma', 'De puntillas al máximo, pausa arriba'],
  'triceps-bandas': ['Banda anclada en alto, codos pegados y flexionados', 'Extiende ambos brazos hacia abajo'],
  'laterales-bandas': ['Pisa la banda, brazos abajo a los lados', 'Brazos hacia los lados a la altura de los hombros'],
  'peso-muerto': ['Barra en el suelo, espalda neutra y cadera atrás', 'Empuja el suelo y termina erguido apretando glúteos'],
  'pike': ['Cadera arriba en V invertida, brazos estirados', 'Baja la cabeza hacia el suelo flexionando los codos'],
  // Fase C (2.47): paso 1/paso 2 propios de los 79 nuevos.
  'press-inclinado-barra': ['Barra a la parte alta del pecho, banco a 30°', 'Empuja hasta extender los brazos'],
  'press-inclinado-mancuernas': ['Mancuernas a los lados del pecho alto, palmas enfrentadas', 'Empuja juntándolas sobre el pecho'],
  'press-declinado-mancuernas': ['Mancuernas a la parte baja del pecho, banco declinado', 'Empuja hacia arriba hasta extender'],
  'press-banca-estrecho': ['Barra al pecho bajo, agarre estrecho y codos pegados', 'Empuja extendiendo los tríceps'],
  'press-banca-smith': ['Barra guiada al pecho, banco plano', 'Empuja en vertical hasta extender'],
  'press-suelo-mancuernas': ['Codos en el suelo, palmas enfrentadas', 'Empuja hasta extender los brazos'],
  'flexiones-pies-elevados': ['Plancha con pies en el banco, brazos extendidos', 'Pecho casi al suelo, cuerpo recto'],
  'press-militar-sentado': ['Barra a la clavícula, sentado con respaldo', 'Barra sobre la cabeza, brazos extendidos'],
  'press-arnold': ['Palmas hacia ti a la altura de la cara', 'Gira al empujar: palmas al frente arriba'],
  'press-hombros-smith': ['Barra guiada a la altura de la barbilla', 'Empuja hasta extender los brazos'],
  'press-landmine': ['Extremo de la barra al hombro, de pie', 'Empuja hacia arriba y al frente con una mano'],
  'aperturas-polea-baja': ['Manos abajo a los lados, poleas bajas', 'Sube en arco hasta juntarlas a la altura de la cara'],
  'aperturas-inclinadas-mancuernas': ['Brazos abiertos, banco a 45°', 'Cierra sobre el pecho como un abrazo'],
  'cruce-poleas-alto': ['Brazos abiertos arriba, poleas altas', 'Cruza las manos abajo al frente apretando el pecho'],
  'remo-pecho-apoyado-mancuernas': ['Pecho en el banco inclinado, brazos colgando', 'Codos atrás, escápulas juntas'],
  'remo-t-barra': ['Tronco inclinado, brazos estirados al agarre en V', 'Tira hacia el abdomen juntando escápulas'],
  'remo-polea-barra-ancha': ['Sentado, brazos estirados con barra ancha prona', 'Barra al pecho bajo, codos atrás'],
  'remo-polea-una-mano': ['Sentado, brazo estirado hacia la polea baja', 'Mano a la cadera, codo pegado'],
  'remo-smith-inclinado': ['Tronco inclinado, brazos estirados a la barra guiada', 'Barra al ombligo, escápulas juntas'],
  'remo-invertido-supino': ['Cuerpo recto bajo la barra, brazos estirados, palmas hacia ti', 'Pecho a la barra'],
  'remo-kettlebell-una-mano': ['Apoyo en el banco, brazo estirado con la pesa rusa', 'Pesa rusa a la cadera, codo pegado'],
  'dominadas-supinas': ['Colgado, brazos extendidos, palmas hacia ti', 'Barbilla sobre la barra'],
  'dominadas-neutras': ['Colgado, palmas enfrentadas, brazos extendidos', 'Pecho hacia las asas, barbilla sobre la barra'],
  'jalon-neutro-estrecho': ['Brazos estirados arriba, agarre triángulo', 'Agarre al pecho, codos pegados al cuerpo'],
  'jalon-supino': ['Brazos estirados, palmas hacia ti', 'Barra a la parte alta del pecho'],
  'pullover-polea-cuerda': ['Brazos casi rectos arriba con la cuerda', 'Cuerda a los muslos en arco, espalda apretada'],
  'sentadilla-frontal': ['De pie, barra sobre los hombros y codos altos', 'Abajo con el torso vertical, muslos paralelos'],
  'sentadilla-smith': ['De pie bajo la barra guiada, pies algo adelantados', 'Abajo: muslos paralelos, espalda apoyada en la trayectoria'],
  'sentadilla-sumo-mancuerna': ['Pies anchos, mancuerna entre las piernas', 'Abajo con el torso erguido, rodillas hacia fuera'],
  'sentadilla-zercher': ['Barra en el hueco de los codos, de pie', 'Abajo con el torso erguido, codos entre las rodillas'],
  'peso-muerto-sumo': ['Barra en el suelo, pies anchos y manos por dentro', 'Erguido apretando glúteos'],
  'rumano-una-pierna': ['De pie sobre una pierna, mancuerna delante', 'Cadera atrás, pierna libre y tronco en línea'],
  'buenos-dias': ['Erguido, barra sobre los trapecios', 'Tronco inclinado, cadera atrás y espalda neutra'],
  'hip-thrust-mancuerna': ['Cadera baja, espalda en el banco y mancuerna en la cadera', 'Cadera extendida apretando glúteos'],
  'extension-lumbar-romano': ['Tronco inclinado abajo en el banco romano', 'Tronco en línea con las piernas'],
  'zancadas-caminando': ['De pie con mancuernas, paso largo al frente', 'Rodilla trasera cerca del suelo y sigue avanzando'],
  'zancada-lateral': ['De pie, mancuerna al pecho', 'Paso lateral: flexiona esa rodilla, la otra pierna recta'],
  'subida-cajon': ['Un pie completo sobre el cajón', 'Arriba extendiendo esa pierna sin impulsarte con la otra'],
  'bulgara-mancuernas': ['Empeine trasero en el banco, mancuernas a los lados', 'Abajo en vertical sobre la pierna delantera'],
  'pistol-asistida': ['De pie sobre una pierna, agarrado a un apoyo', 'Abajo del todo con la otra pierna extendida al frente'],
  'zancada-inversa-smith': ['De pie bajo la barra guiada', 'Paso atrás: rodilla trasera cerca del suelo'],
  'extension-cuadriceps-una-pierna': ['Sentado, rodilla flexionada a 90°', 'Pierna extendida, aprieta el cuádriceps'],
  'sentadilla-sissy': ['De puntillas agarrado a un apoyo, cuerpo recto', 'Inclinado atrás con las rodillas flexionadas y la cadera extendida'],
  'curl-femoral-sentado': ['Sentado, piernas extendidas y muslos sujetos', 'Rodillo abajo y atrás flexionando las rodillas'],
  'curl-femoral-pie-una-pierna': ['De pie apoyado en la máquina, pierna estirada', 'Talón hacia el glúteo sin mover la cadera'],
  'abduccion-polea': ['De pie de lado a la polea, pierna junto a la otra', 'Abre la pierna hacia fuera sin inclinar el tronco'],
  'patada-gluteo-polea': ['Tronco algo inclinado, pierna adelantada con tobillera', 'Pierna atrás extendiendo la cadera, glúteo apretado'],
  'puente-gluteo-una-pierna': ['Boca arriba, un pie en el suelo y cadera baja', 'Cadera arriba con la pelvis nivelada'],
  'gemelos-prensa': ['Pie plano en la plataforma, rodillas casi extendidas', 'Empuja con las puntas al máximo'],
  'gemelos-una-pierna': ['Pie plano en el escalón, agarrado a un apoyo y otra pierna en el aire', 'Sube de puntillas lo más alto posible sobre una pierna'],
  'tibial-banda': ['Sentado, banda sobre el empeine y punta alejada', 'Punta del pie hacia ti contra la banda'],
  'lateral-inclinado-una-mano': ['Inclinado agarrado a un poste, mancuerna abajo', 'Mancuerna a la altura del hombro por el lado'],
  'laterales-maquina': ['Sentado, brazos abajo en las almohadillas', 'Brazos abiertos a la altura de los hombros'],
  'aperturas-posteriores-maquina': ['Pecho en el respaldo, brazos al frente', 'Abre hacia atrás juntando las escápulas'],
  'pajaros-polea-cruzada': ['Poleas altas cruzadas, manos abajo al frente', 'Abre hacia atrás con los codos algo flexionados'],
  'frontal-polea-cuerda': ['Cuerda entre las piernas, brazos abajo', 'Brazos al frente a la altura de los hombros'],
  'curl-barra-z': ['Brazos estirados con la barra Z, codos pegados', 'Flexiona hasta arriba sin mover los codos'],
  'curl-inclinado-mancuernas': ['Banco a 45°, brazos colgando tras el torso', 'Flexiona sin adelantar los codos'],
  'curl-predicador-barra-z': ['Codos en el pupitre, brazos estirados', 'Flexiona la barra Z hacia los hombros'],
  'curl-martillo': ['Palmas enfrentadas, brazos estirados', 'Flexiona manteniendo las palmas enfrentadas'],
  'curl-martillo-cuerda': ['Cuerda en polea baja, palmas enfrentadas', 'Flexiona con los codos pegados'],
  'curl-concentrado': ['Sentado, codo en el muslo y brazo estirado', 'Flexiona apretando el bíceps arriba'],
  'press-frances-barra-z': ['Barra Z sobre el pecho, brazos extendidos y codos cerrados', 'Baja hacia la frente flexionando solo los codos'],
  'extension-triceps-cuerda': ['Cuerda a la altura del pecho, codos pegados', 'Extiende separando la cuerda abajo'],
  'extension-triceps-cabeza-cuerda': ['Cuerda tras la nuca, codos flexionados', 'Extiende hacia arriba sin mover los codos'],
  'fondos-paralelas': ['Brazos extendidos en las paralelas', 'Abajo: brazos paralelos al suelo, tronco vertical'],
  'patada-triceps-polea': ['Tronco inclinado, codo fijo y antebrazo flexionado', 'Brazo extendido hacia atrás'],
  'press-jm-smith': ['Barra guiada sobre el pecho, agarre estrecho', 'Baja hacia la barbilla y empuja extendiendo los tríceps'],
  'curl-muneca': ['Antebrazos en los muslos, muñecas caídas con la barra en los dedos', 'Cierra las manos flexionando las muñecas'],
  'curl-inverso-barra-z': ['Palmas hacia abajo, brazos estirados', 'Flexiona con las muñecas rectas'],
  'paseo-granjero': ['Mancuernas pesadas a los lados, erguido', 'Camina con pasos cortos sin balancearte'],
  'rueda-abdominal': ['De rodillas, rueda bajo los hombros', 'Rueda al frente extendiendo el cuerpo sin arquear'],
  'press-pallof': ['Manos al pecho, de lado a la polea', 'Brazos extendidos al frente sin girar el tronco'],
  'rotacion-polea': ['Manos arriba a un lado, polea alta', 'Gira llevando las manos a la cadera contraria'],
  'elevacion-rodillas-colgado': ['Colgado con las piernas abajo', 'Rodillas al pecho inclinando la pelvis'],
  'crunch-inverso': ['Tumbado en el banco, rodillas flexionadas', 'Rodillas al pecho elevando la cadera'],
  'plancha-toque-hombro': ['Plancha alta, manos bajo los hombros', 'Toca el hombro contrario sin girar la cadera'],
  'thruster-mancuernas': ['Mancuernas a los hombros, abajo en sentadilla', 'Sube empujando las mancuernas sobre la cabeza'],
  'remo-ergometro': ['Rodillas flexionadas, brazos estirados al frente', 'Piernas extendidas, tronco atrás y manos al pecho'],
  // Fase F (2.51): paso 1/paso 2 propios de los 67 nuevos.
  'press-declinado-barra': ['Barra a la altura del pecho bajo, brazos flexionados', 'Empuja hasta extender los brazos sobre el pecho'],
  'press-inclinado-smith': ['Barra guiada a la altura del pecho alto, brazos flexionados', 'Empuja hasta extender los brazos sobre el pecho'],
  'flexiones-arquero': ['Manos muy abiertas, brazos extendidos y cuerpo recto', 'Baja hacia un brazo flexionándolo y deja el otro estirado'],
  'press-suelo-kettlebell-una-mano': ['Tumbado en el suelo, pesa rusa junto al pecho con el codo apoyado', 'Empuja hasta extender el brazo sobre el hombro'],
  'flexiones-manos-elevadas': ['Manos en un cajón o banco, brazos extendidos y cuerpo recto', 'Baja el pecho hacia el apoyo sin hundir la cadera'],
  'press-tras-nuca-barra': ['Barra tras la nuca a la altura de las orejas', 'Empuja hasta extender los brazos sobre la cabeza'],
  'press-kettlebell-una-mano': ['Pesa rusa junto al hombro, apoyada en el antebrazo', 'Empuja hasta extender el brazo sobre la cabeza'],
  'press-alterno-mancuernas-pie': ['De pie, mancuernas junto a los hombros con palmas enfrentadas', 'Empuja una mancuerna arriba mientras la otra espera en el hombro'],
  'press-hombros-polea': ['Agarres en D a la altura de los hombros, poleas bajas', 'Empuja hasta extender los brazos sobre la cabeza'],
  'press-hombros-bandas-sentado': ['Sentado sobre la banda, manos junto a los hombros', 'Empuja hasta extender los brazos sobre la cabeza'],
  'aperturas-declinadas-mancuernas': ['Brazos abiertos a los lados, codos algo flexionados', 'Junta las mancuernas sobre el pecho como abrazando'],
  'aperturas-polea-media': ['Brazos abiertos a la altura del pecho, poleas medias', 'Junta las manos al frente apretando el pecho'],
  'aperturas-tumbado-polea': ['Tumbado en banco plano, brazos abiertos a los lados', 'Junta las manos sobre el pecho con los codos algo flexionados'],
  'elevacion-frontal-bandas': ['De pie sobre la banda, asas abajo junto a los muslos', 'Eleva los brazos al frente hasta la altura de los hombros'],
  'elevaciones-laterales-sentado': ['Sentado, mancuernas a los lados del cuerpo', 'Eleva los brazos hacia los lados hasta la altura de los hombros'],
  'remo-al-cuello-barra': ['Barra junto a los muslos con agarre ancho prono', 'Tira hacia el pecho llevando los codos fuera y arriba'],
  'remo-pendlay-barra': ['Torso casi paralelo al suelo, brazos extendidos y barra apoyada en el suelo.', 'Tira hasta tocar el abdomen con la barra y vuelve a apoyarla en el suelo.'],
  'remo-alto-pecho-maquina': ['Sentado con la espalda en el respaldo y los brazos extendidos hacia las asas altas.', 'Tira de las asas hasta el pecho, juntando las escápulas.'],
  'remo-maquina': ['Sentado con el pecho apoyado en el respaldo, brazos estirados', 'Codos atrás, escápulas juntas'],
  'remo-renegado-kettlebell': ['En plancha, con ambas manos en las asas de las pesas rusas y el cuerpo en línea.', 'Rema una pesa rusa hasta el costado manteniendo la cadera quieta y alterna.'],
  'remo-banda-sentado': ['Sentado con la espalda apoyada, piernas estiradas, banda en los pies y brazos extendidos.', 'Tira de la banda hasta el abdomen llevando los codos atrás.'],
  'remo-barra-supino': ['Torso inclinado, brazos extendidos y barra agarrada con las palmas hacia arriba.', 'Tira de la barra hasta el abdomen bajo, con los codos pegados al cuerpo.'],
  'dominadas-lastradas': ['Colgado con los brazos extendidos y el disco colgando del cinturón.', 'Sube hasta pasar la barbilla por encima de la barra.'],
  'dominadas-asistidas-banda': ['Colgado con los brazos extendidos y las rodillas apoyadas en la banda.', 'Sube hasta pasar la barbilla por encima de la barra.'],
  'jalon-maquina': ['Sentado con los brazos extendidos hacia las asas altas de la máquina.', 'Tira de las asas hasta la altura del pecho.'],
  'jalon-unilateral-polea': ['De pie, con el brazo extendido hacia la polea alta y el agarre en D en una mano.', 'Tira hasta llevar la mano junto al muslo, con el codo atrás.'],
  'pullover-barra-inclinado': ['Tumbado en el banco inclinado, con la barra detrás de la cabeza y los brazos casi extendidos.', 'Lleva la barra en arco hasta dejarla sobre el pecho.'],
  'extension-muneca-barra': ['Antebrazos apoyados en el banco, palmas hacia abajo y manos caídas con la barra.', 'Extiende las muñecas levantando la barra sin despegar los antebrazos.'],
  'curl-muneca-banda': ['Sentado, antebrazo en el muslo, banda bajo el pie y muñeca extendida hacia abajo.', 'Flexiona la muñeca hacia arriba contra la tensión de la banda.'],
  'rodillo-muneca': ['De pie, brazos al frente agarrando el rodillo con el disco colgando abajo.', 'Gira las muñecas enrollando la cuerda hasta subir el disco.'],
  'sentadilla-banda': ['De pie pisando la banda, extremos a los hombros', 'Abajo: muslos paralelos, torso erguido'],
  'sentadilla-frontal-kettlebell': ['De pie, dos pesas rusas al pecho apoyadas en los antebrazos', 'Abajo profundo, codos altos y torso vertical'],
  'sentadilla-mancuernas-lados': ['De pie, mancuernas colgando a los lados', 'Abajo: cadera atrás, mancuernas junto a las tibias'],
  'pull-through-polea': ['Cadera atrás, cuerda entre las piernas', 'Erguido: extensión completa de cadera, glúteos apretados'],
  'peso-muerto-banda': ['De pie pisando la banda, extremos en las manos', 'Cadera atrás, tronco inclinado y piernas casi rectas'],
  'peso-muerto-mancuernas': ['Abajo: mancuernas en el suelo, espalda neutra', 'Erguido con las mancuernas a los lados'],
  'puente-gluteo-barra': ['Boca arriba, cadera en el suelo y barra sobre la cadera', 'Cadera arriba: rodilla, cadera y hombro en línea'],
  'bulgara-barra': ['Arriba: barra en trapecios, empeine trasero en el banco', 'Abajo sobre la pierna delantera, rodilla trasera hacia el suelo'],
  'zancada-inversa-mancuernas': ['De pie, mancuernas a los lados', 'Paso atrás abajo: rodilla trasera cerca del suelo'],
  'zancada-barra': ['De pie, barra sobre los trapecios', 'Zancada adelante abajo, tronco vertical'],
  'zancada-cruzada': ['De pie, manos juntas al pecho', 'Abajo con la pierna trasera cruzada por detrás'],
  'bulgara-banda': ['Arriba: banda bajo el pie delantero, empeine trasero en el cajón', 'Abajo sobre la pierna delantera contra la banda'],
  'extension-cuadriceps-banda': ['Sentado, rodilla flexionada y banda entre los tobillos', 'Pierna extendida al frente, aprieta el cuádriceps'],
  'sentadilla-sissy-mancuerna': ['De pie de puntillas, mancuerna al pecho y mano en el banco', 'Cuerpo inclinado atrás, rodillas flexionadas y cadera extendida'],
  'curl-nordico-asistido': ['De rodillas erguido, talones anclados y cuerpo recto', 'Cuerpo inclinado casi hasta el suelo, manos listas para asistir'],
  'curl-femoral-arrodillado-maquina': ['Arrodillado, pierna extendida y rodillo tras el tobillo', 'Talón hacia el glúteo, cadera quieta'],
  'abduccion-banda-sentado': ['Sentado, rodillas juntas con la banda por encima', 'Rodillas abiertas contra la banda, tronco erguido'],
  'patada-gluteo-banda': ['Tronco inclinado, pierna de trabajo abajo', 'Pierna extendida atrás, glúteo apretado'],
  'gemelos-banda': ['De pie pisando la banda, talones en el suelo', 'De puntillas contra la banda, lo más alto posible'],
  'gemelos-sentado-mancuernas': ['Sentado, mancuernas en las rodillas y talones abajo', 'De puntillas al máximo, pausa arriba'],
  'curl-prono-inclinado-mancuernas': ['Pecho apoyado en el banco inclinado, brazos extendidos colgando con las palmas hacia delante.', 'Flexiona los codos subiendo las mancuernas hacia los hombros y baja despacio hasta estirar.'],
  'curl-zottman-mancuernas': ['De pie con una mancuerna en cada mano, brazos extendidos y palmas hacia delante.', 'Flexiona los codos hasta arriba y gira las palmas hacia abajo antes de bajar despacio en prono.'],
  'curl-polea-alta-dos-manos': ['De pie entre las poleas altas, brazos extendidos hacia los lados a la altura de los hombros.', 'Flexiona los codos llevando las manos hacia las orejas y vuelve despacio sin bajar los codos.'],
  'curl-concentrado-banda': ['Sentado, banda pisada con el pie del mismo lado y brazo extendido con el codo apoyado en el muslo.', 'Flexiona el codo subiendo la mano hacia el hombro sin mover el brazo y baja controlando.'],
  'patada-triceps-mancuerna': ['Rodilla y mano apoyadas en el banco, tronco inclinado y codo flexionado junto al torso con la mancuerna.', 'Extiende el brazo hacia atrás hasta dejarlo recto sin mover el codo y vuelve despacio.'],
  'extension-triceps-mancuernas-tumbado': ['Tumbado en el banco con los brazos extendidos sobre el pecho y las palmas enfrentadas.', 'Flexiona los codos bajando las mancuernas junto a las sienes sin abrirlos y vuelve a extender.'],
  'extension-triceps-polea-una-mano': ['De pie frente a la polea alta, codo flexionado y pegado al cuerpo con la mano a la altura del pecho.', 'Extiende el brazo hacia abajo hasta bloquear el codo sin mover el hombro y vuelve despacio.'],
  'fondos-maquina-sentado': ['Sentado en la máquina con la espalda apoyada, codos flexionados y manos en las asas a los lados.', 'Empuja las asas hacia abajo hasta extender los brazos y vuelve despacio sin encoger los hombros.'],
  'extension-triceps-corporal-rodillas': ['De rodillas con el cuerpo inclinado, codos flexionados y manos en el suelo junto a la cabeza.', 'Extiende los codos empujando con las manos hasta dejar los brazos rectos y vuelve bajando despacio.'],
  'crunch-suelo': ['Tumbado boca arriba con las rodillas flexionadas, pies en el suelo y manos tras la cabeza.', 'Encoge el tronco despegando los hombros del suelo hacia las rodillas y baja despacio.'],
  'crunch-bicicleta': ['Tumbado con las manos tras la cabeza, un codo junto a la rodilla contraria y la otra pierna extendida.', 'Gira el tronco llevando el codo contrario a la otra rodilla mientras cambias las piernas, y sigue alternando.'],
  'giro-ruso': ['Sentado con las rodillas flexionadas y los pies en el suelo, tronco inclinado atrás y girado hacia un lado.', 'Gira el tronco hacia el lado contrario llevando las manos juntas y sigue alternando.'],
  'toque-talones-alterno': ['Tumbado con las rodillas flexionadas, pies en el suelo y brazos a los lados.', 'Despega los hombros e inclina el tronco tocando un talón y luego el otro.'],
  'jackknife-suelo': ['Tumbado boca arriba con las piernas rectas y los brazos extendidos tras la cabeza.', 'Eleva tronco y piernas a la vez en V llevando las manos hacia los pies y baja controlando.'],
  'elevacion-piernas-banco': ['Tumbado en el banco con las piernas rectas apoyadas y las manos agarradas al banco.', 'Eleva las piernas rectas hasta dejarlas verticales y baja despacio sin despegar la lumbar.'],
  'bicicleta-estatica': ['Sentado en la bicicleta con las manos en el manillar y un pie empujando el pedal hacia abajo.', 'Sigue pedaleando con la pierna contraria a ritmo constante, subiendo la resistencia en los tramos fuertes.'],
  'salto-comba': ['De pie con la comba tras el cuerpo, gira las muñecas para pasarla sobre la cabeza.', 'Salta bajo con ambos pies cuando la comba pasa bajo ellos y sigue a ritmo constante.'],
  'ergometro-esqui': ['De pie frente a la máquina con los brazos extendidos arriba agarrando las asas.', 'Tira de las asas hacia abajo y atrás flexionando la cadera y las rodillas, y vuelve arriba.'],
  // Tanda 2 mínima (2026-12-31): pasos propios solo donde el genérico
  // describía otro ejercicio o no decía nada del suyo.
  'jalon-bandas': ['De rodillas, banda anclada en alto y brazos estirados arriba', 'Tira de la banda al pecho llevando los codos a los costados'],
  'laterales-polea': ['De lado a la polea baja, brazo abajo cruzando por delante', 'Eleva el brazo hacia el lado hasta la altura del hombro'],
  'press-maquina': ['Sentado, asas a la altura del pecho y espalda apoyada', 'Empuja al frente hasta extender sin despegar la espalda'],
  'press-inclinado-maquina': ['Sentado bajo, asas a la altura del pecho alto', 'Empuja en diagonal hacia arriba hasta extender'],
  'hip-thrust': ['Espalda alta en el banco, barra sobre la cadera y cadera baja', 'Extiende la cadera apretando glúteos, barbilla recogida'],
  'hack-squat': ['Espalda y hombros apoyados en la máquina inclinada, pies en la plataforma', 'Abajo hasta muslos paralelos y empuja con todo el pie'],
  'remo-mancuerna': ['Rodilla y mano en el banco, brazo estirado con la mancuerna', 'Mancuerna a la cadera con el codo pegado'],
  'remo-polea': ['Sentado sin apoyo, espalda recta y brazos estirados hacia la polea', 'Agarre al abdomen llevando los codos atrás'],
  'flexiones-diamante': ['Manos juntas bajo el pecho, cuerpo recto y brazos extendidos', 'Baja con los codos pegados al cuerpo'],
  'zancada-atras': ['De pie, pies a la anchura de la cadera', 'Paso atrás: rodilla trasera cerca del suelo, tronco vertical'],
  'superman': ['Boca abajo, brazos extendidos al frente en Y', 'Eleva pecho y brazos apretando la espalda'],
  'press-hombro-bandas': ['De pie pisando la banda, extremos junto a los hombros', 'Empuja hasta extender los brazos sobre la cabeza'],
  'press-hombro-maquina': ['Sentado, asas a la altura de los hombros', 'Empuja hacia arriba hasta extender y baja controlando'],
  'curl-bandas': ['De pie pisando la banda, brazos estirados y codos pegados', 'Flexiona alternando brazos sin mover los codos'],
  'sentadilla-goblet': ['Mancuerna vertical pegada al pecho, de pie', 'Abajo entre las piernas, torso erguido y codos por dentro de las rodillas'],
  'sentadilla-goblet-kb': ['Pesa rusa por las asas a la altura del pecho, de pie', 'Abajo profundo con el pecho alto y sube empujando el suelo'],
  'sentadilla-peso': ['De pie, brazos a los lados', 'Abajo lo más profundo que puedas, brazos al frente, espalda recta y talones en el suelo'],
  'prensa-horizontal': ['Sentado, pies en el centro de la plataforma, rodillas a 90°', 'Empuja sin bloquear las rodillas'],
  // Tanda 4 resto MAL (auditoría 228, 2027-01-01): pasos propios donde
  // el genérico describía otra postura que la del medio propio.
  'fondos-banco': ['Manos en el borde del banco, brazos extendidos y piernas extendidas', 'Baja flexionando los codos hacia atrás'],
  'curl-mancuernas': ['Brazos estirados, palmas hacia arriba y codos pegados', 'Flexiona los dos brazos a la vez sin mover los codos'],
  'face-pull': ['De pie, brazos al frente con la cuerda a la altura de la cara', 'Tira hacia la frente, codos altos'],
  'curl-femoral-fitball': ['Boca arriba, cadera arriba y talones sobre el balón con las piernas estiradas', 'Rueda el balón hacia ti flexionando las rodillas sin bajar la cadera'],
  'gemelos-pie': ['Pie plano en el escalón', 'De puntillas, lo más alto posible'],
  // Tanda 7 máquinas+polea (auditoría 656, 2027-01-02): pasos propios
  // donde el texto genérico contradecía el medio inicio/fin auditado.
  // Sin tocar medios: en los invertidos de multipower el paso 1 es la
  // posición extendida de la imagen de inicio y el paso 2 la flexionada.
  'press-cerrado-en-multipower': ['Tumbado, brazos extendidos con agarre estrecho sobre el pecho', 'Baja la barra al pecho con los codos pegados y vuelve a extender'],
  'extension-de-triceps-con-peso-corporal-en-multipower': ['Inclinado con las manos en la barra y los brazos extendidos', 'Flexiona los codos acercando la cabeza a la barra y vuelve a extender'],
  'extension-de-triceps-tumbado-en-multipower-con-agarre-estrecho': ['Tumbado, brazos extendidos con agarre estrecho sobre el pecho', 'Baja la barra hacia la frente flexionando solo los codos y vuelve a extender'],
  'curl-femoral-en-maquina-de-palanca-de-pie': ['De pie, una pierna apoyada en el suelo y la otra extendida en la palanca', 'Talón de la pierna que trabaja hacia el glúteo y vuelta despacio; luego cambia de pierna'],
  'elevacion-de-gemelos-tumbado-en-prensa-horizontal': ['Sentado reclinado en la prensa horizontal, pies en la plataforma y talones abajo', 'Empuja con las puntas lo más alto posible y pausa'],
  'remo-escapular-en-maquina-con-pecho-apoyado': ['Pecho apoyado, brazos estirados y escápulas sueltas', 'Junta las escápulas sin flexionar los codos y vuelve despacio'],
  'prensa-de-piernas-a-una-pierna': ['Sentado, un pie en el centro de la plataforma y rodilla a 90°', 'Empuja con esa pierna sin bloquear la rodilla; luego cambia de pierna'],
  'prensa-de-piernas-con-pies-bajos': ['Sentado, pies bajos en la plataforma y rodillas a 90°', 'Empuja sin bloquear las rodillas ni despegar la zona lumbar'],
  'extension-inversa-de-cadera-en-multipower': ['Boca abajo en el banco, piernas abajo flexionadas bajo la barra', 'Extiende la cadera empujando la barra arriba apretando glúteos'],
  'extension-inversa-de-cadera-en-maquina': ['Boca abajo en la máquina, piernas abajo flexionadas', 'Extiende la cadera hacia atrás apretando glúteos y baja despacio'],
  'extension-de-cadera-en-maquina-de-pie': ['De pie, pierna que trabaja adelantada en la plataforma', 'Empuja la plataforma atrás hasta extender la cadera y vuelve despacio'],
  'extension-de-cadera-de-rodillas-en-multipower': ['De rodillas bajo la barra, cadera flexionada', 'Extiende la cadera hasta quedar erguido de rodillas apretando glúteos'],
  'extension-de-cadera-en-maquina-a-una-pierna-de-pie': ['De pie a una pierna, la que trabaja adelantada en la plataforma', 'Empuja atrás hasta extender la cadera sin girar la pelvis; luego cambia de pierna'],
  'hip-thrust-a-una-pierna-en-maquina': ['Sentado reclinado en la máquina, un pie en la plataforma y cadera baja', 'Extiende la cadera a una pierna apretando el glúteo; luego cambia de pierna'],
  'press-de-pecho-en-polea-baja-hacia-arriba': ['De pie, manos abajo junto a la cadera y codos flexionados', 'Empuja hacia arriba y al frente hasta extender los brazos'],
  'aperturas-en-polea-alta-a-una-mano': ['De lado a la polea alta, brazo abierto arriba con el codo algo flexionado', 'Lleva la mano en arco hasta el frente del abdomen apretando el pecho; luego cambia de brazo'],
  'retraccion-escapular-en-polea-sentado': ['Sentado, brazos estirados hacia la polea y escápulas sueltas', 'Junta las escápulas sin flexionar los codos y vuelve despacio'],
  'rotacion-interna-en-polea-a-una-mano': ['Codo pegado al cuerpo, antebrazo girado hacia fuera', 'Gira el antebrazo hacia dentro sin mover el codo; luego cambia de brazo'],
  'curl-en-polea-alta-a-una-mano': ['Brazo extendido hacia la polea alta, codo a la altura del hombro', 'Flexiona el codo llevando la mano hacia la oreja sin bajar el codo; luego cambia de brazo'],
  'curl-en-polea-alta-alterno': ['Brazos extendidos hacia las poleas altas, codos a la altura de los hombros', 'Flexiona un codo llevando la mano hacia la oreja y alterna sin bajar los codos'],
  'extension-de-triceps-sobre-la-cabeza-en-polea-baja': ['De espaldas a la polea baja, codos flexionados junto a la cabeza', 'Extiende los brazos sobre la cabeza sin abrir los codos'],
  'extension-de-triceps-en-polea-tras-la-nuca-a-una-mano': ['Codo flexionado tras la nuca, mano tras la cabeza', 'Extiende el brazo sobre la cabeza sin mover el codo; luego cambia de brazo'],
  'patada-lateral-de-gluteo-en-polea-baja': ['De pie de lado a la polea baja, pierna que trabaja abajo', 'Abre la pierna hacia el lado sin girar la pelvis; luego cambia de pierna'],
  'abduccion-de-cadera-en-polea-sentado': ['Sentado, pierna que trabaja cerca de la otra con la tobillera puesta', 'Abre esa pierna hacia el lado contra la polea y vuelve despacio; luego cambia de pierna'],
  'rodillo-de-muneca-en-polea': ['De pie, brazos al frente agarrando el rodillo de muñeca', 'Enrolla girando las muñecas sin mover los brazos y desenrolla despacio'],
  'hip-thrust-en-polea': ['Espalda alta en el banco, pies en el suelo y cadera baja', 'Extiende la cadera apretando glúteos: rodilla, cadera y hombro en línea'],
  'elevacion-tibial-anterior-en-polea-sentado': ['Sentado, un pie con el cable y el otro apoyado en el suelo, punta alejada', 'Tira de la punta hacia ti y vuelve despacio; luego cambia de pie'],
  'elevacion-tibial-anterior-en-polea-de-pie': ['De pie, un pie con el cable y el otro apoyado en el suelo, punta alejada', 'Tira de la punta hacia ti y vuelve despacio; luego cambia de pie'],
  'elevacion-frontal-en-polea-a-una-mano': ['De espaldas a la polea baja, brazo abajo junto al muslo', 'Eleva el brazo al frente hasta la altura del hombro; luego cambia de brazo'],
  'extension-de-cadera-en-polea-a-una-pierna-inclinado': ['Tronco inclinado, pierna que trabaja abajo con la tobillera', 'Empuja la pierna atrás hasta extender la cadera sin arquear la lumbar; luego cambia de pierna'],
  // Tanda 7 barra y barra Z 7C-1 (auditoría 656, 2027-01-02): pasos
  // propios donde el texto genérico contradecía el medio inicio/fin
  // auditado. Sin tocar medios: en los 8 invertidos el paso 1 es la
  // posición de la imagen de inicio y el paso 2 la de fin; las pausas
  // se dicen donde tocan y el hexagonal se describe como la sentadilla
  // que su patrón registra, no como bisagra de rodillas casi fijas.
  'tiron-parcial-con-barra-desde-soportes': ['Inclinado agarrando la barra en los soportes, espalda recta', 'Tira hasta quedar de pie erguido apretando glúteos y vuelve a los soportes'],
  'press-cerrado-con-barra-z': ['Tumbado, brazos extendidos con agarre estrecho en la barra Z sobre el pecho', 'Baja la barra Z al pecho con los codos pegados y vuelve a extender'],
  'press-de-suelo-con-agarre-estrecho-con-barra': ['Tumbado en el suelo, brazos extendidos con agarre estrecho sobre el pecho', 'Baja la barra al pecho con los codos pegados y vuelve a extender'],
  'press-jm-con-barra-libre': ['Tumbado, brazos extendidos con agarre estrecho sobre el pecho', 'Baja la barra hacia la garganta flexionando los codos y vuelve a extender'],
  'peso-muerto-con-barra-hexagonal': ['Abajo entre las piernas, agarrando la barra hexagonal con rodillas y cadera flexionadas', 'Empuja el suelo extendiendo rodillas y cadera hasta quedar de pie dentro de la barra hexagonal; baja flexionando rodillas y cadera'],
  'peso-muerto-con-barra-desde-bloques': ['Inclinado agarrando la barra sobre los bloques, espalda recta', 'Tira hasta quedar de pie erguido apretando glúteos y baja la barra a los bloques'],
  'peso-muerto-con-barra-y-deficit': ['Abajo sobre la plataforma de déficit, agarrando la barra con la espalda recta', 'Tira hasta quedar de pie erguido apretando glúteos y baja controlando'],
  'peso-muerto-con-barra-anclada': ['Inclinado agarrando el extremo de la barra anclada con una mano, espalda recta', 'Tira hasta quedar de pie erguido apretando glúteos y baja despacio; luego cambia de mano'],
  'press-de-banca-con-barra-y-pausa-en-el-pecho': ['Barra apoyada en el pecho, pausa sin rebotar', 'Empuja desde la pausa hasta extender los brazos'],
  'press-militar-con-barra-y-pausa': ['Barra a la altura de los hombros, pausa sin impulso de piernas', 'Empuja desde la pausa hasta extender los brazos sobre la cabeza'],
  'sentadilla-con-barra-y-pausa-abajo': ['De pie, barra sobre la espalda y peso sobre todo el pie', 'Abajo con muslos paralelos, pausa abajo sin rebotar y sube empujando el suelo'],
  'peso-muerto-rumano-con-barra-y-pausa-bajo-la-rodilla': ['Erguido, barra pegada a los muslos y cadera lista para ir atrás', 'Cadera atrás hasta la barra bajo la rodilla, pausa ahí y vuelve erguido apretando glúteos'],
  'press-con-barra-anclada-a-dos-manos-de-pie-para-pecho': ['De pie, extremo de la barra anclada al pecho agarrado a dos manos', 'Empuja con los dos brazos hasta extenderlos al frente y vuelve al pecho'],
  'press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho': ['Arrodillado, extremo de la barra anclada al pecho agarrado a dos manos', 'Empuja con los dos brazos hasta extenderlos al frente y vuelve al pecho'],
  'press-tras-nuca-sentado-con-barra': ['Sentado, barra tras la nuca a la altura de las orejas', 'Empuja hasta extender los brazos sobre la cabeza y baja tras la nuca controlando'],
  'curl-de-biceps-con-barra-y-agarre-ancho': ['Brazos estirados con agarre ancho, codos fuera del cuerpo', 'Flexiona sin mover los codos de su sitio, fuera del cuerpo'],
  'curl-arana-con-barra-z': ['Pecho apoyado en el banco inclinado, brazos colgando libres por delante del banco', 'Flexiona la barra Z hacia los hombros sin adelantar los codos que cuelgan'],
  'curl-arrastrado-con-barra': ['Brazos estirados, barra pegada a los muslos', 'Arrastra la barra pegada al cuerpo llevando los codos atrás y baja despacio'],
  'extension-de-triceps-sobre-la-cabeza-con-barra-z-sentado': ['Sentado, codos flexionados arriba junto a la cabeza con la barra Z tras la cabeza', 'Extiende los brazos sobre la cabeza sin abrir los codos de junto a la cabeza'],
  'extension-de-triceps-con-peso-corporal-en-barra-baja': ['Inclinado con las manos en la barra baja, codos flexionados y cabeza bajo la barra', 'Extiende los codos empujando la barra baja hasta dejar los brazos rectos y vuelve despacio'],
  'sentadilla-sobre-la-cabeza-con-barra': ['De pie, barra sobre la cabeza con los brazos extendidos y abdomen apretado', 'Baja en sentadilla sin doblar los codos ni perder la barra sobre la cabeza; si se va, suéltala y apártate'],
  'sentadilla-con-barra-y-talones-elevados': ['De pie, talones apoyados en la cuña y peso en el antepié', 'Abajo con el peso en el antepié y los talones en la cuña, torso erguido'],
  'sentadilla-dividida-con-barra': ['Ya en posición dividida, un pie delante y otro atrás con la barra en la espalda', 'Baja en vertical hasta la rodilla trasera cerca del suelo y sube sin juntar los pies'],
  'sentadilla-dividida-con-pie-delantero-elevado-con-barra': ['Ya en posición dividida, pie delantero elevado en la plataforma y barra en la espalda', 'Baja en vertical hasta la rodilla trasera cerca del suelo y sube sin bajar el pie delantero'],
  'buenos-dias-sentado-con-barra': ['Sentado en el banco, barra sobre la espalda y tronco erguido', 'Inclínate sentado llevando el tronco al frente con la espalda recta y vuelve erguido'],
  'buenos-dias-con-barra-anclada': ['De pie, extremo de la barra anclada agarrado al pecho con las dos manos', 'Cadera atrás inclinando el tronco con el extremo al pecho y vuelve erguido apretando glúteos'],
  'hip-thrust-con-barra-anclada': ['Espalda alta en el banco, extremo de la barra anclada sobre la cadera y cadera baja', 'Extiende la cadera apretando glúteos: rodilla, cadera y hombro en línea'],  // Tanda 7 mancuernas 7D-1 (auditoría 656, 2027-01-02): pasos propios
  // donde el genérico contradecía el medio auditado. Sin tocar medios:
  // en los 3 invertidos el paso 1 es la imagen de inicio y el 2 la de fin;
  // alternos, pausa y sujeciones se dicen, y la sujeción lateral ya no es
  // press Pallof (su medio grave se regenera en 7D-2).
  'pullover-con-mancuerna-en-banco-inclinado': ["Tumbado en banco inclinado, mancuerna a dos manos sobre el pecho con brazos casi rectos", "Baja en arco tras la cabeza hasta el estiramiento y vuelve sobre el pecho apretando la espalda"],
  'curl-excentrico-a-una-mano-asistido-con-mancuerna': ["Codo flexionado arriba, la otra mano asiste para subir la mancuerna", "Baja despacio solo con ese brazo hasta estirarlo; la otra mano vuelve a asistir la subida"],
  'press-jm-con-mancuernas': ["Tumbado, brazos extendidos con agarre estrecho sobre el pecho", "Baja las mancuernas hacia la garganta flexionando los codos y vuelve a extender"],
  'press-de-banca-alterno-con-mancuernas': ["Tumbado, una mancuerna arriba con el brazo extendido y la otra junto al pecho", "Empuja la de abajo y baja la de arriba, alterna sin parar"],
  'press-inclinado-alterno-con-mancuernas': ["En banco inclinado, una mancuerna arriba y la otra junto al pecho", "Empuja la de abajo y baja la de arriba, alterna sin parar"],
  'elevaciones-frontales-alternas-con-mancuernas': ["De pie, mancuernas abajo junto a los muslos", "Eleva un brazo al frente hasta el hombro y alterna con el otro"],
  'curl-de-biceps-alterno-con-mancuernas-de-pie': ["De pie, brazos estirados y codos pegados", "Flexiona un brazo y alterna con el otro sin mover los codos"],
  'curl-de-biceps-sentado-alterno-con-mancuernas': ["Sentado, brazos estirados y codos pegados", "Flexiona un brazo y alterna con el otro sin mover los codos"],
  'curl-martillo-alterno-con-mancuernas': ["De pie, agarre martillo con palmas enfrentadas y brazos estirados", "Flexiona un brazo en martillo y alterna con el otro"],
  'curl-martillo-cruzado-al-pecho-con-mancuernas': ["De pie, agarre martillo con palmas enfrentadas y brazos estirados", "Cruza una mancuerna al pecho contrario y alterna con la otra"],
  'peso-muerto-rumano-con-mancuernas-y-pausa-bajo-la-rodilla': ["Erguido, mancuernas pegadas a los muslos", "Cadera atrás hasta las mancuernas bajo la rodilla, pausa ahí y vuelve erguido"],
  'peso-muerto-rumano-isometrico-a-una-pierna-con-mancuerna': ["De pie a una pierna, mancuerna en la mano contraria", "Inclínate en bisagra y aguanta la posición sin moverte; luego cambia de pierna"],
  'sujecion-de-puntillas-con-mancuerna-a-una-pierna': ["De pie a una pierna con la mancuerna, ya de puntillas", "Aguanta de puntillas sin bajar el talón; luego cambia de pierna"],
  'press-con-mancuernas-juntas-en-banco-inclinado': ["En banco inclinado, mancuernas juntas sobre el pecho", "Empuja manteniendo las mancuernas juntas arriba y baja sin separarlas"],
  'press-cruzado-tumbado-a-una-mano-con-mancuerna': ["Tumbado, mancuerna junto al pecho del lado que trabaja", "Empuja cruzando el brazo sobre el pecho hacia el lado contrario; luego cambia de brazo"],
  'elevaciones-laterales-con-recorrido-parcial-con-mancuernas': ["De pie, mancuernas a los lados", "Eleva solo en recorrido parcial, hasta unos 45 grados, y baja despacio"],
  'elevacion-frontal-con-pecho-apoyado-con-mancuernas': ["Pecho apoyado en el banco inclinado, brazos colgando", "Eleva al frente solo hasta la altura de los hombros y baja despacio"],
  'press-cubano-con-mancuernas': ["De pie, codos altos y antebrazos colgando como en remo al cuello", "Gira los antebrazos arriba y empuja sobre la cabeza; baja al revés"],
  'curl-inclinado-a-una-mano-con-mancuerna': ["En banco inclinado, brazo colgando tras el tronco con la mancuerna", "Flexiona sin adelantar el codo que cuelga; luego cambia de brazo"],
  'curl-predicador-a-una-mano-con-mancuerna': ["Brazo apoyado en la almohadilla predicador, codo apoyado y brazo estirado", "Flexiona sin despegar el codo de la almohadilla; luego cambia de brazo"],
  'curl-arana-a-una-mano-con-mancuerna': ["Pecho apoyado en el banco inclinado, brazo colgando libre por delante", "Flexiona sin adelantar el codo que cuelga; luego cambia de brazo"],
  'curl-martillo-inclinado-con-mancuernas': ["En banco inclinado, brazos colgando tras el tronco en agarre martillo", "Flexiona en martillo sin adelantar los codos que cuelgan"],
  'curl-zottman-sentado-con-mancuernas': ["Sentado, brazos estirados con palmas hacia delante", "Sube girando a palmas arriba, gira las muñecas a palmas abajo y baja despacio"],
  'curl-zottman-a-una-mano-con-mancuerna': ["Brazo estirado con la palma hacia delante", "Sube, gira la muñeca a palma abajo y baja despacio; luego cambia de brazo"],
  'curl-de-biceps-con-mancuernas-y-rotacion-de-muneca': ["Brazos estirados en agarre neutro, palmas enfrentadas", "Flexiona girando las muñecas hasta palmas arriba y baja deshaciendo el giro"],
  'curl-arrastrado-con-mancuernas': ["Brazos estirados, mancuernas pegadas a los muslos", "Arrastra las mancuernas pegadas al cuerpo llevando los codos atrás y baja despacio"],
  'extension-de-triceps-sobre-la-cabeza-con-mancuerna-a-dos-manos': ["Mancuerna a dos manos tras la cabeza, codos flexionados arriba junto a la cabeza", "Extiende los brazos sobre la cabeza sin abrir los codos"],
  'extension-de-triceps-tumbado-a-una-mano-cruzada-con-mancuerna': ["Tumbado, codo flexionado arriba junto a la cabeza con la mancuerna", "Extiende cruzando la mano hacia el hombro contrario; luego cambia de brazo"],
  'press-tate-con-mancuernas': ["Tumbado, mancuernas juntas sobre el pecho con los codos fuera", "Extiende los antebrazos sin cerrar los codos y vuelve a las mancuernas juntas"],
  'sentadilla-sobre-la-cabeza-con-mancuerna-a-una-mano': ["De pie, mancuerna sobre la cabeza con el brazo extendido", "Baja en sentadilla sin doblar el codo ni perder la mancuerna sobre la cabeza; luego cambia de brazo"],
  'sentadilla-con-mancuerna-al-pecho-y-talones-elevados': ["De pie, mancuerna al pecho y talones apoyados en la cuña, peso en el antepié", "Abajo con el peso en el antepié y los talones en la cuña, torso erguido"],
  'sentadilla-dividida-con-mancuernas': ["Ya en posición dividida, un pie delante y otro atrás con mancuernas a los lados", "Baja en vertical hasta la rodilla trasera cerca del suelo y sube sin juntar los pies"],
  'sentadilla-dividida-con-pie-delantero-elevado-con-mancuernas': ["Ya en posición dividida, pie delantero elevado en la plataforma y mancuernas a los lados", "Baja en vertical hasta la rodilla trasera cerca del suelo y sube sin bajar el pie delantero"],
  'sentadilla-bulgara-inclinado-adelante-con-mancuernas': ["Ya en posición búlgara, pie trasero elevado y tronco inclinado adelante", "Baja en vertical manteniendo el tronco inclinado adelante y sube sin juntar los pies"],
  'sentadilla-dividida-inclinado-adelante-con-mancuernas': ["Ya en posición dividida, tronco inclinado adelante y mancuernas a los lados", "Baja en vertical manteniendo el tronco inclinado adelante y sube sin juntar los pies"],
  'zancada-con-pie-delantero-elevado-con-mancuernas': ["De pie frente a la plataforma, mancuernas a los lados", "Paso adelante sobre la plataforma, baja hasta la rodilla trasera cerca del suelo y vuelve"],
  'sentadilla-a-una-pierna-con-mancuerna': ["De pie a una pierna, pierna libre extendida al frente y mancuerna al pecho", "Baja a una pierna con la libre al frente y sube empujando solo con esa pierna"],
  'sentadilla-con-salto-con-mancuernas': ["Abajo en sentadilla con las mancuernas a los lados", "Salta hasta quedar en el aire y aterriza suave flexionando las rodillas"],
  'buenos-dias-con-mancuernas': ["Erguido, mancuernas agarradas al pecho", "Cadera atrás inclinando el tronco con las mancuernas al pecho y vuelve erguido"],
  'puente-rana-con-mancuerna': ["Tumbado, plantas de los pies juntas y mancuerna sobre la cadera", "Sube la cadera apretando glúteos con las plantas juntas y baja despacio"],
  'zancada-inversa-inclinado-adelante-con-mancuernas': ["De pie, tronco inclinado adelante y mancuernas a los lados", "Paso atrás manteniendo el tronco inclinado adelante, rodilla trasera cerca del suelo y vuelve"],
  'zancada-caminando-inclinado-adelante-con-mancuernas': ["De pie, tronco inclinado adelante y mancuernas a los lados", "Avanza en zancadas manteniendo el tronco inclinado adelante, alterna piernas"],
  'subida-al-cajon-inclinado-adelante-con-mancuernas': ["De pie frente al cajón, tronco inclinado adelante y mancuernas a los lados", "Sube al cajón inclinado adelante empujando con la pierna de arriba y baja controlando"],
  'zancada-lateral-inclinado-adelante-con-mancuerna': ["De pie, mancuerna a dos manos y tronco listo para inclinarse adelante", "Paso lateral inclinado adelante con la otra pierna recta y vuelve al centro"],
  'zancada-lateral-profunda-con-mancuerna-para-aductores': ["De pie con pies anchos, mancuerna a dos manos", "Baja de lado en zancada lateral profunda llevando la mancuerna hacia el suelo y vuelve"],
  'elevacion-de-soleo-de-pie-con-rodillas-flexionadas-con-mancuernas': ["De pie con las rodillas flexionadas, mancuernas a los lados y talones abajo", "Sube de puntillas sin estirar las rodillas flexionadas y baja despacio"],
  'lenador-con-mancuerna': ["Mancuerna arriba a un lado, tronco girado hacia ese lado", "Baja la mancuerna en diagonal hacia la cadera contraria girando el tronco y vuelve"],
  'brazo-y-pierna-contrarios-boca-arriba-con-mancuerna': ["Boca arriba, brazo con mancuerna arriba y pierna contraria flexionada", "Baja el brazo con mancuerna tras la cabeza extendiendo la pierna contraria y alterna"],
  'sujecion-lateral-con-mancuerna-de-pie': ["De pie, mancuerna agarrada a un lado como una maleta", "Aguanta de pie sin inclinarte hacia la mancuerna; luego cambia de mano"],
  'hip-thrust-a-una-pierna-con-mancuerna': ["Espalda alta en el banco, un pie en el suelo, mancuerna sobre la cadera y cadera baja", "Extiende la cadera a una pierna apretando el glúteo; luego cambia de pierna"],
  // Tanda 7 banda 7E-1 (auditoría 656, 2027-01-02): pasos propios
  // donde el genérico contradecía el medio auditado. Sin tocar medios:
  // invertidos 46/69 en el orden de la imagen, 53 con la cadera en el
  // suelo y 56 ya arriba como enseñan inicio/fin; plural a una mano o
  // pierna, tríceps sobre la cabeza y variantes dichas.
  'press-de-pecho-con-banda-a-una-mano-de-pie': ["De pie, mano a la altura del pecho con la banda y codo flexionado", "Empuja con ese brazo hasta extenderlo sin girar el tronco; luego cambia de brazo"],
  'press-de-pecho-inclinado-con-banda': ["De pie, manos junto al pecho con la banda anclada abajo", "Empuja inclinado hacia arriba hasta extender los brazos"],
  'aperturas-con-banda-a-una-mano-de-pie': ["De pie, brazo abierto a un lado con la banda y codo algo flexionado", "Lleva esa mano en arco al frente apretando el pecho; luego cambia de brazo"],
  'flexiones-a-una-mano-asistidas-con-banda': ["Una mano en el suelo, la otra tras la espalda y la banda asistiendo el pecho", "Baja con un brazo hasta el pecho casi al suelo y empuja; luego cambia de brazo"],
  'jalon-con-banda-a-una-mano-arrodillado': ["Arrodillado, brazo estirado hacia arriba agarrando la banda", "Tira con ese brazo llevando el codo abajo y atrás; luego cambia de brazo"],
  'remo-inclinado-con-banda-a-dos-manos': ["Tronco inclinado, banda bajo los pies y brazos estirados", "Rema llevando los codos atrás sin enderezar el tronco inclinado"],
  'extension-lumbar-con-banda-de-pie': ["De pie, banda tras el cuello y tronco inclinado desde la cadera", "Extiende la cadera hasta quedar erguido de pie y baja despacio"],
  'press-de-hombros-con-banda-a-una-mano': ["Banda bajo el pie, mano a la altura del hombro", "Empuja con ese brazo hasta extenderlo sobre la cabeza; luego cambia de brazo"],
  'elevacion-lateral-con-banda-a-una-mano': ["Brazo a un lado agarrando la banda, codo algo flexionado", "Eleva ese brazo al lado hasta la altura del hombro; luego cambia de brazo"],
  'pajaros-inclinado-con-banda': ["Tronco inclinado, brazos colgando con la banda", "Abre los brazos a los lados juntando las escápulas sin enderezarte"],
  'aperturas-posteriores-con-banda-a-una-mano': ["Brazo al frente agarrando la banda, codo algo flexionado", "Abre ese brazo atrás juntando la escápula; luego cambia de brazo"],
  'tiron-a-la-cara-con-banda': ["Brazos al frente agarrando la banda a la altura de la cara", "Tira hacia la cara con los codos altos y las escápulas juntas"],
  'elevacion-en-y-con-banda': ["Brazos abajo agarrando la banda, pulgares arriba", "Eleva los brazos en Y sobre la cabeza y baja despacio"],
  'curl-predicador-con-banda': ["Brazos apoyados en el pupitre predicador, codos apoyados y brazos estirados", "Flexiona sin despegar los codos del pupitre predicador"],
  'curl-de-biceps-sentado-con-banda-a-dos-manos': ["Sentado, brazos estirados con la banda y codos pegados", "Flexiona sentado sin mover los codos"],
  'curl-de-biceps-con-banda-tras-la-espalda': ["Banda tras la espalda, brazos estirados y codos algo atrás", "Flexiona llevando las manos arriba sin adelantar los codos"],
  'curl-martillo-con-banda': ["Agarre martillo con palmas enfrentadas, brazos estirados", "Flexiona en martillo sin girar las muñecas ni mover los codos"],
  'curl-con-banda-a-una-mano-arrodillado': ["Arrodillado, brazo estirado con la banda y codo pegado", "Flexiona con ese brazo sin mover el codo; luego cambia de brazo"],
  'curl-de-biceps-arrodillado-con-banda-a-dos-manos': ["Arrodillado, brazos estirados con la banda y codos pegados", "Flexiona arrodillado sin mover los codos"],
  'extension-de-triceps-sobre-la-cabeza-con-banda': ["Codos flexionados arriba junto a la cabeza, manos tras la cabeza con la banda", "Extiende los brazos sobre la cabeza sin abrir los codos"],
  'patada-de-triceps-con-banda-a-una-mano': ["Tronco inclinado, codo pegado y antebrazo flexionado con la banda", "Extiende ese brazo atrás sin mover el codo; luego cambia de brazo"],
  'extension-de-triceps-con-banda-a-una-mano-de-pie': ["De pie, codo flexionado arriba junto a la cabeza con la banda", "Extiende ese brazo sobre la cabeza sin mover el codo; luego cambia de brazo"],
  'extension-de-triceps-inclinado-con-banda-a-dos-manos': ["Tronco inclinado, codos pegados y antebrazos flexionados con la banda", "Extiende los dos brazos atrás sin mover los codos"],
  'extension-de-triceps-con-banda-sobre-la-cabeza-a-una-mano': ["Codo flexionado arriba junto a la cabeza, mano tras la cabeza con la banda", "Extiende ese brazo sobre la cabeza sin abrir el codo; luego cambia de brazo"],
  'sentadilla-frontal-con-banda': ["De pie, banda frontal al pecho y peso sobre todo el pie", "Abajo con la banda al pecho, muslos paralelos y espalda neutra"],
  'sentadilla-con-banda-y-talones-elevados': ["De pie, talones apoyados en la cuña y peso en el antepié con la banda", "Abajo con el peso en el antepié y los talones en la cuña, torso erguido"],
  'sentadilla-dividida-con-banda': ["Ya en posición dividida, un pie delante y otro atrás con la banda", "Baja en vertical hasta la rodilla trasera cerca del suelo y sube sin juntar los pies"],
  'sentadilla-a-una-pierna-asistida-con-banda': ["De pie a una pierna, banda asistiendo y pierna libre al frente", "Baja a una pierna ayudándote con la banda y sube empujando con esa pierna"],
  'extension-de-cuadriceps-con-banda-a-una-pierna': ["Sentado, una rodilla a 90° con la banda en ese tobillo", "Extiende esa pierna y aprieta arriba; luego cambia de pierna"],
  'peso-muerto-rumano-con-banda-a-una-pierna': ["De pie a una pierna, banda en la mano contraria", "Cadera atrás a una pierna con la espalda recta y vuelve; luego cambia de pierna"],
  'buenos-dias-con-banda': ["Erguido, banda tras el cuello y pies sobre la banda", "Cadera atrás inclinando el tronco con la banda tras el cuello y vuelve erguido"],
  'peso-muerto-a-una-pierna-con-banda': ["Ya en bisagra a una pierna, pierna libre atrás y banda en la mano contraria", "Vuelve erguido a una pierna apretando el glúteo y baja despacio; luego cambia de pierna"],
  'peso-muerto-con-banda-desde-el-suelo': ["Abajo agarrando la banda desde el suelo, espalda recta y cadera atrás", "Tira hasta quedar de pie erguido apretando glúteos y baja la banda al suelo"],
  'curl-femoral-con-banda-de-pie': ["De pie, una pierna apoyada y la otra extendida con la banda en el tobillo", "Talón de la pierna que trabaja hacia el glúteo y vuelta despacio; luego cambia de pierna"],
  'curl-femoral-tumbado-con-banda-a-una-pierna': ["Tumbado, una pierna estirada con la banda y la otra apoyada", "Talón de esa pierna hacia el glúteo y vuelta despacio; luego cambia de pierna"],
  'curl-femoral-arrodillado-con-banda-a-una-pierna': ["Arrodillado con apoyo, una pierna estirada atrás con la banda", "Talón de esa pierna hacia el glúteo sin mover la cadera; luego cambia de pierna"],
  'curl-femoral-sentado-con-banda': ["Sentado, piernas estiradas con la banda en los tobillos", "Talones hacia los glúteos sentado y vuelta despacio"],
  'deslizamiento-de-talones-con-banda': ["Boca arriba, cadera en el suelo y talones lejos con la banda", "Desliza los talones hacia ti flexionando las rodillas y vuelve alejándolos despacio"],
  'hip-thrust-con-banda': ["Espalda alta en el banco, pies en el suelo, banda sobre la cadera y cadera baja", "Extiende la cadera apretando glúteos: rodilla, cadera y hombro en línea"],
  'puente-de-gluteo-a-una-pierna-con-banda': ["Ya con la cadera arriba, una pierna extendida y la otra apoyada con la banda", "Baja la cadera a una pierna sin tocar el suelo y vuelve arriba; luego cambia de pierna"],
  'extension-de-cadera-en-banco-romano-con-banda': ["En el banco romano, tronco inclinado y banda en la espalda", "Extiende la cadera hasta alinear el tronco apretando glúteos y baja despacio"],
  'extension-de-cadera-con-banda-de-pie': ["De pie, piernas juntas con la banda en un tobillo", "Empuja esa pierna atrás hasta extender la cadera sin girar la pelvis; luego cambia de pierna"],
  'patada-de-gluteo-en-cuadrupedia-con-banda': ["En cuadrupedia, banda tras la rodilla que trabaja y espalda neutra", "Empuja esa pierna atrás y arriba apretando el glúteo; luego cambia de pierna"],
  'abduccion-de-cadera-con-banda-de-pie': ["De pie, piernas juntas con la banda en los tobillos", "Abre una pierna al lado sin girar la pelvis y vuelve; luego cambia de pierna"],
  'abduccion-de-cadera-tumbado-de-lado-con-banda': ["Tumbado de lado, piernas juntas con la banda en las rodillas", "Abre la pierna de arriba sin girar la pelvis y baja despacio; luego cambia de lado"],
  'almeja-con-banda-tumbado-de-lado': ["Tumbado de lado, rodillas flexionadas, pies juntos y banda en las rodillas", "Abre la rodilla de arriba como una almeja sin separar los pies; luego cambia de lado"],
  'abduccion-en-puente-de-gluteo-con-banda': ["Ya en puente con la cadera arriba, rodillas juntas con la banda", "Abre las rodillas contra la banda sin bajar la cadera y vuelve despacio"],
  'sentadilla-con-banda-en-las-rodillas': ["De pie, banda en las rodillas y peso sobre todo el pie", "Abajo empujando las rodillas contra la banda, muslos paralelos"],
  'sentadilla-sumo-con-banda-en-las-rodillas': ["De pie en sumo, pies anchos y banda en las rodillas", "Abajo en sumo empujando las rodillas contra la banda y sube apretando glúteos"],
  'peso-muerto-sumo-con-banda-para-gluteos': ["Abajo en sumo agarrando la banda, pies anchos y espalda recta", "Tira hasta quedar de pie erguido apretando glúteos y baja en sumo controlando"],
  'sentadilla-bulgara-con-banda-inclinado-adelante': ["Ya en posición búlgara, pie trasero elevado, tronco inclinado adelante y banda bajo el pie delantero", "Baja en vertical manteniendo el tronco inclinado adelante y sube sin juntar los pies"],
  'puente-de-gluteo-con-pies-en-banco-y-banda': ["Tumbado, pies en el banco, banda sobre la cadera y cadera baja", "Sube la cadera con los pies en el banco apretando glúteos y baja despacio"],
  'elevacion-de-gemelos-sentado-con-banda': ["Sentado con piernas estiradas, banda en las puntas y talones apoyados", "Flexiona los tobillos llevando las puntas lejos contra la banda y pausa; vuelve despacio"],
  'elevacion-de-gemelos-de-pie-con-banda-a-una-pierna': ["De pie a una pierna, talón abajo con la banda", "Sube de puntillas con esa pierna lo más alto posible, pausa y baja; luego cambia de pierna"],
  'lenador-con-banda': ["Banda arriba a un lado, tronco girado hacia ese lado", "Baja en diagonal hacia la cadera contraria girando el tronco y vuelve"],
  'brazo-y-pierna-contrarios-boca-arriba-con-banda': ["Boca arriba, brazos arriba con la banda y rodillas flexionadas", "Baja un brazo tras la cabeza extendiendo la pierna contraria y alterna"],
  'brazo-y-pierna-contrarios-en-cuadrupedia-con-banda': ["En cuadrupedia, banda en mano y pie contrarios, espalda neutra", "Extiende brazo y pierna contrarios con la banda sin girar la cadera y alterna"],
  'pronacion-de-antebrazo-con-banda': ["Antebrazo apoyado, una mano agarrando la banda con la palma arriba", "Gira esa mano a palma abajo sin mover el codo; luego cambia de mano"],
  'supinacion-de-antebrazo-con-banda': ["Antebrazo apoyado, una mano agarrando la banda con la palma abajo", "Gira esa mano a palma arriba sin mover el codo; luego cambia de mano"],
  'extension-de-dedos-con-banda': ["Una mano con la banda en los dedos, muñeca firme", "Abre los dedos de esa mano contra la banda sin mover la muñeca; luego cambia de mano"],
  'apertura-de-mano-con-banda': ["Banda en los dedos, muñeca firme y mano cerrada", "Abre la mano separando los dedos contra la banda y vuelve despacio"],
  'aduccion-de-cadera-con-banda-tumbado': ["Tumbado, piernas abiertas con la banda entre los tobillos", "Junta las dos piernas contra la banda apretando la cara interna y vuelve despacio"],
  'aduccion-de-cadera-con-banda-sentado': ["Sentado, piernas abiertas con la banda entre las rodillas", "Junta las dos piernas sentado contra la banda y vuelve despacio"],
  'desplazamiento-lateral-profundo-con-banda-para-aductores': ["De pie con pies anchos, banda en las rodillas", "Baja de lado en desplazamiento lateral profundo con la otra pierna recta y vuelve; luego cambia de lado"],
  'elevacion-tibial-anterior-sentado-con-banda-a-dos-pies': ["Sentado, talones apoyados y banda en las dos puntas alejadas", "Tira de las dos puntas hacia ti y vuelve despacio"],
  'elevacion-tibial-anterior-sentado-con-banda-a-una-pierna': ["Sentado, talón apoyado y banda en la punta de un pie alejada", "Tira de esa punta hacia ti y vuelve despacio; luego cambia de pie"],
  'dorsiflexion-con-banda-tumbado': ["Tumbado, talones apoyados y banda en las puntas alejadas", "Tira de las puntas hacia ti tumbado y vuelve despacio"],
  'elevacion-tibial-anterior-con-banda-y-talones-en-escalon': ["Talones en el escalón, puntas alejadas con la banda", "Tira de las puntas hacia ti con los talones en el escalón y vuelve despacio"],
  // Tanda 7 corporal 7F-1 (auditoría 656, 2027-01-02): pasos propios
  // donde el genérico contradecía el medio auditado. Sin tocar medios:
  // invertidos 4, 20, 39, 51 y 66 en el orden de la imagen, ya en
  // posición 21 y 65, texto de otro movimiento 54 y 91, plural a una
  // mano/pierna, «codos pegados/junto al cuerpo» en suspensión/anillas,
  // sujeciones colgado sin texto de cargas y variantes dichas.
  'flexiones-de-rodillas': ["De rodillas, brazos extendidos y cuerpo recto de la cabeza a las rodillas", "Baja el pecho casi al suelo flexionando los codos y empuja"],
  'flexiones-con-manos-en-bloques-y-recorrido-amplio': ["Manos en los bloques, brazos extendidos y cuerpo en línea", "Baja entre los bloques con recorrido amplio y empuja"],
  'flexiones-con-palmada': ["Abajo, pecho casi al suelo y manos en el suelo", "Empuja fuerte, despega las manos y da una palmada en el aire"],
  'flexiones-en-suspension': ["Inclinado en suspensión, brazos extendidos agarrando las asas", "Baja el pecho entre las asas flexionando los codos y empuja"],
  'flexiones-con-desplazamiento-lateral': ["En plancha alta, listo para desplazar una mano de lado", "Baja, desplaza la mano de lado al subir y alterna de lado"],
  'flexiones-escalonadas-alternas': ["Manos escalonadas, una adelantada y otra atrasada, brazos extendidos", "Baja con las manos escalonadas, empuja y alterna la mano adelantada"],
  'flexiones-con-un-pie-elevado': ["Un pie elevado en el bloque y el otro en el suelo, brazos extendidos", "Baja el pecho casi al suelo con un pie elevado y empuja; luego cambia de pie"],
  'fondos-en-paralelas-inclinado-adelante-para-pecho': ["En paralelas, brazos extendidos y tronco vertical", "Inclínate adelante para pecho al bajar flexionando los codos y empuja"],
  'fondos-en-anillas-inclinado-adelante': ["En anillas, brazos extendidos y tronco vertical", "Inclínate adelante al bajar en las anillas flexionando los codos y empuja"],
  'fondos-lastrados-en-paralelas-para-pecho': ["En paralelas con disco de lastre, brazos extendidos", "Inclínate adelante para pecho al bajar con el lastre y empuja"],
  'dominadas-en-anillas': ["Colgado de las anillas con los brazos extendidos", "Tira llevando la barbilla hacia las anillas sin balancearte y baja despacio"],
  'dominadas-escapulares-colgado-de-la-barra': ["Colgado de la barra con los brazos extendidos y escápulas sueltas", "Junta las escápulas sin flexionar los codos y vuelve a colgar"],
  'dominadas-con-agarre-mixto': ["Colgado con agarre mixto, una palma hacia ti y otra hacia abajo", "Sube hasta pasar la barbilla por encima de la barra y baja despacio"],
  'dominadas-con-toalla': ["Colgado agarrando las toallas sobre la barra, brazos extendidos", "Sube hasta pasar la barbilla por encima de la barra agarrando las toallas"],
  'dominadas-excentricas-lentas': ["Arriba, barbilla sobre la barra", "Baja despacio en excéntrica hasta extender los brazos"],
  'sujecion-isometrica-en-dominada-con-barbilla-sobre-la-barra': ["Ya arriba, barbilla sobre la barra y codos flexionados", "Aguanta arriba con la barbilla sobre la barra sin balancearte"],
  'remo-invertido-con-agarre-ancho': ["Bajo la barra, cuerpo inclinado, agarre ancho y brazos estirados", "Tira llevando el pecho a la barra con agarre ancho"],
  'remo-invertido-con-pies-elevados': ["Bajo la barra, pies elevados en el banco y brazos estirados", "Tira llevando el pecho a la barra con los pies elevados"],
  'tiron-horizontal-en-suspension-a-una-mano': ["Inclinado en suspensión, un brazo estirado agarrando el asa", "Tira con ese brazo llevando el codo atrás; luego cambia de brazo"],
  'extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo': ["Boca abajo, brazo y pierna contrarios extendidos en el suelo", "Eleva brazo y pierna contrarios boca abajo y alterna de lado"],
  'retraccion-escapular-colgado-en-anillas': ["Colgado de las anillas con los brazos extendidos y escápulas sueltas", "Junta las escápulas en las anillas sin flexionar los codos y vuelve"],
  'curl-de-biceps-en-suspension': ["Inclinado en suspensión, brazos estirados al frente agarrando las asas", "Flexiona los codos llevando las manos hacia la frente sin mover los hombros"],
  'curl-de-biceps-en-anillas': ["Inclinado en anillas, brazos estirados al frente agarrando las anillas", "Flexiona los codos llevando las manos hacia la frente sin mover los hombros"],
  'extension-de-triceps-con-peso-corporal-en-anillas': ["Inclinado en anillas, brazos extendidos al frente", "Flexiona los codos llevando la cabeza entre las anillas y vuelve extendiendo"],
  'extension-de-triceps-con-peso-corporal-en-suspension': ["Inclinado en suspensión, brazos extendidos al frente agarrando las asas", "Flexiona los codos llevando la cabeza entre las asas y vuelve extendiendo"],
  'fondos-en-banco-con-pies-elevados': ["Manos en un banco tras la espalda y pies elevados en otro banco, brazos extendidos", "Baja flexionando los codos hacia atrás con los pies elevados y empuja"],
  'fondos-en-banco-lastrados': ["Manos en el banco tras la espalda, disco de lastre en el regazo y brazos extendidos", "Baja flexionando los codos hacia atrás con el lastre en el regazo y empuja"],
  'fondos-en-paralelas-con-agarre-estrecho': ["En paralelas con agarre estrecho, brazos extendidos", "Baja flexionando los codos pegados al cuerpo y empuja"],
  'extension-de-triceps-con-peso-corporal-de-rodillas-en-banco': ["De rodillas, brazos extendidos con las manos en el banco", "Flexiona los codos llevando la cabeza hacia el banco y vuelve extendiendo"],
  'fondos-entre-bancos-con-peso': ["Entre bancos, manos en un banco, pies en otro y peso en el regazo, brazos extendidos", "Baja entre bancos flexionando los codos hacia atrás con el peso y empuja"],
  'extension-de-triceps-en-suspension-a-una-mano': ["Inclinado en suspensión, un brazo extendido al frente agarrando el asa", "Flexiona ese codo llevando la cabeza hacia el asa y extiende; luego cambia de brazo"],
  'extension-de-triceps-en-anillas-a-una-mano': ["Inclinado en anillas, un brazo extendido al frente agarrando una anilla", "Flexiona ese codo llevando la cabeza hacia la anilla y extiende; luego cambia de brazo"],
  'fondos-en-paralelas-lastrados-para-triceps': ["En paralelas con disco de lastre, brazos extendidos y tronco vertical", "Baja con el tronco vertical flexionando los codos hacia atrás y empuja"],
  'sentadilla-bulgara-con-pie-delantero-elevado': ["Ya en posición búlgara, pie delantero elevado en el bloque y empeine trasero elevado", "Baja en vertical sobre la pierna delantera sin bajar el pie elevado"],
  'sentadilla-patinador-a-una-pierna': ["De pie sobre una pierna, cadera atrás y la otra pierna cruzada atrás sin salto", "Baja en sentadilla patinador sobre esa pierna y sube; luego cambia de pierna"],
  'sentadilla-isometrica-a-una-pierna-en-pared': ["Espalda en la pared, rodillas flexionadas y pies adelantados", "Extiende una pierna y aguanta a una pierna en la pared; luego cambia"],
  'sentadilla-con-salto': ["Abajo en sentadilla, cadera atrás y brazos listos", "Salta y queda en el aire con el cuerpo extendido; aterriza suave al volver"],
  'sentadilla-pliometrica-lateral': ["Abajo en sentadilla a un lado, listo para saltar de lado", "Salta de lado en el aire y aterriza sobre la otra pierna; alterna de lado"],
  'curl-femoral-deslizante-a-una-pierna-en-puente-de-gluteo': ["En puente, talón deslizante cerca y rodilla flexionada, otra pierna apoyada", "Desliza ese talón lejos extendiendo la pierna sin bajar la cadera; luego cambia"],
  'curl-femoral-en-suspension': ["Boca arriba, talones en suspensión y cadera en el suelo", "Sube a puente y flexiona las rodillas acercando los talones; baja despacio"],
  'curl-femoral-en-anillas': ["Boca arriba, talones en las anillas y cadera en el suelo", "Sube a puente y flexiona las rodillas acercando los talones; baja despacio"],
  'curl-femoral-isometrico-en-puente': ["Boca arriba, rodillas flexionadas, pies en el suelo y cadera baja", "Sube a puente y aguanta la cadera arriba apretando femorales y glúteos"],
  'sujecion-isometrica-nordica': ["De rodillas erguido, talones anclados y cuerpo recto de rodillas a hombros", "Inclínate un poco y aguanta la sujeción nórdica sin doblar la cadera"],
  'hip-thrust-a-una-pierna-con-peso-corporal': ["Espalda alta en el taburete, un pie en el suelo, otra pierna extendida y cadera baja", "Extiende la cadera a una pierna apretando el glúteo; luego cambia de pierna"],
  'puente-de-gluteo-con-pies-elevados': ["Tumbado, pies elevados en el bloque, rodillas flexionadas y cadera baja", "Sube la cadera con los pies elevados apretando glúteos y baja despacio"],
  'extension-inversa-de-cadera-con-peso-corporal': ["En el banco boca abajo, piernas abajo y cadera apoyada", "Eleva las dos piernas atrás apretando glúteos y baja despacio"],
  'abduccion-de-cadera-en-suspension': ["De pie agarrándote a la suspensión como apoyo, piernas juntas", "Abre una pierna al lado sin girar la pelvis; luego cambia de pierna"],
  'patada-de-gluteo-en-suspension-a-una-pierna': ["De pie agarrándote a la suspensión como apoyo, piernas juntas", "Empuja una pierna atrás apretando el glúteo; luego cambia de pierna"],
  'elevacion-de-gemelos-a-una-pierna-en-escalon': ["De pie a una pierna en el escalón, talón abajo estirando", "Sube de puntillas con esa pierna lo más alto posible y baja; luego cambia"],
  'saltos-de-puntillas-en-el-sitio': ["De pie, talones abajo y piernas casi rectas", "Salta de puntillas en el sitio con saltos cortos y aterriza sobre las puntas"],
  'elevacion-de-gemelos-isometrica-a-una-pierna': ["Ya de puntillas a una pierna, talón arriba", "Aguanta de puntillas a una pierna sin bajar el talón; luego cambia"],
  'elevacion-de-gemelos-excentrica-en-escalon': ["De puntillas en el escalón, talones arriba", "Baja despacio en excéntrica hasta dejar los talones abajo"],
  'plancha-lateral-con-rotacion': ["En plancha lateral, cuerpo recto y brazo libre arriba", "Rota el tronco llevando el brazo libre bajo el cuerpo y vuelve; luego cambia de lado"],
  'plancha-lateral-con-elevacion-de-pierna': ["De lado, antebrazo bajo el hombro y cadera baja", "Sube a plancha lateral y eleva la pierna de arriba; luego cambia de lado"],
  'plancha-lateral-de-rodillas': ["De lado, antebrazo bajo el hombro, rodillas apoyadas y cadera baja", "Eleva la cadera apoyando las rodillas: cuerpo recto de cabeza a rodillas; luego cambia de lado"],
  'plancha-inversa-en-el-suelo': ["Sentado, manos tras el cuerpo y piernas extendidas", "Eleva la cadera hacia la línea recta apretando glúteos y baja despacio"],
  'plancha-con-desplazamiento-de-manos': ["En plancha alta, manos bajo los hombros y cuerpo recto", "Desplaza una mano adelante y luego la otra sin girar la cadera; vuelve igual"],
  'plancha-en-suspension': ["Pies en suspensión, manos en el suelo y rodillas flexionadas", "Extiende las piernas a plancha con los pies en suspensión y aguanta sin hundir la cadera"],
  'crunch-en-banco-declinado': ["En banco declinado, pies anclados y tronco extendido", "Flexiona el tronco en el banco declinado: esternón hacia la pelvis"],
  'tijeras-tumbado-boca-arriba': ["Boca arriba, una pierna arriba y la otra baja sin tocar el suelo", "Alterna las piernas en tijeras sin bajar la zona lumbar"],
  'patadas-alternas-tumbado-boca-arriba': ["Boca arriba, una pierna arriba y la otra baja sin tocar el suelo", "Alterna patadas cortas sin bajar la zona lumbar"],
  'toque-de-puntas-tumbado-boca-arriba': ["Ya arriba, piernas y brazos extendidos hacia arriba", "Toca las puntas con las manos y baja despacio sin apoyar del todo"],
  'deslizamiento-de-manos-en-el-suelo-desde-rodillas': ["De rodillas erguido, manos en el suelo bajo los hombros", "Desliza las manos adelante extendiendo el cuerpo y vuelve de rodillas"],
  'flexion-lateral-en-banco-romano': ["En banco romano de lado, ya inclinado lateralmente y cadera apoyada", "Sube flexionando el tronco de lado en el banco romano y baja despacio; luego cambia de lado"],
  'sujecion-hueca-boca-arriba': ["Boca arriba, zona lumbar pegada al suelo, brazos y piernas extendidos sin tocar", "Aguanta la sujeción hueca respirando corto sin despegar la lumbar"],
  'sujecion-hueca-con-brazos-extendidos': ["Boca arriba, brazos extendidos tras la cabeza y piernas extendidas sin tocar", "Aguanta la sujeción hueca con los brazos extendidos sin despegar la lumbar"],
  'encogimiento-de-rodillas-en-anillas': ["Colgado de las anillas con las piernas extendidas", "Lleva las rodillas al pecho colgado de las anillas y baja despacio"],
  'rodillas-al-pecho-en-suspension': ["En plancha con los pies en suspensión, cuerpo recto", "Lleva las rodillas al pecho con los pies en suspensión y vuelve a plancha"],
  'sujecion-en-l-en-paralelas': ["En paralelas, brazos extendidos y piernas extendidas al frente en L", "Aguanta la L en paralelas sin balancearte"],
  'sujecion-en-l-en-el-suelo': ["Sentado en el suelo, manos junto a las caderas y piernas extendidas al frente en L", "Aguanta la L en el suelo sin encoger los hombros"],
  'compresion-de-piernas-sentado': ["Sentado, tronco quieto y piernas extendidas en el suelo", "Sube las piernas sentado sin mover el tronco y baja despacio"],
  'plancha-con-toque-de-rodilla-contraria': ["En plancha alta, cuerpo recto y manos bajo los hombros", "Lleva una rodilla hacia el codo contrario y alterna sin subir la cadera"],
  'escaladores-cruzados': ["En plancha alta, cuerpo recto y manos bajo los hombros", "Lleva una rodilla cruzada hacia el codo contrario y alterna sin subir la cadera"],
  'sujecion-colgado-de-barra': ["Colgado de la barra con los brazos extendidos", "Aguanta colgado de la barra sin balancearte"],
  'sujecion-colgado-a-una-mano-asistido': ["Colgado a una mano de la barra, la otra mano asistiendo en la muñeca", "Aguanta colgado a una mano asistido sin balancearte; luego cambia de mano"],
  'sujecion-colgado-con-toalla': ["Colgado agarrando las toallas sobre la barra, brazos extendidos", "Aguanta colgado de las toallas sin balancearte"],
  'aduccion-de-cadera-tumbado-de-lado-con-pierna-inferior': ["Tumbado de lado, pierna de arriba adelantada y pierna inferior extendida", "Sube la pierna inferior apretando la cara interna y baja despacio; luego cambia de lado"],
  'plancha-copenhague-con-apoyo-corto': ["De lado en plancha, pierna de arriba apoyada corta en el banco", "Aguanta la Copenhague con apoyo corto apretando la cara interna; luego cambia de lado"],
  'plancha-copenhague-con-apoyo-largo': ["De lado en plancha, pierna de arriba apoyada larga por el tobillo en el banco", "Aguanta la Copenhague con apoyo largo apretando la cara interna; luego cambia de lado"],
  'plancha-copenhague-con-movimiento-de-pierna': ["De lado en plancha Copenhague, pierna de arriba apoyada en el banco", "Sube y baja la pierna inferior en Copenhague sin girar la pelvis; luego cambia de lado"],
  'plancha-copenhague-con-rodilla-apoyada': ["De lado en plancha, rodilla de arriba apoyada en el banco", "Aguanta la Copenhague con rodilla apoyada apretando la cara interna; luego cambia de lado"],
  'aduccion-isometrica-con-bloque-entre-las-rodillas-en-puente': ["En puente con la cadera arriba, bloque entre las rodillas", "Aprieta el bloque entre las rodillas en puente y aguanta sin bajar la cadera"],
  'elevacion-tibial-anterior-en-pared-con-talones-apoyados': ["Espalda en la pared, talones apoyados y puntas alejadas", "Tira de las dos puntas hacia ti y vuelve despacio"],
  'elevacion-tibial-anterior-en-pared-a-una-pierna': ["Espalda en la pared a una pierna, talón apoyado y la otra pierna flexionada en el aire", "Tira de esa punta hacia ti y vuelve despacio; luego cambia de pie"],
  'caminata-sobre-los-talones-hacia-atras': ["Sobre los talones, puntas arriba y tronco erguido", "Camina hacia atrás sobre los talones sin bajar las puntas"],
  'elevacion-de-puntas-en-escalon-apoyando-los-talones': ["Talones en el escalón, puntas alejadas y tronco erguido", "Tira de las dos puntas hacia ti con los talones en el escalón y vuelve despacio"],
  'dorsiflexion-isometrica-contra-la-pared': ["Talones apoyados contra la pared y puntas arriba", "Aguanta las puntas arriba contra la pared sin bajarlas"],
  // Tanda 7 resto 7G-1 (auditoría 656, 2027-01-02): pasos propios
  // donde el genérico contradecía el medio auditado. Sin tocar medios:
  // invertidos 28, 43 y 56 en el orden de la imagen, texto de otro
  // movimiento 70, plural a una mano, «codos junto al cuerpo» sobre la
  // cabeza y variantes/apoyos/cargas dichas.
  'press-inclinado-con-pesas-rusas': ["En banco inclinado, pesas rusas junto al pecho alto, codos flexionados", "Empuja en el banco inclinado hasta extender los brazos"],
  'press-declinado-con-pesas-rusas': ["En banco declinado con los pies anclados, pesas rusas junto al pecho bajo", "Empuja en el banco declinado hasta extender los brazos"],
  'press-de-suelo-con-dos-pesas-rusas': ["Tumbado en el suelo, codos apoyados en el suelo y pesas rusas junto al pecho", "Empuja desde el suelo hasta extender los brazos"],
  'remo-con-pesa-rusa-con-pecho-apoyado': ["Pecho apoyado en el banco inclinado, un brazo estirado con la pesa rusa", "Rema con ese brazo llevando el codo atrás; luego cambia de brazo"],
  'remo-alterno-inclinado-con-pesas-rusas': ["Tronco inclinado, brazos estirados con las pesas rusas", "Rema con un brazo y alterna con el otro sin enderezar el tronco"],
  'press-de-hombros-sentado-con-pesa-rusa-a-una-mano': ["Sentado, pesa rusa junto a un hombro y codo flexionado", "Empuja con ese brazo hasta extenderlo sobre la cabeza; luego cambia de brazo"],
  'press-con-empuje-de-piernas-con-pesa-rusa-a-una-mano': ["Pesa rusa junto a un hombro, rodillas flexionadas listas para empujar", "Empuja con piernas y ese brazo hasta extenderlo sobre la cabeza; luego cambia de brazo"],
  'curl-de-biceps-con-pesa-rusa-a-una-mano': ["Un brazo estirado con la pesa rusa y el codo pegado", "Flexiona ese brazo sin mover el codo; luego cambia de brazo"],
  'curl-martillo-con-pesas-rusas': ["Agarre martillo con palmas enfrentadas, brazos estirados y codos pegados", "Flexiona en martillo sin girar las muñecas ni mover los codos"],
  'extension-de-triceps-sobre-la-cabeza-con-pesa-rusa': ["Codos flexionados arriba junto a la cabeza, pesa rusa tras la cabeza", "Extiende los brazos sobre la cabeza sin abrir los codos"],
  'sentadilla-con-pesas-rusas-y-talones-elevados': ["De pie, pesas rusas a los lados, talones apoyados en la cuña y peso en el antepié", "Abajo con el peso en el antepié y los talones en la cuña, torso erguido"],
  'sentadilla-bulgara-con-pesa-rusa': ["Ya en posición búlgara, empeine trasero en el banco y pesa rusa al pecho", "Baja en vertical sobre la pierna delantera y sube sin juntar los pies"],
  'zancada-inversa-con-pesa-rusa': ["De pie, pesa rusa al pecho y pies a la anchura de la cadera", "Paso atrás: rodilla trasera cerca del suelo, tronco vertical y vuelve; luego cambia de pierna"],
  'zancadas-caminando-con-pesa-rusa': ["De pie, una pesa rusa en cada mano a los lados", "Avanza en zancadas caminando, alternando piernas, rodilla trasera cerca del suelo"],
  'subida-al-cajon-con-pesa-rusa': ["Ya con un pie en el cajón y la pesa rusa al pecho, la otra pierna abajo", "Sube al cajón empujando solo con la pierna de arriba y baja controlando; luego cambia"],
  'buenos-dias-con-pesa-rusa': ["Erguido, pesa rusa agarrada al pecho", "Cadera atrás inclinando el tronco con la pesa al pecho y vuelve erguido"],
  'peso-muerto-con-dos-pesas-rusas': ["Abajo agarrando las dos pesas rusas en el suelo, espalda recta y cadera atrás", "Tira hasta quedar de pie erguido apretando glúteos y baja las pesas al suelo"],
  'peso-muerto-con-piernas-rigidas-con-pesas-rusas': ["Erguido, pesas rusas pegadas a los muslos y piernas casi rectas", "Cadera atrás con las piernas rígidas, casi sin flexionar las rodillas, y vuelve erguido"],
  'elevacion-tibial-anterior-con-pesa-rusa-colgando-del-pie-sentado': ["Sentado en el banco, pesa rusa colgando de un pie y el otro apoyado, punta alejada", "Tira de esa punta hacia ti y vuelve despacio; luego cambia de pie"],
  'encogimientos-de-hombros-con-disco-a-una-mano': ["Hombro abajo, brazo estirado con el disco a una mano", "Sube ese hombro hacia la oreja y baja despacio; luego cambia de mano"],
  'elevacion-lateral-con-disco-a-una-mano': ["Brazo a un lado con el disco, codo algo flexionado", "Eleva ese brazo al lado hasta la altura del hombro; luego cambia de brazo"],
  'extension-de-triceps-con-disco-sobre-la-cabeza': ["Codos flexionados arriba junto a la cabeza, disco tras la cabeza a dos manos", "Extiende los brazos sobre la cabeza sin abrir los codos"],
  'sentadilla-sobre-la-cabeza-con-disco': ["De pie, disco sobre la cabeza con los brazos extendidos y abdomen apretado", "Baja en sentadilla sin doblar los codos ni perder el disco sobre la cabeza; si se va, suéltalo y apártate"],
  'sentadilla-con-cinturon-y-disco-entre-bancos': ["De pie entre bancos, cinturón con cadena y disco colgando entre las piernas", "Baja en sentadilla con el disco colgando del cinturón y sube sin tocar los bancos"],
  'sentadilla-con-disco-al-pecho': ["De pie, disco agarrado al pecho y peso sobre todo el pie", "Abajo con el disco al pecho, muslos paralelos y espalda neutra"],
  'deslizamiento-de-talones-con-discos': ["Boca arriba, talones cerca con los discos, rodillas flexionadas y cadera arriba", "Desliza los talones lejos extendiendo las piernas y bajando la cadera; vuelve acercándolos"],
  'buenos-dias-con-disco-al-pecho': ["Erguido, disco agarrado al pecho", "Cadera atrás inclinando el tronco con el disco al pecho y vuelve erguido"],
  'elevacion-de-gemelos-sentado-con-disco': ["Sentado en el banco, disco en los muslos, puntas en el bloque y talones abajo", "Sube de puntillas sentado lo más alto posible, pausa y baja"],
  'elevacion-de-gemelos-de-pie-con-disco-en-cinturon': ["De pie en el bloque, disco en el cinturón con cadena, mano en un apoyo y talones abajo", "Sube de puntillas con el disco en el cinturón, pausa y baja agarrándote al apoyo"],
  'sujecion-de-disco-con-pinza-de-dedos': ["De pie, un disco en pinza de dedos a una mano, muñeca firme", "Aguanta la sujeción de pinza sin mover la muñeca; luego cambia de mano"],
  'sujecion-de-dos-discos-con-pinza-de-dedos': ["De pie, dos discos pegados en pinza de dedos a una mano, muñeca firme", "Aguanta la sujeción de los dos discos sin mover la muñeca; luego cambia de mano"],
  'aduccion-de-cadera-tumbado-de-lado-con-disco': ["Tumbado de lado, disco en el muslo de arriba y pierna inferior extendida", "Sube la pierna inferior apretando la cara interna y baja despacio; luego cambia de lado"],
  'elevacion-tibial-anterior-sentado-con-disco-sobre-los-pies': ["Sentado en el banco, disco sobre los dos pies, talones apoyados y puntas alejadas", "Tira de las dos puntas hacia ti y vuelve despacio"],
  'flexiones-explosivas-con-manos-en-cajon': ["Abajo, pecho casi al suelo y manos en el suelo junto al cajón", "Empuja explosivo, despega las manos y aterriza con las manos en el cajón y brazos extendidos"],
  'subida-alta-al-cajon-sin-impulso': ["Ya con un pie en el cajón alto, sin impulso de la otra pierna", "Sube al cajón alto empujando solo con esa pierna, sin impulso, y baja controlando; luego cambia"],
  'descenso-de-cajon-a-una-pierna': ["De pie en el cajón sobre una pierna, la otra en el aire", "Baja en descenso a una pierna tocando el suelo con el talón y vuelve al cajón; luego cambia"],
  'sentadilla-a-una-pierna-en-cajon': ["De pie a una pierna frente al cajón, la otra extendida al frente", "Baja a una pierna hasta sentarte en el cajón y sube empujando con esa pierna; luego cambia"],
  'curl-femoral-con-balon-entre-los-talones-tumbado': ["Boca arriba, balón entre los talones, piernas estiradas y cadera en el suelo", "Flexiona las rodillas acercando el balón entre los talones a los glúteos y vuelve despacio"],
  'plancha-con-pies-en-balon': ["Manos en el suelo, pies en el balón y rodillas flexionadas", "Extiende las piernas a plancha con los pies en el balón y aguanta sin hundir la cadera"],
  'crunch-en-balon': ["Espalda apoyada en el balón, pies en el suelo y tronco extendido", "Flexiona el tronco sobre el balón: esternón hacia la pelvis y vuelve despacio"],
  'aduccion-isometrica-con-balon-sentado': ["Ya sentado con el balón entre las rodillas, pies en el suelo", "Aprieta el balón entre las rodillas y aguanta sentado sin soltar"],
  'elevacion-lateral-tumbado-de-lado-en-el-suelo': ["Tumbado de lado en el suelo, mancuerna abajo junto al muslo", "Eleva ese brazo al lado hasta la altura del hombro; luego cambia de lado"],
  'extension-de-triceps-sobre-la-cabeza-a-una-mano-sentado': ["Sentado en el banco, codo flexionado arriba junto a la cabeza con la mancuerna", "Extiende ese brazo sobre la cabeza sin mover el codo; luego cambia de brazo"],
  'extension-de-triceps-sobre-la-cabeza-a-una-mano-de-pie': ["De pie, codo flexionado arriba junto a la cabeza con la mancuerna", "Extiende ese brazo sobre la cabeza sin mover el codo; luego cambia de brazo"],
  'elevacion-de-gemelos-en-escalon-con-mochila-lastrada': ["En el escalón con la mochila lastrada, mano en un apoyo y talones abajo", "Sube de puntillas con la mochila lo más alto posible, pausa y baja agarrándote al apoyo"],
  'enrollado-de-toalla-con-peso': ["De pie, brazos al frente agarrando la toalla con el disco colgando", "Enrolla la toalla girando las muñecas hasta subir el disco y desenrolla despacio"],
  'zancada-inversa-con-chaleco-lastrado': ["De pie con el chaleco lastrado, pies a la anchura de la cadera", "Paso atrás con el chaleco: rodilla trasera cerca del suelo, tronco vertical y vuelve; luego cambia de pierna"],
  'salto-a-la-comba-a-una-pierna': ["Ya saltando a la comba a una pierna, sobre la punta del pie", "Sigue saltando a la comba a una pierna con saltos bajos; luego cambia de pierna"],
  'salto-a-la-comba-alterno': ["Ya saltando a la comba alternando piernas, sobre las puntas", "Sigue saltando a la comba alternando piernas con saltos bajos y ritmo constante"],
  'arrastre-de-trineo-hacia-atras': ["De espaldas al trineo, correas en las manos y tronco erguido", "Camina hacia atrás arrastrando el trineo con pasos firmes, sin inclinar el tronco"],
  'elevacion-lateral-tumbado-de-lado-en-banco-inclinado': ["Tumbado de lado en el banco inclinado, mancuerna abajo junto al muslo", "Eleva ese brazo al lado hasta la altura del hombro; luego cambia de lado"],
  'curl-con-agarre-neutro-en-banco-inclinado': ["En banco inclinado, brazos colgando tras el tronco en agarre neutro con mancuernas", "Flexiona en agarre neutro sin adelantar los codos que cuelgan"],
  'rueda-abdominal-de-pie-asistida-con-banda': ["De pie flexionado, rueda en el suelo bajo los hombros y banda a la cadera asistiendo", "Rueda de pie alejándote extendiendo el cuerpo sin arquear la lumbar y vuelve con ayuda de la banda"],
};
export const pasosDibujo = ej => {
  if (PASOS_EJERCICIO[ej?.id]) return PASOS_EJERCICIO[ej.id];
  // Biblioteca sin descripción: inicio/fin de su movimiento por nombre;
  // si ni el nombre lo describe, neutro antes que el texto de otro.
  if (ej?.soloBiblioteca) {
    const mov = movimientoNombre(ej);
    return mov ? [mov[2], mov[3]] : ['Posición inicial', 'Posición final'];
  }
  return DIBUJOS[tipoDibujo(ej)].pasos;
};

// ---------------------------------------------------------------------
// Guía: respiración, errores comunes y claves por tipo de movimiento.
// ---------------------------------------------------------------------
const GUIA = {
  sentadilla: {
    resp: 'Coge aire y aprieta el abdomen antes de bajar; suéltalo al pasar la parte más dura de la subida.',
    errores: ['Levantar los talones del suelo', 'Rodillas que se van hacia dentro', 'Redondear la zona lumbar abajo'],
    claves: ['Empuja el suelo con todo el pie', 'Rodillas en la dirección de las puntas de los pies', 'Pecho alto y mirada al frente'],
  },
  bisagra: {
    resp: 'Coge aire y bloquea el abdomen antes de cada repetición; suelta el aire al completar la extensión de cadera.',
    errores: ['Redondear la espalda', 'Convertirlo en una sentadilla doblando mucho las rodillas', 'Separar el peso de las piernas'],
    claves: ['Piensa en llevar la cadera hacia la pared de atrás', 'Peso pegado al cuerpo todo el recorrido', 'Aprieta glúteos al final'],
  },
  zancada: {
    resp: 'Inspira al bajar y suelta el aire al empujar para subir.',
    errores: ['Paso demasiado corto', 'Rodilla delantera que se va hacia dentro', 'Inclinar el tronco hacia delante'],
    claves: ['Baja en vertical, como un ascensor', 'Empuja con el talón de la pierna delantera', 'Mantén la cadera nivelada'],
  },
  empuje_h: {
    resp: 'Inspira al bajar el peso y suelta el aire al empujar.',
    errores: ['Codos muy abiertos a 90°', 'Dejar caer el peso sin control', 'Despegar los glúteos del apoyo'],
    claves: ['Escápulas juntas y hacia abajo', 'Codos a unos 45° del cuerpo (pegados si el agarre es estrecho)', 'Bajada controlada de 2 segundos'],
  },
  flexion: {
    resp: 'Inspira al bajar y suelta el aire al empujar.',
    errores: ['Cadera hundida o demasiado alta', 'Bajar solo la mitad', 'Cabeza adelantada'],
    claves: ['Abdomen y glúteos apretados: cuerpo como una tabla', 'Codos hacia atrás, no hacia fuera', 'Si cuesta, apoya las rodillas o eleva las manos'],
  },
  empuje_v: {
    resp: 'Coge aire con el peso en los hombros y suéltalo al terminar de empujar.',
    errores: ['Arquear la zona lumbar', 'Encoger el cuello hacia las orejas', 'Dejar caer el peso sin control'],
    claves: ['Glúteos y abdomen apretados', 'Empuja hasta extender los brazos sobre los hombros', 'Termina con el peso sobre la línea de los pies'],
  },
  tiron_h: {
    resp: 'Suelta el aire al tirar y coge aire al estirar los brazos.',
    errores: ['Tirar con impulso del cuerpo', 'Encoger los hombros hacia las orejas', 'Redondear la espalda'],
    claves: ['Empieza el movimiento juntando las escápulas', 'Codos atrás, hacia la cadera o el pecho según el agarre', 'Controla la vuelta sin dejar caer el peso'],
  },
  tiron_v: {
    resp: 'Suelta el aire al subir y coge aire al bajar despacio.',
    errores: ['Balancearse para subir', 'Hacer medio recorrido', 'Dejarse caer de golpe'],
    claves: ['Lleva los codos hacia los bolsillos', 'Pecho hacia la barra', 'Baja controlando hasta estirar los brazos'],
  },
  colgado: {
    resp: 'Suelta el aire al subir las piernas.',
    errores: ['Balancearse', 'Usar la inercia', 'Arquear la espalda'],
    claves: ['Inclina la pelvis hacia atrás al subir', 'Baja despacio', 'Empieza con rodillas flexionadas'],
  },
  cuadriceps_aisl: {
    resp: 'Suelta el aire al extender las piernas.',
    errores: ['Dar golpes al bajar', 'Levantar la cadera del asiento'],
    claves: ['Aprieta 1 segundo arriba', 'Baja en 2-3 segundos'],
  },
  femoral: {
    resp: 'Suelta el aire al flexionar las rodillas.',
    errores: ['Levantar la cadera', 'Movimientos rápidos sin control'],
    claves: ['Cadera pegada al apoyo', 'Baja despacio'],
  },
  gemelo: {
    resp: 'Respira con normalidad, sin aguantar el aire.',
    errores: ['Recorrido corto', 'Rebotar abajo'],
    claves: ['Estira bien abajo', 'Pausa de 1 segundo arriba'],
  },
  pecho_aisl: {
    resp: 'Inspira al abrir y suelta el aire al cerrar.',
    errores: ['Estirar del todo los codos', 'Bajar demasiado y forzar el hombro'],
    claves: ['Codos ligeramente flexionados y fijos', 'Imagina que abrazas un árbol'],
  },
  frontal: {
    resp: 'Suelta el aire al subir los brazos.',
    errores: ['Subir por encima de los hombros', 'Balancear el cuerpo', 'Encoger el cuello'],
    claves: ['Lleva los codos, no las manos', 'Peso ligero y control', 'Baja en 2 segundos'],
  },
  hombro_post: {
    resp: 'Suelta el aire al tirar.',
    errores: ['Usar demasiado peso', 'Encoger los hombros'],
    claves: ['Codos altos', 'Junta las escápulas al final'],
  },
  biceps: {
    resp: 'Suelta el aire al subir y coge aire al bajar.',
    errores: ['Balancear el cuerpo', 'Mover los codos de su sitio', 'Bajar de golpe'],
    claves: ['Codos quietos en su sitio', 'Muñecas firmes y agarre constante', 'Baja en 2-3 segundos'],
  },
  triceps: {
    resp: 'Suelta el aire al extender los brazos.',
    errores: ['Mover los codos', 'Inclinarse para empujar'],
    claves: ['Solo se mueve el antebrazo', 'Extiende por completo y aprieta'],
  },
  plancha: {
    resp: 'Respira corto y constante sin soltar la tensión del abdomen.',
    errores: ['Cadera hundida', 'Cadera muy alta', 'Aguantar la respiración'],
    claves: ['Aprieta glúteos y abdomen', 'Cuello neutro, mira al suelo', 'Mejor menos tiempo con buena postura'],
  },
  puente: {
    resp: 'Suelta el aire al subir la cadera.',
    errores: ['Arquear la zona lumbar arriba', 'Empujar con las puntas'],
    claves: ['Empuja con los talones', 'Aprieta glúteos 1 segundo arriba', 'Barbilla recogida'],
  },
  superman: {
    resp: 'Suelta el aire al subir.',
    errores: ['Echar la cabeza atrás', 'Movimientos bruscos'],
    claves: ['Mira al suelo', 'Sube despacio y aguanta 1-2 segundos'],
  },
  // Tanda 1 de catálogo (2026-12-31): guías propias donde la del patrón
  // describía otro ejercicio (abductores con guía de zancada, core con
  // guía de plancha, antebrazo con guía de bíceps…).
  abductores: {
    resp: 'Suelta el aire al abrir las piernas y coge aire al volver.',
    errores: ['Inclinar el tronco para ayudarte', 'Abrir con impulso y dejar caer el peso'],
    claves: ['Tronco quieto y pelvis nivelada', 'Abre hasta notar el glúteo lateral y vuelve despacio'],
  },
  aductores: {
    resp: 'Suelta el aire al cerrar las piernas y coge aire al abrir.',
    errores: ['Cerrar con impulso', 'Forzar la apertura inicial más allá de lo cómodo'],
    claves: ['Aprieta la cara interna del muslo al cerrar', 'Vuelve controlando sin que el peso caiga'],
  },
  patada_gluteo: {
    resp: 'Suelta el aire al empujar la pierna atrás.',
    errores: ['Arquear la zona lumbar para subir más', 'Girar la pelvis hacia fuera'],
    claves: ['Pelvis nivelada y abdomen apretado', 'Aprieta el glúteo al final sin balancear'],
  },
  core_crunch: {
    resp: 'Suelta el aire al flexionar el tronco y coge aire al volver.',
    errores: ['Tirar del cuello con las manos', 'Mover solo los brazos sin flexionar el tronco'],
    claves: ['Esternón hacia la pelvis, como enrollándote', 'Vuelve despacio sin dejar caer el tronco'],
  },
  core_elevacion: {
    resp: 'Suelta el aire al subir las piernas.',
    errores: ['Balancearte para ayudarte', 'Arquear la zona lumbar al bajar'],
    claves: ['Inclina la pelvis hacia atrás al subir', 'Baja despacio; si arqueas, flexiona las rodillas'],
  },
  core_antirrotacion: {
    resp: 'Respira corto y constante sin soltar la tensión del abdomen.',
    errores: ['Dejar que el tronco gire hacia la carga', 'Encoger los hombros'],
    claves: ['Cadera y hombros mirando al frente', 'Aprieta abdomen y glúteos todo el recorrido'],
  },
  rueda: {
    resp: 'Coge aire antes de salir y suéltalo al volver.',
    errores: ['Hundir la zona lumbar al alejarte', 'Salir más lejos de lo que puedes volver'],
    claves: ['Abdomen y glúteos apretados: cuerpo como una tabla', 'Empieza con recorridos cortos o de rodillas'],
  },
  deadbug: {
    resp: 'Suelta el aire al extender brazo y pierna.',
    errores: ['Despegar la zona lumbar del suelo', 'Ir tan rápido que pierdes el control'],
    claves: ['Espalda baja pegada al suelo todo el tiempo', 'Alterna lados despacio y con control'],
  },
  antebrazo: {
    resp: 'Respira con normalidad, sin aguantar el aire.',
    errores: ['Mover todo el brazo en vez de solo la muñeca', 'Usar tanto peso que pierdes el recorrido'],
    claves: ['Antebrazo apoyado y quieto', 'Recorrido completo y bajada lenta'],
  },
  agarre: {
    resp: 'Respira de forma constante mientras caminas.',
    errores: ['Encoger los hombros hacia las orejas', 'Inclinar el tronco hacia un lado'],
    claves: ['Hombros abajo y pecho alto', 'Pasos cortos y firmes, sin balancear las cargas'],
  },
  pullover: {
    resp: 'Coge aire al llevar los brazos atrás y suéltalo al volver.',
    errores: ['Flexionar mucho los codos y convertirlo en otro ejercicio', 'Arquear la zona lumbar al estirar'],
    claves: ['Codos casi rectos y fijos, movimiento en arco', 'Aprieta la espalda al bajar las manos'],
  },
  fondos: {
    resp: 'Inspira al bajar y suelta el aire al empujar.',
    errores: ['Bajar más allá de lo cómodo para el hombro', 'Balancear el cuerpo'],
    claves: ['Codos hacia atrás, no hacia fuera', 'Empuja hasta extender sin encoger el cuello'],
  },
  frontal_elevacion: {
    resp: 'Suelta el aire al subir los brazos al frente.',
    errores: ['Subir por encima de los hombros', 'Balancear el tronco para ayudarte'],
    claves: ['Hasta la altura de los hombros, no más', 'Peso ligero y bajada en 2 segundos'],
  },
  salto: {
    resp: 'Respira de forma rítmica; no aguantes el aire.',
    errores: ['Aterrizar con las piernas rígidas', 'Perder el ritmo por ir demasiado rápido'],
    claves: ['Saltos bajos sobre las puntas de los pies', 'Aterriza suave flexionando las rodillas'],
  },
  cardio: {
    resp: 'Respira de forma rítmica y constante.',
    errores: ['Perder la postura por subir la intensidad', 'Empezar demasiado fuerte y no aguantar el tramo'],
    claves: ['Ritmo que puedas mantener todo el intervalo', 'Tronco erguido y movimiento completo'],
  },
  tibial: {
    resp: 'Respira con normalidad, sin aguantar el aire.',
    errores: ['Mover la rodilla en vez de solo el tobillo', 'Dejar caer la punta de golpe'],
    claves: ['Tira de la punta del pie hacia ti', 'Vuelve despacio sin soltar la tensión'],
  },
  sissy: {
    resp: 'Coge aire antes de inclinarte y suéltalo al volver.',
    errores: ['Doblar la cadera y convertirlo en una sentadilla', 'Inclinarte más de lo que puedes volver'],
    claves: ['Cuerpo en línea recta de rodillas a hombros', 'Agárrate a un apoyo y controla la bajada'],
  },
  nordico: {
    resp: 'Coge aire antes de bajar y suéltalo al volver.',
    errores: ['Doblar la cadera para frenar la caída', 'Dejarte caer de golpe al final'],
    claves: ['Cuerpo en línea recta de rodillas a hombros', 'Baja lo más despacio que puedas; ayuda con las manos al volver'],
  },
  prensa: {
    resp: 'Coge aire al bajar y suelta el aire al empujar.',
    errores: ['Despegar la zona lumbar del respaldo', 'Bloquear las rodillas de golpe arriba'],
    claves: ['Empuja con todo el pie', 'Rodillas en la dirección de las puntas de los pies'],
  },
  isometrico: {
    resp: 'Respira corto sin soltar la tensión.',
    errores: ['Aguantar la respiración', 'Perder la posición de los codos'],
    claves: ['Codos a 90° y pegados al cuerpo', 'Tira con fuerza constante todo el tiempo'],
  },
  deslizante: {
    resp: 'Suelta el aire al acercar los talones.',
    errores: ['Dejar caer la cadera', 'Deslizar tan lejos que pierdes el control'],
    claves: ['Cadera alta y nivelada', 'Talones hacia ti apretando femorales y glúteos'],
  },
  thruster: {
    resp: 'Coge aire al bajar y suelta el aire al empujar arriba.',
    errores: ['Separar la sentadilla y el empuje en dos tiempos', 'Arquear la zona lumbar al terminar arriba'],
    claves: ['Un solo movimiento: piernas y brazos a la vez', 'Termina con los brazos extendidos sobre la cabeza'],
  },
  pike: {
    resp: 'Inspira al bajar y suelta el aire al empujar.',
    errores: ['Convertirlo en una flexión normal bajando la cadera', 'Abrir los codos hacia fuera'],
    claves: ['Cadera alta en V invertida todo el recorrido', 'Cabeza hacia el suelo entre las manos'],
  },
  landmine: {
    resp: 'Suelta el aire al empujar la barra arriba y al frente.',
    errores: ['Girar el tronco hacia el lado de la barra', 'Encoger el hombro al final'],
    claves: ['Abdomen apretado y cadera mirando al frente', 'Empuja en diagonal hasta extender el brazo'],
  },
  unilateral_pierna: {
    resp: 'Inspira al bajar y suelta el aire al empujar para subir.',
    errores: ['Empujar con la pierna de apoyo para ayudarte', 'Rodilla que se va hacia dentro'],
    claves: ['Empuja solo con la pierna que trabaja', 'Baja controlando, sin dejarte caer'],
  },
  metabolico: {
    resp: 'Respira de forma rítmica; no aguantes el aire.',
    errores: ['Perder la técnica por ir rápido', 'Aterrizar con las piernas rígidas'],
    claves: ['Ritmo constante que puedas mantener', 'Aterriza suave flexionando las rodillas'],
  },
  // Familias que quedaban sin guía (auditoría 884): claves de su propio
  // movimiento, deducidas del nombre y del inicio/fin ya escritos; sin
  // agarres ni posiciones que no consten en el nombre.
  trapecio: {
    resp: 'Suelta el aire al subir los hombros y coge aire al bajar.',
    errores: ['Girar los hombros en círculo', 'Flexionar los codos para ayudar'],
    claves: ['Sube los hombros en línea recta hacia las orejas', 'Brazos estirados y bajada despacio'],
  },
  rotadores: {
    resp: 'Respira con normalidad, sin aguantar el aire.',
    errores: ['Separar el codo del cuerpo', 'Usar tanto peso que mueves el hombro entero'],
    claves: ['Codo pegado al cuerpo y quieto: solo gira el antebrazo', 'Peso ligero y recorrido cómodo, sin dolor'],
  },
  core_rotacion: {
    resp: 'Suelta el aire al girar y coge aire al volver.',
    errores: ['Girar solo los brazos sin mover el tronco', 'Ir tan rápido que pierdes el control'],
    claves: ['Gira el tronco como un bloque, con la cadera quieta o acompañando según el ejercicio', 'Vuelve despacio sin dejar caer la carga'],
  },
  core_lateral: {
    resp: 'Suelta el aire al inclinarte y coge aire al volver.',
    errores: ['Inclinarte hacia delante en vez de hacia el lado', 'Usar impulso para subir'],
    claves: ['Flexiona el tronco hacia el lado, sin girarlo', 'Vuelve despacio hasta quedar erguido'],
  },
  escapular_colgado: {
    resp: 'Suelta el aire al juntar las escápulas y respira corto si aguantas la posición.',
    errores: ['Flexionar los codos y convertirlo en una dominada', 'Balancearte colgado'],
    claves: ['Brazos estirados: el movimiento sale de las escápulas', 'Baja despacio hasta colgar del todo'],
  },
  extension_lumbar: {
    resp: 'Suelta el aire al extender el tronco y coge aire al bajar.',
    errores: ['Pasarte de la línea recta arqueando la zona lumbar', 'Subir con impulso'],
    claves: ['Extiende hasta alinear el tronco, sin ir más allá', 'Baja despacio y con control'],
  },
  pared_isometrica: {
    resp: 'Respira corto y constante sin soltar la tensión de las piernas.',
    errores: ['Apoyar las manos en los muslos para descargar', 'Deslizarte más abajo de lo que aguantas con buena postura'],
    claves: ['Espalda pegada a la pared y rodillas en la dirección de las puntas', 'Empuja el suelo con todo el pie y aguanta la posición'],
  },
  antebrazo_giro: {
    resp: 'Respira con normalidad, sin aguantar el aire.',
    errores: ['Mover el codo o el hombro para girar', 'Usar tanto peso que pierdes el recorrido'],
    claves: ['Codo quieto: solo gira el antebrazo', 'Recorrido completo y vuelta despacio'],
  },
  dedos: {
    resp: 'Respira con normalidad, sin aguantar el aire.',
    errores: ['Mover la muñeca en vez de los dedos', 'Soltar la carga de golpe'],
    claves: ['Muñeca firme y quieta', 'Aprieta o abre los dedos con control'],
  },
  curl_inverso: {
    resp: 'Suelta el aire al subir y coge aire al bajar.',
    errores: ['Balancear el cuerpo', 'Doblar las muñecas al subir'],
    claves: ['Palmas hacia abajo y muñecas rectas todo el recorrido', 'Codos quietos y bajada en 2-3 segundos'],
  },
  cuadrupedia: {
    resp: 'Suelta el aire al extender brazo y pierna y coge aire al volver.',
    errores: ['Girar la cadera hacia el lado de la pierna', 'Arquear la zona lumbar al extender'],
    claves: ['Espalda neutra y cadera nivelada', 'Alterna lados despacio, sin balancearte'],
  },
  escapular: {
    resp: 'Suelta el aire al juntar las escápulas y coge aire al volver.',
    errores: ['Flexionar los codos y convertirlo en un remo', 'Encoger los hombros hacia las orejas'],
    claves: ['Brazos estirados: el movimiento sale de las escápulas', 'Recorrido corto y vuelta despacio, sin soltar de golpe'],
  },
  cosaca: {
    resp: 'Inspira al bajar hacia un lado y suelta el aire al volver al centro.',
    errores: ['Levantar el talón de la pierna que flexiona', 'Doblar la pierna que debe quedar recta'],
    claves: ['Baja hacia un lado con la otra pierna recta y la punta arriba', 'Empuja con todo el pie para volver al centro'],
  },
  // Tanda 7 barra 7C-1: la guía genérica listaba como error lo que la
  // variante hace (codos quietos en el curl arrastrado, levantar los
  // talones y peso en todo el pie con los talones en la cuña).
  curl_arrastrado: {
    resp: 'Suelta el aire al arrastrar la barra hacia arriba y coge aire al bajar.',
    errores: ['Separar la barra del cuerpo y convertirlo en un curl normal', 'Balancear el tronco para ayudarte', 'Encoger los hombros hacia las orejas'],
    claves: ['Codos atrás y barra pegada al tronco todo el recorrido', 'Sube hasta donde lleguen los codos atrás, sin adelantarlos', 'Baja despacio rozando el cuerpo'],
  },
  zancada_inclinada: {
    resp: 'Inspira al bajar y suelta el aire al empujar para subir.',
    errores: ['Enderezar el tronco y perder la inclinación adelante', 'Rodilla delantera que se va hacia dentro', 'Redondear la espalda al inclinarse'],
    claves: ['Tronco inclinado adelante desde la cadera, espalda recta', 'Empuja con el talón de la pierna delantera', 'Mantén la cadera nivelada'],
  },
  sentadilla_talones: {
    resp: 'Coge aire y aprieta el abdomen antes de bajar; suéltalo al pasar la parte más dura de la subida.',
    errores: ['Bajar los talones de la cuña', 'Rodillas que se van hacia dentro', 'Redondear la zona lumbar abajo'],
    claves: ['Talones apoyados en la cuña y peso en el antepié', 'Rodillas en la dirección de las puntas de los pies', 'Pecho alto y torso erguido'],
  },
  // Tanda 7 corporal 7F-1: guía de su movimiento, no la genérica que
  // describía otro (escapular en la sujeción arriba, salto lateral en
  // el patinador sin salto, crunch en la compresión sentado, cargas
  // de paseo colgado, cerrar piernas en la Copenhague isométrica).
  sujecion_arriba: {
    resp: 'Respira corto y constante sin soltar la posición de arriba.',
    errores: ['Balancearte colgado', 'Dejarte caer de golpe al terminar'],
    claves: ['Barbilla sobre la barra y codos flexionados todo el tiempo', 'Baja controlando hasta extender los brazos al terminar'],
  },
  patinador: {
    resp: 'Inspira al bajar sobre una pierna y suelta el aire al subir.',
    errores: ['Saltar de lado en vez de bajar sobre la misma pierna', 'Rodilla que se va hacia dentro'],
    claves: ['Baja en sentadilla patinador sobre una pierna, sin salto', 'Cadera atrás y tronco inclinado con la espalda recta'],
  },
  sujecion_l: {
    resp: 'Respira corto y constante sin soltar la L.',
    errores: ['Flexionar las rodillas para aguantar más', 'Encoger los hombros hacia las orejas'],
    claves: ['Piernas extendidas al frente en L, sin balancearte', 'Aprieta el abdomen y baja despacio al terminar'],
  },
  sujecion_colgado: {
    resp: 'Respira de forma constante mientras aguantas colgado.',
    errores: ['Balancearte colgado', 'Encoger los hombros hacia las orejas'],
    claves: ['Brazos extendidos y agarre firme todo el tiempo', 'Hombros abajo y cuerpo quieto, sin cargas'],
  },
  aductores_isometrico: {
    resp: 'Respira corto y constante sin soltar la posición.',
    errores: ['Girar la pelvis hacia el suelo', 'Dejar caer la cadera'],
    claves: ['Aprieta la cara interna del muslo y aguanta la posición', 'Cadera alta y pelvis nivelada todo el tiempo'],
  },
  // Tanda 7 resto 7G-1: guía de su movimiento, no la genérica que
  // describía otro (talones en el suelo, cerrar piernas, antebrazo
  // apoyado, salto genérico, rueda de rodillas, aprieta/abre en pinza).
  sentadilla_sobrecabeza: {
    resp: 'Coge aire y aprieta el abdomen antes de bajar; suéltalo al pasar la parte más dura de la subida.',
    errores: ['Doblar los codos y perder la carga sobre la cabeza', 'Arquear la zona lumbar para compensar', 'Seguir bajando cuando la carga se va hacia delante'],
    claves: ['Brazos extendidos y carga sobre la línea de los pies', 'Si la carga se va, suéltala y apártate', 'Baja solo hasta donde mantengas la carga quieta arriba'],
  },
  pinza_isometrica: {
    resp: 'Respira con normalidad, sin aguantar el aire.',
    errores: ['Mover la muñeca en vez de aguantar con los dedos', 'Soltar el disco de golpe al terminar'],
    claves: ['Muñeca firme y quieta: la sujeción es de los dedos', 'Aguanta el tiempo sin que el disco se deslice'],
  },
  comba: {
    resp: 'Respira de forma rítmica; no aguantes el aire.',
    errores: ['Saltar alto y perder el ritmo', 'Mover todo el brazo en vez de girar las muñecas'],
    claves: ['Saltos bajos sobre las puntas de los pies', 'Gira la comba con las muñecas, codos cerca del cuerpo'],
  },
  rueda_de_pie: {
    resp: 'Coge aire antes de salir y suéltalo al volver.',
    errores: ['Hundir la zona lumbar al alejarte de pie', 'Salir más lejos de lo que la banda te deja volver'],
    claves: ['De pie con la banda asistiendo en la cadera: cuerpo como una tabla', 'Empieza con recorridos cortos y alarga solo si vuelves sin arquear'],
  },
};

const GUIA_ALIAS = {
  remo_sentado: 'tiron_h', jalon_sentado: 'tiron_v', pec_deck: 'pecho_aisl', prensa_sentado: 'prensa',
  hip_maquina: 'puente', pullover_maquina: 'pullover', remo_alto: 'hombro_post', curl_maquina: 'biceps',
  extension_maquina: 'triceps', gemelos_sentado: 'gemelo', abductores: 'abductores', aductores: 'aductores',
  patada_maquina: 'patada_gluteo', crunch_maquina: 'core_crunch', pared: 'sentadilla', bulgara: 'zancada',
  deslizante: 'deslizante', isometrico_biceps: 'isometrico', overhead_triceps: 'triceps', pajaro: 'hombro_post',
  invertido: 'tiron_h', fondos: 'fondos', deadbug: 'deadbug', press_banda: 'empuje_h',
};
// Guía propia donde ni el patrón ni el dibujo describen el ejercicio
// (tanda 1 de catálogo, 2026-12-31).
const GUIA_EJERCICIO = {
  'patada-gluteo-polea': 'patada_gluteo', 'patada-gluteo-banda': 'patada_gluteo',
  'puente-gluteo-una-pierna': 'puente', 'hip-thrust-mancuerna': 'puente', 'puente-gluteo-barra': 'puente',
  'rueda-abdominal': 'rueda', 'press-pallof': 'core_antirrotacion', 'elevacion-rodillas-colgado': 'core_elevacion',
  'elevacion-piernas-banco': 'core_elevacion', 'elevacion-piernas': 'core_elevacion',
  'curl-muneca': 'antebrazo', 'extension-muneca-barra': 'antebrazo',
  'curl-muneca-banda': 'antebrazo', 'rodillo-muneca': 'antebrazo', 'paseo-granjero': 'agarre',
  'pullover-mancuerna': 'pullover', 'pullover-polea-cuerda': 'pullover', 'pullover-barra-inclinado': 'pullover',
  'fondos-paralelas': 'fondos', 'fondos-maquina-sentado': 'fondos',
  'flexiones-pies-elevados': 'flexion', 'flexiones-arquero': 'flexion', 'flexiones-manos-elevadas': 'flexion',
  'frontal-polea-cuerda': 'frontal_elevacion', 'elevacion-frontal-bandas': 'frontal_elevacion',
  'jumping-jacks': 'salto', 'salto-comba': 'salto', 'thruster-mancuernas': 'thruster',
  'remo-ergometro': 'cardio', 'bicicleta-estatica': 'cardio', 'ergometro-esqui': 'cardio',
  'tibial-banda': 'tibial', 'sentadilla-sissy': 'sissy', 'sentadilla-sissy-mancuerna': 'sissy',
  'curl-nordico-asistido': 'nordico', 'press-landmine': 'landmine',
  'subida-cajon': 'unilateral_pierna', 'pistol-asistida': 'unilateral_pierna',
  'extension-lumbar-romano': 'superman', 'plancha-toque-hombro': 'plancha', 'zancada-lateral': 'unilateral_pierna',
  'pike': 'pike',
  // Tanda 7 máquinas+polea: guía de su movimiento, no la genérica que
  // describía otro (remo con codos atrás, patada trasera, antebrazo apoyado).
  'remo-escapular-en-maquina-con-pecho-apoyado': 'escapular',
  'retraccion-escapular-en-polea-sentado': 'escapular',
  'patada-lateral-de-gluteo-en-polea-baja': 'abductores',
  'rodillo-de-muneca-en-polea': 'antebrazo_giro',
  // Tanda 7 barra 7C-1: guía de su movimiento, no la genérica que
  // describía otro (landmine a una mano en press a dos manos, bisagra
  // de rodillas casi fijas en la sentadilla hexagonal, codos quietos
  // en el arrastrado, talones en el suelo con los talones en la cuña).
  'press-con-barra-anclada-a-dos-manos-de-pie-para-pecho': 'empuje_h',
  'press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho': 'empuje_h',
  'peso-muerto-con-barra-hexagonal': 'sentadilla',
  'curl-arrastrado-con-barra': 'curl_arrastrado',
  'sentadilla-con-barra-y-talones-elevados': 'sentadilla_talones',
  // Tanda 7 mancuernas 7D-1: guía de su movimiento, no la genérica que
  // describía otro (codos quietos en el arrastrado, talones en el suelo
  // con los talones en la cuña, tronco vertical en las inclinadas).
  'curl-arrastrado-con-mancuernas': 'curl_arrastrado',
  'sentadilla-con-mancuerna-al-pecho-y-talones-elevados': 'sentadilla_talones',
  'zancada-inversa-inclinado-adelante-con-mancuernas': 'zancada_inclinada',
  'sentadilla-bulgara-inclinado-adelante-con-mancuernas': 'zancada_inclinada',
  'sentadilla-dividida-inclinado-adelante-con-mancuernas': 'zancada_inclinada',
  'zancada-caminando-inclinado-adelante-con-mancuernas': 'zancada_inclinada',
  // Tanda 7 banda 7E-1: guía de su movimiento, no la genérica que
  // describía otro (talones en el suelo, tronco vertical, una pierna).
  'sentadilla-con-banda-y-talones-elevados': 'sentadilla_talones',
  'sentadilla-bulgara-con-banda-inclinado-adelante': 'zancada_inclinada',
  'desplazamiento-lateral-profundo-con-banda-para-aductores': 'cosaca',
  // Tanda 7 corporal 7F-1: guía de su movimiento (ver GUIA).
  'sujecion-isometrica-en-dominada-con-barbilla-sobre-la-barra': 'sujecion_arriba',
  'extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo': 'superman',
  'sentadilla-patinador-a-una-pierna': 'patinador',
  'curl-femoral-isometrico-en-puente': 'puente',
  'compresion-de-piernas-sentado': 'core_elevacion',
  'sujecion-en-l-en-paralelas': 'sujecion_l',
  'sujecion-en-l-en-el-suelo': 'sujecion_l',
  'sujecion-colgado-de-barra': 'sujecion_colgado',
  'sujecion-colgado-a-una-mano-asistido': 'sujecion_colgado',
  'sujecion-colgado-con-toalla': 'sujecion_colgado',
  'plancha-copenhague-con-apoyo-corto': 'aductores_isometrico',
  'plancha-copenhague-con-apoyo-largo': 'aductores_isometrico',
  'plancha-copenhague-con-movimiento-de-pierna': 'aductores_isometrico',
  'plancha-copenhague-con-rodilla-apoyada': 'aductores_isometrico',
  'aduccion-isometrica-con-bloque-entre-las-rodillas-en-puente': 'aductores_isometrico',
  // Tanda 7 resto 7G-1: guía de su movimiento (ver GUIA).
  'sentadilla-con-pesas-rusas-y-talones-elevados': 'sentadilla_talones',
  'sentadilla-sobre-la-cabeza-con-disco': 'sentadilla_sobrecabeza',
  'sujecion-de-disco-con-pinza-de-dedos': 'pinza_isometrica',
  'sujecion-de-dos-discos-con-pinza-de-dedos': 'pinza_isometrica',
  'aduccion-isometrica-con-balon-sentado': 'aductores_isometrico',
  'enrollado-de-toalla-con-peso': 'antebrazo_giro',
  'salto-a-la-comba-a-una-pierna': 'comba',
  'salto-a-la-comba-alterno': 'comba',
  'rueda-abdominal-de-pie-asistida-con-banda': 'rueda_de_pie',
};
// Clave de guía resuelta de un ejercicio (para el lint de coherencia).
export function guiaClave(ej) {
  if (GUIA_EJERCICIO[ej?.id]) return GUIA_EJERCICIO[ej.id];
  const mov = movimientoNombre(ej);
  if (mov) return mov[1];
  if (ej?.soloBiblioteca) return null;
  const tipo = tipoDibujo(ej);
  if (GUIA[tipo]) return tipo;
  if (GUIA_ALIAS[tipo] && GUIA[GUIA_ALIAS[tipo]]) return GUIA_ALIAS[tipo];
  return null;
}
export function guiaEjercicio(ej) {
  const g = GUIA[guiaClave(ej)] ||
    { resp: 'Respira de forma constante, sin aguantar el aire.', errores: [], claves: [] };
  // Los pasos salen de la descripción, una frase por paso. Sin
  // descripción propia (biblioteca), el paso a paso honesto es el
  // inicio/fin de su movimiento: el coach lo cubre sin inventar
  // agarres ni posiciones que no constan.
  const pasosDesc = (ej.desc || '').split(/(?<=\.)\s+/).map(s => s.trim()).filter(Boolean);
  const pasos = pasosDesc.length ? pasosDesc : (ej.soloBiblioteca ? pasosDibujo(ej) : []);
  return { pasos, ...g };
}

export { porId };
