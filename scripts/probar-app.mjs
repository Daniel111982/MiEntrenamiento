// probar-app.mjs · Herramienta de pruebas de DanTal (pedida por Daniel
// el 2026-12-26: «pruebas como las que realizo yo y detecte errores como
// los que te estoy diciendo ya que no saltaron en la auditoría»).
//
// Uso:  node scripts/probar-app.mjs           (todo, ~1-2 min máximo)
//       node scripts/probar-app.mjs --rapido  (sin pintar pantallas;
//       incluye siempre la puerta de publicación de catálogo tandas 1-7:
//       si falta o falla alguna, sale con 1 y no se publica)
// Sale con 1 si algo falla. Sin dependencias: Node pelado, como el resto
// de la app (sin npm ni compilación). Reutiliza las regresiones que ya
// existían (scripts/lint-catalogo.mjs y scripts/auditar-acciones.mjs).
//
// Qué imita de Daniel en su móvil:
//   1. Abre las 91 pantallas vacías, con datos tipo Google Health y con
//      datos antiguos/raros. Si una se cae, dice cuál y por qué.
//   2. Desliza de lado: ninguna pantalla debe moverse lateralmente
//      (anchos mínimos, tablas fuera de su contenedor, grids, imágenes).
//   3. Toca botones: pestañas y segmentos a rutas reales, toda acción
//      con handler, y el patrón `const x = x(...)` que dejó Evoluciona
//      muerto en la 2.64.
//   4. Pregunta al coach (incluida la canela de Ceilán/casia y dictar su
//      desayuno): respuesta con límite de tiempo, sin cifras inventadas,
//      y la IA simulada en éxito/error/espera agotada/sin red/sin
//      sesión nunca se queda «pensando» (el error de la 2.66).
//   5. Lee los textos: español claro sin jerga sin explicar (Running,
//      coach y Snack permitidos), sin undefined/NaN pintados y
//      contadores reales (220 recetas, no 432).
//   6. Catálogo de 228 ejercicios con la misma estructura (lint).
//   7. Calendario día a día contra la próxima de Hoy, navegación
//      Hoy/Semana y mover/intercambiar/saltar (2.71).
//   8. Arranque: precarga del service worker en presupuesto, versiones
//      coherentes y sintaxis de todo el JS.
//   9. Cifras del panel de administración contra su fuente real: total
//      único que ven las cuentas con desglose serie/servidor/supermercado
//      (2.72, el 67/563 de la captura de Daniel).
//  10. Fase 1 de verificación (2.74): las 13 rutas con parámetro se
//      pintan con entidades reales (antes 9 devolvían null con el id
//      inventado «sentadilla-con-barra» y contaban como ok, y así
//      escapó la ficha de receta rota); null en una ruta de detalle
//      con entidad es fallo. Barrido estructural de las 220 fichas de
//      receta y las 228 de ejercicio, y registro de regresiones por
//      clase ejecutado siempre (REGISTRO_REGRESIONES).
//
// Nunca se cuelga: cada prueba tiene límite de tiempo y las pantallas se
// pintan en procesos hijos con límite duro que se matan si se pasan (un
// harness que cargaba la app entera se colgó ~50 min el 2026-12-26).
//
// 2.68, ideas robadas a herramientas conocidas sin adoptarlas (todas
// piden npm y varias navegador real; DanTal no usa npm):
//   - Playwright/Testing Library: probar como usa la app una persona y
//     aserciones de ausencia («esto NO debe aparecer»).
//   - Cypress/MSW: red simulada con handlers declarados, registro de
//     peticiones y fallo ante petición no declarada; así se comprueba
//     que una pregunta general SÍ llega a la IA (1 petición) y una
//     local segura NO la llama (0 peticiones).
//   - Jest: casos dorados e instantánea semántica pequeña (texto visible
//     normalizado), no snapshots gigantes que se aprueban sin leer.
//   - Pact/contrato: forma exacta de petición/respuesta cliente↔Edge
//     Function, incluidos errores; el servidor real se verifica tras
//     desplegar mirando sus registros (ningún mock prueba eso).
//   - Lighthouse: presupuestos (turnos y caracteres visibles en la hoja
//     del coach, mensajes enviados a la IA, y desde la 2.70 altura de
//     lectura de la hoja en móvil tipo y con teclado simulado) que fallan.
//   - Property-based: frases generadas con semilla fija (alimentos ×
//     patrones) que nunca deben caer en un tema local equivocado.
//
// Lo que NO puede probar sin navegador real ni el móvil de Daniel (queda
// declarado en el informe, no fingido): el desplazamiento lateral real
// con el dedo, el teclado abierto, el micrófono, el temporizador sobre
// la serie, temas claro/oscuro renderizados y la IA real con su sesión.
import { readFileSync, readdirSync, existsSync, statSync, writeFileSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const leer = r => readFileSync(join(RAIZ, r), 'utf8');
const LIMITE_PRUEBA_MS = 20000;
const LIMITE_HIJO_MS = 90000;

// =====================================================================
// Detectores puros (los mismos que se verifican contra los errores
// históricos en la autoprueba: si un detector deja de cazar su error,
// la autoprueba falla).
// =====================================================================

// Sombreado mortal: `const lista = lista(...)` lanza ReferenceError
// siempre (la constante se sombrea a sí misma). Dejó Evoluciona muerto.
export function detectarSombreado(texto, archivo = '') {
  const hallazgos = [];
  const re = /\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\1\s*\(/g;
  for (const m of texto.matchAll(re)) {
    const linea = texto.slice(0, m.index).split('\n').length;
    hallazgos.push(`${archivo}:${linea} «${m[0]}» se sombrea a sí mismo y lanza siempre`);
  }
  return hallazgos;
}

// Animación de la ficha rápida o que se descompone (tanda 2 de la
// auditoría de los 228; Daniel, 2027-01-01: «muy rápido y la máquina se
// descompone en varias piezas»). Caza el estado anterior: fundido de
// 2,4 s sin pausa bastante, medio animado servido antes que el fundido
// gobernado (el -mov.webp de 1,32 s por ciclo o un GIF del repositorio,
// cuya velocidad un <img> no deja gobernar) y los 7 con inicio/fin de
// escena distinta sin corte seco registrado.
export function detectarAnimacionDescompuesta(css, app, sinFundido = {}) {
  const hallazgos = [];
  const dur = css.match(/\.visor-fundido \.fundido-b \{ animation: fundido-medios ([\d.]+)s/);
  if (!dur) hallazgos.push('sin fundido inicio/fin gobernado en CSS');
  else if (Number(dur[1]) < 3.6 || Number(dur[1]) > 4) {
    hallazgos.push(`fundido a ${dur[1]} s: fuera de 3,6-4 s con pausa en los extremos`);
  }
  if (!/@keyframes fundido-medios \{ 0%, 35% \{ opacity: 0; \} 65%, 100% \{ opacity: 1; \} \}/.test(css)) {
    hallazgos.push('fundido sin pausa del 35 % en los extremos (doble imagen fantasma larga)');
  }
  if (!/\.visor-corte \.fundido-b \{ animation: corte-medios [\d.]+s linear infinite alternate; \}/.test(css)
    || !/@keyframes corte-medios \{ 0%, 49\.9% \{ opacity: 0; \} 50%, 100% \{ opacity: 1; \} \}/.test(css)) {
    hallazgos.push('sin corte seco para inicio/fin de escena distinta: el fundido descompone la máquina');
  }
  const iFundido = app.indexOf('mediaIni && mediaFin && !esGifDelRepositorio(e.id)');
  const iGif = app.indexOf("capaVisor(gif, `Animación del movimiento");
  if (iFundido < 0 || iGif < 0 || iFundido > iGif) {
    hallazgos.push('la ficha sirve el medio animado (-mov.webp/GIF) antes que el fundido gobernado');
  }
  if (!app.includes('SIN_FUNDIDO_ESCENA_DISTINTA[e.id]') || !app.includes('visor-corte')) {
    hallazgos.push('la ficha no aplica el corte seco a los ejercicios sin escena compartida');
  }
  for (const id of ['bulgara', 'sentadilla-pared', 'laterales-bandas', 'ytw',
    'hip-thrust-maquina', 'press-suelo-mancuernas', 'thruster-mancuernas']) {
    if (!sinFundido[id]) hallazgos.push(`${id}: inicio/fin de escena distinta sin prohibir el fundido`);
  }
  return hallazgos;
}

// Recorrido invertido o inicio≈fin sin recorrido (tanda 3 de la
// auditoría de los 228; orden confirmado por Daniel, 2027-01-01
// 22:34). reales/esperadas: id -> [huella inicio, huella fin, huella
// movimiento] del medio propio revisado visualmente (inicio = paso 1,
// fin = paso 2, con recorrido visible). Caza el estado de la
// auditoría sobre la 2.113: extremos cruzados, inicio y fin iguales
// o casi (sin recorrido) y medios sustituidos sin revisar.
export function detectarRecorridoInvertido(reales = {}, esperadas = {}) {
  const hallazgos = [];
  for (const [id, esp] of Object.entries(esperadas)) {
    const real = reales[id];
    if (!real) { hallazgos.push(`${id}: sin medio propio inicio/fin que revisar`); continue; }
    if (real[0] === real[1]) hallazgos.push(`${id}: inicio y fin idénticos, sin recorrido`);
    if (real[0] === esp[1] && real[1] === esp[0]) {
      hallazgos.push(`${id}: recorrido invertido, inicio y fin están cruzados`);
    } else {
      if (real[0] !== esp[0]) hallazgos.push(`${id}: inicio sustituido sin revisión visual`);
      if (real[1] !== esp[1]) hallazgos.push(`${id}: fin sustituido sin revisión visual`);
    }
    if (real[2] !== esp[2]) hallazgos.push(`${id}: movimiento sustituido sin revisión visual`);
  }
  return hallazgos;
}

// Texto/pasos/músculo contra el medio (tanda 4 resto MAL de la
// auditoría de los 228; orden confirmado por Daniel, 2027-01-01
// 22:34). fichas: id -> { nombre, desc, nota, pasos, musculos,
// equipo, tecnica } de la ficha servida. Cada regla es el rasgo que
// el medio propio inicio/fin revisado visualmente contra la 2.130
// muestra de verdad; la autoprueba lo enfrenta al texto anterior
// (face-pull de rodillas, ytw en banco inclinado, curl femoral con
// toalla, gemelos con talones por debajo, pullover con maneral en D,
// músculo marcado de otro ejercicio…).
export function detectarTextoContraMedio(fichas = {}) {
  const hallazgos = [];
  const texto = f => `${f?.nombre || ''} ${f?.desc || ''} ${f?.nota || ''} ${(f?.pasos || []).join(' ')}`;
  const reglas = [
    ['sentadilla-barra', f => /sobre los trapecios/i.test(f.desc), 'la barra va sobre los trapecios, no barra baja'],
    ['sentadilla-peso', f => /brazos a los lados/i.test(f.pasos?.[0] || ''), 'el inicio es con los brazos a los lados'],
    ['remo-bandas', f => /tronco inclinado/i.test(f.desc), 'el remo es con el tronco inclinado'],
    ['superman', f => !/y lleva los codos hacia las costillas/i.test(texto(f)), 'los brazos se elevan extendidos, sin llevar los codos a las costillas'],
    ['curl-femoral-fitball', f => f.equipo?.includes('balon') && /balón/i.test(texto(f)) && !/toalla/i.test(texto(f)), 'es con balón de ejercicio, no con toalla deslizante'],
    ['flexiones-diamante', f => /manos juntas/i.test(f.desc) && f.tecnica?.agarre === 'estrecho', 'las manos van juntas bajo el pecho'],
    ['curl-mancuernas', f => f.tecnica?.lado === 'bilateral' && !/alterna|girando/i.test(f.desc), 'los dos brazos a la vez, palmas arriba desde el inicio'],
    ['fondos-banco', f => /piernas extendidas/i.test(f.desc) && !/silla/i.test(texto(f)), 'es en banco con las piernas extendidas'],
    ['face-pull', f => f.tecnica?.posicion === 'de-pie' && f.tecnica?.maneral === 'cuerda' && !/de rodillas/i.test(f.desc), 'es de pie con cuerda, no de rodillas'],
    ['ytw', f => f.tecnica?.apoyo === 'suelo' && !f.equipo?.includes('banco') && !/banco inclinado/i.test(texto(f)), 'es boca abajo en el suelo, no en banco inclinado'],
    ['burpees', f => /plancha/i.test(f.pasos?.[1] || ''), 'el paso 2 es la plancha con el pecho cerca del suelo'],
    ['prensa-horizontal', f => f.tecnica?.posicion === 'sentado' && /^Sentado/.test(f.pasos?.[0] || ''), 'es sentado, no tumbado'],
    ['pullover-polea-cuerda', f => f.tecnica?.maneral === 'cuerda', 'el maneral es la cuerda, no un agarre en D'],
    ['pajaros-polea-cruzada', f => f.tecnica?.alturaPolea === 'alta' && /poleas altas/i.test(f.desc), 'las poleas van altas y cruzadas'],
    ['press-frances-barra-z', f => /extendidos/.test(f.pasos?.[0] || '') && /hacia la frente/.test(f.pasos?.[1] || ''), 'inicio con brazos extendidos y fin hacia la frente'],
    ['elevacion-frontal-bandas', f => /asas/i.test(f.desc), 'se agarran las asas de la banda'],
    ['paseo-granjero', f => f.musculos?.includes('antebrazos') && !f.musculos?.includes('cuadriceps') && !f.musculos?.includes('gemelos'), 'el músculo marcado es antebrazo/trapecio, no cuádriceps ni gemelos'],
    ['dominadas-lastradas', f => f.musculos?.includes('espalda') && !f.musculos?.includes('pecho'), 'el músculo marcado es la espalda, no el pecho'],
    ['toque-talones-alterno', f => f.musculos?.includes('abdomen') && !f.musculos?.includes('pecho') && /brazos a los lados/i.test(f.pasos?.[0] || ''), 'el músculo marcado es el abdomen y el inicio es centrado con brazos a los lados'],
    ['gemelos-pie', f => /pie plano/i.test(f.pasos?.[0] || '') && !/baja estirando los talones por debajo/i.test(f.desc), 'el inicio es pie plano, no talones por debajo del escalón'],
    ['gemelos-maquina', f => /pie plano/i.test(f.pasos?.[0] || ''), 'el inicio es pie plano en la plataforma'],
    ['gemelos-prensa', f => /pie plano/i.test(f.pasos?.[0] || ''), 'el inicio es pie plano en la plataforma'],
    ['gemelos-una-pierna', f => /pie plano/i.test(f.pasos?.[0] || '') && f.tecnica?.apoyo === 'agarrado' && !f.equipo?.includes('mancuernas'), 'es pie plano agarrado a un apoyo y sin mancuerna'],
  ];
  for (const [id, cumple, rasgo] of reglas) {
    const f = fichas[id];
    if (!f) { hallazgos.push(`${id}: sin ficha que revisar contra su medio`); continue; }
    if (!cumple(f)) hallazgos.push(`${id}: texto/pasos/músculo contra el medio revisado (${rasgo})`);
  }
  return hallazgos;
}

// Dudoso sin resolver o resuelto contra el medio (tanda 5 de la
// auditoría de los 228; orden confirmado por Daniel, 2027-01-01
// 22:34). fichas: id -> { nombre, desc, nota, pasos, musculos, equipo,
// tecnica, medioPropio } y gifRepo: ids servidos con GIF del
// repositorio. Cada regla es el rasgo que el medio ampliado revisado
// contra la 2.131 muestra de verdad; la autoprueba lo enfrenta al
// estado anterior (remo alto con pecho apoyado y respaldo detrás,
// extensión con barra en V y medio de barra recta, remo en máquina
// «pecho apoyado o espalda recta», bicicleta sin medio propio servida
// con el GIF cuya velocidad no se gobierna, sissy sin banco…).
export function detectarDudosoContraMedio(fichas = {}, gifRepo = []) {
  const hallazgos = [];
  const texto = f => `${f?.nombre || ''} ${f?.desc || ''} ${f?.nota || ''} ${(f?.pasos || []).join(' ')}`;
  const reglas = [
    ['peso-muerto-rumano', f => f.tecnica?.implemento === 'barra' && /cadera atrás/i.test(f.desc), 'bisagra con barra pegada a las piernas'],
    ['remo-maquina', f => f.tecnica?.apoyo === 'pecho-apoyado' && /pecho apoyado/i.test(f.pasos?.[0] || '') && !/o espalda recta/i.test(texto(f)), 'pecho apoyado en el respaldo, sin alternativa genérica'],
    ['jalon', f => f.tecnica?.agarre === 'ancho-prono' && f.tecnica?.maneral === 'barra-ancha', 'barra ancha al pecho con agarre abierto'],
    ['curl-toalla', f => /codos a 90/i.test(texto(f)) && f.medioPropio, 'toalla pisada en el centro, dos extremos tensos y codos a 90°'],
    ['extension-triceps-polea', f => f.tecnica?.maneral === 'barra-recta' && /barra recta/i.test(f.desc), 'barra recta como el medio, no barra en V'],
    ['elevacion-piernas', f => f.tecnica?.posicion === 'colgado' && /piernas rectas/i.test(f.desc), 'colgado con las piernas rectas hasta la horizontal'],
    ['crunch-polea', f => f.tecnica?.posicion === 'de-rodillas' && f.tecnica?.maneral === 'cuerda', 'de rodillas con la cuerda junto a la cabeza'],
    ['remo-invertido-supino', f => f.tecnica?.agarre === 'medio-supino' && /palmas hacia ti/i.test(f.desc), 'barra baja con agarre supino'],
    ['dominadas-supinas', f => f.tecnica?.agarre === 'medio-supino' && f.tecnica?.posicion === 'colgado', 'palmas hacia ti hasta pasar la barbilla'],
    ['curl-predicador-barra-z', f => f.tecnica?.implemento === 'barra-z' && /pupitre predicador/i.test(f.desc), 'barra Z con los codos en el pupitre'],
    ['press-hombros-polea', f => f.tecnica?.alturaPolea === 'baja' && f.tecnica?.posicion === 'de-pie', 'de pie entre dos poleas bajas'],
    ['remo-alto-pecho-maquina', f => f.tecnica?.apoyo === 'espalda-apoyada' && /espalda apoyada en el respaldo/i.test(f.desc) && !/pecho apoyado/i.test(texto(f)), 'espalda en el respaldo, no pecho apoyado'],
    ['pullover-barra-inclinado', f => /banco inclinado/i.test(f.nombre) && /detrás de la cabeza/i.test(f.desc), 'barra en arco en banco inclinado'],
    ['sentadilla-sissy-mancuerna', f => f.tecnica?.unidades === 1 && f.tecnica?.apoyo === 'banco' && f.equipo?.includes('banco') && /mano libre apoyada en un banco/i.test(f.desc), 'una mancuerna, mano en el banco y de puntillas inclinada atrás'],
    ['bicicleta-estatica', f => f.medioPropio && f.tecnica?.posicion === 'sentado', 'medio propio inicio/fin con fundido gobernado'],
  ];
  for (const [id, cumple, rasgo] of reglas) {
    const f = fichas[id];
    if (!f) { hallazgos.push(`${id}: dudoso sin ficha que revisar contra su medio ampliado`); continue; }
    if (!cumple(f)) hallazgos.push(`${id}: dudoso resuelto contra el medio revisado (${rasgo})`);
  }
  for (const id of gifRepo) {
    hallazgos.push(`${id}: servido con GIF del repositorio cuya velocidad no se puede gobernar`);
  }
  return hallazgos;
}

// Vídeo de otra variante (tanda 6 vídeos de la auditoría de los 228;
// orden confirmado por Daniel, 2027-01-01 22:34). videos: mapa
// id -> id de YouTube servido; retirados: VIDEOS_RETIRADOS. El título
// no prueba la variante: en la tanda 6 se vio el contenido de los 70
// vídeos que quedaban y 9 enseñaban otra (zancada sin mancuernas,
// jalón con banda sentado y no de rodillas, gemelos en máquina/polea y
// no corporal en escalón, curl con toalla de rodillas, press francés
// de pie y no sentado, pájaros con pecho apoyado, patada de glúteo de
// rodillas en la máquina, y dos con cuerda/soga en fichas de barra
// recta reasignados a su ficha de cuerda). La autoprueba lo enfrenta
// al mapa anterior a la tanda 6.
export function detectarVideoContraVariante(videos = {}, retirados = {}) {
  const hallazgos = [];
  const mal = {
    'zancada-mancuernas': 'zancada sin material en la ficha con dos mancuernas',
    'jalon-bandas': 'sentado en banco en la ficha de rodillas',
    'gemelos-pie': 'en máquina/polea en la ficha corporal en escalón',
    'curl-toalla': 'de rodillas en la ficha de pie pisando la toalla',
    'press-frances': 'de pie en la ficha sentado',
    'pajaro': 'con pecho apoyado en la ficha inclinado libre',
    'patada-gluteo': 'de rodillas en la máquina en la ficha de pie apoyado',
    'curl-polea': 'con soga y palmas enfrentadas en la ficha de barra recta',
    'extension-triceps-polea': 'con cuerda en la ficha de barra recta',
  };
  for (const [id, rasgo] of Object.entries(mal)) {
    if (videos[id]) hallazgos.push(`${id}: vídeo de otra variante (${rasgo})`);
  }
  for (const id of Object.keys(retirados)) {
    if (videos[id]) hallazgos.push(`${id}: vídeo retirado presente en el mapa`);
  }
  if (videos['curl-martillo-cuerda'] !== 'lI5r6DnQhC4') {
    hallazgos.push('curl-martillo-cuerda: el curl con soga verificado no está en su ficha');
  }
  if (videos['extension-triceps-cuerda'] !== 'HAS8uy73HqM') {
    hallazgos.push('extension-triceps-cuerda: la extensión con cuerda verificada no está en su ficha');
  }
  const vistos = new Map();
  for (const [id, vid] of Object.entries(videos)) {
    if (!/^[A-Za-z0-9_-]{11}$/.test(vid || '')) hallazgos.push(`${id}: id de vídeo no válido`);
    if (vistos.has(vid)) hallazgos.push(`${id}: mismo vídeo que ${vistos.get(vid)} (dos variantes, un vídeo)`);
    else vistos.set(vid, id);
  }
  return hallazgos;
}


// Texto/datos genéricos de la biblioteca contra su medio (tanda 7
// máquinas+polea, barra/barra Z, mancuernas, banda, corporal y resto de la
// auditoría de los 656, 2027-01-02; Daniel 12:51, 13:07, 13:20, 13:33, 13:51 y 14:12: preparar en local sin generar
// imágenes). fichas: id -> { nombre, patron, pasos, claves, guia,
// tecnica }. Cada regla es el rasgo que el medio inicio/fin auditado
// muestra de verdad; la autoprueba lo enfrenta al estado anterior
// (pasos genéricos por movimiento, lado bilateral en imagen a una
// pierna/pie/mano, «tumbado» sentado o con la espalda en el banco,
// frontal en hombro_lat, tirón parcial en tiron_h, hexagonal como
// bisagra de rodillas casi fijas, pausas sin mencionar, guía de
// remo/patada trasera/antebrazo apoyado/landmine a una mano/codos
// quietos/talones en el suelo).
export function detectarTextoDatosTanda7(fichas = {}) {
  const hallazgos = [];
  const pasos = f => (f?.pasos || []).join(' ');
  const todo = f => `${f?.nombre || ''} ${pasos(f)} ${(f?.claves || []).join(' ')}`;
  const reglas = [
    ['press-cerrado-en-multipower', f => /brazos extendidos/.test(f.pasos?.[0] || '') && /Baja la barra al pecho/.test(f.pasos?.[1] || ''), 'inicio extendido y fin con la barra en el pecho, como la imagen'],
    ['extension-de-triceps-con-peso-corporal-en-multipower', f => /brazos extendidos/.test(f.pasos?.[0] || '') && /Flexiona los codos/.test(f.pasos?.[1] || ''), 'inicio extendido y fin flexionado, como la imagen'],
    ['extension-de-triceps-tumbado-en-multipower-con-agarre-estrecho', f => /brazos extendidos/.test(f.pasos?.[0] || '') && /hacia la frente/.test(f.pasos?.[1] || ''), 'inicio extendido y fin con la barra en la frente, como la imagen'],
    ['curl-femoral-en-maquina-de-palanca-de-pie', f => f.tecnica?.lado === 'unilateral' && /una pierna apoyada/.test(f.pasos?.[0] || ''), 'a una pierna, no bilateral'],
    ['elevacion-de-gemelos-tumbado-en-prensa-horizontal', f => /sentado en prensa horizontal/i.test(f.nombre || '') && !/tumbado/i.test(todo(f)), 'sentado reclinado en prensa horizontal, no tumbado'],
    ['remo-escapular-en-maquina-con-pecho-apoyado', f => f.guia === 'escapular' && /sin flexionar los codos/.test(f.pasos?.[1] || '') && !/codos atrás/i.test(todo(f)), 'escapular con brazos rectos, no remo con codos atrás'],
    ['prensa-de-piernas-a-una-pierna', f => /un pie en el centro/.test(f.pasos?.[0] || ''), 'un pie en la plataforma, no pies en plural'],
    ['prensa-de-piernas-con-pies-bajos', f => /pies bajos/.test(f.pasos?.[0] || '') && !/centro de la plataforma/.test(pasos(f)), 'pies bajos, no en el centro'],
    ['extension-inversa-de-cadera-en-multipower', f => /piernas abajo flexionadas/.test(f.pasos?.[0] || ''), 'inicio con las piernas abajo flexionadas'],
    ['extension-inversa-de-cadera-en-maquina', f => /piernas abajo flexionadas/.test(f.pasos?.[0] || ''), 'inicio con las piernas abajo flexionadas'],
    ['extension-de-cadera-en-maquina-de-pie', f => /adelantada en la plataforma/.test(f.pasos?.[0] || '') && !/pierna de trabajo atrás/.test(pasos(f)), 'inicio con la pierna adelantada, no atrás'],
    ['extension-de-cadera-de-rodillas-en-multipower', f => /^De rodillas/.test(f.pasos?.[0] || ''), 'de rodillas bajo la barra'],
    ['extension-de-cadera-en-maquina-a-una-pierna-de-pie', f => /a una pierna/.test(f.pasos?.[0] || '') && /adelantada/.test(f.pasos?.[0] || ''), 'a una pierna adelantada en la plataforma'],
    ['hip-thrust-a-una-pierna-en-maquina', f => /^Sentado reclinado/.test(f.pasos?.[0] || '') && !/tumbado/i.test(todo(f)), 'sentado reclinado en la máquina, no tumbado'],
    ['press-de-pecho-en-polea-baja-hacia-arriba', f => /junto a la cadera/.test(f.pasos?.[0] || '') && /hacia arriba/.test(f.pasos?.[1] || ''), 'inicio con las manos abajo junto a la cadera'],
    ['aperturas-en-polea-alta-a-una-mano', f => /brazo abierto arriba/.test(f.pasos?.[0] || '') && /frente del abdomen/.test(f.pasos?.[1] || ''), 'a una mano hasta el frente del abdomen'],
    ['retraccion-escapular-en-polea-sentado', f => f.guia === 'escapular' && /sin flexionar los codos/.test(f.pasos?.[1] || '') && !/codos atrás/i.test(todo(f)), 'escapular con brazos rectos, no remo con codos atrás'],
    ['rotacion-interna-en-polea-a-una-mano', f => /girado hacia fuera/.test(f.pasos?.[0] || '') && /hacia dentro/.test(f.pasos?.[1] || ''), 'inicio girado hacia fuera, no antebrazo al frente'],
    ['curl-en-polea-alta-a-una-mano', f => /codo a la altura del hombro/.test(f.pasos?.[0] || '') && !/codos pegados/.test(todo(f)), 'codo a la altura del hombro, no pegado al cuerpo'],
    ['curl-en-polea-alta-alterno', f => /codos a la altura de los hombros/.test(f.pasos?.[0] || '') && /alterna/.test(f.pasos?.[1] || '') && !/codos pegados/.test(todo(f)), 'codos a la altura de los hombros y alterno'],
    ['extension-de-triceps-sobre-la-cabeza-en-polea-baja', f => /junto a la cabeza/.test(f.pasos?.[0] || '') && /sobre la cabeza/.test(f.pasos?.[1] || '') && !/junto al cuerpo/.test(pasos(f)), 'codos junto a la cabeza, no junto al cuerpo'],
    ['extension-de-triceps-en-polea-tras-la-nuca-a-una-mano', f => /tras la nuca/.test(f.pasos?.[0] || '') && /sobre la cabeza/.test(f.pasos?.[1] || '') && !/junto al cuerpo/.test(pasos(f)), 'tras la nuca, no codos junto al cuerpo'],
    ['patada-lateral-de-gluteo-en-polea-baja', f => f.guia === 'abductores' && /hacia el lado/.test(f.pasos?.[1] || '') && !/pierna de trabajo atrás|extiende la cadera/i.test(todo(f)), 'patada lateral, no patada trasera'],
    ['abduccion-de-cadera-en-polea-sentado', f => /pierna que trabaja/.test(f.pasos?.[0] || '') && !/Abre las piernas/.test(todo(f)), 'a una pierna, no abre las piernas en plural'],
    ['rodillo-de-muneca-en-polea', f => f.guia === 'antebrazo_giro' && /^De pie, brazos al frente/.test(f.pasos?.[0] || '') && !/antebrazo apoyado/i.test(todo(f)), 'de pie con los brazos al frente, no antebrazo apoyado'],
    ['hip-thrust-en-polea', f => /Espalda alta en el banco/.test(f.pasos?.[0] || '') && !/tumbado/i.test(todo(f)), 'espalda en el banco, no tumbado'],
    ['elevacion-tibial-anterior-en-polea-sentado', f => f.tecnica?.lado === 'unilateral' && /un pie con el cable/.test(f.pasos?.[0] || ''), 'a un pie, no bilateral'],
    ['elevacion-tibial-anterior-en-polea-de-pie', f => f.tecnica?.lado === 'unilateral' && /un pie con el cable/.test(f.pasos?.[0] || ''), 'a un pie, no bilateral'],
    ['elevacion-frontal-en-polea-a-una-mano', f => f.patron === 'hombro_front' && /al frente hasta la altura del hombro/.test(f.pasos?.[1] || ''), 'patrón hombro frontal, no lateral'],
    ['extension-de-cadera-en-polea-a-una-pierna-inclinado', f => /pierna que trabaja abajo/.test(f.pasos?.[0] || '') && !/pierna de trabajo atrás/.test(pasos(f)), 'inicio con la pierna abajo, no atrás'],
    // Barra y barra Z 7C-1: 8 invertidos en el orden de la imagen,
    // lado a una mano, patrón de bisagra, hexagonal como sentadilla,
    // 4 pausas dichas y pasos donde el genérico contradecía.
    ['tiron-parcial-con-barra-desde-soportes', f => f.patron === 'bisagra' && /en los soportes/.test(f.pasos?.[0] || '') && /de pie erguido/.test(f.pasos?.[1] || ''), 'desde los soportes hasta de pie, patrón bisagra no tiron_h'],
    ['press-cerrado-con-barra-z', f => /brazos extendidos/.test(f.pasos?.[0] || '') && /barra Z al pecho/.test(f.pasos?.[1] || ''), 'inicio extendido y fin con la barra Z en el pecho, como la imagen'],
    ['press-de-suelo-con-agarre-estrecho-con-barra', f => /en el suelo/.test(f.pasos?.[0] || '') && /brazos extendidos/.test(f.pasos?.[0] || '') && /barra al pecho/.test(f.pasos?.[1] || ''), 'en el suelo, inicio extendido y fin con la barra en el pecho'],
    ['press-jm-con-barra-libre', f => /brazos extendidos/.test(f.pasos?.[0] || '') && /hacia la garganta/.test(f.pasos?.[1] || ''), 'inicio extendido y fin con la barra hacia la garganta'],
    ['peso-muerto-con-barra-hexagonal', f => f.patron === 'sentadilla' && f.guia === 'sentadilla' && /barra hexagonal/.test(pasos(f)) && /flexionando rodillas y cadera/.test(f.pasos?.[1] || '') && !/rodillas casi fijas/.test(todo(f)), 'sentadilla dentro de la barra hexagonal, no bisagra de rodillas casi fijas'],
    ['peso-muerto-con-barra-desde-bloques', f => /sobre los bloques/.test(f.pasos?.[0] || '') && /de pie erguido/.test(f.pasos?.[1] || ''), 'desde los bloques hasta de pie, como la imagen'],
    ['peso-muerto-con-barra-y-deficit', f => /plataforma de déficit/.test(f.pasos?.[0] || '') && /de pie erguido/.test(f.pasos?.[1] || ''), 'desde la plataforma de déficit hasta de pie, como la imagen'],
    ['peso-muerto-con-barra-anclada', f => f.tecnica?.lado === 'unilateral' && /con una mano/.test(f.pasos?.[0] || '') && /cambia de mano/.test(f.pasos?.[1] || ''), 'a una mano desde abajo hasta de pie, no bilateral ni erguido de inicio'],
    ['encogimientos-de-hombros-con-barra-anclada', f => f.tecnica?.lado === 'unilateral', 'a una mano, no bilateral'],
    ['press-de-banca-con-barra-y-pausa-en-el-pecho', f => /pausa/.test(pasos(f)) && /en el pecho/.test(f.pasos?.[0] || ''), 'la pausa en el pecho se dice, no press de banca normal'],
    ['press-militar-con-barra-y-pausa', f => /pausa/.test(f.pasos?.[0] || '') && /desde la pausa/.test(f.pasos?.[1] || ''), 'la pausa se dice, no press militar normal'],
    ['sentadilla-con-barra-y-pausa-abajo', f => /pausa abajo/.test(f.pasos?.[1] || ''), 'la pausa abajo se dice, no sentadilla normal'],
    ['peso-muerto-rumano-con-barra-y-pausa-bajo-la-rodilla', f => /bajo la rodilla, pausa/.test(f.pasos?.[1] || ''), 'la pausa bajo la rodilla se dice, no rumano normal'],
    ['press-con-barra-anclada-a-dos-manos-de-pie-para-pecho', f => f.guia === 'empuje_h' && /^De pie, extremo de la barra anclada al pecho agarrado a dos manos/.test(f.pasos?.[0] || '') && /los dos brazos/.test(f.pasos?.[1] || '') && !/al hombro/.test(todo(f)), 'a dos manos con el extremo al pecho, no landmine a una mano al hombro'],
    ['press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho', f => f.guia === 'empuje_h' && /^Arrodillado, extremo de la barra anclada al pecho agarrado a dos manos/.test(f.pasos?.[0] || '') && /los dos brazos/.test(f.pasos?.[1] || '') && !/al hombro/.test(todo(f)), 'arrodillado a dos manos con el extremo al pecho, no en singular'],
    ['press-tras-nuca-sentado-con-barra', f => /tras la nuca/.test(f.pasos?.[0] || '') && /tras la nuca/.test(f.pasos?.[1] || ''), 'la barra va tras la nuca, no solo a la altura de los hombros'],
    ['curl-de-biceps-con-barra-y-agarre-ancho', f => /agarre ancho/.test(f.pasos?.[0] || '') && /codos fuera/.test(pasos(f)) && !/codos pegados/.test(todo(f)), 'codos fuera con agarre ancho, no pegados'],
    ['curl-arana-con-barra-z', f => /brazos colgando libres/.test(f.pasos?.[0] || '') && !/codos pegados/.test(todo(f)), 'brazos cuelgan por delante del banco, no codos pegados'],
    ['curl-arrastrado-con-barra', f => f.guia === 'curl_arrastrado' && /codos atrás/.test(f.pasos?.[1] || '') && /pegada al cuerpo/.test(f.pasos?.[1] || '') && !/codos pegados|sin mover los codos/.test(todo(f)), 'codos atrás con la barra pegada, no codos pegados ni quietos'],
    ['extension-de-triceps-sobre-la-cabeza-con-barra-z-sentado', f => /junto a la cabeza/.test(f.pasos?.[0] || '') && /sobre la cabeza/.test(f.pasos?.[1] || '') && !/junto al cuerpo/.test(pasos(f)), 'codos arriba junto a la cabeza, no junto al cuerpo'],
    ['extension-de-triceps-con-peso-corporal-en-barra-baja', f => /barra baja/.test(f.pasos?.[0] || '') && /cabeza bajo la barra/.test(f.pasos?.[0] || '') && !/junto al cuerpo/.test(pasos(f)), 'codos flexionados con la cabeza bajo la barra baja, no junto al cuerpo'],
    ['sentadilla-sobre-la-cabeza-con-barra', f => /barra sobre la cabeza con los brazos extendidos/.test(f.pasos?.[0] || '') && /suéltala y apártate/.test(f.pasos?.[1] || ''), 'barra sobre la cabeza con brazos extendidos y salida segura'],
    ['sentadilla-con-barra-y-talones-elevados', f => f.guia === 'sentadilla_talones' && /talones apoyados en la cuña/.test(f.pasos?.[0] || '') && /peso en el antepié/.test(pasos(f)) && !/todo el pie|Levantar los talones/.test(todo(f)), 'talones en la cuña y peso en el antepié, no todo el pie'],
    ['sentadilla-dividida-con-barra', f => /^Ya en posición dividida/.test(f.pasos?.[0] || '') && !/anchura de la cadera/.test(todo(f)), 'ya en posición dividida, no pies a la anchura de la cadera'],
    ['sentadilla-dividida-con-pie-delantero-elevado-con-barra', f => /^Ya en posición dividida, pie delantero elevado/.test(f.pasos?.[0] || '') && !/anchura de la cadera/.test(todo(f)), 'ya dividida con el pie delantero elevado, no pies a la anchura de la cadera'],
    ['buenos-dias-sentado-con-barra', f => /^Sentado en el banco/.test(f.pasos?.[0] || '') && /Inclínate sentado/.test(f.pasos?.[1] || '') && !/rodillas casi fijas/.test(todo(f)), 'inclinarse sentado, no bisagra de pie de rodillas casi fijas'],
    ['buenos-dias-con-barra-anclada', f => /extremo de la barra anclada agarrado al pecho/.test(f.pasos?.[0] || '') && /extremo al pecho/.test(f.pasos?.[1] || ''), 'el extremo va al pecho, no la barra a la espalda'],
    ['hip-thrust-con-barra-anclada', f => /^Espalda alta en el banco/.test(f.pasos?.[0] || '') && !/tumbado/i.test(todo(f)), 'espalda en el banco, no tumbado'],    // Mancuernas 7D-1: 3 invertidos en el orden de la imagen, alternos,
    // lado alternado del martillo cruzado, pausa, sujeciones y pasos
    // donde el genérico contradecía la variante o la postura.
    ['pullover-con-mancuerna-en-banco-inclinado', f => /sobre el pecho/.test(f.pasos?.[0] || '') && /tras la cabeza/.test(f.pasos?.[1] || ''), 'inicio sobre el pecho y fin tras la cabeza, como la imagen'],
    ['curl-excentrico-a-una-mano-asistido-con-mancuerna', f => /asiste para subir/.test(f.pasos?.[0] || '') && /Baja despacio/.test(f.pasos?.[1] || ''), 'inicio asistido arriba y bajada excéntrica, como la imagen'],
    ['press-jm-con-mancuernas', f => /brazos extendidos/.test(f.pasos?.[0] || '') && /hacia la garganta/.test(f.pasos?.[1] || ''), 'inicio extendido y fin hacia la garganta, como la imagen'],
    ['press-de-banca-alterno-con-mancuernas', f => /una mancuerna arriba/.test(f.pasos?.[0] || '') && /alterna/.test(f.pasos?.[1] || ''), 'alterno dicho, no bilateral'],
    ['press-inclinado-alterno-con-mancuernas', f => /una mancuerna arriba/.test(f.pasos?.[0] || '') && /alterna/.test(f.pasos?.[1] || ''), 'alterno dicho, no bilateral'],
    ['elevaciones-frontales-alternas-con-mancuernas', f => /mancuernas abajo/.test(f.pasos?.[0] || '') && /alterna/.test(f.pasos?.[1] || ''), 'alterna dicho, no los dos brazos'],
    ['curl-de-biceps-alterno-con-mancuernas-de-pie', f => /brazos estirados/.test(f.pasos?.[0] || '') && /alterna/.test(f.pasos?.[1] || ''), 'alterna dicho'],
    ['curl-de-biceps-sentado-alterno-con-mancuernas', f => /Sentado/.test(f.pasos?.[0] || '') && /alterna/.test(f.pasos?.[1] || ''), 'alterna dicho'],
    ['curl-martillo-alterno-con-mancuernas', f => /agarre martillo/.test(f.pasos?.[0] || '') && /alterna/.test(f.pasos?.[1] || ''), 'martillo y alterna dichos'],
    ['curl-martillo-cruzado-al-pecho-con-mancuernas', f => f.tecnica?.lado === 'alternado' && /agarre martillo/.test(f.pasos?.[0] || '') && /Cruza una mancuerna al pecho contrario/.test(f.pasos?.[1] || ''), 'cruzado alternado, no bilateral'],
    ['peso-muerto-rumano-con-mancuernas-y-pausa-bajo-la-rodilla', f => /Erguido/.test(f.pasos?.[0] || '') && /bajo la rodilla, pausa/.test(f.pasos?.[1] || ''), 'la pausa bajo la rodilla se dice'],
    ['peso-muerto-rumano-isometrico-a-una-pierna-con-mancuerna', f => /a una pierna/.test(f.pasos?.[0] || '') && /aguanta la posición/.test(f.pasos?.[1] || ''), 'aguantar la posición, no bisagra normal'],
    ['sujecion-de-puntillas-con-mancuerna-a-una-pierna', f => /ya de puntillas/.test(f.pasos?.[0] || '') && /Aguanta de puntillas/.test(f.pasos?.[1] || ''), 'aguantar de puntillas, no subir'],
    ['press-con-mancuernas-juntas-en-banco-inclinado', f => /mancuernas juntas/.test(f.pasos?.[0] || '') && /manteniendo las mancuernas juntas/.test(f.pasos?.[1] || ''), 'juntas también arriba'],
    ['press-cruzado-tumbado-a-una-mano-con-mancuerna', f => /junto al pecho/.test(f.pasos?.[0] || '') && /cruzando el brazo sobre el pecho/.test(f.pasos?.[1] || ''), 'cruza sobre el pecho'],
    ['elevaciones-laterales-con-recorrido-parcial-con-mancuernas', f => /mancuernas a los lados/.test(f.pasos?.[0] || '') && /recorrido parcial/.test(f.pasos?.[1] || ''), 'parcial, no brazos en cruz'],
    ['elevacion-frontal-con-pecho-apoyado-con-mancuernas', f => /Pecho apoyado/.test(f.pasos?.[0] || '') && /solo hasta la altura de los hombros/.test(f.pasos?.[1] || ''), 'hasta el hombro, no sobre la cabeza'],
    ['press-cubano-con-mancuernas', f => /remo al cuello/.test(f.pasos?.[0] || '') && /sobre la cabeza/.test(f.pasos?.[1] || ''), 'inicio en remo al cuello, como la imagen'],
    ['curl-inclinado-a-una-mano-con-mancuerna', f => /colgando tras el tronco/.test(f.pasos?.[0] || '') && /sin adelantar el codo/.test(f.pasos?.[1] || ''), 'brazo cuelga tras el tronco, no codos pegados'],
    ['curl-predicador-a-una-mano-con-mancuerna', f => /almohadilla predicador/.test(f.pasos?.[0] || '') && /sin despegar el codo/.test(f.pasos?.[1] || ''), 'codo apoyado en la almohadilla'],
    ['curl-arana-a-una-mano-con-mancuerna', f => /colgando libre/.test(f.pasos?.[0] || '') && /sin adelantar el codo/.test(f.pasos?.[1] || ''), 'brazo cuelga libre, no codos pegados'],
    ['curl-martillo-inclinado-con-mancuernas', f => /colgando tras el tronco/.test(f.pasos?.[0] || '') && /sin adelantar los codos/.test(f.pasos?.[1] || ''), 'brazos cuelgan tras el tronco'],
    ['curl-zottman-sentado-con-mancuernas', f => /palmas hacia delante/.test(f.pasos?.[0] || '') && /gira las muñecas/.test(f.pasos?.[1] || ''), 'giro de muñeca dicho'],
    ['curl-zottman-a-una-mano-con-mancuerna', f => /palma hacia delante/.test(f.pasos?.[0] || '') && /gira la muñeca/.test(f.pasos?.[1] || ''), 'giro de muñeca dicho'],
    ['curl-de-biceps-con-mancuernas-y-rotacion-de-muneca', f => /agarre neutro/.test(f.pasos?.[0] || '') && /girando las muñecas/.test(f.pasos?.[1] || ''), 'rotación de muñeca dicha'],
    ['curl-arrastrado-con-mancuernas', f => f.guia === 'curl_arrastrado' && /pegadas a los muslos/.test(f.pasos?.[0] || '') && /codos atrás/.test(f.pasos?.[1] || ''), 'codos atrás pegadas al cuerpo, no codos pegados ni quietos'],
    ['extension-de-triceps-sobre-la-cabeza-con-mancuerna-a-dos-manos', f => /junto a la cabeza/.test(f.pasos?.[0] || '') && /sobre la cabeza/.test(f.pasos?.[1] || ''), 'codos arriba junto a la cabeza, no junto al cuerpo'],
    ['extension-de-triceps-tumbado-a-una-mano-cruzada-con-mancuerna', f => /junto a la cabeza/.test(f.pasos?.[0] || '') && /cruzando la mano/.test(f.pasos?.[1] || ''), 'cruzada con codos arriba'],
    ['press-tate-con-mancuernas', f => /codos fuera/.test(f.pasos?.[0] || '') && /sin cerrar los codos/.test(f.pasos?.[1] || ''), 'codos fuera, no cerrados'],
    ['sentadilla-sobre-la-cabeza-con-mancuerna-a-una-mano', f => /sobre la cabeza con el brazo extendido/.test(f.pasos?.[0] || '') && /sobre la cabeza/.test(f.pasos?.[1] || ''), 'mancuerna sobre la cabeza dicha'],
    ['sentadilla-con-mancuerna-al-pecho-y-talones-elevados', f => f.guia === 'sentadilla_talones' && /talones apoyados en la cuña/.test(f.pasos?.[0] || '') && /peso en el antepié/.test(f.pasos?.[1] || ''), 'cuña y antepié, no todo el pie'],
    ['sentadilla-dividida-con-mancuernas', f => /Ya en posición dividida/.test(f.pasos?.[0] || '') && /sin juntar los pies/.test(f.pasos?.[1] || ''), 'ya en posición dividida'],
    ['sentadilla-dividida-con-pie-delantero-elevado-con-mancuernas', f => /pie delantero elevado/.test(f.pasos?.[0] || '') && /sin bajar el pie delantero/.test(f.pasos?.[1] || ''), 'ya dividida con pie elevado'],
    ['sentadilla-bulgara-inclinado-adelante-con-mancuernas', f => f.guia === 'zancada_inclinada' && /posición búlgara/.test(f.pasos?.[0] || '') && /tronco inclinado adelante/.test(f.pasos?.[1] || ''), 'búlgara inclinada, no tronco vertical'],
    ['sentadilla-dividida-inclinado-adelante-con-mancuernas', f => f.guia === 'zancada_inclinada' && /Ya en posición dividida/.test(f.pasos?.[0] || '') && /tronco inclinado adelante/.test(f.pasos?.[1] || ''), 'dividida inclinada, no tronco vertical'],
    ['zancada-con-pie-delantero-elevado-con-mancuernas', f => /frente a la plataforma/.test(f.pasos?.[0] || '') && /sobre la plataforma/.test(f.pasos?.[1] || ''), 'plataforma dicha'],
    ['sentadilla-a-una-pierna-con-mancuerna', f => /pierna libre extendida al frente/.test(f.pasos?.[0] || '') && /con la libre al frente/.test(f.pasos?.[1] || ''), 'pierna libre al frente ya en el inicio'],
    ['sentadilla-con-salto-con-mancuernas', f => /Abajo en sentadilla/.test(f.pasos?.[0] || '') && /en el aire/.test(f.pasos?.[1] || ''), 'fin en el aire, como la imagen'],
    ['buenos-dias-con-mancuernas', f => /mancuernas agarradas al pecho/.test(f.pasos?.[0] || '') && /mancuernas al pecho/.test(f.pasos?.[1] || ''), 'mancuernas al pecho dichas'],
    ['puente-rana-con-mancuerna', f => /plantas de los pies juntas/.test(f.pasos?.[0] || '') && /plantas juntas/.test(f.pasos?.[1] || ''), 'plantas juntas dichas'],
    ['zancada-inversa-inclinado-adelante-con-mancuernas', f => f.guia === 'zancada_inclinada' && /tronco inclinado adelante/.test(f.pasos?.[0] || '') && /tronco inclinado adelante/.test(f.pasos?.[1] || ''), 'inclinado adelante, no tronco vertical'],
    ['zancada-caminando-inclinado-adelante-con-mancuernas', f => f.guia === 'zancada_inclinada' && /tronco inclinado adelante/.test(f.pasos?.[0] || '') && /tronco inclinado adelante/.test(f.pasos?.[1] || ''), 'inclinado adelante, no tronco vertical'],
    ['subida-al-cajon-inclinado-adelante-con-mancuernas', f => /tronco inclinado adelante/.test(f.pasos?.[0] || '') && /inclinado adelante/.test(f.pasos?.[1] || ''), 'inclinado adelante dicho'],
    ['zancada-lateral-inclinado-adelante-con-mancuerna', f => /a dos manos/.test(f.pasos?.[0] || '') && /Paso lateral inclinado adelante/.test(f.pasos?.[1] || ''), 'lateral inclinado dicho'],
    ['zancada-lateral-profunda-con-mancuerna-para-aductores', f => /pies anchos/.test(f.pasos?.[0] || '') && /zancada lateral profunda/.test(f.pasos?.[1] || ''), 'zancada lateral descrita'],
    ['elevacion-de-soleo-de-pie-con-rodillas-flexionadas-con-mancuernas', f => /rodillas flexionadas/.test(f.pasos?.[0] || '') && /sin estirar las rodillas flexionadas/.test(f.pasos?.[1] || ''), 'rodillas flexionadas dichas'],
    ['lenador-con-mancuerna', f => /arriba a un lado/.test(f.pasos?.[0] || '') && /en diagonal/.test(f.pasos?.[1] || ''), 'diagonal del leñador dicha'],
    ['brazo-y-pierna-contrarios-boca-arriba-con-mancuerna', f => /Boca arriba/.test(f.pasos?.[0] || '') && /pierna contraria/.test(f.pasos?.[1] || ''), 'brazo y pierna contrarios descritos'],
    ['sujecion-lateral-con-mancuerna-de-pie', f => /como una maleta/.test(f.pasos?.[0] || '') && /sin inclinarte hacia la mancuerna/.test(f.pasos?.[1] || ''), 'sujeción lateral, no press Pallof'],
    ['hip-thrust-a-una-pierna-con-mancuerna', f => /Espalda alta en el banco/.test(f.pasos?.[0] || '') && /a una pierna/.test(f.pasos?.[1] || '') && !/tumbado/i.test(todo(f)), 'espalda en el banco, no tumbado'],
    // Banda 7E-1: invertidos 46/69 en el orden de la imagen, 53 con
    // la cadera en el suelo y 56 ya arriba; plural a una mano/pierna,
    // tríceps sobre la cabeza, lado de 47/87/88/89/92/93, patrón de 69.
    ['press-de-pecho-con-banda-a-una-mano-de-pie', f => /ese\ brazo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['press-de-pecho-inclinado-con-banda', f => /inclinado\ hacia\ arriba/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['aperturas-con-banda-a-una-mano-de-pie', f => /esa\ mano/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['flexiones-a-una-mano-asistidas-con-banda', f => /banda\ asistiendo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['jalon-con-banda-a-una-mano-arrodillado', f => /Arrodillado,\ brazo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['remo-inclinado-con-banda-a-dos-manos', f => /banda\ bajo\ los\ pies/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-lumbar-con-banda-de-pie', f => /banda\ tras\ el\ cuello/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['press-de-hombros-con-banda-a-una-mano', f => /ese\ brazo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['elevacion-lateral-con-banda-a-una-mano', f => /ese\ brazo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['pajaros-inclinado-con-banda', f => /Tronco\ inclinado,\ brazos\ colgando/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['aperturas-posteriores-con-banda-a-una-mano', f => /ese\ brazo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['tiron-a-la-cara-con-banda', f => /hacia\ la\ cara/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['elevacion-en-y-con-banda', f => /en\ Y/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-predicador-con-banda', f => /pupitre\ predicador/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-de-biceps-sentado-con-banda-a-dos-manos', f => /Flexiona\ sentado/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-de-biceps-con-banda-tras-la-espalda', f => /tras\ la\ espalda/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-martillo-con-banda', f => /Agarre\ martillo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-con-banda-a-una-mano-arrodillado', f => /Arrodillado,\ brazo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-de-biceps-arrodillado-con-banda-a-dos-manos', f => /Flexiona\ arrodillado/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-triceps-sobre-la-cabeza-con-banda', f => /sobre\ la\ cabeza/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['patada-de-triceps-con-banda-a-una-mano', f => /Tronco\ inclinado,\ codo\ pegado/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-triceps-con-banda-a-una-mano-de-pie', f => /ese\ brazo\ sobre\ la\ cabeza/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-triceps-inclinado-con-banda-a-dos-manos', f => /Tronco\ inclinado,\ codos\ pegados/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-triceps-con-banda-sobre-la-cabeza-a-una-mano', f => /ese\ brazo\ sobre\ la\ cabeza/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['sentadilla-frontal-con-banda', f => /banda\ frontal\ al\ pecho/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['sentadilla-con-banda-y-talones-elevados', f => /talones\ apoyados\ en\ la\ cuña/.test(pasos(f)) && f.guia === 'sentadilla_talones', 'pasos/datos de banda contra su medio auditado'],
    ['sentadilla-dividida-con-banda', f => /Ya\ en\ posición\ dividida/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['sentadilla-a-una-pierna-asistida-con-banda', f => /banda\ asistiendo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-cuadriceps-con-banda-a-una-pierna', f => /esa\ pierna/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['peso-muerto-rumano-con-banda-a-una-pierna', f => /a\ una\ pierna,\ banda/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['buenos-dias-con-banda', f => /banda\ tras\ el\ cuello/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['peso-muerto-a-una-pierna-con-banda', f => /Ya\ en\ bisagra\ a\ una\ pierna/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['peso-muerto-con-banda-desde-el-suelo', f => /desde\ el\ suelo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-femoral-con-banda-de-pie', f => /una\ pierna\ apoyada/.test(pasos(f)) && f.tecnica?.lado === 'unilateral', 'pasos/datos de banda contra su medio auditado'],
    ['curl-femoral-tumbado-con-banda-a-una-pierna', f => /una\ pierna\ estirada/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-femoral-arrodillado-con-banda-a-una-pierna', f => /Arrodillado\ con\ apoyo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['curl-femoral-sentado-con-banda', f => /Sentado,\ piernas\ estiradas/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['deslizamiento-de-talones-con-banda', f => /cadera\ en\ el\ suelo/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['hip-thrust-con-banda', f => /Espalda\ alta\ en\ el\ banco/.test(pasos(f)) && !/tumbado/i.test(todo(f)), 'pasos/datos de banda contra su medio auditado'],
    ['puente-de-gluteo-a-una-pierna-con-banda', f => /Ya\ con\ la\ cadera\ arriba/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-cadera-en-banco-romano-con-banda', f => /banco\ romano/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-cadera-con-banda-de-pie', f => /piernas\ juntas/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['patada-de-gluteo-en-cuadrupedia-con-banda', f => /En\ cuadrupedia/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['abduccion-de-cadera-con-banda-de-pie', f => /Abre\ una\ pierna/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['abduccion-de-cadera-tumbado-de-lado-con-banda', f => /Tumbado\ de\ lado/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['almeja-con-banda-tumbado-de-lado', f => /como\ una\ almeja/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['abduccion-en-puente-de-gluteo-con-banda', f => /Ya\ en\ puente/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['sentadilla-con-banda-en-las-rodillas', f => /banda\ en\ las\ rodillas/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['sentadilla-sumo-con-banda-en-las-rodillas', f => /en\ sumo,\ pies\ anchos/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['peso-muerto-sumo-con-banda-para-gluteos', f => /Abajo\ en\ sumo/.test(pasos(f)) && f.patron === 'bisagra', 'pasos/datos de banda contra su medio auditado'],
    ['sentadilla-bulgara-con-banda-inclinado-adelante', f => /Ya\ en\ posición\ búlgara/.test(pasos(f)) && f.guia === 'zancada_inclinada', 'pasos/datos de banda contra su medio auditado'],
    ['puente-de-gluteo-con-pies-en-banco-y-banda', f => /pies\ en\ el\ banco/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['elevacion-de-gemelos-sentado-con-banda', f => /Sentado\ con\ piernas\ estiradas/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['elevacion-de-gemelos-de-pie-con-banda-a-una-pierna', f => /con\ esa\ pierna/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['lenador-con-banda', f => /en\ diagonal/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['brazo-y-pierna-contrarios-boca-arriba-con-banda', f => /brazos\ arriba\ con\ la\ banda/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['brazo-y-pierna-contrarios-en-cuadrupedia-con-banda', f => /En\ cuadrupedia,\ banda/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['pronacion-de-antebrazo-con-banda', f => /una\ mano\ agarrando/.test(pasos(f)) && f.tecnica?.lado === 'unilateral', 'pasos/datos de banda contra su medio auditado'],
    ['supinacion-de-antebrazo-con-banda', f => /una\ mano\ agarrando/.test(pasos(f)) && f.tecnica?.lado === 'unilateral', 'pasos/datos de banda contra su medio auditado'],
    ['extension-de-dedos-con-banda', f => /Una\ mano\ con\ la\ banda/.test(pasos(f)) && f.tecnica?.lado === 'unilateral', 'pasos/datos de banda contra su medio auditado'],
    ['apertura-de-mano-con-banda', f => /Abre\ la\ mano/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['aduccion-de-cadera-con-banda-tumbado', f => /Junta\ las\ dos\ piernas/.test(pasos(f)) && f.tecnica?.lado === 'bilateral', 'pasos/datos de banda contra su medio auditado'],
    ['aduccion-de-cadera-con-banda-sentado', f => /Sentado,\ piernas\ abiertas/.test(pasos(f)) && f.tecnica?.lado === 'bilateral', 'pasos/datos de banda contra su medio auditado'],
    ['desplazamiento-lateral-profundo-con-banda-para-aductores', f => /desplazamiento\ lateral\ profundo/.test(pasos(f)) && f.guia === 'cosaca', 'pasos/datos de banda contra su medio auditado'],
    ['elevacion-tibial-anterior-sentado-con-banda-a-dos-pies', f => /las\ dos\ puntas/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['elevacion-tibial-anterior-sentado-con-banda-a-una-pierna', f => /esa\ punta/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['dorsiflexion-con-banda-tumbado', f => /Tumbado,\ talones\ apoyados/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    ['elevacion-tibial-anterior-con-banda-y-talones-en-escalon', f => /Talones\ en\ el\ escalón/.test(pasos(f)), 'pasos/datos de banda contra su medio auditado'],
    // Corporal 7F-1: invertidos 4, 20, 39, 51 y 66 en el orden de la
    // imagen, ya en posición 21 y 65, texto de otro movimiento 54 y
    // 91, lado de 10 y 59, patrón de 28 y 55, equipo de 22 y 23.
    ['flexiones-de-rodillas', f => /De\ rodillas,\ brazos\ extendidos/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['flexiones-con-manos-en-bloques-y-recorrido-amplio', f => /Manos\ en\ los\ bloques/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['flexiones-con-palmada', f => /palmada\ en\ el\ aire/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['flexiones-en-suspension', f => /Inclinado\ en\ suspensión/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['flexiones-con-desplazamiento-lateral', f => /desplaza\ la\ mano\ de\ lado/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['flexiones-escalonadas-alternas', f => /Manos\ escalonadas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['flexiones-con-un-pie-elevado', f => /Un\ pie\ elevado\ en\ el\ bloque/.test(pasos(f)) && f.tecnica?.lado === 'unilateral', 'pasos/datos corporales contra su medio auditado'],
    ['fondos-en-paralelas-inclinado-adelante-para-pecho', f => /Inclínate\ adelante\ para\ pecho/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['fondos-en-anillas-inclinado-adelante', f => /Inclínate\ adelante\ al\ bajar\ en\ las\ anillas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['fondos-lastrados-en-paralelas-para-pecho', f => /disco\ de\ lastre/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['dominadas-en-anillas', f => /barbilla\ hacia\ las\ anillas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['dominadas-escapulares-colgado-de-la-barra', f => /sin\ flexionar\ los\ codos/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['dominadas-con-agarre-mixto', f => /agarre\ mixto/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['dominadas-con-toalla', f => /agarrando\ las\ toallas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['dominadas-excentricas-lentas', f => /Baja\ despacio\ en\ excéntrica/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-isometrica-en-dominada-con-barbilla-sobre-la-barra', f => /Aguanta\ arriba\ con\ la\ barbilla/.test(pasos(f)) && f.guia === 'sujecion_arriba', 'pasos/datos corporales contra su medio auditado'],
    ['remo-invertido-con-agarre-ancho', f => /Bajo\ la\ barra,\ cuerpo\ inclinado,\ agarre\ ancho/.test(pasos(f)) && f.equipo?.includes('dominadas') && f.tecnica?.implemento === 'barra-dominadas', 'pasos/datos corporales contra su medio auditado'],
    ['remo-invertido-con-pies-elevados', f => /pies\ elevados\ en\ el\ banco/.test(pasos(f)) && f.equipo?.includes('dominadas') && f.tecnica?.implemento === 'barra-dominadas', 'pasos/datos corporales contra su medio auditado'],
    ['tiron-horizontal-en-suspension-a-una-mano', f => /un\ brazo\ estirado\ agarrando\ el\ asa/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo', f => /brazo\ y\ pierna\ contrarios\ boca\ abajo/.test(pasos(f)) && f.patron === 'tiron_v' && f.guia === 'superman', 'pasos/datos corporales contra su medio auditado'],
    ['retraccion-escapular-colgado-en-anillas', f => /Junta\ las\ escápulas\ en\ las\ anillas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['curl-de-biceps-en-suspension', f => /llevando\ las\ manos\ hacia\ la\ frente/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['curl-de-biceps-en-anillas', f => /Inclinado\ en\ anillas,\ brazos\ estirados\ al\ frente/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['extension-de-triceps-con-peso-corporal-en-anillas', f => /cabeza\ entre\ las\ anillas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['extension-de-triceps-con-peso-corporal-en-suspension', f => /cabeza\ entre\ las\ asas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['fondos-en-banco-con-pies-elevados', f => /pies\ elevados\ en\ otro\ banco/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['fondos-en-banco-lastrados', f => /disco\ de\ lastre\ en\ el\ regazo/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['fondos-en-paralelas-con-agarre-estrecho', f => /agarre\ estrecho,\ brazos\ extendidos/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['extension-de-triceps-con-peso-corporal-de-rodillas-en-banco', f => /cabeza\ hacia\ el\ banco/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['fondos-entre-bancos-con-peso', f => /Entre\ bancos,\ manos\ en\ un\ banco/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['extension-de-triceps-en-suspension-a-una-mano', f => /un\ brazo\ extendido\ al\ frente\ agarrando\ el\ asa/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['extension-de-triceps-en-anillas-a-una-mano', f => /agarrando\ una\ anilla/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['fondos-en-paralelas-lastrados-para-triceps', f => /tronco\ vertical\ flexionando\ los\ codos/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sentadilla-bulgara-con-pie-delantero-elevado', f => /pie\ delantero\ elevado\ en\ el\ bloque/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sentadilla-patinador-a-una-pierna', f => /sentadilla\ patinador\ sobre\ esa\ pierna/.test(pasos(f)) && f.guia === 'patinador', 'pasos/datos corporales contra su medio auditado'],
    ['sentadilla-isometrica-a-una-pierna-en-pared', f => /aguanta\ a\ una\ pierna\ en\ la\ pared/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sentadilla-con-salto', f => /queda\ en\ el\ aire/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sentadilla-pliometrica-lateral', f => /Salta\ de\ lado\ en\ el\ aire/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['curl-femoral-deslizante-a-una-pierna-en-puente-de-gluteo', f => /Desliza\ ese\ talón\ lejos/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['curl-femoral-en-suspension', f => /talones\ en\ suspensión\ y\ cadera\ en\ el\ suelo/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['curl-femoral-en-anillas', f => /talones\ en\ las\ anillas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['curl-femoral-isometrico-en-puente', f => /aguanta\ la\ cadera\ arriba\ apretando\ femorales/.test(pasos(f)) && f.guia === 'puente', 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-isometrica-nordica', f => /aguanta\ la\ sujeción\ nórdica/.test(pasos(f)) && f.patron === 'femoral', 'pasos/datos corporales contra su medio auditado'],
    ['hip-thrust-a-una-pierna-con-peso-corporal', f => /Espalda\ alta\ en\ el\ taburete/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['puente-de-gluteo-con-pies-elevados', f => /pies\ elevados\ en\ el\ bloque/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['extension-inversa-de-cadera-con-peso-corporal', f => /Eleva\ las\ dos\ piernas\ atrás/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['abduccion-de-cadera-en-suspension', f => /suspensión\ como\ apoyo,\ piernas\ juntas/.test(pasos(f)) && f.tecnica?.lado === 'unilateral', 'pasos/datos corporales contra su medio auditado'],
    ['patada-de-gluteo-en-suspension-a-una-pierna', f => /Empuja\ una\ pierna\ atrás\ apretando\ el\ glúteo/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['elevacion-de-gemelos-a-una-pierna-en-escalon', f => /con\ esa\ pierna\ lo\ más\ alto\ posible/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['saltos-de-puntillas-en-el-sitio', f => /Salta\ de\ puntillas\ en\ el\ sitio/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['elevacion-de-gemelos-isometrica-a-una-pierna', f => /Aguanta\ de\ puntillas\ a\ una\ pierna/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['elevacion-de-gemelos-excentrica-en-escalon', f => /Baja\ despacio\ en\ excéntrica\ hasta\ dejar\ los\ talones/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['plancha-lateral-con-rotacion', f => /Rota\ el\ tronco\ llevando\ el\ brazo\ libre/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['plancha-lateral-con-elevacion-de-pierna', f => /eleva\ la\ pierna\ de\ arriba/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['plancha-lateral-de-rodillas', f => /apoyando\ las\ rodillas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['plancha-inversa-en-el-suelo', f => /Sentado,\ manos\ tras\ el\ cuerpo/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['plancha-con-desplazamiento-de-manos', f => /Desplaza\ una\ mano\ adelante/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['plancha-en-suspension', f => /Pies\ en\ suspensión,\ manos\ en\ el\ suelo/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['crunch-en-banco-declinado', f => /banco\ declinado,\ pies\ anclados/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['tijeras-tumbado-boca-arriba', f => /Alterna\ las\ piernas\ en\ tijeras/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['patadas-alternas-tumbado-boca-arriba', f => /Alterna\ patadas\ cortas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['toque-de-puntas-tumbado-boca-arriba', f => /Toca\ las\ puntas\ con\ las\ manos/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['deslizamiento-de-manos-en-el-suelo-desde-rodillas', f => /De\ rodillas\ erguido,\ manos\ en\ el\ suelo/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['flexion-lateral-en-banco-romano', f => /banco\ romano\ de\ lado/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-hueca-boca-arriba', f => /Aguanta\ la\ sujeción\ hueca/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-hueca-con-brazos-extendidos', f => /brazos\ extendidos\ tras\ la\ cabeza/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['encogimiento-de-rodillas-en-anillas', f => /rodillas\ al\ pecho\ colgado\ de\ las\ anillas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['rodillas-al-pecho-en-suspension', f => /rodillas\ al\ pecho\ con\ los\ pies\ en\ suspensión/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-en-l-en-paralelas', f => /Aguanta\ la\ L\ en\ paralelas/.test(pasos(f)) && f.guia === 'sujecion_l', 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-en-l-en-el-suelo', f => /Aguanta\ la\ L\ en\ el\ suelo/.test(pasos(f)) && f.guia === 'sujecion_l', 'pasos/datos corporales contra su medio auditado'],
    ['compresion-de-piernas-sentado', f => /Sube\ las\ piernas\ sentado\ sin\ mover\ el\ tronco/.test(pasos(f)) && f.guia === 'core_elevacion', 'pasos/datos corporales contra su medio auditado'],
    ['plancha-con-toque-de-rodilla-contraria', f => /rodilla\ hacia\ el\ codo\ contrario/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['escaladores-cruzados', f => /rodilla\ cruzada\ hacia\ el\ codo\ contrario/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-colgado-de-barra', f => /Aguanta\ colgado\ de\ la\ barra/.test(pasos(f)) && f.guia === 'sujecion_colgado', 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-colgado-a-una-mano-asistido', f => /otra\ mano\ asistiendo\ en\ la\ muñeca/.test(pasos(f)) && f.guia === 'sujecion_colgado', 'pasos/datos corporales contra su medio auditado'],
    ['sujecion-colgado-con-toalla', f => /Aguanta\ colgado\ de\ las\ toallas/.test(pasos(f)) && f.guia === 'sujecion_colgado', 'pasos/datos corporales contra su medio auditado'],
    ['aduccion-de-cadera-tumbado-de-lado-con-pierna-inferior', f => /Sube\ la\ pierna\ inferior/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['plancha-copenhague-con-apoyo-corto', f => /Copenhague\ con\ apoyo\ corto/.test(pasos(f)) && f.guia === 'aductores_isometrico', 'pasos/datos corporales contra su medio auditado'],
    ['plancha-copenhague-con-apoyo-largo', f => /Copenhague\ con\ apoyo\ largo/.test(pasos(f)) && f.guia === 'aductores_isometrico', 'pasos/datos corporales contra su medio auditado'],
    ['plancha-copenhague-con-movimiento-de-pierna', f => /pierna\ inferior\ en\ Copenhague/.test(pasos(f)) && f.guia === 'aductores_isometrico', 'pasos/datos corporales contra su medio auditado'],
    ['plancha-copenhague-con-rodilla-apoyada', f => /Copenhague\ con\ rodilla\ apoyada/.test(pasos(f)) && f.guia === 'aductores_isometrico', 'pasos/datos corporales contra su medio auditado'],
    ['aduccion-isometrica-con-bloque-entre-las-rodillas-en-puente', f => /bloque\ entre\ las\ rodillas\ en\ puente/.test(pasos(f)) && f.guia === 'aductores_isometrico', 'pasos/datos corporales contra su medio auditado'],
    ['elevacion-tibial-anterior-en-pared-con-talones-apoyados', f => /Espalda\ en\ la\ pared,\ talones\ apoyados/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['elevacion-tibial-anterior-en-pared-a-una-pierna', f => /pared\ a\ una\ pierna,\ talón\ apoyado/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['caminata-sobre-los-talones-hacia-atras', f => /Camina\ hacia\ atrás\ sobre\ los\ talones/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['elevacion-de-puntas-en-escalon-apoyando-los-talones', f => /Talones\ en\ el\ escalón,\ puntas\ alejadas/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    ['dorsiflexion-isometrica-contra-la-pared', f => /Aguanta\ las\ puntas\ arriba\ contra\ la\ pared/.test(pasos(f)), 'pasos/datos corporales contra su medio auditado'],
    // Resto 7G-1: invertidos 28, 43 y 56 en el orden de la imagen,
    // texto de otro movimiento 70, lado de pinza, equipo/implemento
    // de 33, 55, 66-69 y 79-80, guía propia y pasos donde el genérico
    // contradecía la variante, el apoyo o la carga.
    ['press-inclinado-con-pesas-rusas', f => /banco inclinado.*pecho alto/.test(pasos(f)), 'banco inclinado dicho, no press plano'],
    ['press-declinado-con-pesas-rusas', f => /banco declinado con los pies anclados/.test(pasos(f)), 'banco declinado y pies anclados dichos'],
    ['press-de-suelo-con-dos-pesas-rusas', f => /codos apoyados en el suelo/.test(pasos(f)), 'en el suelo con codos apoyados, no en banco'],
    ['remo-con-pesa-rusa-con-pecho-apoyado', f => /Pecho apoyado en el banco inclinado, un brazo/.test(pasos(f)), 'pecho apoyado a una mano, no plural sin apoyo'],
    ['remo-alterno-inclinado-con-pesas-rusas', f => /alterna con el otro/.test(pasos(f)), 'alterno dicho, no bilateral'],
    ['press-de-hombros-sentado-con-pesa-rusa-a-una-mano', f => /^Sentado, pesa rusa junto a un hombro/.test(pasos(f)), 'sentado a una mano, no brazos en plural'],
    ['press-con-empuje-de-piernas-con-pesa-rusa-a-una-mano', f => /junto a un hombro/.test(pasos(f)), 'a una mano, no brazos en plural'],
    ['curl-de-biceps-con-pesa-rusa-a-una-mano', f => /^Un brazo estirado/.test(pasos(f)), 'a una mano en singular, no brazos en plural'],
    ['curl-martillo-con-pesas-rusas', f => /Agarre martillo con palmas enfrentadas/.test(pasos(f)), 'agarre neutro de martillo dicho'],
    ['extension-de-triceps-sobre-la-cabeza-con-pesa-rusa', f => /junto a la cabeza.*tras la cabeza/.test(pasos(f)), 'codos junto a la cabeza, no junto al cuerpo'],
    ['sentadilla-con-pesas-rusas-y-talones-elevados', f => f.guia === 'sentadilla_talones' && /talones apoyados en la cuña/.test(pasos(f)), 'talones en la cuña y peso en el antepié, no todo el pie'],
    ['sentadilla-bulgara-con-pesa-rusa', f => /Ya en posición búlgara.*pesa rusa al pecho/.test(pasos(f)), 'ya en búlgara con pesa al pecho, no pies a la anchura de la cadera'],
    ['zancada-inversa-con-pesa-rusa', f => /Paso atrás/.test(pasos(f)), 'inversa con paso atrás y pesa al pecho dichas'],
    ['zancadas-caminando-con-pesa-rusa', f => /una pesa rusa en cada mano.*caminando, alternando/.test(pasos(f)), 'caminando alternando con dos pesas, como la imagen'],
    ['subida-al-cajon-con-pesa-rusa', f => /Ya con un pie en el cajón/.test(pasos(f)), 'ya con el pie en el cajón y pesa al pecho, no baja o sube genérico'],
    ['buenos-dias-con-pesa-rusa', f => /pesa rusa agarrada al pecho/.test(pasos(f)), 'pesa al pecho dicha'],
    ['peso-muerto-con-dos-pesas-rusas', f => /Abajo agarrando las dos pesas rusas/.test(pasos(f)), 'desde abajo hasta de pie, como la imagen, no erguido de inicio'],
    ['peso-muerto-con-piernas-rigidas-con-pesas-rusas', f => /piernas rígidas, casi sin flexionar/.test(pasos(f)), 'piernas rígidas distinguidas del rumano'],
    ['elevacion-tibial-anterior-con-pesa-rusa-colgando-del-pie-sentado', f => /colgando de un pie/.test(pasos(f)) && (f.equipo || []).includes('banco'), 'sentado a un pie con banco en el equipo'],
    ['encogimientos-de-hombros-con-disco-a-una-mano', f => /^Hombro abajo, brazo estirado con el disco a una mano/.test(pasos(f)), 'a una mano en singular, no hombros en plural'],
    ['elevacion-lateral-con-disco-a-una-mano', f => /^Brazo a un lado con el disco/.test(pasos(f)), 'a una mano en singular, no brazos en cruz'],
    ['extension-de-triceps-con-disco-sobre-la-cabeza', f => /junto a la cabeza, disco tras la cabeza/.test(pasos(f)), 'codos junto a la cabeza, no junto al cuerpo'],
    ['sentadilla-sobre-la-cabeza-con-disco', f => f.guia === 'sentadilla_sobrecabeza' && /disco sobre la cabeza con los brazos extendidos/.test(pasos(f)), 'disco sobre la cabeza con brazos extendidos y salida segura'],
    ['sentadilla-con-cinturon-y-disco-entre-bancos', f => /cinturón con cadena y disco colgando/.test(pasos(f)), 'cinturón y disco colgando entre bancos dichos'],
    ['sentadilla-con-disco-al-pecho', f => /disco agarrado al pecho/.test(pasos(f)), 'disco al pecho dicho'],
    ['deslizamiento-de-talones-con-discos', f => /talones cerca con los discos.*cadera arriba/.test(pasos(f)), 'inicio talones cerca y cadera arriba, fin lejos bajando, como la imagen'],
    ['buenos-dias-con-disco-al-pecho', f => /disco agarrado al pecho/.test(pasos(f)), 'disco al pecho dicho'],
    ['elevacion-de-gemelos-sentado-con-disco', f => /Sentado en el banco, disco en los muslos/.test(pasos(f)), 'sentado con disco en los muslos y bloque dichos'],
    ['elevacion-de-gemelos-de-pie-con-disco-en-cinturon', f => /disco en el cinturón con cadena/.test(pasos(f)), 'cinturón y apoyo dichos'],
    ['sujecion-de-disco-con-pinza-de-dedos', f => f.tecnica?.lado === 'unilateral' && f.guia === 'pinza_isometrica' && /pinza de dedos a una mano/.test(pasos(f)), 'sujeción isométrica a una mano, no bilateral ni aprieta/abre'],
    ['sujecion-de-dos-discos-con-pinza-de-dedos', f => f.tecnica?.lado === 'unilateral' && f.guia === 'pinza_isometrica' && /dos discos pegados en pinza/.test(pasos(f)), 'sujeción isométrica a una mano, no bilateral ni aprieta/abre'],
    ['aduccion-de-cadera-tumbado-de-lado-con-disco', f => /disco en el muslo de arriba/.test(pasos(f)), 'tumbado de lado, pierna inferior y disco dichos'],
    ['elevacion-tibial-anterior-sentado-con-disco-sobre-los-pies', f => /disco sobre los dos pies/.test(pasos(f)) && (f.equipo || []).includes('banco'), 'sentado con disco sobre los dos pies y banco en el equipo'],
    ['flexiones-explosivas-con-manos-en-cajon', f => /manos en el suelo junto al cajón/.test(pasos(f)), 'inicio abajo y fin explosivo en el cajón, como la imagen'],
    ['subida-alta-al-cajon-sin-impulso', f => /cajón alto, sin impulso/.test(pasos(f)), 'cajón alto sin impulso dicho, no baja o sube genérico'],
    ['descenso-de-cajon-a-una-pierna', f => /descenso a una pierna/.test(pasos(f)), 'descenso desde el cajón dicho, no baja o sube genérico'],
    ['sentadilla-a-una-pierna-en-cajon', f => /sentarte en el cajón/.test(pasos(f)), 'pierna al frente y cajón dichos'],
    ['curl-femoral-con-balon-entre-los-talones-tumbado', f => /balón entre los talones/.test(pasos(f)), 'balón entre los talones dicho'],
    ['plancha-con-pies-en-balon', f => /pies en el balón y rodillas flexionadas/.test(pasos(f)), 'inicio con rodillas flexionadas y pies en balón, como la imagen'],
    ['crunch-en-balon', f => /Espalda apoyada en el balón/.test(pasos(f)), 'balón y apoyo en la espalda dichos'],
    ['aduccion-isometrica-con-balon-sentado', f => f.guia === 'aductores_isometrico' && /Ya sentado con el balón entre las rodillas/.test(pasos(f)), 'ya sentado aguantando, no abrir y cerrar'],
    ['elevacion-lateral-tumbado-de-lado-en-el-suelo', f => /Tumbado de lado en el suelo, mancuerna/.test(pasos(f)) && (f.equipo || []).includes('mancuernas') && f.tecnica?.implemento === 'mancuernas', 'tumbado de lado con mancuerna en equipo e implemento'],
    ['extension-de-triceps-sobre-la-cabeza-a-una-mano-sentado', f => /Sentado en el banco, codo flexionado arriba/.test(pasos(f)) && (f.equipo || []).includes('mancuernas') && (f.equipo || []).includes('banco') && f.tecnica?.implemento === 'mancuernas', 'sentado a una mano con mancuerna y banco en el equipo'],
    ['extension-de-triceps-sobre-la-cabeza-a-una-mano-de-pie', f => /^De pie, codo flexionado arriba/.test(pasos(f)) && (f.equipo || []).includes('mancuernas') && f.tecnica?.implemento === 'mancuernas', 'de pie a una mano con mancuerna en equipo e implemento'],
    ['elevacion-de-gemelos-en-escalon-con-mochila-lastrada', f => /mochila lastrada, mano en un apoyo/.test(pasos(f)) && (f.equipo || []).includes('mochila') && f.tecnica?.implemento === 'mochila', 'mochila, escalón y apoyo dichos y en el equipo'],
    ['enrollado-de-toalla-con-peso', f => f.guia === 'antebrazo_giro' && /Enrolla la toalla girando las muñecas/.test(pasos(f)) && (f.equipo || []).includes('disco') && f.tecnica?.implemento === 'disco', 'enrollado de pie, no antebrazo apoyado; disco en equipo e implemento'],
    ['zancada-inversa-con-chaleco-lastrado', f => /Paso atrás con el chaleco/.test(pasos(f)), 'inversa con paso atrás y chaleco dichos'],
    ['salto-a-la-comba-a-una-pierna', f => f.guia === 'comba' && /Ya saltando a la comba a una pierna/.test(pasos(f)), 'ya saltando a la comba a una pierna, no salto genérico'],
    ['salto-a-la-comba-alterno', f => f.guia === 'comba' && /Ya saltando a la comba alternando piernas/.test(pasos(f)), 'ya saltando a la comba alterno, no salto genérico'],
    ['arrastre-de-trineo-hacia-atras', f => /De espaldas al trineo, correas/.test(pasos(f)), 'arrastre hacia atrás erguido, no empuje inclinado'],
    ['elevacion-lateral-tumbado-de-lado-en-banco-inclinado', f => /banco inclinado, mancuerna abajo/.test(pasos(f)) && (f.equipo || []).includes('mancuernas') && (f.equipo || []).includes('banco') && f.tecnica?.implemento === 'mancuernas', 'tumbado de lado con mancuerna y banco en el equipo'],
    ['curl-con-agarre-neutro-en-banco-inclinado', f => /agarre neutro con mancuernas/.test(pasos(f)) && (f.equipo || []).includes('mancuernas') && (f.equipo || []).includes('banco') && f.tecnica?.implemento === 'mancuernas', 'inclinado y agarre neutro con mancuernas y banco en el equipo'],
    ['rueda-abdominal-de-pie-asistida-con-banda', f => f.guia === 'rueda_de_pie' && /banda a la cadera asistiendo/.test(pasos(f)), 'de pie asistida con banda dicha, no de rodillas'],
  ];
  for (const [id, cumple, rasgo] of reglas) {
    const f = fichas[id];
    if (!f) { hallazgos.push(`${id}: sin ficha que revisar contra su medio auditado`); continue; }
    if (!cumple(f)) hallazgos.push(`${id}: texto/datos contra el medio auditado de la tanda 7 (${rasgo})`);
  }
  return hallazgos;
}

// Tablas fuera de un contenedor con desplazamiento propio: en el móvil
// empujan la página de lado (Evolución, 2.65). Una tabla es segura si
// está dentro de .tabla-scroll / .evo-tabla-scroll o es la de series de
// la sesión / impresión, que caben por diseño.
export function detectarTablasSinContenedor(html, pantalla = '') {
  const hallazgos = [];
  const pila = [];
  const re = /<(\/?)(div|table|section|article|form|dialog)\b([^>]*)>/g;
  for (const m of html.matchAll(re)) {
    const [, cierre, etiqueta, attrs] = m;
    if (cierre) { pila.pop(); continue; }
    if (etiqueta === 'table') {
      const clase = (attrs.match(/class="([^"]*)"/) || [])[1] || '';
      const dentro = pila.some(c => /tabla-scroll|evo-tabla-scroll/.test(c));
      const exenta = /series|impresion|pdf/.test(clase);
      if (!dentro && !exenta) {
        hallazgos.push(`${pantalla}: tabla «${clase || 'sin clase'}» fuera de contenedor con desplazamiento propio; en el móvil puede empujar la página de lado`);
      }
    }
    pila.push(attrs);
  }
  return hallazgos;
}

// Jerga sin explicar en textos visibles. Running, coach y Snack están
// permitidos por decisión de Daniel (2026-12-26). Tabata y RIR van
// explicados en su pantalla. Los títulos de estudios citados en inglés
// se conservan como cita y no se marcan aquí (no contienen estas voces).
const JERGA = ['fartlek', 'tempo', 'core', 'beta', 'test', 'drop set', 'rodaje', 'tirada larga', 'cloud', 'offline', 'premium', 'whey', 'smoothie', 'bowl', 'light', 'fit'];
export function detectarJerga(textoVisible, donde = '') {
  const hallazgos = [];
  // Nombres propios de servicios: no son jerga sin explicar.
  const t = ` ${textoVisible.toLowerCase().replace(/google fit|health connect/g, ' ')} `;
  for (const voz of JERGA) {
    const re = new RegExp(`[^a-záéíóúñ]${voz.replace(' ', '\\s+')}[^a-záéíóúñ]`);
    if (re.test(t)) hallazgos.push(`${donde}: aparece «${voz}» en texto visible sin explicar`);
  }
  return hallazgos;
}

// Coach sin límite de espera: la vía de IA del servidor debe llevar
// timeout en la petición y red de seguridad al chatear (2.66).
export function detectarCoachSinLimite(nube, llm) {
  const hallazgos = [];
  if (!/consultarCoachIA[\s\S]{0,600}?timeoutMs:\s*\d+/.test(nube)) {
    hallazgos.push('js/nube.js: consultarCoachIA sin timeoutMs; si el servidor se cuelga, el coach se queda «pensando» para siempre');
  }
  if (!/AbortController/.test(nube)) {
    hallazgos.push('js/nube.js: la petición no usa AbortController, el límite no corta de verdad');
  }
  if (!/Promise\.race/.test(llm) || !/65000|65_000/.test(llm)) {
    hallazgos.push('js/llm.js: chatear() sin red de seguridad de espera para la vía servidor');
  }
  return hallazgos;
}

// Edge Function que usa un identificador sin definir en sus helpers
// (2.67): en el código desplegado de coach-ia faltaba la constante CORS
// que usa json(), así que toda respuesta caía con «CORS is not defined»
// antes de llegar a Gemini y el móvil lo veía como fallo de red. En el
// repo sí estaba: se perdió al desplegar editando en el panel. Además el
// archivo llevaba BOM y un espacio inicial en cada línea, único entre
// las funciones: eso también se caza aquí.
export function detectarFuncionRota(codigo, donde = '') {
  const hallazgos = [];
  if (codigo.charCodeAt(0) === 0xFEFF) hallazgos.push(`${donde}: empieza con BOM; al pegar en el panel puede perderse código`);
  if (/^ \S/m.test(codigo)) hallazgos.push(`${donde}: líneas con un espacio inicial de sangría base, distinto de las demás funciones`);
  for (const nombre of ['CORS', 'json']) {
    const usado = new RegExp(`\\b${nombre}\\b`).test(codigo);
    const definido = new RegExp(`(?:const|let|var|function)\\s+${nombre}\\b`).test(codigo);
    if (usado && !definido) hallazgos.push(`${donde}: usa ${nombre} sin definirlo; la función se cae al responder`);
  }
  return hallazgos;
}

// La misma clase en las 5 Edge Functions (2026-12-28): beta-canjear y
// beta-codigos desplegadas caían con «CORS is not defined» igual que
// coach-ia, y de paso las tres de códigos/registro leían solo las
// variables en singular y mandaban la clave de servicio como Bearer
// (con las claves nuevas sb_* eso es 401 Invalid JWT: solo valen
// como apikey) y sin registro de errores en el servidor. El patrón
// bueno es el de google-health/coach-ia: claves en plural con caída
// a singulares, sb_* solo como apikey y console.error etiquetado.
export function detectarFuncionServidor(codigo, donde = '') {
  const hallazgos = [...detectarFuncionRota(codigo, donde)];
  // Clave de servicio como Bearer sin la guarda de clave nueva.
  for (const m of codigo.matchAll(/Authorization:\s*`Bearer \$\{(?:params\.)?(?:serviceKey|claveServicio|service_role)\}`/g)) {
    const antes = codigo.slice(Math.max(0, m.index - 220), m.index);
    if (!/esClaveNueva|startsWith\('sb_'\)/.test(antes)) {
      hallazgos.push(`${donde}: la clave de servicio va como Bearer sin guarda sb_*; con las claves nuevas PostgREST/Auth la rechaza (401 Invalid JWT)`);
    }
  }
  // Solo variables en singular: con las claves nuevas el servidor
  // inyecta las de plural y la función se queda sin clave.
  if (/SUPABASE_SERVICE_ROLE_KEY/.test(codigo) && !/SUPABASE_SECRET_KEYS/.test(codigo)) {
    hallazgos.push(`${donde}: lee solo SUPABASE_SERVICE_ROLE_KEY y no SUPABASE_SECRET_KEYS (claves nuevas en plural)`);
  }
  if (/SUPABASE_(ANON|PUBLISHABLE)_KEY/.test(codigo) && !/SUPABASE_PUBLISHABLE_KEYS/.test(codigo)) {
    hallazgos.push(`${donde}: lee solo la clave pública en singular y no SUPABASE_PUBLISHABLE_KEYS (claves nuevas en plural)`);
  }
  if (!/console\.error/.test(codigo)) {
    hallazgos.push(`${donde}: sin console.error; un fallo en el servidor no deja motivo en los registros`);
  }
  // CORS por lista de orígenes (P0-1 fase 4): nada de '*' (cualquier
  // web podría leer respuestas con el token de quien la visite) y el
  // bloque completo en cada función, con los dos orígenes publicados
  // y conCors envolviendo la respuesta en Deno.serve.
  if (/'Access-Control-Allow-Origin':\s*'\*'/.test(codigo)) {
    hallazgos.push(`${donde}: CORS abierto con '*'; debe ser por lista de orígenes (fase 4)`);
  }
  for (const origen of ['https://daniel111982.github.io', 'https://dantal-app.pages.dev']) {
    if (!codigo.includes(origen)) {
      hallazgos.push(`${donde}: falta el origen permitido ${origen}; esa copia de la app quedaría sin servidor`);
    }
  }
  if (!/function conCors\b/.test(codigo) || !/conCors\(req,/.test(codigo)) {
    hallazgos.push(`${donde}: sin conCors envolviendo la respuesta; el CORS por orígenes no se aplica`);
  }
  return hallazgos;
}


// Hoja del coach que estrangula la lectura (capturas de Daniel,
// 2026-12-26: respuesta larga cortada a media frase en una zona pequeña
// con desplazamiento dentro de la burbuja, y con el teclado abierto la
// respuesta quedaba en una franja). Presupuesto tipo Lighthouse
// calculado desde el CSS real en un móvil tipo: la conversación debe
// quedarse con la mayor parte de la altura, con UN solo desplazamiento
// en la hoja, sin que la ayuda del dictado ni «Nueva conversación»
// resten altura en el pie, y con el teclado abierto el campo debe
// quedar sobre el teclado (visualViewport) con lectura útil.
function reglaCss(css, selector) {
  const escapado = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = [...css.matchAll(new RegExp(`(?:^|\\n)${escapado}\\s*\\{([^}]*)\\}`, 'g'))];
  return m.length ? m[m.length - 1][1] : '';
}
const vhDe = decl => {
  const m = decl.match(/max-height:\s*(\d+(?:\.\d+)?)(?:dvh|vh)/g);
  return m ? Number(m[m.length - 1].match(/(\d+(?:\.\d+)?)/)[1]) : null;
};
export function presupuestoLecturaCoach(css, app, { ancho = 360, alto = 740, teclado = false } = {}) {
  const visible = teclado ? Math.round(alto * 0.57) : alto;
  const hoja = reglaCss(css, 'dialog.coach-hoja-dialog');
  const chat = reglaCss(css, '.coach-hoja-chat');
  const sigueTeclado = /visualViewport/.test(app) && /--coach-vv-h/.test(css) && /--coach-vv-h/.test(hoja);
  // Alto de la hoja: si sigue al área visible, casi todo lo visible;
  // si no, el diálogo genérico (88dvh del alto de maquetación, que con
  // el teclado abierto no es lo que se ve).
  const altoHoja = sigueTeclado ? visible - 16 : Math.round(alto * ((vhDe(reglaCss(css, 'dialog')) ?? 88) / 100));
  // Costes fijos estimados desde el diseño: cabecera 44, campo 48 +
  // margen, rellenos de la hoja 26.
  let pie = 44 + 56 + 26;
  const hojaHTML = app.slice(app.indexOf('function coachHojaHTML'), app.indexOf('function abrirCoachHoja'));
  const form = app.slice(app.indexOf('function formCoachHTML'), app.indexOf('let reconocimientoVoz'));
  // Ayuda del dictado siempre visible: líneas según el ancho útil.
  const avisoSiempre = /coach-dictado-aviso/.test(form) && !/hidden/.test(form.slice(form.indexOf('coach-dictado-aviso') - 120, form.indexOf('coach-dictado-aviso') + 90));
  if (avisoSiempre) {
    const texto = 'Al dictar, tu navegador pasa la voz a texto (en Chrome el audio va a Google; DanTal no lo guarda).';
    const porLinea = Math.max(20, Math.floor((ancho - 40) / 7));
    pie += Math.ceil(texto.length / porLinea) * 20 + 6;
  }
  // «Nueva conversación» en el pie (después del campo) resta 44.
  const nuevaEnPie = hojaHTML.indexOf('coachLimpiar') > hojaHTML.indexOf('formCoachHTML');
  if (nuevaEnPie) pie += 44;
  const topeChat = vhDe(chat);
  let lectura = altoHoja - pie;
  if (topeChat !== null) lectura = Math.min(lectura, Math.round(alto * topeChat / 100));
  if (/flex:\s*1/.test(chat) && /min-height:\s*0/.test(chat)) lectura = altoHoja - pie;
  return { visible, altoHoja, pie, lectura, sigueTeclado, avisoSiempre, nuevaEnPie,
    pctVisible: Math.round(lectura / visible * 100) };
}
export function detectarHojaCoachEstrangulada(css, app) {
  const hallazgos = [];
  const hoja = reglaCss(css, 'dialog.coach-hoja-dialog');
  const chatHoja = reglaCss(css, '.coach-hoja-chat');
  const chat = reglaCss(css, '.coach-chat');
  const burbuja = reglaCss(css, '.chat-b');
  // Un solo desplazamiento en la hoja: la conversación; el diálogo no.
  const dialogDesplaza = /overflow-y:\s*auto/.test(reglaCss(css, 'dialog')) && !/overflow:\s*hidden/.test(hoja);
  if (dialogDesplaza && /overflow-y:\s*auto/.test(chat))
    hallazgos.push('hoja del coach con dos desplazamientos anidados (diálogo y conversación): se desliza dentro de la burbuja');
  const tope = vhDe(chatHoja);
  if (tope !== null && tope < 60)
    hallazgos.push(`zona de conversación de la hoja con max-height ${tope}dvh: respuesta larga cortada en zona pequeña`);
  if (/max-height/.test(burbuja))
    hallazgos.push('la burbuja del coach tiene max-height: la respuesta se corta dentro de la burbuja');
  for (const [nombre, alto, teclado, minPct, minPx] of [
    ['móvil 360×740', 740, false, 65, 480],
    ['móvil estrecho 320×640', 640, false, 65, 400],
    ['teclado abierto (visible ~57 %)', 740, true, 55, 240],
  ]) {
    const p = presupuestoLecturaCoach(css, app, { ancho: alto === 640 ? 320 : 360, alto, teclado });
    if (p.lectura < minPx || p.pctVisible < minPct)
      hallazgos.push(`presupuesto de lectura en ${nombre}: ${p.lectura}px (${p.pctVisible} % de lo visible; mínimo ${minPx}px y ${minPct} %)`);
    if (teclado && !p.sigueTeclado)
      hallazgos.push('con el teclado abierto la hoja no sigue al área visible (visualViewport): el campo puede quedar bajo el teclado');
  }
  const p = presupuestoLecturaCoach(css, app, {});
  if (p.avisoSiempre) hallazgos.push('la ayuda del dictado está siempre visible en el pie y roba altura de lectura');
  if (p.nuevaEnPie) hallazgos.push('«Nueva conversación» está en el pie, bajo el campo, restando altura de lectura');
  // Pantallas del coach y nutricional: mismo criterio, zona amplia.
  const topePantalla = vhDe(chat);
  if (topePantalla !== null && topePantalla < 60)
    hallazgos.push(`pantalla del coach con zona de ${topePantalla}dvh: respuesta larga cortada en zona pequeña`);
  return hallazgos;
}

// Calendario y navegación de Entrena (2.71, capturas de Daniel): «Ver»
// abría la plantilla siempre en Semana, la próxima saltaba el lunes que
// tocaba y mover solo dejaba días libres de la misma semana.
export function detectarCalendarioMezclado(app, coach = '') {
  const hallazgos = [];
  if (/botonesCitaHTML[\s\S]{0,600}?#programa\/sesion\/\$\{cita\.sesion\}/.test(app))
    hallazgos.push('«Ver» de Hoy/próxima abre la plantilla programa/sesion/<índice>, no la cita: pierde día y semana y cae en la pestaña Semana');
  if (/vistaCalendario[\s\S]{0,2500}?programa\/sesion\/\$\{c\.sesion\}/.test(app))
    hallazgos.push('el nombre en el calendario de Semana abre la plantilla, no la cita de ese día');
  if (!/programa\\\/cita\\\//.test(app))
    hallazgos.push('no hay ruta de detalle por cita (programa/cita/<id>)');
  if (!/segmentosEntrena\(desdeHoy \? 'hoy' : 'semana'\)/.test(app))
    hallazgos.push('el detalle de la cita no activa el segmento según su origen (Hoy/Semana)');
  if (/Elige un día libre de la semana/.test(app))
    hallazgos.push('mover solo ofrece días libres de la misma semana: ni descansos de otra semana ni intercambiar');
  if (!/case 'intercambiarA'/.test(app) || !/case 'saltarCita'/.test(app))
    hallazgos.push('no se puede intercambiar con otra sesión ni saltar una sesión');
  if (!/modoFuturo/.test(app))
    hallazgos.push('empezar una sesión futura no la trae a hoy: queda «hecha» en el futuro y consume su día');
  if (/const proxima = \(\) => agenda\(\)\.filter\(c => c\.estado !== 'hecha'/.test(app))
    hallazgos.push('la próxima cuenta citas saltadas como pendientes');
  if (/proxima: agenda\.filter\(c => c\.estado !== 'hecha'/.test(coach))
    hallazgos.push('el coach anuncia una próxima distinta de Hoy (cuenta saltadas)');
  if (/MAX_SEMANAS_BUSQUEDA/.test(app) && /totalSemanas/.test(app))
    hallazgos.push('reorganizar busca hueco fuera del ciclo: las perdidas acaban en febrero, semana 13');
  if (/const c = citas\.find\(x => x\.fecha === fecha\)/.test(app))
    hallazgos.push('el calendario solo pinta la primera cita del día: la segunda queda invisible');
  if (!/repararAgenda\(limpios\)/.test(app))
    hallazgos.push('al cargar no se repara una agenda con el día consumido por adelantado');
  return hallazgos;
}

// Cifras del panel de administración (2.72, captura de Daniel: «Ejercicios
// globales 67», «Alimentos globales 563»): eran solo las filas del servidor
// enseñadas como si fueran todo el catálogo, sin el de serie (228/726) ni
// el de supermercado (26.856 de Open Food Facts). El panel debe enseñar el
// total único que ven las cuentas con desglose por fuente, y lo no cargado
// como «…», nunca como cero.
export function detectarCifrasAdmin(app, alimentos = '') {
  const hallazgos = [];
  if (/celda\('ajustes\/admin\/ejercicios'[^)]*\(ui\.catalogos\.ejercicio \|\| \[\]\)\.length/.test(app))
    hallazgos.push('el panel cuenta ejercicios solo con las filas del servidor (el 67 de la captura), sin los 228 de serie');
  if (/celda\('ajustes\/admin\/alimentos'[^)]*\(ui\.catalogos\.alimento \|\| \[\]\)\.length/.test(app))
    hallazgos.push('el panel cuenta alimentos solo con las filas del servidor (el 563 de la captura), sin serie ni supermercado');
  if (!/cuentaCatalogoGlobal\(EJERCICIOS_BASE/.test(app))
    hallazgos.push('ejercicios del panel sin cuenta serie+servidor por id único');
  if (!/cuentaCatalogoGlobal\(idsAlimentosDeSerie\(\)/.test(app))
    hallazgos.push('alimentos del panel sin cuenta serie+servidor por id único');
  if (!/totalBuscable/.test(app) || !/cuentaSupermercado\(\)/.test(app))
    hallazgos.push('el total de alimentos no incluye el catálogo de supermercado buscable');
  if (!/TOTAL_CATALOGO_SUPERMERCADO/.test(alimentos))
    hallazgos.push('sin total del archivo de supermercado contrastable con lo buscable');
  if (/grupo\('Publicados \(' \+ lista\.length/.test(app))
    hallazgos.push('la lista del servidor se llama «Publicados» contando también los ocultos');
  if (/const activos = \(Array\.isArray\(lista\) \? lista : \[\]\)\.filter\(a => a\.activo !== false\);\s*\n\s*if \(JSON\.stringify\(activos\)/.test(app))
    hallazgos.push('los contenidos ocultos se filtran al cargar: desaparecen del panel y no se pueden republicar');
  if (/celda\('ajustes\/admin\/usuarios'[^)]*\(perfilesNube \|\| \[\]\)\.length \|\| ''/.test(app))
    hallazgos.push('usuarios sin cargar se enseña en blanco/cero en vez de «…»');
  if (!/function planAddAlimento[\s\S]{0,1200}?cargarCatalogoSupermercados\(\)/.test(app))
    hallazgos.push('el planificador no descarga el catálogo de supermercado: solo lo encuentra si el diario ya lo cargó');
  return hallazgos;
}

// Acceso universal al catálogo (2.72, Daniel 2026-12-26 23:14 y 23:15):
// «Todos los usuarios deben tener acceso a todos los alimentos y
// ejercicios. Lo mismo con los suplementos». Ningún ejercicio, alimento
// ni suplemento del catálogo puede quedar solo para administración, solo
// con sesión en la nube, fuera del buscador por navegar sin texto, fuera
// del coach al dictar, fuera del escáner por no haber abierto antes otra
// pantalla, o invisible en la biblioteca por no tener músculo.
export function detectarAccesoUniversal(fuentes = {}) {
  const { app = '', alimentos = '', coach = '', escaner = '', sql = '' } = fuentes;
  const hallazgos = [];
  if (/function cargarCatalogos\(\)[\s\S]{0,300}?modoNube\(\)\s*&&\s*haySesionNube/.test(app)
    || /function cargarContenidos\(\)[\s\S]{0,300}?modoNube\(\)\s*&&\s*haySesionNube/.test(app))
    hallazgos.push('los globales solo se cargan con cuenta en la nube y sesión: un usuario local o con sesión cerrada queda fuera');
  if (!/aplicarCacheGlobales\(\);/.test(app))
    hallazgos.push('sin caché local de globales: sin conexión tras descargar se pierde el catálogo global');
  if (!/to anon, authenticated[\s\S]{0,80}?using \(activo\)/.test(sql))
    hallazgos.push('el SQL no da lectura pública de filas activas (anon): sin cuenta no llegan los globales');
  if (/revoke all on public\.catalogos from anon;\s*$/.test(sql) && !/grant select on public\.catalogos to anon/.test(sql))
    hallazgos.push('catalogos revocado a anon sin grant de lectura: solo cuentas autenticadas');
  if (!/\['otros', 'Otros'\]/.test(app))
    hallazgos.push('la biblioteca agrupa solo por músculo: un ejercicio global sin músculo principal queda invisible al navegar');
  if (/buscarAlimentos[\s\S]{0,900}?if \(palabras\.length\)[\s\S]{0,200}?productosSupermercado/.test(alimentos)
    && !/for \(const a of \[\.\.\.ALIMENTOS, \.\.\.productosSupermercado\]\)/.test(alimentos))
    hallazgos.push('el supermercado solo entra buscando con texto: navegando se ven 726 de 27.582');
  if (!/alimentosBuscables\(\)/.test(coach))
    hallazgos.push('el coach al dictar comidas no busca en todo lo buscable (supermercado fuera)');
  if (!/inicializarSuplementos\(\)/.test(escaner))
    hallazgos.push('el escáner no importa HSN: un código de suplemento sale «no encontrado» si nunca se abrió Suplementos');
  if (!/cargarCatalogoSupermercados\(\)/.test(escaner))
    hallazgos.push('el escáner no descarga supermercado: un código de supermercado sale «no encontrado» si nunca se buscó un alimento');
  if (!/celda\('nutricion\/suplementos'[^)]*HSN_META\.totalBases/.test(app))
    hallazgos.push('el panel no enseña el contador real de suplementos (HSN + ejemplos)');
  if (/nutricionSuplementos\(\)[\s\S]{0,300}?soyDueno/.test(app))
    hallazgos.push('la pantalla de suplementos está reservada a administración');
  return hallazgos;
}

// CSS que empuja de lado: ancho mínimo mayor que un móvil estrecho
// (320 px) fuera de un contenedor con desplazamiento propio.
export function detectarCssLateral(css) {
  const hallazgos = [];
  if (!/html\s*\{[^}]*overflow-x:\s*clip/.test(css)) hallazgos.push('css: html sin overflow-x: clip');
  if (!/body\s*\{[^}]*overflow-x:\s*clip/.test(css)) hallazgos.push('css: body sin overflow-x: clip');
  if (!/img[^{]*\{[^}]*max-width:\s*100%/.test(css)) hallazgos.push('css: imágenes sin max-width: 100%');
  // Selectores que en móvil estrecho se apilan a una columna: su grid
  // ancho de escritorio no empuja el móvil.
  const apiladosEnMovil = new Set(
    [...css.matchAll(/@media \(max-width: \d+px\) \{([\s\S]*?)\n\}/g)]
      .flatMap(m => [...m[1].matchAll(/([^{}]+)\{[^}]*grid-template-columns:\s*1fr/g)]
        .map(x => x[1].trim().split('\n').pop().trim())));
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim().split('\n').pop().trim();
    for (const w of m[2].matchAll(/min-width:\s*(\d+)px/g)) {
      const px = Number(w[1]);
      if (px > 320 && !/scroll/.test(selector)) {
        hallazgos.push(`css: «${selector}» con min-width ${px}px fuera de contenedor con desplazamiento; en el móvil se desliza de lado`);
      }
    }
    // Grids cuyas columnas fijas ya suman más que un móvil estrecho, o
    // con un mínimo de columna mayor que la pantalla: desbordan de lado.
    // (Las columnas 1fr a secas encogen; el riesgo real es el fijo.)
    for (const g of m[2].matchAll(/grid-template-columns:\s*([^;]+);/g)) {
      if (apiladosEnMovil.has(selector)) continue;
      // minmax(min(340px, 100%), 1fr) nunca pasa del ancho disponible.
      const plantilla = g[1].replace(/min\(\s*\d+px,\s*100%\)/g, '0px');
      const fijos = [...plantilla.matchAll(/(?:repeat\((\d+),\s*)?(\d+)px/g)]
        .reduce((t, x) => t + Number(x[2]) * Number(x[1] || 1), 0);
      const minimos = [...plantilla.matchAll(/minmax\(\s*(\d+)px/g)].map(x => Number(x[1]));
      if (fijos > 320) {
        hallazgos.push(`css: «${selector}» grid «${g[1].trim()}» suma ${fijos}px fijos; en un móvil estrecho se desliza de lado`);
      }
      if (minimos.some(v => v > 320)) {
        hallazgos.push(`css: «${selector}» grid con columna mínima de ${Math.max(...minimos)}px; no cabe en el móvil`);
      }
    }
  }
  return hallazgos;
}

// Ficha de detalle montada sobre una clase de celda en fila: cada
// bloque (título, descripción, etiquetas, distintivos) se convierte
// en una columna estrecha y lo que no cabe sale de pantalla. Es lo
// que pasó con la ficha de receta reutilizando .receta-card (2.73):
// el detector CSS lateral no lo veía porque no hay anchos fijos, y
// el DOM simulado no calcula layout. Se caza por estructura: el
// contenedor de la ficha no puede ser flex en fila.
export function detectarFichaEnFila(app, css) {
  const hallazgos = [];
  const m = app.match(/function nutricionReceta\(id\)[\s\S]*?<div class="tarjeta ([a-z-]+)">/);
  if (!m) return ['ficha de receta: no se encuentra su contenedor'];
  const clase = m[1];
  for (const regla of css.matchAll(new RegExp('\\.' + clase + '\\s*\\{([^}]*)\\}', 'g'))) {
    if (/display:\s*flex/.test(regla[1]) && !/flex-direction:\s*column/.test(regla[1])) {
      hallazgos.push(`ficha de receta: .${clase} es flex en fila; sus bloques se parten en columnas estrechas en el móvil`);
    }
  }
  return hallazgos;
}

// =====================================================================
// Fase 1 de verificación (2.74): detector estructural generalizado de
// ficha de detalle. Generaliza detectarFichaEnFila() a cualquier ficha
// pintada (receta, ejercicio): sin motor de layout, se caza por
// estructura HTML + cascada CSS simplificada (selectores de clases y
// descendientes; las reglas de @media se incluyen como aplicables, que
// es lo prudente en móvil). No sustituye al render real: un flex en
// fila con pocos bloques o un desborde por contenido concreto pueden
// seguir escapando, y así se declara en el informe.
// =====================================================================
export function prepararCss(css) {
  const reglas = [];
  let orden = 0;
  const recorrer = texto => {
    let i = 0;
    while (i < texto.length) {
      const abre = texto.indexOf('{', i);
      if (abre < 0) break;
      const selector = texto.slice(i, abre).trim();
      let prof = 1; let j = abre + 1;
      while (j < texto.length && prof) { if (texto[j] === '{') prof++; else if (texto[j] === '}') prof--; j++; }
      const cuerpo = texto.slice(abre + 1, j - 1);
      if (/^@(media|supports)/.test(selector)) recorrer(cuerpo);
      else if (!selector.startsWith('@')) {
        const decl = {};
        for (const d of cuerpo.split(';')) {
          const k = d.indexOf(':');
          if (k > 0) decl[d.slice(0, k).trim()] = d.slice(k + 1).trim().replace(/!important$/, '').trim();
        }
        for (const s of selector.split(',')) reglas.push({ selector: s.trim(), decl, orden: orden++ });
      }
      i = j;
    }
  };
  recorrer(css.replace(/\/\*[\s\S]*?\*\//g, ''));
  // Índice por la última clase del selector: el barrido pinta 448 fichas
  // y sin índice la cascada sería reglas × nodos × fichas.
  const indice = new Map();
  for (const r of reglas) {
    const partes = r.selector.split(/\s+/).filter(Boolean);
    if (!partes.length || /[>+~]/.test(r.selector)) continue;
    r.partes = partes;
    const clases = [...partes[partes.length - 1].matchAll(/\.([\w-]+)/g)].map(x => x[1]);
    const claves = clases.length ? clases : ['*'];
    for (const c of claves) { if (!indice.has(c)) indice.set(c, []); indice.get(c).push(r); }
  }
  return { reglas, indice, cache: new Map() };
}

const ETIQUETAS_VACIAS = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'source']);
function arbolHTML(html) {
  const raiz = { tag: '#raiz', clases: [], hijos: [], padre: null, texto: '' };
  let actual = raiz;
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>|([^<]+)/g;
  for (const m of html.matchAll(re)) {
    if (m[5] != null) { actual.texto += m[5]; continue; }
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) {
      let n = actual;
      while (n !== raiz && n.tag !== tag) n = n.padre;
      if (n !== raiz) actual = n.padre;
      continue;
    }
    const attrs = m[3] || '';
    const nodo = {
      tag, padre: actual, hijos: [], texto: '', attrs,
      clases: (attrs.match(/class="([^"]*)"/)?.[1] || '').split(/\s+/).filter(Boolean),
    };
    actual.hijos.push(nodo);
    if (!ETIQUETAS_VACIAS.has(tag) && m[4] !== '/') actual = nodo;
  }
  return raiz;
}
const textoNodo = n => (n.texto + ' ' + n.hijos.map(textoNodo).join(' ')).replace(/\s+/g, ' ').trim();
function* recorrerNodos(n) { for (const h of n.hijos) { yield h; yield* recorrerNodos(h); } }

function estiloDe(nodo, prep) {
  const cadena = [];
  for (let n = nodo; n && n.tag !== '#raiz'; n = n.padre) cadena.unshift(`${n.tag}.${n.clases.join('.')}`);
  const clave = cadena.join('>');
  if (prep.cache.has(clave)) return prep.cache.get(clave);
  const coincide = (parte, n) => {
    const limpio = parte.replace(/::?[a-z-]+(\([^)]*\))?/gi, '');
    const clases = [...limpio.matchAll(/\.([\w-]+)/g)].map(x => x[1]);
    const tag = limpio.match(/^[a-z][\w-]*/i)?.[0]?.toLowerCase();
    if (tag && tag !== n.tag) return false;
    return (clases.length || tag) && clases.every(c => n.clases.includes(c));
  };
  const candidatas = new Set(prep.indice.get('*') || []);
  for (const c of nodo.clases) for (const r of prep.indice.get(c) || []) candidatas.add(r);
  const aplicados = [];
  for (const r of candidatas) {
    if (!coincide(r.partes[r.partes.length - 1], nodo)) continue;
    let ancestro = nodo.padre; let ok = true;
    for (let i = r.partes.length - 2; i >= 0; i--) {
      while (ancestro && ancestro.tag !== '#raiz' && !coincide(r.partes[i], ancestro)) ancestro = ancestro.padre;
      if (!ancestro || ancestro.tag === '#raiz') { ok = false; break; }
      ancestro = ancestro.padre;
    }
    if (ok) aplicados.push({ esp: (r.selector.match(/\./g) || []).length, orden: r.orden, decl: r.decl });
  }
  aplicados.sort((a, b) => a.esp - b.esp || a.orden - b.orden);
  const estilo = Object.assign({}, ...aplicados.map(a => a.decl));
  prep.cache.set(clave, estilo);
  return estilo;
}

// Una ficha de detalle está rota por estructura si: su tarjeta es flex
// en fila con varios bloques (cada bloque se vuelve columna estrecha,
// lo de la 2.73), el título se repite en cabeceras o abriendo un
// párrafo (la descripción que repetía nombre y preparación), o una
// etiqueta/distintivo con white-space:nowrap y texto largo no tiene
// contenedor que envuelva ni desplace (sale de pantalla).
export function detectarFichaDetalle(html, css, { nombre = 'ficha', titulo = '' } = {}) {
  const prep = typeof css === 'string' ? prepararCss(css) : css;
  const raiz = arbolHTML(html);
  const nodos = [...recorrerNodos(raiz)];
  const hallazgos = [];
  for (const n of nodos) {
    if (!n.clases.includes('tarjeta')) continue;
    const est = estiloDe(n, prep);
    const bloques = n.hijos.filter(h => ['h2', 'h3', 'p', 'div', 'ol', 'ul', 'section', 'form'].includes(h.tag));
    if (est.display === 'flex' && est['flex-direction'] !== 'column' && bloques.length >= 3) {
      hallazgos.push(`${nombre}: tarjeta .${n.clases.join('.')} en flex-fila con ${bloques.length} bloques; cada bloque se parte en columna estrecha en el móvil`);
    }
  }
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  if (titulo) {
    const t = norm(titulo);
    const cabeceras = nodos.filter(n => ['h1', 'h2'].includes(n.tag) && norm(textoNodo(n)).includes(t));
    if (cabeceras.length > 1) {
      hallazgos.push(`${nombre}: el título se repite en ${cabeceras.length} cabeceras`);
    }
    for (const n of nodos.filter(x => x.tag === 'p' && !x.clases.includes('tg-maquina'))) {
      // .tg-maquina es el nombre de la máquina equivalente en tu
      // gimnasio: puede coincidir con el del ejercicio (prensa) y es
      // información, no la descripción repitiendo el título.
      const txt = norm(textoNodo(n));
      // Solo título seguido de punto (la descripción importada que
      // repetía «Nombre. Preparación: …»): un párrafo que empieza por
      // el nombre y sigue con datos (la máquina Technogym de la
      // prensa) es información, no duplicado.
      if (txt === t || txt.startsWith(`${t}.`)) {
        hallazgos.push(`${nombre}: un párrafo repite el título al empezar («${textoNodo(n).slice(0, 60)}…»)`);
      }
    }
  }
  for (const n of nodos) {
    if (!n.clases.length) continue;
    const est = estiloDe(n, prep);
    if (est['white-space'] !== 'nowrap') continue;
    const txt = textoNodo(n);
    if (txt.length <= 24) continue;
    if (est.overflow === 'hidden' && est['text-overflow'] === 'ellipsis') continue;
    let a = n.padre; let desplaza = false; let envuelve = false;
    while (a && a.tag !== '#raiz') {
      const ea = estiloDe(a, prep);
      if (/auto|scroll/.test(ea['overflow-x'] || '')) desplaza = true;
      if (ea['flex-wrap'] === 'wrap') envuelve = true;
      a = a.padre;
    }
    // Envolver protege la fila, pero una etiqueta sola más ancha que un
    // móvil estrecho sigue saliendo aunque su contenedor envuelva.
    if (!desplaza && (!envuelve || txt.length > 42)) {
      hallazgos.push(`${nombre}: .${n.clases.join('.')} con white-space:nowrap y texto largo («${txt.slice(0, 50)}») sin contenedor que lo envuelva o desplace`);
    }
  }
  return [...new Set(hallazgos)];
}

// =====================================================================
// Registro de regresiones por clase (fase 1, 2.74): cada clase de
// error que Daniel ya tuvo que señalar, con su origen y la
// comprobación que la caza hoy. Se ejecuta siempre: la prueba del
// registro verifica que cada comprobación automática nombrada existe
// en esta herramienta (no se inventan comprobaciones). Lo que Node sin
// layout no puede cazar se declara hueco conocido con la fase que lo
// cubriría, no se finge cubierto.
// =====================================================================
export const REGISTRO_REGRESIONES = [
  {
    clase: 'Miniaturas de ejercicios mezcladas (monigote, fondo azul, fotográficas entre anatómicas)',
    origen: 'Capturas de Daniel, 2026-12-25, revisando el catálogo de 228',
    comprobacion: '228 ejercicios con la misma estructura (lint existente)',
    estado: 'parcial',
    hueco: 'el lint caza presencia y coherencia del medio (GIF anatómico registrado, técnica contra el medio, sin GIF compartido), pero no el estilo visual de la miniatura: eso exige render real, fase de navegador de la verificación',
  },
  {
    clase: 'Temporizador de descanso fuera de donde se marca la serie',
    origen: 'Daniel, 2026-12-25: debe aparecer en grande donde se realiza la serie, sin deslizar',
    comprobacion: null,
    estado: 'hueco',
    hueco: 'sin layout real no se puede saber si el temporizador queda en la zona visible al marcar la serie; lo cubre la fase de navegador con viewport móvil',
  },
  {
    clase: 'Acción desconocida / contrato roto entre botón, handler y servidor',
    origen: 'Auditoría de acciones y contrato cliente↔coach-ia (2.68)',
    comprobacion: 'toda acción de botón tiene handler (auditoría existente)',
    estado: 'automática',
    extra: 'contrato cliente↔coach-ia: forma de la petición',
  },
  {
    clase: 'Permiso denegado o ausente tratado como cuelgue o cifra inventada',
    origen: 'IA sin sesión, política de privacidad sin aceptar y micrófono (2.53-2.70)',
    comprobacion: 'IA sin sesión: aviso claro, no cuelgue',
    estado: 'parcial',
    extra: 'crear cuenta sin aceptar la política bloquea',
    hueco: 'el permiso real del micrófono y del navegador no existe en Node; lo cubre la fase de navegador/móvil',
  },
  {
    clase: 'El coach rechaza o secuestra la nutrición general',
    origen: 'Captura de Daniel, 2026-12-26: la canela de Ceilán/casia rechazada (2.69)',
    comprobacion: 'cada pregunta va por su vía: nutrición general frecuente en local, resto a la IA',
    estado: 'automática',
    extra: 'la IA no rechaza lo general por no estar en tus datos (2.69)',
  },
  {
    clase: 'Ficha de receta en fila, partida en columnas estrechas',
    origen: 'Captura de Daniel, 2026-12-26: batido de proteína con agua de coco y mango (2.73)',
    comprobacion: 'ficha de receta en bloque, sin columnas estrechas (2.73)',
    estado: 'automática',
    extra: 'barrido estructural de las 220 recetas y los 228 ejercicios (2.74)',
  },
  {
    clase: 'Textos técnicos en las fichas que no aportan a quien usa la app',
    origen: 'Captura de Daniel, 2026-12-27: clasificación conservadora, caja de valores estimados y fuente con nombre de archivo en la ficha de receta',
    comprobacion: 'sin textos técnicos en fichas ni pantallas de uso (2.74)',
    estado: 'automática',
  },
  {
    clase: 'Rutas de detalle ciegas: nunca pintadas y null contado como ok',
    origen: 'Investigación previa a la fase 1: el ejemplo usaba el id inexistente «sentadilla-con-barra»',
    comprobacion: 'las 13 rutas con parámetro se pintan con entidades reales (2.74)',
    estado: 'automática',
  },
  {
    clase: 'El coach enseña rutas internas con almohadilla',
    origen: 'Captura de Daniel, 2026-12-27: «ve a #programa/carta» y «desde #ajustes/perfil» en la respuesta de la IA',
    comprobacion: 'ninguna respuesta del coach enseña rutas internas (2.76)',
    estado: 'automática',
  },
  {
    clase: 'No se sabe cómo volver atrás; atrás y adelante incoherentes; raíces sin atrás con origen',
    origen: 'Daniel, 2026-12-27: flecha sin texto a padre fijo, scroll perdido y píldora distinta en el coach; «atrás y adelante tiene que ser coherente»; después, captura de Recetas sin píldora de atrás en la 2.76',
    comprobacion: 'atrás y adelante coherentes con destino y punto restaurado (2.76, raíces 2.77)',
    estado: 'automática',
  },
  {
    clase: 'Flechas y controles de paso que apenas se ven contra el fondo',
    origen: 'Captura de Daniel, 2026-12-27: selector de fecha de Nutre → Diario, «estas flechas apenas se ven, no se distingue del fondo»',
    comprobacion: 'flechas y controles de paso visibles en claro y oscuro (2.77)',
    estado: 'automática',
  },
  {
    clase: 'Aviso de actualización en mitad del entrenamiento y Hoy que no enseña el running',
    origen: 'Revisión del texto externo que Daniel pegó, 2026-12-27: el aviso no se silenciaba con sesión, descanso o running en curso y Hoy decía «Día de descanso» un día de carrera',
    comprobacion: 'aviso de actualización espera durante el entrenamiento y reaparece al terminar (2.78)',
    estado: 'automática',
    extra: 'Hoy ligera: running visible, sin duplicados y registro directo (2.78)',
  },
  {
    clase: 'Texto aplastado letra a letra en una columna estrechísima',
    origen: 'Captura de Daniel, 2026-12-27: tarjeta Nutre de Hoy en vertical, «Salió mal busca soluciones» (regresión de la 2.78)',
    comprobacion: 'ninguna tarjeta de Hoy aplasta su texto letra a letra (2.79)',
    estado: 'automática',
  },
  {
    clase: 'Texto que no se lee sobre superficies de color (héroe teal, distintivos)',
    origen: 'Captura de Daniel, 2026-12-27: sesión Torso A, «No se lee bien este testo» — aviso en gris sobre teal y Frente/Espalda apenas visibles; ESTIMADO a 2,44:1 en claro',
    comprobacion: 'texto legible sobre el héroe y los distintivos en claro y oscuro (2.80)',
    estado: 'automática',
  },
  {
    clase: 'Dos dispositivos guardando a la vez se pisan sin que la fusión lo vea',
    origen: 'Auditoría del P0-1, 2026-12-28: upsert incondicional entre leer y escribir',
    comprobacion: 'dos dispositivos a la vez: el segundo no pisa, fusiona o avisa (2.81)',
    estado: 'automática',
    hueco: 'el servidor simulado reproduce la semántica de la RPC; falta la prueba contra Supabase real con dos dispositivos',
  },
  {
    clase: 'La versión nueva no aparece: solo se busca al abrir del todo y el botón manual reutiliza lo guardado',
    origen: 'Daniel, 2026-12-27: «Sigue igual no me pidió la actualización» con la app en segundo plano',
    comprobacion: 'publicada con la app abierta: primer plano y botón manual la detectan, con freno (2.82)',
    estado: 'automática',
    extra: 'el aviso llega por todas las vías: primer plano, temporizador, manual y service worker (2.82)',
    hueco: 'la llegada real del aviso a la PWA instalada de Daniel no existe en Node; la confirma él en su móvil',
  },
  {
    clase: 'Edge Function desplegada sin CORS: toda respuesta cae con «CORS is not defined»',
    origen: 'coach-ia el 2026-12-26 y beta-canjear/beta-codigos confirmado en registros el 2026-12-28; el bloque se pierde al editar en el panel de Supabase',
    comprobacion: 'las 5 Edge Functions: CORS definido, claves en plural, sb_* solo como apikey y errores registrados',
    estado: 'parcial',
    extra: 'códigos y registro con fetch simulado: 401/403/400/503 legibles con CORS',
    hueco: 'el detector lee el repo, no lo desplegado: tras redesplegar hay que verificar en los registros de Supabase que ya no cae (fase de verificación del despliegue real)',
  },
  {
    clase: 'Icono pintado como texto: se lee el nombre («trofeo», «robot») en vez del dibujo',
    origen: 'Captura de Daniel, 2026-12-28: modal «¡Sesión completada!» con «trofeo» en negro saliéndose de la forma teal; antes «robot» en el cuestionario (2.84)',
    comprobacion: 'ningún icono se ve como texto en pantallas ni modales (2.84)',
    estado: 'automática',
    hueco: 'el barrido pinta pantallas; los modales se cazan por el detector de código y por la captura del navegador real con sesión terminada sembrada',
  },
  {
    clase: 'Editar el icono/perfil se pierde en modo nube: sin entrada en Perfil y guardado solo en el dispositivo',
    origen: 'Daniel, 2026-12-28, tras registrarse con código: en versiones anteriores se podía editar el icono del perfil con imágenes, iconos y colores, y en algún momento se perdió',
    comprobacion: 'editar perfil en modo nube: entrada visible y guardado en perfiles',
    estado: 'parcial',
    hueco: 'el detector es estructural sobre js/app.js; el guardado real contra Supabase y ver el icono en otro dispositivo se prueban en vivo tras publicar',
  },
  {
    clase: 'Identidades de chat/avisos inestables: duplicados heredados, base sin normalizar o puerta heredada de otro usuario',
    origen: 'P0-1 Fase 2, veredicto de Papanatas 2026-12-29 (5 puntos)',
    comprobacion: 'identidades estables de chat y avisos (P0-1 Fase 2)',
    estado: 'parcial',
    hueco: 'la fusión real entre dos dispositivos y contra Supabase no se prueba en Node; queda para la prueba con dos dispositivos antes de publicar',
  },
  {
    clase: 'El contador Tabata desaparece: el botón de intervalos no está donde se marca la serie',
    origen: 'Captura de Daniel, 2026-12-30: sesión Pierna A, Burpees Tabata sin contador; el botón solo vivía en el panel guiado de arriba y solo si el Tabata era la siguiente serie en orden (desde el rediseño 2.39)',
    comprobacion: 'el Tabata se lanza desde su tarjeta y alterna 20 s trabajo / 10 s descanso',
    estado: 'parcial',
    hueco: 'el detector es estructural sobre js/app.js; ver el contador en grande en el móvil lo confirma Daniel tras publicar',
  },
  {
    clase: 'El círculo i tapa texto y controles (HECHO en la captura de Burpees)',
    origen: 'Capturas de Daniel, 2026-12-28 y 2026-12-30: la i absoluta de 44 px sin hueco reservado caía sobre la cabecera de la tabla',
    comprobacion: 'bloque 1: i sin solape, nombre pulsable, tabla A y jalón coherente',
    estado: 'parcial',
    hueco: 'detector estructural; el solape en píxeles se confirma en navegador/móvil tras publicar',
  },
  {
    clase: 'Nombre de ejercicio pulsable sin señal de botón (Press de banca)',
    origen: 'Daniel, 2026-12-28: el nombre llevaba a «Cómo se hace» sin parecer pulsable',
    comprobacion: 'bloque 1: i sin solape, nombre pulsable, tabla A y jalón coherente',
    estado: 'parcial',
    hueco: 'detector estructural sobre CSS; la lectura en el móvil la confirma Daniel',
  },
  {
    clase: 'Tabla de series con objetivo y consejo duplicados y serie actual sin destacar',
    origen: 'Opción A elegida por Daniel el 2026-12-28; captura Burpees 2026-12-30 con el consejo dos veces',
    comprobacion: 'bloque 1: i sin solape, nombre pulsable, tabla A y jalón coherente',
    estado: 'parcial',
    hueco: 'detector estructural; el vistazo en el móvil lo confirma Daniel',
  },
  {
    clase: 'Nombre, vídeo y animación de un ejercicio no coinciden (Lat Machine / cruce de poleas)',
    origen: 'Daniel, 2026-12-28: «Lat Machine» con vídeo de jalón y animación de cruce de poleas; el GIF asignado era de cruce pese a su nombre de archivo',
    comprobacion: 'bloque 1: i sin solape, nombre pulsable, tabla A y jalón coherente',
    estado: 'parcial',
    hueco: 'la coincidencia visual de cada medio exige mirar imagen/vídeo; el detector caza duplicados y el caso jalón',
  },
  {
    clase: 'Atrás/adelante como píldora con el destino en texto visible que estrecha el título',
    origen: 'Daniel eligió el 2026-12-28 flechas sin texto visible con el destino solo en aria-label (opción A); bloque 2 del paquete aparcado, 2026-12-30',
    comprobacion: 'bloque 2: flechas circulares sin texto visible, destino en aria-label y hueco reservado',
    estado: 'parcial',
    hueco: 'detector estructural y barrido de pantallas pintadas; el centrado en píxeles y el vistazo en el móvil los confirma Daniel tras publicar',
  },
  {
    clase: 'Idea/problema solo en el dispositivo, sin envío ni cierre del círculo',
    origen: 'Daniel eligió A+C el 2026-12-28; bloque 3 del paquete aparcado, 2026-12-30',
    comprobacion: 'bloque 3: globo A+C, envío a servidor con cola y cierre del círculo',
    estado: 'parcial',
    hueco: 'SQL/RPC sin ejecutar ni desplegar hasta autorización; envío real y móvil sin comprobar',
  },
  {
    clase: 'Ciencia en claro sin revista ni fuente viva: tarjeta única y piezas solo de serie',
    origen: 'Daniel eligió revista + automática A el 2026-12-28; bloque 4 del paquete aparcado, 2026-12-30',
    comprobacion: 'bloque 4: revista con carrusel y guardadas, fuente viva con caché diaria y SQL por estados',
    estado: 'parcial',
    hueco: 'SQL sin ejecutar hasta autorización; lectura real y móvil sin comprobar',
  },
  {
    clase: 'Sin aviso de derechos: repo accesible sin reservar copia ni explotación',
    origen: 'Seguridad anti-copia gratuita preparada el 2026-12-29; bloque 5 del paquete aparcado, 2026-12-30',
    comprobacion: 'bloque 5: aviso de derechos en repo, README y Cómo funciona, borrador y lista de seguridad',
    estado: 'parcial',
    hueco: 'titular/contacto legal y revisión profesional pendientes; doble factor y pruebas entre cuentas/restauración solo con autorización aparte',
  },
  {
    clase: 'Nombre personal del administrador en pantallas de uso («Enviar a Daniel»)',
    origen: 'Captura de Daniel, 2026-12-30 18:08: «Ahí pone mi nombre y eso no debe aparecer. Debería poner administrador o servicio técnico»',
    comprobacion: 'sin nombre personal en pantallas de uso: botón «Enviar a servicio técnico» y barrido de fuentes visibles',
    estado: 'automática',
  },
  {
    clase: '«Tus mensajes» interminable y sin tratar: ni plegar, ni filtrar, ni eliminar, ni ver solucionado',
    origen: 'Captura de Daniel, 2026-12-30 18:13: sección muy larga con muchos mensajes',
    comprobacion: 'tus mensajes: plegado con contador, filtros, tandas de 10, solucionado con fecha/respuesta y eliminar con confirmación',
    estado: 'parcial',
    hueco: 'borrado en servidor exige SQL borrar_mi_incidencia con autorización; sin él, eliminar enviado falla en claro',
  },
  {
    clase: 'Título de cabecera recortado con puntos suspensivos y subtítulo descuadrado',
    origen: 'Captura de Daniel, 2026-12-30 18:48: «¿Una idea o un probl...» no se lee entero; la supervisión visual medía 20 recortes de h1 en 6 pantallas pero no bloqueaban',
    comprobacion: 'cabecera entera y cuadrada: título en dos líneas equilibradas sin recorte y h1 cortado bloqueante en navegador real',
    estado: 'parcial',
    hueco: 'el detector del repo es estructural sobre el CSS; los píxeles se miden en la herramienta visual (14 pantallas fotografiadas) y el móvil real lo confirma Daniel',
  },
  {
    clase: 'Cabecera entera pero descentrada: título y subtítulo alineados entre sí, no con el centro de la pantalla',
    origen: 'Captura de Daniel, 2026-12-30 19:38: «Está entero pero no queda bien centrado»; a su ancho «En línea» cabe en la fila y desplaza la caja 39 px a la izquierda, y la herramienta solo fotografiaba 360/320, donde «En línea» baja de fila',
    comprobacion: 'cabecera centrada de verdad: columnas laterales iguales 1fr auto 1fr y desviación del centro de la pantalla bloqueante (>4 px) en navegador real a 360, 320 y 393',
    estado: 'parcial',
    hueco: 'los píxeles se miden en la herramienta visual; el móvil real lo confirma Daniel tras publicar',
  },
  {
    clase: 'Cabecera asimétrica: flecha adelante en otra fila o controles por encima de las letras del título',
    origen: 'Capturas de Daniel, 2026-12-31 00:14: en Hoy «En línea» + avatar empujaban la flecha adelante a otra fila; en Ciencia el título largo quedaba pisado por flechas y «En línea»',
    comprobacion: 'cabecera simétrica: utilidad en los extremos y título entre flechas 44px 1fr 44px; navegador real bloquea flechas en filas distintas y solapes control/título a 360, 320 y 393',
    estado: 'parcial',
    hueco: 'los píxeles se miden en la herramienta visual; el móvil real lo confirma Daniel tras publicar y la opción elegida puede cambiar la composición',
  },
  {
    clase: 'SQL del servidor con referencia ambigua: la RPC cae en Postgres aunque el cliente esté perfecto',
    origen: 'Captura de Daniel, 2026-12-30 14:07: column reference "estado" is ambiguous al resolver el conflicto; las pruebas simulaban la RPC y nunca ejecutaban el SQL',
    comprobacion: 'SQL sin referencias ambiguas: ninguna condición cita sin calificar una salida RETURNS TABLE en supabase/*.sql',
    estado: 'parcial',
    hueco: 'detector estructural sobre el SQL del repo; ejecutarlo contra Postgres/Supabase real y con cuenta real sigue sin poder hacerse en la herramienta',
  },
  {
    clase: 'Ficha incoherente: guía de otro ejercicio, nombre/técnica contradictorios y vídeo oculto por el preset',
    origen: 'Auditoría de catálogo del bloque 1 y tanda 1 confirmada por Daniel el 2026-12-31: abductores con guía de zancada, core con guía de plancha, antebrazo con guía de bíceps y vídeo Technogym oculto con preset casa',
    comprobacion: 'guía de cada ejercicio es de su patrón y nombre/técnica no se contradicen (tanda 1)',
    estado: 'parcial',
    extra: 'vídeo de técnica visible también con preset casa o corporal (tanda 1)',
    hueco: 'el lint caza la clase de guía y las contradicciones de texto; que el vídeo se vea en la ficha lo confirma la herramienta visual y el móvil de Daniel',
  },
  {
    clase: 'Coherencia de catálogo comprobada solo a veces: una publicación sale sin pasar las tandas 1-7',
    origen: 'Daniel, 2026-12-31 16:28: «La herramienta debe comprobar estas cosas con cada publicación»',
    comprobacion: 'puerta de publicación: coherencia de catálogo tandas 1-7 completa',
    estado: 'parcial',
    hueco: 'la puerta exige las comprobaciones presentes y en verde también en --rapido; que se ejecute antes de cada publicación sigue siendo el paso previo acordado',
  },
  {
    clase: 'Texto genérico de biblioteca contra su medio en mancuernas: invertidos, alternos sin decir y sujeción Pallof',
    origen: 'Auditoría tanda 7 mancuernas (115: 53 OK, 1 MAL-GRAVE, 8 MAL, 53 DUDOSO) y Daniel 2027-01-02 13:20: preparar en local sin generar imágenes',
    comprobacion: 'tanda 7 mancuernas: texto y datos con su medio (auditoría 656)',
    estado: 'parcial',
    hueco: 'el detector caza texto/datos contra el medio auditado y el lint fija huellas; regenerar los medios MAL-GRAVE/MAL (103, 21, 22, 24, 23, 84) queda para 7D-2 y el móvil real lo confirma Daniel',
  },
  {
    clase: 'Botón de ajuste con letras fuera y modo automático/manual no legible',
    origen: 'Captura de Daniel, 2026-12-31 13:35: «Ajustar según mi evolución» en un óvalo enorme con las letras fuera tapando «Objetivo fijo», sin saber si está en automático o manual',
    comprobacion: 'selector Automático | Manual a todo el ancho con estado visible y objetivo fijo solo editable en manual; navegador real bloquea letras fuera de botón, solape con campos y control sin estado',
    estado: 'parcial',
    hueco: 'el detector del repo es estructural; los píxeles los mide la herramienta visual en la pantalla Calorías y proteína y el móvil real lo confirma Daniel',
  },
  {
    clase: 'Tocable que no parece botón, etiqueta que parece botón y texto pisado en la tarjeta de ejercicio',
    origen: 'Captura de Daniel, 2026-12-31 15:12: el nombre del ejercicio llevaba a cómo se hace pero parecía texto; «Pirámide» parecía botón y no se tocaba, «sugerido 80 s» al revés; rayo y ⇄ sin decir qué hacen; nombre largo pisado y globo tapando. «Esto pasara en más revisa todo y pásalo a la herramienta»',
    comprobacion: 'tarjeta opción A con ▶ Cómo se hace, ⚡ Método y ⇄ Cambiar con texto, etiqueta suave y «Usar sugerido»; navegador real bloquea tocable sin caja, etiqueta rellena, botón sin verbo, icono sin texto, texto pisado y globo tapando, con la sesión sembrada con los nombres más largos',
    estado: 'parcial',
    hueco: 'el detector del repo es estructural; los píxeles los mide la herramienta visual en todas las pantallas fotografiadas y el móvil real lo confirma Daniel',
  },
  {
    clase: 'Puerta de sesión: fallo de red con sesión guardada expulsa a login aunque haya red',
    origen: 'Captura de Daniel, 2026-12-31 16:07: antes entraba directamente; la instalada pedía acceso y respondía «No hay conexión con el servidor. Revisa tu internet» con 4G funcionando, y en Chrome con el enlace entraba',
    comprobacion: 'arranque con sesión guardada y servidor inalcanzable entra en local, no cae a login; sesión rechazada (401/403) sí pide acceso; error sin culpar a su internet (2.104)',
    estado: 'parcial',
    hueco: 'el detector del repo es estructural y la herramienta visual siembra sesión con servidor bloqueado; la PWA instalada real de Daniel lo confirma él en su móvil',
  },
  {
    clase: 'Registrar comida en gramos de laboratorio: sin ml/taza/cazo, sin chips ni memoria de cantidad',
    origen: 'Captura de Daniel, 2026-12-31: café con leche solo de supermercado y en gramos, no en mililitros o taza',
    comprobacion: 'nutre fase 3: unidades como se toma, chips y memoria de cantidad',
    estado: 'parcial',
    hueco: 'la lógica de unidades se comprueba en Node; los píxeles del modal en el móvil real los confirma Daniel',
  },
  {
    clase: 'Fila de comida aplastada letra a letra por los botones con texto',
    origen: 'Captura de Daniel, 2026-12-31 16:34: Nutre, Desayuno, «Avena nocturna con frutos rojos y chía» en columna estrechísima junto a 644 kcal y Mover/Cambiar/Quitar (regresión de la 2.103); la herramienta sembraba las comidas vacías y nunca vio esa fila',
    comprobacion: 'fila de comida y de plan en dos filas (nombre y kcal arriba, acciones debajo en rejilla de 3) y .acciones con salto en menú semanal, medidas, pasos, ejercicios propios, admin, códigos beta y carrera (2.106)',
    estado: 'parcial',
    hueco: 'el detector del repo es estructural; los píxeles los mide la herramienta visual con la receta de la captura y el alimento más largo sembrados en Nutre, y el móvil real lo confirma Daniel',
  },
  {
    clase: 'Crear receta con 3 huecos y select interminable sin buscador; guardado con tope de 12 que pierde ingredientes',
    origen: 'Capturas de Daniel, 2026-12-31 16:42: Alimento 1/2/3 y la lista interminable al tocar el desplegable; la herramienta pintaba la ruta pero nunca la usaba ni la fotografiaba',
    comprobacion: 'crear receta con buscador e ingredientes sin límite, borrador a salvo y guardado dinámico',
    estado: 'parcial',
    hueco: 'el detector del repo es estructural; el viaje tocando de verdad (añadir 5 buscando por texto, gramos, quitar, guardar y duplicar/editar sin perder ninguno) lo bloquea la herramienta visual y el móvil real lo confirma Daniel',
  },
  {
    clase: 'Navegador nuevo vacío que solo acepta la política sobrescribe la nube con su estado casi vacío',
    origen: '2027-01-01: navegador nuevo vacío aceptó la política 1.5, estadoVacio contaba rgpd como dato y el atajo pendiente+marca reciente subió el vacío sobre la nube completa de Daniel',
    comprobacion: 'seguro anti-subida de estado vacío: local solo rgpd + remoto completo + pendiente reciente baja/fusiona, nunca sube vacío',
    estado: 'parcial',
    hueco: 'el plan se ejecuta en Node con el código real extraído de app.js; la prueba contra Supabase real y en el móvil la confirma Daniel tras publicar',
  },
  {
    clase: 'Sesión perdida sin opción visible de descartarla: solo Hacer hoy y Mover',
    origen: 'Captura de Daniel, 2027-01-01 09:01: «No veo la opción de descartar ya que no voy a hacerlas» (3 sesiones perdidas en Hoy); descartar existía escondido como «Saltar esta sesión» dentro de Mover y como ✕ sin texto en Semana',
    comprobacion: 'descartar sesión perdida visible en Hoy y en Semana, con deshacer y sin borrar historial',
    estado: 'parcial',
    hueco: 'el detector del repo es estructural y ejecuta saltarCitaAgenda real; tocar el botón en el móvil real lo confirma Daniel tras publicar',
  },
  {
    clase: 'Otra pestaña guarda y esta pierde formulario, diálogo o sesión al repintar; importación con color CSS e identidad sin validar; JSON dañado sobrescrito',
    origen: 'Auditoría técnica v2, 2027-01-01',
    comprobacion: 'auditoría v2 pestañas: storage recarga sin repintar con diálogo o foco, color/importación seguros y JSON dañado en :danado',
    estado: 'parcial',
    hueco: 'la lógica se ejecuta en Node con el código real extraído; dos pestañas/PWA reales las confirma Daniel tras publicar',
  },
  {
    clase: 'Pestaña antigua sin aviso storage pisa disco y nube al guardar/subir; copia manipulada inyecta por foto/vídeo/enlace aunque el color ya iba saneado',
    origen: 'Revisión honesta punto 2 (A+B auditoría v2) verificada contra la 2.136 el 2027-01-02: storage y colorAvatar ya estaban corregidos desde la 2.110, pero guardar() en pagehide/visibilitychange y subirDatosNube no comprobaban frescura (base compartida: remoto == base y subía el estado viejo), y estado.fotos/progresoFotos/videos de una copia se pintaban sin sanear ni escapar',
    comprobacion: 'pestaña antigua e importación manipulada: guarda de frescura en guardar/subir y medios de copia saneados con CSP/modal seguros',
    estado: 'parcial',
    hueco: 'la guarda y el saneado se ejecutan en Node con el código real extraído y el plan de sincronización simulado; dos pestañas/PWA reales y una copia manipulada real en el móvil los confirma Daniel tras publicar',
  },
  {
    clase: 'Objetivo de calorías por debajo del suelo seguro y series imposibles guardadas',
    origen: 'Auditoría técnica v2, 2027-01-01: suelo saltable por objetivos guardados/ajuste de día y series sin rango',
    comprobacion: 'auditoría v2 nutrición y series: suelo max(1200,TMB) con carbs recalculados y series validadas sin guardar inválidos',
    estado: 'automática',
  },
  {
    clase: 'Vinculación Google Health completable por quien inicia el flujo con la cuenta de Google de otra persona',
    origen: 'Auditoría técnica v2, 2027-01-01: el callback activaba la conexión sin confirmar en la app autenticada',
    comprobacion: 'auditoría v2 Google Health: vinculación pendiente y confirmación autenticada con hashes, caduca 10 min',
    estado: 'parcial',
    hueco: 'Edge Function real con red simulada; SQL sin aplicar y despliegue + vuelta real desde Google/PWA pendientes de autorización y prueba de Daniel',
  },
  {
    clase: 'Coach IA y foto consumen cuota sin acceso de prueba en vigor ni ser administradora',
    origen: 'Auditoría técnica v2, 2027-01-01: registrar_ia_uso iba antes de cualquier comprobación beta/admin',
    comprobacion: 'auditoría v2 coach-ia: beta/admin antes de registrar uso en chat y foto, fallo cerrado',
    estado: 'parcial',
    hueco: 'función real con red simulada; desplegarla en Supabase y probarla con cuentas reales queda pendiente de autorización',
  },
  {
    clase: 'Reaceptación de política sin constancia junto a la cuenta y coach que queda «pensando» al no esperar terminar()',
    origen: 'Auditoría técnica v2, 2027-01-01; el «pensando» ya salía en la base (7 fallos del coach)',
    comprobacion: 'auditoría v2 política y coach: RPC aceptar_mi_politica respetando el trigger y await al terminar',
    estado: 'parcial',
    hueco: 'SQL de la RPC sin aplicar contra Postgres real; la llamada cliente reintenta si quedó pendiente',
  },
  {
    clase: 'El generador no cumple la duración pedida (60 min daban unos 30)',
    origen: 'Auditoría técnica v2 verificada, 2027-01-01; regla aprobada por Daniel ese día',
    comprobacion: 'duración del generador en banda ±10 % o topes de volumen declarados',
    estado: 'automática',
  },
  {
    clase: 'Ejercicio que enseña otro ejercicio: nombre, animación, inicio/fin o vídeo de otra variante',
    origen: 'Captura de Daniel, 2027-01-01 22:26, press declinado en máquina con paso 2 en banco declinado; auditoría de los 228: 17 MAL-GRAVE. Daniel 22:34: «Empieza por graves. Seguimos el orden que dices»',
    comprobacion: 'tanda 1 graves: 17 variantes exactas fijadas en el lint (nombre/técnica y huella del medio revisado visualmente), vídeos de otra variante retirados',
    estado: 'parcial',
    hueco: 'la huella caza sustituciones sin revisar; que el medio nuevo sea la variante exacta lo confirma la revisión visual y el móvil de Daniel',
  },
  {
    clase: 'Animación muy rápida y máquina que se descompone en piezas al fundir inicio/fin',
    origen: 'Daniel, 2027-01-01 22:27: «el movimiento se ve mal muy rápido y la máquina se descompone en varias piezas» y «eso pasa en más ejercicios»; auditoría de los 228, tanda 2 en el orden confirmado 22:34. En la 2.128 el -mov.webp propio era un fundido incrustado de 12 fotogramas a 110 ms (ciclo de 1,32 s) y el fundido CSS de reserva iba a 2,4 s con ~1,5 s de doble imagen fantasma; en 7 ejercicios inicio/fin no comparten escena/encuadre',
    comprobacion: 'tanda 2 animación: fundido CSS 3,8 s con pausa en los extremos, corte seco en los 7 sin escena compartida, detector con autoprueba contra el código anterior y lint que fija la lista y que ya no se sirve ningún GIF del repositorio (tanda 5)',
    estado: 'parcial',
    hueco: 'el detector es estructural (CSS/app/registro); que el ritmo se vea bien y no se descomponga en su móvil lo confirma Daniel tras publicar. La ampliación de 884 puede esconder más escenas distintas: es la tanda 7',
  },
  {
    clase: 'Recorrido invertido inicio/fin o inicio≈fin sin recorrido visible',
    origen: 'Auditoría de los 228 sobre la 2.113, 2027-01-01: 9 con recorrido invertido y 5 con inicio≈fin; orden de tandas confirmado por Daniel 22:34. Revisados visualmente contra la 2.129, los 14 ya iban en orden y con recorrido con el medio propio de la 2.126/2.127',
    comprobacion: 'tanda 3 invertidos: 14 inicio/fin/movimiento fijados por huella en el lint con el orden de pasos revisado, detector con autoprueba cruzando e igualando extremos',
    estado: 'parcial',
    hueco: 'la huella caza cruces, igualaciones y sustituciones sin revisar; que un medio nuevo vaya en orden y con recorrido lo confirma la revisión visual y el móvil de Daniel',
  },
  {
    clase: 'Texto, pasos o músculo marcado contra la imagen (maneral, posición o variante distinta en la ficha)',
    origen: 'Auditoría de los 228 sobre la 2.113, 2027-01-01: 31 de texto/pasos contra imagen y 3 de músculo marcado mal; orden de tandas confirmado por Daniel 22:34. Revisados visualmente contra la 2.130, 19 ya estaban bien con el medio propio de la 2.126/2.127 y 15 seguían mal (face-pull de rodillas en el texto y de pie en la imagen, ytw en banco inclinado en el texto y en el suelo en la imagen, curl femoral con toalla en el texto y balón en la imagen, flexiones cerradas con las manos separadas en la imagen, gemelos con talones por debajo en el texto y pie plano en la imagen)',
    comprobacion: 'tanda 4 resto MAL: 38 medios fijados por huella en el lint con la variante revisada, detector de texto contra medio con autoprueba contra el texto anterior',
    estado: 'parcial',
    hueco: 'el detector caza el texto y la huella caza sustituciones sin revisar; que un medio nuevo muestre la variante exacta lo confirma la revisión visual y el móvil de Daniel',
  },
  {
    clase: 'Dudoso de la auditoría sin resolver: la miniatura no lo resolvía y nadie lo amplió',
    origen: 'Auditoría de los 228 sobre la 2.113, 2027-01-01: 15 DUDOSOS; orden de tandas confirmado por Daniel 22:34. Ampliados contra la 2.131, 9 ya estaban bien y 6 seguían mal (curl con toalla con un extremo suelto y desconectado, sissy sin banco ni mano de apoyo y cadera flexionada, remo alto con pecho apoyado en el texto y respaldo detrás en la imagen, extensión con barra en V en el texto y recta en la imagen, remo en máquina con pasos genéricos «o espalda recta» y bicicleta servida con el único GIF del repositorio, de velocidad no gobernable)',
    comprobacion: 'tanda 5 dudosos: 15 medios fijados por huella en el lint con la variante revisada, detector de dudoso contra medio con autoprueba contra el estado anterior y ningún GIF del repositorio servido',
    estado: 'parcial',
    hueco: 'el detector caza el texto y la huella caza sustituciones sin revisar; que un medio nuevo muestre la variante exacta lo confirma la revisión visual y el móvil de Daniel',
  },
  {
    clase: 'Vídeo de técnica de otra variante: el título cuadraba y el contenido enseñaba otro implemento, maneral o posición',
    origen: 'Auditoría de los 228 sobre la 2.113, 2027-01-01: 72 con vídeo y 156 sin vídeo, títulos acordes salvo 2 retirados en la tanda 1; orden de tandas confirmado por Daniel 22:34. En la tanda 6 se vio el contenido de los 70 que quedaban (tres fotogramas y portada por vídeo) y 9 enseñaban otra variante: zancada sin mancuernas, jalón con banda sentado, gemelos en máquina/polea, curl con toalla de rodillas, press francés de pie, pájaros con pecho apoyado, patada de glúteo de rodillas en la máquina y dos con cuerda/soga en fichas de barra recta',
    comprobacion: 'tanda 6 vídeos: 63 vídeos verificados por contenido fijados exactos en el lint, 7 retirados y 2 reasignados a su ficha de cuerda, detector con autoprueba contra el mapa anterior',
    estado: 'parcial',
    hueco: 'el lint caza añadir o cambiar un vídeo sin revisión; que un vídeo nuevo enseñe la variante exacta lo confirma ver su contenido antes de fijarlo, y YouTube puede retirar o cambiar un vídeo ajeno',
  },
  {
    clase: 'Buscador de ejercicios que devuelve casi todo: la tolerancia aceptaba palabras cortas contenidas en lo buscado y lo buscado quedaba enterrado sin orden',
    origen: 'Daniel el 2027-01-02 a las 12:24 CET en la 2.135, tras revisar el press declinado con mancuernas y con barra ya bien en su móvil: «Pero la barra de búsqueda no funciona bien. Hay que revisar y arreglar». Medido contra el catálogo de 884: «declinado» devolvía 439 ejercicios y «press declinado» 72, porque «declinado» contiene «de» y «a» y la coincidencia aceptaba cualquier palabra del destino contenida en la consulta',
    comprobacion: 'buscador por palabra entera con orden por relevancia y autoprueba contra el código de la 2.135',
    estado: 'parcial',
    hueco: 'el detector ejecuta la coincidencia y el orden reales con los casos de Daniel; que el teclado y el foco se comporten en su móvil lo confirma él tras publicar',
  },
  {
    clase: 'Texto genérico de biblioteca contra su imagen: pasos por movimiento que describen otra postura, lado o patrón registrados al contrario que el medio',
    origen: 'Auditoría tanda 7 de los 656, 2027-01-02: máquinas 85 (55 OK, 9 MAL, 21 DUDOSO) y polea 96 (58 OK, 1 MAL-GRAVE, 7 MAL, 30 DUDOSO); la clase mayor de DUDOSO era el texto genérico deducido del nombre contradiciendo la variante o la postura de inicio, con invertidos de multipower, escapular como remo, patada lateral como trasera, «tumbado» sentado, bilateral en imagen a una pierna/pie y frontal en hombro lateral. Daniel 12:51: «Prepara en local la corrección de texto y datos de máquinas y polea, sin generar imágenes»',
    comprobacion: 'tanda 7 máquinas y polea: texto y datos con su medio (auditoría 656)',
    estado: 'parcial',
    hueco: 'el detector y el lint fijan los 30 corregidos y su huella; los medios MAL/MAL-GRAVE de recorrido y estilo quedan para regenerar (7A-2+7B-2) y los 475 sin auditar pueden esconder más texto genérico contra su imagen: se cazan por sub-tanda al auditarlos, y el móvil real lo confirma Daniel tras publicar',
  },
  {
    clase: 'Texto genérico de biblioteca contra su imagen en barra: invertidos, pausas sin mencionar y lado o patrón registrados al contrario que el medio',
    origen: 'Auditoría tanda 7 barra y barra Z 7C de los 656, 2027-01-02: 71 auditados (30 OK, 0 MAL-GRAVE, 10 MAL, 31 DUDOSO); 8 invertidos contra su texto (tirón parcial desde soportes con patrón tiron_h, press cerrado Z, press de suelo estrecho, press JM, peso muerto hexagonal con texto de bisagra contra su patrón sentadilla, desde bloques, con déficit y con barra anclada), lado a una mano registrado bilateral en encogimientos y peso muerto con barra anclada, 4 pausas que ni se veían ni se mencionaban y texto genérico en singular o contradiciendo la variante (press anclado a dos manos, tras nuca, curl ancho/araña/arrastrado, extensión sobre la cabeza y en barra baja, sentadilla sobre la cabeza, talones elevados, divididas, buenos días sentado y anclado, hip thrust «tumbado» con la espalda en el banco). Daniel 13:07: «Prepara en local la corrección de texto y datos de barra y barra Z, sin generar imágenes»',
    comprobacion: 'tanda 7 barra y barra Z: texto y datos con su medio (auditoría 656)',
    estado: 'parcial',
    hueco: 'el detector y el lint fijan los 28 corregidos y su huella; los medios MAL de recorrido y escena (press anclado arrodillado 6, encogimientos 14, peso muerto desde bloques 54) y los DUDOSO de agarre o implemento que la imagen no distingue quedan para regenerar (7C-2, juntable con 7A-2+7B-2) y los 404 sin auditar pueden esconder más texto genérico contra su imagen: se cazan por sub-tanda al auditarlos, y el móvil real lo confirma Daniel tras publicar',
  },
  {
    clase: 'Texto genérico de biblioteca contra su imagen en banda: invertidos, plural a una mano o pierna y lado o patrón registrados al contrario que el medio',
    origen: 'Auditoría tanda 7 banda 7E de los 656, 2027-01-02: 98 auditados (28 OK, 0 MAL-GRAVE, 6 MAL, 64 DUDOSO); invertidos peso muerto desde el suelo 46 y sumo 69, deslizamiento 53 y puente a una pierna 56 contra su texto, plural en ejercicios a una mano o pierna, tríceps sobre la cabeza con «codos junto al cuerpo», lado contrario al registro en 47/87/88/89/92/93 y patrón glúteo aislado en el sumo 69. Daniel 13:33: «Prepara en local la corrección de texto y datos de banda, sin generar imágenes»',
    comprobacion: 'tanda 7 banda: texto y datos con su medio (auditoría 656)',
    estado: 'parcial',
    hueco: 'el detector y el lint fijan los 68 corregidos y su huella; los medios MAL de recorrido y giro (encogimientos 14, rotación 78) quedan para regenerar (7E-2, juntable con 7A-2+7B-2+7C-2+7D-2) y los 191 sin auditar pueden esconder más texto genérico contra su imagen: se cazan por sub-tanda al auditarlos, y el móvil real lo confirma Daniel tras publicar',
  },
  {
    clase: 'Texto genérico de biblioteca contra su imagen en corporal: invertidos, ya en posición final y lado, patrón o equipo registrados al contrario que el medio',
    origen: 'Auditoría tanda 7 corporal 7F de los 656, 2027-01-02: 110 auditados (20 OK, 1 MAL-GRAVE, 12 MAL, 77 DUDOSO); invertidos flexiones con palmada 4, dominadas excéntricas 20, extensión de tríceps de rodillas 39, curl femoral deslizante a una pierna 51 y gemelos excéntrica 66, ya en la posición final sujeción en dominada 21 y gemelos isométrica 65, texto de otro movimiento curl femoral isométrico en puente 54 y compresión de piernas 91, plural a una mano/pierna, «codos pegados/junto al cuerpo» en suspensión/anillas, sujeciones colgado con texto de cargas, lado bilateral en un pie elevado 10 y abducción en suspensión 59, patrón bisagra en extensión lumbar alterna 28 y sujeción nórdica 55 y equipo vacío en remo invertido en barra 22 y 23. Daniel 13:51: «Prepara en local la corrección de texto y datos corporal, sin generar imágenes»',
    comprobacion: 'tanda 7 corporal: texto y datos con su medio (auditoría 656)',
    estado: 'parcial',
    hueco: 'el detector y el lint fijan los 87 corregidos y su huella; los medios MAL-GRAVE/MAL de escena, recorte y estilo (remo invertido a una mano asistido 26, curl nórdico 50, hip thrust a una pierna 56, deslizamiento de manos 80) y el músculo marcado de la cosaca 104 quedan para regenerar (7F-2, juntable con 7A-2+7B-2+7C-2+7D-2+7E-2) y los 81 sin auditar pueden esconder más texto genérico contra su imagen: se cazan por sub-tanda al auditarlos, y el móvil real lo confirma Daniel tras publicar',
  },
  {
    clase: 'Texto genérico de biblioteca contra su medio en el resto: invertidos, enrollado como muñeca y equipo vacío',
    origen: 'Auditoría tanda 7 resto 7G de los 656, 2027-01-02: 81 auditados (23 OK, 0 MAL-GRAVE, 8 MAL, 50 DUDOSO); invertidos peso muerto con dos pesas rusas 28, deslizamiento de talones con discos 43 y flexiones explosivas con manos en cajón 56, texto de otro movimiento enrollado de toalla 70, plural a una mano, «codos junto al cuerpo» sobre la cabeza, lado bilateral en pinza 51 y 52, equipo/implemento vacíos en 66-69 y solo banco en 79 y 80 y guías genéricas en talones elevados 21, sentadilla sobre la cabeza 40, aducción isométrica 65, comba 75 y 76 y rueda de pie asistida 81. Daniel 14:12: «Prepara en local la corrección de texto y datos del resto, sin generar imágenes»',
    comprobacion: 'tanda 7 resto: texto y datos con su medio (auditoría 656)',
    estado: 'parcial',
    hueco: 'el detector caza texto/datos contra el medio auditado y el lint fija huellas; regenerar los medios MAL (8, 26, 31, 64 y músculo de 20) queda para 7G-2 y el móvil real lo confirma Daniel',
  },
];

const textoVisibleDe = html => html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&[a-z]+;/g, ' ')
  .replace(/\s+/g, ' ');

// Textos técnicos que no aportan a quien usa la app (captura de
// Daniel, 2026-12-27): metodología de clasificación, cajas de valores
// estimados, fuentes con nombre de archivo interno y licencias en las
// fichas. El distintivo ESTIMADO ya comunica lo esencial; las
// atribuciones viven en un solo sitio de créditos (Cómo funciona).
export function detectarTextosTecnicos(html, donde = 'pantalla') {
  const texto = textoVisibleDe(html);
  const patrones = [
    [/clasificación conservadora/i, 'explicación de la clasificación dietética'],
    [/la fuente no declara/i, 'caja de valores estimados'],
    [/nunca como un dato exacto/i, 'caja de valores estimados'],
    [/datos nutricionales:\s*(estimados|calculados)/i, 'metodología de datos nutricionales'],
    [/\b[\w-]+\.json\b/, 'nombre de archivo interno visible'],
    [/CC BY|ODbL|FoodData Central/i, 'licencia o fuente técnica en la ficha'],
    [/de dónde sale cada dato/i, 'trazabilidad técnica del suplemento'],
  ];
  const hallazgos = [];
  for (const [re, que] of patrones) {
    const m = texto.match(re);
    if (m) hallazgos.push(`${donde}: ${que} («${m[0]}»)`);
  }
  if (/class="[^"]*atribucion-rep/.test(html)) {
    hallazgos.push(`${donde}: atribución técnica en la ficha de ejercicio`);
  }
  return hallazgos;
}

// Iconos pintados como texto (captura de Daniel, 2026-12-28: en el
// modal «¡Sesión completada!» se leía «trofeo» en negro saliéndose de
// la forma teal; antes «robot» en el cuestionario, 2.84). Los iconos
// son SVG de js/iconos.js y solo se pintan con ico()/icoDe() o con
// ayudantes que los llaman (tile, celda, vacioMsg…): interpolar el
// nombre a pelo en una plantilla enseña la palabra. Se caza en el
// HTML pintado (contenedor de icono o título que empieza por el
// nombre) y en el código (ternario cuyas ramas son nombres de icono
// sin pasar por ico()).
let NOMBRES_ICONO = null;
export function nombresIcono() {
  if (NOMBRES_ICONO) return NOMBRES_ICONO;
  const nombres = new Set();
  const iconos = leer('js/iconos.js');
  for (const m of iconos.matchAll(/'([a-z][a-z-]*)'\s*:/g)) nombres.add(m[1]);
  for (const m of iconos.matchAll(/:\s*'([a-z][a-z-]*)'/g)) nombres.add(m[1]);
  for (const m of leer('js/avatares.js').matchAll(/^\s*'?([A-Za-z][\w-]*)'?\s*:/gm)) nombres.add(m[1]);
  nombres.delete('transform');
  NOMBRES_ICONO = nombres;
  return nombres;
}
export function detectarIconosComoTexto(html, donde = 'pantalla') {
  const nombres = nombresIcono();
  const hallazgos = [];
  const clasesIcono = /(?:^|\s)(?:ic|logo|vacio-ic|op-ic|visor-sin-foto|cs-ic|ins-ic|conclusion-ic|receta-cat-icono|obj-ic|estudio-ic|tg-badge)(?:\s|$)/;
  // Contenedores de icono primero, aunque vayan anidados (el .logo
  // del modal dentro de .centro): su texto directo es el nombre.
  for (const m of html.matchAll(/<(span|div)\b[^>]*class="([^"]*)"[^>]*>([^<]*)<\/\1>/g)) {
    const texto = m[3].trim();
    if (clasesIcono.test(m[2]) && nombres.has(texto)) {
      hallazgos.push(`${donde}: el icono «${texto}» se ve como texto en <${m[1]}>`);
    }
  }
  for (const m of html.matchAll(/<(span|div|h2|h3|b|p)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const [, tag, attrs, dentro] = m;
    if (/<svg/.test(dentro)) continue;
    const texto = textoVisibleDe(dentro).trim();
    if (!texto) continue;
    const primera = texto.split(/\s+/)[0];
    const esContenedor = clasesIcono.test((attrs.match(/class="([^"]*)"/) || [])[1] || '');
    if (nombres.has(texto) && (esContenedor || tag === 'h2' || tag === 'h3')) {
      hallazgos.push(`${donde}: el icono «${texto}» se ve como texto en <${tag}>`);
    } else if (nombres.has(primera) && (tag === 'h2' || tag === 'h3' || tag === 'b')
      && texto.length > primera.length && /^[a-z][a-z-]*\s/.test(texto)) {
      hallazgos.push(`${donde}: el icono «${primera}» se ve como texto al principio de «${texto.slice(0, 50)}»`);
    }
  }
  return [...new Set(hallazgos)];
}
export function detectarIconosEnCodigo(fuentes) {
  const nombres = nombresIcono();
  const hallazgos = [];
  for (const [archivo, codigo] of Object.entries(fuentes)) {
    codigo.split('\n').forEach((linea, i) => {
      for (const m of linea.matchAll(/\$\{([^{}]*)\}/g)) {
        const expr = m[1];
        if (/ico\(|icoDe\(/.test(expr)) continue;
        const ramas = [...expr.matchAll(/[?:|]\s*'([a-z][a-z-]*)'/g)].map(x => x[1]);
        const sola = expr.trim().match(/^'([a-z][a-z-]*)'$/);
        const candidatas = sola ? [sola[1]] : ramas;
        // Rama vacía = clase CSS condicional («hecho»/«aviso» como
        // clase), no icono: un icono a pelo siempre pinta su nombre.
        if (candidatas.length && candidatas.every(n => nombres.has(n))
          && !/''|""/.test(expr)
          && (sola || /\?/.test(expr) || /\|\|/.test(expr))) {
          hallazgos.push(`${archivo}:${i + 1}: nombre de icono interpolado sin ico() («${candidatas.join('/')}»)`);
        }
      }
    });
  }
  return hallazgos;
}

// Rutas internas en respuestas del coach (captura de Daniel,
// 2026-12-27): la IA repetía «#programa/carta» y «#ajustes/perfil»
// porque el mapa que recibía era la lista de rutas. El coach nombra
// las pantallas como se ven; ninguna almohadilla con ruta, ningún
// identificador interno ni nombre de archivo en su texto visible.
export function detectarRutasCoach(texto, donde = 'respuesta del coach') {
  const visible = textoVisibleDe(String(texto ?? ''));
  const hallazgos = [];
  for (const m of visible.matchAll(/#[\w-]+(?:\/[\w-]+)*/g)) {
    hallazgos.push(`${donde}: ruta interna visible «${m[0]}»`);
  }
  for (const m of visible.matchAll(/\b[a-z]{2,}_\d+\b/g)) {
    hallazgos.push(`${donde}: identificador interno visible «${m[0]}»`);
  }
  for (const m of visible.matchAll(/\b[\w-]+\.(?:json|js|html|css|ts)\b/g)) {
    hallazgos.push(`${donde}: nombre de archivo visible «${m[0]}»`);
  }
  return hallazgos;
}

// Navegación atrás/adelante (2.76 coherente, raíces en la 2.77;
// bloque 2, opción A de Daniel 2026-12-28): flechas circulares
// ‹/› sin texto visible a cada lado del título, con el destino
// solo en aria-label («Volver a …» / «Adelante a …») y hueco
// reservado cuando falta una flecha, para que el título centrado
// no salte. La píldora con el destino en texto (.atras-txt, hasta
// la 2.89) y la píldora vieja del coach bajo la cabecera son la
// clase a cazar. Las pantallas raíz y de pestaña (Hoy, Entrena,
// Nutre y sus pestañas, Recetas, Evoluciona, Perfil…) solo quedan
// sin atrás en entrada directa sin origen: con origen real en la
// cadena también enseñan la flecha ‹, igual que las secundarias.
// Sesión/carrera en curso salen con «‹ Salir». El barrido pinta
// cada pantalla suelta (sin origen), así que las raíces se exigen
// con origen simulado en el viaje real.
const RUTAS_RAIZ_NAV = new Set(['', 'hoy', 'inicio', 'programa', 'programa/sesiones',
  'seguimiento', 'nutricion', 'nutricion/diario', 'nutricion/recetas', 'ajustes',
  'ejercicios', 'carrera', 'coach', 'bienvenida', 'login', 'registro', 'beta',
  'beta/fin', 'recuperar', 'recuperar-clave', 'recuperar-clave/nueva',
  // Cámara mágica pinta la raíz Nutre y abre su hoja: la vuelta es el
  // cierre de la hoja, no una flecha sobre la raíz.
  'nutricion/foto-comida']);
export function detectarVuelta(html, ruta = 'pantalla', { conOrigen = false } = {}) {
  const hallazgos = [];
  if (/class="coach-volver"/.test(html)) {
    hallazgos.push(`${ruta}: píldora de vuelta vieja del coach bajo la cabecera (dos patrones de vuelta)`);
  }
  if (/atras-txt/.test(html)) {
    hallazgos.push(`${ruta}: flecha de vuelta con el destino en texto visible (.atras-txt, píldora de antes del bloque 2)`);
  }
  // Atrás y adelante comparten clase; el adelante solo no cuenta
  // como vuelta (así se veía Recetas en la captura: adelante sin
  // atrás).
  const controles = [...html.matchAll(/<(a|button)\b[^>]*class="(atras[^"]*)"[^>]*>([\s\S]*?)<\/\1>/g)];
  const atras = controles.find(c => !/\badelante\b/.test(c[2]));
  const adelante = controles.find(c => /\badelante\b/.test(c[2]));
  if (adelante) {
    if (!/aria-label="Adelante a [^"]+"/.test(adelante[0])) {
      hallazgos.push(`${ruta}: control de adelante sin «Adelante a …» accesible`);
    }
    if (textoVisibleDe(adelante[3]).trim() !== '›') {
      hallazgos.push(`${ruta}: la flecha de adelante no es › sola sin texto visible (bloque 2)`);
    }
    if (!atras && !/atras-hueco/.test(html)) {
      hallazgos.push(`${ruta}: adelante sin hueco reservado a la izquierda (el título salta)`);
    }
  }
  if (atras) {
    if (textoVisibleDe(atras[3]).trim() !== '‹') {
      hallazgos.push(`${ruta}: la flecha de vuelta no es ‹ sola sin texto visible (bloque 2)`);
    }
    if (!/aria-label="Volver a [^"]+"/.test(atras[0])) {
      hallazgos.push(`${ruta}: control de vuelta sin «Volver a …» accesible`);
    }
    if (!adelante && !/atras-hueco/.test(html)) {
      hallazgos.push(`${ruta}: atrás sin hueco reservado a la derecha (el título salta al aparecer adelante)`);
    }
    return hallazgos;
  }
  if (/data-a="(salirSesion|carSalir)"/.test(html)) return hallazgos;
  if (conOrigen) {
    hallazgos.push(`${ruta}: con origen real en la cadena no enseña la flecha de vuelta ‹ (raíz sin atrás, como Recetas en la captura)`);
  } else if (!RUTAS_RAIZ_NAV.has(ruta)) {
    hallazgos.push(`${ruta}: pantalla secundaria sin control de vuelta visible`);
  }
  return hallazgos;
}

// Texto aplastado letra a letra (2.79, captura de Daniel en Hoy,
// 2026-12-27: «Nutre / Te quedan 2506…» en vertical). Causa: la
// tarjeta Nutre era flex en fila y su botón heredaba width:100% de
// .btn con flex:none, ocupando todo el ancho y dejando el enlace en
// una columna de un carácter. Sin layout en Node se caza por
// estructura CSS; el navegador real lo mide por bounding box en
// todas las pantallas (detector de aplastados de dantal-visual).
export function detectarTextoAplastado(css) {
  const hallazgos = [];
  const regla = sel => {
    const m = css.match(new RegExp('(?:^|\\n)' + sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\{([^}]*)\\}'));
    return m ? m[1] : '';
  };
  const nutre = regla('.verbo-nutre');
  if (!/flex-direction:\s*column/.test(nutre)) {
    hallazgos.push('tarjeta Nutre de Hoy en fila: el botón con width:100% aplasta el texto letra a letra');
  }
  if (/flex:\s*none/.test(regla('.verbo-registrar'))) {
    hallazgos.push('.verbo-registrar con flex:none y width:100% heredado de .btn: ocupa la fila entera');
  }
  if (/\.hero \.botones \.btn \{[^}]*min-width:\s*0/.test(css)) {
    hallazgos.push('botones del héroe con min-width:0 en móvil: parten «Empezar» a mitad de palabra en vez de envolver');
  }
  return hallazgos;
}

// Flechas y controles de paso visibles (2.77, captura de Daniel en
// el selector de fecha de Nutre → Diario: «estas flechas apenas se
// ven, no se distingue del fondo»). Contraste calculado desde el
// CSS real, en claro y oscuro: la flecha contra su fondo y el borde
// contra el fondo de pantalla deben llegar a 3:1 (componente de
// interfaz), el desactivado debe seguir viéndose (≥3:1 la flecha,
// ≥2:1 el borde) distinguiéndose del activado, y el chevrón de
// filas contra la tarjeta ≥3:1. El estilo de la captura (fondo
// tarjeta2, borde pálido, desactivado con opacidad .3) no pasa.
export function detectarContrasteFlechas(css) {
  const hallazgos = [];
  const varsDe = bloque => Object.fromEntries(
    [...bloque.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map(m => [m[1], m[2]]));
  const claro = varsDe(css.match(/:root \{([\s\S]*?)\n\}/)?.[1] || '');
  const oscuro = { ...claro, ...varsDe(css.match(/:root\[data-tema="oscuro"\] \{([\s\S]*?)\n\}/)?.[1] || '') };
  const regla = sel => css.match(new RegExp(`(?:^|\\n)\\${sel} \\{([^}]*)\\}`))?.[1] || '';
  const decl = (cuerpo, prop) => cuerpo.match(new RegExp(`(?:^|;)\\s*${prop}:\\s*([^;]+);`))?.[1]?.trim() || '';
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const mezcla = (a, b, p) => `#${rgb(a).map((v, i) => Math.round(v * p + rgb(b)[i] * (1 - p)).toString(16).padStart(2, '0')).join('')}`;
  const resuelve = (valor, vars) => {
    const mix = valor.match(/color-mix\(in srgb,\s*var\(--([\w-]+)\)\s*([\d.]+)%,\s*var\(--([\w-]+)\)\)/);
    if (mix) return mezcla(vars[mix[1]], vars[mix[3]], Number(mix[2]) / 100);
    const v = valor.match(/var\(--([\w-]+)\)/);
    if (v) return vars[v[1]];
    return valor.match(/#[0-9a-fA-F]{6}/)?.[0] || null;
  };
  const luminancia = hex => {
    const [r, g, b] = rgb(hex).map(v => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contraste = (a, b) => {
    const [x, y] = [luminancia(a), luminancia(b)];
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const bordeDe = cuerpo => decl(cuerpo, 'border').replace(/^[\d.]+px\s+solid\s+/, '');
  for (const [tema, vars] of [['claro', claro], ['oscuro', oscuro]]) {
    const exige = (que, valor, minimo) => {
      if (!(valor >= minimo)) {
        hallazgos.push(`${tema}: ${que} con contraste ${valor?.toFixed(2) ?? '?'}, mínimo ${minimo} (apenas se ve, como en la captura)`);
      }
    };
    for (const sel of ['.icono', '.atras']) {
      const cuerpo = regla(sel);
      const fondo = resuelve(decl(cuerpo, 'background'), vars);
      const flecha = resuelve(decl(cuerpo, 'color'), vars);
      const borde = resuelve(bordeDe(cuerpo), vars);
      if (!fondo || !flecha || !borde) { hallazgos.push(`${tema}: ${sel} sin colores resolubles en el CSS`); continue; }
      exige(`${sel} flecha contra su fondo`, contraste(flecha, fondo), 3);
      exige(`${sel} borde contra el fondo de pantalla`, contraste(borde, vars.fondo), 3);
    }
    const des = regla('.icono:disabled');
    const opacidad = Number(decl(des, 'opacity') || 1);
    if (opacidad < 1) {
      hallazgos.push(`${tema}: .icono:disabled con opacidad ${opacidad}: el desactivado desaparece contra el fondo`);
    } else {
      const fondo = resuelve(decl(des, 'background'), vars);
      const flecha = resuelve(decl(des, 'color'), vars);
      const borde = resuelve(decl(des, 'border-color'), vars);
      if (!fondo || !flecha || !borde) hallazgos.push(`${tema}: .icono:disabled sin colores resolubles`);
      else {
        exige('.icono:disabled flecha contra su fondo', contraste(flecha, fondo), 3);
        exige('.icono:disabled borde contra el fondo de pantalla', contraste(borde, vars.fondo), 2);
        if (flecha === vars.acento) hallazgos.push(`${tema}: .icono:disabled con el mismo color que el activado (no se distingue)`);
      }
    }
    const chev = resuelve(decl(regla('.chev'), 'color'), vars);
    if (!chev) hallazgos.push(`${tema}: .chev sin color resoluble`);
    else exige('.chev contra la tarjeta', contraste(chev, vars.tarjeta), 3);
    const chipBorde = resuelve(bordeDe(regla('.chip')), vars);
    if (!chipBorde) hallazgos.push(`${tema}: .chip sin borde resoluble`);
    else exige('.chip borde contra el fondo de pantalla', contraste(chipBorde, vars.fondo), 2);
  }
  return hallazgos;
}



// Texto legible sobre superficies de color (2.80, captura de Daniel
// en la sesión Torso A: «No se lee bien este testo»). El aviso
// «Si la haces hoy…» iba en .tenue (gris de tarjeta) sobre el teal
// del héroe, Frente/Espalda al 75 % y el degradado terminaba en un
// turquesa claro donde el blanco daba 2,11:1. El navegador real lo
// mide en todas las capturas con el degradado por su peor parada
// (dantal-visual, bloqueante); aquí se caza por estructura CSS:
// paradas del degradado contra blanco, texto secundario del héroe
// en blanco pleno con selector que gane a .cuerpo figcaption, y
// colores de texto de distintivos/tenue/acento contra su fondo en
// claro y oscuro (ESTIMADO daba 2,44:1 en claro).
export function detectarContrasteTexto(css) {
  const hallazgos = [];
  const varsDe = bloque => Object.fromEntries(
    [...bloque.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map(m => [m[1], m[2]]));
  const claro = varsDe(css.match(/:root \{([\s\S]*?)\n\}/)?.[1] || '');
  const oscuro = { ...claro, ...varsDe(css.match(/:root\[data-tema="oscuro"\] \{([\s\S]*?)\n\}/)?.[1] || '') };
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const mezcla = (a, b, p) => `#${rgb(a).map((v, i) => Math.round(v * p + rgb(b)[i] * (1 - p)).toString(16).padStart(2, '0')).join('')}`;
  const luminancia = hex => {
    const [r, g, b] = rgb(hex).map(v => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contraste = (a, b) => {
    const [x, y] = [luminancia(a), luminancia(b)];
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const exige = (que, valor, minimo = 4.5) => {
    if (!(valor >= minimo)) {
      hallazgos.push(`${que} con contraste ${valor?.toFixed(2) ?? '?'}, mínimo ${minimo} (no se lee, como en la captura)`);
    }
  };
  // Degradado de marca: texto blanco sobre cualquier parada.
  const grad = css.match(/--grad:\s*linear-gradient\(([^;]+)\);/)?.[1] || '';
  const paradas = [...grad.matchAll(/#[0-9a-fA-F]{6}/g)].map(m => m[0]);
  if (paradas.length < 2) hallazgos.push('degradado de marca sin paradas resolubles en el CSS');
  for (const parada of paradas) exige(`blanco sobre la parada ${parada} del degradado`, contraste('#ffffff', parada));
  // Texto secundario del héroe en blanco pleno, nunca gris de tarjeta.
  if (!/\.hero \.tenue[^}]*color:\s*(#fff|#ffffff|white)\b/.test(css)) {
    hallazgos.push('.hero .tenue sin blanco pleno: el aviso de la sesión vuelve al gris sobre teal');
  }
  if (!/\.hero \.hero-cuerpo figcaption \{[^}]*color:\s*(#fff|#ffffff|white)\b/.test(css)) {
    hallazgos.push('Frente/Espalda del héroe sin blanco pleno con selector que gane a .cuerpo figcaption');
  }
  if (/\.hero \.btn\.sec \{[^}]*background:\s*rgba\(255, 255, 255/.test(css)) {
    hallazgos.push('botón secundario del héroe con fondo blanco translúcido: aclara el teal y el texto blanco se pierde');
  }
  for (const [tema, vars] of [['claro', claro], ['oscuro', oscuro]]) {
    for (const nombre of ['tenue', 'acento-texto']) {
      if (!vars[nombre]) { hallazgos.push(`${tema}: falta --${nombre}`); continue; }
      exige(`${tema}: --${nombre} sobre el fondo`, contraste(vars[nombre], vars.fondo));
      exige(`${tema}: --${nombre} sobre la tarjeta`, contraste(vars[nombre], vars.tarjeta));
    }
    // Distintivos: texto sobre su tinte (color vivo 12-20 % sobre tarjeta).
    for (const [vivo, texto, tinte] of [
      ['amarillo', 'amarillo-texto', 0.20], ['verde', 'verde-texto', 0.18],
      ['peligro', 'peligro-texto', 0.12], ['naranja', 'naranja-texto', 0.18],
    ]) {
      if (!vars[vivo] || !vars[texto]) { hallazgos.push(`${tema}: falta --${texto}`); continue; }
      exige(`${tema}: distintivo --${texto} sobre su tinte`,
        contraste(vars[texto], mezcla(vars[vivo], vars.tarjeta, tinte)));
    }
  }
  return hallazgos;
}

// Aviso de actualización compitiendo con el entrenamiento (2.78): la
// puerta debe estar dentro de avisarActualizacion() —por donde pasan
// service worker, recuperar conexión, arranque y comprobación manual—
// antes de pintar, y la reaparición enganchada a render y al cierre de
// ventanas. Sin puerta, el aviso salía en mitad de la sesión.
export function detectarAvisoCompite(app) {
  app = app.replace(/\r\n/g, '\n'); // CRLF de Windows no debe cegar el detector
  const hallazgos = [];
  const cuerpo = app.match(/function avisarActualizacion\(version\) \{([\s\S]*?)\n\}\n/);
  if (!cuerpo) return ['no se encuentra avisarActualizacion()'];
  const puerta = cuerpo[1].indexOf('avisoActualizacionEnEspera()');
  const pinta = cuerpo[1].indexOf('b.hidden = false');
  if (puerta < 0 || (pinta >= 0 && puerta > pinta)) {
    hallazgos.push('avisarActualizacion pinta sin mirar si se está entrenando o hay ventana abierta');
  }
  if (!/_avisoPendiente/.test(cuerpo[1])) hallazgos.push('el aviso en espera no queda pendiente para reaparecer');
  if (!/function avisoActualizacionEnEspera\(\) \{[\s\S]*?enCurso[\s\S]*?carreraEnCurso[\s\S]*?temporizador[\s\S]*?#modal/.test(app)) {
    hallazgos.push('la espera no cubre sesión, running, descanso y ventana abierta');
  }
  if (!/gancho\('avisoActualizacion', revisarAvisoActualizacion\)/.test(app)) {
    hallazgos.push('sin reaparición al pintar ya sin entrenamiento en curso');
  }
  return hallazgos;
}

// Aviso de actualización que no llega (2.82): Daniel publicó con la
// app en segundo plano y no le apareció ni volviendo a primer plano
// ni con el botón manual, porque solo se buscaba al abrir del todo y
// el manifiesto guardado al abrir se reutilizaba siempre. Cada vía de
// llegada debe buscar manifiesto fresco: primer plano (con freno),
// temporizador de 6 horas, botón manual y service worker nuevo.
export function detectarAvisoNoLlega(app) {
  app = app.replace(/\r\n/g, '\n');
  const hallazgos = [];
  if (!/visibilitychange[\s\S]{0,600}?comprobarActualizaciones\(\)/.test(app)) {
    hallazgos.push('volver a primer plano no comprueba si hay versión nueva');
  }
  if (!/obtenerManifiestoVersiones\(true\)/.test(app)
    || !/MANIFEST_URL\}\?t=\$\{Date\.now\(\)\}/.test(app)) {
    hallazgos.push('la comprobación reutiliza el manifiesto guardado al abrir (sin fresco ni marca de tiempo)');
  }
  if (!/case 'comprobarActualizaciones': comprobarActualizaciones\(true\)/.test(app)) {
    hallazgos.push('el botón manual no fuerza una búsqueda de verdad');
  }
  if (!/setInterval\([\s\S]{0,200}?COMPROBACION_INTERVALO\)/.test(app)) {
    hallazgos.push('sin temporizador periódico con el intervalo definido');
  }
  if (!/regSW\?\.update\(\)/.test(app)) {
    hallazgos.push('nunca se pide al navegador que busque un service worker nuevo');
  }
  if (!/COMPROBACION_MINIMA/.test(app) || !/_ultimoIntento/.test(app)) {
    hallazgos.push('sin freno entre comprobaciones automáticas (martilleo al cambiar de app)');
  }
  return hallazgos;
}

// Editar el icono/perfil se perdió en modo nube: el editor existía, pero
// solo se llegaba desde «Usuarios de este dispositivo» (oculto con cuenta
// en la nube) y al guardar solo guardaba en el dispositivo, así que al
// volver a entrar el perfil del servidor pisaba el cambio. Debe haber
// entrada «Editar perfil» en Perfil también en modo nube, el editor en
// nube sin controles de este dispositivo y el guardado hacia perfiles.
export function detectarEditarPerfilNube(app) {
  const hallazgos = [];
  if (!/modoNube\(\)\s*\?\s*celda\(`usuario\/\$\{usuarioActual\(\)\.id\}`, ICONO_PERSONA, 'Editar perfil'/.test(app)) {
    hallazgos.push('Perfil no ofrece «Editar perfil» en modo nube');
  }
  if (!/function usuarioEditar\(id\) \{[\s\S]*?modoNube\(\) && u\.nube && id === usuarioActual\(\)\.id[\s\S]*?formUsuario\(u, false, \{ nube: true \}\)/.test(app)) {
    hallazgos.push('el editor de la cuenta en la nube no reutiliza formUsuario en modo nube');
  }
  if (!/!nuevo && !nube && \(soyDueno\(\) \|\| !hayDueno\(\)\)/.test(app)
    || !/!nuevo && !nube && soyDueno\(\) \? formBetaUsuarioHTML/.test(app)) {
    hallazgos.push('el editor en nube enseña controles de administrador o de prueba que no aplican');
  }
  if (!/await actualizarMiPerfilNube\(campos\)/.test(app)
    || !/const campos = \{ nombre, color: colorParaNube\(color\) \}/.test(app)
    || !/campos\.avatar = avatar/.test(app)) {
    hallazgos.push('guardar el perfil en nube no escribe nombre, avatar y color en perfiles');
  }
  if (!/fotoEnorme[\s\S]{0,400}?demasiado grande para tu cuenta/.test(app)) {
    hallazgos.push('una foto enorme no sube sin avisar de que se queda en este dispositivo');
  }
  if (!/color: colorDesdeNube\(p\.color/.test(app) || !/u\.color = colorDesdeNube\(p\.color\)/.test(app)) {
    hallazgos.push('al entrar no se decodifica el color personalizado guardado en perfiles');
  }
  return hallazgos;
}


// Contador Tabata (captura de Daniel, 2026-12-30): en Burpees no
// había forma de lanzar los intervalos porque el botón solo vivía en
// el panel guiado de arriba del todo y solo si el Tabata era la
// siguiente serie en orden. Debe lanzarse desde la tarjeta del
// ejercicio, donde se marca la serie, igual que el «Cronometrar» de
// los ejercicios por tiempo; y el contador en grande debe alternar
// 20 s de trabajo y 10 s de descanso durante 8 rondas.
export function detectarTabataEnTarjeta(app) {
  const hallazgos = [];
  if (/series\[pos\.k\]\.tabata \? guiado\(pos\)/.test(app)) {
    hallazgos.push('el botón de intervalos solo sale en el panel de arriba si el Tabata es la siguiente serie');
  }
  if (!/const kTabata = e\.series\.findIndex\(r => r\.tabata && !r\.hecho\)[\s\S]{0,600}?data-a="tabata" data-i="\$\{i\}" data-k="\$\{kTabata\}"/.test(app)) {
    hallazgos.push('la tarjeta del ejercicio Tabata no ofrece empezar los intervalos donde se marca la serie');
  }
  const fn = app.match(/function tabata\(i, k\) \{[\s\S]*?\n\}/);
  if (!fn || !/20000/.test(fn[0]) || !/10000/.test(fn[0]) || !/ronda < 8/.test(fn[0])) {
    hallazgos.push('el contador en grande no alterna 20 s trabajo / 10 s descanso en 8 rondas');
  }
  if (!/e\.tipo === 'tiempo' && e\.series\.some\(r => !r\.hecho\)[\s\S]{0,200}?data-a="cronoSerie"/.test(app)) {
    hallazgos.push('los ejercicios por tiempo perdieron su «Cronometrar» en la tarjeta');
  }
  return hallazgos;
}

// Bloque 1 (2026-12-30): i sin solape, nombre pulsable visible,
// tabla de series opción A y medio del jalón coherente.
export function detectarBloque1(app, css, ayudas, ejercicios, gifs, medios) {
  const hallazgos = [];
  if (/\['\.sugerencia',/.test(ayudas)) hallazgos.push('la i de la sugerencia sigue absoluta sobre la tabla (tapa HECHO)');
  if (/\['\.ses-card/.test(ayudas)) hallazgos.push('la i sigue anidada como botón dentro del enlace de la tarjeta de sesión');
  if (/\.info \{ width: 44px; height: 44px; margin: -11px/.test(css) && !/\.info \{ margin: 0/.test(css)) hallazgos.push('la i de 44 px sigue con márgenes negativos invadiendo líneas vecinas');
  if (!/\.con-info \{ padding-right: 58px; \}/.test(css)) hallazgos.push('las zonas con i absoluta no reservan hueco');
  if (!/\.enlace\.fuerte::after \{ content: " ›"/.test(css)) hallazgos.push('el nombre de ejercicio pulsable no lleva señal visible');
  if (!/details > summary::before/.test(css)) hallazgos.push('los plegables no llevan marca visible');
  if (/class="sugerencia"/.test(app) || /sugerencia-serie/.test(app) || /objetivo-serie/.test(app)) hallazgos.push('objetivo/consejo duplicado en la tarjeta de series');
  if (!/class="objetivo-linea"/.test(app)) hallazgos.push('falta la línea única de objetivo/consejo');
  if (!/aria-current="true"/.test(app) || !/\.series tr\.actual/.test(css)) hallazgos.push('la serie actual no se destaca');
  if (!/\.series tr\.hecho \{ opacity: \.55; \}/.test(css)) hallazgos.push('las series hechas no se atenúan');
  if (!/nombre: 'Jalón al pecho con agarre abierto'/.test(ejercicios)) hallazgos.push('el jalón no se llama «Jalón al pecho con agarre abierto»');
  if (/cable-lat-pulldown-full-range-of-motion/.test(gifs)) hallazgos.push('el jalón sigue con la animación de cruce de poleas');
  if (!/cable-pulldown-pro-lat-bar/.test(gifs)) hallazgos.push('el jalón no usa la animación de barra ancha');
  // Medios paso1/paso2 duplicados entre ejercicios distintos = incoherencia.
  const vistos = new Map();
  for (const m of medios.matchAll(/'([a-z0-9-]+)-(ini|fin)': 'data:image\/webp;base64,([^']+)'/g)) {
    const clave = m[3].slice(0, 120);
    if (vistos.has(clave) && vistos.get(clave) !== m[1]) hallazgos.push(`miniatura duplicada entre ${vistos.get(clave)} y ${m[1]} (${m[2]})`);
    vistos.set(clave, m[1]);
  }
  return hallazgos;
}

// Bloque 2 (2026-12-30, opción A de Daniel): atrás/adelante como
// flechas circulares sin texto visible en la fila del título,
// destino solo en aria-label, táctil de 44 px, título centrado y
// hueco reservado cuando falta una flecha. El contraste de la
// flecha en claro y oscuro lo sigue cazando
// detectarContrasteFlechas sobre la misma regla .atras.
export function detectarBloque2(app, css) {
  const hallazgos = [];
  if (/atras-txt/.test(app)) hallazgos.push('sigue el texto visible del destino (.atras-txt) en las flechas de vuelta');
  if (!/class="atras" data-a="navAtras" aria-label="Volver a \$\{esc\(nombreAtras\)\}"><span aria-hidden="true">‹<\/span><\/button>/.test(app)) {
    hallazgos.push('el atrás por historial no es la flecha ‹ sola con destino en aria-label');
  }
  if (!/<a class="atras" href="#\$\{esc\(destinoAtras\)\}" aria-label="Volver a \$\{esc\(nombreAtras\)\}"><span aria-hidden="true">‹<\/span><\/a>/.test(app)) {
    hallazgos.push('el atrás al padre en entrada directa no es la flecha ‹ sola con destino en aria-label');
  }
  if (!/class="atras adelante" data-a="navAdelante" aria-label="Adelante a \$\{esc\(nombreAdelante\)\}"><span aria-hidden="true">›<\/span><\/button>/.test(app)) {
    hallazgos.push('el adelante no es la flecha › sola con destino en aria-label');
  }
  // Sin atrás falso: el destino sigue siendo origen real o padre.
  if (!/const destinoAtras = origenReal \|\| padre;/.test(app)) {
    hallazgos.push('cambió la lógica de destino de atrás (riesgo de atrás falso en entrada directa)');
  }
  if (!/class="atras-hueco" aria-hidden="true"/.test(app)
    || !/const controlAtras = !destinoAtras \? huecoNav/.test(app)
    || !/: huecoNav;/.test(app)) {
    hallazgos.push('falta el hueco reservado cuando falta una flecha (el título salta)');
  }
  if (!/'con-nav'/.test(app)) hallazgos.push('la cabecera no marca con-nav para centrar el título con flechas');
  const reglaAtras = css.match(/(?:^|\n)\.atras \{([^}]*)\}/)?.[1] || '';
  if (!/width: 44px/.test(reglaAtras) || !/height: 44px/.test(reglaAtras)
    || !/min-width: 44px/.test(reglaAtras) || !/min-height: 44px/.test(reglaAtras)) {
    hallazgos.push('.atras sin táctil fijo de 44×44 px');
  }
  if (!/border-radius: 50%/.test(reglaAtras)) hallazgos.push('.atras no es circular (border-radius: 50%)');
  if (/max-width: 38vw/.test(reglaAtras) || /\.atras-txt/.test(css)) {
    hallazgos.push('sigue la píldora ancha de antes (max-width o .atras-txt en el CSS)');
  }
  if (!/\.atras-hueco \{ flex: none; width: 44px; height: 44px; \}/.test(css)) {
    hallazgos.push('.atras-hueco no reserva los mismos 44×44 px que la flecha');
  }
  if (!/\.barra \.barra-tit \{[^}]*text-align: center;/.test(css)) {
    hallazgos.push('el título no va centrado entre las flechas');
  }
  // El título ya no se recorta (captura de Daniel, 2026-12-30
  // 18:48): parte en dos líneas. Lo vigila detectarCabecera.
  return hallazgos;
}

// Bloque 3: globo A+C + envío a servidor con cola + cierre del círculo.
export function detectarBloque3(app, css, nube, sql, asistente) {
  const h = [];
  if (!/class="globo-idea" href="#ajustes\/idea"/.test(app)) h.push('falta el globo redondo con bombilla');
  if (!/estado\.ajustes\.globoIdea === false/.test(app) || !/data-a="globoIdea"/.test(app)) h.push('el globo no es desactivable en Perfil');
  if ((app.match(/tarjetaIdea\(\)/g) || []).length < 2) h.push('falta tarjeta destacada en Hoy/Perfil');
  if (!/href="#ajustes\/idea">\$\{ico\('bombilla'\)\} ¿Una idea/.test(app)) h.push('falta botón dentro del coach');
  if (!/sincronizarIncidencias/.test(app) || !/envio !== 'enviada'/.test(app)) h.push('sin cola local pendiente de enviar');
  if (!/¿Quedó resuelto\?/.test(app) || !/incConfirmar/.test(app)) h.push('sin cierre del círculo (preguntar si se resolvió)');
  if (!/enviar_incidencia/.test(nube) || !/listar_incidencias_admin/.test(nube)) h.push('cliente sin RPC de incidencias');
  if (!/enable row level security/.test(sql) || !/es_admin_dantal/.test(sql) || !/confirmar_incidencia/.test(sql)) h.push('SQL sin RLS/admin/confirmación');
  if (!/item\.tipo === 'problema'/.test(asistente) || !/mejor\.puntos >= 4/.test(asistente)) h.push('triaje sin endurecer (idea o pista IA auto-resuelven)');
  const globo = css.match(/\.globo-idea \{([^}]*)\}/)?.[1] || '';
  if (!/position: fixed/.test(globo) || !/border-radius: 50%/.test(globo) || !/width: 52px/.test(globo)) h.push('.globo-idea no es redondo fijo de 52 px');
  return h;
}

export function detectarBloque4(app, ciencia, css, nube, sql) {
  const h = [];
  if (!/htmlRevistaCiencia/.test(app) || !/Ver todo/.test(ciencia)) h.push('sin revista con Ver todo en Hoy');
  if (!/slice\(0, 8\)/.test(ciencia) || !/ciencia-carrusel/.test(css)) h.push('sin carrusel de 8');
  if (!/cienciaGuardar/.test(app) || !/guardadas/.test(ciencia)) h.push('sin guardar piezas');
  if (!/fijarPiezasRemotas/.test(ciencia) || !/piezaRemotaValida/.test(ciencia)) h.push('piezas remotas sin validar fuente/evidencia');
  if (!/listar_ciencia_publicada/.test(nube) || !/86400000/.test(app)) h.push('sin consulta diaria con caché');
  if (!/estado = 'publicada' and publicar_en/.test(sql) || !/es_admin_dantal/.test(sql)) h.push('SQL sin lectura pública solo publicadas ni escritura admin');
  if (!/Máximo 2 piezas por semana/.test(sql)) h.push('SQL sin tope de 2 por semana');
  return h;
}

export function detectarBloque5(app, readme, aviso, condiciones, seguridad) {
  const h = [];
  if (!/© 2026 DanTal\. Todos los derechos reservados/.test(aviso)) h.push('sin AVISO_DERECHOS.md con derechos reservados');
  if (!/AVISO_DERECHOS\.md/.test(readme) || !/no concede permiso/.test(readme)) h.push('README sin aviso de derechos');
  if (!/Derechos de DanTal/.test(app) || !/no se pueden copiar ni usar comercialmente/.test(app)) h.push('sin tarjeta Derechos de DanTal en Cómo funciona');
  if (!/BORRADOR|borrador/.test(condiciones)) h.push('sin borrador de condiciones marcado como borrador');
  if (!/doble factor/i.test(seguridad) || !/Acceso entre cuentas/.test(seguridad) || !/Copia restaurada/.test(seguridad)) h.push('sin lista doble factor ni especificación de pruebas');
  if (!/solo\s+si hay usuarios e ingresos|solo con usuarios\/ingresos/.test(seguridad)) h.push('lo de pago sin disparador usuarios/ingresos');
  return h;
}

// Nombre personal fuera de pantallas de uso (captura de Daniel,
// 2026-12-30 18:08): el botón decía «Enviar a Daniel» porque salía
// del nombre de la cuenta administradora. Debe decir servicio
// técnico/administrador; el titular legal sigue aparcado sin inventar.
export function detectarNombrePersonal(fuentes = {}) {
  const h = [];
  for (const [nombre, codigo] of Object.entries(fuentes)) {
    const sinComentarios = String(codigo || '')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .split('\n').map(l => l.replace(/(^|\s)\/\/.*$/, '')).join('\n');
    if (/\bDaniel\b|Rodr[ií]guez/.test(sinComentarios)) h.push(`${nombre}: nombre personal visible en código de uso`);
    if (/dueno\(\)\?\.nombre/.test(sinComentarios)) h.push(`${nombre}: se pinta el nombre de la cuenta administradora`);
  }
  const app = fuentes['js/app.js'] || '';
  if (!/Enviar a servicio técnico/.test(app)) h.push('el botón de ideas no dice «Enviar a servicio técnico»');
  return h;
}


// «Tus mensajes» tratable (captura de Daniel, 2026-12-30 18:13).
export function detectarTusMensajes(app, nube, sql) {
  const h = [];
  if (!/details class="tarjeta plegable"/.test(app) || !/Tus mensajes \(\$\{ordenados\.length\}\)/.test(app)) h.push('Tus mensajes no va plegado con contador');
  if (!/incFiltroMios/.test(app) || !/Solucionados \(/.test(app) || !/Pendientes \(/.test(app)) h.push('sin filtros pendientes/solucionados/todos');
  if (!/slice\(0, ver\)/.test(app) || !/incVerMasMios/.test(app)) h.push('sin tandas con Ver más');
  if (!/nombre: 'Solucionado'/.test(app) || !/por servicio técnico/.test(app)) h.push('solucionado no se identifica con fecha y respuesta');
  if (!/incBorrarMio/.test(app) || !/¿Eliminar este mensaje\?/.test(app)) h.push('sin eliminar con confirmación');
  if (!/borrar_mi_incidencia/.test(nube) || !/borrar_mi_incidencia/.test(sql)) h.push('sin RPC de borrado propio en cliente y SQL');
  if (!/Marcar solucionado/.test(app)) h.push('administración sin marcar solucionado');
  // Captura 2026-12-30 18:29 «No se despliega»: el repintado tras
  // sincronizar cerraba el plegable y relanzaba la sincronización.
  if (!/tus-mensajes/.test(app) || !/addEventListener\('toggle'/.test(app)
    || !/ui\.incMensajesAbierto = ev\.target\.open/.test(app))
    h.push('el plegable no recuerda si está abierto al repintar');
  if (!/JSON\.stringify\(cargarIncidencias\(\)\.items\) !== antes/.test(app))
    h.push('sincronizar repinta siempre: bucle que cierra el plegable al tocarlo');
  return h;
}

// Cabecera entera y cuadrada (captura de Daniel, 2026-12-30 18:48:
// «¿Una idea o un probl...» con el subtítulo centrado en dos líneas).
// La supervisión visual ya medía 20 recortes de h1 en 6 pantallas,
// pero no bloqueaban: por eso lo cazó Daniel en su móvil y no la
// herramienta. Aquí el patrón único no puede volver a recortar, y
// en la herramienta visual el h1 cortado o descuadrado bloquea.

export function detectarBuscadorEjercicios(app='') {
 const fallos=[];
 if (!app.includes('function coincideBusqueda')) fallos.push('sin busqueda tolerante');
 if (app.includes('e.nombre.toLowerCase().includes(q)')) fallos.push('busqueda por frase exacta');
 if (!app.includes("VACIAS")) fallos.push('no ignora palabras vacias/repetidas');
 // Funcional, no solo texto: se ejecuta la función real extraída con
 // el caso de la captura de Daniel (2027-01-01 «Pres de de pecho») y
 // con el de 2027-01-02 («la barra de búsqueda no funciona bien»,
 // 2.135): la tolerancia anterior aceptaba palabras cortas contenidas
 // en lo buscado («declinado» contiene «de» y «a») y devolvía 439 de
 // 884 ejercicios para «declinado» y 72 para «press declinado».
 // Comprobación de la clase: buscador por palabra entera con orden
 // por relevancia y autoprueba contra el código de la 2.135.
 const m = app.match(/const sinAcentos =[\s\S]*?\nfunction ejercicios\(\)/);
 if (!m) fallos.push('no se puede ejecutar coincideBusqueda real');
 else {
  try {
   const { coincide, puntuar } = new Function(`${m[0].replace(/\nfunction ejercicios\(\)$/, '')}; return { coincide: coincideBusqueda, puntuar: puntuarBusqueda };`)();
   const casos = [
    ['Press de pecho en máquina Pecho Tríceps', 'Pres de de pecho', true],
    ['Press de pecho con banda Pecho', 'pres pecho', true],
    ['Press banca Pecho', 'Pres de de pecho', true],
    ['Sentadilla Pierna', 'Pres de de pecho', false],
    ['Jalón al pecho Espalda', 'jalon pecho', true],
    // Lo que fallaba en la 2.135: ninguna palabra vacía contenida en
    // lo buscado puede hacer casar un ejercicio que no es.
    ['Press de banca Pecho', 'declinado', false],
    ['Prensa de piernas Pierna', 'declinado', false],
    ['Press de pecho en máquina Pecho', 'press declinado', false],
    ['Press declinado con barra Pecho Barra y discos', 'press declinado barra', true],
    ['Press declinado con mancuernas Pecho Mancuernas', 'press declinado barra', false],
    ['Press declinado en máquina Pecho Máquinas guiadas', 'press declinado maquina', true],
    ['Aperturas declinadas con mancuernas Pecho', 'declinado', true],
    ['Sentadilla con barra Pierna', 'sentadila', true],
    ['Crunch Abdomen', 'abdominales', true],
    ['Press en multipower Pecho', 'smith', true],
   ];
   for (const [nombre, q, esperado] of casos) {
    if (coincide(nombre, q) !== esperado) fallos.push(`busqueda real falla: «${q}» en «${nombre}»`);
   }
   // Y lo buscado sale primero, no enterrado en el orden del catálogo.
   const orden = [
    ['Press declinado con mancuernas', 'Press declinado a una mano con mancuerna', 'press declinado mancuernas'],
    ['Press de pecho en máquina', 'Press de banca', 'pres de pecho'],
    ['Press declinado con barra', 'Press declinado con mancuernas', 'press declinado barra'],
   ];
   for (const [primero, segundo, q] of orden) {
    if (!(puntuar(primero, primero, q) > puntuar(segundo, segundo, q)))
     fallos.push(`busqueda sin orden por relevancia: «${q}» no pone «${primero}» antes que «${segundo}»`);
   }
  } catch { fallos.push('coincideBusqueda real no ejecutable'); }
 }
 // Entrega de la corrección: si el móvil sigue en la versión anterior
 // el buscador «no funciona» aunque el servidor ya tenga el arreglo.
 // «Más tarde» no puede silenciar versiones posteriores ni la
 // comprobación al volver puede tardar 5 minutos en verla.
 if (!app.includes('_diferidaVersion')) fallos.push('«Más tarde» silencia versiones posteriores');
 if (!/COMPROBACION_MINIMA = 60 \* 1000/.test(app)) fallos.push('comprobación de actualización con freno mayor de 1 minuto');
 return fallos;
}
export function detectarBarraEjercicios(app = '', css = '') {
  const h = [];
  if (!/chips scroll chips-ej/.test(app)) h.push('Ejercicios sin barra única chips-ej');
  if (!/Todos \(\$\{EJERCICIOS\.length\}\)/.test(app)) h.push('chip Todos sin cantidad');
  if (!/cuentaMusculo\(k\)/.test(app)) h.push('chips de músculo sin cantidad');
  if (/data-a="soloTG">Technogym/.test(app)) h.push('Technogym sigue entre grupos musculares');
  if (/details class="grupo grupo-ej"/.test(app)) h.push('grupos verticales plegables redundantes');
  if (!/\.chips-ej \{[^}]*position:\s*sticky/.test(css)) h.push('barra de Ejercicios no fija');
  return h;
}

export function detectarMedioPropioPressBanca(gifs = '', verificacion = '') {
  const h = [];
  if (!gifs.includes("'press-banca': 'data:image/webp;base64,")) h.push('press-banca sin animación propia');
  if (!/urlGif = id => (MEDIOS_PROPIOS\[id\]|\(MEDIOS_PROPIOS_IDS\.has\(id\)[^)]*\) \|\| MEDIOS_PROPIOS\[id\])/.test(gifs)) h.push('medio propio sin prioridad sobre GIF externo');
  if (!verificacion.includes("'press-banca-ini': 'data:image/webp;base64,")) h.push('press-banca sin inicio propio');
  if (!verificacion.includes("'press-banca-fin': 'data:image/webp;base64,")) h.push('press-banca sin fin propio');
  return h;
}

export function detectarCabecera(css, app = '') {
  const h = [];
  const h1 = css.match(/\.barra\.con-nav h1 \{([^}]*)\}/)?.[1] || '';
  if (!h1) h.push('sin regla de título con flechas (.barra.con-nav h1)');
  if (/white-space:\s*nowrap/.test(h1)) h.push('el título con flechas va en una sola línea (nowrap): se recorta');
  if (/text-overflow:\s*ellipsis/.test(h1)) h.push('el título con flechas se recorta con puntos suspensivos');
  if (/(?:^|;)\s*overflow\s*:\s*(hidden|clip)/.test(h1)) h.push('el título con flechas recorta su desbordamiento');
  if (!/white-space:\s*normal/.test(h1)) h.push('el título con flechas no puede partir en dos líneas');
  if (!/text-wrap:\s*balance/.test(h1)) h.push('el título partido no va equilibrado (text-wrap: balance)');
  const tit = css.match(/\.barra \.barra-tit \{([^}]*)\}/)?.[1] || '';
  if (!/text-align:\s*center/.test(tit)) h.push('título y subtítulo no comparten centrado: quedan descuadrados');
  // Simetría (capturas de Daniel, 2026-12-31 00:14: una flecha
  // arriba y otra en otra fila, o por encima de las letras). La
  // fila del título es rejilla 44px 1fr 44px —flechas en la misma
  // fila y altura, título centrado entre ellas— y «En línea» y el
  // extra van en su fila de utilidad en los extremos, nunca
  // agrupados con la flecha adelante en un lado con flex-wrap.
  // Los píxeles (filas distintas, solapes, centro real) los
  // bloquea la herramienta visual.
  const fila = css.match(/\.barra \.barra-fila \{([^}]*)\}/)?.[1] || '';
  if (!/display:\s*grid/.test(fila) || !/grid-template-columns:\s*44px 1fr 44px/.test(fila)) {
    h.push('la fila del título no es rejilla 44px 1fr 44px: las flechas pueden caer a filas distintas o pisar el título');
  }
  const util = css.match(/\.barra-util \{([^}]*)\}/)?.[1] || '';
  if (!/display:\s*flex/.test(util) || !/justify-content:\s*space-between/.test(util)) {
    h.push('sin fila de utilidad en los extremos para «En línea» y el extra/avatar');
  }
  if (/\.barra-lado\b/.test(css)) h.push('siguen los lados agrupados con flex-wrap: la flecha adelante puede caer a otra fila');
  if (app && !/class="barra-util"/.test(app)) h.push('pagina() no pinta la fila de utilidad de la cabecera simétrica');
  if (app && /barra-lado/.test(app)) h.push('pagina() sigue agrupando «En línea», extra y adelante en un lado');
  if (/flex:\s*1 1 \d+px/.test(tit)) h.push('la caja del título sigue en flex con base fija: «En línea» la desplaza del centro');
  const sub = css.match(/\.barra\.con-nav \.barra-tit \.tenue \{([^}]*)\}/)?.[1] || '';
  if (!/text-wrap:\s*balance/.test(sub)) h.push('el subtítulo partido no va equilibrado con el título');
  return h;
}

// Selector Automático | Manual (captura de Daniel, 2026-12-31
// 13:35: botón óvalo con letras fuera y modo no intuitivo). El
// control viejo era un chip nowrap en media columna junto a
// «Objetivo fijo». Ahora: selector a todo el ancho, estado
// «Estás en automático/manual» junto al control y objetivo fijo
// solo editable en manual, conservando adaptativo/kcalManual.
// Los píxeles los bloquea la herramienta visual.
export function detectarSelectorModoKcal(css, app = '') {
  const h = [];
  if (/Ajustar según mi evolución/.test(app)) h.push('sigue el botón «Ajustar según mi evolución» de la captura');
  if (!/name="modoKcal" value="automatico"/.test(app) || !/name="modoKcal" value="manual"/.test(app)) {
    h.push('sin selector Automático | Manual en Calorías y proteína');
  }
  if (!/Estás en automático/.test(app) || !/Estás en manual/.test(app)) {
    h.push('el selector no dice en visible si estás en automático o manual');
  }
  if (!/Objetivo fijo \(kcal, solo en manual\)/.test(app)) h.push('«Objetivo fijo» no dice que es solo en manual');
  if (!/campoFijo\.disabled = !esManual/.test(app)) h.push('el objetivo fijo no se deshabilita fuera de manual');
  if (!/f\.get\('modoKcal'\) === 'automatico'/.test(app)) h.push('automático no limpia el objetivo fijo al guardar');
  const sel = css.match(/\.modo-kcal-sel \{([^}]*)\}/)?.[1] || '';
  if (!/display:\s*grid/.test(sel) || !/grid-template-columns:\s*1fr 1fr/.test(sel)) {
    h.push('el selector no va a todo el ancho en dos mitades iguales');
  }
  const elegida = css.match(/\.modo-kcal-sel label:has\(input:checked\) \{([^}]*)\}/)?.[1] || '';
  if (!/background:\s*var\(--acento\)/.test(elegida)) h.push('la mitad elegida no se marca en teal');
  return h;
}

// Tocables que no parecen botón (captura de Daniel, 2026-12-31
// 15:12, opción A con símbolo en «Cómo se hace»): el nombre del
// ejercicio parecía texto y llevaba a cómo se hace; «Pirámide»
// parecía botón y no se tocaba, «sugerido 80 s» al revés; rayo y
// ⇄ sin texto; nombre largo pisado; globo tapando controles.
// Los píxeles los bloquea la herramienta visual (tocables).
export function detectarTocables(css, app = '') {
  const h = [];
  if (!/ico\('play'\)\} Cómo se hace/.test(app)) h.push('sin botón «▶ Cómo se hace» con símbolo en la tarjeta de ejercicio');
  if (!/ico\('rayo'\)\} Método/.test(app)) h.push('el botón de método no dice «Método» en visible');
  if (!/⇄ Cambiar/.test(app)) h.push('el botón de cambiar no dice «Cambiar» en visible');
  if (/método · ⇄ cambiar/.test(app)) h.push('sigue la leyenda «método · cambiar» que se recortaba');
  if (!/Usar sugerido/.test(app)) h.push('el descanso sugerido no se toca con verbo («Usar sugerido»)');
  const enlace = [...css.matchAll(/\.enlace\.fuerte \{([^}]*)\}/g)].map(m => m[1]).join(';');
  if (!/border:/.test(enlace) || !/background:/.test(enlace)) h.push('el enlace fuerte no tiene caja de botón (borde y fondo)');
  const etiqueta = css.match(/span\.chip-mini \{([^}]*)\}/)?.[1] || '';
  if (!/color-mix/.test(etiqueta)) h.push('la etiqueta chip-mini sigue con pastilla rellena que parece botón');
  const botonChip = css.match(/button\.chip-mini \{([^}]*)\}/)?.[1] || '';
  if (!/background: var\(--acento\)/.test(botonChip)) h.push('el botón chip-mini no se distingue de la etiqueta');
  const main = [...css.matchAll(/(?:^|\n)main \{([^}]*)\}/g)].map(m => m[1]).join(';');
  if (!/padding-bottom: calc\(1[6-9]\dpx/.test(main)) h.push('el hueco inferior no supera lo que ocupa el globo idea: puede tapar controles');
  // Botón solo icono con acción no universal y sin texto visible:
  // el title no se ve en el móvil.
  for (const m of app.matchAll(/<(?:button|a)\s[^>]*class="icono(?: peq)?"[^>]*>([^<]*(?:\$\{ico\([^)]*\)\})?[^<]*)<\/(?:button|a)>/g)) {
    const titulo = m[0].match(/title="([^"]+)"/)?.[1] || '';
    if (!/^(Método|Cambiar|Mover|Reactivar|Editar|Borrar|Quitar|Eliminar|Copiar|Modificar|Configuración)/.test(titulo)) continue;
    const visible = m[1].replace(/\$\{ico\([^)]*\)\}/g, '').replace(/[^\p{L}]/gu, '');
    if (visible.length < 2) h.push(`botón solo icono sin texto visible: «${titulo}»`);
  }
  return [...new Set(h)];
}

// Puerta de sesión (captura de Daniel, 2026-12-31 16:07): con
// sesión guardada, un fallo de red al validar el perfil dejaba la
// app en login si navigator.onLine era true, y el error culpaba a
// su internet aunque en Chrome entraba. Debe abrir en local y
// reintentar la nube; solo una sesión rechazada pide acceso.
export function detectarPuertaSesion(app = '') {
  const h = [];
  if (!/function esFalloRedNube/.test(app)) h.push('sin distinguir fallo de red de sesión rechazada (esFalloRedNube)');
  if (!/navigator\.onLine === false \|\| falloRed/.test(app)) h.push('la puerta local solo abre sin red: con servidor inalcanzable y red cae a login');
  if (/Revisa tu internet/.test(app)) h.push('el error de acceso sigue culpando a su internet («Revisa tu internet»)');
  if (!/No se ha podido conectar con el servidor de DanTal/.test(app)) h.push('el error de conexión no dice que sus datos locales siguen en el dispositivo');
  if (!/setTimeout\(\(\) => \{ if \(desbloqueado\) sincronizarDatosNube/.test(app)) h.push('sin reintento de la nube tras entrar en local');
  if (!/e\.status >= 500/.test(app)) h.push('un 5xx del servidor no cuenta como fallo de red para la puerta local');
  return h;
}

// Fila de comida aplastada (captura de Daniel, 2026-12-31 16:34):
// nombre + kcal + tres botones con texto en una sola línea flex sin
// salto; los botones no se encogen y el nombre, flex:1 min-width:0,
// cae a columna de un carácter. Misma clase en plan de comidas,
// menú semanal y toda fila con .acciones junto a texto flexible
// (medidas, pasos, ejercicios propios, admin, códigos beta,
// carrera). Los píxeles los bloquea la herramienta visual, que
// siembra en Nutre la receta de la captura y el alimento más largo.
export function detectarFilaComida(css) {
  const h = [];
  const regla = sel => {
    const m = css.match(new RegExp('(?:^|\\n)' + sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\{([^}]*)\\}'));
    return m ? m[1] : '';
  };
  if (!/flex-wrap:\s*wrap/.test(regla('.acciones'))) h.push('.acciones sin salto: los botones con texto aplastan el texto flexible de la fila');
  const comida = regla('.alimento-item');
  if (!/flex-wrap:\s*wrap/.test(comida)) h.push('fila de comida sin salto: nombre, kcal y botones en una línea (captura 16:34)');
  if (!/flex:\s*1 1 180px/.test(regla('.alimento-item .ai-t'))) h.push('el nombre de la comida no tiene base mínima: puede caer a columna estrechísima');
  const accComida = regla('.alimento-item .acciones');
  if (!/flex:\s*1 1 100%/.test(accComida) || !/grid-template-columns:\s*repeat\(3, 1fr\)/.test(accComida)) {
    h.push('las acciones de la comida no van debajo en rejilla de 3 botones');
  }
  const plan = regla('.plan-entrada');
  if (!/flex-wrap:\s*wrap/.test(plan)) h.push('entrada del plan sin salto: mismo aplastado que la fila de comida');
  if (/text-overflow:\s*ellipsis/.test(regla('.plan-entrada .pe-t b'))) h.push('el nombre del plan se recorta con puntos suspensivos en vez de leerse entero');
  const accPlan = regla('.plan-entrada .acciones');
  if (!/flex:\s*1 1 100%/.test(accPlan) || !/repeat\(3, 1fr\)/.test(accPlan)) h.push('las acciones del plan no van debajo en rejilla de 3 botones');
  if (!/flex:\s*1 1 100%/.test(regla('.info-comida .acciones'))) h.push('las acciones del menú semanal no bajan de fila: aplastan el nombre de la receta');
  if (!/flex-wrap:\s*wrap/.test(regla('.celda'))) h.push('.celda sin salto: ejercicios propios, admin y códigos beta aplastan su texto');
  if (!/flex:\s*1 1 150px/.test(regla('.celda-t'))) h.push('.celda-t sin base mínima junto a botones con texto');
  if (!/flex-wrap:\s*wrap/.test(regla('.dia-fila'))) h.push('.dia-fila sin salto: carrera y semana aplastan su texto junto a botones con texto');
  return h;
}

// Crear receta (capturas de Daniel, 2026-12-31 16:42): el formulario
// solo pintaba 3 huecos con un select de ALIMENTOS entero sin
// buscador, el guardado cortaba a 12 (editar una duplicada con más
// ingredientes los perdía) y ui.recetaBorrador nunca se rellenaba.
// La herramienta pintaba la ruta pero nunca la usaba. El viaje
// tocando de verdad lo bloquea la herramienta visual.
export function detectarCrearReceta(app = '') {
  const h = [];
  if (/ALIMENTOS\.map\(a =>/.test(app) && /name="ing\$\{idx\}"/.test(app)) {
    h.push('el formulario sigue con el select de ALIMENTOS entero sin buscador');
  }
  if (/while \(ings\.length < 3\)/.test(app)) h.push('el formulario rellena a 3 huecos: para quien crea, el límite real es 3');
  if (/ingredientes \|\| \[\]\)\.slice\(0, 12\)/.test(app)) h.push('el formulario corta los ingredientes a 12 al pintar');
  if (/for \(let i = 0; i < 12; i\+\+\)/.test(app) && /ing\$\{i\}/.test(app)) {
    h.push('el guardado lee ing0..ing11 con tope duro de 12');
  }
  if (!/data-a="recetaAnadirIngrediente"[^>]*>＋ Añadir ingrediente/.test(app)) {
    h.push('sin botón «＋ Añadir ingrediente» con texto');
  }
  if (!/data-a="recetaQuitarIngrediente"[\s\S]{0,200}Quitar/.test(app)) {
    h.push('las filas de ingrediente no tienen «Quitar» con texto');
  }
  if (!/function elegirAlimento\(comida, destino = 'diario'\)/.test(app)
    || !/ponerIngredienteReceta/.test(app) || !/alimentoDestino === 'receta'/.test(app)) {
    h.push('el buscador de registrar comida no está reutilizado con destino diario|receta');
  }
  if (!/function volcarBorradorReceta\(\)/.test(app)
    || !/case 'recetaAnadirIngrediente': volcarBorradorReceta\(\); elegirAlimento\(null, 'receta'\)/.test(app)) {
    h.push('el borrador no se vuelca antes de abrir el buscador: lo escrito se pierde');
  }
  if (!/f\.getAll\('ingId'\)/.test(app) || !/f\.getAll\('ingGramos'\)/.test(app)) {
    h.push('el guardado no lee todas las filas presentes (dinámico, sin tope)');
  }
  if (!/Añade al menos un ingrediente con sus gramos/.test(app)) {
    h.push('el guardado no exige al menos un ingrediente en claro');
  }
  if (!/ingredientesSinResolver/.test(app) || !/sin datos todavía/.test(app)
    || !/cargarCatalogosRecetaSiFaltan/.test(app)) {
    h.push('un ingrediente no resuelto (supermercado sin catálogo) desaparece o enseña 0 kcal sin decirlo');
  }
  if (!/const gramosReceta = v => Math\.round\(\(Number\(v\) \|\| 0\) \* 100\) \/ 100/.test(app)) {
    h.push('los gramos se redondean a entero: 0,1 g de azafrán desaparece al guardar');
  }
  if (!/ir\(`nutricion\/receta\/\$\{encodeURIComponent\(receta\.id\)\}`\)/.test(app)) {
    h.push('al guardar no se navega a la ficha de la receta guardada');
  }
  return h;
}


// Descartar sesión perdida visible (captura de Daniel, 2027-01-01
// 09:01): en Hoy cada perdida solo ofrecía Hacer hoy · Mover y
// descartar vivía escondido dentro de Mover («Saltar esta sesión»)
// y como ✕ sin texto en Semana. Debe verse «Descartar» en la fila
// de Hoy y en Semana, con handler que reutilice saltarCitaAgenda
// (marca «saltada», no borra ni toca el historial) y deshacer.
export function detectarDescartarPerdida(app = '') {
  const h = [];
  const filaHoy = app.slice(app.indexOf('sesiones perdidas'), app.indexOf('runningHoyEnHoy()'));
  if (!/data-a="descartarPerdida"[^>]*>Descartar<\/button>/.test(filaHoy)) {
    h.push('en Hoy, la sesión perdida no ofrece «Descartar» visible junto a Hacer hoy y Mover');
  }
  if (!/data-a="descartarPerdida"[^>]*>✕ Descartar<\/button>/.test(app)) {
    h.push('en Semana, descartar sigue como icono sin texto o escondido dentro de Mover');
  }
  const handler = app.slice(app.indexOf("case 'descartarPerdida':"), app.indexOf("case 'reactivarCita':"));
  if (!handler || !/saltarCitaAgenda\(estado, d\.cita\)/.test(handler) || !/conDeshacer\(/.test(handler)) {
    h.push('descartar no reutiliza saltarCitaAgenda con deshacer: puede borrar la cita o perder el historial');
  }
  if (/historial\s*=|historial\.splice|agenda\.splice/.test(handler)) {
    h.push('descartar toca el historial o borra la cita de la agenda');
  }
  return h;
}

// Seguro anti-subida de estado vacío (2027-01-01): un navegador nuevo
// vacío aceptó la política 1.5; estadoVacio contaba rgpd como dato,
// la marca pendiente de la aceptación era reciente y el atajo sin
// base común subió el estado casi vacío sobre la nube completa.
// Ninguna de las tres piezas puede volver: rgpd no es dato, el atajo
// no vale para vacíos/casi vacíos, hay guarda dura en todo plan, la
// aceptación no marca pendiente y bajar conserva la aceptación nueva.
export function detectarSeguroSubidaVacio(app = '') {
  const h = [];
  const bloque = (ini, fin) => {
    const a = app.indexOf(ini), b = app.indexOf(fin, a + 1);
    return a >= 0 && b > a ? app.slice(a, b) : '';
  };
  const vacio = bloque('function estadoVacio(d)', 'function estadoCasiVacio(d)');
  if (!vacio || /!d\.rgpd/.test(vacio)) {
    h.push('estadoVacio cuenta rgpd como dato: aceptar la política en un navegador vacío lo convierte en «con datos»');
  }
  if (!/function estadoCasiVacio\(d\)/.test(app)) {
    h.push('sin estadoCasiVacio: un navegador nuevo con solo configuración puede imponerse a la nube');
  }
  if (/pendiente \|\| !estadoVacio\(local\)/.test(app)) {
    h.push('con la nube vacía, una marca pendiente sube el estado vacío local (solo consentimiento)');
  }
  if (!/tRemoto <= tMarca\s*&& !estadoVacio\(local\) && !estadoCasiVacio\(local\)/.test(app)) {
    h.push('el atajo de subida sin base común no excluye estados vacíos/casi vacíos');
  }
  if (!/GUARDA DURA/.test(app) || !/estadoVacio\(plan\.contenido\) && !estadoVacio\(lectura\.contenido\)/.test(app)) {
    h.push('sin guarda dura: algún plan puede subir un estado vacío sobre una nube con datos');
  }
  const programar = bloque('function programarGuardadoNube()', '// Envío protegido de UNA copia');
  if (!programar || programar.indexOf('estadoVacio(estado)') < 0
    || programar.indexOf('estadoVacio(estado)') > programar.indexOf('marcarNubePendiente')) {
    h.push('programarGuardadoNube marca pendiente con el estado vacío: aceptar la política dispara la subida del vacío');
  }
  if (!/plan\.baseRemota \|\| plan\.contenido/.test(app) || !/plan\.continuar/.test(app)) {
    h.push('bajar no conserva la aceptación local más nueva fusionándola y subiendo después la fusión completa');
  }
  const reaceptar = bloque("case 'reaceptarPolitica':", "case 'verPolitica':");
  if (!reaceptar || !/sincronizarDatosNube\(\)/.test(reaceptar)
    || !/baja\/fusiona|descarga\/fusiona/.test(reaceptar)) {
    h.push('reaceptar la política no descarga/fusiona antes de subir');
  }
  return h;
}

// SQL del servidor sin referencias ambiguas (captura de Daniel,
// 2026-12-30 14:07: column reference "estado" is ambiguous al
// resolver el conflicto). Las pruebas simulaban la RPC en el
// cliente y nunca ejecutaban el SQL: una función RETURNS TABLE
// cuyo WHERE cita sin calificar un nombre que es salida y columna
// a la vez cae en Postgres aunque el cliente esté perfecto. Este
// detector lee todo supabase/*.sql; ejecutar contra Postgres real
// sigue siendo el hueco declarado.
export function detectarSqlAmbiguo(archivos = {}) {
  const h = [];
  for (const [nombre, sql] of Object.entries(archivos)) {
    const limpio = String(sql || '').replace(/--.*$/gm, '');
    for (const m of limpio.matchAll(/create or replace function\s+(?:public\.)?(\w+)\s*\([\s\S]*?returns table\s*\(([^)]*)\)[\s\S]*?as \$\$([\s\S]*?)\$\$;/gi)) {
      const salidas = m[2].split(',').map(s => s.trim().split(/\s+/)[0]).filter(Boolean);
      const cuerpo = m[3];
      for (const salida of salidas) {
        // Solo condiciones: el destino de un SET y la lista de
        // columnas de un INSERT no son referencias ambiguas.
        const cond = new RegExp(`\\b(?:where|and|or)\\s+(?:\\w+\\s+(?:is|in|not)\\b[^;]*?\\band\\s+)?(?<!\\.)\\b${salida}\\s*(?:=|<>|!=|<=|>=|<|>|is\\b|in\\b)`, 'i');
        const directa = new RegExp(`\\b(?:where|and|or)\\s+(?<!\\.)${salida}\\s*(?:=|<>|!=|<=|>=|<|>|is\\b|in\\b)`, 'i');
        if (directa.test(cuerpo) || cond.test(cuerpo)) {
          h.push(`${nombre}: ${m[1]} cita «${salida}» sin calificar en una condición y «${salida}» también es salida RETURNS TABLE (ambiguo en Postgres)`);
        }
      }
    }
  }
  return h;
}

// Tanda del cuestionario (2026-12-28, vista por Daniel en su móvil):
// «robot» como palabra, marca descuadrada y objetivo mal nombrado.
export function detectarCuestionarioTanda(app, generador, css) {
  const hallazgos = [];
  if (/k === 'auto' \? 'robot'/.test(app)) hallazgos.push('la frecuencia automática pinta la palabra «robot» en vez del icono');
  if (!/k === 'auto' \? ico\('robot'\)/.test(app)) hallazgos.push('la frecuencia automática no usa el icono de robot');
  if (!/logoDantal\(\{ variante: 'color', conEslogan: true \}\)/.test(app)) hallazgos.push('la cabecera del cuestionario no usa la marca en color (quedaba en blanco sobre claro)');
  if (/‹ Usuarios/.test(app)) hallazgos.push('«‹ Usuarios» sigue compitiendo con la marca en la cabecera');
  if (!/\.bienvenida \.marca-logo-t small \{[^}]*letter-spacing: \.22em/.test(css)) hallazgos.push('el eslogan de la cabecera no va espaciado ni con importancia');
  if (!/recomp: \{ nombre: 'Recomposición corporal'/.test(generador)) hallazgos.push('el objetivo recomp no se llama «Recomposición corporal»');
  return hallazgos;
}


// Auditoría técnica v2 (2027-01-01): pestañas/importación, suelo de
// calorías y series, vinculación Google Health, beta/admin en
// coach-ia y RPC de política + await del coach. Detector estructural
// por piezas; las pruebas de abajo ejecutan además el código real
// extraído (app) y las Edge Functions con red simulada.
export function detectarAuditoriaV2({ app = '', nube = '', coachIa = '', googleHealth = '', sqlGh = '', sqlPolitica = '' } = {}) {
  const h = [];
  if (app) {
    // 1 · Pestañas, color/importación, JSON dañado.
    if (!/addEventListener\('storage'/.test(app)) {
      h.push('sin escucha «storage»: otra pestaña guarda y esta sigue con el estado viejo (y puede pisarlo)');
    }
    if (!/function renderSeguro\(\)/.test(app)
      || !/dialog\[open\]/.test(app)
      || !/INPUT\|TEXTAREA\|SELECT/.test(app)
      || !/repintadoPendiente = true/.test(app)) {
      h.push('sin render seguro: repintar con diálogo abierto o foco en un campo pierde formulario, diálogo y foco');
    }
    if (!/enCursoAqui/.test(app) || !/estado\.enCurso = enCursoAqui/.test(app)) {
      h.push('el cambio de otra pestaña puede perder la sesión en curso de esta');
    }
    if (!/const colorValido/.test(app) || /color CSS directo/.test(app)) {
      h.push('el color importado puede ser CSS arbitrario y llegar al style del avatar');
    }
    if (!/function sanearUsuariosImportados/.test(app)
      || !/nombre: nombreImportado\(u\.nombre\)/.test(app)
      || !/avatar: avatarImportado\(u\.avatar\)/.test(app)
      || !/color: colorValido\(u\.color\)/.test(app)) {
      h.push('importar no valida id/nombre/avatar/color de los usuarios');
    }
    if (!/preservarDanado\(claveDe\(id\), crudo\)/.test(app)
      || !/:danado/.test(app)) {
      h.push('un JSON dañado se sustituye por vacío sin conservar el rescate en :danado');
    }
    if ((app.match(/borrarDanadoDe\(/g) || []).length < 4) {
      h.push('el :danado no se borra al eliminar cuenta, datos o usuario');
    }
    // 1b · Pestaña antigua sin aviso «storage» (congelada/descartada): la
    // escucha sola no basta, guardar/subir deben adoptar la copia de disco
    // más nueva en vez de pisarla (y subir la vieja a la nube vía base).
    if (!/function copiaMasNuevaEnDisco/.test(app)
      || !/function adoptarCopiaOtraPestana/.test(app)
      || !/adoptarCopiaOtraPestana\(\)\) return false/.test(app)) {
      h.push('guardar() de una pestaña antigua pisa en disco lo anotado en otra (pagehide/visibilitychange sin guarda de frescura)');
    }
    if ((app.match(/adoptarCopiaOtraPestana\(\)/g) || []).length < 4) {
      h.push('subirDatosNube/prepararIdentidades pueden subir o persistir el estado viejo de una pestaña antigua sobre la nube');
    }
    if ((app.match(/\{ forzar: true \}/g) || []).length > 5) {
      h.push('hay un «forzar» nuevo saltándose la guarda de pestaña antigua: revisar que sea una sustitución intencionada (importar/bajar de la nube/borrar todo)');
    }
    // 1c · Copia manipulada más allá del color: fotos/vídeos/enlaces que se
    // pintan en src/href deben venir saneados y escapados.
    if (!/function sanearMediosDeCopia/.test(app)
      || (app.match(/sanearMediosDeCopia\(/g) || []).length < 5) {
      h.push('una copia importada/de la nube puede colar fotos o vídeos sin sanear (cargar, importar y bajar de la nube deben sanear)');
    }
    if (/src="\$\{foto\}"/.test(app) || /src="\$\{f\.datos\}"/.test(app)
      || /embed\/\$\{vid\}/.test(app)) {
      h.push('foto/vídeo de la copia se pinta en un src sin escapar: una comilla inyecta atributos/HTML');
    }
    if ((app.match(/enlaceSeguro\(/g) || []).length < 5) {
      h.push('enlaces de la copia/ficha sin enlaceSeguro: un javascript: puede llegar a un href');
    }
    // 2 · Suelo de calorías y series.
    if (!/const sueloKcal = Math\.max\(1200, Math\.round\(bmr\)\)/.test(app)) {
      h.push('sin suelo único max(1200, TMB) en el cálculo automático');
    }
    if (!/function objetivosGuardados\(n = estado\.nutricion, sueloKcal = 1200\)/.test(app)
      || !/objetivosGuardados\(n, auto\.sueloKcal\)/.test(app)) {
      h.push('los objetivos guardados pueden quedar por debajo del suelo');
    }
    if (!/Math\.max\(auto\.sueloKcal, kcalSinSuelo\)/.test(app)) {
      h.push('el ajuste por tipo de día puede bajar del suelo (antes: max(800, …))');
    }
    if (!/carbsDia = \(dia\.ajuste \|\| kcalDia !== aplicadas\.valores\.kcal\)/.test(app)) {
      h.push('al elevar las kcal al suelo no se recalculan los hidratos');
    }
    if (!/min="\$\{sueloKcal\}"/.test(app) || !/campoFijo\.min = String\(sueloKcal\)/.test(app)
      || !/const min = campo === 'kcal' \? sueloKcal/.test(app)) {
      h.push('el min de calorías de los formularios no es dinámico según el suelo');
    }
    if (!/LIMITES_SERIE = \{ kg: \[0, 500\], reps: \[0, 200\], tiempo: \[0, 3600\] \}/.test(app)
      || !/function validarDatoSerie/.test(app)
      || !/validarSerieCompleta\(e, candidata\)/.test(app)) {
      h.push('series sin validar kg 0–500 / reps 0–200 / tiempo 0–3600 en dato y al marcar');
    }
    const dato = app.slice(app.indexOf("} else if (d.a === 'dato')"),
      app.indexOf("} else if (['calcE'"));
    if (!/validarDatoSerie\(ejercicio, d\.c, t\.value\)/.test(dato)
      || !/toast\(v\.mensaje/.test(dato)
      || dato.indexOf('validarDatoSerie') > dato.indexOf('serie[d.c] = v.valor')) {
      h.push('el dato de serie se guarda antes de validar o sin toast al rechazar');
    }
    // 3 · Google Health en la app.
    if (!/CLAVE_GH_VINCULACION/.test(app)
      || !/sessionStorage\.setItem\(CLAVE_GH_VINCULACION, r\.vinculacion\)/.test(app)
      || !/googleHealthNube\('confirmar', \{ vinculacion, confirmacion \}\)/.test(app)) {
      h.push('la app no guarda la vinculación en sessionStorage ni confirma al volver de Google');
    }
    if (/localStorage\.setItem\(CLAVE_GH_VINCULACION/.test(app)) {
      h.push('la prueba de vinculación vive en localStorage: sobrevive a la pestaña que empezó la conexión');
    }
    // 5 · Política y await del coach.
    if (!/await registrarAceptacionPoliticaServidor\(true\)/.test(app)
      || !/aceptarMiPoliticaNube\(version\)/.test(app)) {
      h.push('reaceptar la política no registra la aceptación en el servidor');
    }
    if (/[^w]terminar\(\[/.test(app.replaceAll('await terminar([', 'await x(['))) {
      h.push('alguna salida del coach llama terminar() sin await: queda «pensando» y el mensaje sin persistir');
    }
  }
  if (googleHealth) {
    if (!/vinculacion_hash: await sha256Hex\(vinculacion\)/.test(googleHealth)
      || !/vinculacion \}/.test(googleHealth)) {
      h.push('conectar no devuelve la vinculación aleatoria guardando solo su hash');
    }
    if (/google_health_conexiones\?on_conflict/.test(googleHealth)) {
      h.push('el callback activa la conexión directamente sin confirmación');
    }
    if (!/google_health_vinculaciones_pendientes/.test(googleHealth)
      || !/google-health=confirmar/.test(googleHealth)
      || !/10 \* 60000/.test(googleHealth)) {
      h.push('el callback no deja la conexión pendiente con caducidad de 10 minutos');
    }
    if (!/case 'confirmar': return await accionConfirmar/.test(googleHealth)
      || !/rpc\/confirmar_google_health/.test(googleHealth)
      || !/p_usuario: usuario\.id/.test(googleHealth)) {
      h.push('confirmar no exige la sesión de la misma cuenta con hashes');
    }
  }
  if (sqlGh) {
    if (!/vinculacion_hash text/.test(sqlGh)
      || !/create table if not exists public\.google_health_vinculaciones_pendientes/.test(sqlGh)
      || !/confirmar_google_health/.test(sqlGh)
      || !/caduca_en > now\(\)/.test(sqlGh)
      || !/grant execute on function public\.confirmar_google_health\(uuid, text, text\) to service_role/.test(sqlGh)) {
      h.push('SQL de vinculación Google Health incompleto (columna, pendiente, RPC atómica o permisos)');
    }
  }
  if (coachIa) {
    const iAcceso = coachIa.indexOf('comprobarAccesoIa(url, anon, token, usuario.id)');
    const iUso = coachIa.indexOf('registrar_ia_uso');
    if (iAcceso < 0 || iUso < 0 || iAcceso > iUso) {
      h.push('coach-ia registra uso antes de comprobar beta/admin (chat o foto consumen cuota sin acceso)');
    }
    if ((coachIa.match(/rpc\/registrar_ia_uso_tipo/g) || []).length !== 2
      || !/p_tipo: 'foto'/.test(coachIa) || !/p_tipo: 'chat'/.test(coachIa)
      || /rpc\/registrar_ia_uso`/.test(coachIa)) {
      h.push('coach-ia no usa el cupo separado registrar_ia_uso_tipo (chat/foto)');
    }
    const iFotoUso = coachIa.indexOf("p_tipo: 'foto'");
    const iTamano = coachIa.indexOf('base64.length > 1000000');
    if (iTamano < 0 || iFotoUso < iTamano) {
      h.push('la foto consume cupo antes de validar formato, tipo y tamaño');
    }
    if (!/typeof p\.beta_expira !== 'string'/.test(coachIa)
      || !/if \(!res\.ok\) return false/.test(coachIa)) {
      h.push('coach-ia no cierra el paso ante beta_expira de otro tipo o perfil caído');
    }
  }
  if (nube) {
    if (!/rpc\/aceptar_mi_politica/.test(nube)) {
      h.push('el cliente no llama a la RPC aceptar_mi_politica');
    }
  }
  if (sqlPolitica) {
    if (!/function public\.aceptar_mi_politica\(p_version text\)/.test(sqlPolitica)
      || !/auth\.uid\(\)/.test(sqlPolitica)
      || !/set_config\('dantal\.canje', 'si', true\)/.test(sqlPolitica)
      || !/grant execute on function public\.aceptar_mi_politica\(text\) to authenticated/.test(sqlPolitica)) {
      h.push('SQL aceptar_mi_politica incompleto (propia cuenta, trigger proteger_campos o permisos)');
    }
  }
  return h;
}

// =====================================================================
// Marco de pruebas: cada una con límite; pasa / falla / omitida.
// =====================================================================
const resultados = [];
let grupoActual = '';
const grupo = nombre => { grupoActual = nombre; };
async function prueba(nombre, fn, limiteMs = LIMITE_PRUEBA_MS) {
  const t0 = Date.now();
  try {
    const detalle = await Promise.race([
      Promise.resolve().then(fn),
      new Promise((_, rej) => {
        const t = setTimeout(
          () => rej(new Error(`se pasó del límite de ${limiteMs / 1000} s (en el móvil sería quedarse colgado)`)), limiteMs);
        t.unref?.(); // el límite no debe mantener vivo el proceso al terminar
      }),
    ]);
    resultados.push({ grupo: grupoActual, nombre, estado: 'pasa', ms: Date.now() - t0, detalle: detalle || '' });
  } catch (e) {
    resultados.push({ grupo: grupoActual, nombre, estado: 'falla', ms: Date.now() - t0, detalle: e.message || String(e) });
  }
}
const omitida = (nombre, motivo) => resultados.push({ grupo: grupoActual, nombre, estado: 'omitida', ms: 0, detalle: motivo });
const afirmar = (cond, msg) => { if (!cond) throw new Error(msg); };
const afirmarSin = (hallazgos, que) => {
  if (hallazgos.length) throw new Error(`${que}:\n      - ${hallazgos.slice(0, 12).join('\n      - ')}${hallazgos.length > 12 ? `\n      - … y ${hallazgos.length - 12} más` : ''}`);
};

// =====================================================================
// Hijo: pinta pantallas y pregunta al coach con la app real cargada en
// un DOM simulado mínimo. Va en proceso aparte con límite duro: si la
// app se cuelga cargando o pintando, el padre lo mata y lo reporta como
// fallo con pantalla, en vez de colgarse la herramienta entera.
// La app no exporta sus pantallas: se carga una copia temporal de
// js/app.js (mismos imports) con un gancho de pruebas al final, y se
// borra al terminar. No se toca el archivo real.
// =====================================================================
const ESCENARIOS = ['vacio', 'nuevo', 'datos', 'veterano', 'raros', 'extremos'];

function fechaHace(dias) {
  const d = new Date(); d.setDate(d.getDate() - dias);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function hijo(escenario) {
  const salida = { escenario, pantallas: [], coach: [], flujos: [], ia: [], dorados: [], historial: null, contrato: null, cobertura: null, fichas: null, errores: [] };
  // --- DOM simulado mínimo: lo justo para que la app pinte su HTML ---
  class El {
    constructor(t = 'div') {
      this.tagName = t.toUpperCase(); this.children = []; this.dataset = {};
      this.style = { setProperty() {}, removeProperty() {} }; this.hidden = false; this.value = ''; this.open = false;
      this.classList = { add() {}, remove() {}, toggle() {}, contains: () => false };
      this._html = '';
    }
    set innerHTML(v) { this._html = String(v); } get innerHTML() { return this._html; }
    set textContent(v) { this._t = v; } get textContent() { return this._t || ''; }
    append(...c) { this.children.push(...c); }
    appendChild(c) { this.children.push(c); return c; }
    addEventListener() {} removeEventListener() {}
    setAttribute() {} getAttribute() { return null; } removeAttribute() {}
    querySelector() { return null; } querySelectorAll() { return []; }
    closest() { return null; } focus() {} click() {} remove() {}
    showModal() { this.open = true; } close() { this.open = false; }
    showPopover() {} hidePopover() {} matches() { return false; }
    get offsetWidth() { return 360; } scrollIntoView() {} setSelectionRange() {}
    getContext() { return null; }
  }
  const vista = new El('main'); const nav = new El('nav'); const meta = new El('meta');
  // Elementos fijos de index.html que la app busca al cargar.
  const fijos = new Map(['descanso', 'descansoAnillo', 'descansoEtq', 'descansoTxt',
    'descansoSig', 'descDeshacer', 'descansoMini', 'descansoMiniTxt', 'toast',
    'avisoActualizacion', 'confirmar', 'tabata', 'modal'].map(id => [`#${id}`, new El('div')]));
  const almacen = new Map();
  const storage = {
    getItem: k => (almacen.has(k) ? almacen.get(k) : null),
    setItem: (k, v) => almacen.set(k, String(v)),
    removeItem: k => almacen.delete(k),
  };
  globalThis.localStorage = storage;
  globalThis.sessionStorage = storage;
  if (escenario === 'ia') {
    // Sesión simulada para la vía servidor (sin credenciales reales):
    // nube.js la lee al cargar, por eso va antes de importar la app.
    storage.setItem('mientrenamiento:nube:sesion', JSON.stringify({
      access_token: 'token-de-prueba', user: { id: 'u1' },
    }));
  }
  storage.setItem('mientrenamiento:usuarios', JSON.stringify({
    activo: 'u1',
    lista: [{ id: 'u1', nombre: 'Daniel', avatar: '🙂', color: 0, admin: true, creado: new Date().toISOString() }],
  }));
  globalThis.document = {
    body: new El('body'), documentElement: new El('html'),
    activeElement: null, visibilityState: 'visible',
    querySelector(s) {
      if (s === '#vista') return vista;
      if (s === '.nav') return nav;
      if (s.startsWith('meta')) return meta;
      if (fijos.has(s)) return fijos.get(s);
      if (s.startsWith('[data-a=')) return fijos.get('#descanso');
      const padre = [...fijos.keys()].find(k => s.startsWith(`${k} `) || s.startsWith(`${k}.`));
      return padre ? fijos.get(padre) : null;
    },
    querySelectorAll() { return []; },
    getElementById(id) { return fijos.get(`#${id}`) || null; },
    createElement(t) { return new El(t); },
    addEventListener() {}, removeEventListener() {},
  };
  globalThis.window = globalThis;
  globalThis.location = { hash: '#hoy', href: 'http://localhost/', search: '', pathname: '/' };
  Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
  globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
  globalThis.addEventListener = () => {};
  globalThis.removeEventListener = () => {};
  globalThis.scrollTo = () => {};
  globalThis.requestAnimationFrame = f => setTimeout(f, 0);
  globalThis.MutationObserver = class { observe() {} disconnect() {} };
  globalThis.IntersectionObserver = class { observe() {} disconnect() {} };
  // Sin red de verdad en pruebas: cualquier fetch falla al momento.
  globalThis.fetch = async () => { throw new Error('sin red en pruebas'); };
  const erroresConsola = [];
  const errorOriginal = console.error;
  console.error = (...a) => { erroresConsola.push(a.map(x => String(x?.message || x)).join(' ')); };

  const tmp = join(RAIZ, 'js', `.probar-app-tmp-${process.pid}.mjs`);
  try {
    const gancho = `\nexport const __pruebas = { RUTAS, ui, vacio, coachEnviar, coachAplicar, render, coachHojaHTML,
      marcarSerie, terminar, guardarSesion, cargar, alternativas, EQUIPAMIENTO, porId,
      necesitaReaceptacion, registrarConsentimiento, finalidadAutorizada,
      fusionarMedidasGoogle, fusionarActividadGoogle, borrarGoogleHealth,
      entradasParaCopiar, RECETAS, ALIMENTOS, cargarCatalogosAlimentos,
      generarPlanCarrera, EJERCICIOS_BASE,
      get estado() { return estado; }, setEstado(e) { estado = e; },
      desbloquear() { desbloqueado = true; }, generarPrograma,
      get navActual() { return navActual; }, nombreRutaNav,
      reiniciarNav() { pilaNav.length = 0; indiceNav = -1; posicionesNav.clear(); },
      inicio, loginNube, registroNube, avisarActualizacion, revisarAvisoActualizacion,
      diferirAvisoActualizacion, comprobarActualizaciones, VERSIONES, temporizador,
      get borrador() { return ui.coachBorrador; } };\n`;
    writeFileSync(tmp, leer('js/app.js') + gancho);
    const mod = await import(tmp);
    const P = mod.__pruebas;

    // --- Datos del escenario, como los de Daniel ---
    const perfil = {
      objetivo: 'musculo', nivel: 'intermedio', diasSemana: [0, 2, 4], frecuencia: 'alta',
      duracion: 60, lugar: 'gimnasio', equipo: [], enfoque: [], inicio: fechaHace(21),
      equipamiento: 'comercial',
    };
    const e = P.vacio();
    if (escenario !== 'vacio') {
      e.perfil = perfil;
      e.plan = P.generarPrograma(perfil);
      e.rgpd = { version: '1.5', aceptado: true, fecha: new Date().toISOString(), finalidades: ['esencial', 'sincronizacion', 'analitica_ia', 'google_health'] };
      e.nutricion = { ...e.nutricion, sexo: 'hombre', edad: 43, altura: 178, peso: 90, actividad: 'moderada', objetivo: 'perder' };
      // Google Health: peso bajando 92 → 90, actividad, sueño y pulso.
      e.medidas = [
        { fecha: fechaHace(22), peso: 92, grasa: 21.5, fuente: 'google-health' },
        { fecha: fechaHace(12), peso: 91.5, grasa: 21.1, fuente: 'google-health' },
        { fecha: fechaHace(2), peso: 90, grasa: 20.6, fuente: 'google-health' },
      ];
      e.actividad = Array.from({ length: 14 }, (_, i) => ({
        fecha: fechaHace(13 - i), pasos: 8000 + i * 137, distancia: 6.2, calorias: 2650,
        minutos: 42, suenoMin: 430, fcReposo: 54, fuente: 'google-health',
      }));
      e.saludGoogle = { conectado: true, estado: 'conectada', conectadoEn: fechaHace(1), ultimaSincronizacion: new Date().toISOString(), ultimoError: '' };
      const sesionHecha = (dias, nombre) => ({
        id: `ses-${dias}`, fecha: fechaHace(dias), nombre, duracion: 3300,
        ejercicios: (e.plan.sesiones[0]?.ejercicios || []).slice(0, 4).map(x => ({
          id: x.id, metodo: x.metodo || 'normal',
          series: [{ kg: 60, reps: 10, hecho: true, tipo: 'normal' }, { kg: 60, reps: 9, hecho: true, tipo: 'normal' }],
        })),
      });
      e.historial = [sesionHecha(9, 'Empuje A'), sesionHecha(5, 'Pierna B'), sesionHecha(2, 'Tirón A')];
      e.comidas = {
        [fechaHace(0)]: {
          desayuno: [{ id: 'nueces', nombre: 'Nueces', gramos: 20, kcal: 131, prot: 3, carbs: 3, grasa: 13, fibra: 1.3 }],
          comida: [], snack: [], cena: [],
        },
      };
      e.agua = { [fechaHace(0)]: 4 };
      e.carrera = { perfil: { objetivo: '10k', nivel: 'intermedio', dias: [0, 2, 4], semanas: 8, inicio: fechaHace(14), ritmo: 330, marca: null }, plan: null, hechas: [{ fecha: fechaHace(3), km: 6.5, seg: 2145, sensacion: 'bien' }] };
      // Entidades reales para las rutas de detalle (fase 1, 2.74): sin
      // sesión propia, ejercicio propio, receta propia ni plan de
      // carrera, esas fichas nunca se pintaban y el null contaba como
      // ok. El plan de carrera lo genera el generador real.
      e.carrera.plan = P.generarPlanCarrera(e.carrera.perfil);
      e.misSesiones = [{ nombre: 'Sesión propia de prueba', ejercicios: (e.plan.sesiones[0]?.ejercicios || []).slice(0, 3) }];
      e.ejerciciosPropios = [{
        id: 'propio-prueba', nombre: 'Ejercicio propio de prueba', patron: 'empuje_h',
        musculos: ['pecho'], equipo: ['maquinas'], compuesto: true, tipo: 'reps',
        desc: 'Ejercicio propio sembrado para pintar su ficha y su edición.',
      }];
      e.recetasPropias = [{
        id: 'propia-prueba', nombre: 'Receta propia de prueba',
        descripcion: 'Receta propia sembrada para pintar su ficha y su edición.',
        comidas: ['comida'], raciones: 2, tiempoPrep: 5, tiempoCoccion: 10,
        ingredientes: [{ id: 'nueces', gramos: 20 }], pasos: ['Mezclar y servir.'],
      }];
    }
    if (escenario === 'raros') {
      // Datos antiguos/raros que ya rompieron pantallas antes (2.65):
      e.perfil = { objetivo: 'musculo' }; // perfil en formato antiguo, sin días ni nivel
      e.medidas = [...e.medidas, { peso: 88 }, { fecha: 'no-es-fecha', peso: 'noventa' }, { fecha: fechaHace(1) }];
      e.actividad = [...e.actividad, { pasos: 5000 }, { fecha: fechaHace(0), pasos: 'muchos', suenoMin: null }];
      e.historial = [...e.historial, {
        id: 'ses-rara', fecha: fechaHace(1), nombre: 'Sesión antigua',
        ejercicios: [{ id: e.plan.sesiones[0]?.ejercicios[0]?.id, series: [{ kg: null, reps: null, hecho: false }] }], // sin método
      }];
      e.enCurso = {
        id: 'ses-curso', nombre: 'Pierna B', inicio: Date.now() - 600000, acumulado: 0,
        reanudado: Date.now(), pausado: false,
        ejercicios: (e.plan.sesiones[1]?.ejercicios || e.plan.sesiones[0].ejercicios).slice(0, 3)
          .map(x => ({ ...x, series: [{ objetivo: 10, kgSug: 50, kg: 50, reps: 10, hecho: true }, { objetivo: 10, kgSug: 50, kg: null, reps: null, hecho: false }] })),
      };
      e.carreraEnCurso = { inicio: Date.now() - 300000, acumulado: 0, reanudado: Date.now(), pausado: false, bloques: undefined, nombre: 'Cambios de ritmo' };
      e.comidas[fechaHace(0)].comida = [{ nombre: 'Plato sin id', gramos: null, kcal: null }];
    }
    if (escenario === 'nuevo') {
      // Recién creado: perfil y programa, nada más. Sin peso, sin comidas.
      const limpio = P.vacio();
      limpio.perfil = e.perfil; limpio.plan = e.plan; limpio.rgpd = e.rgpd;
      Object.assign(e, limpio);
    }
    if (escenario === 'veterano') {
      // Historial largo: rendimiento pintando con años de datos.
      e.historial = Array.from({ length: 300 }, (_, i) => ({
        id: `ses-v${i}`, fecha: fechaHace(3 + i * 2), nombre: i % 3 ? 'Empuje A' : 'Pierna B', duracion: 3300,
        ejercicios: (e.plan.sesiones[0]?.ejercicios || []).slice(0, 5).map(x => ({
          id: x.id, metodo: 'normal',
          series: [{ kg: 40 + (i % 30), reps: 10, hecho: true, tipo: 'normal' }, { kg: 40 + (i % 30), reps: 8, hecho: true, tipo: 'normal' }],
        })),
      }));
      e.medidas = Array.from({ length: 200 }, (_, i) => ({ fecha: fechaHace(i * 3), peso: 90 + Math.sin(i / 9) * 2, grasa: 20 + (i % 5) / 10 }));
      e.actividad = Array.from({ length: 365 }, (_, i) => ({
        fecha: fechaHace(i), pasos: 7000 + (i * 37) % 6000, distancia: 5.5, calorias: 2600,
        minutos: 35, suenoMin: 420, fcReposo: 55, fuente: 'google-health',
      }));
    }
    if (escenario === 'extremos') {
      // Errores desconocidos: datos extremos y aleatorios con semilla
      // fija (reproducible). Si algo se cae, se repite igual siempre.
      let semilla = 20261226;
      const azar = () => { semilla = (semilla * 1103515245 + 12345) % 2147483648; return semilla / 2147483648; };
      const rarosNum = [0, -5, 1e9, NaN, Infinity, null, undefined, '90', '', true];
      const elige = a => a[Math.floor(azar() * a.length)];
      e.medidas = Array.from({ length: 120 }, (_, i) => ({
        fecha: elige([fechaHace(i), fechaHace(-30), '2020-02-30', '', null, undefined, 'ayer']),
        peso: elige(rarosNum), grasa: elige(rarosNum), cintura: elige(rarosNum),
        nota: 'x'.repeat(500) + ' <script>alert(1)</script> ñ € 😀',
      }));
      e.actividad = Array.from({ length: 120 }, (_, i) => ({
        fecha: elige([fechaHace(i), '', null, '2999-01-01']),
        pasos: elige(rarosNum), distancia: elige(rarosNum), calorias: elige(rarosNum),
        minutos: elige(rarosNum), suenoMin: elige(rarosNum), fcReposo: elige(rarosNum),
      }));
      e.historial = Array.from({ length: 60 }, (_, i) => ({
        id: elige([`ses-x${i}`, 'ses-x0', null, 42]), // duplicados e ids raros
        fecha: elige([fechaHace(i * 4), '', null, '2999-12-31']),
        nombre: elige(['Sesión', '', '💪'.repeat(100), null, '<b>negrita</b>']),
        duracion: elige(rarosNum),
        ejercicios: Array.from({ length: Math.floor(azar() * 6) }, () => ({
          id: elige(['no-existe-este-id', e.plan.sesiones[0]?.ejercicios[0]?.id, null, '']),
          metodo: elige(['normal', undefined, 'inventado', null]),
          series: Array.from({ length: Math.floor(azar() * 5) }, () => ({
            kg: elige(rarosNum), reps: elige(rarosNum), hecho: elige([true, false, 'sí', 1]),
            tipo: elige(['normal', 'calentamiento', undefined, 'raro']),
          })),
        })),
      }));
      e.comidas = {
        [fechaHace(0)]: {
          desayuno: Array.from({ length: 40 }, (_, i) => ({
            id: elige(['nueces', 'no-existe', null]), nombre: elige(['Nueces', '', '🍞'.repeat(50)]),
            gramos: elige(rarosNum), kcal: elige(rarosNum), prot: elige(rarosNum),
            carbs: elige(rarosNum), grasa: elige(rarosNum), fibra: elige(rarosNum),
          })),
          comida: [], snack: null, cena: 'no-es-lista',
        },
        'fecha-rara': { desayuno: [{ nombre: 'X' }] },
      };
      e.agua = { [fechaHace(0)]: elige(rarosNum) };
      e.enCurso = {
        id: 'ses-extrema', nombre: 'Sesión a medias', inicio: Date.now() - 600000,
        acumulado: 0, reanudado: Date.now(), pausado: false,
        ejercicios: [{ id: 'no-existe', series: [{ kg: NaN, reps: undefined, hecho: true }] },
          ...(e.plan.sesiones[0]?.ejercicios || []).slice(0, 2).map(x => ({
            id: x.id, series: [{ objetivo: 10, kgSug: 50, kg: null, reps: null, hecho: false }],
          }))],
      };
      e.carreraEnCurso = { inicio: Date.now(), acumulado: 0, reanudado: Date.now(), pausado: false, bloques: 'no-es-lista', nombre: '' };
      e.carrera = { perfil: null, plan: { sesiones: 'roto' }, hechas: [{ fecha: '', km: NaN, seg: null }, null, {}] };
      e.nutricion = { ...e.nutricion, edad: elige(rarosNum), altura: 0, peso: -90, objetivos: { kcal: NaN, prot: undefined } };
      e.perfil = { ...perfil, diasSemana: [], duracion: 0, equipamiento: 'inventado' };
    }
    if (escenario === 'datos' || escenario === 'veterano') {
      e.enCurso = {
        id: 'ses-curso', nombre: 'Empuje A', inicio: Date.now() - 600000, acumulado: 0,
        reanudado: Date.now(), pausado: false,
        ejercicios: (e.plan.sesiones[0]?.ejercicios || []).slice(0, 4)
          .map(x => ({ ...x, metodo: x.metodo || 'normal', series: [{ objetivo: 10, kgSug: 60, kg: 60, reps: 10, hecho: true, tipo: 'normal' }, { objetivo: 10, kgSug: 60, kg: null, reps: null, hecho: false, tipo: 'normal' }] })),
      };
    }
    // Los datos entran como llegan de verdad: guardados y releídos por
    // cargar(), con su normalización defensiva. Pintar con un objeto
    // que nunca podría existir tras cargar sería cazar fantasmas.
    storage.setItem('mientrenamiento:u:u1', JSON.stringify(e));
    P.setEstado(P.cargar());
    P.desbloquear();

    // --- Pintar cada ruta como al tocarla en el móvil ---
    // Fase 1 (2.74): las rutas con parámetro se pintan con entidades
    // reales del escenario y del catálogo. Antes el ejemplo sustituía
    // todo id por «sentadilla-con-barra» (no existe: el real es
    // «sentadilla-barra») y el null resultante contaba como ok
    // («redirige»), así que 9 de las 13 rutas de detalle nunca se
    // pintaban en el escenario con datos y la ficha de receta rota
    // escapó. Ahora null con entidad real es fallo; solo se omite con
    // nota cuando la entidad no existe en ese escenario (vacío, recién
    // creado, datos extremos rotos a propósito) y eso no cuenta como
    // pintada en la cobertura.
    if (escenario === 'datos') await P.cargarCatalogosAlimentos();
    const est = P.estado;
    const citaReal = est.plan?.agenda?.[0] || null;
    const ejercicioReal = P.EJERCICIOS_BASE[0]?.id || null;
    const recetasPorOrigen = [];
    if (escenario === 'datos') {
      const vistos = new Set();
      for (const r of P.RECETAS) {
        const origen = r.fuente?.nombre || 'Biblioteca DanTal';
        if (!vistos.has(origen)) { vistos.add(origen); recetasPorOrigen.push({ id: r.id, origen }); }
      }
    }
    // Variantes reales por patrón de ruta: [ruta, argumentos, qué es].
    // Una ruta con parámetro sin entrada aquí es fallo de la
    // herramienta (ruta nueva sin entidad), no un ok silencioso.
    const variantesReales = new Map([
      ['^programa\\/sesion\\/(\\d+)$', est.plan?.sesiones?.length
        ? [['programa/sesion/0', ['0'], 'sesión del programa']] : []],
      ['^programa\\/cita\\/([\\w-]+)(?:\\/(hoy|semana))?$', citaReal
        ? [[`programa/cita/${citaReal.id}/hoy`, [citaReal.id, 'hoy'], 'cita desde Hoy'],
           [`programa/cita/${citaReal.id}/semana`, [citaReal.id, 'semana'], 'cita desde Semana']] : []],
      ['^programa\\/sesion\\/(\\d+)\\/ciencia$', est.plan?.sesiones?.length
        ? [['programa/sesion/0/ciencia', ['0'], 'ciencia de la sesión']] : []],
      ['^programa\\/mia\\/(\\d+)$', est.misSesiones?.length
        ? [['programa/mia/0', ['0'], 'sesión propia']] : []],
      ['^programa\\/mia\\/(\\d+)\\/ciencia$', est.misSesiones?.length
        ? [['programa/mia/0/ciencia', ['0'], 'ciencia de la sesión propia']] : []],
      ['^historial\\/(\\d+)$', est.historial?.length
        ? [['historial/0', ['0'], 'sesión del historial']] : []],
      ['^carrera\\/sesion\\/([\\w-]+)$', est.carrera?.plan?.sesiones?.length
        ? [[`carrera/sesion/${est.carrera.plan.sesiones[0].id}`, [est.carrera.plan.sesiones[0].id], 'sesión de carrera del plan']] : []],
      ['^nutricion\\/receta\\/([\\w-]+)$', [
        ...recetasPorOrigen.map(r => [`nutricion/receta/${r.id}`, [r.id], `receta de ${r.origen}`]),
        ...(est.recetasPropias?.length
          ? [[`nutricion/receta/${est.recetasPropias[0].id}`, [est.recetasPropias[0].id], 'receta propia']] : []),
      ]],
      ['^nutricion\\/receta\\/([\\w-]+)\\/editar$', est.recetasPropias?.length
        ? [[`nutricion/receta/${est.recetasPropias[0].id}/editar`, [est.recetasPropias[0].id], 'editar receta propia']] : []],
      ['^ejercicio\\/([\\w-]+)\\/editar$', est.ejerciciosPropios?.length
        ? [[`ejercicio/${est.ejerciciosPropios[0].id}/editar`, [est.ejerciciosPropios[0].id], 'editar ejercicio propio']] : []],
      ['^ejercicio\\/([\\w-]+)$', ejercicioReal
        ? [[`ejercicio/${ejercicioReal}`, [ejercicioReal], 'ejercicio del catálogo']] : []],
      ['^ajustes\\/admin\\/(ejercicios|alimentos|rutinas|usuarios)$',
        ['ejercicios', 'alimentos', 'rutinas', 'usuarios']
          .map(s => [`ajustes/admin/${s}`, [s], `administración: ${s}`])],
      ['^usuario\\/([\\w-]+)$', [['usuario/u1', ['u1'], 'usuario del dispositivo']]],
      ['^ciencia\\/([\\w-]+)$', [['ciencia/series-por-sesion-rendimiento-decreciente', ['series-por-sesion-rendimiento-decreciente'], 'pieza de Ciencia en claro']]],
    ]);
    const ejemploSinParametro = (re) => re.source.replace(/^\^/, '').replace(/\$$/, '')
      .replace(/\(\|hoy\|inicio\)/, 'hoy')
      .replace(/\\\//g, '/');
    // Cobertura de antes, medida ejecutando el hijo «datos» con el
    // código anterior a esta fase (2026-12-26, antes de tocar nada):
    // de las 13 rutas con parámetro solo se pintaban 4
    // (programa/sesion/0, programa/sesion/0/ciencia, historial/0 y
    // ajustes/admin/ejercicios); las otras 9 devolvían null con el id
    // inventado o sin entidad sembrada y contaban como ok. No se
    // reproduce en vivo porque el escenario ya siembra las entidades
    // que antes faltaban y la cifra saldría inflada.
    if (escenario === 'datos') {
      salida.cobertura = {
        rutasParametro: 14, antesPintadas: 4, despuesPintadas: 0, variantes: 0, detalle: [],
        antesDetalle: ['programa/sesion/0', 'programa/sesion/0/ciencia', 'historial/0', 'ajustes/admin/ejercicios'],
      };
    }
    const rutasVistas = new Set();
    for (const [re, pagina] of (escenario === 'ia' ? [] : P.RUTAS)) {
      const esParametro = re.source.includes('(\\d+)') || re.source.includes('([\\w-]+)') || re.source.includes('(ejercicios|');
      let variantes;
      if (esParametro) {
        if (!variantesReales.has(re.source)) {
          salida.pantallas.push({
            ruta: re.source, ok: false, detalle: true, pintada: false, ms: 0,
            problemas: ['ruta con parámetro sin entidad real en la herramienta: hay que añadirla a variantesReales, no darla por ok'],
          });
          continue;
        }
        variantes = variantesReales.get(re.source);
        if (!variantes.length) {
          salida.pantallas.push({
            ruta: ejemploSinParametro(re), ok: true, detalle: true, pintada: false, ms: 0,
            nota: `sin entidad en el escenario «${escenario}»: no cuenta como pintada`,
          });
          continue;
        }
      } else {
        variantes = [[ejemploSinParametro(re), [], '']];
      }
      for (const [ruta, args, que] of variantes) {
        if (rutasVistas.has(ruta)) continue;
        rutasVistas.add(ruta);
        // Guardas reales de render(): sin sesión en curso, «sesion»
        // redirige a Hoy; sin plan, el programa no se alcanza; sin
        // plan de carrera o con bloques rotos, igual. No es un fallo
        // que la página suelta no pinte lo inalcanzable, pero tampoco
        // cuenta como pintada.
        if ((ruta === 'sesion' && !P.estado.enCurso)
          || (ruta === 'sesion/ciencia' && !P.estado.enCurso)
          || (ruta.startsWith('programa') && !P.estado.plan)
          || (ruta === 'carrera/plan' && !P.estado.carrera?.plan?.sesiones?.length)
          || (ruta === 'carrera/entreno' && !P.estado.carreraEnCurso?.bloques?.length)) {
          salida.pantallas.push({ ruta, ok: true, pintada: false, nota: 'redirige por guarda de render()', ms: 0 });
          continue;
        }
        const t0 = Date.now();
        try {
          const html = pagina(...args);
          if (html == null) {
            salida.pantallas.push({
              ruta, ok: false, detalle: esParametro, pintada: false, ms: Date.now() - t0,
              problemas: [esParametro
                ? `devuelve null con entidad real (${que}): la ficha no se pinta y antes esto contaba como ok`
                : 'devuelve null sin guarda que lo explique'],
            });
            continue;
          }
          const texto = textoVisibleDe(html);
          const problemas = [];
          const malTexto = texto.match(/.{0,60}\b(?:undefined|NaN)\b.{0,40}|.{0,60}\[object.{0,40}/);
          if (malTexto) problemas.push(`pinta «…${malTexto[0].trim()}…» en pantalla`);
          if (/~NaN|× undefined|superado en ~0 kcal/.test(texto)) problemas.push('cifra imposible sin datos');
          problemas.push(...detectarTablasSinContenedor(html, ruta));
          // Textos técnicos fuera de las pantallas de uso (2.74): los
          // créditos viven en Cómo funciona y la política es legal.
          if (ruta !== 'ajustes/acerca' && !/privacidad/.test(ruta)) {
            problemas.push(...detectarTextosTecnicos(html, ruta));
          }
          // Vuelta clara y única (bloque 2): secundaria sin flecha
          // circular, texto visible del destino o píldora vieja
          // del coach = fallo.
          problemas.push(...detectarVuelta(html, ruta));
          // Iconos como texto (2.84): «trofeo» en el modal de sesión
          // completada y «robot» en el cuestionario.
          problemas.push(...detectarIconosComoTexto(html, ruta));
          for (const b of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
            const etiqueta = textoVisibleDe(b[2]).trim();
            if (!etiqueta && !/aria-label=|title=/.test(b[1])) {
              problemas.push('botón sin texto ni etiqueta accesible (no se sabe qué hace)');
              break;
            }
          }
          const enlaces = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
          const destinos = [...html.matchAll(/data-a="ir" data-v="([^"]+)"/g)].map(m => m[1]);
          for (const d of [...enlaces, ...destinos]) {
            const limpio = d.replace(/^\//, '');
            if (limpio && !P.RUTAS.some(([r2]) => r2.test(limpio))) {
              problemas.push(`enlace a «#${limpio}» que no es ninguna pantalla (botón muerto)`);
            }
          }
          salida.pantallas.push({
            ruta, ok: !problemas.length, detalle: esParametro, pintada: true, que, ms: Date.now() - t0,
            problemas, texto: texto.slice(0, 4000),
            acciones: [...html.matchAll(/data-a="([A-Za-z0-9_-]+)"/g)].map(m => m[1]),
          });
          if (salida.cobertura && esParametro) {
            salida.cobertura.variantes++;
            salida.cobertura.detalle.push(`${ruta} (${que})`);
          }
        } catch (err) {
          salida.pantallas.push({ ruta, ok: false, detalle: esParametro, pintada: false, ms: Date.now() - t0, problemas: [`se cae al abrir: ${err.message} @ ${(err.stack || '').split('\n')[1]?.trim().replace(/.*probar-app-tmp-\d+\.mjs/, 'js/app.js') || ''}`] });
        }
      }
      if (salida.cobertura && esParametro
        && salida.pantallas.some(p => p.detalle && p.pintada && variantes.some(v => v[0] === p.ruta))) {
        salida.cobertura.despuesPintadas++;
      }
    }
    salida.totalRutas = P.RUTAS.length;

    // --- Barrido estructural de todas las fichas (fase 1, 2.74) ---
    // Las 220 recetas y los 228 ejercicios pintados uno a uno y
    // pasados por el detector generalizado: tarjeta en flex-fila,
    // título duplicado y etiquetas sin envolver. Solo en «datos»,
    // donde el catálogo de recetas está cargado.
    if (escenario === 'datos') {
      const t0 = Date.now();
      const prepCss = prepararCss(leer('css/estilos.css'));
      const paginaReceta = P.RUTAS.find(([re]) => re.source === '^nutricion\\/receta\\/([\\w-]+)$')?.[1];
      const paginaEjercicio = P.RUTAS.find(([re]) => re.source === '^ejercicio\\/([\\w-]+)$')?.[1];
      const hallazgos = [];
      let recetasPintadas = 0; let ejerciciosPintados = 0;
      for (const r of P.RECETAS) {
        try {
          const html = paginaReceta(r.id);
          if (html == null) { hallazgos.push(`receta ${r.id} (${r.nombre}): devuelve null, no se pinta`); continue; }
          recetasPintadas++;
          hallazgos.push(...detectarFichaDetalle(html, prepCss, { nombre: `receta ${r.id}`, titulo: r.nombre }));
        } catch (err) { hallazgos.push(`receta ${r.id} (${r.nombre}): se cae al pintar: ${err.message}`); }
      }
      for (const e of P.EJERCICIOS_BASE) {
        try {
          const html = paginaEjercicio(e.id);
          if (html == null) { hallazgos.push(`ejercicio ${e.id} (${e.nombre}): devuelve null, no se pinta`); continue; }
          ejerciciosPintados++;
          hallazgos.push(...detectarFichaDetalle(html, prepCss, { nombre: `ejercicio ${e.id}`, titulo: e.nombre }));
        } catch (err) { hallazgos.push(`ejercicio ${e.id} (${e.nombre}): se cae al pintar: ${err.message}`); }
      }
      salida.fichas = {
        recetas: P.RECETAS.length, recetasPintadas,
        ejercicios: P.EJERCICIOS_BASE.length, ejerciciosPintados,
        hallazgos: hallazgos.slice(0, 40), totalHallazgos: hallazgos.length,
        ms: Date.now() - t0,
      };
    }

    // --- Atrás/adelante coherentes (2.76): viaje real con render() ---
    // A→B→atrás→A→adelante→B conservando el punto (scroll) en ambos
    // sentidos, cambio de sección sin romper la cadena y paso nuevo
    // que corta el adelante, como el historial del navegador.
    if (escenario === 'datos') {
      const problemas = [];
      const pasos = [];
      let scrollDestino = null;
      globalThis.scrollTo = (x, y) => { scrollDestino = y; };
      const irA = (hash, scrollY) => {
        globalThis.scrollY = scrollY;
        globalThis.location.hash = `#${hash}`;
        P.render();
        pasos.push(`${hash} (${P.navActual.movimiento})`);
        return vista.innerHTML;
      };
      try {
        // Raíces con origen real (2.77, captura de Daniel en
        // Recetas): llegar a una raíz o pestaña desde otra pantalla
        // enseña la flecha ‹ igual que una secundaria, y volver del
        // coach a Recetas conserva atrás y adelante a la vez.
        P.reiniciarNav();
        irA('hoy', 0);
        let html = irA('nutricion/recetas', 500);
        if (!/data-a="navAtras" aria-label="Volver a Hoy"><span aria-hidden="true">‹<\/span>/.test(html)) {
          problemas.push('Recetas llegada desde Hoy no ofrece flecha ‹ con destino Hoy en aria-label (captura de Daniel)');
        }
        if (/atras-txt/.test(html)) problemas.push('Recetas enseña el destino en texto visible (píldora de antes del bloque 2)');
        problemas.push(...detectarVuelta(html, 'nutricion/recetas', { conOrigen: true }));
        if (/data-a="navAdelante"/.test(html)) problemas.push('adelante visible sin adelante real en Recetas');
        html = irA('coach', 640);
        if (!/data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹<\/span>/.test(html)) {
          problemas.push('el coach llegado desde Recetas no ofrece flecha ‹ con destino Recetas en aria-label');
        }
        html = irA('nutricion/recetas', 0); // atrás desde el coach
        if (scrollDestino !== 640) problemas.push(`volver del coach a Recetas pierde el punto (scroll ${scrollDestino}, era 640)`);
        if (!/data-a="navAtras" aria-label="Volver a Hoy"><span aria-hidden="true">‹<\/span>/.test(html)) {
          problemas.push('tras volver del coach, Recetas pierde su flecha ‹ a Hoy');
        }
        if (!/data-a="navAdelante" aria-label="Adelante a Tu coach"><span aria-hidden="true">›<\/span>/.test(html)) {
          problemas.push('tras volver del coach, Recetas no ofrece adelante › a Tu coach en aria-label');
        }
        html = irA('coach', 0); // adelante
        if (P.navActual.movimiento !== 'adelante') problemas.push('rehacer al coach no se registra como adelante');
        // Todas las raíces y pestañas sin padre, una a una desde Hoy.
        for (const raiz of ['programa', 'programa/sesiones', 'seguimiento', 'nutricion',
          'nutricion/recetas', 'ejercicios', 'ajustes', 'carrera']) {
          P.reiniciarNav();
          irA('hoy', 0);
          html = irA(raiz, 0);
          if (!/data-a="navAtras" aria-label="Volver a Hoy"><span aria-hidden="true">‹<\/span>/.test(html)) {
            problemas.push(`la raíz ${raiz} llegada desde Hoy no ofrece flecha ‹ a Hoy en aria-label`);
          }
          problemas.push(...detectarVuelta(html, raiz, { conOrigen: true }));
        }
        // Y Hoy llegada desde otra raíz también vuelve.
        P.reiniciarNav();
        irA('nutricion/recetas', 0);
        html = irA('hoy', 0);
        if (!/data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹<\/span>/.test(html)) {
          problemas.push('Hoy llegado desde Recetas no ofrece flecha ‹ a Recetas en aria-label');
        }
        // Entrada directa a Recetas: sin origen no se inventa atrás.
        P.reiniciarNav();
        html = irA('nutricion/recetas', 0);
        if (/data-a="navAtras"/.test(html)) problemas.push('entrada directa a Recetas inventa un atrás falso');
        if (/data-a="navAdelante"/.test(html)) problemas.push('entrada directa a Recetas inventa un adelante falso');
        html = irA('nutricion/receta/pos_012', 640);
        html = irA('nutricion/receta/pos_012', 640);
        if (!/data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹<\/span>/.test(html)) {
          problemas.push('la ficha de receta no ofrece flecha ‹ a Recetas recorriendo el historial');
        }
        if (/data-a="navAdelante"/.test(html)) problemas.push('adelante visible sin adelante real en la ficha');
        html = irA('nutricion/recetas', 300); // atrás
        if (P.navActual.movimiento !== 'atras') problemas.push(`volver a Recetas no se registra como atrás (${P.navActual.movimiento})`);
        if (scrollDestino !== 640) problemas.push(`atrás no restaura el punto de Recetas (scroll ${scrollDestino}, era 640)`);
        if (!/data-a="navAdelante" aria-label="Adelante a Receta"><span aria-hidden="true">›<\/span>/.test(html)) {
          problemas.push('tras atrás, Recetas no ofrece adelante › a la receta con el mismo patrón');
        }
        html = irA('nutricion/receta/pos_012', 0); // adelante
        if (P.navActual.movimiento !== 'adelante') problemas.push(`rehacer a la receta no se registra como adelante (${P.navActual.movimiento})`);
        if (scrollDestino !== 300) problemas.push(`adelante no restaura el punto de la receta (scroll ${scrollDestino}, era 300)`);
        // Coach desde la ficha y vuelta al punto exacto.
        html = irA('coach', 300);
        if (!/class="atras" data-a="navAtras" aria-label="Volver a Receta"><span aria-hidden="true">‹<\/span>/.test(html)) problemas.push('el coach no vuelve con el patrón único de flecha ‹ a Receta en aria-label');
        if (/coach-volver/.test(html)) problemas.push('el coach sigue con su píldora vieja bajo la cabecera');
        html = irA('nutricion/receta/pos_012', 0); // atrás desde coach
        if (scrollDestino !== 300) problemas.push(`volver del coach pierde el punto de la receta (scroll ${scrollDestino})`);
        // Cambio de sección con la barra inferior: paso nuevo de la
        // cadena, corta el adelante (coach) sin romper atrás.
        html = irA('seguimiento', 0);
        if (/data-a="navAdelante"/.test(html)) problemas.push('cambiar de sección no corta el adelante anterior');
        html = irA('nutricion/receta/pos_012', 0); // atrás de navegador
        if (P.navActual.movimiento !== 'atras') problemas.push('atrás tras cambiar de sección no vuelve a la ficha');
        if (!/data-a="navAdelante" aria-label="Adelante a Evoluciona"><span aria-hidden="true">›<\/span>/.test(html)) {
          problemas.push('tras atrás desde Evoluciona, la ficha no ofrece adelante › a Evoluciona en aria-label');
        }
        // Perfil → Conexiones: destino en aria-label, no padre fijo ciego.
        P.reiniciarNav();
        irA('ajustes', 0);
        html = irA('ajustes/conexiones', 120);
        if (!/data-a="navAtras" aria-label="Volver a Perfil"><span aria-hidden="true">‹<\/span>/.test(html)) {
          problemas.push('Conexiones no ofrece flecha ‹ a Perfil en aria-label');
        }
      } catch (err) {
        problemas.push(`el viaje atrás/adelante se cae: ${err.message}`);
      }
      // Supervisión permanente (2.77, petición expresa de Daniel):
      // TODAS las pantallas pintadas en este escenario, raíces y
      // pestañas incluidas, alcanzadas con origen real por render():
      // flecha atrás visible sin texto, destino en aria-label y
      // adelante solo si hay adelante
      // real (un paso nuevo no lo hay). Se cuentan además los
      // controles de flecha/paso pintados en el barrido.
      const supervision = { pantallas: 0, controlesFlecha: 0, problemas: [], excluidas: [] };
      try {
        const transitorias = /^(login|registro|beta|beta\/fin|recuperar|recuperar-clave|recuperar-clave\/nueva|bienvenida|nutricion\/foto-comida)$/;
        const rutas = [...new Set(salida.pantallas.filter(p => p.pintada).map(p => p.ruta))];
        for (const rutaSup of rutas) {
          if (transitorias.test(rutaSup)) { supervision.excluidas.push(rutaSup); continue; }
          P.reiniciarNav();
          irA(rutaSup === 'hoy' ? 'nutricion/recetas' : 'hoy', 0);
          const htmlSup = irA(rutaSup, 0);
          supervision.pantallas++;
          supervision.controlesFlecha += (htmlSup.match(/class="(?:icono|atras|chev)[ "]/g) || []).length;
          supervision.problemas.push(...detectarVuelta(htmlSup, rutaSup, { conOrigen: true }));
          if (/data-a="navAdelante"/.test(htmlSup)) {
            supervision.problemas.push(`${rutaSup}: adelante visible sin adelante real al llegar con paso nuevo`);
          }
        }
      } catch (err) {
        supervision.problemas.push(`la supervisión de navegación se cae: ${err.message}`);
      }
      salida.navegacion = { pasos, problemas, supervision };
    }

    // --- Coach: batería como la de Daniel, con límite por pregunta ---
    const preguntas = escenario === 'ia' ? [] : [
      'Sabes algo de la canela de ceylan y la canela casia',
      '¿Cómo conecto Google Health?',
      '¿Dónde veo mi peso?',
      '¿Qué músculos puedo entrenar hoy?',
      '¿Qué como hoy? ¿Cuánta proteína me falta?',
      '¿Cómo he dormido?',
      '¿Estoy progresando?',
      'Añade al desayuno 20 g de nueces, un yogur natural, un kéfir, un puñado de frutos rojos, un kiwi y una cuchara pequeña de semillas de chia',
      'Si quiero mover un descanso o una sesión de la semana',
      '¿Cuál es la capital de Francia?',
    ];
    for (const q of preguntas) {
      P.ui.coachChat = []; P.ui.coachPensando = false;
      const t0 = Date.now();
      try {
        await Promise.race([
          P.coachEnviar(q),
          new Promise((_, rej) => setTimeout(() => rej(new Error('se quedó «pensando» más de 15 s')), 15000)),
        ]);
        const respuestas = P.ui.coachChat.filter(m => m.rol === 'coach');
        const texto = respuestas.map(m => m.texto || textoVisibleDe(m.html || '')).join(' ');
        const problemas = [];
        if (P.ui.coachPensando) problemas.push('sigue «pensando» al terminar');
        if (!respuestas.length) problemas.push('no llegó ninguna respuesta');
        if (/\bundefined\b|\bNaN\b|\[object/.test(texto)) problemas.push('respuesta con undefined/NaN');
        problemas.push(...detectarRutasCoach(texto, `respuesta a «${q}»`));
        if (/mover un descanso/.test(q) && !/Entrena → Semana/.test(texto)) {
          problemas.push('mover una sesión no se explica por su camino real (Entrena → Semana, botón ⇆)');
        }
        if (escenario === 'vacio' && /0 kg|te faltan 0|0 kcal de objetivo/.test(texto)) problemas.push('cifra inventada sin datos');
        salida.coach.push({ q, ok: !problemas.length, ms: Date.now() - t0, problemas, borrador: P.borrador, texto: texto.slice(0, 300) });
      } catch (err) {
        salida.coach.push({ q, ok: false, ms: Date.now() - t0, problemas: [err.message], borrador: P.borrador });
      }
    }
    // --- Flujos completos simulados (solo en el escenario con datos) ---
    if (escenario === 'datos') {
      const flujo = async (nombre, fn) => {
        const t0 = Date.now();
        try { await fn(); salida.flujos.push({ nombre, ok: true, ms: Date.now() - t0 }); }
        catch (err) { salida.flujos.push({ nombre, ok: false, ms: Date.now() - t0, problemas: [`${err.message} @ ${(err.stack || '').split('\n')[1]?.trim() || ''}`] }); }
      };
      const afirmarH = (c, m) => { if (!c) throw new Error(m); };
      await flujo('crear cuenta sin aceptar la política bloquea', () => {
        afirmarH(P.necesitaReaceptacion({ rgpd: null }), 'sin aceptación no bloquea');
        afirmarH(P.necesitaReaceptacion({ rgpd: { version: '1.4', aceptada: true, finalidades: [] } }),
          'con política antigua no pide re-aceptar');
        const reg = P.registrarConsentimiento(true, { finalidades: ['esencial'] });
        afirmarH(!P.necesitaReaceptacion({ rgpd: reg }), 'aceptando la vigente sigue bloqueando');
        afirmarH(!P.finalidadAutorizada({ rgpd: reg }, 'analitica_ia'),
          'aceptar la política activa la IA sin interruptor aparte');
      });
      await flujo('dictar comida: propuesta sin guardar, confirmar una vez, cancelar no guarda', async () => {
        const antes = JSON.stringify(P.estado.comidas);
        P.ui.coachChat = []; P.ui.coachPensando = false;
        await P.coachEnviar('Añade al desayuno 20 g de nueces y un yogur natural');
        afirmarH(JSON.stringify(P.estado.comidas) === antes, 'se guardó algo sin confirmar');
        const propuesta = P.ui.coachChat.find(m => m.html?.includes('coachAccion'));
        afirmarH(propuesta, 'no llegó la propuesta con botón de confirmar');
        const acc = propuesta.html.match(/data-acc="([^"]+)"/)[1]
          .replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        P.coachAplicar({ acc });
        const trasConfirmar = JSON.stringify(P.estado.comidas);
        afirmarH(trasConfirmar !== antes, 'confirmar no añadió nada al diario');
        P.coachAplicar({ acc });
        afirmarH(JSON.stringify(P.estado.comidas) === trasConfirmar, 'la misma propuesta se añadió dos veces');
      });
      await flujo('marcar series y terminar la sesión guarda en el historial', async () => {
        const histAntes = P.estado.historial.length;
        afirmarH(P.estado.enCurso, 'no hay sesión en curso en el escenario');
        P.marcarSerie(0, 1);
        afirmarH(P.estado.enCurso.ejercicios[0].series[1].hecho, 'la serie no quedó marcada');
        P.estado.enCurso.ejercicios.forEach(ej => ej.series.forEach(s => { s.hecho = true; s.kg ??= 50; s.reps ??= 10; }));
        await P.terminar();
        P.guardarSesion('bien');
        afirmarH(P.estado.historial.length === histAntes + 1, 'la sesión terminada no entró en el historial');
        afirmarH(!P.estado.enCurso, 'la sesión sigue en curso tras terminar');
      });
      await flujo('generar programa con cada preset de gimnasio', () => {
        for (const preset of Object.keys(P.EQUIPAMIENTO)) {
          const plan = P.generarPrograma({ ...perfil, equipamiento: preset });
          afirmarH(plan.sesiones.length >= 1, `preset ${preset}: sin sesiones`);
          for (const s of plan.sesiones) for (const item of s.ejercicios) {
            const ej = P.porId[item.id];
            afirmarH(ej, `preset ${preset}: ejercicio ${item.id} que no existe en el catálogo`);
            if (preset === 'corporal') {
              afirmarH(!['barra', 'mancuernas', 'polea', 'maquinas'].some(q => ej.equipo.includes(q)),
                `peso corporal incluye ${ej.nombre} con material`);
            }
            if (preset === 'basico') {
              afirmarH(!['smith', 'barra-z'].includes(ej.tecnica?.implemento),
                `básico incluye ${ej.nombre} (${ej.tecnica?.implemento})`);
            }
          }
        }
      });
      await flujo('Google Health simulado: fusionar sin pisar lo manual y borrar solo lo traído', () => {
        const medidas = [{ fecha: fechaHace(1), peso: 91, fuente: 'manual' }];
        P.fusionarMedidasGoogle(medidas, [
          { fecha: fechaHace(1), peso: 90.5, grasa: 20.4 },
          { fecha: fechaHace(0), peso: 90.2, grasa: 20.3 },
        ]);
        const fusionadas = medidas;
        const ayer = fusionadas.find(m => m.fecha === fechaHace(1));
        afirmarH(ayer.peso === 91, 'Google pisó un peso manual');
        const actividad = [];
        P.fusionarActividadGoogle(actividad, [{ fecha: fechaHace(0), pasos: 9000, suenoMin: 430 }]);
        P.borrarGoogleHealth(fusionadas, actividad);
        afirmarH(fusionadas.some(m => m.peso === 91), 'borrar lo traído borró lo manual');
        afirmarH(!actividad.length, 'quedan datos de Google tras borrar lo traído');
      });
      await flujo('copiar el día de ayer no duplica ni pierde entradas', () => {
        const comidas = {
          [fechaHace(1)]: { desayuno: [{ id: 'nueces', nombre: 'Nueces', gramos: 20 }], comida: [], snack: [], cena: [] },
          [fechaHace(0)]: { desayuno: [], comida: [], snack: [], cena: [] },
        };
        const copia = P.entradasParaCopiar(comidas, fechaHace(1));
        const total = Object.values(copia).flat().length;
        afirmarH(total === 1, `copiar ayer devuelve ${total} entradas y había 1`);
      });
      await flujo('cambiar ejercicio: alternativas reales y compatibles', () => {
        const item = P.estado.plan.sesiones[0].ejercicios[0];
        const alt = P.alternativas(item.id, P.estado.perfil);
        afirmarH(Array.isArray(alt), 'alternativas no devuelve lista');
        for (const a of alt) afirmarH(P.porId[a.id], `alternativa ${a.id} que no existe`);
      });
      await flujo('contadores reales: recetas y alimentos tras cargar catálogos', async () => {
        await P.cargarCatalogosAlimentos();
        afirmarH(P.RECETAS.length === 220, `recetas reales ${P.RECETAS.length}, se esperaban 220`);
        afirmarH(P.RECETAS.every(r => r && r.id), 'hay recetas hueco sin id');
        afirmarH(P.ALIMENTOS.length >= 700, `alimentos ${P.ALIMENTOS.length}, catálogo incompleto`);
        const ids = new Set(P.ALIMENTOS.map(a => a.id));
        afirmarH(ids.size === P.ALIMENTOS.length, 'alimentos con id duplicado');
      });
      await flujo('aviso de actualización espera durante el entrenamiento y reaparece al terminar (2.78)', () => {
        const aviso = document.getElementById('avisoActualizacion');
        const modalEl = document.querySelector('#modal');
        const copia = {
          enCurso: P.estado.enCurso, carreraEnCurso: P.estado.carreraEnCurso,
          disponible: P.VERSIONES.disponible, diferida: P.VERSIONES._diferidaHasta,
        };
        try {
          P.estado.enCurso = null; P.estado.carreraEnCurso = null;
          P.temporizador.id = null; P.temporizador.fin = 0; modalEl.open = false;
          P.VERSIONES.disponible = '2.79'; P.VERSIONES._diferidaHasta = 0; P.VERSIONES._avisoPendiente = null;
          aviso.hidden = true; P.avisarActualizacion('2.79');
          afirmarH(!aviso.hidden, 'sin entrenar, el aviso no sale');
          const esperaYReaparece = (que, activar, desactivar) => {
            aviso.hidden = true; activar();
            P.avisarActualizacion('2.79');
            afirmarH(aviso.hidden, `con ${que} el aviso se pinta en mitad del entrenamiento`);
            P.revisarAvisoActualizacion();
            afirmarH(aviso.hidden, `con ${que} el aviso reaparece antes de terminar`);
            desactivar(); P.revisarAvisoActualizacion();
            afirmarH(!aviso.hidden, `al terminar ${que} el aviso en espera no reaparece`);
          };
          esperaYReaparece('sesión en curso',
            () => { P.estado.enCurso = { nombre: 'Empuje A', ejercicios: [] }; },
            () => { P.estado.enCurso = null; });
          esperaYReaparece('running en curso',
            () => { P.estado.carreraEnCurso = { nombre: 'Carrera suave', bloques: [] }; },
            () => { P.estado.carreraEnCurso = null; });
          esperaYReaparece('descanso activo',
            () => { P.temporizador.id = 1; P.temporizador.fin = Date.now() + 60000; },
            () => { P.temporizador.id = null; P.temporizador.fin = 0; });
          esperaYReaparece('ventana abierta',
            () => { modalEl.open = true; },
            () => { modalEl.open = false; });
          // «Más tarde» difiere 24 h por cualquier vía y luego reaparece.
          aviso.hidden = true; P.diferirAvisoActualizacion(24);
          P.avisarActualizacion('2.79'); P.revisarAvisoActualizacion();
          afirmarH(aviso.hidden, '«Más tarde» no difiere el aviso');
          afirmarH(P.VERSIONES._diferidaHasta > Date.now() + 23 * 3600000, 'el diferido no es de unas 24 h');
          P.VERSIONES._diferidaHasta = 0; P.revisarAvisoActualizacion();
          afirmarH(!aviso.hidden, 'pasado el diferido el aviso no reaparece');
        } finally {
          P.estado.enCurso = copia.enCurso; P.estado.carreraEnCurso = copia.carreraEnCurso;
          P.VERSIONES.disponible = copia.disponible; P.VERSIONES._diferidaHasta = copia.diferida;
          P.VERSIONES._avisoPendiente = null; P.temporizador.id = null; P.temporizador.fin = 0;
          modalEl.open = false; aviso.hidden = true;
        }
      });
      await flujo('publicada con la app abierta: primer plano y botón manual la detectan, con freno (2.82)', async () => {
        const aviso = document.getElementById('avisoActualizacion');
        const copia = {
          enCurso: P.estado.enCurso, disponible: P.VERSIONES.disponible,
          swDisponible: P.VERSIONES.swDisponible, diferida: P.VERSIONES._diferidaHasta,
          cache: P.VERSIONES._manifiestoCache, ultima: P.VERSIONES.ultimaComprobacion,
          intento: P.VERSIONES._ultimoIntento, changelog: P.VERSIONES.changelog,
        };
        const fetchAntes = globalThis.fetch;
        let servidor = { appVersion: P.VERSIONES.instalada, swVersion: 'dantal-v0', changelog: [] };
        let peticiones = 0; let ultimaUrl = '';
        globalThis.fetch = async url => {
          peticiones++; ultimaUrl = String(url);
          return { ok: true, json: async () => servidor };
        };
        try {
          P.estado.enCurso = null; P.temporizador.id = null; P.temporizador.fin = 0;
          // App abierta antes de publicar: manifiesto guardado = la suya.
          P.VERSIONES._manifiestoCache = { ...servidor };
          P.VERSIONES.disponible = P.VERSIONES.instalada;
          P.VERSIONES._diferidaHasta = 0; P.VERSIONES._avisoPendiente = null;
          P.VERSIONES.ultimaComprobacion = Date.now() - 3600000; P.VERSIONES._ultimoIntento = 0;
          aviso.hidden = true;
          // Se publica una nueva con la app en segundo plano…
          servidor = { appVersion: '9.99', swVersion: 'dantal-v99.0', changelog: [] };
          // …y al volver a primer plano (comprobación automática) se ve.
          await P.comprobarActualizaciones();
          afirmarH(P.VERSIONES.disponible === '9.99',
            `primer plano no detecta la publicada (disponible ${P.VERSIONES.disponible})`);
          afirmarH(!aviso.hidden, 'detectada en primer plano pero el aviso no sale');
          afirmarH(ultimaUrl.includes('?t='), 'el manifiesto no se pidió fresco (sin marca de tiempo)');
          // Freno: otra vuelta inmediata no vuelve a pedir.
          servidor = { appVersion: '9.100', swVersion: 'dantal-v99.1', changelog: [] };
          await P.comprobarActualizaciones();
          afirmarH(peticiones === 1 && P.VERSIONES.disponible === '9.99',
            `sin freno: ${peticiones} peticiones seguidas al cambiar de app`);
          // Botón manual: busca de verdad pese al freno y a lo guardado.
          await P.comprobarActualizaciones(true);
          afirmarH(peticiones === 2 && P.VERSIONES.disponible === '9.100',
            'el botón manual reutiliza lo guardado y no ve la nueva');
          // Entrenando sigue silencioso aunque la detecte el botón manual.
          aviso.hidden = true;
          P.estado.enCurso = { nombre: 'Empuje A', ejercicios: [] };
          servidor = { appVersion: '9.101', swVersion: 'dantal-v99.2', changelog: [] };
          await P.comprobarActualizaciones(true);
          afirmarH(P.VERSIONES.disponible === '9.101' && aviso.hidden,
            'el aviso compite con la sesión en curso');
          P.estado.enCurso = null; P.revisarAvisoActualizacion();
          afirmarH(!aviso.hidden, 'al terminar la sesión el aviso detectado no reaparece');
        } finally {
          globalThis.fetch = fetchAntes;
          P.estado.enCurso = copia.enCurso;
          P.VERSIONES.disponible = copia.disponible; P.VERSIONES.swDisponible = copia.swDisponible;
          P.VERSIONES._diferidaHasta = copia.diferida; P.VERSIONES._manifiestoCache = copia.cache;
          P.VERSIONES.ultimaComprobacion = copia.ultima; P.VERSIONES._ultimoIntento = copia.intento;
          P.VERSIONES.changelog = copia.changelog; P.VERSIONES._avisoPendiente = null;
          aviso.hidden = true;
        }
      });
      await flujo('Hoy ligera: running visible, sin duplicados y registro directo (2.78)', () => {
        const hoyStr = fechaHace(0), futuro = fechaHace(-2);
        const copia = {
          agenda: P.estado.plan.agenda, carrera: P.estado.carrera,
          enCurso: P.estado.enCurso, carreraEnCurso: P.estado.carreraEnCurso,
          nutricion: P.estado.nutricion,
        };
        const cita = (fecha, estadoCita) => ({ id: `c-${fecha}-${estadoCita}`, fecha, sesion: 0, semana: 1, estado: estadoCita });
        const carreraEn = fecha => ({ perfil: copia.carrera?.perfil || null, hechas: [],
          plan: { sesiones: [{ id: 'r-prueba', fecha, nombre: 'Carrera suave de prueba', desc: 'Suave', min: 30, km: 5, estado: 'pendiente' }] } });
        const bloques = html => (html.match(/class="hero"/g) || []).length
          + (html.match(/class="verbos"/g) || []).length
          + (html.match(/class="ciencia-revista"/g) || []).length
          + (html.match(/Running de hoy|Running en curso/g) || []).length;
        const comun = (html, que) => {
          afirmarH(bloques(html) <= 4, `${que}: Hoy gana bloques (${bloques(html)})`);
          afirmarH(!html.includes('class="coach-hoy"'), `${que}: la tarjeta del coach sigue duplicando el botón fijo`);
          afirmarH(html.includes('Preguntar a tu coach'), `${que}: sin botón fijo del coach`);
          afirmarH(html.includes('data-a="registroComidaDirecto"'), `${que}: sin botón directo de registrar comida`);
          afirmarH(html.includes('ciencia-revista'), `${que}: Ciencia en claro no queda compacta en Hoy`);
          afirmarH(!/próxima:/i.test(html), `${que}: la fila Entrena repite la próxima sesión`);
        };
        try {
          P.estado.enCurso = null; P.estado.carreraEnCurso = null;
          // Sesión hoy
          P.estado.plan.agenda = [cita(hoyStr, 'pendiente')]; P.estado.carrera = carreraEn(futuro);
          let html = P.inicio(); comun(html, 'sesión hoy');
          afirmarH(html.includes('Entrena · Hoy') && !html.includes('Running de hoy'), 'sesión hoy mal pintada');
          // Descanso
          P.estado.plan.agenda = [cita(futuro, 'pendiente')];
          html = P.inicio(); comun(html, 'descanso');
          afirmarH(html.includes('Día de descanso') && !html.includes('Running de hoy'), 'descanso mal pintado');
          // Hecha
          P.estado.plan.agenda = [cita(hoyStr, 'hecha'), cita(futuro, 'pendiente')];
          html = P.inicio(); comun(html, 'hecha');
          afirmarH(html.includes('Sesión completada'), 'sesión hecha no se anuncia');
          // En curso
          P.estado.enCurso = { nombre: 'Empuje A', ejercicios: [{ series: [{ hecho: true }] }] };
          html = P.inicio(); comun(html, 'en curso');
          afirmarH(html.includes('Continuar entrenamiento'), 'en curso no ofrece continuar');
          P.estado.enCurso = null;
          // Carrera hoy sin fuerza: no es «Día de descanso»
          P.estado.plan.agenda = [cita(futuro, 'pendiente')]; P.estado.carrera = carreraEn(hoyStr);
          html = P.inicio(); comun(html, 'carrera hoy');
          afirmarH(html.includes('Hoy toca running') && html.includes('Running de hoy')
            && html.includes('Empezar la carrera') && !html.includes('Día de descanso'),
            'carrera hoy no se ve en Hoy o sigue diciendo descanso');
          // Fuerza + carrera el mismo día: las dos, sin competir
          P.estado.plan.agenda = [cita(hoyStr, 'pendiente')];
          html = P.inicio(); comun(html, 'fuerza+carrera');
          afirmarH(html.includes('Entrena · Hoy') && html.includes('Empezar la carrera'),
            'fuerza y carrera el mismo día no se ven las dos');
          // Sin metas de nutrición: sin cifra inventada y con registro directo
          P.estado.nutricion = {};
          html = P.inicio(); comun(html, 'sin metas');
          afirmarH(!/Te quedan/.test(html), 'sin metas inventa un restante');
        } finally {
          P.estado.plan.agenda = copia.agenda; P.estado.carrera = copia.carrera;
          P.estado.enCurso = copia.enCurso; P.estado.carreraEnCurso = copia.carreraEnCurso;
          P.estado.nutricion = copia.nutricion;
        }
      });
      await flujo('acceso con identidad y registro con política y edad sin premarcar (2.78)', () => {
        const acceso = P.loginNube();
        afirmarH(acceso.includes('Entrena · Nutre · Evoluciona'), 'el acceso no enseña el eslogan');
        afirmarH(acceso.includes('Tu entrenamiento. Tu alimentación. Tu evolución.'), 'el acceso no enseña la frase de marca');
        afirmarH(/class="btn" href="#registro">Crear mi plan personalizado</.test(acceso),
          'sin botón principal «Crear mi plan personalizado» al registro de siempre');
        afirmarH(acceso.includes('id="formNubeLogin"') && acceso.includes('Entrar'),
          'entrar con cuenta existente no queda visible');
        afirmarH(acceso.indexOf('Crear mi plan personalizado') < acceso.indexOf('formNubeLogin'),
          'el formulario frío sigue siendo lo primero');
        const registro = P.registroNube();
        afirmarH(registro.includes('name="aceptaPolitica"') && registro.includes('name="declaraMayorEdad"'),
          'el registro pierde política o declaración de edad');
        afirmarH(!/name="(aceptaPolitica|declaraMayorEdad)"[^>]*checked/.test(registro),
          'política o edad vienen premarcadas');
        afirmarH(registro.includes('versión 1.5') && registro.includes('18 años o más'),
          'el registro no enseña política v1.5 y edad 18');
        afirmarH(/id="btnRegistroNube" disabled/.test(registro), 'crear cuenta no nace deshabilitado hasta aceptar');
      });

    }
    if (escenario === 'ia') {
      // --- Casos dorados del router + red simulada tipo MSW (2.68) ---
      // Cada caso declara la vía esperada: 'ia' = exactamente 1 petición
      // al servidor y su respuesta; 'local' = 0 peticiones y respuesta
      // local segura. Así se caza el secuestro de la canela (2.68): el
      // motor local respondió Press de banca y ni llegó petición a
      // coach-ia (confirmado en los registros de Supabase).
      const peticiones = [];
      globalThis.fetch = async (url, opciones = {}) => {
        const u = String(url);
        if (!u.includes('/functions/v1/coach-ia')) {
          throw new Error(`petición no declarada en pruebas: ${u}`);
        }
        peticiones.push({ url: u, metodo: opciones.method || 'GET',
          cabeceras: opciones.headers || {}, cuerpo: opciones.body || '' });
        // La IA simulada responde como la de la captura de Daniel
        // (2026-12-27): con rutas internas. El saneado debe traducirlas
        // antes de enseñarlas; si alguna llega a la burbuja, falla.
        return { ok: true, status: 200,
          text: async () => JSON.stringify({ texto: 'Respuesta de la IA de prueba. Ve a **#programa/carta** (Sesión a la carta) o gestiónalo desde #ajustes/perfil y #ruta/inventada.' }) };
      };
      const dorados = [
        // La pregunta exacta de Daniel y su familia: nunca un ejercicio.
        ['Para que sirve la canela de Ceilán, a qué hora se toma y por la casia es mala', 'local', 'Press de banca'],
        ['Para que sirve la canela de ceylan a qué hora se toma porque es mala la de casia', 'local', 'Press de banca'],
        ['Sabes algo de la canela de ceylan y la canela casia', 'local', 'Press de banca'],
        ['¿Para qué sirve la creatina?', 'local', null],
        ['¿A qué hora tomo el magnesio?', 'local', null],
        ['¿Qué suplemento tomo para dormir mejor?', 'ia', null],
        ['¿Puedo cenar canela?', 'local', null],
        ['¿Cuánta proteína tiene la canela?', 'ia', null],
        ['¿Cuánto tiempo tarda en hacer efecto la creatina?', 'local', null],
        ['¿Qué pasos sigo para hacer pan casero?', 'ia', null],
        ['Me duele la rodilla, ¿qué tomo?', 'ia', null],
        ['¿Cuál es la capital de Francia?', 'ia', null],
        // Local seguro: datos de Daniel o tema de la app, sin llamar a la IA.
        ['¿Cómo se hace el press de banca?', 'local', null],
        ['¿Para qué sirve el press de banca?', 'local', null],
        ['¿Qué músculos puedo entrenar hoy?', 'local', null],
        ['¿Cómo conecto Google Health?', 'local', null],
        ['Si quiero mover un descanso o una sesión de la semana', 'local', null],
        ['¿Cuánta proteína me falta hoy?', 'local', null],
        ['¿Cómo he dormido?', 'local', null],
      ];
      // Frases generadas (semilla fija por construcción): alimentos y
      // suplementos × patrones que antes disparaban temas locales.
      for (const x of ['la canela', 'el jengibre', 'la cúrcuma', 'el magnesio', 'la creatina', 'el kéfir']) {
        dorados.push([`¿Para qué sirve ${x}?`, 'local', 'Press de banca']);
        dorados.push([`¿A qué hora se toma ${x}?`, 'local', null]);
      }
      for (const [q, via, prohibido] of dorados) {
        P.ui.coachChat = []; P.ui.coachPensando = false;
        const antes = peticiones.length;
        const t0 = Date.now();
        try {
          await Promise.race([P.coachEnviar(q),
            new Promise((_, rej) => setTimeout(() => rej(new Error('se quedó «pensando» >15 s')), 15000))]);
          const hechas = peticiones.length - antes;
          const texto = P.ui.coachChat.filter(m => m.rol === 'coach')
            .map(m => m.texto || textoVisibleDe(m.html || '')).join(' ');
          const problemas = [];
          if (via === 'ia' && hechas !== 1) problemas.push(`debía llegar 1 petición a la IA y llegaron ${hechas} (secuestrada en local)`);
          if (via === 'ia' && !/Respuesta de la IA de prueba/.test(texto)) problemas.push('no se mostró la respuesta de la IA');
          if (via === 'local' && hechas !== 0) problemas.push(`respuesta local segura pero llamó a la IA ${hechas} vez/veces`);
          if (prohibido && texto.includes(prohibido)) problemas.push(`responde «${prohibido}» a una pregunta que no es de ese ejercicio`);
          problemas.push(...detectarRutasCoach(texto, `respuesta a «${q}»`));
          if (P.ui.coachPensando) problemas.push('sigue «pensando»');
          salida.dorados.push({ q, via, ok: !problemas.length, ms: Date.now() - t0, problemas, peticiones: hechas });
        } catch (err) {
          salida.dorados.push({ q, via, ok: false, ms: Date.now() - t0, problemas: [err.message] });
        }
      }
      // Contrato cliente→servidor de la última petición registrada.
      const ult = peticiones[peticiones.length - 1] || {};
      let cuerpo = {};
      try { cuerpo = JSON.parse(ult.cuerpo || '{}'); } catch { /* se marca abajo */ }
      salida.contrato = {
        metodo: ult.metodo, ruta: /\/functions\/v1\/coach-ia$/.test(ult.url || ''),
        autorizacion: /^Bearer /.test(ult.cabeceras?.Authorization || ult.cabeceras?.authorization || ''),
        apikey: Boolean(ult.cabeceras?.apikey || ult.cabeceras?.Apikey),
        mensajes: Array.isArray(cuerpo.mensajes) && cuerpo.mensajes.length > 0
          && cuerpo.mensajes.every(m => ['user', 'assistant'].includes(m.rol) && typeof m.texto === 'string'),
        maxMensajes: Array.isArray(cuerpo.mensajes) ? cuerpo.mensajes.length : 0,
        contexto: typeof cuerpo.contexto === 'string',
      };
      // --- Historial limpio: secuencia e instantánea semántica (2.68) ---
      P.ui.coachChat = [];
      for (let i = 1; i <= 20; i++) {
        P.ui.coachChat.push({ rol: 'usuario', texto: `Pregunta antigua número ${i}` });
        P.ui.coachChat.push({ rol: 'coach', texto: `Respuesta antigua número ${i} con bastante texto para ocupar sitio en la hoja del coach.` });
      }
      const htmlHoja = P.coachHojaHTML();
      const visible = textoVisibleDe(htmlHoja.replace(/<details[\s\S]*?<\/details>/g, ' '));
      salida.historial = {
        plegado: /Conversación anterior \(38 mensajes\)/.test(htmlHoja),
        ultimoVisible: visible.includes('Pregunta antigua número 20'),
        primeroOculto: !visible.includes('Pregunta antigua número 1 '),
        nuevaConversacion: htmlHoja.includes('Nueva conversación'),
        caracteresVisibles: visible.length,
      };
      // --- IA simulada: éxito, error, espera agotada, sin red, sin sesión ---
      const llm = await import(new URL('./llm.js', `file://${join(RAIZ, 'js')}/`).href);
      const casosIA = [
        ['éxito del servidor', async () => ({ ok: true, status: 200, text: async () => JSON.stringify({ texto: 'La de Ceilán tiene menos cumarina que la casia. Míralo en #nutricion/receta/pos_012.' }) }), r => r.ok && /Ceilán/.test(r.texto) && !detectarRutasCoach(r.texto).length],
        ['error HTTP 502', async () => ({ ok: false, status: 502, text: async () => JSON.stringify({ error: 'La IA no está disponible ahora.' }) }), r => !r.ok && Boolean(r.error)],
        ['respuesta rara sin texto', async () => ({ ok: true, status: 200, text: async () => '{"otra":1}' }), r => !r.ok && /no ha devuelto/.test(r.error)],
        ['espera agotada (abortada)', async () => { const e = new Error('aborted'); e.name = 'AbortError'; throw e; }, r => !r.ok && /tardado demasiado/.test(r.error)],
        ['sin red', async () => { throw new Error('Failed to fetch'); }, r => !r.ok && /conectar/.test(r.error)],
      ];
      // La sesión simulada se siembra antes de cargar la app en el
      // escenario «ia» (nube.js la lee al cargar); aquí solo se usa.
      for (const [nombre, fetchFalso, vale] of casosIA) {
        const t0 = Date.now();
        globalThis.fetch = fetchFalso;
        try {
          const r = await Promise.race([
            llm.chatear({ mensajes: [{ rol: 'usuario', texto: 'Sabes algo de la canela de ceylan y la canela casia' }], contexto: '', cfg: { proveedor: '', clave: '', modelo: '' } }),
            new Promise((_, rej) => setTimeout(() => rej(new Error('chatear se quedó colgado >10 s')), 10000)),
          ]);
          salida.ia.push({ nombre, ok: Boolean(vale(r)), ms: Date.now() - t0, detalle: r.ok ? r.texto : r.error });
        } catch (err) {
          salida.ia.push({ nombre, ok: false, ms: Date.now() - t0, detalle: err.message });
        }
      }
      globalThis.fetch = async () => { throw new Error('sin red en pruebas'); };
    }
    salida.erroresConsola = erroresConsola.slice(0, 10);
  } catch (err) {
    salida.errores.push(`carga de la app: ${err.message}`);
  } finally {
    console.error = errorOriginal;
    try { unlinkSync(tmp); } catch { /* ya borrado */ }
  }
  // Salir solo cuando la tubería ha vaciado: con más variantes de
  // detalle el resultado pasa de 140 KB y process.exit() inmediato lo
  // truncaba a mitad de JSON («resultado ilegible» en el padre, 2.74).
  await new Promise(resolver => process.stdout.write(`\n__RESULTADO__${JSON.stringify(salida)}\n`, resolver));
  process.exit(0);
}

// =====================================================================
// Padre: pruebas estáticas + hijos por escenario + autoprueba histórica
// + búsqueda de errores desconocidos (datos extremos con semilla fija,
// flujos e invariantes). Todo con límite de tiempo.
// =====================================================================
function ejecutarHijo(escenario, extra = []) {
  return new Promise((resolver) => {
    const hijoProc = spawn(process.execPath,
      [fileURLToPath(import.meta.url), '--hijo', escenario, ...extra],
      { cwd: RAIZ, stdio: ['ignore', 'pipe', 'pipe'] });
    let salida = ''; let errores = '';
    const temporizador = setTimeout(() => {
      hijoProc.kill('SIGKILL');
      resolver({ escenario, colgado: true, errores: `el hijo de «${escenario}» se pasó de ${LIMITE_HIJO_MS / 1000} s y fue detenido` });
    }, LIMITE_HIJO_MS);
    hijoProc.stdout.on('data', d => { salida += d; });
    hijoProc.stderr.on('data', d => { errores += d; });
    hijoProc.on('close', () => {
      clearTimeout(temporizador);
      const m = salida.match(/__RESULTADO__(\{[\s\S]*\})/);
      if (!m) { resolver({ escenario, errores: `sin resultado (${errores.slice(0, 400)})` }); return; }
      try { resolver(JSON.parse(m[1])); }
      catch (e) { resolver({ escenario, errores: `resultado ilegible: ${e.message}` }); }
    });
  });
}

function ejecutarScript(ruta, limiteMs = 60000) {
  const r = spawnSync(process.execPath, [join(RAIZ, ruta)], { cwd: RAIZ, encoding: 'utf8', timeout: limiteMs });
  return { ok: r.status === 0, salida: `${r.stdout || ''}${r.stderr || ''}`.trim() };
}

const archivosJS = () => [
  ...readdirSync(join(RAIZ, 'js')).filter(f => f.endsWith('.js')).map(f => `js/${f}`),
  ...readdirSync(join(RAIZ, 'js/hsn')).filter(f => f.endsWith('.js')).map(f => `js/hsn/${f}`),
  'sw.js',
  ...readdirSync(join(RAIZ, 'scripts')).filter(f => f.endsWith('.mjs')).map(f => `scripts/${f}`),
];

async function principal() {
  const rapido = process.argv.includes('--rapido');
  const t0 = Date.now();
  console.log('DanTal · pruebas como las de Daniel en su móvil');
  console.log('================================================');

  // ---------- 7. Arranque, versiones y sintaxis ----------
  grupo('Arranque y peso');
  await prueba('sintaxis de todo el JS', () => {
    const malos = [];
    for (const f of archivosJS()) {
      const r = spawnSync(process.execPath, ['--check', join(RAIZ, f)], { encoding: 'utf8', timeout: 10000 });
      if (r.status !== 0) malos.push(`${f}: ${(r.stderr || '').split('\n')[0]}`);
    }
    afirmarSin(malos, 'archivos con sintaxis rota (la app no arrancaría)');
    return `${archivosJS().length} archivos`;
  }, 120000);
  await prueba('versiones coherentes (app, service worker, index, manifiesto)', () => {
    const manifiesto = JSON.parse(leer('version-manifest.json'));
    const app = leer('js/app.js').match(/APP_VERSION = '([\d.]+)'/)?.[1];
    const sw = leer('sw.js').match(/const VERSION = '([^']+)'/)?.[1];
    const vIndex = [...leer('index.html').matchAll(/\?v=([\d.]+)/g)].map(m => m[1]);
    afirmar(app === manifiesto.appVersion, `app.js dice ${app} y el manifiesto ${manifiesto.appVersion}`);
    afirmar(sw === manifiesto.swVersion, `sw.js dice ${sw} y el manifiesto ${manifiesto.swVersion}`);
    afirmar(vIndex.length && vIndex.every(v => v === sw.replace('dantal-v', '')),
      `index.html lleva ?v=${[...new Set(vIndex)].join(',')} y el service worker ${sw}`);
    afirmar(manifiesto.changelog?.[0]?.version === manifiesto.appVersion,
      'la primera entrada del changelog no es la versión actual');
    return `versión ${app} · ${sw}`;
  });
  await prueba('CSP presente y sha256 del script del tema al día (LF)', () => {
    const html = leer('index.html').replace(/\r\n/g, '\n');
    const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1] || '';
    afirmar(csp, 'falta la meta Content-Security-Policy en index.html');
    afirmar(html.indexOf('Content-Security-Policy') < html.indexOf('<meta name="viewport"'),
      'la CSP debe ir justo tras el charset, antes del resto del head');
    const scriptTema = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] || '';
    afirmar(scriptTema.includes('mientrenamiento:tema'), 'no se encontró el script del tema');
    const hash = createHash('sha256').update(scriptTema, 'utf8').digest('base64');
    afirmar(csp.includes(`'sha256-${hash}'`),
      `el sha256 de la CSP no coincide con el script del tema (recalculado: sha256-${hash}); actualízalo en index.html`);
    const scriptSrc = csp.match(/script-src ([^;]+)/)?.[1] || '';
    afirmar(!scriptSrc.includes("'unsafe-inline'"), "script-src no debe llevar 'unsafe-inline'");
    return `sha256-${hash}`;
  });
  await prueba('precarga del service worker dentro de presupuesto y sin catálogos pesados', () => {
    const sw = leer('sw.js');
    const lista = sw.match(/const ARCHIVOS = \[([\s\S]*?)\];/)?.[1] || '';
    const rutas = [...lista.matchAll(/'(\.\/[^']*)'/g)].map(m => m[1]);
    let bytes = 0; const faltan = []; const pesados = [];
    for (const r of rutas) {
      const f = r === './' ? 'index.html' : r.slice(2);
      if (!existsSync(join(RAIZ, f))) { faltan.push(r); continue; }
      const tam = statSync(join(RAIZ, f)).size;
      bytes += tam;
      // Catálogos diferidos conocidos: si entran en la precarga, cada
      // actualización los re-descarga (el error de la fase J).
      if (/hsn\/parte|alimentos-naturales|alimentos-importados|recetas-catalogo|medios-locales/.test(f)) {
        pesados.push(`${f} (${(tam / 1048576).toFixed(2)} MiB)`);
      }
    }
    afirmarSin(faltan, 'archivos de precarga que no existen (la actualización fallaría entera)');
    afirmarSin(pesados, 'catálogos pesados en la precarga (cada actualización los re-descargaría)');
    afirmar(!rutas.includes('./version-manifest.json'), 'version-manifest precargado pese a pedirse siempre a red');
    afirmar(bytes < 3 * 1048576, `precarga de ${(bytes / 1048576).toFixed(2)} MiB, sobre el presupuesto de 3 MiB`);
    return `${rutas.length} archivos · ${(bytes / 1048576).toFixed(2)} MiB`;
  });

  // ---------- 3. Botones, navegación y sombreado ----------
  grupo('Botones y navegación');
  await prueba('ningún sombreado mortal `const x = x(...)` en todo el JS', () => {
    const hallazgos = archivosJS()
      // Fuera catálogos de datos y esta herramienta (trae el patrón de
      // ejemplo en su autoprueba y en comentarios).
      .filter(f => !/catalogo|importados|naturales/.test(f) && f !== 'scripts/probar-app.mjs')
      .flatMap(f => detectarSombreado(
        leer(f).split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n'), f));
    afirmarSin(hallazgos, 'sombreados que dejan pantallas muertas');
    return '0 patrones';
  });
  await prueba('toda acción de botón tiene handler (auditoría existente)', () => {
    const r = ejecutarScript('scripts/auditar-acciones.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return r.salida.split('\n').slice(0, 3).join(' · ');
  });
  await prueba('las 5 pestañas de la barra llevan a pantallas reales', () => {
    const index = leer('index.html');
    const destinos = [...index.matchAll(/<a href="#([^"]+)" data-v=/g)].map(m => m[1]);
    afirmar(destinos.length === 4, `se esperaban 4 destinos con enlace y hay ${destinos.length}`);
    const app = leer('js/app.js');
    for (const d of destinos) {
      afirmar(new RegExp(`\\^[^\\n]*\\b${d}\\b[^\\n]*\\$`).test(app), `la pestaña #${d} no tiene ruta`);
    }
    afirmar(/data-a="registroRapido"/.test(index), 'la estrella central no tiene acción');
    return destinos.map(d => `#${d}`).join(' · ') + ' · estrella';
  });

  // ---------- 2. Nada se desliza de lado (CSS) ----------
  grupo('Nada se desliza de lado');
  await prueba('CSS sin anchos que empujen la página en el móvil', () => {
    afirmarSin(detectarCssLateral(leer('css/estilos.css')), 'riesgos de desplazamiento lateral');
    return 'red general + tablas en su contenedor';
  });
  await prueba('elementos fijos no tapan la navegación ni roban toques', () => {
    const css = leer('css/estilos.css');
    afirmar(/\.toast\s*\{[^}]*pointer-events:\s*none/.test(css), 'el aviso breve (toast) roba toques');
    afirmar(/\.nav\s*\{[^}]*position:\s*fixed[^}]*bottom:\s*0/.test(css), 'la barra inferior no está fija abajo');
    afirmar(/\.coach-fab\s*\{[^}]*bottom:\s*calc\((7[6-9]|8\d)px/.test(css), 'el botón del coach puede tapar la barra inferior');
    return 'toast sin toques · barra y coach en su sitio';
  });

  await prueba('ficha de receta en bloque, sin columnas estrechas (2.73)', () => {
    const app = leer('js/app.js'); const css = leer('css/estilos.css');
    afirmar(app.includes('<div class="tarjeta receta-ficha">'), 'la ficha no tiene clase propia');
    afirmar((app.match(/tarjeta receta-card/g) || []).length === 1, 'receta-card debe quedar solo en el listado');
    afirmar(/\.receta-ficha \{ display: block;/.test(css), 'la ficha no fluye en bloque');
    afirmar(css.includes('.receta-ficha .receta-cats .chip { max-width: 100%; white-space: normal;'), 'etiquetas de la ficha sin envolver');
    afirmar(css.includes('.receta-ficha .dieta-badge { white-space: normal;'), 'distintivos de la ficha sin envolver');
    afirmar(app.includes('descripcionFichaReceta'), 'la descripción puede repetir título y preparación');
    afirmarSin(detectarFichaEnFila(app, css), 'ficha de receta en fila');
    const appAntes = 'function nutricionReceta(id) { return `<div class="tarjeta receta-card">`; }';
    afirmar(detectarFichaEnFila(appAntes, css).length === 1, 'el detector no caza la ficha de la captura');
    return 'ficha vertical · listado intacto · etiquetas y distintivos dentro';
  });

  await prueba('el detector generalizado caza la ficha anterior a la 2.73 y pasa la actual (2.74)', () => {
    // HTML/CSS simulados de antes de la 2.73: ficha sobre la celda en
    // fila del listado, descripción que repite título y preparación y
    // distintivo largo sin envolver.
    const cssAntes = [
      '.tarjeta { display: block; }',
      '.receta-card { display: flex; align-items: center; gap: 10px; }',
      '.dieta-badge { display: inline-block; white-space: nowrap; }',
      '.chip { white-space: nowrap; }',
    ].join('\n');
    const htmlAntes = `<div class="tarjeta receta-card">
      <h2>Batido de proteína con agua de coco y mango</h2>
      <p>Batido de proteína con agua de coco y mango. Preparación: mezclar todo y servir frío.</p>
      <div class="chips"><span class="chip">desayunos</span></div>
      <span class="dieta-badge">Sin gluten: clasificación desconocida por falta de datos</span>
    </div>`;
    const cazados = detectarFichaDetalle(htmlAntes, cssAntes,
      { nombre: 'ficha de antes', titulo: 'Batido de proteína con agua de coco y mango' });
    afirmar(cazados.length >= 3,
      `el detector solo caza ${cazados.length} de los fallos de antes: ${cazados.join(' | ')}`);
    // La misma ficha con el CSS actual y la estructura de la 2.73 pasa.
    const css = leer('css/estilos.css');
    const htmlBien = `<div class="tarjeta receta-ficha">
      <div class="fila receta-ficha-cab"><h2>Batido de proteína con agua de coco y mango</h2><span class="receta-estado calculado">calculado</span></div>
      <p class="receta-descripcion">Cremoso y frío, para después de entrenar.</p>
      <div class="chips receta-cats"><span class="chip on">desayunos</span></div>
      <div class="receta-dietas ficha"><span class="dieta-badge desconocida">Sin gluten: <b>desconocida</b></span></div>
    </div>`;
    afirmarSin(detectarFichaDetalle(htmlBien, css,
      { nombre: 'ficha actual', titulo: 'Batido de proteína con agua de coco y mango' }),
      'la ficha actual no pasa el detector generalizado');
    return `${cazados.length} fallos cazados en la ficha de antes (fila, título repetido, distintivo sin envolver) · la actual pasa`;
  });
  await prueba('registro de regresiones por clase, con origen y comprobación real (2.74)', () => {
    const herramienta = leer('scripts/probar-app.mjs');
    afirmar(REGISTRO_REGRESIONES.length === 65, `registro con ${REGISTRO_REGRESIONES.length} clases, se esperaban 65`);
    for (const r of REGISTRO_REGRESIONES) {
      afirmar(r.clase && r.origen, `entrada sin clase u origen: ${JSON.stringify(r)}`);
      if (r.estado === 'hueco') {
        afirmar(!r.comprobacion && r.hueco,
          `«${r.clase}» declarada hueco pero con comprobación inventada o sin fase que la cubra`);
      } else {
        afirmar(r.comprobacion && herramienta.includes(r.comprobacion),
          `«${r.clase}»: la comprobación «${r.comprobacion}» no existe en la herramienta`);
        if (r.extra) afirmar(herramienta.includes(r.extra),
          `«${r.clase}»: la comprobación extra «${r.extra}» no existe en la herramienta`);
        if (r.estado === 'parcial') afirmar(r.hueco, `«${r.clase}» parcial sin declarar su hueco`);
      }
    }
    const automaticas = REGISTRO_REGRESIONES.filter(r => r.estado === 'automática').length;
    const parciales = REGISTRO_REGRESIONES.filter(r => r.estado === 'parcial').length;
    const huecos = REGISTRO_REGRESIONES.filter(r => r.estado === 'hueco').length;
    return `${REGISTRO_REGRESIONES.length} clases: ${automaticas} con comprobación automática, ${parciales} parciales con hueco declarado, ${huecos} hueco conocido (temporizador, fase de navegador)`;
  });


  await prueba('duración del generador en banda ±10 % o topes de volumen declarados', async () => {
    const Gen = await import(new URL('../js/generador.js', import.meta.url));
    let total = 0, enBanda = 0, medidas = 0;
    for (const nivel of ['principiante', 'intermedio', 'avanzado'])
      for (const duracion of [30, 45, 60, 75, 90])
        for (const objetivo of Object.keys(Gen.OBJETIVOS)) {
          const plan = Gen.generarPrograma({ nivel, duracion, lugar: 'gimnasio', equipo: [], objetivo, diasSemana: [0, 2, 4, 5], enfoque: [], inicio: '2027-01-04' });
          for (const ses of plan.sesiones) {
            total++;
            afirmar(ses.duracionPedida === duracion, 'sesión sin duración pedida guardada');
            const est = Gen.duracionEstimada(ses.ejercicios);
            const series = ses.ejercicios.reduce((t, e) => t + (e.metodo === 'tabata' ? 0 : e.series), 0);
            afirmar(series <= Gen.TOPES_VOLUMEN[nivel].seriesSesion + 3, `volumen sobre el tope: ${series}`);
            const fin = ses.ejercicios.findIndex(e => e.final);
            afirmar(fin === -1 || fin === ses.ejercicios.length - 1, 'finalizador fuera del final');
            afirmar(est <= duracion * 1.1, `sobre la banda: ${nivel} ${duracion} ${objetivo} da ${est}`);
            // Con 75-90 min manda el techo semanal de volumen: puede quedar corta.
            if (duracion >= 45 && duracion <= 60) { medidas++; if (est >= duracion * 0.9) enBanda++; }
          }
        }
    afirmar(enBanda / medidas >= 0.85, `solo ${enBanda}/${medidas} en banda`);
    const app = leer('js/app.js');
    afirmar(app.includes('de ${s.duracionPedida} pedidos'), 'no se muestra estimada frente a pedida');
    return `${enBanda}/${medidas} sesiones de 45-60 min en banda ±10 %; ${total} sin pasarse del tiempo`;
  });

  await prueba('reparto semanal: ningún músculo grande olvidado ni disparado', async () => {
    const Gen = await import(new URL('../js/generador.js', import.meta.url));
    const grandes = ['pecho', 'espalda', 'cuadriceps', 'femorales', 'gluteos', 'hombros'];
    let revisados = 0;
    for (const nivel of ['principiante', 'intermedio', 'avanzado'])
      for (const objetivo of Object.keys(Gen.OBJETIVOS))
        for (const diasSemana of [[0, 2, 4], [0, 1, 3, 4]]) {
          const plan = Gen.generarPrograma({ nivel, objetivo, diasSemana, duracion: 60, equipamiento: 'comercial' });
          const v = Gen.volumenSemanal(plan.sesiones);
          const [min] = Gen.VOLUMEN_SEMANAL[nivel].grande;
          // Margen amplio: con 3 días y el tiempo justo no siempre se llega.
          for (const m of grandes) {
            afirmar((v[m] || 0) >= min / 2, `${nivel} ${objetivo} ${diasSemana.length}d: ${m} se queda en ${v[m] || 0}`);
            afirmar((v[m] || 0) <= 30, `${nivel} ${objetivo} ${diasSemana.length}d: ${m} llega a ${v[m]}`);
          }
          revisados++;
        }
    return `${revisados} programas con femorales, pecho y espalda cubiertos`;
  });

  await prueba('editar perfil en modo nube: entrada visible y guardado en perfiles', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarEditarPerfilNube(app), 'editar perfil en modo nube roto');
    // El código de antes: sin entrada en nube y guardado solo local.
    const antes = app
      .replace(/modoNube\(\)\s*\?\s*celda\(`usuario\/\$\{usuarioActual\(\)\.id\}`, ICONO_PERSONA, 'Editar perfil'[^:]*:/, "modoNube() ? '' :")
      .replace('await actualizarMiPerfilNube(campos)', 'void campos');
    afirmar(detectarEditarPerfilNube(antes).length >= 2,
      'el detector no caza el código de antes sin entrada ni guardado en perfiles');
    return 'entrada «Editar perfil» en nube, editor sin controles locales y PATCH a perfiles; el código de antes caza hallazgos';
  });


  await prueba('el Tabata se lanza desde su tarjeta y alterna 20 s trabajo / 10 s descanso', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarTabataEnTarjeta(app), 'contador Tabata no lanzable desde su tarjeta');
    // El código de antes (captura de Daniel): botón solo en el panel
    // de arriba si el Tabata era la siguiente serie en orden.
    const antes = app
      .replace(/const kTabata = e\.series\.findIndex\(r => r\.tabata && !r\.hecho\);/, '')
      .replace(/\$\{kTabata !== -1[\s\S]*?data-a="tabata"[\s\S]*?\}/, '')
      .replace("${!pos ?", "${pos && !s.pausado && s.ejercicios[pos.i].series[pos.k].tabata ? guiado(pos) : ''}\n    ${!pos ?");
    afirmar(detectarTabataEnTarjeta(antes).length >= 2,
      'el detector no caza el código de antes sin botón en la tarjeta');
    return 'botón de intervalos en la tarjeta del Tabata, contador 20/10 × 8 y «Cronometrar» de tiempo intacto; el código de antes caza hallazgos';
  });

  await prueba('bloque 1: i sin solape, nombre pulsable, tabla A y jalón coherente', () => {
    const args = [leer('js/app.js'), leer('css/estilos.css'), leer('js/ayudas.js'), leer('js/ejercicios.js'), leer('js/gifs.js'), leer('js/medios-locales.js')];
    afirmarSin(detectarBloque1(...args), 'bloque 1 roto');
    const antes = [...args];
    antes[2] = antes[2] + "\n['.sugerencia', 'x', 'y'],";
    antes[0] = antes[0] + '<p class="sugerencia">x</p>';
    antes[4] = antes[4].replace('cable-pulldown-pro-lat-bar', 'cable-lat-pulldown-full-range-of-motion');
    afirmar(detectarBloque1(...antes).length >= 3, 'el detector no caza el código de antes del bloque 1');
    return 'i en flujo/con hueco, nombre con señal, una línea objetivo y jalón con medio correcto; el código de antes caza hallazgos';
  });

  await prueba('bloque 2: flechas circulares sin texto visible, destino en aria-label y hueco reservado', () => {
    const app = leer('js/app.js');
    const css = leer('css/estilos.css');
    afirmarSin(detectarBloque2(app, css), 'bloque 2 roto');
    // El código de antes (2.89): píldora con .atras-txt visible,
    // border-radius de píldora y sin hueco reservado.
    const appAntes = app
      .replace('<span aria-hidden="true">‹</span></button>',
        '<span aria-hidden="true">‹</span><span class="atras-txt">${esc(nombreAtras)}</span></button>')
      .replace('<span aria-hidden="true">‹</span></a>',
        '<span aria-hidden="true">‹</span><span class="atras-txt">${esc(nombreAtras)}</span></a>')
      .replace('aria-label="Adelante a ${esc(nombreAdelante)}"><span aria-hidden="true">›</span>',
        'aria-label="Adelante a ${esc(nombreAdelante)}"><span class="atras-txt">${esc(nombreAdelante)}</span><span aria-hidden="true">›</span>')
      .replace("const huecoNav = '<span class=\"atras-hueco\" aria-hidden=\"true\"></span>';", "const huecoNav = '';")
      .replace("'con-nav'", "'con-atras'");
    const cssAntes = css
      .replace('width: 44px; height: 44px;', 'max-width: 38vw;')
      .replace('border-radius: 50%', 'border-radius: 99px')
      + '\n.atras-txt { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }';
    const cazados = detectarBloque2(appAntes, cssAntes);
    afirmar(cazados.length >= 3,
      `el detector no caza el código de antes del bloque 2 (solo ${cazados.length} hallazgos)`);
    // Y sobre HTML pintado: la píldora de antes cae, la flecha pasa.
    afirmar(detectarVuelta('<button class="atras" data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹</span><span class="atras-txt">Recetas</span></button><span class="atras-hueco" aria-hidden="true"></span>', 'nutricion/receta/pos_012').length >= 1,
      'la píldora con texto visible de antes no se caza en el HTML pintado');
    afirmarSin(detectarVuelta('<button class="atras" data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹</span></button><span class="atras-hueco" aria-hidden="true"></span>', 'nutricion/receta/pos_012'),
      'la flecha circular con hueco no pasa el detector de vuelta');
    afirmar(detectarVuelta('<button class="atras" data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹</span></button>', 'nutricion/receta/pos_012').length >= 1,
      'atrás sin hueco reservado a la derecha no se caza');
    return `flechas ‹/› circulares de 44 px sin texto, destino en aria-label, hueco reservado y título centrado; el código de antes caza ${cazados.length} hallazgos`;
  });

  await prueba('bloque 3: globo A+C, envío a servidor con cola y cierre del círculo', () => {
    const args = [leer('js/app.js'), leer('css/estilos.css'), leer('js/nube.js'),
      leer('supabase/esquema-incidencias.sql'), leer('js/asistente.js')];
    afirmarSin(detectarBloque3(...args), 'bloque 3 roto');
    const antes = [args[0].replaceAll('globo-idea','x').replaceAll('tarjetaIdea()','').replace('¿Quedó resuelto?',''),
      args[1].replace('.globo-idea','.x'), '', '', ''];
    afirmar(detectarBloque3(...antes).length >= 5, 'el detector no caza el código de antes del bloque 3');
    return 'globo desactivable, tarjeta Hoy/Perfil, botón en coach, cola pendiente, RPC+RLS y confirmación; el código de antes caza hallazgos';
  });

  await prueba('bloque 4: revista con carrusel y guardadas, fuente viva con caché diaria y SQL por estados', () => {
    const args = [leer('js/app.js'), leer('js/ciencia.js'), leer('css/estilos.css'),
      leer('js/nube.js'), leer('supabase/esquema-ciencia.sql')];
    afirmarSin(detectarBloque4(...args), 'bloque 4 roto');
    const antes = [args[0].replaceAll('htmlRevistaCiencia','x').replaceAll('cienciaGuardar','x').replace('86400000','0'),
      args[1].replaceAll('Ver todo','').replaceAll('fijarPiezasRemotas','x'), '', '', ''];
    afirmar(detectarBloque4(...antes).length >= 5, 'el detector no caza el código de antes del bloque 4');
    return 'revista Ver todo + carrusel 8 + guardadas, remotas validadas, caché diaria y SQL estados/2-semana; el código de antes caza hallazgos';
  });

  await prueba('bloque 5: aviso de derechos en repo, README y Cómo funciona, borrador y lista de seguridad', () => {
    const args = [leer('js/app.js'), leer('README.md'), leer('AVISO_DERECHOS.md'),
      leer('DOCUMENTACION/CONDICIONES_USO_BORRADOR.md'), leer('DOCUMENTACION/SEGURIDAD_ANTICOPIA.md')];
    afirmarSin(detectarBloque5(...args), 'bloque 5 roto');
    afirmar(detectarBloque5('', '', '', '', '').length >= 5, 'el detector no caza el código de antes del bloque 5');
    return 'derechos reservados en repo/README/app, borrador sin mostrar y lista 2FA/pruebas con disparador de pago';
  });

  await prueba('sin nombre personal en pantallas de uso: «Enviar a servicio técnico»', () => {
    const fuentes = Object.fromEntries(['js/app.js','js/asistente.js','js/coach.js','js/ayudas.js','js/incidencias.js','index.html']
      .map(f => [f, leer(f)]));
    afirmarSin(detectarNombrePersonal(fuentes), 'nombre personal en pantallas de uso');
    const antes = { ...fuentes, 'js/app.js': fuentes['js/app.js']
      .replace('Enviar a servicio técnico', 'Enviar a ${esc(dueno()?.nombre)}') };
    afirmar(detectarNombrePersonal(antes).length >= 2,
      'el detector no caza el «Enviar a Daniel» de la captura');
    return 'botón a servicio técnico y barrido sin nombre personal; el código de la captura caza hallazgos';
  });

  await prueba('tus mensajes: plegado con contador, filtros, tandas, solucionado y eliminar', () => {
    const args = [leer('js/app.js'), leer('js/nube.js'), leer('supabase/esquema-incidencias.sql')];
    afirmarSin(detectarTusMensajes(...args), 'Tus mensajes sin tratar');
    afirmar(detectarTusMensajes('', '', '').length >= 6, 'el detector no caza la lista interminable de antes');
    const antes294 = args[0]
      .replace("addEventListener('toggle'", "addEventListener('toggleX'")
      .replace('!== antes', '=== antes');
    afirmar(detectarTusMensajes(antes294, args[1], args[2]).length >= 2,
      'el detector no caza el «No se despliega» de la 2.94');
    return 'plegado que despliega al tocar y recuerda su estado, filtros, tandas de 10, solucionado visible y eliminar con confirmación; el código de la captura caza hallazgos';
  });

  await prueba('cabecera entera, cuadrada y simétrica: flechas en la misma fila sin pisar el título', () => {
    const css = leer('css/estilos.css');
    const app = leer('js/app.js');
    afirmarSin(detectarCabecera(css, app), 'cabecera recortada, descuadrada o asimétrica');
    afirmarSin(detectarBarraEjercicios(app, css), 'barra de Ejercicios redundante o no fija');
    afirmarSin(detectarBuscadorEjercicios(app), 'buscador ejercicios no tolera errores');
    afirmarSin(detectarMedioPropioPressBanca(leer('js/gifs.js'), leer('js/verificacion-medios.js')), 'press-banca no usa medio propio DanTal');
    afirmar(detectarMedioPropioPressBanca('', '').length >= 4, 'detector medio propio no caza código anterior');
    afirmar(detectarBuscadorEjercicios('e.nombre.toLowerCase().includes(q)').length>=2, 'detector buscador no caza captura Pres de de pecho');
    const buscador2135 = `const sinAcentos = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function coincideBusqueda(nombre, consulta) {
 const vacias = new Set(['de','del','la','el','los','las','un','una','y','en']);
 const palabras = [...new Set(sinAcentos(consulta).split(/[^a-z0-9]+/).filter(w => w && !vacias.has(w)))];
 if (!palabras.length) return true;
 const destino = sinAcentos(nombre).split(/[^a-z0-9]+/).filter(Boolean);
 const cerca = (a,b) => b.includes(a) || a.includes(b);
 return palabras.every(w => destino.some(d => cerca(w,d)));
}
function puntuarBusqueda() { return 0; }
function ejercicios() {}
_diferidaVersion COMPROBACION_MINIMA = 60 * 1000 VACIAS`;
    afirmar(detectarBuscadorEjercicios(buscador2135).length >= 3,
      'detector buscador no caza el código de la 2.135 que devolvía 439 ejercicios para «declinado»');
    afirmar(detectarBarraEjercicios('<details class="grupo grupo-ej"><button data-a="soloTG">Technogym', '').length >= 5, 'detector barra Ejercicios no caza captura anterior');
    const antes = css.replace(/\.barra\.con-nav h1 \{[^}]*\}/,
      '.barra.con-nav h1 { font-size: 1.35rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }')
      .replace(/\.barra \.barra-fila \{[^}]*\}/,
        '.barra.con-nav .barra-fila { display: grid; grid-template-columns: 1fr auto 1fr; column-gap: 8px; }')
      .replace(/\.barra \.barra-tit \{[^}]*\}/,
        '.barra.con-nav .barra-tit { flex: 1 1 170px; text-align: center; }')
      + '\n.barra-lado { display: flex; flex-wrap: wrap; }';
    afirmar(detectarCabecera(antes, app.replace('barra-util', 'barra-lado')).length >= 4,
      'el detector no caza las capturas de Daniel (recorte, flecha en otra fila y letras pisadas)');
    return 'utilidad en los extremos, título entre flechas 44px 1fr 44px en la misma fila y altura; el CSS de las capturas caza hallazgos';
  });

  await prueba('selector Automático | Manual con estado visible, sin botón óvalo', () => {
    const css = leer('css/estilos.css');
    const app = leer('js/app.js');
    afirmarSin(detectarSelectorModoKcal(css, app), 'selector de modo de calorías ilegible');
    const antes = app.replace('¿Cómo se calculan tus calorías?', 'Ajustar según mi evolución')
      .replaceAll('name="modoKcal"', 'name="modoViejo"')
      .replaceAll('Estás en automático', 'Ajuste')
      .replaceAll('Estás en manual', 'Ajuste');
    afirmar(detectarSelectorModoKcal(css.replace('.modo-kcal-sel {', '.modo-viejo {'), antes).length >= 4,
      'el detector no caza el botón óvalo de la captura de Daniel');
    return 'Automático | Manual a todo el ancho, estado en claro y objetivo fijo solo en manual; el código de la captura caza hallazgos';
  });

  await prueba('tocables claros: ▶ Cómo se hace, etiqueta suave y botones con texto', () => {
    const css = leer('css/estilos.css');
    const app = leer('js/app.js');
    afirmarSin(detectarTocables(css, app), 'tocable que no parece botón o etiqueta que parece botón');
    const antesApp = app
      .replaceAll('Cómo se hace', 'Ver')
      .replaceAll(' Método</button>', '</button>')
      .replaceAll('⇄ Cambiar', '⇄')
      .replaceAll('Usar sugerido', 'sugerido')
      + '\n<div class="fila"><h2>Ejercicios</h2><span>método · ⇄ cambiar</span></div>'
      + '\n<a class="enlace fuerte" href="#ejercicio/x">Press</a>'
      + '\n<button class="icono" title="Método de intensificación">⚡</button>';
    const antesCss = css.replace(/span\.chip-mini \{[^}]*\}/, 'span.chip-mini { background: var(--acento); }')
      .replace('padding-bottom: calc(170px', 'padding-bottom: calc(110px');
    afirmar(detectarTocables(antesCss, antesApp).length >= 6,
      'el detector no caza la tarjeta de la captura de Daniel');
    return 'opción A con símbolo en «Cómo se hace», etiqueta suave, «Usar sugerido» y texto en iconos; el código de la captura caza hallazgos';
  });

  await prueba('puerta de sesión: servidor inalcanzable con sesión guardada entra en local', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarPuertaSesion(app), 'puerta de sesión que expulsa a login por fallo de red');
    const antes = app
      .replace('navigator.onLine === false || falloRed', 'navigator.onLine === false')
      .replace('No se ha podido conectar con el servidor de DanTal. Tus datos locales siguen en este dispositivo; inténtalo de nuevo en un momento.', 'No hay conexión con el servidor. Revisa tu internet.')
      .replace('function esFalloRedNube', 'function esFalloViejo')
      .replace('e.status >= 500', 'e.status >= 999');
    afirmar(detectarPuertaSesion(antes).length >= 4,
      'el detector no caza la puerta de la captura de Daniel');
    return 'sesión guardada + servidor inalcanzable abre en local y reintenta la nube; el código de la captura caza hallazgos';
  });

  await prueba('fila de comida en dos filas, sin nombre aplastado (2.106)', () => {
    const css = leer('css/estilos.css');
    afirmarSin(detectarFilaComida(css), 'fila con botones de texto aplastando el nombre');
    // Autoprueba con el CSS de la captura (2.104): una sola línea sin
    // salto en comida y plan, .acciones sin envolver y nombre del
    // plan con elipsis deben cazarse.
    const antes = css
      .replace(/\.acciones \{[^}]*\}/, '.acciones { display: flex; gap: 6px; }')
      .replace(/\.alimento-item \{[^}]*\}/, '.alimento-item { display: flex; align-items: center; gap: 10px; }')
      .replace(/\.alimento-item \.ai-t \{[^}]*\}/, '.alimento-item .ai-t { flex: 1; min-width: 0; }')
      .replace(/\.alimento-item \.acciones \{[^}]*\}/, '')
      .replace(/\.plan-entrada \{[^}]*\}/, '.plan-entrada { display: flex; align-items: center; gap: 8px; }')
      .replace(/\.plan-entrada \.pe-t b \{[^}]*\}/, '.plan-entrada .pe-t b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }')
      .replace(/\.plan-entrada \.acciones \{[^}]*\}/, '.plan-entrada .acciones { display: flex; gap: 3px; flex: none; }')
      .replace(/\.info-comida \.acciones \{[^}]*\}/, '')
      .replace(/\.celda \{[^}]*\}/, '.celda { display: flex; align-items: center; gap: 12px; }')
      .replace(/\.celda-t \{[^}]*\}/, '.celda-t { flex: 1; min-width: 0; }')
      .replace(/\.dia-fila \{[^}]*\}/, '.dia-fila { display: flex; align-items: center; gap: 12px; }');
    afirmar(detectarFilaComida(antes).length >= 8,
      'el detector no caza la fila de la captura de Daniel');
    return 'nombre y kcal arriba, acciones debajo en rejilla de 3 y salto en toda fila con acciones; el CSS de la captura caza hallazgos';
  });

  await prueba('crear receta con buscador e ingredientes sin límite, borrador a salvo y guardado dinámico', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarCrearReceta(app), 'crear receta como en la captura de Daniel');
    // El código de la captura: 3 huecos con select interminable,
    // tope de 12 al pintar y al guardar, sin buscador ni borrador.
    const antes = app
      .replace('data-a="recetaAnadirIngrediente">＋ Añadir ingrediente', 'data-a="x">Añadir')
      .replaceAll('recetaQuitarIngrediente', 'xQuitar')
      .replace("function elegirAlimento(comida, destino = 'diario')", 'function elegirAlimento(comida)')
      .replaceAll('ponerIngredienteReceta', 'xIngrediente')
      .replaceAll("alimentoDestino === 'receta'", 'false')
      .replace('function volcarBorradorReceta()', 'function xBorrador()')
      .replaceAll("f.getAll('ingId')", "f.getAll('xId')")
      .replaceAll("f.getAll('ingGramos')", "f.getAll('xGramos')")
      .replace('Añade al menos un ingrediente con sus gramos.', 'Faltan datos.')
      .replaceAll('ingredientesSinResolver', 'xSinResolver')
      .replaceAll('sin datos todavía', 'sin datos')
      .replaceAll('cargarCatalogosRecetaSiFaltan', 'xCatalogos')
      .replace('const gramosReceta = v => Math.round((Number(v) || 0) * 100) / 100',
        'const gramosReceta = v => Math.round(Number(v) || 0)')
      .replace('ir(`nutricion/receta/${encodeURIComponent(receta.id)}`)', 'render()')
      + '\nconst ings = (r.ingredientes || []).slice(0, 12); while (ings.length < 3) ings.push({ id: "", gramos: 100 });'
      + '\n<select name="ing${idx}">${ALIMENTOS.map(a => `<option>${a.nombre}</option>`).join("")}</select>'
      + '\nfor (let i = 0; i < 12; i++) { const id = f.get(`ing${i}`); }';
    afirmar(detectarCrearReceta(antes).length >= 10,
      `el detector no caza el código de la captura (solo ${detectarCrearReceta(antes).length} hallazgos)`);
    return 'buscador reutilizado diario|receta, filas sin límite con Quitar, borrador antes de buscar/repintar, guardado dinámico con decimales y no resuelto conservado; el código de la captura caza hallazgos';
  });


  await prueba('descartar sesión perdida visible en Hoy y en Semana, con deshacer y sin borrar historial', async () => {
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    afirmarSin(detectarDescartarPerdida(app), 'descartar sesión perdida no visible o sin deshacer');
    // Autoprueba: el código de la captura (solo Hacer hoy · Mover en
    // Hoy y ✕ sin texto en Semana) debe cazar hallazgos.
    const antes = app
      .replace(' · <button class="enlace" data-a="descartarPerdida" data-cita="${c.id}">Descartar</button>', '')
      .replace('>✕ Descartar</button>', '>✕</button>');
    afirmar(detectarDescartarPerdida(antes).length >= 2,
      `el detector no caza el código de la captura (solo ${detectarDescartarPerdida(antes).length} hallazgos)`);
    // La acción real: marca «saltada», conserva cita e historial.
    const { saltarCitaAgenda } = await import('../js/planificador.js');
    const estadoPrueba = { historial: [{ id: 'h1' }], plan: { agenda: [
      { id: 'p1', fecha: '2026-12-28', sesion: 0, estado: 'pendiente' },
      { id: 'p2', fecha: '2026-12-29', sesion: 1, estado: 'pendiente' },
    ] } };
    const r = saltarCitaAgenda(estadoPrueba, 'p1');
    afirmar(r.ok && r.agenda.length === 2 && r.agenda[0].estado === 'saltada'
      && r.agenda[1].estado === 'pendiente' && estadoPrueba.historial.length === 1,
      'descartar no marca saltada conservando cita e historial');
    return 'Descartar visible en Hoy y Semana, handler con deshacer, cita marcada saltada sin borrar historial; el código de la captura caza hallazgos';
  });

  await prueba('seguro anti-subida de estado vacío: local solo rgpd + remoto completo + pendiente reciente baja/fusiona, nunca sube vacío', () => {
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    afirmarSin(detectarSeguroSubidaVacio(app), 'seguro anti-subida de estado vacío roto');
    // Se ejecuta el código real de app.js (estadoVacio, casi vacío,
    // fusión y planificador) con solo la marca pendiente simulada.
    const bloqueSeguro = app.slice(app.indexOf('function estadoVacio(d)'),
      app.indexOf('// Aplica en el dispositivo'));
    const bloquePlan = app.slice(app.indexOf('function planificarSincronizacion('),
      app.indexOf('function programarGuardadoNube()'));
    afirmar(bloqueSeguro.length > 1000 && bloquePlan.length > 500, 'no están los bloques del seguro');
    const fabricar = (seguro, plan) => new Function(`
      let pendienteFlag = false, marcaTs = null;
      const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
      const clonarJSON = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
      const mismoJSON = (a, b) => {
        if (a === b) return true;
        if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') return false;
        if (Array.isArray(a) || Array.isArray(b)) {
          return Array.isArray(a) && Array.isArray(b) && a.length === b.length
            && a.every((v, i) => mismoJSON(v, b[i]));
        }
        const ka = Object.keys(a);
        return ka.length === Object.keys(b).length
          && ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && mismoJSON(a[k], b[k]));
      };
      const sinActualizado = d => { if (!esObjetoPlano(d)) return d; const c = { ...d }; delete c.actualizado; return c; };
      const mismoContenido = (a, b) => mismoJSON(sinActualizado(a), sinActualizado(b));
      const vacioJSON = v => v === undefined || v === null || (Array.isArray(v) && !v.length)
        || (esObjetoPlano(v) && !Object.keys(v).length);
      const esPrimitivo = v => v === null || ['string', 'number', 'boolean'].includes(typeof v);
      const nubePendienteDe = () => pendienteFlag;
      const nubeMarcaDe = () => (marcaTs ? { ts: marcaTs } : null);
      ${seguro}
      ${plan}
      return { estadoVacio, estadoCasiVacio, planificarSincronizacion,
        planificarSincronizacionSinSeguro,
        setMarca: (p, ts) => { pendienteFlag = p; marcaTs = ts; } };
    `)();
    const api = fabricar(bloqueSeguro, bloquePlan);
    const rgpdNuevo = { version: '1.5', fecha: '2027-01-01T00:00:00.000Z', aceptado: true,
      finalidades: ['esencial', 'sincronizacion'] };
    // Navegador nuevo vacío: solo la aceptación 1.5 y valores por defecto.
    const localVacio = { perfil: null, plan: null, historial: [], enCurso: null, misSesiones: [],
      videos: {}, medidas: [], actividad: [], comidas: {}, agua: {}, ejerciciosPropios: [],
      avisos: [], carrera: null, beta: { codigos: [] }, metaCorporal: null, menu: null,
      planComidas: {}, recetasPropias: [], recetasFavoritas: [], logrosVistos: [],
      rgpd: rgpdNuevo, coachChat: [], compraMarcados: {},
      menuPreferencias: { favoritas: [], excluidas: [] },
      actualizado: '2027-01-01T00:00:00.000Z' };
    const remotoCompleto = { perfil: { nombre: 'Daniel', peso: 90 },
      historial: [{ id: 'ses-1', fecha: '2026-12-30' }],
      comidas: { '2026-12-30': [{ nombre: 'Avena', gramos: 80 }] },
      medidas: [{ fecha: '2026-12-30', peso: 90 }],
      rgpd: { version: '1.4', fecha: '2026-12-01T00:00:00.000Z', aceptado: true,
        finalidades: ['esencial', 'sincronizacion'] },
      actualizado: '2026-12-30T12:00:00.000Z' };
    const lecturaOk = { estado: 'ok', contenido: remotoCompleto, revision: 7 };
    afirmar(api.estadoVacio(localVacio), 'solo rgpd sigue contando como dato');
    afirmar(!api.estadoVacio(remotoCompleto), 'la nube completa cuenta como vacía');
    // El caso exacto: pendiente reciente (la aceptación), sin base común.
    api.setMarca(true, '2027-01-01T00:00:00.000Z');
    const plan = api.planificarSincronizacion('u1', localVacio, lecturaOk, null);
    afirmar(plan.accion === 'bajar',
      `local solo rgpd + remoto completo + pendiente reciente => «${plan.accion}», debía bajar/fusionar`);
    afirmar(plan.contenido.historial.length === 1 && plan.contenido.comidas['2026-12-30'].length === 1,
      'al bajar se pierden los datos de la nube');
    afirmar(plan.contenido.rgpd.version === '1.5' && plan.continuar === true
      && plan.baseRemota === remotoCompleto,
      'la aceptación 1.5 no se fusiona sobre lo bajado para subir después la fusión completa');
    // Con base común tampoco: ni la rama base ni la fusión suben el vacío.
    const planBase = api.planificarSincronizacion('u1', localVacio, lecturaOk,
      { contenido: remotoCompleto });
    afirmar(planBase.accion === 'bajar' && planBase.contenido.historial.length === 1,
      `con base común el vacío se impone: «${planBase.accion}»`);
    // Nube vacía + local solo rgpd + pendiente: no se sube el vacío.
    const planNubeVacia = api.planificarSincronizacion('u1', localVacio,
      { estado: 'vacio', revision: null }, null);
    afirmar(planNubeVacia.accion === 'igual',
      `nube vacía y local solo rgpd => «${planNubeVacia.accion}», debía ser igual sin subir el vacío`);
    // Casi vacío (perfil+plan del cuestionario, sin registros) sin base
    // y con marca reciente: el atajo no lo impone; fusiona/conflicta
    // conservando los registros remotos, nunca sube sin ellos.
    const localCasi = { perfil: { nombre: 'Daniel', peso: 90 }, plan: { dias: [1, 3, 5] },
      historial: [], comidas: {}, medidas: [], rgpd: rgpdNuevo,
      actualizado: '2027-01-01T00:00:00.000Z' };
    afirmar(api.estadoCasiVacio(localCasi) && !api.estadoVacio(localCasi),
      'perfil+plan sin registros no se reconoce como casi vacío');
    const planCasi = api.planificarSincronizacion('u1', localCasi, lecturaOk, null);
    afirmar(!(planCasi.accion === 'subir' && !planCasi.contenido?.historial?.length),
      `casi vacío sin base sube sin los registros remotos: «${planCasi.accion}»`);
    afirmar(planCasi.contenido?.historial?.length === 1,
      'la fusión del casi vacío pierde el historial remoto');
    // Autoprueba con el código anterior reconstruido: rgpd contaba
    // como dato, el atajo no excluía vacíos/casi vacíos y no había
    // guarda dura (se llama al planificador sin el seguro).
    const seguroAntes = bloqueSeguro.replace(
      '!(d.logrosVistos?.length)\n', '!(d.logrosVistos?.length) && !d.rgpd\n');
    const planAntes = bloquePlan.replace(
      ' && !estadoVacio(local) && !estadoCasiVacio(local)', '');
    afirmar(seguroAntes !== bloqueSeguro && planAntes !== bloquePlan,
      'la reconstrucción del código anterior no cambió nada');
    const apiAntes = fabricar(seguroAntes, planAntes);
    apiAntes.setMarca(true, '2027-01-01T00:00:00.000Z');
    const planViejo = apiAntes.planificarSincronizacionSinSeguro('u1', localVacio, lecturaOk, null);
    afirmar(planViejo.accion === 'subir' && !planViejo.contenido.historial?.length,
      `el código anterior no reproduce el fallo (plan «${planViejo.accion}»): la autoprueba no caza la clase`);
    const appAntes = app
      .replace('!(d.logrosVistos?.length)\n', '!(d.logrosVistos?.length) && !d.rgpd\n')
      .replace('function estadoCasiVacio(d)', 'function xCasiVacio(d)')
      .replace(' && !estadoVacio(local) && !estadoCasiVacio(local)', '')
      .replace('GUARDA DURA', 'guarda')
      .replace('estadoVacio(plan.contenido) && !estadoVacio(lectura.contenido)', 'false')
      .replace('if (estadoVacio(estado)) return;', '')
      .replace('plan.baseRemota || plan.contenido', 'plan.contenido')
      .replaceAll('plan.continuar', 'false');
    afirmar(detectarSeguroSubidaVacio(appAntes).length >= 5,
      `el detector no caza el código anterior (solo ${detectarSeguroSubidaVacio(appAntes).length} hallazgos)`);
    return 'local solo rgpd baja la nube conservando la aceptación 1.5 fusionada · con base tampoco sube el vacío · nube vacía no recibe el vacío · casi vacío sin base fusiona con el historial remoto · el código anterior subía el vacío y el detector lo caza';
  });


  await prueba('auditoría v2 pestañas: storage recarga sin repintar con diálogo o foco, color/importación seguros y JSON dañado en :danado', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarAuditoriaV2({ app }), 'auditoría v2 (pestañas/importación) rota');
    // Funcional con el código real extraído: color, avatar, id, nombre.
    const segColor = app.slice(app.indexOf('const esColorHex'), app.indexOf('// Contenido SVG de un icono de avatar'));
    afirmar(segColor.includes('sanearUsuariosImportados'), 'no se encontró el saneado de importación');
    let seq = 0;
    const api = new Function('COLORES', 'ICONOS_AVATAR', 'nuevoId',
      `${segColor}; return { colorValido, colorAvatar, avatarImportado, sanearUsuariosImportados };`)(
      ['#111111', '#222222'], { dumbbell: '<path/>' }, () => `nuevo${++seq}`);
    afirmar(api.colorValido('red; background:url(https://malo.example/x)') === 0,
      'un color CSS importado no se descarta a índice seguro');
    afirmar(api.colorValido('#A1B2C3') === '#a1b2c3' && api.colorValido(3) === 3,
      'color hex o índice válido rechazado');
    afirmar(!/url\(|;/.test(api.colorAvatar('x; background:url(y)')),
      'colorAvatar deja pasar CSS arbitrario al style');
    afirmar(api.avatarImportado('javascript:alert(1)') === '🙂'
      && api.avatarImportado('ico:no-existe') === '🙂'
      && api.avatarImportado('ico:dumbbell') === 'ico:dumbbell'
      && api.avatarImportado('https://ejemplo.es/foto.png').startsWith('https://'),
      'avatar importado no se valida por formas pintables');
    const saneados = api.sanearUsuariosImportados({
      activo: 'mal id!',
      lista: [
        { id: 'mal id!', nombre: '  Ana\u0007  María  ', avatar: '<script>', color: 'red;position:fixed' },
        { id: 'mal id!', nombre: '', avatar: '😎', color: '#abc' },
        { id: 'ok-1', nombre: 'Luis', avatar: 'ico:dumbbell', color: 1 },
        'basura',
      ],
    });
    afirmar(saneados.usuarios.lista.length === 3, 'la importación saneada no descarta entradas no objeto');
    afirmar(new Set(saneados.usuarios.lista.map(u => u.id)).size === 3
      && saneados.usuarios.lista.every(u => /^[A-Za-z0-9_-]{1,64}$/.test(u.id)),
      'ids importados inválidos o duplicados sin sanear');
    afirmar(saneados.usuarios.lista[0].nombre === 'Ana María'
      && saneados.usuarios.lista[0].avatar === '🙂'
      && saneados.usuarios.lista[0].color === 0
      && saneados.usuarios.activo === saneados.usuarios.lista[0].id,
      'nombre/avatar/color importados no quedan seguros o el activo no se remapea');
    // JSON dañado: se conserva en :danado una vez y se borra al eliminar.
    const segDanado = app.slice(app.indexOf('const claveDanadaDe'),
      app.indexOf('// Tema Claro / Oscuro / Sistema'));
    const almacen = new Map();
    const localStorageFalso = {
      getItem: k => almacen.has(k) ? almacen.get(k) : null,
      setItem: (k, v) => almacen.set(k, String(v)),
      removeItem: k => almacen.delete(k),
    };
    const danado = new Function('localStorage', 'claveDe',
      `${segDanado}; return { preservarDanado, borrarDanadoDe };`)(
      localStorageFalso, id => `mientrenamiento:u:${id}`);
    danado.preservarDanado('mientrenamiento:u:u1', '{roto');
    danado.preservarDanado('mientrenamiento:u:u1', '{otro-roto');
    afirmar(almacen.get('mientrenamiento:u:u1:danado') === '{roto',
      'el JSON dañado no se conserva en :danado o un daño posterior pisa el rescate');
    danado.borrarDanadoDe('u1');
    afirmar(!almacen.has('mientrenamiento:u:u1:danado'),
      'el :danado no se borra al eliminar la cuenta/datos');
    // El código de antes (sin storage, color CSS directo, sin :danado) se caza.
    const antes = app
      .replace("window.addEventListener('storage'", "window.addEventListener('x-storage'")
      .replaceAll('preservarDanado(claveDe(id), crudo)', 'void crudo')
      .replace('const colorValido', 'const xColorValido')
      .replace('function sanearUsuariosImportados', 'function xSanearUsuariosImportados');
    afirmar(detectarAuditoriaV2({ app: antes }).length >= 3,
      'el detector no caza el código de antes de pestañas/importación');
    return 'storage recarga estado y difiere el repintado con diálogo/foco conservando sesión en curso · color solo índice/hex · id/nombre/avatar saneados · :danado conservado y borrado al eliminar';
  });

  await prueba('pestaña antigua e importación manipulada: guarda de frescura en guardar/subir y medios de copia saneados con CSP/modal seguros', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarAuditoriaV2({ app }), 'guarda de pestaña antigua / medios de copia rota');
    // A funcional con el código real: la copia de disco más nueva manda.
    const segA = app.slice(app.indexOf('function copiaMasNuevaEnDisco'),
      app.indexOf('// Escritura local deduplicada'));
    const apiA = new Function(`${segA}; return { copiaMasNuevaEnDisco };`)();
    const disco = JSON.stringify({ historial: [{ id: 's1' }], actualizado: '2027-01-02T12:05:00.000Z' });
    const vieja = { historial: [], actualizado: '2027-01-02T12:00:00.000Z' };
    afirmar(Boolean(apiA.copiaMasNuevaEnDisco(disco, vieja)),
      'la copia de disco más nueva no se detecta: la pestaña vieja pisaría lo anotado en otra');
    afirmar(apiA.copiaMasNuevaEnDisco(disco, JSON.parse(disco)) === null
      && apiA.copiaMasNuevaEnDisco(JSON.stringify(vieja), JSON.parse(disco)) === null
      && apiA.copiaMasNuevaEnDisco('{roto', vieja) === null,
      'la guarda dispara con la misma copia, con disco viejo o con JSON roto');
    // Consecuencia en la nube del código anterior, con el plan real: base
    // compartida ya actualizada por la otra pestaña y remoto == base, el
    // estado viejo de esta pestaña se planificaba «subir» sobre la nube.
    const segPlan = app.slice(app.indexOf('function planificarSincronizacionSinSeguro'),
      app.indexOf('function programarGuardadoNube'));
    const plan = new Function('nubePendienteDe', 'estadoVacio', 'estadoCasiVacio',
      'mismoJSON', 'fusionarDatos', 'bajarRemotoConRgpdLocal', 'nubeMarcaDe', 'esObjetoPlano',
      `${segPlan}; return planificarSincronizacionSinSeguro;`)(
      () => true, () => false, () => false,
      (a, b) => JSON.stringify(a) === JSON.stringify(b),
      () => ({ valor: null, conflictos: [] }), () => ({ accion: 'bajar' }), () => null,
      v => v !== null && typeof v === 'object' && !Array.isArray(v));
    const nuevo = { historial: [{ id: 's1' }], actualizado: '2027-01-02T12:05:00.000Z' };
    const planViejo = plan('u1', vieja, { estado: 'ok', contenido: nuevo }, { contenido: nuevo });
    afirmar(planViejo.accion === 'subir' && planViejo.contenido === vieja,
      'la simulación ya no reproduce que el estado viejo subía sobre la nube');
    // B funcional con el código real: foto/vídeo/enlace manipulados fuera,
    // los legítimos de la propia app se conservan.
    const segB = app.slice(app.indexOf('const esFotoSegura'),
      app.indexOf('// --- Identificadores'));
    const apiB = new Function(`${segB}; return { enlaceSeguro, sanearMediosDeCopia };`)();
    const saneado = apiB.sanearMediosDeCopia({
      fotos: { 'press-banca': 'x" onerror="alert(1)', ok: 'data:image/jpeg;base64,/9j/abc=' },
      videos: { 'press-banca': '"><iframe src=https://malo.example>', ok: 'dQw4w9WgXcQ' },
      progresoFotos: {
        a: { fecha: '2027-01-01', angulo: 'Frente', nota: 'n', datos: 'x" onerror="alert(2)' },
        b: { fecha: '2027-01-01', angulo: 'Frente', nota: 'n', datos: 'data:image/png;base64,iVBORw0=' },
      },
    });
    afirmar(!('press-banca' in saneado.fotos) && saneado.fotos.ok.startsWith('data:image/jpeg')
      && !('press-banca' in saneado.videos) && saneado.videos.ok === 'dQw4w9WgXcQ'
      && !('a' in saneado.progresoFotos) && saneado.progresoFotos.b.datos.startsWith('data:image/png'),
      'una copia manipulada cuela foto/vídeo inyectable o se pierde el medio legítimo');
    afirmar(apiB.enlaceSeguro('javascript:alert(1)') === '#'
      && apiB.enlaceSeguro('https://ejemplo.es/x') === 'https://ejemplo.es/x'
      && apiB.enlaceSeguro('#hoy') === '#hoy',
      'enlaceSeguro deja pasar javascript: o rompe https:/interno');
    // Segunda barrera fusionada: CSP sin script en línea y modal que escapa.
    const index = leer('index.html');
    afirmar(/script-src 'self' 'sha256-/.test(index) && !/script-src[^;]*unsafe-inline/.test(index),
      'la CSP ya no bloquea el script en línea que una inyección intentaría ejecutar');
    afirmar(/<p>\$\{esc\(texto\)\}<\/p>/.test(app) && /<span>\$\{esc\(texto\)\}<\/span>/.test(app),
      'confirmar/toast ya no escapan el texto (modal seguro)');
    // Autoprueba: el código anterior (sin guarda ni saneado, src sin
    // escapar) se caza.
    const antes = app
      .replaceAll('adoptarCopiaOtraPestana()) return false', 'void 0')
      .replaceAll('function adoptarCopiaOtraPestana', 'function xAdoptarCopiaOtraPestana')
      .replaceAll('function copiaMasNuevaEnDisco', 'function xCopiaMasNuevaEnDisco')
      .replaceAll('sanearMediosDeCopia(', 'xSanearMediosDeCopia(')
      .replace('src="${esc(foto)}"', 'src="${foto}"')
      .replaceAll('enlaceSeguro(', 'xEnlaceSeguro(');
    afirmar(detectarAuditoriaV2({ app: antes }).length >= 4,
      'el detector no caza el código anterior de pestaña antigua/importación');
    return 'disco más nuevo manda en guardar/subir (plan viejo subía el estado antiguo a la nube) · foto/vídeo/enlace manipulados descartados y legítimos conservados · CSP/modal seguros · autoprueba caza el código anterior';
  });

  await prueba('auditoría v2 nutrición y series: suelo max(1200,TMB) con carbs recalculados y series validadas sin guardar inválidos', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarAuditoriaV2({ app }), 'auditoría v2 (nutrición/series) rota');
    // objetivosGuardados real extraído: un manual antiguo de 800 sube al suelo.
    const segObj = app.slice(app.indexOf('function objetivosGuardados'),
      app.indexOf('// ---- Objetivos por tipo de día'));
    const numeroFalso = (v, { min = -Infinity, max = Infinity } = {}) => {
      const n = Number(v);
      return Number.isFinite(n) && n >= min && n <= max
        ? { ok: true, valor: n } : { ok: false, valor: null };
    };
    const objetivosGuardados = new Function('CAMPOS_META', 'numero', 'estado',
      `${segObj}; return objetivosGuardados;`)(
      ['kcal', 'protG', 'grasaG', 'carbsG', 'fibraG', 'aguaMl'], numeroFalso, { nutricion: {} });
    const conSuelo = objetivosGuardados(
      { objetivos: { valores: { kcal: 800 }, origen: { kcal: 'manual' } }, kcalManual: null }, 1750);
    afirmar(conSuelo.kcal.valor === 1750,
      `objetivo guardado de 800 no sube al suelo TMB (quedó ${conSuelo.kcal.valor})`);
    const manualViejo = objetivosGuardados({ objetivos: null, kcalManual: 900 }, 1200);
    afirmar(manualViejo.kcal.valor === 1200, 'kcalManual antiguo por debajo de 1200 no sube al suelo');
    // Series reales extraídas: rangos kg/reps/tiempo y vacío válido.
    const segSerie = app.slice(app.indexOf('const LIMITES_SERIE'),
      app.indexOf('function marcarSerie'));
    const serie = new Function(`${segSerie}; return { validarDatoSerie, validarSerieCompleta };`)();
    afirmar(serie.validarDatoSerie({ tipo: 'reps' }, 'kg', '500').ok
      && !serie.validarDatoSerie({ tipo: 'reps' }, 'kg', '500.5').ok
      && !serie.validarDatoSerie({ tipo: 'reps' }, 'kg', '-1').ok,
      'kilos fuera de 0–500 no se rechazan');
    afirmar(serie.validarDatoSerie({ tipo: 'reps' }, 'reps', '200').ok
      && !serie.validarDatoSerie({ tipo: 'reps' }, 'reps', '201').ok
      && serie.validarDatoSerie({ tipo: 'tiempo' }, 'reps', '3600').ok
      && !serie.validarDatoSerie({ tipo: 'tiempo' }, 'reps', '3601').ok,
      'repeticiones/segundos fuera de rango no se rechazan');
    afirmar(serie.validarDatoSerie({ tipo: 'reps' }, 'kg', '').valor === null
      && !serie.validarSerieCompleta({ tipo: 'reps' }, { kg: 9999, reps: 10 }).ok,
      'vacío debe ser sin dato y una serie imposible no debe marcarse');
    const antes = app
      .replace('Math.max(auto.sueloKcal, kcalSinSuelo)', 'Math.max(800, kcalSinSuelo)')
      .replace('function validarDatoSerie', 'function xValidarDatoSerie');
    afirmar(detectarAuditoriaV2({ app: antes }).length >= 2,
      'el detector no caza el suelo de 800 ni la falta de validación de series');
    return 'suelo en objetivos guardados, metas, ajuste de día y min dinámico de formularios · carbs recalculados · kg 0–500, reps 0–200, tiempo 0–3600 con toast sin guardar';
  });

  await prueba('auditoría v2 Google Health: vinculación pendiente y confirmación autenticada con hashes, caduca 10 min', async () => {
    const app = leer('js/app.js');
    const gh = leer('supabase/functions/google-health/index.ts');
    const sqlGh = leer('supabase/esquema-google-health-vinculacion.sql');
    afirmarSin(detectarAuditoriaV2({ app, googleHealth: gh, sqlGh }),
      'auditoría v2 (Google Health) rota');
    // Función real con red simulada: conectar → callback → confirmar.
    process.env.SUPABASE_URL = 'https://ejemplo.supabase.co';
    process.env.SUPABASE_SECRET_KEYS = JSON.stringify({ default: 'sb_secret_prueba' });
    process.env.SUPABASE_PUBLISHABLE_KEYS = JSON.stringify({ default: 'sb_publishable_prueba' });
    process.env.GOOGLE_HEALTH_CLIENT_ID = 'cliente-prueba';
    process.env.GOOGLE_HEALTH_CLIENT_SECRET = 'secreto-prueba';
    const { manejar } = await import(
      new URL('../supabase/functions/google-health/index.ts', import.meta.url));
    const sha = async t => [...new Uint8Array(
      await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
      .map(b => b.toString(16).padStart(2, '0')).join('');
    const respuestaJson = (datos, estado = 200) => new Response(
      JSON.stringify(datos), { status: estado, headers: { 'Content-Type': 'application/json' } });
    const peticiones = [];
    let filaEstado = null;
    const red = async (url, opciones = {}) => {
      const u = String(url);
      let cuerpo = null;
      try { cuerpo = opciones.body ? JSON.parse(opciones.body) : null; } catch { cuerpo = null; }
      peticiones.push({ url: u, metodo: opciones.method || 'GET', cuerpo });
      if (u.includes('/auth/v1/user')) return respuestaJson({ id: 'usuario-1' });
      if (u.includes('google_health_estados_oauth') && (opciones.method || 'GET') === 'POST') {
        filaEstado = {
          estado_hash: cuerpo.estado_hash, vinculacion_hash: cuerpo.vinculacion_hash,
          usuario_id: cuerpo.usuario_id, verificador_cifrado: cuerpo.verificador_cifrado,
          retorno: cuerpo.retorno, caduca_en: cuerpo.caduca_en,
        };
        return respuestaJson(null, 201);
      }
      if (u.includes('google_health_estados_oauth') && (opciones.method || 'GET') === 'GET') {
        return respuestaJson(filaEstado ? [filaEstado] : []);
      }
      if (u.includes('google_health_estados_oauth')) return respuestaJson(null, 204);
      if (u.includes('oauth2.googleapis.com/token')) {
        return respuestaJson({ refresh_token: 'refresh-prueba', scope: 'permiso-1' });
      }
      if (u.includes('google_health_vinculaciones_pendientes')) return respuestaJson(null, 201);
      if (u.includes('rpc/confirmar_google_health')) return respuestaJson(true);
      throw new Error(`petición no declarada en la prueba: ${u}`);
    };
    const post = cuerpo => new Request('https://ejemplo.supabase.co/functions/v1/google-health', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer jwt-prueba' },
      body: JSON.stringify(cuerpo),
    });
    const conectar = await (await manejar(post(
      { accion: 'conectar', retorno: 'https://dantal-app.pages.dev/' }), red)).json();
    afirmar(conectar.url && conectar.vinculacion?.length >= 20,
      'conectar no devuelve la vinculación aleatoria a la app');
    const altaEstado = peticiones.find(p => p.url.includes('estados_oauth') && p.metodo === 'POST');
    afirmar(altaEstado.cuerpo.vinculacion_hash === await sha(conectar.vinculacion)
      && !JSON.stringify(altaEstado.cuerpo).includes(conectar.vinculacion),
      'en la BD no va solo el hash de la vinculación');
    const estadoOAuth = new URL(conectar.url).searchParams.get('state');
    const callback = await manejar(new Request(
      `https://ejemplo.supabase.co/functions/v1/google-health/callback?code=codigo&state=${encodeURIComponent(estadoOAuth)}`), red);
    const destino = callback.headers.get('location') || '';
    afirmar(callback.status === 302 && destino.includes('google-health=confirmar'),
      'el callback no deja la conexión pendiente de confirmar');
    afirmar(!peticiones.some(p => p.url.includes('google_health_conexiones')),
      'el callback activó la conexión directamente (sin confirmar)');
    const pendiente = peticiones.find(p => p.url.includes('vinculaciones_pendientes'));
    const confirmacion = new URL(destino).searchParams.get('gh-confirmacion');
    afirmar(pendiente && confirmacion
      && pendiente.cuerpo.confirmacion_hash === await sha(confirmacion)
      && pendiente.cuerpo.vinculacion_hash === await sha(conectar.vinculacion)
      && !JSON.stringify(pendiente.cuerpo).includes(confirmacion)
      && Date.parse(pendiente.cuerpo.caduca_en) - Date.now() <= 10 * 60000 + 5000,
      'la pendiente no guarda solo hashes o no caduca en 10 minutos');
    const confirmar = await manejar(post({
      accion: 'confirmar', vinculacion: conectar.vinculacion, confirmacion,
    }), red);
    afirmar(confirmar.status === 200, 'confirmar autenticada no activa la conexión pendiente');
    const rpc = peticiones.find(p => p.url.includes('rpc/confirmar_google_health'));
    afirmar(rpc.cuerpo.p_usuario === 'usuario-1'
      && rpc.cuerpo.p_vinculacion_hash === await sha(conectar.vinculacion)
      && rpc.cuerpo.p_confirmacion_hash === await sha(confirmacion),
      'confirmar no exige misma cuenta y hashes de ambas pruebas');
    return 'conectar devuelve aleatorio (app: sessionStorage) · BD solo hashes · callback pendiente sin activar · confirmar autenticada misma cuenta · caduca 10 min';
  });

  await prueba('auditoría v2 coach-ia: beta/admin antes de registrar uso en chat y foto, fallo cerrado', async () => {
    const coachIa = leer('supabase/functions/coach-ia/index.ts');
    afirmarSin(detectarAuditoriaV2({ coachIa }), 'auditoría v2 (coach-ia) rota');
    const { stripTypeScriptTypes } = await import('node:module');
    const FuncionAsync = Object.getPrototypeOf(async () => {}).constructor;
    let handler = null;
    const DenoFalso = {
      env: {
        get: k => ({
          SUPABASE_URL: 'https://ejemplo.supabase.co',
          SUPABASE_PUBLISHABLE_KEYS: JSON.stringify({ default: 'sb_publishable_prueba' }),
          IA_CLAVE: 'clave-prueba',
        })[k] ?? null,
      },
      serve: fn => { handler = fn; },
    };
    let redActual = null;
    await new FuncionAsync('Deno', 'fetch',
      stripTypeScriptTypes(coachIa))(DenoFalso, (...a) => redActual(...a));
    const respuestaJson = (datos, estado = 200) => new Response(
      JSON.stringify(datos), { status: estado, headers: { 'Content-Type': 'application/json' } });
    const hoyMadrid = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
    }).format(new Date());
    const ayer = new Date(Date.parse(`${hoyMadrid}T12:00:00Z`) - 86400000)
      .toISOString().slice(0, 10);
    const ejecutar = async (perfil, cuerpo) => {
      const peticiones = [];
      redActual = async (url, opciones = {}) => {
        const u = String(url);
        peticiones.push(u);
        if (opciones.body) peticiones.push(`cuerpo:${opciones.body}`);
        if (u.includes('/auth/v1/user')) return respuestaJson({ id: 'usuario-1' });
        if (u.includes('/rest/v1/perfiles')) {
          return perfil === 'error'
            ? respuestaJson({ message: 'caído' }, 500)
            : respuestaJson(perfil === null ? [] : [perfil]);
        }
        if (u.includes('rpc/registrar_ia_uso')) return respuestaJson(1);
        if (u.includes('generativelanguage.googleapis.com')) {
          return respuestaJson({ candidates: [{ content: { parts: [{ text: cuerpo.imagen
            ? '{"alimentos":[],"comida":"desconocida","notasGenerales":""}' : 'Respuesta de prueba' }] } }] });
        }
        throw new Error(`petición no declarada en la prueba: ${u}`);
      };
      const res = await handler(new Request('https://ejemplo.supabase.co/functions/v1/coach-ia', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', Authorization: 'Bearer jwt-prueba',
          Origin: 'https://dantal-app.pages.dev',
        },
        body: JSON.stringify(cuerpo),
      }));
      return { res, peticiones };
    };
    const chat = { mensajes: [{ rol: 'usuario', texto: 'Hola' }], contexto: '' };
    const foto = { imagen: 'data:image/png;base64,iVBORw0KGgo=' };
    const denegados = [
      [{ admin: false, beta: false, beta_expira: null }, chat, 'sin beta ni admin'],
      [{ admin: false, beta: true, beta_expira: ayer }, chat, 'beta caducada'],
      [{ admin: false, beta: true, beta_expira: 20270101 }, chat, 'beta_expira numérico'],
      [{ admin: false, beta: true, beta_expira: '2027-02-30' }, chat, 'beta_expira fecha imposible'],
      [{ admin: 'si', beta: true, beta_expira: null }, chat, 'admin no booleano'],
      [null, chat, 'sin perfil'],
      ['error', chat, 'perfil caído'],
      [{ admin: false, beta: false, beta_expira: null }, foto, 'foto sin beta ni admin'],
    ];
    for (const [perfil, cuerpo, que] of denegados) {
      const { res, peticiones } = await ejecutar(perfil, cuerpo);
      afirmar(res.status === 403, `${que}: estado ${res.status}, se esperaba 403`);
      afirmar(!peticiones.some(u => u.includes('registrar_ia_uso')),
        `${que}: se registró uso antes de comprobar beta/admin`);
      afirmar(!peticiones.some(u => u.includes('generativelanguage')),
        `${que}: se llamó a Gemini sin acceso`);
    }
    for (const [perfil, cuerpo, que] of [
      [{ admin: true, beta: false, beta_expira: null }, chat, 'admin'],
      [{ admin: false, beta: true, beta_expira: null }, chat, 'beta sin límite'],
      [{ admin: false, beta: true, beta_expira: hoyMadrid }, foto, 'beta último día en foto'],
    ]) {
      const { res, peticiones } = await ejecutar(perfil, cuerpo);
      afirmar(res.status === 200, `${que}: estado ${res.status}, se esperaba 200`);
      const iPerfil = peticiones.findIndex(u => u.includes('/rest/v1/perfiles'));
      const iUso = peticiones.findIndex(u => u.includes('registrar_ia_uso'));
      afirmar(iPerfil >= 0 && iUso > iPerfil,
        `${que}: registrar_ia_uso va antes de comprobar beta/admin`);
    }
    // Cupo separado: cada modo pide su tipo y la foto inválida no consume.
    const okChat = await ejecutar({ admin: false, beta: true, beta_expira: null }, chat);
    afirmar(okChat.peticiones.some(u => u.includes('registrar_ia_uso_tipo'))
      && okChat.peticiones.some(u => u.includes('\"p_tipo\":\"chat\"')),
      'el chat no consume el cupo de chat (p_tipo chat)');
    const okFoto = await ejecutar({ admin: false, beta: true, beta_expira: null }, foto);
    afirmar(okFoto.peticiones.some(u => u.includes('\"p_tipo\":\"foto\"')),
      'la foto no consume el cupo de fotos (p_tipo foto)');
    for (const [cuerpo, que] of [
      [{ imagen: 'data:text/plain;base64,aG9sYQ==' }, 'foto de tipo no admitido'],
      [{ imagen: `data:image/png;base64,${'A'.repeat(1000001)}` }, 'foto demasiado grande'],
    ]) {
      const { res, peticiones } = await ejecutar({ admin: false, beta: true, beta_expira: null }, cuerpo);
      afirmar(res.status === 400, `${que}: estado ${res.status}, se esperaba 400`);
      afirmar(!peticiones.some(u => u.includes('registrar_ia_uso')),
        `${que}: consumió cupo antes de validar`);
    }
    return 'chat y foto: sin beta/admin, caducada, tipo raro o perfil caído → 403 sin registrar uso ni llamar a Gemini · admin/beta en vigor pasan · cupo separado p_tipo chat/foto y foto inválida no consume';
  });

  await prueba('auditoría v2 política y coach: RPC aceptar_mi_politica respetando el trigger y await al terminar', () => {
    const app = leer('js/app.js');
    const nube = leer('js/nube.js');
    const sqlPolitica = leer('supabase/esquema-politica-aceptar-mi.sql');
    afirmarSin(detectarAuditoriaV2({ app, nube, sqlPolitica }),
      'auditoría v2 (política/coach) rota');
    const antes = app.replaceAll('await terminar([', 'terminar([');
    afirmar(detectarAuditoriaV2({ app: antes }).length >= 1,
      'el detector no caza terminar() del coach sin await');
    return 'RPC propia con auth.uid(), dantal.canje para el trigger y sin bajar versión · llamada cliente con reintento pendiente · las 5 salidas del coach esperan terminar()';
  });

  await prueba('SQL sin referencias ambiguas en todo supabase/*.sql', () => {
    const archivos = Object.fromEntries(readdirSync(join(RAIZ, 'supabase'))
      .filter(f => f.endsWith('.sql')).map(f => [`supabase/${f}`, leer(`supabase/${f}`)]));
    afirmarSin(detectarSqlAmbiguo(archivos), 'SQL con referencia ambigua');
    const antes = { 'supabase/esquema-conflictos-sync.sql':
      archivos['supabase/esquema-conflictos-sync.sql'].replace('c.estado = \'pendiente\'\n   for update', 'estado = \'pendiente\'\n   for update') };
    afirmar(detectarSqlAmbiguo(antes).length >= 1,
      'el detector no caza el column reference "estado" is ambiguous de la captura');
    return `${Object.keys(archivos).length} archivos SQL sin salidas RETURNS TABLE citadas sin calificar en condiciones; el SQL de la captura caza hallazgos`;
  });

  await prueba('cuestionario: icono robot, marca centrada y «Recomposición corporal»', () => {
    const app = leer('js/app.js');
    afirmarSin(detectarCuestionarioTanda(app, leer('js/generador.js'), leer('css/estilos.css')), 'tanda del cuestionario rota');
    const antes = app.replace("k === 'auto' ? ico('robot')", "k === 'auto' ? 'robot'");
    afirmar(detectarCuestionarioTanda(antes, leer('js/generador.js'), leer('css/estilos.css')).length >= 1,
      'el detector no caza la palabra «robot» de antes');
    return 'icono en vez de palabra, marca en color centrada y objetivo renombrado; el código de antes caza hallazgos';
  });

  // ---------- 4. Coach: límites en el código ----------
  grupo('Coach');
  await prueba('la IA del servidor tiene límite de espera de verdad', () => {
    afirmarSin(detectarCoachSinLimite(leer('js/nube.js'), leer('js/llm.js')), 'coach que puede quedarse «pensando»');
    return '60 s en petición + 65 s de red de seguridad';
  });
  await prueba('al enviar, el campo se limpia y si falla la pregunta vuelve', () => {
    const app = leer('js/app.js');
    const envio = app.slice(app.indexOf('async function coachEnviar'), app.indexOf('async function coachEnviar') + 6000);
    afirmar(/guardarBorradorCoach\(''\)/.test(envio), 'coachEnviar no limpia el campo al enviar');
    afirmar((envio.match(/guardarBorradorCoach\(q\)/g) || []).length >= 2,
      'si la IA falla o no hay red, la pregunta no vuelve al campo');
    afirmar(/ui\.coachPensando = false/.test(envio), 'el indicador de «pensando» puede quedarse puesto');
    return 'limpia al enviar · devuelve al fallar · indicador siempre se apaga';
  });
  await prueba('la IA del servidor lee las claves nuevas y sus errores se pueden leer (2.67)', () => {
    const fn = leer('supabase/functions/coach-ia/index.ts');
    afirmar(/SUPABASE_PUBLISHABLE_KEYS/.test(fn),
      'coach-ia no lee SUPABASE_PUBLISHABLE_KEYS: con las claves nuevas devuelve 500 y la IA nunca conecta');
    afirmar(!/,\s*5\d\d\s*[,)]/.test(fn.replace(/slice\(0, 500\)/g, '')),
      'coach-ia devuelve un error 5xx: la plataforma lo envuelve sin CORS y el móvil lo ve como fallo de red');
    return 'clave pública en plural · ningún error 5xx ilegible';
  });
  await prueba('ninguna Edge Function usa CORS/json sin definir ni lleva BOM (2.67)', () => {
    const hallazgos = [];
    for (const nombre of readdirSync(join(RAIZ, 'supabase/functions'))) {
      const ruta = join(RAIZ, 'supabase/functions', nombre, 'index.ts');
      if (existsSync(ruta)) hallazgos.push(...detectarFuncionRota(leer(`supabase/functions/${nombre}/index.ts`), nombre));
    }
    afirmarSin(hallazgos, 'función del servidor que se cae al responder');
    return 'las 5 funciones con CORS y json definidos, sin BOM ni sangría rara';
  });
  await prueba('hoja del coach limpia: sin textos repetidos ni ayuda larga (2.67)', () => {
    const app = leer('js/app.js');
    const coach = leer('js/coach.js');
    afirmar(!app.includes('No se ha generado una respuesta IA. Tu texto se conserva'),
      'el aviso de fallo repite lo que ya dice la respuesta local');
    afirmar(!app.includes('Respuesta sin conexión · funciona sin conexión'),
      'la etiqueta de la burbuja repite «sin conexión» dos veces');
    afirmar(!app.includes('La misma conversación de siempre, sin salir de esta pantalla'),
      'la hoja lleva una nota que no aporta y satura');
    const iniAviso = app.indexOf('const aviso = hayDictadoVoz()');
    const aviso = app.slice(iniAviso, app.indexOf('return `<form', iniAviso));
    afirmar(aviso.length < 320 && !aviso.includes('Ejemplo:'),
      'la ayuda del micrófono vuelve a ser un párrafo largo');
    afirmar(/ui\.coachChat\.length \? \[\]/.test(app),
      'los chips de sugerencias compiten con la conversación ya empezada');
    const fallback = coach.slice(coach.indexOf('Eso no lo sé responder'), coach.indexOf('Eso no lo sé responder') + 500);
    afirmar(!fallback.includes('ciencia-puntos') && !fallback.includes('Lo que sí sé responder'),
      'la respuesta local de «no lo sé» vuelve a traer la lista larga de temas');
    return 'un aviso corto · chips solo al empezar · ayuda de una línea';
  });

  await prueba('la IA no rechaza lo general por no estar en tus datos (2.69)', () => {
    for (const ruta of ['js/llm.js', 'supabase/functions/coach-ia/index.ts']) {
      const texto = leer(ruta);
      afirmar(texto.includes('preguntas generales de entrenamiento, nutrición'),
        `${ruta}: la instrucción no manda responder lo general`);
      afirmar(!texto.includes('Basa todo en los DATOS DEL USUARIO'),
        `${ruta}: sigue la instrucción que hacía rechazar la canela`);
    }
    const coach = leer('js/coach.js');
    afirmar(coach.includes('TEMAS_NUTRICION_GENERAL') && coach.includes('0,1 mg de cumarina'),
      'sin temas locales de nutrición general ni el dato de la cumarina');
    return 'instrucción corregida en cliente y servidor · canela respondida en local';
  });

  await prueba('hoja del coach: la respuesta se lee entera, sin zona pequeña (2.70)', () => {
    const css = leer('css/estilos.css');
    const app = leer('js/app.js');
    afirmarSin(detectarHojaCoachEstrangulada(css, app), 'hoja del coach que estrangula la lectura');
    const sin = presupuestoLecturaCoach(css, app, { ancho: 360, alto: 740 });
    const estrecho = presupuestoLecturaCoach(css, app, { ancho: 320, alto: 640 });
    const teclado = presupuestoLecturaCoach(css, app, { ancho: 360, alto: 740, teclado: true });
    return `lectura ${sin.lectura}px de 740 (${sin.pctVisible} %) · estrecho ${estrecho.lectura}px · con teclado ${teclado.lectura}px de ${teclado.visible} visibles, campo sobre el teclado`;
  });
  await prueba('al llegar la respuesta se lee desde su principio, no desde el final (2.70)', () => {
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    const ini = app.indexOf('function desplazarCoachAlInicio');
    afirmar(ini > 0, 'no hay desplazamiento al principio de la respuesta: se salta al final y queda cortada a media frase');
    const fn = new Function(`${app.slice(ini, app.indexOf('\n}\n', ini) + 3)}; return desplazarCoachAlInicio;`)();
    // DOM simulado: respuesta larga, tu pregunta a 800px del inicio.
    const larga = { scrollHeight: 2000, clientHeight: 500, offsetTop: 100, scrollTop: 0,
      querySelector: () => ({ offsetTop: 900 }) };
    fn(larga);
    afirmar(larga.scrollTop === 796, `respuesta larga: destino ${larga.scrollTop}, debía dejar tu pregunta arriba (796)`);
    afirmar(larga.scrollTop < larga.scrollHeight - larga.clientHeight, 'respuesta larga: saltó al final');
    const corta = { scrollHeight: 400, clientHeight: 500, offsetTop: 100, scrollTop: 50,
      querySelector: () => ({ offsetTop: 120 }) };
    fn(corta);
    afirmar(corta.scrollTop === 0, 'respuesta corta: salto raro, debía quedarse arriba sin desplazar');
    const bienvenida = { scrollHeight: 900, clientHeight: 500, offsetTop: 0, scrollTop: 0, querySelector: () => null };
    fn(bienvenida);
    afirmar(bienvenida.scrollTop === 400, 'sin marca de último intercambio debía ir al final');
    // La marca va en tu última pregunta y el «pensando» dentro de la zona.
    afirmar(app.includes("coach-ultimo-inicio"), 'coachChatHTML no marca tu última pregunta');
    const hoja = app.slice(app.indexOf('function coachHojaHTML'), app.indexOf('function abrirCoachHoja'));
    afirmar(hoja.indexOf('pensando') > hoja.indexOf('id="coachChat"') && hoja.indexOf('pensando') < hoja.indexOf('coach-hoja-chips') || hoja.includes('aria-label="Tu coach está pensando"'),
      'el indicador de escribiendo no queda dentro de la zona de conversación');
    afirmar(/coachLeerRespuesta/.test(app) && /\.blur\(\)/.test(app),
      'tras enviar no se cierra el teclado para leer en la hoja');
    return 'larga → tu pregunta arriba · corta sin salto · escribiendo visible · teclado se cierra al enviar';
  });
  await prueba('ayuda del dictado y «Nueva conversación» no roban lectura (2.70)', () => {
    const app = leer('js/app.js');
    const hoja = app.slice(app.indexOf('function coachHojaHTML'), app.indexOf('function abrirCoachHoja'));
    afirmar(hoja.indexOf('coachLimpiar') < hoja.indexOf('id="coachChat"'),
      '«Nueva conversación» no está arriba junto al título');
    afirmar(!hoja.slice(hoja.indexOf('formCoachHTML')).includes('coachLimpiar'),
      '«Nueva conversación» sigue en el pie bajo el campo');
    afirmar(app.includes('En Chrome el audio va a Google; DanTal no lo guarda'),
      'se perdió el aviso de privacidad del dictado');
    afirmar(/coachDictadoAviso = true/.test(app) && /avisoEl\.hidden = false/.test(app),
      'el aviso del dictado no aparece al usar el micrófono');
    return 'nueva conversación arriba (44px) · aviso del dictado solo al dictar, sin perderlo';
  });

  // ---------- Códigos de acceso y servidor (2026-12-28) ----------
  grupo('Códigos de acceso y servidor');
  await prueba('las 5 Edge Functions: CORS definido, claves en plural, sb_* solo como apikey y errores registrados', () => {
    const hallazgos = [];
    const nombres = readdirSync(join(RAIZ, 'supabase/functions'))
      .filter(nombre => existsSync(join(RAIZ, 'supabase/functions', nombre, 'index.ts')));
    afirmar(nombres.length === 5, `se esperaban 5 Edge Functions y hay ${nombres.length}: ${nombres.join(', ')}`);
    for (const nombre of nombres) {
      hallazgos.push(...detectarFuncionServidor(leer(`supabase/functions/${nombre}/index.ts`), nombre));
    }
    afirmarSin(hallazgos, 'función del servidor de la clase «CORS is not defined»');
    // Autoprueba: el código de antes (desplegado sin CORS, clave de
    // servicio como Bearer, solo singulares, sin registro) se caza.
    const antes = [
      "const json = (datos, estado = 200) => new Response(JSON.stringify(datos), { status: estado, headers: { ...CORS } });",
      "const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');",
      "const anonKey = Deno.env.get('SUPABASE_ANON_KEY');",
      "fetch(url, { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } });",
    ].join('\n');
    const cazados = detectarFuncionServidor(antes, 'beta-canjear');
    afirmar(cazados.length === 8, `el detector caza ${cazados.length} de 8 fallos de antes: ${cazados.join(' | ')}`);
    // La política del servidor y la de la app, sincronizadas.
    const registro = leer('supabase/functions/registro/index.ts');
    const rgpd = leer('js/rgpd.js');
    const vServidor = registro.match(/POLITICA_VERSION_VIGENTE = '([\d.]+)'/)?.[1];
    const vApp = rgpd.match(/version: '([\d.]+)'/)?.[1];
    afirmar(vServidor && vServidor === vApp,
      `política desincronizada: servidor v${vServidor} y app v${vApp}; el registro rechazaría la aceptación vigente`);
    return `5/5 funciones limpias · el código de antes caza 8/8 · política v${vServidor} sincronizada app/servidor`;
  });
  await prueba('códigos y registro con fetch simulado: 401/403/400/503 legibles con CORS', async () => {
    const { stripTypeScriptTypes } = await import('node:module');
    const FuncionAsync = Object.getPrototypeOf(async () => {}).constructor;
    // Carga la función real (tipos retirados) con Deno y fetch
    // simulados: ningún servidor, cuenta ni código real se toca.
    const cargar = (nombre, env, red) => {
      let handler = null;
      const Deno = { env: { get: k => env[k] ?? null }, serve: fn => { handler = fn; } };
      const codigo = stripTypeScriptTypes(leer(`supabase/functions/${nombre}/index.ts`));
      return new FuncionAsync('Deno', 'fetch', codigo)(Deno, (...a) => red.actual(...a))
        .then(() => handler);
    };
    const envBase = {
      SUPABASE_URL: 'https://ejemplo.supabase.co',
      SUPABASE_SECRET_KEYS: JSON.stringify({ default: 'sb_secret_prueba' }),
      SUPABASE_PUBLISHABLE_KEYS: JSON.stringify({ default: 'sb_publishable_prueba' }),
      BETA_CODIGO_PEPPER: 'pepper-de-prueba',
    };
    const respuestaJson = (datos, estado = 200) => new Response(JSON.stringify(datos),
      { status: estado, headers: { 'Content-Type': 'application/json' } });
    // Red simulada con handlers declarados y registro de peticiones.
    const redSimulada = rutas => {
      const peticiones = [];
      const actual = async (url, opciones = {}) => {
        peticiones.push({ url: String(url), headers: opciones.headers || {}, cuerpo: opciones.body });
        for (const [trozo, responder] of rutas) {
          if (String(url).includes(trozo)) return responder(opciones);
        }
        throw new Error(`petición no declarada en la prueba: ${url}`);
      };
      return { actual, peticiones };
    };
    const limiteOk = ['/rpc/consumir_limite', () => respuestaJson({ permitido: true, contador: 1 })];
    const limiteCaido = ['/rpc/consumir_limite', () => respuestaJson({ message: 'caído' }, 500)];
    const usuarioOk = ['/auth/v1/user', () => respuestaJson({ id: 'usuario-1' })];
    const usuarioNo = ['/auth/v1/user', () => respuestaJson({ message: 'sin sesión' }, 401)];
    const peticion = (cuerpo, auth) => new Request('https://ejemplo.supabase.co/functions/v1/x', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://dantal-app.pages.dev', ...(auth ? { Authorization: auth } : {}) },
      body: JSON.stringify(cuerpo ?? {}),
    });
    const comprobar = async (handler, req, estado, que) => {
      const res = await handler(req);
      const datos = await res.json().catch(() => null);
      afirmar(res.status === estado, `${que}: estado ${res.status}, se esperaba ${estado} (${JSON.stringify(datos)})`);
      afirmar(res.headers.get('access-control-allow-origin') === 'https://dantal-app.pages.dev', `${que}: CORS no devuelve el origen permitido, el móvil lo vería como fallo de red`);
      if (estado >= 400) afirmar(typeof datos?.error === 'string' && datos.error.length > 3,
        `${que}: error sin texto legible en español`);
      return datos;
    };
    const sinBearerSb = (red, que) => {
      for (const p of red.peticiones) {
        afirmar(!String(p.headers.Authorization || '').includes('sb_'),
          `${que}: una clave sb_* viajó como Bearer en ${p.url}`);
      }
    };
    let casos = 0;

    // --- beta-canjear ---
    {
      const red = { actual: null };
      const handler = await cargar('beta-canjear', { ...envBase }, red);
      let sim = redSimulada([limiteOk]); red.actual = sim.actual;
      await comprobar(handler, peticion({ codigo: 'ABCD1234' }), 401, 'canjear sin credenciales'); casos++;
      afirmar(sim.peticiones[0].headers.apikey === 'sb_secret_prueba'
        && !sim.peticiones[0].headers.Authorization,
        'canjear: la clave secreta nueva debe ir solo como apikey, sin Bearer');
      sim = redSimulada([limiteOk, usuarioNo]); red.actual = sim.actual;
      await comprobar(handler, peticion({ codigo: 'ABCD1234' }, 'Bearer sb_publishable_prueba'), 401, 'canjear con clave publicable'); casos++;
      sim = redSimulada([limiteCaido]); red.actual = sim.actual;
      await comprobar(handler, peticion({ codigo: 'ABCD1234' }, 'Bearer jwt'), 503, 'canjear con limitador caído'); casos++;
      sim = redSimulada([limiteOk, usuarioOk,
        ['/rpc/activar_beta_registro', () => respuestaJson({ message: 'no válido' }, 400)]]);
      red.actual = sim.actual;
      await comprobar(handler, peticion({ codigo: 'ABCD1234' }, 'Bearer jwt'), 400, 'canjear código inválido'); casos++;
      sim = redSimulada([limiteOk, usuarioOk,
        ['/rpc/activar_beta_registro', () => respuestaJson({ dias: 30, etiqueta: '1 mes', expira: null })]]);
      red.actual = sim.actual;
      const ok = await comprobar(handler, peticion({ codigo: 'ABCD1234' }, 'Bearer jwt'), 200, 'canjear código bueno'); casos++;
      // Fase 4: origen ajeno sin ACAO; GitHub Pages con su origen.
      const ajeno = await handler(new Request('https://ejemplo.supabase.co/functions/v1/x', { method: 'OPTIONS', headers: { Origin: 'https://web-ajena.example' } }));
      afirmar(!ajeno.headers.get('access-control-allow-origin'), 'canjear: un origen ajeno recibió CORS'); casos++;
      const gh = await handler(new Request('https://ejemplo.supabase.co/functions/v1/x', { method: 'OPTIONS', headers: { Origin: 'https://daniel111982.github.io' } }));
      afirmar(gh.headers.get('access-control-allow-origin') === 'https://daniel111982.github.io', 'canjear: GitHub Pages quedó sin CORS'); casos++;
      afirmar(ok.ok === true && ok.dias === 30, 'canjear bueno: respuesta cambiada');
      sinBearerSb(sim, 'canjear');
      const sinPepper = await cargar('beta-canjear', { ...envBase, BETA_CODIGO_PEPPER: '' }, red);
      await comprobar(sinPepper, peticion({ codigo: 'ABCD1234' }, 'Bearer jwt'), 503, 'canjear sin pepper'); casos++;
    }

    // --- beta-codigos ---
    {
      const red = { actual: null };
      const handler = await cargar('beta-codigos', { ...envBase }, red);
      let sim = redSimulada([usuarioNo]); red.actual = sim.actual;
      await comprobar(handler, peticion({}), 401, 'generar sin credenciales'); casos++;
      await comprobar(handler, peticion({}, 'Bearer sb_publishable_prueba'), 401, 'generar con clave publicable'); casos++;
      sim = redSimulada([usuarioOk, ['/rest/v1/perfiles', () => respuestaJson([{ admin: false }])]]);
      red.actual = sim.actual;
      await comprobar(handler, peticion({}, 'Bearer jwt'), 403, 'generar sin ser admin'); casos++;
      sim = redSimulada([usuarioOk,
        ['/rest/v1/perfiles', () => respuestaJson([{ admin: true }])],
        ['/rpc/registrar_codigo_beta', () => respuestaJson({ id: 7 }, 201)]]);
      red.actual = sim.actual;
      const ok = await comprobar(handler, peticion({ dias: 30 }, 'Bearer jwt-admin'), 201, 'generar siendo admin'); casos++;
      afirmar(/^DNTB-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(ok.codigo || ''),
        `generar admin: código con formato raro (${ok.codigo})`);
      const rpc = sim.peticiones.find(p => p.url.includes('registrar_codigo_beta'));
      afirmar(rpc.headers.apikey === 'sb_publishable_prueba' && rpc.headers.Authorization === 'Bearer jwt-admin',
        'generar admin: la RPC debe ir con clave pública y el JWT del admin, como antes');
      sinBearerSb(sim, 'generar');
      const sinPepper = await cargar('beta-codigos', { ...envBase, BETA_CODIGO_PEPPER: '' }, red);
      await comprobar(sinPepper, peticion({}, 'Bearer jwt'), 503, 'generar sin pepper'); casos++;
      // Fallo inesperado: 500 legible con CORS y motivo registrado.
      red.actual = async () => { throw new Error('red caída de prueba'); };
      const errores = [];
      const errorOriginal = console.error;
      console.error = (...a) => errores.push(a.join(' '));
      try {
        await comprobar(handler, peticion({}, 'Bearer jwt'), 500, 'generar con la red caída'); casos++;
      } finally { console.error = errorOriginal; }
      afirmar(errores.some(e => e.includes('[beta-codigos]')),
        'generar con la red caída: el motivo no quedó registrado con su etiqueta');
    }

    // --- registro (sin cambiar comportamiento ni política v1.5) ---
    {
      const red = { actual: null };
      const handler = await cargar('registro', { ...envBase }, red);
      const datos = { nombre: 'Prueba', email: 'prueba@ejemplo.es', password: 'clave-larga-1' };
      await comprobar(handler, peticion({}), 400, 'registro sin datos'); casos++;
      await comprobar(handler, peticion(datos), 400, 'registro sin aceptar la política'); casos++;
      const vieja = await comprobar(handler,
        peticion({ ...datos, politica: { aceptada: true, version: '1.4' } }), 400, 'registro con política anterior'); casos++;
      afirmar(/v1\.5/.test(vieja.error), 'registro con política anterior: no dice la vigente v1.5');
      const ajustes = ['/auth/v1/settings', () => respuestaJson({ mailer_autoconfirm: true })];
      let sim = redSimulada([ajustes, limiteCaido]); red.actual = sim.actual;
      await comprobar(handler,
        peticion({ ...datos, politica: { aceptada: true, version: '1.5' } }), 503, 'registro con limitador caído'); casos++;
      sim = redSimulada([ajustes, limiteOk,
        ['/rest/v1/app_config', () => respuestaJson([{ valor: { registro_normal_abierto: true } }])],
        ['/auth/v1/admin/users', () => respuestaJson({ id: 'usuario-nuevo' }, 201)],
        ['/rpc/guardar_aceptacion_politica', () => respuestaJson({ politica_aceptada_en: '2026-12-28T10:00:00Z' })]]);
      red.actual = sim.actual;
      const ok = await comprobar(handler,
        peticion({ ...datos, politica: { aceptada: true, version: '1.5' } }), 201, 'registro normal bueno'); casos++;
      afirmar(ok.ok === true && ok.politica?.version === '1.5' && ok.politica?.aceptada === true,
        'registro bueno: la aceptación guardada cambió');
      sinBearerSb(sim, 'registro');
      const sinPepper = await cargar('registro', { ...envBase, BETA_CODIGO_PEPPER: '' }, red);
      sim = redSimulada([ajustes, limiteOk,
        ['/rest/v1/app_config', () => respuestaJson([{ valor: { registro_normal_abierto: false } }])]]);
      red.actual = sim.actual;
      await comprobar(sinPepper,
        peticion({ ...datos, codigoBeta: 'ABCD1234', politica: { aceptada: true, version: '1.5' } }),
        503, 'registro beta sin pepper'); casos++;
    }
    return `${casos} casos con las 3 funciones reales y red simulada · ninguna clave sb_* como Bearer · sin cuentas ni códigos reales`;
  });

  // ---------- 6. Catálogo ----------
  grupo('Catálogo de ejercicios');
  await prueba('228 ejercicios con la misma estructura (lint existente)', () => {
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return r.salida.split('\n').filter(Boolean).pop() || 'sin avisos';
  });
  await prueba('guía de cada ejercicio es de su patrón y nombre/técnica no se contradicen (tanda 1)', () => {
    // El lint lleva el detector (guiaClave por patrón + contradicciones
    // nombre/técnica/desc); aquí se comprueba que existe y que el código
    // de antes (alias a la guía de otro ejercicio) ya no está.
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('GUIAS_POR_PATRON') && lint.includes('guiaClave'),
      'el lint no caza la guía de otro ejercicio');
    const tecnica = leer('js/tecnica.js');
    afirmar(!/abductores: 'zancada'|aductores: 'zancada'|crunch_maquina: 'plancha'/.test(tecnica),
      'sigue un alias a la guía de otro ejercicio');
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '228 guías de su patrón · sin contradicciones nombre/técnica';
  });
  await prueba('pasos que describían otro ejercicio tienen texto propio (tanda 2 mínima)', () => {
    const tecnica = leer('js/tecnica.js');
    const bloque = tecnica.slice(tecnica.indexOf('const PASOS_EJERCICIO'),
      tecnica.indexOf('export const pasosDibujo'));
    const propios = new Set([...bloque.matchAll(/'([a-z0-9-]+)': \[/g)].map(m => m[1]));
    const corregidos = ['jalon-bandas', 'laterales-polea', 'press-maquina',
      'press-inclinado-maquina', 'hip-thrust', 'hack-squat', 'remo-mancuerna',
      'remo-polea', 'flexiones-diamante', 'zancada-atras', 'superman',
      'press-hombro-bandas', 'press-hombro-maquina', 'curl-bandas',
      'sentadilla-goblet', 'sentadilla-goblet-kb', 'sentadilla-peso'];
    const faltan = corregidos.filter(id => !propios.has(id));
    afirmar(faltan.length === 0,
      `sin pasos propios (caen al genérico de otro ejercicio): ${faltan.join(', ')}`);
    afirmar(!bloque.includes("'jalon-bandas': ['Sentado"),
      'el jalón con banda sigue descrito como sentado con barra');
    return `${corregidos.length} ejercicios con pasos propios · alcance mínimo, resto de genéricos intactos`;
  });
  await prueba('títulos de vídeo con el ejercicio y generador de gifs al día (tanda 3)', () => {
    const app = leer('js/app.js');
    afirmar(!app.includes('aria-label="Vídeo de técnica"') && app.includes('Vídeo de técnica de ${esc(e.nombre)}'),
      'queda un título de vídeo genérico sin el nombre del ejercicio');
    afirmar(app.includes('Ver vídeos de técnica de ${esc(e.nombre)}'),
      'el botón de vídeos no nombra el ejercicio');
    const mapaDe = t => Object.fromEntries([...t.matchAll(/'([\w-]+)': '([^']+\.gif)'/g)].map(m => [m[1], m[2]]));
    const enUso = mapaDe(leer('js/gifs.js'));
    const generador = mapaDe(leer('scripts/generar-gifs.mjs'));
    const difieren = [...new Set([...Object.keys(enUso), ...Object.keys(generador)])]
      .filter(id => enUso[id] !== generador[id]);
    afirmar(difieren.length === 0,
      `generar-gifs.mjs no reproduce js/gifs.js; difieren: ${difieren.join(', ')}`);
    return `${Object.keys(enUso).length} GIF en uso reproducibles por el generador · títulos con nombre`;
  });
  await prueba('tanda 1 graves: los 17 enseñan su variante exacta (auditoría 228)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('GRAVES_17') && lint.includes('VARIANTE_GRAVE'),
      'el lint no fija los 17 graves revisados');
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    // Autoprueba contra el estado anterior: vídeos de otra variante y
    // texto contra el medio ya no están.
    const videos = leer('js/videos.js');
    afirmar(!/^  'remo-invertido':/m.test(videos) && !/^  'remo-alto-maquina':/m.test(videos),
      'sigue un vídeo de otra variante en un grave');
    const { VIDEOS_RETIRADOS } = await import(new URL('../js/verificacion-medios.js', import.meta.url));
    afirmar(VIDEOS_RETIRADOS['remo-invertido'] && VIDEOS_RETIRADOS['remo-alto-maquina'],
      'vídeos graves retirados sin registrar');
    afirmar(leer('js/ejercicios.js').includes('antebrazos apoyados en los muslos'),
      'curl-muneca sigue descrito contra su medio sentado');
    return '17 graves con medio revisado visualmente y huella fijada · 2 vídeos de otra variante retirados';
  });
  await prueba('tanda 2 animación: fundido lento con pausa y corte seco en los 7 (auditoría 228)', async () => {
    const css = leer('css/estilos.css');
    const app = leer('js/app.js');
    const { SIN_FUNDIDO_ESCENA_DISTINTA } = await import(new URL('../js/verificacion-medios.js', import.meta.url));
    const { esGifDelRepositorio } = await import(new URL('../js/gifs.js', import.meta.url));
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    afirmarSin(detectarAnimacionDescompuesta(css, app, SIN_FUNDIDO_ESCENA_DISTINTA),
      'animación de la ficha rápida o que se descompone');
    // Autoprueba: el detector tiene que fallar con el código anterior
    // (fundido de 2,4 s, GIF servido primero y sin registro de los 7).
    const cssAntes = '.visor-fundido .fundido-b { animation: fundido-medios 2.4s ease-in-out infinite alternate; }\n'
      + '@keyframes fundido-medios { 0%, 18% { opacity: 0; } 82%, 100% { opacity: 1; } }';
    const appAntes = "const movimiento = gif ? capaVisor(gif, `Animación del movimiento de ${e.nombre}`, 'visor-gif') : fundido;";
    const antes = detectarAnimacionDescompuesta(cssAntes, appAntes, {});
    afirmar(antes.length >= 5, `autoprueba: el detector solo caza ${antes.length} fallos del código anterior`);
    // Velocidad GIF: un <img> animado no admite gobernarla; solo queda
    // servido el del repositorio sin medio propio, documentado.
    const gifRepo = Ej.EJERCICIOS.filter(e => esGifDelRepositorio(e.id)).map(e => e.id);
    afirmar(JSON.stringify(gifRepo) === JSON.stringify([]),
      `GIF del repositorio servidos sin decidir: ${gifRepo.join(', ')}`);
    afirmar(leer('js/gifs.js').includes('NO se puede gobernar desde la app'),
      'sin documentar por qué la velocidad del GIF no se gobierna en la app');
    afirmar(!/duration=110/.test(leer('scripts/generar-medios-propios.py')),
      'el generador vuelve a crear el -mov.webp a 110 ms por fotograma');
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return 'fundido 3,8 s con pausa del 35 % · corte seco en 7 · autoprueba caza el código anterior · ningún GIF del repositorio servido desde la tanda 5';
  });
  await prueba('tanda 3 invertidos: inicio/fin en orden y con recorrido (auditoría 228)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA3_INVERTIDOS'), 'el lint no fija los 14 de la tanda 3');
    const bloque = lint.slice(lint.indexOf('TANDA3_INVERTIDOS'), lint.indexOf('TANDA4_RESTO_MAL'));
    const esperadas = {};
    for (const m of bloque.matchAll(/'([\w-]+)': \['([0-9a-f]{16})', '([0-9a-f]{16})', '([0-9a-f]{16})'/g)) {
      esperadas[m[1]] = [m[2], m[3], m[4]];
    }
    afirmar(Object.keys(esperadas).length === 14,
      `tanda 3 con ${Object.keys(esperadas).length} ejercicios fijados, se esperaban 14`);
    const huella = ruta => createHash('sha256')
      .update(readFileSync(join(RAIZ, ruta))).digest('hex').slice(0, 16);
    const reales = Object.fromEntries(Object.keys(esperadas).map(id => [id,
      ['inicio', 'fin', 'mov'].map(s => huella(`assets/medios-dantal/${id}-${s}.webp`))]));
    afirmarSin(detectarRecorridoInvertido(reales, esperadas),
      'recorrido invertido o inicio≈fin en la tanda 3');
    // Autoprueba contra el estado de la auditoría (2.113): extremos
    // cruzados e inicio=fin tienen que saltar en los 14.
    const cruzados = Object.fromEntries(Object.entries(esperadas)
      .map(([id, [i, f, m]]) => [id, [f, i, m]]));
    const cazaCruce = detectarRecorridoInvertido(cruzados, esperadas);
    afirmar(cazaCruce.filter(h => h.includes('invertido')).length === 14,
      `autoprueba: solo caza ${cazaCruce.length} cruces de 14`);
    const iguales = Object.fromEntries(Object.entries(esperadas)
      .map(([id, [i, , m]]) => [id, [i, i, m]]));
    const cazaIgual = detectarRecorridoInvertido(iguales, esperadas);
    afirmar(cazaIgual.filter(h => h.includes('sin recorrido')).length === 14,
      `autoprueba: solo caza ${cazaIgual.length} inicio=fin de 14`);
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '14 en orden inicio→fin con recorrido (revisados visualmente en la 2.129, sin regenerar) · autoprueba caza cruces e inicio=fin';
  });
  await prueba('tanda 4 resto MAL: texto, pasos y músculo con el medio (auditoría 228)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA4_RESTO_MAL') && lint.includes('VARIANTE_TANDA4'),
      'el lint no fija la tanda 4');
    const bloque = lint.slice(lint.indexOf('TANDA4_RESTO_MAL'), lint.indexOf('const VARIANTE_TANDA4'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 38, `tanda 4 con ${ids.length} ejercicios fijados, se esperaban 38 (34 + 4 gemelos)`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const fichas = {};
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e, `${id} fuera del catálogo`);
      fichas[id] = { nombre: e.nombre, desc: e.desc, nota: e.tecnica?.nota || '',
        pasos: Tec.pasosDibujo(e), musculos: e.musculos, equipo: e.equipo, tecnica: e.tecnica };
    }
    afirmarSin(detectarTextoContraMedio(fichas), 'texto/pasos/músculo contra el medio en la tanda 4');
    // Autoprueba contra el estado anterior a la tanda 4: cada defecto
    // corregido tiene que saltar en el detector.
    const antes = JSON.parse(JSON.stringify(fichas));
    antes['face-pull'].tecnica.posicion = 'de-rodillas';
    antes['face-pull'].desc = 'De rodillas con la cuerda a la altura de la cara.';
    antes['ytw'].tecnica.apoyo = 'banco'; antes['ytw'].equipo = ['banco'];
    antes['ytw'].pasos = ['Boca abajo en el banco inclinado, brazos colgando', 'Eleva en cruz (T)'];
    antes['curl-femoral-fitball'].equipo = [];
    antes['curl-femoral-fitball'].nombre = 'Curl femoral deslizante';
    antes['curl-femoral-fitball'].desc = 'Talones sobre una toalla en suelo liso.';
    antes['curl-femoral-fitball'].pasos = ['Talones lejos', 'Desliza los talones hacia ti'];
    antes['gemelos-pie'].pasos = ['Talones por debajo del escalón', 'De puntillas'];
    antes['gemelos-pie'].desc = 'Baja estirando los talones por debajo del escalón.';
    antes['gemelos-una-pierna'].equipo = ['mancuernas'];
    antes['gemelos-una-pierna'].tecnica.apoyo = 'sin-apoyo';
    antes['pullover-polea-cuerda'].tecnica.maneral = 'agarre-d';
    antes['paseo-granjero'].musculos = ['cuadriceps', 'gemelos'];
    antes['dominadas-lastradas'].musculos = ['pecho'];
    antes['toque-talones-alterno'].musculos = ['pecho'];
    antes['prensa-horizontal'].tecnica.posicion = 'tumbado-boca-arriba';
    antes['prensa-horizontal'].pasos = ['Tumbado, pies en la plataforma', 'Empuja'];
    antes['curl-mancuernas'].tecnica.lado = 'alternado';
    antes['curl-mancuernas'].desc = 'Alterna brazos, girando las palmas al subir.';
    const caza = detectarTextoContraMedio(antes);
    for (const id of ['face-pull', 'ytw', 'curl-femoral-fitball', 'gemelos-pie',
      'gemelos-una-pierna', 'pullover-polea-cuerda', 'paseo-granjero',
      'dominadas-lastradas', 'toque-talones-alterno', 'prensa-horizontal', 'curl-mancuernas']) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el defecto anterior de ${id}`);
    }
    // Los 3 GIF de otra variante retirados no vuelven al mapa.
    const gifs = leer('js/gifs.js');
    for (const id of ['face-pull', 'prensa-horizontal', 'gemelos-una-pierna']) {
      afirmar(!new RegExp(`^  '${id}':`, 'm').test(gifs), `${id}: GIF de otra variante de vuelta en js/gifs.js`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '34 revisados contra la 2.130 (19 ya bien, 15 corregidos: 14 texto/pasos/técnica y flexiones cerradas con medio regenerado) + 4 gemelos pie plano · autoprueba caza el texto anterior';
  });
  await prueba('tanda 5 dudosos: ampliados y resueltos con su variante (auditoría 228)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA5_DUDOSOS') && lint.includes('VARIANTE_TANDA5'),
      'el lint no fija la tanda 5');
    const bloque = lint.slice(lint.indexOf('TANDA5_DUDOSOS'), lint.indexOf('const VARIANTE_TANDA5'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 15, `tanda 5 con ${ids.length} ejercicios fijados, se esperaban 15`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const { esGifDelRepositorio } = await import(new URL('../js/gifs.js', import.meta.url));
    const fichas = {};
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e, `${id} fuera del catálogo`);
      fichas[id] = { nombre: e.nombre, desc: e.desc, nota: e.tecnica?.nota || '',
        pasos: Tec.pasosDibujo(e), musculos: e.musculos, equipo: e.equipo, tecnica: e.tecnica,
        medioPropio: MEDIOS_PROPIOS_IDS.has(id) };
    }
    const gifRepo = Ej.EJERCICIOS.filter(e => esGifDelRepositorio(e.id)).map(e => e.id);
    afirmarSin(detectarDudosoContraMedio(fichas, gifRepo), 'dudoso sin resolver o contra el medio en la tanda 5');
    // Autoprueba contra el estado anterior a la tanda 5 (2.131): cada
    // defecto corregido tiene que saltar en el detector.
    const antes = JSON.parse(JSON.stringify(fichas));
    antes['remo-alto-pecho-maquina'].tecnica.apoyo = 'pecho-apoyado';
    antes['remo-alto-pecho-maquina'].desc = 'Sentado con el pecho apoyado, tira de las asas altas.';
    antes['remo-alto-pecho-maquina'].pasos = ['Sentado con el pecho apoyado y los brazos extendidos hacia las asas altas.', 'Tira de las asas hasta el pecho'];
    antes['extension-triceps-polea'].tecnica.maneral = 'barra-v';
    antes['extension-triceps-polea'].desc = 'Codos pegados. Extiende los brazos hacia abajo por completo.';
    antes['remo-maquina'].pasos = ['Sentado, pecho apoyado o espalda recta, brazos estirados', 'Codos atrás, escápulas juntas'];
    antes['bicicleta-estatica'].medioPropio = false;
    antes['sentadilla-sissy-mancuerna'].tecnica.apoyo = 'sin-apoyo';
    antes['sentadilla-sissy-mancuerna'].equipo = ['mancuernas'];
    antes['sentadilla-sissy-mancuerna'].desc = 'Una mancuerna al pecho. Inclina el cuerpo atrás.';
    antes['curl-toalla'].medioPropio = false;
    const caza = detectarDudosoContraMedio(antes, ['bicicleta-estatica']);
    for (const id of ['remo-alto-pecho-maquina', 'extension-triceps-polea', 'remo-maquina',
      'bicicleta-estatica', 'sentadilla-sissy-mancuerna', 'curl-toalla']) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el defecto anterior de ${id}`);
    }
    // Los 2 GIF retirados no vuelven al mapa.
    const gifs = leer('js/gifs.js');
    for (const id of ['extension-triceps-polea', 'bicicleta-estatica']) {
      afirmar(!new RegExp(`^  '${id}':`, 'm').test(gifs), `${id}: GIF retirado de vuelta en js/gifs.js`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '15 ampliados contra la 2.131 (9 ya bien, 6 corregidos: 2 medios regenerados, 3 texto/pasos/maneral y bicicleta con medio propio) · autoprueba caza el estado anterior · ningún GIF del repositorio servido';
  });
  await prueba('tanda 6 vídeos: contenido verificado, otra variante fuera (auditoría 228)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA6_VIDEOS_VERIFICADOS'), 'el lint no fija el mapa de vídeos verificado por contenido');
    const bloque = lint.slice(lint.indexOf('TANDA6_VIDEOS_VERIFICADOS'), lint.indexOf('for (const [id, vid] of Object.entries(TANDA6_VIDEOS_VERIFICADOS))'));
    const fijados = [...bloque.matchAll(/'([\w-]+)': '[A-Za-z0-9_-]{11}'/g)].map(m => m[1]);
    afirmar(fijados.length === 63, `tanda 6 con ${fijados.length} vídeos fijados, se esperaban 63`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const { VIDEOS_TECNICA } = await import(new URL('../js/videos.js', import.meta.url));
    const { VIDEOS_RETIRADOS } = await import(new URL('../js/verificacion-medios.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    afirmar(Object.keys(VIDEOS_TECNICA).length === 63, `vídeos servidos ${Object.keys(VIDEOS_TECNICA).length}, se esperaban 63 de 228`);
    afirmar(Ej.EJERCICIOS_BASE.filter(e => !VIDEOS_TECNICA[e.id]).length === 165,
      'sin vídeo en la base no son 165');
    afirmar(Ej.EJERCICIOS_BASE.every(e => MEDIOS_PROPIOS_IDS.has(e.id)),
      'algún ejercicio base sin medio propio que cubra la ficha sin vídeo');
    afirmarSin(detectarVideoContraVariante(VIDEOS_TECNICA, VIDEOS_RETIRADOS),
      'vídeo de otra variante o retirado en el mapa');
    // Autoprueba contra el mapa anterior a la tanda 6 (2.132): los 9
    // vídeos que enseñaban otra variante tienen que saltar.
    const antes = { ...VIDEOS_TECNICA };
    delete antes['curl-martillo-cuerda'];
    delete antes['extension-triceps-cuerda'];
    Object.assign(antes, {
      'zancada-mancuernas': 'uqvt79Uh4o4', 'jalon-bandas': 'cX1AoSUeIwg',
      'gemelos-pie': 'XvHhG4E4tDo', 'curl-toalla': 'MTdYNFd3Gzg',
      'press-frances': 'fQ-KB40W3d8', 'pajaro': '24z3h_bZ7Zo',
      'patada-gluteo': 'RT5ZuVCy5Ac', 'curl-polea': 'lI5r6DnQhC4',
      'extension-triceps-polea': 'HAS8uy73HqM',
    });
    const caza = detectarVideoContraVariante(antes, VIDEOS_RETIRADOS);
    for (const id of ['zancada-mancuernas', 'jalon-bandas', 'gemelos-pie', 'curl-toalla',
      'press-frances', 'pajaro', 'patada-gluteo', 'curl-polea', 'extension-triceps-polea',
      'curl-martillo-cuerda', 'extension-triceps-cuerda']) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el vídeo anterior de ${id}`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '70 vídeos vistos por contenido (61 su variante, 7 retirados, 2 reasignados a su ficha de cuerda) · 63 fijados exactos en el lint · 165 sin vídeo con medio propio · autoprueba caza el mapa de la 2.132';
  });
  await prueba('tanda 7 máquinas y polea: texto y datos con su medio (auditoría 656)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA7_TEXTO_DATOS') && lint.includes('VARIANTE_TANDA7'),
      'el lint no fija la tanda 7 máquinas+polea');
    const bloque = lint.slice(lint.indexOf('TANDA7_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 30, `tanda 7 con ${ids.length} ejercicios fijados, se esperaban 30`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const Gen = await import(new URL('../js/generador.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const fichas = {};
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      afirmar(MEDIOS_PROPIOS_IDS.has(id), `${id} sin medio propio`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    // El detector ampliado con barra y mancuernas exige también esas
    // fichas: se cargan las 28 + 50 de los bloques del lint.
    const bloqueBarra = lint.slice(lint.indexOf('TANDA7_BARRA_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_BARRA'));
    for (const id of [...bloqueBarra.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueManc = lint.slice(lint.indexOf('TANDA7_MANCUERNAS_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_MANCUERNAS'));
    for (const id of [...bloqueManc.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueBanda = lint.slice(lint.indexOf('TANDA7_BANDA_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_BANDA'));
    for (const id of [...bloqueBanda.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueCorporal = lint.slice(lint.indexOf('TANDA7_CORPORAL_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_CORPORAL'));
    for (const id of [...bloqueCorporal.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    const bloqueResto = lint.slice(lint.indexOf('TANDA7_RESTO_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_RESTO'));
    for (const id of [...bloqueResto.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    afirmarSin(detectarTextoDatosTanda7(fichas), 'texto/datos contra el medio en la tanda 7');
    // Patrón frontal completo: 10 elevaciones frontales (2 base + 8
    // biblioteca) en hombro_front, ninguna en hombro_lat, y las 2 base
    // siguen alcanzables por el generador sin entrar la biblioteca.
    const frontales = Ej.EJERCICIOS.filter(e => /^elevaci/i.test(e.nombre) && /frontal/i.test(e.nombre));
    afirmar(frontales.length === 10 && frontales.every(e => e.patron === 'hombro_front'),
      `frontales ${frontales.length} con patrones ${[...new Set(frontales.map(e => e.patron))].join(',')}`);
    afirmar(Ej.PATRONES.hombro_front === 'Hombro frontal', 'sin etiqueta Hombro frontal');
    const candFront = Gen.candidatos('hombro_front', { nivel: 'avanzado', equipamiento: 'comercial' });
    afirmar(candFront.length === 2 && candFront.every(e => !e.soloBiblioteca),
      `candidatos hombro_front ${candFront.map(e => e.id).join(',')}`);
    // Autoprueba contra el estado anterior a la tanda 7 (2.137): el
    // texto genérico y los datos viejos tienen que saltar en los 30.
    const antes = JSON.parse(JSON.stringify(fichas));
    const generico = {
      'press-cerrado-en-multipower': ['Codos cerrados y fijos, antebrazos flexionados', 'Extiende los brazos sin abrir los codos'],
      'extension-de-triceps-con-peso-corporal-en-multipower': ['Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
      'extension-de-triceps-tumbado-en-multipower-con-agarre-estrecho': ['Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
      'curl-femoral-en-maquina-de-palanca-de-pie': ['Piernas estiradas, cadera quieta', 'Talones hacia los glúteos y vuelta despacio'],
      'elevacion-de-gemelos-tumbado-en-prensa-horizontal': ['Talones abajo, estirando', 'Sube de puntillas lo más alto posible y pausa'],
      'remo-escapular-en-maquina-con-pecho-apoyado': ['Brazos estirados, escápulas sueltas', 'Codos atrás, escápulas juntas'],
      'prensa-de-piernas-a-una-pierna': ['Pies en el centro de la plataforma, rodillas a 90°', 'Empuja sin bloquear las rodillas'],
      'prensa-de-piernas-con-pies-bajos': ['Pies en el centro de la plataforma, rodillas a 90°', 'Empuja sin bloquear las rodillas'],
      'extension-inversa-de-cadera-en-multipower': ['Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
      'extension-inversa-de-cadera-en-maquina': ['Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
      'extension-de-cadera-en-maquina-de-pie': ['Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
      'extension-de-cadera-de-rodillas-en-multipower': ['Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
      'extension-de-cadera-en-maquina-a-una-pierna-de-pie': ['Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
      'hip-thrust-a-una-pierna-en-maquina': ['Tumbado, rodillas flexionadas y cadera baja', 'Cadera arriba: rodilla, cadera y hombro en línea'],
      'press-de-pecho-en-polea-baja-hacia-arriba': ['Manos a la altura del pecho, codos flexionados', 'Empuja hasta extender los brazos'],
      'aperturas-en-polea-alta-a-una-mano': ['Brazos abiertos, codos algo flexionados', 'Junta los brazos apretando el pecho'],
      'retraccion-escapular-en-polea-sentado': ['Brazos estirados, escápulas sueltas', 'Codos atrás, escápulas juntas'],
      'rotacion-interna-en-polea-a-una-mano': ['Codo pegado al cuerpo, antebrazo al frente', 'Gira el antebrazo hacia dentro sin mover el codo'],
      'curl-en-polea-alta-a-una-mano': ['Brazos estirados, codos pegados', 'Flexiona sin mover los codos'],
      'curl-en-polea-alta-alterno': ['Brazos estirados, codos pegados', 'Flexiona sin mover los codos'],
      'extension-de-triceps-sobre-la-cabeza-en-polea-baja': ['Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
      'extension-de-triceps-en-polea-tras-la-nuca-a-una-mano': ['Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
      'patada-lateral-de-gluteo-en-polea-baja': ['Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
      'abduccion-de-cadera-en-polea-sentado': ['Piernas juntas o cerca, tronco quieto', 'Abre las piernas contra la resistencia y vuelve despacio'],
      'rodillo-de-muneca-en-polea': ['Antebrazo apoyado y quieto', 'Mueve solo la muñeca en todo el recorrido'],
      'hip-thrust-en-polea': ['Tumbado, rodillas flexionadas y cadera baja', 'Cadera arriba: rodilla, cadera y hombro en línea'],
      'elevacion-tibial-anterior-en-polea-sentado': ['Talón apoyado, punta alejada', 'Tira de la punta del pie hacia ti y vuelve despacio'],
      'elevacion-tibial-anterior-en-polea-de-pie': ['Talón apoyado, punta alejada', 'Tira de la punta del pie hacia ti y vuelve despacio'],
      'elevacion-frontal-en-polea-a-una-mano': ['Brazos abajo, peso ligero', 'Brazos al frente a la altura de los hombros'],
      'extension-de-cadera-en-polea-a-una-pierna-inclinado': ['Pierna de trabajo atrás, pelvis nivelada', 'Extiende la cadera apretando el glúteo'],
    };
    for (const [id, pasos] of Object.entries(generico)) antes[id].pasos = pasos;
    antes['curl-femoral-en-maquina-de-palanca-de-pie'].tecnica.lado = 'bilateral';
    antes['elevacion-tibial-anterior-en-polea-sentado'].tecnica.lado = 'bilateral';
    antes['elevacion-tibial-anterior-en-polea-de-pie'].tecnica.lado = 'bilateral';
    antes['elevacion-de-gemelos-tumbado-en-prensa-horizontal'].nombre = 'Elevación de gemelos tumbado en prensa horizontal';
    antes['elevacion-frontal-en-polea-a-una-mano'].patron = 'hombro_lat';
    antes['remo-escapular-en-maquina-con-pecho-apoyado'].guia = 'tiron_h';
    antes['retraccion-escapular-en-polea-sentado'].guia = 'tiron_h';
    antes['patada-lateral-de-gluteo-en-polea-baja'].guia = 'patada_gluteo';
    antes['rodillo-de-muneca-en-polea'].guia = 'antebrazo';
    antes['rodillo-de-muneca-en-polea'].claves = ['Antebrazo apoyado y quieto'];
    const caza = detectarTextoDatosTanda7(antes);
    for (const id of ids) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el estado anterior de ${id}`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '30 con pasos propios contra su medio (14 máquina + 16 polea) · lado unilateral en 3 · nombre sentado con id estable · patrón hombro_front en 10 frontales · autoprueba caza el texto/datos de la 2.137 en los 30';
  });
  await prueba('tanda 7 barra y barra Z: texto y datos con su medio (auditoría 656)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA7_BARRA_TEXTO_DATOS') && lint.includes('VARIANTE_TANDA7_BARRA'),
      'el lint no fija la tanda 7 barra y barra Z');
    const bloque = lint.slice(lint.indexOf('TANDA7_BARRA_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_BARRA'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 28, `tanda 7 barra con ${ids.length} ejercicios fijados, se esperaban 28`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const fichas = {};
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      afirmar(MEDIOS_PROPIOS_IDS.has(id), `${id} sin medio propio`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    // El detector es el mismo de máquinas+polea, ampliado con barra:
    // se le pasan las 108 fichas (30 + 28 + 50) y tiene que callar.
    const bloqueMaq = lint.slice(lint.indexOf('TANDA7_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7'));
    for (const id of [...bloqueMaq.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueManc = lint.slice(lint.indexOf('TANDA7_MANCUERNAS_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_MANCUERNAS'));
    for (const id of [...bloqueManc.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueBanda = lint.slice(lint.indexOf('TANDA7_BANDA_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_BANDA'));
    for (const id of [...bloqueBanda.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueCorporal = lint.slice(lint.indexOf('TANDA7_CORPORAL_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_CORPORAL'));
    for (const id of [...bloqueCorporal.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    const bloqueResto = lint.slice(lint.indexOf('TANDA7_RESTO_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_RESTO'));
    for (const id of [...bloqueResto.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    afirmarSin(detectarTextoDatosTanda7(fichas), 'texto/datos contra el medio en la tanda 7 barra');
    // Autoprueba contra el estado anterior a la 7C-1 (2.138): el texto
    // genérico y los datos viejos tienen que saltar en los 28.
    const antes = JSON.parse(JSON.stringify(fichas));
    const generico = {
      'tiron-parcial-con-barra-desde-soportes': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'press-cerrado-con-barra-z': ['Codos cerrados y fijos, antebrazos flexionados', 'Extiende los brazos sin abrir los codos'],
      'press-de-suelo-con-agarre-estrecho-con-barra': ['Codos cerrados y fijos, antebrazos flexionados', 'Extiende los brazos sin abrir los codos'],
      'press-jm-con-barra-libre': ['Codos cerrados y fijos, antebrazos flexionados', 'Extiende los brazos sin abrir los codos'],
      'peso-muerto-con-barra-hexagonal': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'peso-muerto-con-barra-desde-bloques': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'peso-muerto-con-barra-y-deficit': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'peso-muerto-con-barra-anclada': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'encogimientos-de-hombros-con-barra-anclada': ['Hombros abajo, brazos estirados', 'Sube los hombros hacia las orejas y baja despacio'],
      'press-de-banca-con-barra-y-pausa-en-el-pecho': ['Manos a la altura del pecho, codos flexionados', 'Empuja hasta extender los brazos'],
      'press-militar-con-barra-y-pausa': ['Peso a la altura de los hombros', 'Brazos extendidos sobre la cabeza'],
      'sentadilla-con-barra-y-pausa-abajo': ['De pie, peso sobre todo el pie', 'Abajo: muslos paralelos, espalda neutra'],
      'peso-muerto-rumano-con-barra-y-pausa-bajo-la-rodilla': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'press-con-barra-anclada-a-dos-manos-de-pie-para-pecho': ['Extremo de la barra al hombro, abdomen apretado', 'Empuja en diagonal hasta extender el brazo'],
      'press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho': ['Extremo de la barra al hombro, abdomen apretado', 'Empuja en diagonal hasta extender el brazo'],
      'press-tras-nuca-sentado-con-barra': ['Peso a la altura de los hombros', 'Brazos extendidos sobre la cabeza'],
      'curl-de-biceps-con-barra-y-agarre-ancho': ['Brazos estirados, codos pegados', 'Flexiona sin mover los codos'],
      'curl-arana-con-barra-z': ['Brazos estirados, codos pegados', 'Flexiona sin mover los codos'],
      'curl-arrastrado-con-barra': ['Brazos estirados, codos pegados', 'Flexiona sin mover los codos'],
      'extension-de-triceps-sobre-la-cabeza-con-barra-z-sentado': ['Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
      'extension-de-triceps-con-peso-corporal-en-barra-baja': ['Codos fijos junto al cuerpo', 'Extiende los brazos por completo'],
      'sentadilla-sobre-la-cabeza-con-barra': ['De pie, peso sobre todo el pie', 'Abajo: muslos paralelos, espalda neutra'],
      'sentadilla-con-barra-y-talones-elevados': ['De pie, peso sobre todo el pie', 'Abajo: muslos paralelos, espalda neutra'],
      'sentadilla-dividida-con-barra': ['De pie, pies a la anchura de la cadera', 'Rodilla trasera cerca del suelo, tronco vertical'],
      'sentadilla-dividida-con-pie-delantero-elevado-con-barra': ['De pie, pies a la anchura de la cadera', 'Rodilla trasera cerca del suelo, tronco vertical'],
      'buenos-dias-sentado-con-barra': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'buenos-dias-con-barra-anclada': ['Erguido, peso cerca del cuerpo', 'Cadera atrás, espalda recta, rodillas casi fijas'],
      'hip-thrust-con-barra-anclada': ['Tumbado, rodillas flexionadas y cadera baja', 'Cadera arriba: rodilla, cadera y hombro en línea'],
    };
    for (const [id, pasos] of Object.entries(generico)) antes[id].pasos = pasos;
    antes['tiron-parcial-con-barra-desde-soportes'].patron = 'tiron_h';
    antes['encogimientos-de-hombros-con-barra-anclada'].tecnica.lado = 'bilateral';
    antes['peso-muerto-con-barra-anclada'].tecnica.lado = 'bilateral';
    antes['peso-muerto-con-barra-hexagonal'].guia = 'bisagra';
    antes['press-con-barra-anclada-a-dos-manos-de-pie-para-pecho'].guia = 'landmine';
    antes['press-con-barra-anclada-a-dos-manos-de-pie-para-pecho'].claves = ['Empuja en diagonal hasta extender el brazo'];
    antes['press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho'].guia = 'landmine';
    antes['press-con-barra-anclada-arrodillado-a-dos-manos-para-pecho'].claves = ['Empuja en diagonal hasta extender el brazo'];
    antes['curl-arrastrado-con-barra'].guia = 'biceps';
    antes['curl-arrastrado-con-barra'].claves = ['Codos quietos en su sitio'];
    antes['sentadilla-con-barra-y-talones-elevados'].guia = 'sentadilla';
    antes['sentadilla-con-barra-y-talones-elevados'].claves = ['Empuja el suelo con todo el pie'];
    const caza = detectarTextoDatosTanda7(antes);
    for (const id of ids) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el estado anterior de ${id}`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '27 con pasos propios contra su medio (8 invertidos en el orden de la imagen + 4 pausas + 15 donde el genérico contradecía) · lado unilateral en 2 · patrón bisagra del tirón parcial · hexagonal como sentadilla · guía propia en 5 · autoprueba caza el texto/datos de la 2.138 en los 28';
  });
  await prueba('tanda 7 mancuernas: texto y datos con su medio (auditoría 656)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA7_MANCUERNAS_TEXTO_DATOS') && lint.includes('VARIANTE_TANDA7_MANCUERNAS'),
      'el lint no fija la tanda 7 mancuernas');
    const bloque = lint.slice(lint.indexOf('TANDA7_MANCUERNAS_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_MANCUERNAS'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 50, `tanda 7 mancuernas con ${ids.length} ejercicios fijados, se esperaban 50`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const fichas = {};
    for (const bloquePrevio of ['TANDA7_TEXTO_DATOS', 'TANDA7_BARRA_TEXTO_DATOS']) {
      const fin = bloquePrevio === 'TANDA7_TEXTO_DATOS' ? 'const VARIANTE_TANDA7' : 'const VARIANTE_TANDA7_BARRA';
      const b = lint.slice(lint.indexOf(bloquePrevio), lint.indexOf(fin));
      for (const id of [...b.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
        const e = Ej.EJERCICIOS.find(x => x.id === id);
        afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
        const g = Tec.guiaEjercicio(e);
        fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
          claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
      }
    }
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      afirmar(MEDIOS_PROPIOS_IDS.has(id), `${id} sin medio propio`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueBanda = lint.slice(lint.indexOf('TANDA7_BANDA_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_BANDA'));
    for (const id of [...bloqueBanda.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueCorporal = lint.slice(lint.indexOf('TANDA7_CORPORAL_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_CORPORAL'));
    for (const id of [...bloqueCorporal.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    const bloqueResto = lint.slice(lint.indexOf('TANDA7_RESTO_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_RESTO'));
    for (const id of [...bloqueResto.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    afirmarSin(detectarTextoDatosTanda7(fichas), 'texto/datos contra el medio en la tanda 7 mancuernas');
    // Autoprueba contra el estado anterior a la 7D-1 (2.139): el texto
    // genérico y los datos viejos tienen que saltar en los 50.
    const antes = JSON.parse(JSON.stringify(fichas));
    const generico = {
      'pullover-con-mancuerna-en-banco-inclinado': ["Brazos casi rectos en el estiramiento", "Baja en arco apretando la espalda"],
      'curl-excentrico-a-una-mano-asistido-con-mancuerna': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'press-jm-con-mancuernas': ["Codos cerrados y fijos, antebrazos flexionados", "Extiende los brazos sin abrir los codos"],
      'press-de-banca-alterno-con-mancuernas': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'press-inclinado-alterno-con-mancuernas': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'elevaciones-frontales-alternas-con-mancuernas': ["Brazos abajo, peso ligero", "Brazos al frente a la altura de los hombros"],
      'curl-de-biceps-alterno-con-mancuernas-de-pie': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-de-biceps-sentado-alterno-con-mancuernas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-martillo-alterno-con-mancuernas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-martillo-cruzado-al-pecho-con-mancuernas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'peso-muerto-rumano-con-mancuernas-y-pausa-bajo-la-rodilla': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'peso-muerto-rumano-isometrico-a-una-pierna-con-mancuerna': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'sujecion-de-puntillas-con-mancuerna-a-una-pierna': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'press-con-mancuernas-juntas-en-banco-inclinado': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'press-cruzado-tumbado-a-una-mano-con-mancuerna': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'elevaciones-laterales-con-recorrido-parcial-con-mancuernas': ["Brazos a los lados", "Brazos en cruz a la altura de los hombros"],
      'elevacion-frontal-con-pecho-apoyado-con-mancuernas': ["Brazos abajo, peso ligero", "Brazos al frente a la altura de los hombros"],
      'press-cubano-con-mancuernas': ["Mancuernas junto a los hombros, palmas hacia ti", "Gira las muñecas y empuja sobre la cabeza"],
      'curl-inclinado-a-una-mano-con-mancuerna': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-predicador-a-una-mano-con-mancuerna': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-arana-a-una-mano-con-mancuerna': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-martillo-inclinado-con-mancuernas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-zottman-sentado-con-mancuernas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-zottman-a-una-mano-con-mancuerna': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-de-biceps-con-mancuernas-y-rotacion-de-muneca': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-arrastrado-con-mancuernas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'extension-de-triceps-sobre-la-cabeza-con-mancuerna-a-dos-manos': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'extension-de-triceps-tumbado-a-una-mano-cruzada-con-mancuerna': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'press-tate-con-mancuernas': ["Codos cerrados y fijos, antebrazos flexionados", "Extiende los brazos sin abrir los codos"],
      'sentadilla-sobre-la-cabeza-con-mancuerna-a-una-mano': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-con-mancuerna-al-pecho-y-talones-elevados': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-dividida-con-mancuernas': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'sentadilla-dividida-con-pie-delantero-elevado-con-mancuernas': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'sentadilla-bulgara-inclinado-adelante-con-mancuernas': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'sentadilla-dividida-inclinado-adelante-con-mancuernas': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'zancada-con-pie-delantero-elevado-con-mancuernas': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'sentadilla-a-una-pierna-con-mancuerna': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'sentadilla-con-salto-con-mancuernas': ["De pie, cadera atrás y brazos listos", "Salta y aterriza suave flexionando las rodillas"],
      'buenos-dias-con-mancuernas': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'puente-rana-con-mancuerna': ["Tumbado, rodillas flexionadas y cadera baja", "Cadera arriba: rodilla, cadera y hombro en línea"],
      'zancada-inversa-inclinado-adelante-con-mancuernas': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'zancada-caminando-inclinado-adelante-con-mancuernas': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'subida-al-cajon-inclinado-adelante-con-mancuernas': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'zancada-lateral-inclinado-adelante-con-mancuerna': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'zancada-lateral-profunda-con-mancuerna-para-aductores': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'elevacion-de-soleo-de-pie-con-rodillas-flexionadas-con-mancuernas': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'lenador-con-mancuerna': ["Tronco girado hacia un lado, con control", "Gira el tronco hacia el lado contrario"],
      'brazo-y-pierna-contrarios-boca-arriba-con-mancuerna': ["Espalda neutra, brazo y pierna listos", "Extiende brazo y pierna contrarios y alterna"],
      'sujecion-lateral-con-mancuerna-de-pie': ["De lado a la carga, abdomen y glúteos apretados", "Extiende o aguanta sin que el tronco gire"],
      'hip-thrust-a-una-pierna-con-mancuerna': ["Tumbado, rodillas flexionadas y cadera baja", "Cadera arriba: rodilla, cadera y hombro en línea"],
    };
    for (const [id, pasos] of Object.entries(generico)) antes[id].pasos = pasos;
    antes['curl-martillo-cruzado-al-pecho-con-mancuernas'].tecnica.lado = 'bilateral';
    antes['curl-arrastrado-con-mancuernas'].guia = 'biceps';
    antes['curl-arrastrado-con-mancuernas'].claves = ['Codos quietos en su sitio'];
    antes['sentadilla-con-mancuerna-al-pecho-y-talones-elevados'].guia = 'sentadilla';
    antes['sentadilla-con-mancuerna-al-pecho-y-talones-elevados'].claves = ['Empuja el suelo con todo el pie'];
    for (const id of ['zancada-inversa-inclinado-adelante-con-mancuernas',
      'sentadilla-bulgara-inclinado-adelante-con-mancuernas',
      'sentadilla-dividida-inclinado-adelante-con-mancuernas',
      'zancada-caminando-inclinado-adelante-con-mancuernas']) {
      antes[id].guia = 'zancada';
      antes[id].claves = ['Baja en vertical, como un ascensor'];
    }
    const caza = detectarTextoDatosTanda7(antes);
    for (const id of ids) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el estado anterior de ${id}`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '50 con pasos propios contra su medio (3 invertidos en el orden de la imagen + alternos/pausa/sujeciones + genérico que contradecía) · lado alternado del martillo cruzado · guía propia en 6 · autoprueba caza el texto/datos de la 2.139 en los 50';
  });
  await prueba('tanda 7 banda: texto y datos con su medio (auditoría 656)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA7_BANDA_TEXTO_DATOS') && lint.includes('VARIANTE_TANDA7_BANDA'),
      'el lint no fija la tanda 7 banda');
    const bloque = lint.slice(lint.indexOf('TANDA7_BANDA_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_BANDA'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 68, `tanda 7 banda con ${ids.length} ejercicios fijados, se esperaban 68`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const fichas = {};
    for (const [bloquePrevio, fin] of [['TANDA7_TEXTO_DATOS', 'const VARIANTE_TANDA7'],
      ['TANDA7_BARRA_TEXTO_DATOS', 'const VARIANTE_TANDA7_BARRA'],
      ['TANDA7_MANCUERNAS_TEXTO_DATOS', 'const VARIANTE_TANDA7_MANCUERNAS']]) {
      const b = lint.slice(lint.indexOf(bloquePrevio), lint.indexOf(fin));
      for (const id of [...b.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
        const e = Ej.EJERCICIOS.find(x => x.id === id);
        afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
        const g = Tec.guiaEjercicio(e);
        fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
          claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
      }
    }
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      afirmar(MEDIOS_PROPIOS_IDS.has(id), `${id} sin medio propio`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica };
    }
    const bloqueCorporal = lint.slice(lint.indexOf('TANDA7_CORPORAL_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_CORPORAL'));
    for (const id of [...bloqueCorporal.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    const bloqueResto = lint.slice(lint.indexOf('TANDA7_RESTO_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_RESTO'));
    for (const id of [...bloqueResto.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    afirmarSin(detectarTextoDatosTanda7(fichas), 'texto/datos contra el medio en la tanda 7 banda');
    // Autoprueba contra el estado anterior a la 7E-1 (2.140): el texto
    // genérico y los datos viejos tienen que saltar en los 68.
    const antes = JSON.parse(JSON.stringify(fichas));
    const generico = {
      'press-de-pecho-con-banda-a-una-mano-de-pie': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'press-de-pecho-inclinado-con-banda': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'aperturas-con-banda-a-una-mano-de-pie': ["Brazos abiertos, codos algo flexionados", "Junta los brazos apretando el pecho"],
      'flexiones-a-una-mano-asistidas-con-banda': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'jalon-con-banda-a-una-mano-arrodillado': ["Brazos estirados hacia arriba", "Agarre al pecho, codos abajo y atrás"],
      'remo-inclinado-con-banda-a-dos-manos': ["Brazos estirados, escápulas sueltas", "Codos atrás, escápulas juntas"],
      'extension-lumbar-con-banda-de-pie': ["Tronco inclinado o boca abajo, con control", "Extiende hasta alinear el tronco y baja despacio"],
      'press-de-hombros-con-banda-a-una-mano': ["Peso a la altura de los hombros", "Brazos extendidos sobre la cabeza"],
      'elevacion-lateral-con-banda-a-una-mano': ["Brazos a los lados", "Brazos en cruz a la altura de los hombros"],
      'pajaros-inclinado-con-banda': ["Brazos al frente o colgando, escápulas sueltas", "Abre o tira juntando las escápulas, codos altos"],
      'aperturas-posteriores-con-banda-a-una-mano': ["Brazos al frente o colgando, escápulas sueltas", "Abre o tira juntando las escápulas, codos altos"],
      'tiron-a-la-cara-con-banda': ["Brazos al frente o colgando, escápulas sueltas", "Abre o tira juntando las escápulas, codos altos"],
      'elevacion-en-y-con-banda': ["Brazos al frente o colgando, escápulas sueltas", "Abre o tira juntando las escápulas, codos altos"],
      'curl-predicador-con-banda': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-de-biceps-sentado-con-banda-a-dos-manos': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-de-biceps-con-banda-tras-la-espalda': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-martillo-con-banda': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-con-banda-a-una-mano-arrodillado': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-de-biceps-arrodillado-con-banda-a-dos-manos': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'extension-de-triceps-sobre-la-cabeza-con-banda': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'patada-de-triceps-con-banda-a-una-mano': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'extension-de-triceps-con-banda-a-una-mano-de-pie': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'extension-de-triceps-inclinado-con-banda-a-dos-manos': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'extension-de-triceps-con-banda-sobre-la-cabeza-a-una-mano': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'sentadilla-frontal-con-banda': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-con-banda-y-talones-elevados': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-dividida-con-banda': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'sentadilla-a-una-pierna-asistida-con-banda': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'extension-de-cuadriceps-con-banda-a-una-pierna': ["Sentado, rodillas a 90°", "Piernas extendidas, aprieta arriba"],
      'peso-muerto-rumano-con-banda-a-una-pierna': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'buenos-dias-con-banda': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'peso-muerto-a-una-pierna-con-banda': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'peso-muerto-con-banda-desde-el-suelo': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'curl-femoral-con-banda-de-pie': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'curl-femoral-tumbado-con-banda-a-una-pierna': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'curl-femoral-arrodillado-con-banda-a-una-pierna': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'curl-femoral-sentado-con-banda': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'deslizamiento-de-talones-con-banda': ["Boca arriba, cadera arriba y talones lejos", "Desliza los talones hacia ti sin bajar la cadera"],
      'hip-thrust-con-banda': ["Tumbado, rodillas flexionadas y cadera baja", "Cadera arriba: rodilla, cadera y hombro en línea"],
      'puente-de-gluteo-a-una-pierna-con-banda': ["Tumbado, rodillas flexionadas y cadera baja", "Cadera arriba: rodilla, cadera y hombro en línea"],
      'extension-de-cadera-en-banco-romano-con-banda': ["Pierna de trabajo atrás, pelvis nivelada", "Extiende la cadera apretando el glúteo"],
      'extension-de-cadera-con-banda-de-pie': ["Pierna de trabajo atrás, pelvis nivelada", "Extiende la cadera apretando el glúteo"],
      'patada-de-gluteo-en-cuadrupedia-con-banda': ["Pierna de trabajo atrás, pelvis nivelada", "Extiende la cadera apretando el glúteo"],
      'abduccion-de-cadera-con-banda-de-pie': ["Piernas juntas o cerca, tronco quieto", "Abre las piernas contra la resistencia y vuelve despacio"],
      'abduccion-de-cadera-tumbado-de-lado-con-banda': ["Piernas juntas o cerca, tronco quieto", "Abre las piernas contra la resistencia y vuelve despacio"],
      'almeja-con-banda-tumbado-de-lado': ["Piernas juntas o cerca, tronco quieto", "Abre las piernas contra la resistencia y vuelve despacio"],
      'abduccion-en-puente-de-gluteo-con-banda': ["Piernas juntas o cerca, tronco quieto", "Abre las piernas contra la resistencia y vuelve despacio"],
      'sentadilla-con-banda-en-las-rodillas': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-sumo-con-banda-en-las-rodillas': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'peso-muerto-sumo-con-banda-para-gluteos': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'sentadilla-bulgara-con-banda-inclinado-adelante': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'puente-de-gluteo-con-pies-en-banco-y-banda': ["Tumbado, rodillas flexionadas y cadera baja", "Cadera arriba: rodilla, cadera y hombro en línea"],
      'elevacion-de-gemelos-sentado-con-banda': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'elevacion-de-gemelos-de-pie-con-banda-a-una-pierna': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'lenador-con-banda': ["Tronco girado hacia un lado, con control", "Gira el tronco hacia el lado contrario"],
      'brazo-y-pierna-contrarios-boca-arriba-con-banda': ["Espalda neutra, brazo y pierna listos", "Extiende brazo y pierna contrarios y alterna"],
      'brazo-y-pierna-contrarios-en-cuadrupedia-con-banda': ["En cuadrupedia, espalda neutra y mirada al suelo", "Extiende brazo y pierna contrarios sin girar la cadera y alterna"],
      'pronacion-de-antebrazo-con-banda': ["Antebrazo apoyado, mano con la carga", "Gira el antebrazo sin mover el codo"],
      'supinacion-de-antebrazo-con-banda': ["Antebrazo apoyado, mano con la carga", "Gira el antebrazo sin mover el codo"],
      'extension-de-dedos-con-banda': ["Dedos en la carga, muñeca firme", "Aprieta o abre los dedos sin mover la muñeca"],
      'apertura-de-mano-con-banda': ["Dedos en la carga, muñeca firme", "Aprieta o abre los dedos sin mover la muñeca"],
      'aduccion-de-cadera-con-banda-tumbado': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'aduccion-de-cadera-con-banda-sentado': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'desplazamiento-lateral-profundo-con-banda-para-aductores': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'elevacion-tibial-anterior-sentado-con-banda-a-dos-pies': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'elevacion-tibial-anterior-sentado-con-banda-a-una-pierna': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'dorsiflexion-con-banda-tumbado': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'elevacion-tibial-anterior-con-banda-y-talones-en-escalon': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
    };
    for (const [id, pasos] of Object.entries(generico)) antes[id].pasos = pasos;
    for (const id of ['curl-femoral-con-banda-de-pie', 'pronacion-de-antebrazo-con-banda',
      'supinacion-de-antebrazo-con-banda', 'extension-de-dedos-con-banda']) antes[id].tecnica.lado = 'bilateral';
    for (const id of ['aduccion-de-cadera-con-banda-tumbado', 'aduccion-de-cadera-con-banda-sentado']) antes[id].tecnica.lado = 'unilateral';
    antes['peso-muerto-sumo-con-banda-para-gluteos'].patron = 'gluteos_aisl';
    antes['sentadilla-con-banda-y-talones-elevados'].guia = 'sentadilla';
    antes['sentadilla-bulgara-con-banda-inclinado-adelante'].guia = 'zancada';
    antes['desplazamiento-lateral-profundo-con-banda-para-aductores'].guia = 'unilateral_pierna';
    const caza = detectarTextoDatosTanda7(antes);
    for (const id of ids) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el estado anterior de ${id}`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '68 con pasos propios contra su medio (invertidos 46/69 en el orden de la imagen, 53 cadera en el suelo, 56 ya arriba, plural a una mano/pierna y genérico que contradecía) · lado en 6 · patrón bisagra del sumo 69 · guía propia en 3 · autoprueba caza el texto/datos de la 2.140 en los 68';
  });
  await prueba('tanda 7 corporal: texto y datos con su medio (auditoría 656)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA7_CORPORAL_TEXTO_DATOS') && lint.includes('VARIANTE_TANDA7_CORPORAL'),
      'el lint no fija la tanda 7 corporal');
    const bloque = lint.slice(lint.indexOf('TANDA7_CORPORAL_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_CORPORAL'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 87, `tanda 7 corporal con ${ids.length} ejercicios fijados, se esperaban 87`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const fichas = {};
    for (const [bloquePrevio, fin] of [['TANDA7_TEXTO_DATOS', 'const VARIANTE_TANDA7'],
      ['TANDA7_BARRA_TEXTO_DATOS', 'const VARIANTE_TANDA7_BARRA'],
      ['TANDA7_MANCUERNAS_TEXTO_DATOS', 'const VARIANTE_TANDA7_MANCUERNAS'],
      ['TANDA7_BANDA_TEXTO_DATOS', 'const VARIANTE_TANDA7_BANDA'],
      ['TANDA7_RESTO_TEXTO_DATOS', 'const VARIANTE_TANDA7_RESTO']]) {
      const b = lint.slice(lint.indexOf(bloquePrevio), lint.indexOf(fin));
      for (const id of [...b.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
        const e = Ej.EJERCICIOS.find(x => x.id === id);
        afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
        const g = Tec.guiaEjercicio(e);
        fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
          claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
      }
    }
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      afirmar(MEDIOS_PROPIOS_IDS.has(id), `${id} sin medio propio`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    afirmarSin(detectarTextoDatosTanda7(fichas), 'texto/datos contra el medio en la tanda 7 corporal');
    // Autoprueba contra el estado anterior a la 7F-1 (2.141): el texto
    // genérico y los datos viejos tienen que saltar en los 87.
    const antes = JSON.parse(JSON.stringify(fichas));
    const generico = {
      'flexiones-de-rodillas': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'flexiones-con-manos-en-bloques-y-recorrido-amplio': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'flexiones-con-palmada': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'flexiones-en-suspension': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'flexiones-con-desplazamiento-lateral': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'flexiones-escalonadas-alternas': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'flexiones-con-un-pie-elevado': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'fondos-en-paralelas-inclinado-adelante-para-pecho': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'fondos-en-anillas-inclinado-adelante': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'fondos-lastrados-en-paralelas-para-pecho': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'dominadas-en-anillas': ["Colgado con los brazos extendidos", "Barbilla por encima de la barra"],
      'dominadas-escapulares-colgado-de-la-barra': ["Colgado con los brazos extendidos", "Junta las escápulas o aguanta la posición sin balancearte"],
      'dominadas-con-agarre-mixto': ["Colgado con los brazos extendidos", "Barbilla por encima de la barra"],
      'dominadas-con-toalla': ["Colgado con los brazos extendidos", "Barbilla por encima de la barra"],
      'dominadas-excentricas-lentas': ["Colgado con los brazos extendidos", "Barbilla por encima de la barra"],
      'sujecion-isometrica-en-dominada-con-barbilla-sobre-la-barra': ["Colgado con los brazos extendidos", "Junta las escápulas o aguanta la posición sin balancearte"],
      'remo-invertido-con-agarre-ancho': ["Brazos estirados, escápulas sueltas", "Codos atrás, escápulas juntas"],
      'remo-invertido-con-pies-elevados': ["Brazos estirados, escápulas sueltas", "Codos atrás, escápulas juntas"],
      'tiron-horizontal-en-suspension-a-una-mano': ["Brazos estirados, escápulas sueltas", "Codos atrás, escápulas juntas"],
      'extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo': ["Tronco inclinado o boca abajo, con control", "Extiende hasta alinear el tronco y baja despacio"],
      'retraccion-escapular-colgado-en-anillas': ["Colgado con los brazos extendidos", "Junta las escápulas o aguanta la posición sin balancearte"],
      'curl-de-biceps-en-suspension': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-de-biceps-en-anillas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'extension-de-triceps-con-peso-corporal-en-anillas': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'extension-de-triceps-con-peso-corporal-en-suspension': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'fondos-en-banco-con-pies-elevados': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'fondos-en-banco-lastrados': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'fondos-en-paralelas-con-agarre-estrecho': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'extension-de-triceps-con-peso-corporal-de-rodillas-en-banco': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'fondos-entre-bancos-con-peso': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'extension-de-triceps-en-suspension-a-una-mano': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'extension-de-triceps-en-anillas-a-una-mano': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'fondos-en-paralelas-lastrados-para-triceps': ["Brazos extendidos en el apoyo", "Baja flexionando los codos hacia atrás"],
      'sentadilla-bulgara-con-pie-delantero-elevado': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'sentadilla-patinador-a-una-pierna': ["De pie sobre una pierna, cadera atrás", "Salta de lado y aterriza suave sobre la otra pierna"],
      'sentadilla-isometrica-a-una-pierna-en-pared': ["Espalda contra la pared, pies adelantados", "Desliza hasta la posición y aguanta sin moverte"],
      'sentadilla-con-salto': ["De pie, cadera atrás y brazos listos", "Salta y aterriza suave flexionando las rodillas"],
      'sentadilla-pliometrica-lateral': ["De pie, cadera atrás y brazos listos", "Salta y aterriza suave flexionando las rodillas"],
      'curl-femoral-deslizante-a-una-pierna-en-puente-de-gluteo': ["Boca arriba, cadera arriba y talones lejos", "Desliza los talones hacia ti sin bajar la cadera"],
      'curl-femoral-en-suspension': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'curl-femoral-en-anillas': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'curl-femoral-isometrico-en-puente': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'sujecion-isometrica-nordica': ["De rodillas erguido, talones anclados y cuerpo recto", "Aguanta la inclinación sin doblar la cadera"],
      'hip-thrust-a-una-pierna-con-peso-corporal': ["Tumbado, rodillas flexionadas y cadera baja", "Cadera arriba: rodilla, cadera y hombro en línea"],
      'puente-de-gluteo-con-pies-elevados': ["Tumbado, rodillas flexionadas y cadera baja", "Cadera arriba: rodilla, cadera y hombro en línea"],
      'extension-inversa-de-cadera-con-peso-corporal': ["Pierna de trabajo atrás, pelvis nivelada", "Extiende la cadera apretando el glúteo"],
      'abduccion-de-cadera-en-suspension': ["Piernas juntas o cerca, tronco quieto", "Abre las piernas contra la resistencia y vuelve despacio"],
      'patada-de-gluteo-en-suspension-a-una-pierna': ["Pierna de trabajo atrás, pelvis nivelada", "Extiende la cadera apretando el glúteo"],
      'elevacion-de-gemelos-a-una-pierna-en-escalon': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'saltos-de-puntillas-en-el-sitio': ["De pie, cadera atrás y brazos listos", "Salta y aterriza suave flexionando las rodillas"],
      'elevacion-de-gemelos-isometrica-a-una-pierna': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'elevacion-de-gemelos-excentrica-en-escalon': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'plancha-lateral-con-rotacion': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'plancha-lateral-con-elevacion-de-pierna': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'plancha-lateral-de-rodillas': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'plancha-inversa-en-el-suelo': ["Boca arriba, manos tras el cuerpo", "Eleva la cadera: cuerpo recto, glúteos apretados"],
      'plancha-con-desplazamiento-de-manos': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'plancha-en-suspension': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'crunch-en-banco-declinado': ["Tronco extendido, abdomen listo", "Flexiona el tronco: esternón hacia la pelvis"],
      'tijeras-tumbado-boca-arriba': ["Piernas abajo o extendidas, sin balancearte", "Sube las piernas inclinando la pelvis y baja despacio"],
      'patadas-alternas-tumbado-boca-arriba': ["Piernas abajo o extendidas, sin balancearte", "Sube las piernas inclinando la pelvis y baja despacio"],
      'toque-de-puntas-tumbado-boca-arriba': ["Tumbado, brazos y piernas extendidos", "Elévate en V llevando las manos hacia los pies"],
      'deslizamiento-de-manos-en-el-suelo-desde-rodillas': ["Manos bajo los hombros, cuerpo en línea", "Aléjate extendiendo el cuerpo sin arquear la lumbar y vuelve"],
      'flexion-lateral-en-banco-romano': ["Tronco erguido o de lado, con control", "Flexiona el tronco hacia un lado y vuelve despacio"],
      'sujecion-hueca-boca-arriba': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'sujecion-hueca-con-brazos-extendidos': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'encogimiento-de-rodillas-en-anillas': ["Piernas flexionadas, pelvis neutra", "Lleva las rodillas al pecho inclinando la pelvis"],
      'rodillas-al-pecho-en-suspension': ["Piernas flexionadas, pelvis neutra", "Lleva las rodillas al pecho inclinando la pelvis"],
      'sujecion-en-l-en-paralelas': ["Piernas abajo o extendidas, sin balancearte", "Sube las piernas inclinando la pelvis y baja despacio"],
      'sujecion-en-l-en-el-suelo': ["Piernas abajo o extendidas, sin balancearte", "Sube las piernas inclinando la pelvis y baja despacio"],
      'compresion-de-piernas-sentado': ["Tronco extendido, abdomen listo", "Flexiona el tronco: esternón hacia la pelvis"],
      'plancha-con-toque-de-rodilla-contraria': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'escaladores-cruzados': ["En plancha alta, cuerpo recto", "Lleva una rodilla al pecho y alterna sin subir la cadera"],
      'sujecion-colgado-de-barra': ["Carga en las manos, hombros abajo y pecho alto", "Camina o aguanta sin balancear las cargas"],
      'sujecion-colgado-a-una-mano-asistido': ["Carga en las manos, hombros abajo y pecho alto", "Camina o aguanta sin balancear las cargas"],
      'sujecion-colgado-con-toalla': ["Carga en las manos, hombros abajo y pecho alto", "Camina o aguanta sin balancear las cargas"],
      'aduccion-de-cadera-tumbado-de-lado-con-pierna-inferior': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'plancha-copenhague-con-apoyo-corto': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'plancha-copenhague-con-apoyo-largo': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'plancha-copenhague-con-movimiento-de-pierna': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'plancha-copenhague-con-rodilla-apoyada': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'aduccion-isometrica-con-bloque-entre-las-rodillas-en-puente': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'elevacion-tibial-anterior-en-pared-con-talones-apoyados': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'elevacion-tibial-anterior-en-pared-a-una-pierna': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'caminata-sobre-los-talones-hacia-atras': ["Sobre los talones, puntas arriba", "Camina sin bajar las puntas"],
      'elevacion-de-puntas-en-escalon-apoyando-los-talones': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'dorsiflexion-isometrica-contra-la-pared': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"]
    };
    for (const [id, pasos] of Object.entries(generico)) antes[id].pasos = pasos;
    for (const id of ['flexiones-con-un-pie-elevado', 'abduccion-de-cadera-en-suspension']) antes[id].tecnica.lado = 'bilateral';
    antes['extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo'].patron = 'bisagra';
    antes['sujecion-isometrica-nordica'].patron = 'bisagra';
    for (const id of ['remo-invertido-con-agarre-ancho', 'remo-invertido-con-pies-elevados']) {
      antes[id].equipo = []; antes[id].tecnica.implemento = 'corporal';
    }
    for (const id of ["sujecion-isometrica-en-dominada-con-barbilla-sobre-la-barra", "extension-lumbar-alterna-de-brazo-y-pierna-boca-abajo", "sentadilla-patinador-a-una-pierna", "curl-femoral-isometrico-en-puente", "compresion-de-piernas-sentado", "sujecion-en-l-en-paralelas", "sujecion-en-l-en-el-suelo", "sujecion-colgado-de-barra", "sujecion-colgado-a-una-mano-asistido", "sujecion-colgado-con-toalla", "plancha-copenhague-con-apoyo-corto", "plancha-copenhague-con-apoyo-largo", "plancha-copenhague-con-movimiento-de-pierna", "plancha-copenhague-con-rodilla-apoyada", "aduccion-isometrica-con-bloque-entre-las-rodillas-en-puente"]) antes[id].guia = 'generica';
    const caza = detectarTextoDatosTanda7(antes);
    for (const id of ids) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el estado anterior de ${id}`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '87 con pasos propios contra su medio (invertidos 4, 20, 39, 51 y 66 en el orden de la imagen, ya en posición 21 y 65, texto de otro movimiento 54 y 91, plural a una mano/pierna y genérico que contradecía) · lado en 2 · patrón en 2 · equipo en 2 · guía propia en 15 · autoprueba caza el texto/datos de la 2.141 en los 87';
  });
  await prueba('tanda 7 resto: texto y datos con su medio (auditoría 656)', async () => {
    const lint = leer('scripts/lint-catalogo.mjs');
    afirmar(lint.includes('TANDA7_RESTO_TEXTO_DATOS') && lint.includes('VARIANTE_TANDA7_RESTO'),
      'el lint no fija la tanda 7 resto');
    const bloque = lint.slice(lint.indexOf('TANDA7_RESTO_TEXTO_DATOS'), lint.indexOf('const VARIANTE_TANDA7_RESTO'));
    const ids = [...bloque.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1]);
    afirmar(ids.length === 53, `tanda 7 resto con ${ids.length} ejercicios fijados, se esperaban 53`);
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Tec = await import(new URL('../js/tecnica.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const fichas = {};
    for (const [bloquePrevio, fin] of [['TANDA7_TEXTO_DATOS', 'const VARIANTE_TANDA7'],
      ['TANDA7_BARRA_TEXTO_DATOS', 'const VARIANTE_TANDA7_BARRA'],
      ['TANDA7_MANCUERNAS_TEXTO_DATOS', 'const VARIANTE_TANDA7_MANCUERNAS'],
      ['TANDA7_BANDA_TEXTO_DATOS', 'const VARIANTE_TANDA7_BANDA'],
      ['TANDA7_CORPORAL_TEXTO_DATOS', 'const VARIANTE_TANDA7_CORPORAL']]) {
      const b = lint.slice(lint.indexOf(bloquePrevio), lint.indexOf(fin));
      for (const id of [...b.matchAll(/'([\w-]+)': \['[0-9a-f]{16}'/g)].map(m => m[1])) {
        const e = Ej.EJERCICIOS.find(x => x.id === id);
        afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
        const g = Tec.guiaEjercicio(e);
        fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
          claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
      }
    }
    for (const id of ids) {
      const e = Ej.EJERCICIOS.find(x => x.id === id);
      afirmar(e && e.soloBiblioteca, `${id} fuera de la biblioteca 656`);
      afirmar(MEDIOS_PROPIOS_IDS.has(id), `${id} sin medio propio`);
      const g = Tec.guiaEjercicio(e);
      fichas[id] = { nombre: e.nombre, patron: e.patron, pasos: Tec.pasosDibujo(e),
        claves: g.claves, guia: Tec.guiaClave(e), tecnica: e.tecnica, equipo: e.equipo };
    }
    afirmarSin(detectarTextoDatosTanda7(fichas), 'texto/datos contra el medio en la tanda 7 resto');
    // Autoprueba contra el estado anterior a la 7G-1 (2.142): el texto
    // genérico y los datos viejos tienen que saltar en los 53.
    const antes = JSON.parse(JSON.stringify(fichas));
    const generico = {
      'press-inclinado-con-pesas-rusas': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'press-declinado-con-pesas-rusas': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'press-de-suelo-con-dos-pesas-rusas': ["Manos a la altura del pecho, codos flexionados", "Empuja hasta extender los brazos"],
      'remo-con-pesa-rusa-con-pecho-apoyado': ["Brazos estirados, escápulas sueltas", "Codos atrás, escápulas juntas"],
      'remo-alterno-inclinado-con-pesas-rusas': ["Brazos estirados, escápulas sueltas", "Codos atrás, escápulas juntas"],
      'press-de-hombros-sentado-con-pesa-rusa-a-una-mano': ["Peso a la altura de los hombros", "Brazos extendidos sobre la cabeza"],
      'press-con-empuje-de-piernas-con-pesa-rusa-a-una-mano': ["Peso a la altura de los hombros, rodillas listas", "Empuja con piernas y brazos hasta extender sobre la cabeza"],
      'curl-de-biceps-con-pesa-rusa-a-una-mano': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'curl-martillo-con-pesas-rusas': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'extension-de-triceps-sobre-la-cabeza-con-pesa-rusa': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'sentadilla-con-pesas-rusas-y-talones-elevados': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-bulgara-con-pesa-rusa': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'zancada-inversa-con-pesa-rusa': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'zancadas-caminando-con-pesa-rusa': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'subida-al-cajon-con-pesa-rusa': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'buenos-dias-con-pesa-rusa': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'peso-muerto-con-dos-pesas-rusas': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'peso-muerto-con-piernas-rigidas-con-pesas-rusas': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'elevacion-tibial-anterior-con-pesa-rusa-colgando-del-pie-sentado': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'encogimientos-de-hombros-con-disco-a-una-mano': ["Hombros abajo, brazos estirados", "Sube los hombros hacia las orejas y baja despacio"],
      'elevacion-lateral-con-disco-a-una-mano': ["Brazos a los lados", "Brazos en cruz a la altura de los hombros"],
      'extension-de-triceps-con-disco-sobre-la-cabeza': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'sentadilla-sobre-la-cabeza-con-disco': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-con-cinturon-y-disco-entre-bancos': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'sentadilla-con-disco-al-pecho': ["De pie, peso sobre todo el pie", "Abajo: muslos paralelos, espalda neutra"],
      'deslizamiento-de-talones-con-discos': ["Boca arriba, cadera arriba y talones lejos", "Desliza los talones hacia ti sin bajar la cadera"],
      'buenos-dias-con-disco-al-pecho': ["Erguido, peso cerca del cuerpo", "Cadera atrás, espalda recta, rodillas casi fijas"],
      'elevacion-de-gemelos-sentado-con-disco': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'elevacion-de-gemelos-de-pie-con-disco-en-cinturon': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'sujecion-de-disco-con-pinza-de-dedos': ["Dedos en la carga, muñeca firme", "Aprieta o abre los dedos sin mover la muñeca"],
      'sujecion-de-dos-discos-con-pinza-de-dedos': ["Dedos en la carga, muñeca firme", "Aprieta o abre los dedos sin mover la muñeca"],
      'aduccion-de-cadera-tumbado-de-lado-con-disco': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'elevacion-tibial-anterior-sentado-con-disco-sobre-los-pies': ["Talón apoyado, punta alejada", "Tira de la punta del pie hacia ti y vuelve despacio"],
      'flexiones-explosivas-con-manos-en-cajon': ["Brazos extendidos, cuerpo en línea recta", "Pecho casi al suelo, sin hundir la cadera"],
      'subida-alta-al-cajon-sin-impulso': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'descenso-de-cajon-a-una-pierna': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'sentadilla-a-una-pierna-en-cajon': ["De pie, peso sobre la pierna que trabaja", "Baja o sube empujando solo con esa pierna"],
      'curl-femoral-con-balon-entre-los-talones-tumbado': ["Piernas estiradas, cadera quieta", "Talones hacia los glúteos y vuelta despacio"],
      'plancha-con-pies-en-balon': ["Apoyo firme, cuerpo en línea recta", "Aguanta con abdomen y glúteos apretados"],
      'crunch-en-balon': ["Tronco extendido, abdomen listo", "Flexiona el tronco: esternón hacia la pelvis"],
      'aduccion-isometrica-con-balon-sentado': ["Piernas abiertas o apoyo lateral, tronco quieto", "Aprieta la cara interna del muslo y vuelve controlando"],
      'elevacion-lateral-tumbado-de-lado-en-el-suelo': ["Brazos a los lados", "Brazos en cruz a la altura de los hombros"],
      'extension-de-triceps-sobre-la-cabeza-a-una-mano-sentado': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'extension-de-triceps-sobre-la-cabeza-a-una-mano-de-pie': ["Codos fijos junto al cuerpo", "Extiende los brazos por completo"],
      'elevacion-de-gemelos-en-escalon-con-mochila-lastrada': ["Talones abajo, estirando", "Sube de puntillas lo más alto posible y pausa"],
      'enrollado-de-toalla-con-peso': ["Antebrazo apoyado y quieto", "Mueve solo la muñeca en todo el recorrido"],
      'zancada-inversa-con-chaleco-lastrado': ["De pie, pies a la anchura de la cadera", "Rodilla trasera cerca del suelo, tronco vertical"],
      'salto-a-la-comba-a-una-pierna': ["De pie, cadera atrás y brazos listos", "Salta y aterriza suave flexionando las rodillas"],
      'salto-a-la-comba-alterno': ["De pie, cadera atrás y brazos listos", "Salta y aterriza suave flexionando las rodillas"],
      'arrastre-de-trineo-hacia-atras': ["Tronco inclinado, manos firmes en el trineo", "Empuja o arrastra con pasos firmes y ritmo constante"],
      'elevacion-lateral-tumbado-de-lado-en-banco-inclinado': ["Brazos a los lados", "Brazos en cruz a la altura de los hombros"],
      'curl-con-agarre-neutro-en-banco-inclinado': ["Brazos estirados, codos pegados", "Flexiona sin mover los codos"],
      'rueda-abdominal-de-pie-asistida-con-banda': ["Manos bajo los hombros, cuerpo en línea", "Aléjate extendiendo el cuerpo sin arquear la lumbar y vuelve"],
    };
    for (const [id, pasos] of Object.entries(generico)) antes[id].pasos = pasos;
    for (const id of ['sujecion-de-disco-con-pinza-de-dedos', 'sujecion-de-dos-discos-con-pinza-de-dedos']) antes[id].tecnica.lado = 'bilateral';
    for (const id of ['elevacion-tibial-anterior-con-pesa-rusa-colgando-del-pie-sentado',
      'elevacion-tibial-anterior-sentado-con-disco-sobre-los-pies']) antes[id].equipo = antes[id].equipo.filter(x => x !== 'banco');
    for (const id of ['elevacion-lateral-tumbado-de-lado-en-el-suelo',
      'extension-de-triceps-sobre-la-cabeza-a-una-mano-sentado',
      'extension-de-triceps-sobre-la-cabeza-a-una-mano-de-pie',
      'elevacion-de-gemelos-en-escalon-con-mochila-lastrada', 'enrollado-de-toalla-con-peso']) {
      antes[id].equipo = []; delete antes[id].tecnica.implemento;
    }
    for (const id of ['elevacion-lateral-tumbado-de-lado-en-banco-inclinado',
      'curl-con-agarre-neutro-en-banco-inclinado']) {
      antes[id].equipo = ['banco']; antes[id].tecnica.implemento = 'banco';
    }
    for (const id of ["sentadilla-con-pesas-rusas-y-talones-elevados", "sentadilla-sobre-la-cabeza-con-disco", "sujecion-de-disco-con-pinza-de-dedos", "sujecion-de-dos-discos-con-pinza-de-dedos", "aduccion-isometrica-con-balon-sentado", "enrollado-de-toalla-con-peso", "salto-a-la-comba-a-una-pierna", "salto-a-la-comba-alterno", "rueda-abdominal-de-pie-asistida-con-banda"]) antes[id].guia = 'generica';
    const caza = detectarTextoDatosTanda7(antes);
    for (const id of ids) {
      afirmar(caza.some(h => h.startsWith(`${id}:`)), `autoprueba: el detector no caza el estado anterior de ${id}`);
    }
    const r = ejecutarScript('scripts/lint-catalogo.mjs');
    afirmar(r.ok, r.salida.split('\n').slice(-6).join('\n      '));
    return '53 con pasos propios contra su medio (invertidos 28, 43 y 56 en el orden de la imagen, texto de otro movimiento 70, plural a una mano, «codos junto al cuerpo» sobre la cabeza y genérico que contradecía) · lado en 2 · equipo/implemento en 9 · guía propia en 9 · autoprueba caza el texto/datos de la 2.142 en los 53';
  });
  await prueba('vídeo de técnica visible también con preset casa o corporal (tanda 1)', () => {
    const app = leer('js/app.js');
    afirmar(app.includes('tarjetaTechnogymVisible'),
      'no hay criterio único de tarjeta Technogym visible');
    afirmar(!/esTechnogym\(e\) \? '' : playerVideo/.test(app),
      'el reproductor sigue ocultándose por ser Technogym aunque la tarjeta no se pinte (preset casa)');
    afirmar(/tarjetaTechnogymVisible\(e\) \? '' : playerVideo\(e\)/.test(app),
      'el reproductor no depende de que la tarjeta se pinte');
    return 'con preset casa se oculta la máquina, no el vídeo';
  });

  await prueba('catálogo 884: 656 solo-biblioteca con medio propio, fuera del generador, lista limitada', async () => {
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Gen = await import(new URL('../js/generador.js', import.meta.url));
    const { MEDIOS_PROPIOS_IDS } = await import(new URL('../js/medios-propios-ids.js', import.meta.url));
    const { urlGif } = await import(new URL('../js/gifs.js', import.meta.url));
    const { medioLocal, VIDEOS_RETIRADOS } = await import(new URL('../js/verificacion-medios.js', import.meta.url));
    afirmar(Ej.EJERCICIOS.length === 884, `catálogo ${Ej.EJERCICIOS.length}, se esperaban 884`);
    afirmar(Ej.EJERCICIOS_BASE.length === 228, `base ${Ej.EJERCICIOS_BASE.length}`);
    const bib = Ej.EJERCICIOS.filter(e => e.soloBiblioteca);
    afirmar(bib.length === 656 && bib.every(e => MEDIOS_PROPIOS_IDS.has(e.id)), 'biblioteca sin medio propio');
    afirmar(MEDIOS_PROPIOS_IDS.size === 884, `medios propios ${MEDIOS_PROPIOS_IDS.size}`);
    afirmar(bib.every(e => urlGif(e.id)?.includes('assets/medios-dantal/') && medioLocal(e.id, 'ini') && medioLocal(e.id, 'fin')), 'medio propio no resuelve por ruta perezosa');
    const perfil = { nivel: 'avanzado', equipamiento: 'comercial' };
    const enGenerador = Object.keys(Ej.PATRONES).flatMap(patron => Gen.candidatos(patron, perfil));
    afirmar(enGenerador.length && enGenerador.every(e => !e.soloBiblioteca), 'solo-biblioteca dentro del generador');
    const app = leer('js/app.js');
    afirmar(app.includes('lista.slice(0,120)') && app.includes('deEste.slice(0,40)'), 'lista de ejercicios sin límite de pintado');
    // Auditoría 884 (2027-01-01): ningún ejercicio sin guía/pasos/claves,
    // la ficha no suprime el paso a paso de biblioteca y los vídeos no
    // se duplican ni quedan huérfanos o retirados reaparecidos.
    const { guiaEjercicio } = await import(new URL('../js/tecnica.js', import.meta.url));
    afirmar(Ej.EJERCICIOS.every(e => { const g = guiaEjercicio(e); return g.pasos.length && g.claves.length && g.errores.length; }),
      'ejercicios 884 sin guía, pasos, claves o errores');
    afirmar(!app.includes('e.soloBiblioteca ? [] : g.pasos'), 'ficha suprime el paso a paso de biblioteca');
    const { VIDEOS_TECNICA } = await import(new URL('../js/videos.js', import.meta.url));
    const idsVideo = Object.values(VIDEOS_TECNICA);
    afirmar(new Set(idsVideo).size === idsVideo.length, 'vídeo duplicado entre ejercicios');
    afirmar(Object.keys(VIDEOS_TECNICA).every(id => Ej.EJERCICIOS.some(e => e.id === id)), 'vídeo huérfano fuera del catálogo 884');
    afirmar(Object.keys(VIDEOS_RETIRADOS).every(id => !(id in VIDEOS_TECNICA)), 'vídeo retirado reaparecido');
    afirmar(leer('sw.js').includes('medios-dantal'), 'medios propios sin caché runtime');
    afirmar(leer('sw.js').includes("'.b64'") && leer('sw.js').includes('atob'), 'medios propios sin decodificación en el SW');
    // Puerta del pack: sin los 2.649 archivos en assets/ no se publica.
    // En el repo van como texto .webp.b64 (la vía de publicación no
    // admite binarios sueltos) y el SW los decodifica al servirlos.
    let archivosPack = 0, bytesPack = 0;
    for (const id of MEDIOS_PROPIOS_IDS) for (const sufijo of ['inicio', 'fin', 'mov']) {
      const ruta = join(RAIZ, 'assets/medios-dantal', `${id}-${sufijo}.webp.b64`);
      afirmar(existsSync(ruta) && statSync(ruta).size > 0, `pack de medios incompleto: falta ${id}-${sufijo}.webp.b64`);
      archivosPack++; bytesPack += statSync(ruta).size;
    }
    afirmar(archivosPack === 2652 && bytesPack < 200 * 1024 * 1024,
      `pack de medios fuera de presupuesto: ${archivosPack} archivos, ${(bytesPack / 1048576).toFixed(1)} MiB`);
    return `884 en biblioteca/buscador, 228 en generador, pack ${archivosPack} archivos ${(bytesPack / 1048576).toFixed(1)} MiB, lista 40/120`;
  });

  // Puerta de publicación de catálogo (Daniel, 2026-12-31: «La
  // herramienta debe comprobar estas cosas con cada publicación»).
  // Las comprobaciones de las tandas 1-7 corren también en
  // --rapido y son obligatorias: si alguna falta (borrada o renombrada)
  // o no pasa, esta puerta falla y la versión no se publica.
  await prueba('puerta de publicación: coherencia de catálogo tandas 1-7 completa', () => {
    const obligatorias = [
      '228 ejercicios con la misma estructura (lint existente)',
      'guía de cada ejercicio es de su patrón y nombre/técnica no se contradicen (tanda 1)',
      'pasos que describían otro ejercicio tienen texto propio (tanda 2 mínima)',
      'títulos de vídeo con el ejercicio y generador de gifs al día (tanda 3)',
      'vídeo de técnica visible también con preset casa o corporal (tanda 1)',
      'tanda 1 graves: los 17 enseñan su variante exacta (auditoría 228)',
      'tanda 2 animación: fundido lento con pausa y corte seco en los 7 (auditoría 228)',
      'tanda 3 invertidos: inicio/fin en orden y con recorrido (auditoría 228)',
      'tanda 4 resto MAL: texto, pasos y músculo con el medio (auditoría 228)',
      'tanda 5 dudosos: ampliados y resueltos con su variante (auditoría 228)',
      'tanda 6 vídeos: contenido verificado, otra variante fuera (auditoría 228)',
      'tanda 7 máquinas y polea: texto y datos con su medio (auditoría 656)',
      'tanda 7 barra y barra Z: texto y datos con su medio (auditoría 656)',
      'tanda 7 mancuernas: texto y datos con su medio (auditoría 656)',
      'tanda 7 banda: texto y datos con su medio (auditoría 656)',
      'tanda 7 corporal: texto y datos con su medio (auditoría 656)',
      'tanda 7 resto: texto y datos con su medio (auditoría 656)',
    ];
    const problemas = obligatorias.flatMap(nombre => {
      const r = resultados.find(x => x.nombre === nombre);
      if (!r) return [`falta la comprobación obligatoria «${nombre}»`];
      return r.estado === 'pasa' ? [] : [`«${nombre}» no pasa (${r.estado})`];
    });
    afirmarSin(problemas, 'puerta de publicación de catálogo incompleta: no publicar');
    return `${obligatorias.length}/${obligatorias.length} comprobaciones de catálogo presentes y en verde, también en --rapido`;
  });

  // ---------- Autoprueba: los detectores cazan los errores históricos ----------
  grupo('Autoprueba · errores históricos cazados');
  await prueba('caza el sombreado que dejó Evoluciona muerto (2.64)', () => {
    const antes = 'function pesosEn(medidas) {\n  const lista = lista(medidas);\n  return lista;\n}';
    afirmar(detectarSombreado(antes, 'js/informe.js').length === 1, 'el detector no caza el sombreado histórico');
    return 'detectado en el código de antes';
  });
  await prueba('caza la tabla de 620 px sin contenedor (2.65)', () => {
    const cssAntes = '.evo-tabla { min-width: 620px; }\n@media (max-width: 600px) { .evo-tabla { min-width: 580px; } }';
    afirmar(detectarCssLateral(cssAntes).some(h => h.includes('620')), 'el detector CSS no caza los 620 px');
    const htmlAntes = '<div class="tarjeta"><table class="evo-tabla"><tr><td>90</td></tr></table></div>';
    afirmar(detectarTablasSinContenedor(htmlAntes, 'seguimiento/evolucion').length === 1,
      'el detector de tablas no caza la tabla suelta');
    const htmlBien = '<div class="tabla-scroll"><table class="evo-tabla"><tr><td>90</td></tr></table></div>';
    afirmar(detectarTablasSinContenedor(htmlBien, 'x').length === 0, 'marca como mala una tabla bien envuelta');
    return 'detectado en CSS y en HTML; la bien envuelta no salta';
  });
  await prueba('caza el coach sin límite de espera (2.66)', () => {
    const nubeAntes = 'export async function consultarCoachIA({ mensajes }) {\n  return peticion(\'/functions/v1/coach-ia\', { metodo: \'POST\', cuerpo: { mensajes } });\n}';
    const llmAntes = 'export async function chatear() { return consultarCoachIA({}); }';
    afirmar(detectarCoachSinLimite(nubeAntes, llmAntes).length >= 2, 'el detector no caza el coach sin límite');
    return 'detectado en el código de antes';
  });
  await prueba('caza la función sin CORS definida que tumbaba la IA (2.67)', () => {
    const desplegado = "const json = (datos, estado = 200) => new Response(JSON.stringify(datos), { status: estado, headers: { ...CORS } });";
    afirmar(detectarFuncionRota(desplegado, 'coach-ia').length === 1, 'el detector no caza el CORS sin definir');
    afirmar(detectarFuncionRota('\uFEFF// coach\n const CORS = {};\n' + desplegado, 'coach-ia').length === 2,
      'el detector no caza el BOM con sangría base');
    return 'detectado en el código desplegado de antes';
  });
  await prueba('caza «fartlek» visible y respeta Running/coach/Snack', () => {
    afirmar(detectarJerga('ENTRENA · RUNNING DE HOY Fartlek Cambios de ritmo', 'entrena').length === 1,
      'el detector no caza fartlek');
    afirmar(detectarJerga('Running · Preguntar a tu coach · Snack de hoy', 'nutre').length === 0,
      'marca como jerga lo que Daniel decidió dejar');
    return 'fartlek salta; Running/coach/Snack no';
  });

  await prueba('caza la hoja del coach de las capturas: zona pequeña y pie que roba (2.70)', () => {
    const cssAntes = [
      'dialog { max-height: 88dvh; overflow-y: auto; }',
      '.coach-chat { max-height: 46vh; overflow-y: auto; }',
      '.chat-b { max-width: 88%; }',
      '.coach-hoja-chat { max-height: 42dvh; min-height: 120px; }',
    ].join('\n');
    const appAntes = [
      "function formCoachHTML(id) { const aviso = '<p class=\"tenue coach-dictado-aviso\">Al dictar…</p>'; return `<form id=\"${id}\"></form>${aviso}`; }",
      "let reconocimientoVoz = null;",
      "function coachHojaHTML() { return `<div class=\"coach-chat coach-hoja-chat\" id=\"coachChat\"></div>${formCoachHTML('formCoachHoja')}<button data-a=\"coachLimpiar\">Nueva conversación</button>`; }",
      "function abrirCoachHoja() { const chat = $('#coachChat'); chat.scrollTop = chat.scrollHeight; }",
    ].join('\n');
    const hallazgos = detectarHojaCoachEstrangulada(cssAntes, appAntes);
    afirmar(hallazgos.length >= 5, `el detector solo caza ${hallazgos.length} de los fallos de las capturas: ${hallazgos.join(' | ')}`);
    const p = presupuestoLecturaCoach(cssAntes, appAntes, { ancho: 360, alto: 740 });
    afirmar(p.lectura <= 320, `presupuesto de antes ${p.lectura}px: debía salir la zona pequeña de las capturas`);
    // Y el salto al final de antes dejaba el principio fuera de la vista.
    const chat = { scrollHeight: 2000, clientHeight: 311 };
    const destinoAntes = chat.scrollHeight;
    afirmar(destinoAntes - chat.clientHeight > 800, 'el destino de antes no reproduce el corte a media frase');
    return `${hallazgos.length} fallos cazados en el diseño de antes · lectura de antes ${p.lectura}px de 740`;
  });


  // ---------- Calendario, próxima, navegación y mover (2.71) ----------
  grupo('Calendario y navegación Entrena');
  const Plan = await import(new URL('../js/planificador.js', import.meta.url));
  const Gen = await import(new URL('../js/generador.js', import.meta.url));
  const estadoCal = (dias, nSes, inicio) => {
    const perfil = { diasSemana: dias, inicio };
    const sesiones = Array.from({ length: nSes }, (_, i) => ({ nombre: ['Torso A', 'Pierna A', 'Torso B', 'Pierna B', 'Empuje', 'Tirón'][i], ejercicios: [] }));
    const plan = { sesiones };
    plan.agenda = Gen.generarAgenda(plan, perfil);
    return { perfil, plan, historial: [] };
  };
  await prueba('caso exacto de Daniel: sábado descanso, próxima lunes Torso (no martes Pierna)', () => {
    const e = estadoCal([0, 1, 3, 4], 4, '2026-11-30');
    e.historial = [{ fecha: '2026-12-21T10:00:00' }, { fecha: '2026-12-22T10:00:00' }];
    for (const [f, h] of [['2026-12-21', 0], ['2026-12-22', 1]]) {
      const c = e.plan.agenda.find(x => x.fecha === f); c.estado = 'hecha'; c.hist = h;
    }
    const sana = Plan.proximaCita(e.plan.agenda, '2026-12-26');
    afirmar(sana.fecha === '2026-12-28' && e.plan.sesiones[sana.sesion].nombre === 'Torso A' && sana.semana === 5,
      `agenda sana: próxima ${sana.fecha} ${e.plan.sesiones[sana.sesion].nombre}, debía ser lunes 28 Torso A semana 5`);
    afirmarSin(Plan.analizarAgenda(e, { fecha: '2026-12-26' }), 'agenda sana con hallazgos');
    // Como en las capturas: el lunes quedó consumido (hecha en el futuro).
    const lunes = e.plan.agenda.find(x => x.fecha === '2026-12-28');
    lunes.estado = 'hecha'; lunes.hist = 1;
    const rota = Plan.proximaCita(e.plan.agenda, '2026-12-26');
    afirmar(rota.fecha === '2026-12-29' && e.plan.sesiones[rota.sesion].nombre === 'Pierna A',
      'no se reproduce lo de las capturas (martes Pierna A)');
    const hallazgos = Plan.analizarAgenda(e, { fecha: '2026-12-26' });
    afirmar(hallazgos.some(h => h.includes('2026-12-28') && h.includes('futuro')),
      `el analizador no caza el lunes consumido: ${hallazgos.join(' | ')}`);
    const histAntes = JSON.stringify(e.historial);
    const r = Plan.repararAgenda(e, { fecha: '2026-12-26' });
    e.plan.agenda = r.agenda;
    const reparada = Plan.proximaCita(e.plan.agenda, '2026-12-26');
    afirmar(reparada.fecha === '2026-12-28' && e.plan.sesiones[reparada.sesion].nombre === 'Torso A',
      `tras reparar, próxima ${reparada.fecha} ${e.plan.sesiones[reparada.sesion].nombre}`);
    afirmarSin(Plan.analizarAgenda(e, { fecha: '2026-12-26' }), 'tras reparar quedan hallazgos');
    afirmar(JSON.stringify(e.historial) === histAntes, 'la reparación tocó el historial');
    return `antes: martes 29 Pierna A con ${hallazgos.length} hallazgo · después: lunes 28 Torso A, 0 hallazgos, historial intacto`;
  });
  await prueba('escenarios de calendario generados: invariantes día a día', () => {
    let escenarios = 0, diasComprobados = 0;
    const conjuntos = [[0, 2, 4], [0, 1, 3, 4], [0, 1, 2, 4, 5], [0, 1, 2, 3, 4, 5], [1, 3, 5], [0, 3]];
    for (const dias of conjuntos) for (const nSes of [2, 3, 4, 5, 6]) for (const inicio of ['2026-11-30', '2026-12-02', '2026-12-05', '2026-12-06']) {
      for (const hoy of ['2026-12-21', '2026-12-26', '2026-12-28', '2027-01-15', '2027-02-20']) {
        const e = estadoCal(dias, nSes, inicio);
        // Hechas pasadas, una saltada y una perdida, como en la vida real.
        e.plan.agenda.forEach((c, i) => {
          if (c.fecha < hoy) { c.estado = i % 7 === 3 ? 'saltada' : 'hecha'; }
        });
        escenarios++;
        diasComprobados += 21;
        const hallazgos = Plan.analizarAgenda(e, { fecha: hoy });
        afirmarSin(hallazgos, `dias ${dias} sesiones ${nSes} inicio ${inicio} hoy ${hoy}`);
        const prox = Plan.proximaCita(e.plan.agenda, hoy);
        const primera = e.plan.agenda.filter(c => Plan.esPendiente(c) && c.fecha >= hoy)
          .sort((a, b) => a.fecha.localeCompare(b.fecha))[0] || null;
        afirmar((prox?.id || null) === (primera?.id || null), 'la próxima no es la primera pendiente del calendario');
        if (prox) afirmar(dias.includes((new Date(prox.fecha + 'T12:00:00').getDay() + 6) % 7) || prox.movida,
          'la próxima cae en día de descanso sin haberla movido');
      }
    }
    return `${escenarios} escenarios (3/4/5/6 días, 2-6 sesiones, inicios y hoy variados, hechas/saltadas/perdidas) · ${diasComprobados} días comprobados · 0 incoherencias`;
  });
  await prueba('mover a descanso y otra semana, intercambiar, saltar, reactivar y deshacer', () => {
    const e = estadoCal([0, 1, 3, 4], 4, '2026-11-30');
    const hoy = '2026-12-26';
    const foto = JSON.stringify(e.plan.agenda);
    const prox = Plan.proximaCita(e.plan.agenda, hoy); // lunes 28 Torso A
    const mv = Plan.moverCitaAgenda(e, prox.id, '2026-12-30', { fecha: hoy }); // miércoles descanso
    afirmar(mv.ok, mv.mensaje);
    e.plan.agenda = mv.agenda;
    afirmar(Plan.proximaCita(e.plan.agenda, hoy).fecha === '2026-12-29', 'tras mover el lunes, la próxima no pasa al martes');
    afirmarSin(Plan.analizarAgenda(e, { fecha: hoy }), 'mover a descanso deja el calendario incoherente');
    const otra = e.plan.agenda.find(c => c.fecha === '2026-12-29');
    const sw = Plan.intercambiarCitas(e, prox.id, otra.id, { fecha: hoy });
    afirmar(sw.ok, sw.mensaje);
    e.plan.agenda = sw.agenda;
    afirmar(e.plan.agenda.find(c => c.id === prox.id).fecha === '2026-12-29'
      && e.plan.agenda.find(c => c.id === otra.id).fecha === '2026-12-30', 'el intercambio no cruza los días');
    afirmar(e.plan.agenda.every(c => !c.fecha || c.semana >= 1), 'semana no recalculada');
    const sk = Plan.saltarCitaAgenda(e, prox.id);
    afirmar(sk.ok && Plan.proximaCita(sk.agenda, hoy).id !== prox.id, 'saltar no aparta la sesión de la próxima');
    e.plan.agenda = sk.agenda;
    afirmarSin(Plan.analizarAgenda(e, { fecha: hoy }), 'saltar deja hallazgos');
    const re = Plan.reactivarCitaAgenda(e, prox.id);
    afirmar(re.ok && re.agenda.find(c => c.id === prox.id).estado === 'pendiente', 'reactivar no devuelve la sesión');
    // Deshacer = volver a la foto (lo que hace conDeshacer en la app).
    afirmar(JSON.parse(foto).length === e.plan.agenda.length, 'mover/intercambiar/saltar cambia el número de citas');
    const ocupada = Plan.moverCitaAgenda({ ...e, plan: { ...e.plan, agenda: JSON.parse(foto) } }, prox.id, '2026-12-29', { fecha: hoy });
    afirmar(!ocupada.ok && /interc/.test(ocupada.mensaje), 'mover a día ocupado no propone intercambiar');
    // Reorganizar perdidas: dentro del ciclo y pronto, nunca a febrero.
    const e2 = estadoCal([0, 1, 3, 4], 4, '2026-11-30');
    for (const f of ['2026-12-21', '2026-12-22']) e2.plan.agenda.find(c => c.fecha === f).estado = 'hecha';
    const rg = Plan.reorganizarSemana(e2, { fecha: hoy });
    afirmar(rg.cambios.length === 2 && rg.cambios.every(c => c.hasta <= '2027-01-10'),
      `reorganizar manda las perdidas lejos: ${JSON.stringify(rg.cambios)}`);
    e2.plan.agenda = rg.agenda;
    afirmarSin(Plan.analizarAgenda(e2, { fecha: hoy }), 'tras reorganizar quedan hallazgos');
    return 'mover a descanso ✓ próxima recalculada ✓ intercambiar ✓ saltar/reactivar ✓ ocupado propone intercambio ✓ reorganizar recupera el fin de semana, no febrero ✓';
  });
  await prueba('navegación Entrena: destino y pestaña de cada botón, sin mezclar', () => {
    const app = leer('js/app.js');
    const coach = leer('js/coach.js');
    afirmarSin(detectarCalendarioMezclado(app, coach), 'calendario/navegación mezclados');
    const mapa = [
      ['Ver de Hoy/próxima', /#programa\/cita\/\$\{cita\.id\}\/hoy/],
      ['nombre en calendario Semana', /programa\/cita\/\$\{c\.id\}\/semana/],
      ['sesiones del programa → plantilla en Semana', /tarjetaResumenSesion\(\{ \.\.\.x[\s\S]{0,160}?`programa\/sesion\/\$\{i\}`\)/],
      ['volver según origen', /padre: desdeHoy \? 'programa' : 'programa\/sesiones'/],
      ['segmento según origen', /segmentosEntrena\(desdeHoy \? 'hoy' : 'semana'\)/],
      ['Mover desde Hoy', /data-a="mover" data-cita="\$\{cita\.id\}">Mover/],
      ['empezar futura trae a hoy o pregunta', /empezarIntercambiando/],
    ];
    for (const [que, re] of mapa) afirmar(re.test(app), `botón sin destino coherente: ${que}`);
    // El código de antes (capturas) debe caer en el detector.
    const antes = [
      'function botonesCitaHTML(cita) { return `<a class="btn sec" href="#programa/sesion/${cita.sesion}">Ver</a>`; }',
      "function vistaCalendario() { return `<a href=\"#programa/sesion/${c.sesion}\">x</a>`; }",
      "const proxima = () => agenda().filter(c => c.estado !== 'hecha' && c.fecha >= hoy())[0];",
      'function moverCita() { modal(`<p>Elige un día libre de la semana.</p>`); }',
    ].join('\n');
    const cazados = detectarCalendarioMezclado(antes, "proxima: agenda.filter(c => c.estado !== 'hecha')");
    afirmar(cazados.length >= 6, `el detector solo caza ${cazados.length} fallos de antes`);
    return `${mapa.length} botones con destino/pestaña coherentes · el código de las capturas cae con ${cazados.length} hallazgos`;
  });
  await prueba('Hoy, Semana y coach anuncian la misma próxima', () => {
    const app = leer('js/app.js');
    const coach = leer('js/coach.js');
    afirmar(/const proxima = \(\) => proximaCita\(agenda\(\), hoy\(\)\)/.test(app), 'Hoy no usa la próxima común');
    afirmar(/bloquePrincipalEntrena\(\)[\s\S]{0,900}?const prox = proxima\(\)/.test(app), 'el bloque de Hoy no lee la próxima común');
    afirmar(/vistaCalendario\(\)[\s\S]{0,300}?citasSemana\(lun\)/.test(app), 'Semana no lee la misma agenda');
    afirmar(/\['pendiente', 'reorganizada'\]\.includes\(c\.estado/.test(coach), 'el coach usa otro criterio de próxima');
    afirmar(/c\.estado !== 'saltada'/.test(coach), 'el coach cuenta saltadas en la adherencia');
    return 'una sola agenda y un solo criterio (pendiente/reorganizada) en Hoy, Semana y coach';
  });

  // ---------- Cifras del panel de administración (2.72) ----------
  grupo('Panel de administración · cifras reales');
  await prueba('caso exacto de Daniel: 67/563 del servidor no son el catálogo', async () => {
    const { cuentaCatalogoGlobal, cuentaVisiblesOcultos } = await import(new URL('../js/nube.js', import.meta.url));
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Al = await import(new URL('../js/alimentos.js', import.meta.url));
    await Al.cargarCatalogosAlimentos();
    const idsEj = Ej.EJERCICIOS_BASE.map(e => e.id);
    const idsAl = Al.idsAlimentosDeSerie();
    afirmar(idsEj.length === 228, `serie de ejercicios ${idsEj.length}, se esperaban 228`);
    afirmar(idsAl.length === 726, `serie de alimentos ${idsAl.length}, se esperaban 726`);
    const des = Al.desgloseAlimentosDeSerie();
    afirmar(des.listo && des.arranque + des.importados + des.naturales === des.total && des.total === 726,
      `desglose de serie no suma: ${JSON.stringify(des)}`);
    // Servidor como en su captura: 67 ejercicios y 563 alimentos, todos
    // editando ids de serie (el caso que produce exactamente su pantalla
    // sin sumar ninguno nuevo).
    const filasEj = idsEj.slice(0, 67).map(id => ({ id, activo: true, datos: { id } }));
    const filasAl = idsAl.slice(0, 563).map(id => ({ id, activo: true, datos: { id } }));
    const ce = cuentaCatalogoGlobal(idsEj, filasEj);
    const ca = cuentaCatalogoGlobal(idsAl, filasAl);
    afirmar(ce.total === 228 && ce.editados === 67 && ce.nuevos === 0,
      `ejercicios: total ${ce.total}, editados ${ce.editados}, nuevos ${ce.nuevos}`);
    afirmar(ca.total === 726 && ca.editados === 563 && ca.nuevos === 0,
      `alimentos de serie: total ${ca.total}, editados ${ca.editados}, nuevos ${ca.nuevos}`);
    // Nuevos, ocultos y duplicados: cada id cuenta una vez.
    const mixta = cuentaCatalogoGlobal(['a', 'b'], [
      { id: 'a', activo: true }, { id: 'nuevo', activo: true },
      { id: 'nuevo', activo: true }, { id: 'oculto', activo: false },
      { id: 'b', activo: false },
    ]);
    afirmar(mixta.total === 3 && mixta.nuevos === 1 && mixta.editados === 1
      && mixta.visiblesServidor === 2 && mixta.ocultosServidor === 2,
      `mixta mal contada: ${JSON.stringify(mixta)}`);
    afirmar(mixta.serie + mixta.nuevos === mixta.total, 'el desglose no suma el total');
    const vo = cuentaVisiblesOcultos([{ id: 'x', activo: true }, { id: 'y', activo: false }]);
    afirmar(vo.visibles === 1 && vo.ocultos === 1, 'visibles/ocultos mal contados');
    return '67/563 eran filas del servidor editando la serie: el total sigue 228 ejercicios y 726 alimentos de serie';
  });
  await prueba('supermercado: el contador es lo buscable real por fuente', async () => {
    const Al = await import(new URL('../js/alimentos.js', import.meta.url));
    await Al.cargarCatalogosAlimentos();
    const datos = JSON.parse(leer('supabase/catalogo-supermercados.json'));
    const productos = datos.productos || [];
    afirmar(datos.total === productos.length, `el archivo dice total ${datos.total} y trae ${productos.length}`);
    afirmar(Al.TOTAL_CATALOGO_SUPERMERCADO === productos.length,
      `panel anuncia ${Al.TOTAL_CATALOGO_SUPERMERCADO} de supermercado y el archivo trae ${productos.length}`);
    const idsSerie = Al.idsAlimentosDeSerie();
    const buscables = Al.contarBuscablesSupermercado(productos, idsSerie);
    afirmar(buscables === productos.length,
      `buscables de supermercado ${buscables} de ${productos.length}: hay productos que no entran al buscar`);
    const union = new Set([...idsSerie, ...productos.map(p => p.id)]);
    afirmar(union.size === idsSerie.length + productos.length,
      `solape serie/supermercado: unión ${union.size} frente a ${idsSerie.length}+${productos.length}`);
    afirmar(productos.every(p => p.id && p.nombre && Number.isFinite(Number(p.kcal))),
      'hay productos de supermercado sin id, nombre o kcal: no serían buscables con valores');
    return `${idsSerie.length} de serie + ${productos.length} de supermercado (Open Food Facts) = ${union.size} buscables únicos, sin solape`;
  });
  await prueba('el panel enseña total con desglose y caza el código de la captura', () => {
    const app = leer('js/app.js');
    const alimentos = leer('js/alimentos.js');
    const hallazgos = detectarCifrasAdmin(app, alimentos);
    afirmar(hallazgos.length === 0, hallazgos.join(' | '));
    const antes = [
      "celda('ajustes/admin/ejercicios', ICONO_ENTRENA, 'Ejercicios globales', 'Catálogo que ven todas las cuentas', 'azul', (ui.catalogos.ejercicio || []).length || '')",
      "celda('ajustes/admin/alimentos', ICONO_NUTRE, 'Alimentos globales', 'Catálogo de nutrición de la app', 'verde', (ui.catalogos.alimento || []).length || '')",
      "celda('ajustes/admin/usuarios', ICONO_PERSONA, 'Usuarios en la nube', 'Edita', 'naranja', (perfilesNube || []).length || '')",
      "grupo('Publicados (' + lista.length + ')', lista.map(f => adminFila('ejercicio', f)).join(''))",
      "const activos = (Array.isArray(lista) ? lista : []).filter(a => a.activo !== false);\n    if (JSON.stringify(activos) === JSON.stringify(ui.contenidos)) return;",
      "function planAddAlimento(fecha, comida) { const todos = buscarAlimentos(q); }",
    ].join('\n');
    const cazados = detectarCifrasAdmin(antes, '');
    afirmar(cazados.length >= 8, `el detector solo caza ${cazados.length} fallos de antes: ${cazados.join(' | ')}`);
    return `panel con total único y desglose por fuente · el código de la captura cae con ${cazados.length} hallazgos`;
  });

// ---------- Acceso universal: ejercicios, alimentos y suplementos (2.72) ----------
  grupo('Acceso universal · todo el catálogo para cualquier usuario');
  await prueba('usuario normal y administración ven el mismo total único', async () => {
    const { cuentaCatalogoGlobal } = await import(new URL('../js/nube.js', import.meta.url));
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Al = await import(new URL('../js/alimentos.js', import.meta.url));
    await Al.cargarCatalogosAlimentos();
    // Servidor con un nuevo visible, uno que edita serie y uno oculto:
    // el total que ven las cuentas es serie+nuevo; el oculto no lo ve
    // nadie en el catálogo (administración lo ve aparte en su lista).
    const filasEj = [
      { id: Ej.EJERCICIOS_BASE[0].id, activo: true },
      { id: 'global-nuevo-ej', activo: true },
      { id: 'global-oculto-ej', activo: false },
    ];
    const ce = cuentaCatalogoGlobal(Ej.EJERCICIOS_BASE.map(e => e.id), filasEj);
    afirmar(ce.total === 229 && ce.nuevos === 1 && ce.ocultosServidor === 1,
      `ejercicios por rol: ${JSON.stringify(ce)}`);
    const filasAl = [
      { id: Al.idsAlimentosDeSerie()[0], activo: true },
      { id: 'global-nuevo-al', activo: true },
      { id: 'global-oculto-al', activo: false },
    ];
    const ca = cuentaCatalogoGlobal(Al.idsAlimentosDeSerie(), filasAl);
    afirmar(ca.total === 727 && ca.nuevos === 1 && ca.ocultosServidor === 1,
      `alimentos por rol: ${JSON.stringify(ca)}`);
    // Biblioteca: los 228 de serie tienen músculo principal válido y el
    // grupo «Otros» recoge cualquier global sin él: ninguno invisible.
    afirmar(Ej.EJERCICIOS_BASE.length === 228, `serie ${Ej.EJERCICIOS_BASE.length}`);
    afirmar(Ej.EJERCICIOS_BASE.every(e => e.musculos?.[0] in Ej.MUSCULOS),
      'hay ejercicios de serie sin músculo principal válido');
    const sinMusculo = { id: 'x', musculos: [] };
    afirmar(!(sinMusculo.musculos?.[0] in Ej.MUSCULOS), 'el grupo Otros no recogería un global sin músculo');
    return 'mismo total único para cualquier cuenta: 228+globales visibles, ocultos fuera; biblioteca sin invisibles';
  });
  await prueba('generador: con gimnasio completo y nivel avanzado alcanza los 228', async () => {
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Gen = await import(new URL('../js/generador.js', import.meta.url));
    const perfil = { equipamiento: 'comercial', nivel: 'avanzado', lugar: 'gimnasio' };
    const alcanzables = Ej.EJERCICIOS_BASE.filter(e => Gen.compatibleEquipamiento(e, perfil));
    afirmar(alcanzables.length === Ej.EJERCICIOS_BASE.length,
      `generador alcanza ${alcanzables.length} de ${Ej.EJERCICIOS_BASE.length} con comercial/avanzado`);
    return `228/228 alcanzables; los filtros son del equipamiento y nivel que declara cada usuario, no de su cuenta`;
  });
  await prueba('generador: el banco romano no entra en casa ni peso corporal', async () => {
    const Ej = await import(new URL('../js/ejercicios.js', import.meta.url));
    const Gen = await import(new URL('../js/generador.js', import.meta.url));
    const romano = Ej.porId['extension-lumbar-romano'];
    afirmar(romano, 'falta extension-lumbar-romano en el catálogo');
    for (const preset of ['casa', 'corporal']) {
      afirmar(!Gen.compatibleEquipamiento(romano, { equipamiento: preset }),
        `preset ${preset}: el banco romano no debe ser compatible`);
      const plan = Gen.generarPrograma({ nivel: 'principiante', objetivo: 'musculo', duracion: 60, diasSemana: [0, 2, 4], equipamiento: preset });
      afirmar(!plan.sesiones.some(s => s.ejercicios.some(e => e.id === romano.id)),
        `preset ${preset}: el programa de principiante incluye el banco romano`);
    }
    for (const preset of ['comercial', 'basico']) {
      afirmar(Gen.compatibleEquipamiento(romano, { equipamiento: preset }),
        `preset ${preset}: el banco romano debe seguir disponible en gimnasio`);
    }
    afirmar(!Gen.compatibleEquipamiento(romano, { lugar: 'casa', equipo: ['mancuernas', 'banco'] }),
      'sin preset en casa: un banco de casa no es un banco romano');
    return 'banco romano fuera de casa/peso corporal y disponible en gimnasio';
  });
  await prueba('alimentos buscables por fuente y dictado con marca de supermercado', async () => {
    const Al = await import(new URL('../js/alimentos.js', import.meta.url));
    const Coach = await import(new URL('../js/coach.js', import.meta.url));
    await Al.cargarCatalogosAlimentos();
    const datos = JSON.parse(leer('supabase/catalogo-supermercados.json'));
    const producto = datos.productos.find(x => x.marca && /yogur/i.test(x.nombre));
    afirmar(producto, 'sin yogur de marca en el archivo de supermercado para la prueba');
    const catalogo = [...Al.alimentosBuscables(),
      { ...producto, cat: producto.cat || 'lacteos', porcion: producto.porcion || 125 }];
    const r = Coach.interpretarRegistroComida(
      `añade al desayuno un yogur ${producto.marca}`, { catalogo, hora: 9 });
    const texto = JSON.stringify(r || {});
    afirmar(texto.toLowerCase().includes(String(producto.marca).toLowerCase()),
      `el dictado con marca no resuelve el producto de supermercado: ${texto.slice(0, 300)}`);
    // Navegando sin texto también entra todo lo cargado (serie completa).
    const sinTexto = Al.buscarAlimentos('');
    afirmar(sinTexto.length >= 726, `buscar sin texto devuelve ${sinTexto.length}, menos que la serie`);
    return `dictado «yogur ${producto.marca}» resuelto desde supermercado · sin texto se navega la serie entera (${sinTexto.length})`;
  });
  await prueba('nutre fase 1: whey y café devuelven genérico primero', async () => {
    const Al = await import(new URL('../js/alimentos.js', import.meta.url));
    await Al.cargarCatalogosAlimentos();
    const whey = Al.buscarAlimentos('whey');
    afirmar(whey[0]?.id === 'whey', `whey primero: ${whey[0]?.nombre || 'sin resultados'}`);
    const cafe = Al.buscarAlimentos('café');
    afirmar(cafe.length && !cafe[0].supermercado && !cafe[0].marca, `café primero no genérico: ${cafe[0]?.nombre}`);
    const gen = Al.buscarAlimentos('leche', '', { filtro: 'generico' });
    afirmar(gen.length && gen.every(a => !a.supermercado && !a.marca), 'filtro genérico con marcas');
    return `whey→${whey[0].nombre} · café→${cafe[0].nombre} · genéricos leche ${gen.length}`;
  });
  await prueba('nutre fase 3: unidades como se toma, chips y memoria de cantidad', async () => {
    const Al = await import(new URL('../js/alimentos.js', import.meta.url));
    const leche = Al.unidadesCantidad({ nombre: 'Leche entera', cat: 'lacteos', porcion: 250 });
    afirmar(leche.unidad === 'ml' && leche.chips.some(c => c.gramos === 120) && leche.chips.some(c => c.gramos === 240) && leche.chips.some(c => c.gramos === 330),
      `leche sin taza/vaso en ml: ${JSON.stringify(leche)}`);
    const whey = Al.unidadesCantidad({ nombre: 'Proteína de suero (polvo)', cat: 'proteinas', porcion: 30 });
    afirmar(whey.chips.some(c => c.gramos === 15) && whey.chips.some(c => c.gramos === 30), 'whey sin medio cazo/cazo');
    const huevo = Al.unidadesCantidad({ nombre: 'Huevo entero', cat: 'proteinas', porcion: 60 });
    afirmar(huevo.chips[0].gramos === 60 && /huevo/.test(huevo.chips[0].texto), 'huevo sin unidad');
    const pan = Al.unidadesCantidad({ nombre: 'Pan integral', cat: 'carbohidratos', porcion: 60 });
    afirmar(pan.chips.some(c => /rebanada/.test(c.texto)), 'pan sin rebanada');
    const super1 = Al.unidadesCantidad({ nombre: 'Yogur', cat: 'lacteos', porcion: 100, supermercado: true },
      { nutricionRacion: { base: '125 g' } });
    afirmar(super1.inicial === 125 && super1.racionDeclarada === 125, 'ración declarada no alimenta la cantidad inicial');
    const ultima = Al.ultimaCantidadDe({ '2026-12-30': { snack: [{ id: 'leche-entera', gramos: 180 }] } }, 'leche-entera');
    afirmar(ultima === 180, `memoria de última cantidad: ${ultima}`);
    const app = leer('js/app.js');
    afirmar(app.includes('chipCantidad') && app.includes('unidadesCantidad') && app.includes('ultimaCantidadDe'),
      'el modal de cantidad no usa chips/unidades/memoria');
    return 'leche ml taza120/240 vaso330 · whey cazo · huevo/pan unidad · ración envase · memoria';
  });
  await prueba('suplementos: contador real, variantes alcanzables y buscables', async () => {
    const { HSN_META } = await import(new URL('../js/hsn-catalogo.js', import.meta.url));
    const Sup = await import(new URL('../js/suplementos.js', import.meta.url));
    const partes = [];
    for (let i = 1; i <= 10; i++) {
      const m = await import(new URL(`../js/hsn/parte-${String(i).padStart(2, '0')}.js`, import.meta.url));
      partes.push(m.default);
    }
    const bases = partes.flatMap(x => x?.bases || []);
    const variantes = partes.flatMap(x => x?.variantes || []);
    afirmar(bases.length === HSN_META.totalBases,
      `HSN bases reales ${bases.length} frente a meta ${HSN_META.totalBases}`);
    afirmar(variantes.length === HSN_META.totalVariantes,
      `HSN variantes reales ${variantes.length} frente a meta ${HSN_META.totalVariantes}`);
    const ids = new Set([...bases, ...variantes].map(x => x.id));
    afirmar(ids.size === bases.length + variantes.length, 'ids HSN duplicados entre bases y variantes');
    const semilla = Sup.semillaSuplementos();
    afirmar(semilla.length === 5, `ejemplos de serie ${semilla.length}`);
    afirmar(bases.length + semilla.length === 971,
      `productos que ve cualquier cuenta: ${bases.length}+${semilla.length}`);
    // Toda variante cuelga de una base existente: alcanzable desde su ficha.
    const idsBase = new Set(bases.map(b => b.id));
    const huerfanas = variantes.filter(v => v.productoBaseId && !idsBase.has(v.productoBaseId));
    afirmar(!huerfanas.length, `${huerfanas.length} variantes HSN sin base: inalcanzables`);
    // Buscar por sabor de una variante encuentra su producto base.
    const conSabor = variantes.find(v => v.sabor && v.productoBaseId);
    afirmar(conSabor, 'sin variante con sabor para probar la búsqueda');
    const basesNorm = bases.map(b => Sup.normalizarSuplemento(b)).filter(Boolean);
    const encontrados = Sup.buscarSuplementos(basesNorm, conSabor.sabor);
    afirmar(encontrados.some(b => b.id === conSabor.productoBaseId),
      `buscar «${conSabor.sabor}» no encuentra la base de su variante`);
    // Sin texto, el buscador devuelve todos los productos (971 con ejemplos).
    const todos = Sup.buscarSuplementos([...basesNorm, ...semilla], '');
    afirmar(todos.length === 971, `buscador sin texto: ${todos.length} de 971`);
    return `971 productos (966 HSN + 5 ejemplos) y 2.546 variantes, todas alcanzables y buscables por cualquier cuenta`;
  });
  await prueba('sin exclusiones por rol y caza el código de antes', () => {
    const fuentes = {
      app: leer('js/app.js'), alimentos: leer('js/alimentos.js'),
      coach: leer('js/coach.js'), escaner: leer('js/escaner-identidad.js'),
      sql: leer('supabase/esquema-catalogos-publicos.sql'),
    };
    const hallazgos = detectarAccesoUniversal(fuentes);
    afirmar(hallazgos.length === 0, hallazgos.join(' | '));
    const antes = {
      app: "async function cargarCatalogos() { if (!(modoNube() && haySesionNube())) return; }\n"
        + "async function cargarContenidos() { if (!(modoNube() && haySesionNube())) return; }\n"
        + "function nutricionSuplementos() { if (!soyDueno()) return ''; }",
      alimentos: "export function buscarAlimentos(texto='') { if (palabras.length) { for (const a of productosSupermercado) {} } }",
      coach: "export function interpretarRegistroComida(t, { catalogo = ALIMENTOS } = {}) {}",
      escaner: "export async function identificarCodigo() { const s = await listarSuplementos(); }",
      sql: 'revoke all on public.catalogos from anon;',
    };
    const cazados = detectarAccesoUniversal(antes);
    afirmar(cazados.length >= 8, `el detector solo caza ${cazados.length} exclusiones de antes: ${cazados.join(' | ')}`);
    return `ninguna exclusión por rol en el código · el de antes cae con ${cazados.length} hallazgos`;
  });

  // ---------- Sincronización con revisión (2.81, P0-1 versión simple) ----------
  grupo('Sincronización · control de revisión (2.81)');
  await prueba('dos dispositivos a la vez: el segundo no pisa, fusiona o avisa (2.81)', async () => {
    // Servidor simulado con la semántica exacta de la RPC y el disparador
    // de supabase/esquema-revision-datos.sql, y el cliente real de nube.js
    // (import fresco con sesión sembrada, como en el escenario «ia»).
    const almacen = new Map([['mientrenamiento:nube:sesion',
      JSON.stringify({ access_token: 'prueba', user: { id: 'u1' } })]]);
    const lsAntes = globalThis.localStorage;
    const fetchAntes = globalThis.fetch;
    globalThis.localStorage = {
      getItem: k => (almacen.has(k) ? almacen.get(k) : null),
      setItem: (k, v) => almacen.set(k, String(v)),
      removeItem: k => almacen.delete(k),
    };
    let fila = { contenido: { historial: ['base'], actualizado: 't0' }, actualizado: 't0', revision: 5 };
    let conSql = true;
    const respuesta = (datos, ok = true, status = 200) =>
      ({ ok, status, text: async () => JSON.stringify(datos) });
    globalThis.fetch = async (url, opciones = {}) => {
      const u = String(url);
      const cuerpo = opciones.body ? JSON.parse(opciones.body) : {};
      if (u.includes('/rest/v1/rpc/guardar_datos_revision')) {
        if (!conSql) return respuesta({ code: 'PGRST202', message: 'Could not find the function public.guardar_datos_revision in the schema cache' }, false, 404);
        const esperada = cuerpo.p_revision_esperada;
        if (esperada === null && !fila) {
          fila = { contenido: cuerpo.p_contenido, actualizado: 't', revision: 1 };
          return respuesta([{ estado: 'ok', ...fila }]);
        }
        if (esperada !== null && fila && fila.revision === esperada) {
          fila = { contenido: cuerpo.p_contenido, actualizado: 't', revision: fila.revision + 1 };
          return respuesta([{ estado: 'ok', ...fila }]);
        }
        return respuesta([{ estado: 'conflicto', revision: fila?.revision ?? null,
          contenido: fila?.contenido ?? null, actualizado: fila?.actualizado ?? null }]);
      }
      if (u.includes('/rest/v1/datos') && (opciones.method || 'GET') === 'GET') {
        if (!conSql && u.includes('revision')) {
          return respuesta({ code: '42703', message: 'column datos.revision does not exist' }, false, 400);
        }
        return respuesta(fila ? [fila] : []);
      }
      if (u.includes('/rest/v1/datos')) {
        // Cliente antiguo: upsert directo sin revisión. El disparador del
        // servidor incrementa la revisión igualmente.
        fila = { contenido: cuerpo.contenido, actualizado: cuerpo.actualizado,
          revision: (fila?.revision ?? 0) + 1 };
        return respuesta(null);
      }
      throw new Error(`petición no declarada en pruebas: ${u}`);
    };
    try {
      const Nube = await import(new URL('../js/nube.js?prueba-revision-281', import.meta.url));
      // Ambos dispositivos leen la revisión 5 y guardan «a la vez».
      const leidoA = await Nube.leerDatosNube();
      const leidoB = await Nube.leerDatosNube();
      afirmar(leidoA.revision === 5 && leidoB.revision === 5, 'la lectura no trae la revisión');
      const rA = await Nube.guardarDatosNubeRevision({ historial: ['base', 'A'] }, leidoA.revision);
      afirmar(rA.estado === 'ok' && rA.revision === 6, `dispositivo A: ${JSON.stringify(rA)}`);
      const rB = await Nube.guardarDatosNubeRevision({ historial: ['base', 'B'] }, leidoB.revision);
      afirmar(rB.estado === 'conflicto', 'el segundo dispositivo pisó al primero');
      afirmar(JSON.stringify(fila.contenido.historial) === '["base","A"]',
        `lo guardado por A se perdió: ${JSON.stringify(fila.contenido)}`);
      // B relee, fusiona con lo de A y reintenta con la revisión nueva.
      const releido = await Nube.leerDatosNube();
      const fusionado = { historial: [...releido.contenido.historial, 'B'] };
      const rB2 = await Nube.guardarDatosNubeRevision(fusionado, releido.revision);
      afirmar(rB2.estado === 'ok' && rB2.revision === 7, 'la fusión tras conflicto no guardó');
      afirmar(JSON.stringify(fila.contenido.historial) === '["base","A","B"]',
        'la fusión perdió cambios de un lado');
      // Cliente antiguo (sin revisión): guarda como siempre y la revisión
      // sube, así que un cliente nuevo con la revisión vieja no pisa.
      await Nube.guardarDatosNube({ historial: ['base', 'A', 'B', 'antiguo'] });
      afirmar(fila.revision === 8, `el cliente antiguo no incrementó la revisión (${fila.revision})`);
      const rViejo = await Nube.guardarDatosNubeRevision({ historial: ['pisado'] }, 7);
      afirmar(rViejo.estado === 'conflicto' && fila.contenido.historial.includes('antiguo'),
        'un cliente nuevo pisó lo del antiguo');
      // Primera escritura sin fila y segunda «primera» simultánea.
      fila = null;
      const r1 = await Nube.guardarDatosNubeRevision({ historial: ['primero'] }, null);
      const r2 = await Nube.guardarDatosNubeRevision({ historial: ['segundo'] }, null);
      afirmar(r1.estado === 'ok' && r1.revision === 1, 'la primera escritura no entró');
      afirmar(r2.estado === 'conflicto' && fila.contenido.historial[0] === 'primero',
        'la segunda primera escritura pisó a la primera');
      // Reintentos agotados: 3 conflictos seguidos no escriben nada y la
      // app conserva la marca pendiente (comprobado en el código abajo).
      for (let i = 0; i < 3; i++) {
        const r = await Nube.guardarDatosNubeRevision({ historial: ['nunca'] }, 99);
        afirmar(r.estado === 'conflicto', `reintento ${i + 1} escribió pese al conflicto`);
      }
      afirmar(fila.contenido.historial[0] === 'primero', 'los reintentos agotados pisaron datos');
      // Sin el SQL ejecutado todavía: leer y guardar caen al camino de la
      // 2.80 sin romper (la protección empieza al ejecutar el SQL).
      conSql = false;
      const sinColumna = await Nube.leerDatosNube();
      afirmar(sinColumna.revision === null && sinColumna.contenido.historial[0] === 'primero',
        'sin columna de revisión la lectura se rompe');
      const rSin = await Nube.guardarDatosNubeRevision({ historial: ['sin-sql'] }, null);
      afirmar(rSin.estado === 'sin-control' && fila.contenido.historial[0] === 'sin-sql',
        'sin RPC el guardado no cae al camino anterior');
    } finally {
      globalThis.fetch = fetchAntes;
      globalThis.localStorage = lsAntes;
    }
    // La app reintenta fusionando con límite y conserva la marca si se agota.
    const app = leer('js/app.js');
    afirmar(/for \(let intento = 0; intento < 3; intento\+\+\)/.test(app), 'sin límite de reintentos');
    afirmar(/conflicto-revision/.test(app) && /enviarContenidoNube\(uid, plan\.contenido, lectura\.revision\)/.test(app),
      'la app no exige la revisión leída ni trata el conflicto de revisión');
    afirmar(/Reintentos agotados[\s\S]{0,300}?marcarNubePendiente\(uid, 'cambio-local'\)/.test(app),
      'al agotar reintentos no queda marca pendiente honesta');
    afirmar(!/await guardarDatosNube\(/.test(app), 'queda una escritura sin revisión en la app');
    // SQL idempotente, con disparador para clientes antiguos y vuelta atrás.
    const sql = leer('supabase/esquema-revision-datos.sql');
    for (const pieza of ['add column if not exists revision', 'datos_revision_al_actualizar',
      'guardar_datos_revision', 'on conflict (usuario) do nothing',
      'grant execute on function public.guardar_datos_revision(jsonb, bigint) to authenticated',
      'Vuelta atrás']) {
      afirmar(sql.includes(pieza), `al SQL le falta: ${pieza}`);
    }
    afirmar(leer('supabase/esquema.sql').includes('guardar_datos_revision'),
      'esquema.sql no está alineado con la revisión');
    return 'A guarda, B no pisa y fusiona (rev 5→6→7) · cliente antiguo sube la revisión · primera escritura protegida · 3 reintentos sin pisar · sin SQL cae al camino anterior';
  });


  grupo('Identidades estables de chat y avisos (P0-1 Fase 2)');
  await prueba('identidades estables: duplicados, base, puerta, reintento y sin crypto (P0-1 Fase 2)', async () => {
    // Se extrae el bloque real de identidades de js/app.js y se ejecuta con
    // localStorage simulado: es el código de la app, no una copia.
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    const ini = app.indexOf('// --- Identidades estables');
    const fin = app.indexOf('// Escritura local deduplicada');
    afirmar(ini > 0 && fin > ini, 'no está el bloque de identidades estables');
    const almacen = new Map();
    const lsAntes = globalThis.localStorage;
    globalThis.localStorage = {
      getItem: k => (almacen.has(k) ? almacen.get(k) : null),
      setItem: (k, v) => almacen.set(k, String(v)),
      removeItem: k => almacen.delete(k),
    };
    try {
      const api = new Function(`
        let usuarios = { activo: 'u1', lista: [{ id: 'u1' }] };
        let estado = {};
        const claveDe = id => 'k:' + id;
        let ultimoGuardado = { clave: null, texto: null, guardado: null };
        const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
        async function sha256Hex(t) {
          const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
          return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
        }
        function toast() {}
        ${app.slice(ini, fin)}
        return { normalizarIdsEstables, normalizarListaIds, prepararIdentidades, todoMaterializado,
          estadoPuerta: () => identidadEstado, motivo: () => identidadMotivo };
      `)();
      // Duplicados heredados con contenido distinto: ambos se conservan,
      // se reidentifican y guardan la procedencia; exactos con -dN.
      const d = {
        coachChat: [{ rol: 'usuario', texto: 'hola' }, { rol: 'usuario', texto: 'hola' }],
        avisos: [
          { id: 'av1', titulo: 'A', leido: false },
          { id: 'av1', titulo: 'B', leido: true },
          { titulo: 'C' },
        ],
      };
      await api.normalizarIdsEstables(d);
      afirmar(d.avisos.length === 3 && d.coachChat.length === 2, 'se perdió un duplicado');
      afirmar(api.todoMaterializado(d), 'no todo quedó materializado y único');
      afirmar(d.avisos[0].idHeredado === 'av1' && d.avisos[1].idHeredado === 'av1'
        && d.avisos[0].id !== d.avisos[1].id, 'duplicados heredados mal reidentificados');
      afirmar(/-d2$/.test(d.coachChat[1].id), 'duplicado exacto sin sufijo -d2');
      // El id materializado no se recalcula al editar el contenido.
      const idsAntes = d.coachChat.map(x => x.id);
      d.coachChat[0].texto = 'editado';
      await api.normalizarIdsEstables(d);
      afirmar(JSON.stringify(idsAntes) === JSON.stringify(d.coachChat.map(x => x.id)),
        'editar recalculó un id materializado');
      // Mismo conjunto en otro orden: mismo conjunto de ids (sin ganador
      // por orden de llegada).
      const d2 = { avisos: [
        { id: 'av1', titulo: 'B', leido: true },
        { titulo: 'C' },
        { id: 'av1', titulo: 'A', leido: false },
      ] };
      await api.normalizarIdsEstables(d2);
      afirmar(JSON.stringify(d.avisos.map(x => x.id).sort())
        === JSON.stringify(d2.avisos.map(x => x.id).sort()),
        'el orden de llegada cambia las identidades');
      // Base de fusión con duplicados exactos: no colapsan al normalizar.
      const baseDup = { avisos: [{ titulo: 'X' }, { titulo: 'X' }] };
      await api.normalizarIdsEstables(baseDup);
      afirmar(baseDup.avisos.length === 2
        && baseDup.avisos[0].id !== baseDup.avisos[1].id,
        'la base con duplicados exactos colapsó');
      // Determinismo (Fase 2.1): mismo contenido => mismo id, independiente
      // del orden de entrada y de caracteres que varían por locale (acentos,
      // ñ, mayúsculas). No se usa localeCompare.
      const mezcla = (orden) => [{ id: 'chat:v2:ocupado', texto: 'fijo' }, ...orden.map(t => ({ texto: t }))];
      const items = ['ñandú', 'árbol', 'zorro', 'Árbol', 'ana', 'oso', 'ña', 'nz'];
      const m1 = await api.normalizarListaIds(mezcla(items), 'chat');
      const m2 = await api.normalizarListaIds(mezcla([...items].reverse()), 'chat');
      const porTexto = a => Object.fromEntries(a.filter(x => x.texto !== 'fijo').map(x => [x.texto, x.id]));
      const t1 = porTexto(m1), t2 = porTexto(m2);
      afirmar(Object.keys(t1).length === Object.keys(t2).length
        && Object.keys(t1).every(k => t1[k] === t2[k]),
        'la asignación de ids cambió según el orden de entrada (no determinista)');
      afirmar(Object.values(t1).every(id => /^chat:v2:[0-9a-f]{64}$/.test(id)),
        'ids no materializados con formato canónico en caso de acentos/ñ');
      const dup1 = await api.normalizarListaIds([{ texto: 'igual' }, { texto: 'igual' }], 'chat');
      const dup2 = await api.normalizarListaIds([{ texto: 'igual' }, { texto: 'igual' }].reverse(), 'chat');
      afirmar(dup1.map(x => x.id).sort().join('|') === dup2.map(x => x.id).sort().join('|'),
        'duplicados exactos con orden inverso generan ids distintos');
      // Ciclo: fallo cerrado, no se inventa identidad.
      const ciclo = { coachChat: [{ rol: 'x' }] };
      ciclo.coachChat[0].yo = ciclo.coachChat[0];
      let cicloCazado = false;
      try { await api.normalizarIdsEstables(ciclo); } catch { cicloCazado = true; }
      afirmar(cicloCazado, 'un ciclo no cerró el fallo');
      // Puerta: preparar persiste y deja 'lista'; un fallo transitorio
      // deja 'bloqueada' (distinto de 'pendiente') y el reintento recupera.
      const datos = { coachChat: [{ rol: 'coach', texto: 'ok' }], avisos: [] };
      afirmar(await api.prepararIdentidades('u1', datos) && api.estadoPuerta() === 'lista',
        'preparar no dejó la puerta lista');
      afirmar(almacen.get('k:u1')?.includes(datos.coachChat[0].id),
        'el id materializado no quedó persistido');
      const setAntes = globalThis.localStorage.setItem;
      globalThis.localStorage.setItem = () => { throw new Error('sin espacio'); };
      const datos2 = { coachChat: [{ rol: 'coach', texto: 'otro' }], avisos: [] };
      afirmar(!await api.prepararIdentidades('u1', datos2) && api.estadoPuerta() === 'bloqueada',
        'el fallo transitorio no bloqueó con estado propio');
      globalThis.localStorage.setItem = setAntes;
      afirmar(await api.prepararIdentidades('u1', datos2) && api.estadoPuerta() === 'lista',
        'el reintento tras el fallo transitorio no recuperó la puerta');
      // Sin crypto.subtle: con todo materializado se continúa; con algo
      // sin materializar se bloquea sin inventar hash.
      const cryptoAntes = globalThis.crypto;
      Object.defineProperty(globalThis, 'crypto', { value: {}, configurable: true });
      try {
        afirmar(await api.prepararIdentidades('u1', datos),
          'sin crypto y todo materializado debería continuar');
        const sinMat = { coachChat: [{ rol: 'coach', texto: 'nuevo' }], avisos: [] };
        afirmar(!await api.prepararIdentidades('u1', sinMat)
          && api.estadoPuerta() === 'bloqueada' && !sinMat.coachChat[0].id,
          'sin crypto se inventó una identidad o no se bloqueó');
      } finally {
        Object.defineProperty(globalThis, 'crypto', { value: cryptoAntes, configurable: true });
      }
    } finally {
      globalThis.localStorage = lsAntes;
    }
    // Las vías que cargan estado preparan identidades y no heredan la
    // puerta del usuario anterior; remoto y base se normalizan antes de
    // fusionar.
    for (const [pieza, que] of [
      ['leerBaseNubeNormalizada(uid)', 'la base no se normaliza antes de fusionar'],
      ['await normalizarIdsEstables(contenido)', 'la copia remota no se normaliza antes de fusionar'],
      ["if (!await prepararIdentidades(uid, estado)) return 'error'", 'se sincroniza sin preparar identidades'],
      ['await cerrarPuertaIdentidades(id, estado)', 'cambiar de usuario hereda la puerta anterior'],
      ['await cerrarPuertaIdentidades(uid, estado)', 'adoptar la cuenta nube no prepara identidades'],
      ['cerrarPuertaIdentidades(usuarios.activo, estado)', 'importar/borrar cuenta no prepara identidades'],
      ["identidadEstado === 'bloqueada'", 'no se distingue pendiente de bloqueada'],
      ['identidadPersistiendo++', 'la persistencia no cuenta referencias'],
      ['const cmpTxt = (a, b) => (a < b ? -1 : a > b ? 1 : 0);', 'el orden de duplicados depende de localeCompare (no determinista)'],
      ['if (!guardado) return false;', 'aplicarContenidoNube abre la puerta aunque falle setItem'],
      ['await normalizarIdsEstables(d);', 'la importación multiusuario no normaliza usuarios no activos'],
      ['async function entrarComo(id)', 'entrarComo no espera la preparación de identidades'],
    ]) afirmar(app.includes(pieza), que);
    const bloqueIds = app.slice(app.indexOf('// --- Identidades estables'), app.indexOf('// Escritura local deduplicada'));
    afirmar(!bloqueIds.split('\n').some(l => !l.trim().startsWith('//') && l.includes('localeCompare')),
      'el bloque de identidades usa localeCompare (no determinista entre dispositivos)');
    const borrar = app.slice(app.indexOf('async function borrarUsuario'));
    afirmar(borrar.slice(0, 1200).includes('cerrarPuertaIdentidades'),
      'borrarUsuario no prepara las identidades del nuevo activo');
    const restaurar = app.slice(app.indexOf('async function restaurarSesionNube'));
    afirmar(restaurar.slice(0, 2500).includes('prepararIdentidades'),
      'restaurarSesionNube sin red no prepara identidades');
    const arranque = app.slice(app.indexOf('// Arranque'));
    afirmar(arranque.includes('await cerrarPuertaIdentidades(usuarios.activo, estado)'),
      'el arranque abre la UI antes de preparar identidades');
    const aplicarNube = app.slice(app.indexOf('async function aplicarContenidoNube'));
    afirmar(aplicarNube.slice(0, 1500).includes('if (!guardado) return false;'),
      'aplicarContenidoNube no devuelve falso cuando falla la persistencia');
    return 'duplicados heredados y exactos conservados · id estable al editar · mismo conjunto en otro orden · determinismo sin locale · base sin colapsar · ciclo cerrado · puerta pendiente/lista/bloqueada con reintento · sin crypto solo si todo materializado';
  });

  await prueba('importación multiusuario: normaliza identidades de todos los perfiles (Fase 2.1)', async () => {
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    const ini = app.indexOf('// --- Identidades estables');
    const fin = app.indexOf('// Escritura local deduplicada');
    const iniImport = app.indexOf('async function importar(file)');
    afirmar(ini > 0 && fin > ini && iniImport > fin, 'no está el bloque de identidades o importar');
    const almacen = new Map();
    const ls = { getItem: k => (almacen.has(k) ? almacen.get(k) : null), setItem: (k, v) => { almacen.set(k, String(v)); }, removeItem: k => almacen.delete(k) };
    const api = new Function('localStorage', `
      let usuarios = { activo: 'u1', lista: [{ id: 'u1' }] };
      let estado = {};
      let ultimoGuardado = { clave: null, texto: null, guardado: null };
      const claveDe = id => 'k:' + id;
      const CLAVE_USUARIOS = 'k:usuarios';
      const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
      async function sha256Hex(t) {
        const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
        return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
      }
      function toast() {}
      const confirmar = async () => true;
      const vacio = () => ({ coachChat: [], avisos: [] });
      const normalizarSesiones = d => ({ ...d });
      const guardarUsuarios = () => { localStorage.setItem('k:usuarios', JSON.stringify(usuarios)); };
      const cargar = () => JSON.parse(localStorage.getItem('k:' + usuarios.activo) || '{}');
      const restaurarChatCoach = () => {};
      const ir = () => {};
      const COLORES = ['#111111']; const ICONOS_AVATAR = {};
      const nuevoId = () => 'nuevo-' + Math.random().toString(36).slice(2, 8);
      const borrarDanadoDe = () => {};
      const sincronizarPropios = () => {};
      const renderSeguro = () => true;
      let ui = {};
      ${app.slice(app.indexOf('const esFotoSegura'), app.indexOf('// --- Identificadores'))}
      ${app.slice(app.indexOf('const esColorHex'), app.indexOf('// Contenido SVG de un icono de avatar'))}
      ${app.slice(ini, fin)}
      ${app.slice(iniImport, app.indexOf('\n}', iniImport) + 2)}
      return { importar, get: () => ({ usuarios, almacen }) };
    `)(ls);
    const copia = {
      usuarios: { activo: 'u1', lista: [{ id: 'u1', nombre: 'Uno' }, { id: 'u2', nombre: 'Dos' }] },
      datos: {
        u1: { coachChat: [{ rol: 'coach', texto: 'hola u1' }], avisos: [] },
        u2: { coachChat: [{ rol: 'coach', texto: 'hola u2' }, { rol: 'coach', texto: 'hola u2' }], avisos: [{ titulo: 'A' }, { titulo: 'A' }] },
      },
    };
    await api.importar({ text: async () => JSON.stringify(copia) });
    const u2 = JSON.parse(almacen.get('k:u2'));
    const u1 = JSON.parse(almacen.get('k:u1'));
    const todos = [...u1.coachChat, ...u2.coachChat, ...u2.avisos];
    afirmar(todos.every(e => /^(chat|aviso):v2:[0-9a-f]{64}(-d\d+)?$/.test(e.id)),
      'la importación multiusuario guardó ids sin materializar en usuarios no activos');
    afirmar(new Set(todos.map(e => e.id)).size === todos.length,
      'la importación multiusuario guardó ids duplicados');
    return 'todos los usuarios importados quedan con ids materializados y únicos antes de abrir';
  });

  await prueba('aplicarContenidoNube: fallo de setItem no abre puerta ni miente (Fase 2.1)', async () => {
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    const ini = app.indexOf('async function aplicarContenidoNube');
    const fin = app.indexOf('// Decide qué hacer con una lectura remota.');
    afirmar(ini > 0 && fin > ini, 'no está aplicarContenidoNube');
    const almacen = new Map();
    const ls = { getItem: k => (almacen.has(k) ? almacen.get(k) : null), setItem: (k, v) => { almacen.set(k, String(v)); }, removeItem: k => almacen.delete(k) };
    const api = new Function('localStorage', `
      let estado = { seguridad: {x:1}, fotos:{}, progresoFotos:{} };
      let usuarios = { activo: 'u1' };
      let nubeSilencio = false;
      let ultimoGuardado = { clave:'x', texto:'x', guardado:'x' };
      let identidadEstado = 'pendiente'; let identidadUid = null; let identidadMotivo = ''; let identidadAvisado = false;
      const claveDe = id => 'k:'+id;
      const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
      const vacio = () => ({ coachChat: [], avisos: [] });
      const normalizarSesiones = d => d;
      const sincronizarPropios = () => {};
      const todoMaterializado = () => true;
      const cerrarPuertaIdentidades = async () => { identidadEstado='lista'; identidadUid='u1'; return true; };
      ${app.slice(app.indexOf('const esFotoSegura'), app.indexOf('// --- Identificadores'))}
      ${app.slice(ini, fin)}
      return { aplicarContenidoNube, get: () => ({ identidadEstado, guardado: localStorage.getItem('k:u1') }) };
    `)(ls);
    const original = ls.setItem;
    ls.setItem = () => { throw new Error('sin espacio'); };
    const ok = await api.aplicarContenidoNube('u1', { coachChat: [{id:'chat:v2:'+'a'.repeat(64), rol:'coach', texto:'ok'}], avisos: [] });
    afirmar(ok === false, 'aplicarContenidoNube devolvió true pese a fallo de persistencia');
    afirmar(api.get().identidadEstado !== 'lista', 'se abrió la puerta aunque falló la persistencia');
    ls.setItem = original;
    const ok2 = await api.aplicarContenidoNube('u1', { coachChat: [{id:'chat:v2:'+'a'.repeat(64), rol:'coach', texto:'ok'}], avisos: [] });
    afirmar(ok2 === true && api.get().identidadEstado === 'lista', 'tras recuperar persistencia no se pudo aplicar/reabrir');
    return 'fallo de setItem => false y puerta cerrada; reintento posterior => ok';
  });


  await prueba('fase 2.2: puerta respetada, herencia e importación sin pérdida (cuota llena)', async () => {
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    const iniIds = app.indexOf('// --- Identidades estables');
    const finIds = app.indexOf('// Escritura local deduplicada');
    const iniGuardar = app.indexOf('function guardar(datos = estado');
    const finGuardar = app.indexOf('const usuarioActual');
    afirmar(iniIds > 0 && finGuardar > iniGuardar, 'faltan bloques para la fase 2.2');
    const bloqueIds = app.slice(iniIds, finIds);
    const bloqueGuardar = app.slice(iniGuardar, finGuardar);
    const comun = `
      const claveDe = id => 'k:' + id;
      const CLAVE_USUARIOS = 'k:usuarios';
      const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
      async function sha256Hex(t) {
        const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
        return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
      }
      const vacio = () => ({ coachChat: [], avisos: [] });
      const normalizarSesiones = d => ({ ...d });
      const renderSeguro = () => true;
      ${app.slice(app.indexOf('const esFotoSegura'), app.indexOf('// --- Identificadores'))}
    `;
    // 1+2) Entrada nube con cuota llena: no desbloquea y el perfil heredado
    // local NO se borra si la copia al uid nube falla.
    {
      const almacen = new Map([['k:local1', JSON.stringify({ coachChat: [{ rol: 'coach', texto: 'mío' }], avisos: [], plan: { x: 1 } })]]);
      const ls = { getItem: k => almacen.get(k) ?? null,
        setItem: (k, v) => { if (k === 'k:nube1') { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; } almacen.set(k, String(v)); },
        removeItem: k => almacen.delete(k) };
      const iniAdoptar = app.indexOf('async function adoptarPerfilNube');
      const finAdoptar = app.indexOf('// --- Sincronización de los datos');
      const iniEntrar = app.indexOf('async function entrarConNube');
      const finEntrar = app.indexOf('// Al abrir la app:');
      const api = new Function('localStorage', `
        let usuarios = { activo: 'local1', lista: [{ id: 'local1', nombre: 'Yo', avatar: '🙂', color: 0 }] };
        let estado = {}; let usuarioLogin = null; let desbloqueado = false;
        let perfilesNube = 1, perfilesNubeEstado = '', perfilesNubeError = '';
        let ultimoGuardado = { clave: null, texto: null, guardado: null };
        let ui = {}; let recuperacionProc = {};
        const toasts = [];
        function toast(t) { toasts.push(String(t)); }
        ${comun}
        const guardarUsuarios = () => localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios));
        const cargar = id => { try { return JSON.parse(localStorage.getItem(claveDe(id || usuarios.activo))) || vacio(); } catch { return vacio(); } };
        const restaurarChatCoach = () => {};
        const colorDesdeNube = c => c;
        const miPerfilNube = async () => ({ nombre: 'Nube' });
        const aplicarAceptacionRegistro = () => {};
        const limpiarRecuperacionNube = () => {};
        const sincronizarDatosNube = async () => 'igual';
        const cargarContenidos = () => {}; const cargarCatalogos = () => {}; const ir = () => {};
        const programarGuardadoNube = () => {};
        ${bloqueIds}
        ${bloqueGuardar}
        ${app.slice(iniAdoptar, finAdoptar)}
        ${app.slice(iniEntrar, finEntrar)}
        return { entrarConNube, get: () => ({ desbloqueado, usuarios, toasts }) };
      `)(ls);
      await api.entrarConNube({ user: { id: 'nube1', email: 'a@b.es', user_metadata: {} } });
      const r = api.get();
      afirmar(r.desbloqueado === false, 'entrarConNube desbloqueó con la puerta bloqueada (cuota)');
      afirmar(r.usuarios.lista.some(u => u.id === 'local1') && almacen.has('k:local1'),
        'se borró el perfil heredado aunque la copia falló por cuota');
    }
    // 3) Importación multiusuario con cuota a mitad: rollback completo y
    // error claro de espacio, no «archivo inválido».
    {
      const almacen = new Map([
        ['k:viejo', JSON.stringify({ coachChat: [], avisos: [], historial: [1] })],
        ['k:usuarios', JSON.stringify({ activo: 'viejo', lista: [{ id: 'viejo', nombre: 'Viejo' }] })],
      ]);
      const ls = { getItem: k => almacen.get(k) ?? null,
        setItem: (k, v) => { if (k === 'k:n2') { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; } almacen.set(k, String(v)); },
        removeItem: k => almacen.delete(k) };
      const iniImport = app.indexOf('async function importar(file)');
      const api = new Function('localStorage', `
        let usuarios = { activo: 'viejo', lista: [{ id: 'viejo', nombre: 'Viejo' }] };
        let estado = { historial: [1] };
        let ultimoGuardado = { clave: null, texto: null, guardado: null };
        const toasts = [];
        function toast(t) { toasts.push(String(t)); }
        ${comun}
        const confirmar = async () => true;
        const guardarUsuarios = () => localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios));
        const cargar = () => JSON.parse(localStorage.getItem(claveDe(usuarios.activo)) || '{}');
        const restaurarChatCoach = () => {}; const ir = () => {};
        const usuarioActual = () => usuarios.lista[0];
        const programarGuardadoNube = () => {};
        const COLORES = ['#111111']; const ICONOS_AVATAR = {};
        const nuevoId = () => 'nuevo-' + Math.random().toString(36).slice(2, 8);
        const borrarDanadoDe = () => {};
        ${app.slice(app.indexOf('const esColorHex'), app.indexOf('// Contenido SVG de un icono de avatar'))}
        ${bloqueIds}
        ${bloqueGuardar}
        ${app.slice(iniImport, app.indexOf('\n}', iniImport) + 2)}
        return { importar, get: () => ({ usuarios, toasts }) };
      `)(ls);
      const copia = { usuarios: { activo: 'n1', lista: [{ id: 'n1', nombre: 'N1' }, { id: 'n2', nombre: 'N2' }] },
        datos: { n1: { coachChat: [], avisos: [], historial: [2] }, n2: { coachChat: [], avisos: [], historial: [3] } } };
      await api.importar({ text: async () => JSON.stringify(copia) });
      const r = api.get();
      afirmar(almacen.get('k:viejo')?.includes('"historial":[1]') && r.usuarios.lista[0].id === 'viejo',
        'la importación con cuota destruyó los perfiles anteriores (sin rollback)');
      afirmar(!almacen.has('k:n1'), 'quedó un perfil importado a medias tras el rollback');
      afirmar(r.toasts.some(t => /espacio/i.test(t)), 'el error de cuota no se explicó en claro: ' + r.toasts.join(' | '));
    }
    // 4) aplicarContenidoNube espera la puerta aunque todo venga materializado.
    {
      const ini = app.indexOf('async function aplicarContenidoNube') >= 0
        ? app.indexOf('async function aplicarContenidoNube') : app.indexOf('function aplicarContenidoNube');
      const fin = app.indexOf('// Decide qué hacer con una lectura remota.');
      const almacen = new Map();
      const ls = { getItem: k => almacen.get(k) ?? null, setItem: (k, v) => almacen.set(k, String(v)), removeItem: k => almacen.delete(k) };
      const api = new Function('localStorage', `
        let estado = { seguridad: null, fotos: {}, progresoFotos: {} };
        let usuarios = { activo: 'u1' }; let nubeSilencio = false;
        let ultimoGuardado = { clave: null, texto: null, guardado: null };
        let identidadEstado = 'pendiente'; let identidadUid = null; let identidadMotivo = ''; let identidadAvisado = false;
        const claveDe = id => 'k:' + id;
        const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
        const vacio = () => ({ coachChat: [], avisos: [] });
        const normalizarSesiones = d => d;
        const sincronizarPropios = () => {};
        const todoMaterializado = () => true;
        const cerrarPuertaIdentidades = async () => { identidadEstado = 'bloqueada'; return false; };
        const prepararIdentidades = async () => false;
        ${app.slice(ini, fin)}
        return { aplicarContenidoNube };
      `)(ls);
      const ok = await api.aplicarContenidoNube('u1', { coachChat: [], avisos: [] });
      afirmar(ok === false, 'aplicarContenidoNube dio éxito sin esperar/respetar la puerta');
    }
    // 5) guardar() no escribe si la puerta lista es de otro usuario.
    {
      const almacen = new Map();
      const lsAntes = globalThis.localStorage;
      globalThis.localStorage = { getItem: k => almacen.get(k) ?? null,
        setItem: (k, v) => almacen.set(k, String(v)), removeItem: k => almacen.delete(k) };
      try {
        const api = new Function(`
          let usuarios = { activo: 'u1', lista: [{ id: 'u1' }, { id: 'u2' }] };
          let estado = { coachChat: [{ rol: 'coach', texto: 'hola' }], avisos: [] };
          let ultimoGuardado = { clave: null, texto: null, guardado: null };
          function toast() {}
          ${comun}
          const programarGuardadoNube = () => {};
          ${bloqueIds}
          ${bloqueGuardar}
          return { guardar, prepararIdentidades, puerta: () => ({ identidadEstado, identidadUid }) };
        `)();
        await api.prepararIdentidades('u2', { coachChat: [], avisos: [] });
        // Puerta 'lista' pero de u2; guardar el activo u1 no debe escribir aún.
        const antes = almacen.get('k:u1');
        afirmar(api.guardar() === false && almacen.get('k:u1') === antes,
          'guardar() escribió con la puerta de otro usuario');
        await new Promise(r => setTimeout(r, 50));
        afirmar(api.puerta().identidadUid === 'u1' && api.guardar() === true,
          'guardar() no se recuperó preparando la puerta del activo');
      } finally { globalThis.localStorage = lsAntes; }
    }
    // 6) entrarComo/cambiarUsuario mismo id con puerta bloqueada no desbloquea;
    // y los llamadores esperan el resultado antes del mensaje de éxito.
    {
      const iniCambiar = app.indexOf('async function cambiarUsuario');
      const finEntrarComo = app.indexOf('// =====================================================================', iniCambiar);
      const almacen = new Map();
      const ls = { getItem: k => almacen.get(k) ?? null,
        setItem: () => { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; },
        removeItem: k => almacen.delete(k) };
      const api = new Function('localStorage', `
        let usuarios = { activo: 'u1', lista: [{ id: 'u1', nombre: 'Uno' }] };
        let estado = { coachChat: [{ rol: 'coach', texto: 'hola' }], avisos: [], plan: { x: 1 } };
        let desbloqueado = false; let usuarioLogin = null;
        let ultimoGuardado = { clave: null, texto: null, guardado: null };
        let ui = {}; let recuperacionProc = {};
        const UI_INICIAL = {};
        function toast() {}
        ${comun}
        const modoNube = () => false; const haySesionNube = () => false;
        const usuarioNube = () => null; const cuentaNubeActiva = () => false;
        const nubeLecturaOk = new Set();
        const guardarUsuarios = () => {};
        const cargar = () => estado;
        const pararDescanso = () => {}; const sincronizarPropios = () => {};
        const restaurarChatCoach = () => {}; const cerrarModal = () => {}; const ir = () => {};
        const usuarioActual = () => usuarios.lista[0];
        const programarGuardadoNube = () => {};
        ${bloqueIds}
        ${bloqueGuardar}
        ${app.slice(iniCambiar, finEntrarComo)}
        return { entrarComo, cambiarUsuario, get: () => desbloqueado };
      `)(ls);
      await api.cambiarUsuario('u1', { entrar: true });
      afirmar(api.get() === false, 'cambiarUsuario mismo id desbloqueó sin puerta lista');
      await api.entrarComo('u1');
      afirmar(api.get() === false, 'entrarComo desbloqueó con la puerta bloqueada');
    }
    for (const [pieza, que] of [
      ['const identidadesOk = await cerrarPuertaIdentidades(uid, estado);', 'adoptarPerfilNube descarta el resultado de la puerta'],
      ['if (!await adoptarPerfilNube(uid, perfil, sesion.user))', 'entrarConNube no respeta la puerta'],
      ['await aplicarContenidoNube(uid,', 'aplicarContenidoNube no se espera en sincronización'],
      ['identidadUid !== uid', 'guardar() no comprueba el dueño de la puerta'],
      ['if (await entrarComo(u.id))', 'los llamadores de entrarComo no esperan el resultado'],
      ['if (await entrarComo(nuevoId))', 'crear cuenta saluda sin esperar la puerta'],
    ]) afirmar(app.includes(pieza), que);
    afirmar(!/desbloqueado = true; recuperacionProc\\.ok = false;[^\\n]*\\n\\s*entrarComo\\(id\\);/.test(app),
      'formNuevaClave desbloquea antes de entrarComo');
    return 'entrada nube sin desbloqueo con cuota · heredado conservado · importación con rollback y error de espacio · aplicarContenidoNube espera puerta · guardar exige puerta del activo · entrarComo/cambiar coherentes';
  });

  grupo('Conflictos persistidos en servidor (P0-1 Fase 3)');
  await prueba('fase 3: conflicto guardado en la cuenta, recuperado en otro dispositivo y resolución atómica', async () => {
    // Servidor simulado con la semántica de
    // supabase/esquema-conflictos-sync.sql y el cliente real de nube.js.
    const almacen = new Map([['mientrenamiento:nube:sesion',
      JSON.stringify({ access_token: 'prueba', user: { id: 'u1' } })]]);
    const lsAntes = globalThis.localStorage;
    const fetchAntes = globalThis.fetch;
    globalThis.localStorage = {
      getItem: k => (almacen.has(k) ? almacen.get(k) : null),
      setItem: (k, v) => almacen.set(k, String(v)),
      removeItem: k => almacen.delete(k),
    };
    let datos = { contenido: { historial: ['base', 'B'], actualizado: 'tB' }, revision: 6 };
    let conflictos = [];
    let conSql = true;
    let siguienteId = 1;
    const respuesta = (d, ok = true, status = 200) =>
      ({ ok, status, text: async () => JSON.stringify(d) });
    const sinSql = nombre => respuesta(
      { code: 'PGRST202', message: `Could not find the function public.${nombre} in the schema cache` },
      false, 404);
    globalThis.fetch = async (url, opciones = {}) => {
      const u = String(url);
      const cuerpo = opciones.body ? JSON.parse(opciones.body) : {};
      if (u.includes('/rpc/guardar_conflicto_sync')) {
        if (!conSql) return sinSql('guardar_conflicto_sync');
        let fila = conflictos.find(c => c.clave === cuerpo.p_clave);
        if (!fila) {
          fila = { id: `c${siguienteId++}`, clave: cuerpo.p_clave };
          conflictos.push(fila);
        }
        Object.assign(fila, {
          contenido_local: cuerpo.p_local, contenido_remoto: cuerpo.p_remoto,
          campos: cuerpo.p_campos, revision_remota: cuerpo.p_revision_remota,
          estado: 'pendiente', actualizado: 't',
        });
        return respuesta([{ id: fila.id, estado: fila.estado, actualizado: fila.actualizado }]);
      }
      if (u.includes('/rpc/listar_conflictos_sync')) {
        if (!conSql) return sinSql('listar_conflictos_sync');
        return respuesta(conflictos.filter(c => c.estado === 'pendiente'));
      }
      if (u.includes('/rpc/resolver_conflicto_sync')) {
        if (!conSql) return sinSql('resolver_conflicto_sync');
        const fila = conflictos.find(c => c.id === cuerpo.p_id && c.estado === 'pendiente');
        if (!fila) return respuesta([{ estado: 'sin-conflicto', revision: null, contenido: null }]);
        if ((datos?.revision ?? null) !== fila.revision_remota) {
          return respuesta([{ estado: 'cambio-remoto', revision: datos?.revision ?? null,
            contenido: datos?.contenido ?? null }]);
        }
        const elegido = cuerpo.p_modo === 'remoto' ? fila.contenido_remoto : cuerpo.p_contenido;
        datos = { contenido: elegido, revision: (datos?.revision ?? 0) + 1 };
        conflictos = conflictos.filter(c => c.id !== fila.id);
        return respuesta([{ estado: 'ok', revision: datos.revision, contenido: datos.contenido }]);
      }
      if (u.includes('/rpc/borrar_conflicto_sync')) {
        if (!conSql) return sinSql('borrar_conflicto_sync');
        const antes = conflictos.length;
        conflictos = conflictos.filter(c => c.id !== cuerpo.p_id);
        return respuesta(conflictos.length < antes);
      }
      throw new Error(`petición no declarada en pruebas: ${u}`);
    };
    try {
      const Nube = await import(new URL('../js/nube.js?prueba-conflictos-fase3', import.meta.url));
      const copiaA = { historial: ['base', 'A'], actualizado: 'tA' };
      const copiaB = { historial: ['base', 'B'], actualizado: 'tB' };
      // Guardar dos veces el mismo conflicto no duplica la fila.
      const g1 = await Nube.guardarConflictoNubeServidor({
        clave: 'conflicto:abc', local: copiaA, remoto: copiaB,
        campos: ['historial'], revisionRemota: 6,
      });
      const g2 = await Nube.guardarConflictoNubeServidor({
        clave: 'conflicto:abc', local: copiaA, remoto: copiaB,
        campos: ['historial'], revisionRemota: 6,
      });
      afirmar(g1?.id && g1.id === g2?.id && conflictos.length === 1,
        'reintentar el guardado duplicó el conflicto en el servidor');
      // Otro dispositivo lo recupera entero.
      const lista = await Nube.listarConflictosNubeServidor();
      afirmar(lista.length === 1 && lista[0].local.historial[1] === 'A'
        && lista[0].remoto.historial[1] === 'B' && lista[0].revisionRemota === 6,
        'el conflicto no se recuperó entero en el otro dispositivo');
      // Si la nube cambió desde el aviso, resolver no pisa nada.
      datos = { contenido: { historial: ['base', 'B', 'C'], actualizado: 'tC' }, revision: 7 };
      const cambio = await Nube.resolverConflictoNubeServidor(g1.id, 'local', copiaA);
      afirmar(cambio.estado === 'cambio-remoto' && datos.revision === 7
        && conflictos.length === 1, 'resolver pisó un cambio posterior al aviso');
      // Con la revisión del aviso, elegir la copia A escribe y borra la fila.
      datos = { contenido: copiaB, revision: 6 };
      const ok = await Nube.resolverConflictoNubeServidor(g1.id, 'local', copiaA);
      afirmar(ok.estado === 'ok' && ok.revision === 7
        && datos.contenido.historial[1] === 'A' && conflictos.length === 0,
        'la resolución atómica no escribió la copia elegida o no borró la fila');
      const yaNo = await Nube.resolverConflictoNubeServidor(g1.id, 'local', copiaA);
      afirmar(yaNo.estado === 'sin-conflicto', 'resolver dos veces no se detecta');
      // Sin SQL de la Fase 3: caída segura al conflicto solo local.
      conSql = false;
      afirmar(await Nube.guardarConflictoNubeServidor({
        clave: 'conflicto:xyz', local: copiaA, remoto: copiaB, campos: [], revisionRemota: 7,
      }) === null, 'sin SQL, guardar no cae a solo local');
      afirmar((await Nube.listarConflictosNubeServidor()).length === 0,
        'sin SQL, listar no devuelve vacío');
      afirmar(await Nube.resolverConflictoNubeServidor('c9', 'remoto', null) === null,
        'sin SQL, resolver no cae al camino anterior');
    } finally {
      globalThis.localStorage = lsAntes;
      globalThis.fetch = fetchAntes;
    }

    // Bloque real de app.js: clave determinista y recuperación con el
    // otro lado marcado, sin perder ninguna copia.
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    const ini = app.indexOf('function conflictoNubeDe');
    const fin = app.indexOf('// Copia de la versión que pierde');
    afirmar(ini > 0 && fin > ini, 'no está el bloque de conflicto persistido');
    const almacenApp = new Map();
    const lsApp = {
      getItem: k => almacenApp.get(k) ?? null,
      setItem: (k, v) => almacenApp.set(k, String(v)),
      removeItem: k => almacenApp.delete(k),
    };
    const api = new Function('localStorage', `
      let estado = { historial: ['base', 'B'], actualizado: 'tB' };
      const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
      const clonarJSON = v => JSON.parse(JSON.stringify(v));
      const sinActualizado = d => { const c = { ...d }; delete c.actualizado; return c; };
      const mismoContenido = (a, b) => JSON.stringify(sinActualizado(a || {})) === JSON.stringify(sinActualizado(b || {}));
      const CLAVE_NUBE_CONFLICTO = id => 'conflicto:' + id;
      const modoNube = () => true; const haySesionNube = () => true;
      const cuentaNubeActiva = () => true;
      const finalidadAutorizada = () => true;
      const datosLocales = e => ({ ...e });
      const normalizarIdsEstables = async d => d;
      const marcarNubePendiente = () => {};
      async function sha256Hex(t) {
        const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
        return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
      }
      const guardarConflictoNubeServidor = async () => ({ id: 'c1' });
      const listarConflictosNubeServidor = async () => [{
        id: 'c1', clave: 'conflicto:abc',
        local: { historial: ['base', 'A'], actualizado: 'tA' },
        remoto: { historial: ['base', 'B'], actualizado: 'tB' },
        campos: ['historial'], revisionRemota: 6,
      }];
      ${app.slice(ini, fin)}
      return { claveConflictoServidor, recuperarConflictoServidor, conflictoNubeDe };
    `)(lsApp);
    const reg1 = { local: { b: 1, a: 2, actualizado: 'x' }, remoto: { historial: ['B'] } };
    const reg2 = { local: { a: 2, b: 1, actualizado: 'y' }, remoto: { historial: ['B'] } };
    afirmar(await api.claveConflictoServidor(reg1) === await api.claveConflictoServidor(reg2),
      'la clave del conflicto depende del orden de claves o de la marca de tiempo');
    const recuperado = await api.recuperarConflictoServidor('u1');
    afirmar(recuperado?.servidorId === 'c1' && recuperado.recuperado === true
      && recuperado.local.historial[1] === 'A' && recuperado.remoto.historial[1] === 'B',
      'la recuperación en el otro dispositivo no marca el lado ni conserva ambas copias');

    // Integración y SQL: piezas que antes de la Fase 3 no existían.
    for (const [pieza, que] of [
      ['await recuperarConflictoServidor(uid);', 'sincronizar no recupera el conflicto del servidor'],
      ['await persistirConflictoServidor(uid, registroConflicto);', 'detectar conflicto no lo persiste en la cuenta'],
      ['resolverConflictoNubeServidor(', 'resolver no usa la RPC atómica'],
      ['guardarConflictoNubeServidor, listarConflictosNubeServidor', 'app no importa el cliente de conflictos'],
    ]) afirmar(app.includes(pieza), que);
    const sql = leer('supabase/esquema-conflictos-sync.sql');
    for (const [pieza, que] of [
      ['create table if not exists public.conflictos_sync', 'SQL sin tabla de conflictos'],
      ['on delete cascade', 'al borrar la cuenta quedan conflictos huérfanos'],
      ['enable row level security', 'tabla de conflictos sin RLS'],
      ['auth.uid() = usuario', 'RLS no limita a la propia cuenta'],
      ['unique (usuario, clave)', 'guardar el mismo conflicto puede duplicar filas'],
      ['delete from public.conflictos_sync c where c.id = v_conf.id', 'al resolver queda copia extra en el servidor'],
      ['revoke all on public.conflictos_sync from public, anon', 'la tabla queda abierta a anon'],
      ["'cambio-remoto'", 'la RPC no protege contra cambios posteriores al aviso'],
    ]) afirmar(sql.includes(pieza), que);
    afirmar(leer('supabase/esquema.sql').includes('conflictos_sync'),
      'esquema.sql no está alineado con la Fase 3');
    afirmar(leer('js/nube.js').includes('sinConflictosServidor'),
      'nube.js no cae a solo local si falta el SQL');
    return 'guardar idempotente · recuperación entera en otro dispositivo · cambio posterior no se pisa · resolución atómica borra la fila · sin SQL cae a solo local · clave determinista';
  });


  grupo('Resolución de conflicto (captura de Daniel 2026-12-30)');
  await prueba('resolver conflicto salud/consentimiento: ambos sentidos, error con detalle y aviso intacto si falla', async () => {
    // Caso exacto de Daniel: conflicto en salud y consentimiento,
    // «Quedarme con este dispositivo» y respuesta genérica sin causa.
    // Se ejecuta el resolver real de app.js con dependencias simuladas.
    const app = leer('js/app.js').replace(/\r\n/g, '\n');
    const ini = app.indexOf('async function resolverConflictoNube');
    const fin = app.indexOf('// Entra con una sesión de la nube');
    afirmar(ini > 0 && fin > ini, 'no está el resolver de conflicto');
    const bloque = app.slice(ini, fin);
    const copiaLocal = {
      saludSync: '2026-12-30T12:00:00Z',
      saludGoogle: { conectado: true, ultimaSincronizacion: '2026-12-30T12:00:00Z' },
      rgpd: { version: '1.5', fecha: '2026-12-30T12:00:00Z', aceptado: true, finalidades: ['esencial', 'sincronizacion'] },
      historial: ['A'],
    };
    const copiaRemota = {
      saludSync: '2026-12-30T11:00:00Z',
      saludGoogle: { conectado: true, ultimaSincronizacion: '2026-12-30T11:00:00Z' },
      rgpd: { version: '1.5', fecha: '2026-12-29T10:00:00Z', aceptado: true, finalidades: ['esencial', 'sincronizacion'] },
      historial: ['B'],
    };
    const escenario = (opciones = {}) => {
      const conflictoInicial = {
        remoto: copiaRemota, local: copiaLocal, campos: ['saludSync', 'rgpd.fecha'],
        servidorId: 'c1', clave: 'conflicto:abc', revisionRemota: 6,
      };
      const llamadas = { rpc: 0, persistir: 0, aplicar: 0, limpiar: 0, enviar: 0 };
      const api = new Function('opciones', 'conflictoInicial', 'estadoInicial', 'llamadas', `
        let estado = estadoInicial;
        let conflicto = conflictoInicial;
        const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
        const clonarJSON = v => JSON.parse(JSON.stringify(v));
        const sinActualizado = d => { if (!esObjetoPlano(d)) return d; const c = { ...d }; delete c.actualizado; return c; };
        const mismoContenido = (a, b) => JSON.stringify(sinActualizado(a || {})) === JSON.stringify(sinActualizado(b || {}));
        const modoNube = () => true, haySesionNube = () => true, cuentaNubeActiva = () => true;
        const usuarioActual = () => ({ nube: true, id: 'u1' }), usuarioNube = () => ({ id: 'u1' });
        const conflictoNubeDe = () => conflicto;
        const nubeSubiendo = new Map(), nubeLecturaOk = new Set(), conflictosServidorRevisados = new Set();
        const datosLocales = e => ({ ...e });
        const finalidadAutorizada = () => opciones.consentimiento !== false;
        const traducirErrorNube = m => 'Detalle: ' + m;
        const identidadMotivo = 'Sin espacio en este dispositivo.';
        let ultimoErrorConflicto = '';
        const leerDatosNubeSeguro = async () => opciones.lecturaError
          ? { estado: 'error', error: new Error('permission denied for table datos') }
          : { estado: 'ok', contenido: conflictoInicial.remoto, revision: opciones.revisionNube ?? 6 };
        const leerBaseNubeNormalizada = async () => null;
        const fusionarDatos = () => ({ valor: estado, conflictos: ['saludSync', 'rgpd.fecha'] });
        const guardarConflictoNube = (uid, remoto, campos, extra = {}) => { conflicto = { remoto, campos, ...extra }; return conflicto; };
        const persistirConflictoServidor = async (uid, reg) => {
          llamadas.persistir++;
          if (reg) { reg.servidorId = 'c1'; opciones.revisionServidor = reg.revisionRemota; }
          return { id: 'c1' };
        };
        const borrarConflictoNubeServidor = async () => true;
        const marcarNubePendiente = () => {};
        const guardarRespaldoConflicto = () => {};
        const limpiarConflictoNube = () => { llamadas.limpiar++; conflicto = null; };
        const guardarBaseNube = () => {};
        const limpiarNubePendiente = () => {};
        const aplicarContenidoNube = async () => { llamadas.aplicar++; return opciones.aplicarOk !== false; };
        const enviarContenidoNube = async () => {
          llamadas.enviar++;
          if (opciones.enviar === 'error') { ultimoErrorConflicto = 'Detalle: servidor rechaza'; return 'error'; }
          if (opciones.enviar && llamadas.enviar === 1) return opciones.enviar;
          return 'subido';
        };
        const subirDatosNube = async () => 'conflicto';
        const resolverConflictoNubeServidor = async (id, modo, contenido) => {
          llamadas.rpc++;
          if (opciones.rpcError) throw new Error('permission denied for function resolver_conflicto_sync');
          if (opciones.rpcSinConflicto) return { estado: 'sin-conflicto', revision: null, contenido: null };
          if ((opciones.revisionServidor ?? conflictoInicial.revisionRemota) !== (opciones.revisionNube ?? 6)) {
            return { estado: 'cambio-remoto', revision: opciones.revisionNube ?? 7, contenido: conflictoInicial.remoto };
          }
          return { estado: 'ok', revision: 7, contenido: contenido || conflictoInicial.remoto };
        };
        ${bloque}
        return { resolverConflictoNube, get conflicto() { return conflicto; }, get detalle() { return ultimoErrorConflicto; } };
      `)(opciones, conflictoInicial, JSON.parse(JSON.stringify(copiaLocal)), llamadas);
      return { api, llamadas };
    };
    // Ambos sentidos con el caso de Daniel.
    let e = escenario();
    afirmar(await e.api.resolverConflictoNube('local') === 'subido' && !e.api.conflicto,
      'quedarse con este dispositivo no resuelve');
    e = escenario();
    afirmar(await e.api.resolverConflictoNube('remoto') === 'bajado' && !e.api.conflicto,
      'traer los de la nube no resuelve');
    // Error del servidor: detalle en claro y aviso intacto para reintentar.
    e = escenario({ rpcError: true });
    afirmar(await e.api.resolverConflictoNube('local') === 'error'
      && e.api.detalle.includes('permission denied') && e.api.conflicto,
      'el error del servidor se traga sin detalle o se pierde el aviso');
    e = escenario({ lecturaError: true });
    afirmar(await e.api.resolverConflictoNube('local') === 'error'
      && e.api.detalle.includes('permission denied') && e.api.conflicto,
      'el error de lectura se traga sin detalle');
    // Revisión movida con el mismo contenido: se actualiza y resuelve,
    // no devuelve «cambio-remoto» en bucle.
    e = escenario({ revisionNube: 7 });
    afirmar(await e.api.resolverConflictoNube('local') === 'subido' && e.llamadas.persistir === 1,
      'revisión movida con mismo contenido no se resuelve');
    // Servidor resuelve pero aplicar en el dispositivo falla: aviso
    // local conservado y resultado distinto del error genérico.
    e = escenario({ aplicarOk: false });
    afirmar(await e.api.resolverConflictoNube('local') === 'error-aplicar'
      && e.api.conflicto && e.api.detalle.includes('Sin espacio'),
      'aplicar tras resolver borra el aviso o no dice la causa');
    // Camino local sin fila en servidor: enviar falla o choca la
    // revisión; el aviso no se limpia antes del éxito confirmado.
    e = escenario({ rpcSinConflicto: true, enviar: 'error' });
    afirmar(await e.api.resolverConflictoNube('local') === 'error'
      && e.api.conflicto && e.api.detalle.includes('servidor rechaza'),
      'enviar con error limpia el aviso o pierde el detalle');
    e = escenario({ rpcSinConflicto: true, enviar: 'conflicto-revision' });
    afirmar(await e.api.resolverConflictoNube('local') === 'subido' && e.llamadas.enviar === 2,
      'conflicto de revisión al enviar no reintenta con la revisión nueva');
    // Sin consentimiento de sincronización no se sube la copia local.
    e = escenario({ consentimiento: false });
    afirmar(await e.api.resolverConflictoNube('local') === 'sin-consentimiento' && e.llamadas.rpc === 0,
      'se sube la copia local sin consentimiento de sincronización');

    // La fusión ya no declara conflicto por marcas de salud ni por
    // consentimiento equivalente con distinta fecha; sí por
    // finalidades distintas.
    const iniF = app.indexOf('function fusionarConjunto');
    const finF = app.indexOf('// Aplica en el dispositivo');
    afirmar(iniF > 0 && finF > iniF, 'no está el bloque de fusión');
    const fusion = new Function(`
      const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
      const clonarJSON = v => JSON.parse(JSON.stringify(v));
      const mismoJSON = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      const sinActualizado = d => { if (!esObjetoPlano(d)) return d; const c = { ...d }; delete c.actualizado; return c; };
      const vacioJSON = v => v === undefined || v === null || (Array.isArray(v) && !v.length)
        || (esObjetoPlano(v) && !Object.keys(v).length);
      const esPrimitivo = v => v === null || ['string', 'number', 'boolean'].includes(typeof v);
      const claveDeArray = () => null;
      const esPrefijo = () => false;
      const unionJSON = (l, r) => [...l, ...r];
      ${app.slice(iniF, finF)}
      return { fusionarDatos };
    `)();
    const base = { saludSync: '2026-12-29T10:00:00Z',
      saludGoogle: { conectado: true, ultimaSincronizacion: '2026-12-29T10:00:00Z' },
      rgpd: { version: '1.5', fecha: '2026-12-29T10:00:00Z', aceptado: true, finalidades: ['esencial', 'sincronizacion'] } };
    const f = fusion.fusionarDatos(base, copiaLocal, copiaRemota);
    afirmar(!f.conflictos.length && f.valor.saludSync === copiaLocal.saludSync
      && f.valor.rgpd.fecha === copiaLocal.rgpd.fecha,
      `marcas de salud/consentimiento equivalente declaran conflicto: ${f.conflictos}`);
    const remotoSinSync = JSON.parse(JSON.stringify(copiaRemota));
    remotoSinSync.rgpd.finalidades = ['esencial'];
    const f2 = fusion.fusionarDatos(base, copiaLocal, remotoSinSync);
    afirmar(!f2.conflictos.length && f2.valor.rgpd.finalidades.includes('sincronizacion'),
      'la aceptación de consentimiento más reciente no manda entera');
    const remotoOtraVersion = JSON.parse(JSON.stringify(copiaRemota));
    remotoOtraVersion.rgpd.version = '1.6';
    const f3 = fusion.fusionarDatos(base, copiaLocal, remotoOtraVersion);
    afirmar(f3.conflictos.some(c => c.startsWith('rgpd')),
      'consentimiento de otra versión no declara conflicto');

    // Agua: contador, ambos lados suman sus cambios sobre la base.
    const diaAgua = '2027-01-01';
    const fa = fusion.fusionarDatos({ agua: { [diaAgua]: 5 } },
      { agua: { [diaAgua]: 6 } }, { agua: { [diaAgua]: 8 } });
    afirmar(!fa.conflictos.length && fa.valor.agua[diaAgua] === 9,
      `agua 5/6/8 debía dar 9 sin conflicto: ${fa.valor.agua?.[diaAgua]} ${fa.conflictos}`);
    const fb = fusion.fusionarDatos({ agua: { [diaAgua]: 5 } },
      { agua: { [diaAgua]: 4 } }, { agua: { [diaAgua]: 7 } });
    afirmar(!fb.conflictos.length && fb.valor.agua[diaAgua] === 6,
      `agua 5/4/7 debía dar 6 sin conflicto: ${fb.valor.agua?.[diaAgua]} ${fb.conflictos}`);
    const fc = fusion.fusionarDatos(null,
      { agua: { [diaAgua]: 1 } }, { agua: { [diaAgua]: 3 } });
    afirmar(fc.conflictos.some(c => c === `agua.${diaAgua}`),
      'agua sin base debía seguir en conflicto');

    // Interfaz: detalle en el aviso, render siempre y catch.
    afirmar(app.includes('ultimoErrorConflicto ||') && app.includes("r === 'error-aplicar'")
      && app.includes("r === 'sin-consentimiento'"),
      'la interfaz no enseña el detalle ni los resultados nuevos');
    return 'ambos sentidos · error con detalle y aviso intacto · revisión movida resuelve · aplicar fallido conserva aviso · reintento de revisión · sin consentimiento no sube · salud/consentimiento equivalente sin conflicto';
  });

  // ---------- 1+2+3+5. Pantallas pintadas en hijos con límite duro ----------
  if (rapido) {
    grupo('Pantallas');
    omitida('pintar las 91 pantallas por escenario', 'modo --rapido: quítalo para la pasada completa');
  } else {
    const hijos = [];
    for (const escenario of [...ESCENARIOS, 'ia']) {
      hijos.push(await ejecutarHijo(escenario));
    }
    const nombres = {
      vacio: 'vacías, sin ningún dato', nuevo: 'recién creado, solo perfil y programa',
      datos: 'con datos tipo Google Health', veterano: 'veterano con historial largo',
      raros: 'con datos antiguos y raros', extremos: 'con datos extremos aleatorios (semilla fija)',
    };
    for (const h of hijos) {
      if (h.escenario === 'ia') continue;
      grupo('Pantallas');
      await prueba(`las pantallas abren ${nombres[h.escenario] || h.escenario}`, () => {
        afirmar(!h.colgado && !h.errores?.length, h.errores || 'el hijo no devolvió resultado');
        const malas = h.pantallas.filter(p => !p.ok);
        afirmarSin(malas.map(p => `${p.ruta}: ${(p.problemas || []).join('; ')}`),
          `${malas.length} pantalla(s) con problema`);
        const lenta = h.pantallas.reduce((a, p) => (p.ms > (a?.ms || 0) ? p : a), null);
        return `${h.pantallas.length} variantes de ${h.totalRutas} rutas · la más lenta ${lenta.ruta} en ${lenta.ms} ms`;
      });
      grupo('Coach');
      await prueba(`el coach responde ${nombres[h.escenario] || h.escenario}`, () => {
        const malas = (h.coach || []).filter(c => !c.ok);
        afirmarSin(malas.map(c => `«${c.q}»: ${(c.problemas || []).join('; ')}`), 'preguntas sin respuesta buena');
        return `${h.coach.length} preguntas, ninguna colgada`;
      });
    }
    const conDatos = hijos.find(h => h.escenario === 'datos');
    grupo('Flujos completos');
    for (const f of conDatos?.flujos || []) {
      await prueba(f.nombre, () => {
        afirmar(f.ok, (f.problemas || []).join('; '));
        return `${f.ms} ms`;
      });
    }
    if (!conDatos?.flujos?.length) omitida('flujos completos', 'el hijo con datos no los devolvió');
    grupo('Coach · IA simulada');
    const hijoIA = hijos.find(h => h.escenario === 'ia');
    for (const c of hijoIA?.ia || []) {
      await prueba(`IA con ${c.nombre}: nunca se queda «pensando»`, () => {
        afirmar(c.ok, `respuesta inesperada: ${c.detalle}`);
        return `«${String(c.detalle).slice(0, 90)}» en ${c.ms} ms`;
      });
    }
    grupo('Coach · casos dorados y contrato (2.68/2.69)');
    await prueba('cada pregunta va por su vía: nutrición general frecuente en local, resto a la IA', () => {
      const malas = (hijoIA?.dorados || []).filter(d => !d.ok);
      afirmar(hijoIA?.dorados?.length, 'sin casos dorados del router');
      afirmarSin(malas.map(d => `«${d.q}» (${d.via}): ${(d.problemas || []).join('; ')}`),
        'falsos positivos del router local');
      const ia = hijoIA.dorados.filter(d => d.via === 'ia').length;
      const local = hijoIA.dorados.filter(d => d.via === 'local').length;
      return `${hijoIA.dorados.length} casos dorados: ${ia} llegan a la IA (1 petición), ${local} responden en local seguro (0 peticiones), 0 falsos positivos`;
    });
    await prueba('historial del coach limpio: último intercambio y resto plegado', () => {
      const h = hijoIA?.historial;
      afirmar(h, 'sin instantánea de la hoja del coach');
      afirmar(h.plegado, 'la conversación anterior no queda plegada con su conteo');
      afirmar(h.ultimoVisible && h.primeroOculto, 'se ven preguntas antiguas fuera del plegado');
      afirmar(h.nuevaConversacion, 'sin «Nueva conversación» a un toque en la hoja');
      afirmar(h.caracteresVisibles < 1200,
        `presupuesto de hoja superado: ${h.caracteresVisibles} caracteres visibles tras 20 intercambios`);
      return `tras 20 intercambios: ${h.caracteresVisibles} caracteres visibles, resto plegado`;
    });
    await prueba('contrato cliente↔coach-ia: forma de la petición', () => {
      const c = hijoIA?.contrato;
      afirmar(c, 'sin petición registrada a coach-ia');
      afirmar(c.metodo === 'POST' && c.ruta, 'la petición no va por POST a /functions/v1/coach-ia');
      afirmar(c.autorizacion && c.apikey, 'faltan cabeceras de autorización o apikey');
      afirmar(c.mensajes && c.contexto, 'cuerpo sin mensajes {rol,texto} o sin contexto');
      afirmar(c.maxMensajes <= 12, `se envían ${c.maxMensajes} mensajes a la IA; el contexto debe ser el reciente`);
      return 'POST con autorización, mensajes recientes y contexto, como espera la función';
    });
    await prueba('ninguna respuesta del coach enseña rutas internas (2.76)', async () => {
      // Autoprueba con la respuesta exacta de la captura: el detector
      // la caza y el saneado la deja en nombres visibles.
      const captura = 'Para mover una sesión o un día de descanso en tu planificación semanal, ve a **#programa/carta** (Sesión a la carta). Si necesitas revisar la estructura general de tu programa, puedes gestionarlo desde #ajustes/perfil.';
      afirmar(detectarRutasCoach(captura).length === 2,
        `el detector caza ${detectarRutasCoach(captura).length} rutas en la captura y eran 2`);
      const asistente = await import(new URL('./asistente.js', `file://${join(RAIZ, 'js')}/`).href);
      const limpia = asistente.limpiarRutasCoach(captura);
      afirmarSin(detectarRutasCoach(limpia), 'la respuesta de la captura sigue enseñando rutas tras el saneado');
      afirmar(/Entrena → Semana → Sesión a la carta/.test(limpia) && /Perfil → Objetivo y programa/.test(limpia),
        `el saneado no traduce a nombres visibles: «${limpia}»`);
      afirmar(!/\(Sesión a la carta\)/.test(limpia), 'el saneado duplica el nombre entre paréntesis');
      // El mapa que recibe la IA ya no es la lista de rutas.
      const mapa = asistente.mapaDanTalParaIA();
      afirmarSin(detectarRutasCoach(mapa, 'mapa para la IA'), 'el mapa para la IA sigue mandando rutas internas');
      afirmar(/«Entrena → Semana» \(mover, intercambiar o saltar/.test(mapa),
        'el mapa no enseña dónde se mueve una sesión con su nombre visible');
      // Ninguna respuesta local de la base de conocimiento las enseña.
      for (const caso of asistente.CASOS) {
        afirmarSin(detectarRutasCoach(`${caso.respuesta || ''} ${caso.respuestaChat || ''}`, `tema ${caso.id}`),
          'respuesta local con ruta interna');
      }
      // La instrucción a la IA, en cliente y en servidor, lo prohíbe.
      for (const archivo of ['js/llm.js', 'supabase/functions/coach-ia/index.ts']) {
        afirmar(/Nunca escribas rutas internas/.test(leer(archivo)),
          `${archivo} no instruye a la IA a nombrar pantallas visibles`);
      }
      // Y al pintar la burbuja se sanea el historial guardado antiguo.
      afirmar(/limpiarRutasCoach\(m\.texto\)/.test(leer('js/app.js')),
        'la burbuja del coach no sanea el historial guardado');
      return 'captura cazada y traducida · mapa sin rutas · 36 temas locales limpios · instrucción en cliente y servidor';
    });
    await prueba('atrás y adelante coherentes con destino y punto restaurado (2.76, raíces 2.77)', () => {
      // Autoprueba: flecha sin destino en aria-label, secundaria
      // sin vuelta, píldora vieja del coach y píldora con el
      // destino en texto visible (hasta la 2.89) se cazan; la
      // flecha circular sola con hueco pasa (bloque 2). Y el caso
      // de la captura de la 2.77: Recetas con origen real y sin
      // flecha (o solo con adelante) se caza; en entrada directa
      // sin origen no se exige atrás inventado.
      afirmar(detectarVuelta('<a class="atras" href="#nutricion/recetas" aria-label="Volver">‹</a>', 'nutricion/receta/pos_012').length >= 1,
        'la flecha sola sin destino de antes no se caza');
      afirmar(detectarVuelta('<div>sin vuelta</div>', 'ajustes/conexiones').length === 1,
        'la secundaria sin control de vuelta no se caza');
      afirmar(detectarVuelta('<a class="coach-volver" href="#hoy">‹ Volver a donde estabas</a>', 'coach').length === 1,
        'la píldora vieja del coach no se caza');
      afirmar(detectarVuelta('<button class="atras" data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹</span><span class="atras-txt">Recetas</span></button><span class="atras-hueco" aria-hidden="true"></span>', 'nutricion/receta/pos_012').length >= 1,
        'la píldora con destino en texto visible de antes no se caza');
      afirmarSin(detectarVuelta('<button class="atras" data-a="navAtras" aria-label="Volver a Recetas"><span aria-hidden="true">‹</span></button><span class="atras-hueco" aria-hidden="true"></span>', 'nutricion/receta/pos_012'),
        'la flecha circular sola con hueco no pasa el detector');
      afirmar(detectarVuelta('<header class="barra"><h1>Recetas</h1></header>', 'nutricion/recetas', { conOrigen: true }).length === 1,
        'Recetas con origen real y sin flecha (captura de Daniel) no se caza');
      afirmar(detectarVuelta('<button class="atras adelante" data-a="navAdelante" aria-label="Adelante a Receta"><span aria-hidden="true">›</span></button>', 'nutricion/recetas', { conOrigen: true }).length >= 1,
        'Recetas solo con adelante y sin atrás no se caza');
      afirmarSin(detectarVuelta('<header class="barra"><h1>Recetas</h1></header>', 'nutricion/recetas'),
        'en entrada directa sin origen se exige un atrás inventado');
      // Viaje real A→B→atrás→A→adelante→B en el hijo con datos.
      const nav = conDatos?.navegacion;
      afirmar(nav, 'el hijo con datos no devolvió el viaje atrás/adelante');
      afirmarSin(nav.problemas, 'viaje atrás/adelante incoherente');
      // Supervisión permanente: todas las pantallas con origen real.
      afirmar(nav.supervision?.pantallas >= 80,
        `supervisión de navegación solo barre ${nav.supervision?.pantallas} pantallas con origen`);
      afirmarSin(nav.supervision.problemas, 'pantallas con origen sin flecha atrás visible, con texto de destino o con adelante inventado');
      // Toda pantalla secundaria pintada en los escenarios lleva el
      // control único (el barrido ya lo exige pantalla a pantalla).
      const sinVuelta = hijos.flatMap(h => (h.pantallas || [])
        .filter(p => p.pintada && (p.problemas || []).some(x => /vuelta|flecha/.test(x)))
        .map(p => `${h.escenario}/${p.ruta}`));
      afirmarSin(sinVuelta, 'pantallas pintadas sin vuelta clara');
      return `autoprueba caza flecha sin destino en aria-label, sin vuelta, píldoras viejas y raíz sin atrás · supervisión: ${nav.supervision.pantallas} pantallas con origen real, ${nav.supervision.controlesFlecha} controles de flecha contados, excluidas ${nav.supervision.excluidas.length} transitorias · viaje ${nav.pasos.join(' → ')} conservando el punto en ambos sentidos`;
    });
    await prueba('IA sin sesión: aviso claro, no cuelgue', () => {
      const llm = leer('js/llm.js');
      afirmar(/haySesionNube\(\)/.test(llm) && /no está disponible ahora/.test(llm),
        'sin sesión no hay aviso claro');
      return 'sin cuenta responde en local y lo dice';
    });

    grupo('Rutas de detalle y fichas · fase 1 (2.74)');
    await prueba('las 13 rutas con parámetro se pintan con entidades reales (2.74)', () => {
      const c = conDatos?.cobertura;
      afirmar(c, 'el hijo con datos no devolvió la cobertura de rutas de detalle');
      afirmar(c.rutasParametro === 14, `rutas con parámetro ${c.rutasParametro}, se esperaban 14`);
      afirmar(c.despuesPintadas === 14,
        `se pintan ${c.despuesPintadas} de 14 rutas de detalle; detalle: ${c.detalle.join(' · ')}`);
      afirmar(c.variantes >= 21, `variantes de detalle pintadas ${c.variantes}, se esperaban al menos 21`);
      const detalleFallidas = (conDatos.pantallas || []).filter(p => p.detalle && !p.ok);
      afirmarSin(detalleFallidas.map(p => `${p.ruta}: ${(p.problemas || []).join('; ')}`),
        'rutas de detalle con entidad real que no se pintan');
      return `antes ${c.antesPintadas}/13 (${c.antesDetalle.join(', ')}) → después ${c.despuesPintadas}/14 rutas y ${c.variantes} variantes con entidad real (receta de cada origen y propia, cita desde Hoy y Semana, administración en sus 4 secciones, ediciones)`;
    });
    await prueba('barrido estructural de las 220 recetas y los 228 ejercicios (2.74)', () => {
      const f = conDatos?.fichas;
      afirmar(f, 'el hijo con datos no devolvió el barrido de fichas');
      afirmar(f.recetas === 220 && f.recetasPintadas === 220,
        `recetas pintadas ${f.recetasPintadas} de ${f.recetas}`);
      afirmar(f.ejercicios === 228 && f.ejerciciosPintados === 228,
        `ejercicios pintados ${f.ejerciciosPintados} de ${f.ejercicios}`);
      afirmarSin(f.hallazgos, `${f.totalHallazgos} ficha(s) con problema estructural`);
      return `448 fichas pintadas una a una en ${f.ms} ms: ninguna en flex-fila, ningún título duplicado, ninguna etiqueta sin envolver (sin layout real: estructura y CSS, no píxeles)`;
    });

    await prueba('sin textos técnicos en fichas ni pantallas de uso (2.74)', () => {
      // Autoprueba con los bloques de la captura de Daniel.
      const antes = `<div class="tarjeta receta-ficha">
        <p>Clasificación conservadora: «verificada» exige datos compatibles en todos los ingredientes; «desconocida» no se muestra como apta.</p>
        <p class="receta-aviso estimado">Valores estimados: la fuente no declara suficientes cantidades o alimentos. Tómalos como orientación, nunca como un dato exacto.</p>
        <p>Fuente: recetas_210_revisadas.json.</p>
        <p class="receta-fuente">Datos nutricionales: estimados o incompletos a partir de los ingredientes (USDA FoodData Central, CC0 / Open Food Facts, ODbL). Receta adaptada de recetas_210_revisadas.json (CC BY-SA 4.0).</p>
      </div>`;
      afirmar(detectarTextosTecnicos(antes, 'captura').length >= 4,
        'el detector no caza los textos de la captura');
      // Todo lo pintado en los escenarios, salvo el sitio de créditos
      // (Cómo funciona) y la política de privacidad.
      const hallazgos = [];
      for (const h of hijos) {
        for (const pant of h.pantallas || []) {
          if (!pant.texto || pant.ruta === 'ajustes/acerca' || /privacidad/.test(pant.ruta)) continue;
          hallazgos.push(...detectarTextosTecnicos(pant.texto, `${h.escenario} · ${pant.ruta}`));
        }
      }
      afirmarSin([...new Set(hallazgos)], 'textos técnicos visibles');
      // La ficha de suplemento es un modal, no una ruta: se caza en el
      // código que la pinta.
      afirmarSin(detectarTextosTecnicos(leer('js/suplementos-ui.js'), 'ficha de suplemento'),
        'textos técnicos en la ficha de suplemento');
      return 'captura cazada por el detector · pantallas pintadas limpias · créditos solo en Cómo funciona';
    });

    // Textos visibles de todo lo pintado: jerga sin explicar.
    grupo('Textos en español claro');
    await prueba('ninguna pantalla pinta jerga sin explicar', () => {
      const hallazgos = [];
      for (const h of hijos) {
        for (const p of h.pantallas || []) {
          if (!p.texto) continue;
          // La política de privacidad menciona «beta» una vez: cambiar
          // ese texto sin subir su versión es decisión de Daniel
          // (pendiente conocido desde la 2.65), no un fallo nuevo.
          if (p.ruta === 'privacidad' || p.ruta === 'ajustes/privacidad') continue;
          hallazgos.push(...detectarJerga(p.texto, `${h.escenario} · ${p.ruta}`));
        }
      }
      afirmarSin([...new Set(hallazgos)], 'jerga visible');
      return 'Running, coach y Snack permitidos; el resto en español claro';
    });
    await prueba('temas claro y oscuro definidos en el CSS', () => {
      const css = leer('css/estilos.css');
      afirmar(/data-tema=.oscuro.|prefers-color-scheme:\s*dark/.test(css), 'sin tema oscuro');
      afirmar(/--fondo:/.test(css) && /--texto:/.test(css), 'sin variables de tema');
      return 'variables por tema (el render real se comprueba en el móvil)';
    });
    await prueba('tamaño táctil mínimo en botones y celdas', () => {
      const css = leer('css/estilos.css');
      const mins = [...css.matchAll(/min-height:\s*(\d+)px/g)].map(m => Number(m[1]));
      afirmar(mins.some(v => v >= 44), 'ningún min-height de 44 px para tocar cómodo');
      return 'objetivos táctiles de 44 px en el sistema visual';
    });
    await prueba('flechas y controles de paso visibles en claro y oscuro (2.77)', () => {
      const css = leer('css/estilos.css');
      afirmarSin(detectarContrasteFlechas(css), 'flechas que apenas se ven');
      // Autoprueba con el estilo de la captura: fondo casi igual al
      // de pantalla, borde pálido, chevrón tenue y desactivado con
      // opacidad .3 deben cazarse en ambos temas.
      const cssAntes = css
        .replace(/\n\.icono \{[^}]*\}/, '.icono { background: var(--tarjeta2); border: 1px solid var(--borde); color: var(--texto); }')
        .replace(/\n\.icono:disabled \{[^}]*\}/, '.icono:disabled { opacity: .3; }')
        .replace(/\n\.chev \{[^}]*\}/, '.chev { color: var(--tenue); }')
        .replace(/\n\.atras \{[^}]*\}/, '.atras { background: color-mix(in srgb, var(--acento) 8%, var(--tarjeta)); border: 1px solid color-mix(in srgb, var(--acento) 35%, var(--borde)); color: var(--acento); }')
        .replace(/\n\.chip \{[^}]*\}/, '.chip { border: 1px solid var(--borde); background: var(--tarjeta); color: var(--texto); }');
      const cazados = detectarContrasteFlechas(cssAntes);
      afirmar(cazados.length >= 6,
        `el estilo de la captura solo caza ${cazados.length} hallazgos: ${cazados.join(' | ')}`);
      return `contraste calculado en claro y oscuro · el estilo de la captura caza ${cazados.length} hallazgos`;
    });
    await prueba('ninguna tarjeta de Hoy aplasta su texto letra a letra (2.79)', () => {
      const css = leer('css/estilos.css');
      afirmarSin(detectarTextoAplastado(css), 'texto aplastado en Hoy');
      // Autoprueba con el CSS de la 2.78 de la captura: tarjeta en
      // fila, botón flex:none con width:100% heredado y héroe con
      // min-width:0 deben cazarse los tres.
      const cssAntes = css
        .replace(/\.verbo-nutre \{[^}]*\}/, '.verbo-nutre { gap: 10px; }')
        .replace(/\.verbo-registrar \{[^}]*\}/, '.verbo-registrar { flex: none; min-height: 44px; }')
        .replace(/\.hero \.botones \.btn \{[^}]*\}/, '.hero .botones .btn { min-width: 0; }');
      const cazados = detectarTextoAplastado(cssAntes);
      afirmar(cazados.length === 3,
        `el CSS de la captura caza ${cazados.length} hallazgos, se esperaban 3: ${cazados.join(' | ')}`);
      return 'tarjeta Nutre en columna y héroe que envuelve · el CSS de la captura caza 3 hallazgos';
    });
    await prueba('texto legible sobre el héroe y los distintivos en claro y oscuro (2.80)', () => {
      const css = leer('css/estilos.css');
      afirmarSin(detectarContrasteTexto(css), 'texto que no se lee sobre superficies de color');
      // Autoprueba con el CSS de la captura: degradado con extremo
      // turquesa claro, sin blanco pleno en el héroe y distintivos
      // con el color vivo como texto deben cazarse.
      const cssAntes = css
        .replace(/#0d6e7e 100%/, '#42c4c5 100%')
        .replace(/\.hero \.tenue, \.hero small, \.hero h3 \{[^}]*\}/, '')
        .replace(/\.hero \.hero-cuerpo figcaption \{[^}]*\}/, '.hero-cuerpo figcaption { color: rgba(255, 255, 255, .75); }')
        .replace(/--amarillo-texto: #8a5a00;/, '--amarillo-texto: #d99a1f;')
        .replace(/--tenue: #47616e;/, '--tenue: #5c7480;');
      const cazados = detectarContrasteTexto(cssAntes);
      afirmar(cazados.length >= 4,
        `el CSS de la captura solo caza ${cazados.length} hallazgos: ${cazados.join(' | ')}`);
      return `degradado, héroe y distintivos calculados en claro y oscuro · el CSS de la captura caza ${cazados.length} hallazgos`;
    });
    await prueba('ningún icono se ve como texto en pantallas ni modales (2.84)', () => {
      const fuentes = {};
      for (const f of readdirSync(join(RAIZ, 'js')).filter(x => x.endsWith('.js') && x !== 'iconos.js' && x !== 'avatares.js')) {
        fuentes[`js/${f}`] = leer(`js/${f}`);
      }
      afirmarSin(detectarIconosEnCodigo(fuentes), 'nombres de icono interpolados sin ico()');
      // Autoprueba con el código de la captura y sus hermanos: los 9
      // sitios que interpolaban el nombre a pelo deben cazarse.
      const antes = {
        'js/app.js': [
          "<div class=\"logo\">${prs.length ? 'trofeo' : 'musculo'}</div>",
          "<span class=\"ic azul\">${a.supermercado ? 'carrito' : 'comida'}</span>",
          '<div class="visor-sin-foto">${ICONO_PATRON[e.patron] || \'pesas\'}</div>',
        ].join('\n'),
      };
      const cazados = detectarIconosEnCodigo(antes);
      afirmar(cazados.length === 3,
        `el código de la captura caza ${cazados.length} hallazgos, se esperaban 3: ${cazados.join(' | ')}`);
      const htmlAntes = '<div class="centro"><div class="logo">trofeo</div><h2>¡Sesión completada!</h2></div>'
        + '<h2>carrito Arroz integral</h2><span class="ic verde">comida</span>';
      afirmar(detectarIconosComoTexto(htmlAntes, 'modal').length === 3,
        'el HTML de la captura no caza los 3 iconos como texto');
      const htmlBien = '<div class="logo"><svg class="ico-svg" aria-hidden="true"><path d="M8 21h8"/></svg></div>'
        + '<h2>¡Sesión completada!</h2>';
      afirmarSin(detectarIconosComoTexto(htmlBien, 'modal'), 'falso positivo con el trofeo pintado');
      return `código de toda la app sin nombres a pelo · la captura caza 3+3 y el trofeo pintado pasa`;
    });
    grupo('Hoy y aviso de actualización (2.78)');
    await prueba('el aviso no compite con el entrenamiento: puerta única y reaparición', () => {
      const app = leer('js/app.js').replace(/\r\n/g, '\n');
      afirmarSin(detectarAvisoCompite(app), 'aviso compitiendo con el entrenamiento');
      // Antes (2.77): sin puerta, avisarActualizacion pintaba siempre.
      const antes = app.replace(/  if \(avisoActualizacionEnEspera\(\)\) \{[\s\S]*?\n  \}\n/, '');
      afirmar(antes !== app, 'no se pudo reconstruir el aviso de antes');
      const cazados = detectarAvisoCompite(antes);
      afirmar(cazados.length >= 1, 'el detector no caza el aviso sin puerta de la 2.77');
      return `puerta única antes de pintar · el código de antes caza ${cazados.length} hallazgo(s)`;
    });
    await prueba('el aviso llega por todas las vías: primer plano, temporizador, manual y service worker (2.82)', () => {
      const app = leer('js/app.js').replace(/\r\n/g, '\n');
      afirmarSin(detectarAvisoNoLlega(app), 'vías de llegada del aviso de actualización');
      // Antes (2.81): sin primer plano, sin fresco, sin temporizador,
      // sin registration.update() y sin freno deben cazarse.
      const antes = app
        .replace('    revisarAvisoActualizacion();\n    comprobarActualizaciones().catch(() => {});',
          '    revisarAvisoActualizacion();')
        .replace('obtenerManifiestoVersiones(true)', 'obtenerManifiestoVersiones()')
        .replace('const url = fresco ? `${MANIFEST_URL}?t=${Date.now()}` : MANIFEST_URL;',
          'const url = MANIFEST_URL;')
        .replace(/const temporizadorVersiones = setInterval\([\s\S]*?temporizadorVersiones\?\.\unref\?\.\(\);/, '')
        .replace('try { await regSW?.update(); }', 'try { }')
        .replaceAll('COMPROBACION_MINIMA', 'COMPROBACION_INTERVALO')
        .replaceAll('_ultimoIntento', '_sinFreno');
      afirmar(antes !== app, 'no se pudo reconstruir el aviso que no llegaba');
      const cazados = detectarAvisoNoLlega(antes);
      afirmar(cazados.length >= 5,
        `el código de antes solo caza ${cazados.length} hallazgos: ${cazados.join(' | ')}`);
      return `primer plano con freno, temporizador 6 h, manual fresco y SW · el código de antes caza ${cazados.length} hallazgos`;
    });
    grupo('Ciencia en claro (2.75)');
    await prueba('toda pieza tiene fuente, enlace, fecha, evidencia y categoría', async () => {
      const { PIEZAS_CIENCIA, CATEGORIAS_CIENCIA, htmlCienciaEnClaro, htmlPiezaCiencia } = await import('../js/ciencia.js');
      afirmar(PIEZAS_CIENCIA.length >= 8, `solo ${PIEZAS_CIENCIA.length} piezas`);
      const cats = new Set(CATEGORIAS_CIENCIA.map(([k]) => k));
      const ids = new Set();
      for (const p of PIEZAS_CIENCIA) {
        afirmar(!ids.has(p.id), `id repetido ${p.id}`); ids.add(p.id);
        afirmar(cats.has(p.categoria), `${p.id}: categoría desconocida ${p.categoria}`);
        afirmar(p.titulo && p.resumen && p.encontrado && p.significa && p.matiz, `${p.id}: falta texto`);
        afirmar(['Alta', 'Media-alta', 'Media', 'Baja'].includes(p.evidencia) && p.evidenciaTxt, `${p.id}: evidencia sin nivel claro`);
        afirmar(/^\d{4}-\d{2}-\d{2}$/.test(p.fecha), `${p.id}: fecha mala ${p.fecha}`);
        afirmar(p.fuente?.autores && p.fuente?.titulo && p.fuente?.revista && /^\d+$/.test(p.fuente?.pmid || ''), `${p.id}: fuente incompleta`);
        afirmar(p.dantal?.ruta || p.noViable, `${p.id}: ni alimenta un módulo ni dice por qué no`);
        const html = htmlPiezaCiencia(p.id);
        afirmar(html.includes(`pubmed.ncbi.nlm.nih.gov/${p.fuente.pmid}/`), `${p.id}: sin enlace a la fuente`);
        afirmarSin(detectarJerga(html.replace(/<[^>]+>/g, ' '), p.id), 'jerga en pieza');
        afirmarSin(detectarTextosTecnicos(html, p.id), 'textos técnicos en pieza');
      }
      // Acceso universal: la lista sin filtro enseña el total y cada
      // categoría filtra sin esconder piezas de otra.
      const lista = htmlCienciaEnClaro({});
      for (const p of PIEZAS_CIENCIA) afirmar(lista.includes(`#ciencia/${p.id}`), `${p.id} no sale en la lista completa`);
      for (const [k] of CATEGORIAS_CIENCIA) {
        const filtrada = htmlCienciaEnClaro({ categoria: k });
        for (const p of PIEZAS_CIENCIA) {
          afirmar(filtrada.includes(`#ciencia/${p.id}`) === (p.categoria === k), `filtro ${k} mal con ${p.id}`);
        }
      }
      afirmar(htmlCienciaEnClaro({ q: 'creatina' }).includes('#ciencia/creatina'), 'el buscador no encuentra creatina');
      return `${PIEZAS_CIENCIA.length} piezas verificadas con fuente enlazada; lista completa y filtros cuadran`;
    });
    await prueba('el coach sabe qué es Ciencia en claro y lleva a ella', async () => {
      const { CASOS } = await import('../js/asistente.js');
      const caso = CASOS.find(c => c.id === 'ciencia_en_claro');
      afirmar(caso, 'sin tema del coach para Ciencia en claro');
      afirmar(caso.enlaces.some(e => e.ruta === 'ciencia'), 'el tema no enlaza a la sección');
      return 'tema del coach con enlace a #ciencia';
    });
    grupo('Rendimiento');
    await prueba('con historial largo ninguna pantalla tarda demasiado', () => {
      const vet = hijos.find(h => h.escenario === 'veterano');
      afirmar(vet?.pantallas?.length, 'sin datos del escenario veterano');
      const lenta = vet.pantallas.reduce((a, p) => (p.ms > (a?.ms || 0) ? p : a), null);
      afirmar(lenta.ms < 2000, `${lenta.ruta} tarda ${lenta.ms} ms pintando con historial largo`);
      return `la más lenta: ${lenta.ruta} en ${lenta.ms} ms (300 sesiones, 365 días de actividad)`;
    });
  }

  // ---------- Informe ----------
  const pasan = resultados.filter(r => r.estado === 'pasa');
  const fallan = resultados.filter(r => r.estado === 'falla');
  const omitidas = resultados.filter(r => r.estado === 'omitida');
  console.log('');
  let ultimoGrupo = '';
  for (const r of resultados) {
    if (r.grupo !== ultimoGrupo) { console.log(`\n${r.grupo}`); ultimoGrupo = r.grupo; }
    const marca = r.estado === 'pasa' ? '✓' : r.estado === 'falla' ? '✗' : '–';
    console.log(`  ${marca} ${r.nombre}${r.detalle ? `\n      ${r.detalle}` : ''}`);
  }
  console.log('\n================================================');
  console.log(`Total: ${resultados.length} pruebas · pasan ${pasan.length} · fallan ${fallan.length} · omitidas ${omitidas.length} · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log('Errores históricos (regresión): sombreado de Evoluciona, tabla de');
  console.log('620 px, coach sin límite y «fartlek» visible quedan cazados por la');
  console.log('autoprueba: si volvieran, esta herramienta fallaría antes que Daniel.');
  console.log('Registro de regresiones por clase (fase 1):');
  for (const r of REGISTRO_REGRESIONES) {
    console.log(`  · [${r.estado}] ${r.clase}`);
    console.log(`      origen: ${r.origen}`);
    console.log(r.comprobacion
      ? `      la caza: «${r.comprobacion}»${r.extra ? ` + «${r.extra}»` : ''}`
      : '      la caza: ninguna comprobación automática en Node');
    if (r.hueco) console.log(`      hueco: ${r.hueco}`);
  }
  console.log('Huecos sin móvil/navegador real (no fingidos): deslizar con el dedo,');
  console.log('teclado abierto, micrófono y su permiso, temporizador sobre la serie,');
  console.log('temas renderizados, PWA instalada y la IA real con la sesión de Daniel.');
  if (fallan.length) {
    const porGrupo = {};
    for (const r of fallan) porGrupo[r.grupo] = (porGrupo[r.grupo] || 0) + 1;
    console.log(`\nFallos por causa: ${Object.entries(porGrupo).map(([g, n]) => `${g}: ${n}`).join(' · ')}`);
    console.log(`${fallan.length} fallo(s): en el móvil se vería lo que dice cada ✗.`);
    process.exit(1);
  }
  console.log('\nTodo pasa. En el móvil queda la comprobación con el dedo y la IA real.');
  process.exit(0);
}

if (process.argv[2] === '--hijo') {
  hijo(process.argv[3] || 'datos').catch(e => {
    process.stdout.write(`\n__RESULTADO__${JSON.stringify({ escenario: process.argv[3], errores: [e.message] })}\n`,
      () => process.exit(0));
  });
} else {
  principal().catch(e => { console.error('La herramienta ha fallado:', e); process.exit(1); });
}
