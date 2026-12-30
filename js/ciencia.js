// «Entender tu sesión»: ciencia y método.
// Explica por qué cada sesión está montada como está y enlaza los estudios que lo respaldan.
// Todo el texto es divulgativo; las referencias apuntan a PubMed (revisión por pares).
import { porId } from './ejercicios.js';
import { OBJETIVOS, METODOS, fase, duracionEstimada } from './generador.js';
import { ico, icoDe } from './iconos.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------------------------------------------------------------------
// Estudios citados (autor, título, revista, año y PMID verificado).
// ---------------------------------------------------------------------
export const ESTUDIOS = {
  orden: { autores: 'Simão R, de Salles BF, et al.', titulo: 'Exercise order in resistance training', revista: 'Sports Medicine', anio: 2012, pmid: '22292516' },
  orden2: { autores: 'Simão R, Farinatti Pde T, et al.', titulo: 'Influence of exercise order on the number of repetitions performed and perceived exertion during resistance exercises', revista: 'Journal of Strength and Conditioning Research', anio: 2005, pmid: '15705026' },
  secuencia: { autores: 'Cormier P, Freitas TT, et al.', titulo: 'Within Session Exercise Sequencing During Programming for Complex Training', revista: 'Sports Medicine', anio: 2022, pmid: '35816233' },
  aislamiento: { autores: 'Mannarino P, Matta T, et al.', titulo: 'Single-Joint Exercise Results in Higher Hypertrophy of Elbow Flexors Than Multijoint Exercise', revista: 'Journal of Strength and Conditioning Research', anio: 2021, pmid: '31268995' },
  interferencia: { autores: 'Eddens L, van Someren K, et al.', titulo: 'The Role of Intra-Session Exercise Sequence in the Interference Effect: A Systematic Review with Meta-Analysis', revista: 'Sports Medicine', anio: 2018, pmid: '28917030' },
  tiempoEficiente: { autores: 'Iversen VM, Norum M, et al.', titulo: 'No Time to Lift? Designing Time-Efficient Training Programs for Strength and Hypertrophy: A Narrative Review', revista: 'Sports Medicine', anio: 2021, pmid: '34125411' },
  descansoLargo: { autores: 'Schoenfeld BJ, Pope ZK, et al.', titulo: 'Longer Interset Rest Periods Enhance Muscle Strength and Hypertrophy in Resistance-Trained Men', revista: 'Journal of Strength and Conditioning Research', anio: 2016, pmid: '26605807' },
  descansoFuerza: { autores: 'Grgic J, Schoenfeld BJ, et al.', titulo: 'Effects of Rest Interval Duration in Resistance Training on Measures of Muscular Strength: A Systematic Review', revista: 'Sports Medicine', anio: 2018, pmid: '28933024' },
  descansoRevision: { autores: 'de Salles BF, Simão R, et al.', titulo: 'Rest interval between sets in strength training', revista: 'Sports Medicine', anio: 2009, pmid: '19691365' },
  calentamiento: { autores: 'McGowan CJ, Pyne DB, et al.', titulo: 'Warm-Up Strategies for Sport and Exercise: Mechanisms and Applications', revista: 'Sports Medicine', anio: 2015, pmid: '26400696' },
  calentamientoMeta: { autores: 'Fradkin AJ, Zazryn TR, Smoliga JM', titulo: 'Effects of warming-up on physical performance: a systematic review with meta-analysis', revista: 'Journal of Strength and Conditioning Research', anio: 2010, pmid: '19996770' },
  falloHipertrofia: { autores: 'Refalo MC, Helms ER, et al.', titulo: 'Influence of Resistance Training Proximity-to-Failure on Skeletal Muscle Hypertrophy: A Systematic Review with Meta-analysis', revista: 'Sports Medicine', anio: 2023, pmid: '36334240' },
  falloDosis: { autores: 'Robinson ZP, Pelland JC, et al.', titulo: 'Exploring the Dose-Response Relationship Between Estimated Resistance Training Proximity to Failure, Strength Gain, and Muscle Hypertrophy: A Series of Meta-Regressions', revista: 'Sports Medicine', anio: 2024, pmid: '38970765' },
  falloFuerza: { autores: 'Grgic J, Schoenfeld BJ, et al.', titulo: 'Effects of resistance training performed to repetition failure or non-failure on muscular strength and hypertrophy: A systematic review and meta-analysis', revista: 'Journal of Sport and Health Science', anio: 2022, pmid: '33497853' },
  rir: { autores: 'Zourdos MC, Jo E, et al.', titulo: 'Novel Resistance Training-Specific Rating of Perceived Exertion Scale Measuring Repetitions in Reserve', revista: 'Journal of Strength and Conditioning Research', anio: 2016, pmid: '26049792' },
  tecnica: { autores: 'Androulakis Korakakis P, Wolf M, et al.', titulo: 'Optimizing Resistance Training Technique to Maximize Muscle Hypertrophy: A Narrative Review', revista: 'Journal of Functional Morphology and Kinesiology', anio: 2023, pmid: '38249086' },
  volumen: { autores: 'Schoenfeld BJ, Ogborn D, Krieger JW', titulo: 'Dose-response relationship between weekly resistance training volume and increases in muscle mass: A systematic review and meta-analysis', revista: 'Journal of Sports Sciences', anio: 2017, pmid: '27433992' },
  frecuencia: { autores: 'Schoenfeld BJ, Grgic J, Krieger J', titulo: 'How many times per week should a muscle be trained to maximize muscle hypertrophy? A systematic review and meta-analysis', revista: 'Journal of Sports Sciences', anio: 2019, pmid: '30558493' },
  sobrecarga: { autores: 'Plotkin D, Coleman M, et al.', titulo: 'Progressive overload without progressing load? The effects of load or repetition progression on muscular adaptations', revista: 'PeerJ', anio: 2022, pmid: '36199287' },
  periodizacion: { autores: 'Moesgaard L, Beck MM, et al.', titulo: 'Effects of Periodization on Strength and Muscle Hypertrophy in Volume-Equated Resistance Training Programs: A Systematic Review and Meta-analysis', revista: 'Sports Medicine', anio: 2022, pmid: '35044672' },
  descarga: { autores: 'Bosquet L, Montpetit J, et al.', titulo: 'Effects of tapering on performance: a meta-analysis', revista: 'Medicine & Science in Sports & Exercise', anio: 2007, pmid: '17762369' },
  recuperacion: { autores: 'Vann CG, Haun CT, et al.', titulo: 'Molecular Differences in Skeletal Muscle After 1 Week of Active vs. Passive Recovery From High-Volume Resistance Training', revista: 'Journal of Strength and Conditioning Research', anio: 2021, pmid: '34138821' },
  sintesis: { autores: 'Damas F, Phillips S, et al.', titulo: 'A review of resistance training-induced changes in skeletal muscle protein synthesis and their contribution to hypertrophy', revista: 'Sports Medicine', anio: 2015, pmid: '25739559' },
  mecanismos: { autores: 'Schoenfeld BJ', titulo: 'The mechanisms of muscle hypertrophy and their application to resistance training', revista: 'Journal of Strength and Conditioning Research', anio: 2010, pmid: '20847704' },
  proteina: { autores: 'Morton RW, Murphy KT, et al.', titulo: 'A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults', revista: 'British Journal of Sports Medicine', anio: 2018, pmid: '28698222' },
  sueno: { autores: 'Craven J, McCartney D, et al.', titulo: 'Effects of Acute Sleep Loss on Physical Performance: A Systematic and Meta-Analytical Review', revista: 'Sports Medicine', anio: 2022, pmid: '35708888' },
};

const urlEstudio = pmid => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;

// Cita corta dentro del texto: [Autor Año] enlazando a PubMed.
const cita = clave => {
  const e = ESTUDIOS[clave];
  if (!e) return '';
  const partes = ((e.autores.split(',')[0] || '').trim()).split(/\s+/).filter(Boolean);
  // Apellidos con partícula (de Salles, van Someren…) incluyen la segunda palabra.
  const autor = partes[0] && partes[0][0] === partes[0][0].toLowerCase() && partes[1] ? `${partes[0]} ${partes[1]}` : (partes[0] || '');
  return `<a class="cita" href="${urlEstudio(e.pmid)}" target="_blank" rel="noopener noreferrer"
    title="${esc(e.autores)} — ${esc(e.titulo)} (${esc(e.revista)}, ${e.anio})">${esc(autor)} ${e.anio}</a>`;
};
const citas = (...claves) => `<div class="citas"><span class="citas-lbl">${ico('microscopio')} Estudios:</span>${claves.map(cita).join('')}</div>`;

// Estudios agrupados por tema para la sección final de referencias.
const TEMAS_ESTUDIOS = [
  { tema: 'Orden y organización de la sesión', claves: ['orden', 'orden2', 'secuencia', 'aislamiento', 'interferencia', 'tiempoEficiente'] },
  { tema: 'Descansos entre series', claves: ['descansoLargo', 'descansoFuerza', 'descansoRevision'] },
  { tema: 'Calentamiento', claves: ['calentamiento', 'calentamientoMeta'] },
  { tema: 'Esfuerzo, fallo y técnica', claves: ['falloHipertrofia', 'falloDosis', 'falloFuerza', 'rir', 'tecnica'] },
  { tema: 'Volumen, frecuencia y progresión', claves: ['volumen', 'frecuencia', 'sobrecarga'] },
  { tema: 'Periodización y descarga', claves: ['periodizacion', 'descarga'] },
  { tema: 'Recuperación, proteína y sueño', claves: ['recuperacion', 'sintesis', 'mecanismos', 'proteina', 'sueno'] },
];

const listaEstudios = () => TEMAS_ESTUDIOS.map(g => `
  <h3>${esc(g.tema)}</h3>
  <div class="estudios">${g.claves.filter(k => ESTUDIOS[k]).map(k => {
    const e = ESTUDIOS[k];
    return `<a class="estudio" href="${urlEstudio(e.pmid)}" target="_blank" rel="noopener noreferrer">
      <span class="estudio-ic">${ico('documento')}</span>
      <span class="estudio-t"><b>${esc(e.autores)}</b> — ${esc(e.titulo)}. <i>${esc(e.revista)}</i>, ${e.anio}. <small>Ver en PubMed · PMID ${e.pmid} ›</small></span>
    </a>`;
  }).join('')}</div>`).join('');

// ---------------------------------------------------------------------
// Datos derivados de la sesión concreta.
// ---------------------------------------------------------------------
const tipoEj = e => e.metodo === 'tabata' ? 'Tabata (intervalos)' : porId[e.id]?.compuesto ? 'Compuesto' : porId[e.id]?.patron === 'core' ? 'Abdomen y tronco' : 'Aislamiento';

// Nº de series: en el programa es un número; en una sesión en curso es la lista de series.
const nSeries = e => Array.isArray(e.series) ? e.series.length : (e.series || 0);

function objetivoLocal(e) {
  if (e.metodo === 'tabata') return '8 × 20 s / 10 s';
  if (e.tipo === 'tiempo') return `${e.repsMin || nSeries(e)} s`;
  if (e.repsMin == null && e.repsMax == null) return `${nSeries(e) || '?'} series`;
  const r = e.repsMin === e.repsMax ? `${e.repsMin}` : `${e.repsMin}–${e.repsMax}`;
  return `${r} reps${e.metodo === 'dropset' ? '  + serie descendente' : ''}`;
}

const textosFase = {
  'Base: más repeticiones': 'toca más trabajo total: repeticiones algo más altas y descansos un poco más cortos. Es la fase para construir una base sólida.',
  'Más carga': 'sube la carga y baja un poco las repeticiones. Es la fase donde más fuerza se gana.',
  'Rendimiento máximo': 'menos repeticiones, más descanso y la carga más alta. Aquí exprimes el rendimiento al máximo.',
};

function notaFase(f) {
  if (!f) return '';
  const extra = f.descarga
    ? ' Esta semana es <b>suave a propósito</b>: el programa quita una serie a cada ejercicio para quitarte la fatiga acumulada y volver más fuerte.'
    : '';
  return `<div class="ciencia-nota"><b>Estás en la fase «${esc(f.nombre)}» (semana ${f.semana}).</b> ${textosFase[f.nombre] || ''}${extra}</div>`;
}

// ---------------------------------------------------------------------
// Contenido de la página.
// ---------------------------------------------------------------------
/**
 * HTML de «Entender tu sesión» para una sesión concreta.
 * @param {{nombre:string, ejercicios:Array}} sesion  Ejercicios ya prescritos (con series, metodo, tipo, descanso…).
 * @param {object} perfil  Perfil del usuario (objetivo, nivel…).
 * @param {number|null} semana  Semana del ciclo (null en sesiones propias).
 */
export function htmlCiencia(sesion, perfil = {}, semana = null) {
  const objetivo = OBJETIVOS[perfil.objetivo] || OBJETIVOS.musculo;
  const ejs = (sesion.ejercicios || []).filter(e => porId[e.id] || e.id);
  const f = semana ? fase(semana) : null;
  const totalSeries = ejs.reduce((t, e) => t + nSeries(e), 0);
  const duracion = duracionEstimada(ejs.map(e => ({ ...e, series: nSeries(e) })));
  const descansos = ejs.filter(e => e.metodo !== 'tabata' && e.descanso != null).map(e => e.descanso);
  const dMin = descansos.length ? Math.min(...descansos) : 0;
  const dMax = descansos.length ? Math.max(...descansos) : 0;
  const hayCore = ejs.some(e => porId[e.id]?.patron === 'core');
  const hayFinal = ejs.some(e => e.final || e.metodo === 'tabata');
  const conFoco = ejs.some(e => e.foco);
  const metodos = [...new Set(ejs.map(e => e.metodo).filter(m => m && m !== 'normal'))];

  const textoMetodos = metodos.length
    ? metodos.map(m => `<b>${esc(METODOS[m]?.nombre || m)}</b> (${esc(METODOS[m]?.desc || '')})`).join(', ')
    : '<b>series rectas</b> (misma carga en todas las series de trabajo)';

  const filaEj = (e, idx) => {
    const ej = porId[e.id] || {};
    const desc = e.metodo === 'tabata' ? '' : (e.descanso != null ? ` · descanso ${e.descanso} s` : '');
    return `<li>
      <span class="cn">${idx + 1}</span>
      <span class="ct"><b>${esc(ej.nombre || e.id)}</b><small>${tipoEj(e)} · ${nSeries(e) || '?'} × ${objetivoLocal(e)}${desc}</small></span>
      ${e.foco ? '<span class="chip-mini">foco</span>' : ''}
    </li>`;
  };

  return `
  <div class="hero ciencia-hero">
    <p class="eyebrow">${ico('microscopio')} Ciencia y método</p>
    <h2>Entender tu sesión</h2>
    <p>Por qué «${esc(sesion.nombre)}» está montada así: el orden, los descansos, el calentamiento y cómo ajustar el esfuerzo y la recuperación, con la investigación que lo respalda.</p>
    <div class="badges">
      <span class="badge">${icoDe(objetivo.icono)} ${esc(objetivo.nombre)}</span>
      ${f ? `<span class="badge">Semana ${f.semana} · ${esc(f.nombre)}${f.descarga ? ' (semana suave)' : ''}</span>` : ''}
      <span class="badge">${totalSeries} series</span>
      <span class="badge">${ico('reloj')} ~${duracion} min</span>
      <span class="badge">${ejs.length} ejercicios</span>
    </div>
  </div>

  <nav class="ciencia-indice">
    ${[['c-organiza', 'puzzle', 'Cómo se organiza'], ['c-orden', 'grafico', 'El orden'], ['c-descansos', 'reloj', 'Descansos'],
      ['c-calentamiento', 'fuego', 'Calentamiento'], ['c-esfuerzo', 'objetivo', 'Esfuerzo'], ['c-recuperacion', 'luna', 'Recuperación'],
      ['c-estudios', 'microscopio', 'Estudios']]
      .map(([id, ic, t]) => `<button class="chip" data-a="cienciaIr" data-sec="${id}">${icoDe(ic)} ${t}</button>`).join('')}
  </nav>

  <section id="c-organiza" class="tarjeta ciencia-sec">
    <h2>${ico('puzzle')} Cómo se organiza tu sesión</h2>
    <p>Una sesión eficaz no es una lista de ejercicios al azar: es una <b>secuencia</b> pensada para que hagas lo más importante cuando estás más fresco. La tuya sigue este esqueleto:</p>
    <ol class="ciencia-flujo">
      <li><b>Calentamiento</b><small>Unos 5 minutos generales y series de aproximación con poco peso en el primer ejercicio.</small></li>
      <li><b>Bloque principal</b><small>Ejercicios compuestos (mueven varios músculos a la vez) con la carga más exigente.</small></li>
      <li><b>Accesorios</b><small>Ejercicios de aislamiento para terminar de trabajar cada músculo.</small></li>
      ${hayCore ? '<li><b>Abdomen y tronco</b><small>Estabilidad al final, cuando ya no necesitas la máxima concentración.</small></li>' : ''}
      ${hayFinal ? '<li><b>Final intenso metabólico</b><small>Bloque tipo Tabata para subir el gasto calórico y fatigar la zona por completo.</small></li>' : ''}
      <li><b>Vuelta a la calma</b><small>Estiramientos suaves y respiración para bajar pulsaciones.</small></li>
    </ol>
    <h3>El orden real de hoy</h3>
    <ol class="ciencia-lista">${ejs.map(filaEj).join('')}</ol>
    ${citas('tiempoEficiente', 'secuencia')}
  </section>

  <section id="c-orden" class="tarjeta ciencia-sec">
    <h2>${ico('grafico')} El orden de los ejercicios</h2>
    <p>Regla de oro: <b>lo más exigente, primero</b>. Los ejercicios que mueven más músculo y más peso (sentadilla, press, remo, peso muerto…) se hacen al principio, cuando el sistema nervioso está fresco y la técnica es más fiable. Si los dejaras para el final, harías menos repeticiones y con peor forma.</p>
    <div class="ciencia-mini">
      <div><b>1º Compuestos</b><span>Máxima carga y coordinación</span></div>
      <div><b>2º Aislamiento</b><span>Completar el músculo con menos fatiga</span></div>
      <div><b>3º Abdomen y tronco y final intenso</b><span>Cerrar la sesión sin comprometer lo importante</span></div>
    </div>
    <h3>La pirámide ascendente</h3>
    <p>«Pirámide ascendente» significa <b>empezar ligero y subir</b>: haces una o dos series de aproximación con poco peso y, en las series de trabajo, cada una pesa un poco más y tiene menos repeticiones. Así calientas el movimiento, acumulas volumen con buena técnica y llegas a las series pesadas sin arriesgar.</p>
    <p>Los métodos que usa esta sesión: ${textoMetodos}.</p>
    ${conFoco ? '<p>Los ejercicios marcados como <span class="chip-mini">foco</span> van primero a propósito: son los músculos que has decidido priorizar y merecen tu mejor energía.</p>' : ''}
    <p class="tenue">Los ejercicios de aislamiento no son «de relleno»: cuando se añaden al final de la sesión también aumentan el tamaño del músculo, y ahí es donde es más seguro acercarse al fallo.</p>
    ${citas('orden', 'orden2', 'secuencia', 'aislamiento', 'interferencia')}
  </section>

  <section id="c-descansos" class="tarjeta ciencia-sec">
    <h2>${ico('reloj')} Descansos que ayudan a tu sesión</h2>
    <p>Entre serie y serie el músculo recarga su «combustible» inmediato (la fosfocreatina). Si descansas demasiado poco, llegas a la siguiente serie más cansado, haces menos repeticiones y mueves menos peso. Si descansas bien, mantienes la calidad y acumulas más trabajo útil.</p>
    <div class="ciencia-tabla">
      <div><span>Fuerza máxima</span><b>2–3 min</b></div>
      <div><span>Ganar músculo</span><b>1,5–2 min</b></div>
      <div><span>Tonificar / perder grasa</span><b>45–60 s</b></div>
      <div><span>Aislamiento</span><b>algo menos que los compuestos</b></div>
      <div><span>Bloque metabólico / Tabata</span><b>20–30 s</b></div>
    </div>
    <p>${descansos.length ? `En tu sesión los descansos van de <b>${dMin} s</b> a <b>${dMax} s</b>, calculados` : 'Los descansos de tu sesión están calculados'} para tu objetivo (<b>${esc(objetivo.nombre)}</b>): ${esc(objetivo.desc)} Los compuestos descansan más que los accesorios, porque mueven más carga y cansan más.</p>
    <p class="tenue">Puedes cambiar el descanso de cada ejercicio desde la pantalla de la sesión; el botón «sugerido» lo devuelve al valor recomendado.</p>
    ${citas('descansoLargo', 'descansoFuerza', 'descansoRevision')}
  </section>

  <section id="c-calentamiento" class="tarjeta ciencia-sec">
    <h2>${ico('fuego')} Por qué empezar con el calentamiento</h2>
    <p>Calentar no es perder el tiempo: sube la temperatura del músculo, mejora la velocidad de conducción nerviosa, aumenta el flujo de sangre y prepara articulaciones y tendones. El resultado es que rindes más y te lesionas menos.</p>
    <ol class="ciencia-flujo">
      <li><b>Calentamiento general (3–5 min)</b><small>Cinta, bici o elíptica suave, o movilidad articular. Objetivo: entrar en calor y subir las pulsaciones.</small></li>
      <li><b>Series de aproximación</b><small>1–2 series ligeras del primer ejercicio (sobre el 40–60 % de tu peso de trabajo) para ensayar el patrón sin fatigarte.</small></li>
    </ol>
    <p class="tenue">La duración estimada de tus sesiones (~${duracion} min) ya incluye unos 5 minutos de calentamiento.</p>
    ${citas('calentamiento', 'calentamientoMeta')}
  </section>

  <section id="c-esfuerzo" class="tarjeta ciencia-sec">
    <h2>${ico('objetivo')} Ajusta el esfuerzo: cuánto apretar</h2>
    <p>La clave no es llegar siempre al fallo, sino <b>quedarte cerca</b>. Se mide en «repeticiones en reserva» (RIR): si haces 10 repeticiones y crees que podrías haber hecho 2 más, has trabajado a RIR 2.</p>
    <ul class="ciencia-puntos">
      <li><b>Compuestos: RIR 2–3.</b> Deja margen para no romper la técnica ni acumular fatiga de más.</li>
      <li><b>Aislamiento: RIR 1–2.</b> En la última serie puedes acercarte más al fallo; es seguro y estimula bien el músculo.</li>
      <li><b>Final intenso / Tabata (intervalos cortos): al máximo</b> dentro del tiempo, sin perder la forma.</li>
    </ul>
    <p>La investigación es clara: entrenar cerca del fallo estimula el músculo de forma parecida a ir al fallo, pero ir al fallo añade mucha más fatiga que luego hay que recuperar. Por eso el programa reserva el fallo para el final y para los ejercicios más seguros.</p>
    <p class="tenue">En la app, cada serie propone un objetivo de repeticiones. Si llegas con buena técnica, pulsa «Serie hecha»; si te sobra mucho, sube un poco el peso la próxima vez.</p>
    ${citas('falloHipertrofia', 'falloDosis', 'falloFuerza', 'rir', 'tecnica')}
  </section>

  <section id="c-recuperacion" class="tarjeta ciencia-sec">
    <h2>${ico('luna')} Ajusta la recuperación</h2>
    <p>El músculo no crece mientras entrenas, sino cuando descansas. Estos son los principios que guían tu programa:</p>
    <ul class="ciencia-puntos">
      <li><b>Volumen suficiente.</b> Más series semanales por músculo suponen más crecimiento, hasta un punto. El programa reparte el volumen para que sea alto pero recuperable.</li>
      <li><b>Frecuencia de 2 veces por semana.</b> Repartir el mismo volumen en dos sesiones por músculo suele funcionar mejor que concentrarlo en una sola.</li>
      <li><b>48–72 h entre sesiones del mismo músculo.</b> El indicador de recuperación de la app te dice si un músculo está listo.</li>
      <li><b>Ciclo con descargas.</b> 12 semanas en tres fases (acumulación → intensificación → realización), con la 4ª semana de cada fase más ligera para disipar la fatiga y volver más fuerte.</li>
      <li><b>Proteína y sueño.</b> Alrededor de 1,6 g de proteína por kilo al día y dormir bien son la base para que el entrenamiento se convierta en músculo.</li>
      <li><b>Recuperación activa.</b> Caminar o moverte suave los días de descanso ayuda más que el reposo total.</li>
    </ul>
    ${notaFase(f)}
    ${citas('volumen', 'frecuencia', 'periodizacion', 'descarga', 'recuperacion', 'sintesis', 'mecanismos', 'proteina', 'sueno', 'sobrecarga')}
  </section>

  <section id="c-estudios" class="tarjeta ciencia-sec">
    <h2>${ico('microscopio')} Los estudios</h2>
    <p>Todo lo que explica esta página sale de revisiones y metaanálisis publicados en revistas con revisión por pares. Toca cualquier estudio para leerlo en PubMed.</p>
    ${listaEstudios()}
    <p class="tenue">Esta sección es divulgativa y no sustituye el consejo de un profesional sanitario.</p>
  </section>`;
}

// =====================================================================
// «Ciencia en claro» (2.75): noticias y datos con base científica.
// ---------------------------------------------------------------------
// Seguimiento curado a mano: cada pieza sale de una fuente primaria,
// una revisión de estudios o una guía oficial, verificada antes de
// entrar. Nada de titulares de prensa sin leer el estudio.
//
// Cómo añadir una pieza nueva:
//   1. Lee el estudio original (no el resumen de un medio) y comprueba
//      autores, revista, año y PMID en PubMed.
//   2. Añade un objeto a PIEZAS_CIENCIA con todos los campos: qué se
//      encontró, qué significa para ti, el matiz que limita la
//      conclusión, el nivel de evidencia en palabras claras y la fecha
//      de publicación del estudio.
//   3. Valora si alimenta otro módulo (coach, suplementos, generador,
//      nutrición…): si es viable, enlázalo en `dantal` sin duplicar
//      datos; si no, deja el motivo en `noViable`.
//   4. Ejecuta `node scripts/probar-app.mjs`: exige fuente, enlace,
//      fecha, evidencia, categoría y destinos internos existentes.
// Criterio de fiabilidad: revisión de estudios o guía oficial primero;
// un solo estudio solo entra si es grande y se dice que es uno solo.
// Sin promesas médicas: esto informa, no diagnostica ni trata.
// =====================================================================
export const CATEGORIAS_CIENCIA = [
  ['entrenamiento', 'Entrenamiento'],
  ['nutricion', 'Nutrición'],
  ['suplementos', 'Suplementos'],
  ['salud', 'Salud y descanso'],
];
const nombreCategoria = c => CATEGORIAS_CIENCIA.find(([k]) => k === c)?.[1] || c;

export const PIEZAS_CIENCIA = [
  {
    id: 'series-por-sesion-rendimiento-decreciente',
    categoria: 'entrenamiento',
    titulo: 'Pasadas unas 11 series por músculo en una sesión, el extra apenas se detecta',
    resumen: 'Repartir el volumen en la semana rinde más que amontonarlo en un día.',
    encontrado: 'Un análisis conjunto de estudios de volumen por sesión vio que más series en una sesión dan más crecimiento, pero cada serie extra aporta menos que la anterior. Pasadas unas 11 series por músculo en la misma sesión, el beneficio extra ya era tan pequeño que los datos no podían detectarlo. En ese recuento, una serie donde el músculo solo ayuda (por ejemplo, el tríceps en el press de banca) vale media serie, y solo suman las series duras, cercanas al fallo.',
    significa: 'Si tu semana suma muchas series de un músculo, repártelas en dos días antes de amontonarlas en uno. DanTal te avisa en Equilibrio muscular si una sesión de tu programa pasa de unas 11 series de un mismo músculo.',
    matiz: 'Es un solo análisis, muy reciente, y el «11» no es un techo: hay pocos datos con volúmenes altísimos por sesión y el valor de media serie para el músculo que ayuda es una suposición del modelo, no una medida. Léelo como «a partir de ahí, el extra cuesta detectarlo», no como «a partir de ahí pierdes».',
    evidencia: 'Media',
    evidenciaTxt: 'Un análisis conjunto reciente; el umbral exacto es una estimación.',
    fecha: '2026-12-08',
    fuente: { autores: 'Remmert JF, Pelland JC, Robinson ZP, et al.', titulo: 'Is There Too Much of a Good Thing? Meta-regressions of the Effect of Per-Session Volume on Hypertrophy and Strength', revista: 'Sports Medicine', anio: 2026, pmid: '43155272' },
    dantal: { modulo: 'Equilibrio muscular', ruta: 'seguimiento/equilibrio', texto: 'En Evoluciona · Equilibrio muscular ves tus series por músculo (los secundarios cuentan media serie) y el aviso si una sesión se amontona.' },
  },
  {
    id: 'creatina-proteina-omega3-por-objetivo',
    categoria: 'suplementos',
    titulo: 'Creatina, proteína y omega-3: cada uno gana en un objetivo distinto',
    resumen: 'No hay un suplemento ganador para todo: según lo que busques, el orden cambia.',
    encontrado: 'Una revisión que juntó 35 ensayos con 1.211 personas que entrenaban comparó creatina, proteína y omega-3. La creatina salió primera para ganar fuerza, la proteína para el rendimiento de resistencia y el omega-3 para recuperarse mejor entre sesiones.',
    significa: 'Elige por tu objetivo, no por moda: fuerza → creatina; aguantar más → proteína suficiente; llegar recuperado a la siguiente sesión → omega-3 puede ayudar un poco.',
    matiz: 'Casi ningún ensayo comparó los tres suplementos entre sí: cada uno se midió contra placebo y el orden entre ellos es una estimación indirecta, con certeza baja. Es una guía de orden, no un veredicto.',
    evidencia: 'Media',
    evidenciaTxt: 'Revisión de 35 ensayos; la comparación entre suplementos es indirecta.',
    fecha: '2026-03-13',
    fuente: { autores: 'Wang Z, Qin G, Kim BM', titulo: 'Comparative Effects of Dietary Protein, Creatine, and Omega-3 Supplementation on Muscle Strength, Endurance, and Recovery in Trained Athletes', revista: 'Nutrients', anio: 2026, pmid: '41901084' },
    dantal: { modulo: 'Suplementos', ruta: 'nutricion/suplementos', texto: 'En DanTal los suplementos se ordenan por objetivo, como sugiere este estudio. Míralos en Suplementos.' },
  },
  {
    id: 'creatina-el-suplemento-con-mas-respaldo',
    categoria: 'suplementos',
    titulo: 'La creatina es el suplemento con más respaldo para fuerza y músculo',
    resumen: 'Cientos de estudios la apoyan: 3–5 g al día, sin necesidad de fase de carga.',
    encontrado: 'La sociedad internacional de nutrición deportiva revisó más de 500 estudios y concluyó que la creatina monohidrato es el suplemento con más respaldo para rendir en esfuerzos intensos y ganar masa muscular entrenando, y que es segura en personas sanas en las dosis habituales.',
    significa: 'Si tomas un solo suplemento, este es el candidato: 3–5 g diarios a cualquier hora. La fase de carga solo acelera unas semanas; no es necesaria.',
    matiz: 'El efecto es modesto y varía entre personas: ayuda a entrenar un poco más, no sustituye al entrenamiento ni a comer suficiente. Si tienes una enfermedad renal o tomas medicación, coméntalo antes con tu médico.',
    evidencia: 'Alta',
    evidenciaTxt: 'Posición oficial basada en cientos de estudios.',
    fecha: '2017-06-13',
    fuente: { autores: 'Kreider RB, Kalman DS, Antonio J, et al.', titulo: 'International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine', revista: 'Journal of the International Society of Sports Nutrition', anio: 2017, pmid: '28615996' },
    dantal: { modulo: 'Suplementos', ruta: 'nutricion/suplementos', texto: 'Busca «creatina» en Suplementos y registra tu toma diaria.' },
  },
  {
    id: 'cafeina-antes-de-entrenar',
    categoria: 'suplementos',
    titulo: 'La cafeína antes de entrenar ayuda un poco, y la dosis importa',
    resumen: 'Entre 3 y 6 mg por kilo, una hora antes, mejora el rendimiento en muchos estudios.',
    encontrado: 'La sociedad internacional de nutrición deportiva concluyó que la cafeína mejora de forma pequeña o moderada la fuerza, la resistencia muscular y, sobre todo, el rendimiento aeróbico, con dosis de 3 a 6 mg por kilo de peso tomadas unos 60 minutos antes.',
    significa: 'Para una persona de 80 kg son unos 240–480 mg, como dos o tres cafés cargados. Empieza por abajo: más dosis no da más beneficio y sí más efectos molestos.',
    matiz: 'La respuesta varía mucho entre personas y puede empeorar el sueño si entrenas tarde, lo que sale más caro que lo que gana. No es para todo el mundo: si te da palpitaciones o ansiedad, no compensa.',
    evidencia: 'Alta',
    evidenciaTxt: 'Posición oficial tras revisar la literatura disponible.',
    fecha: '2021-01-02',
    fuente: { autores: 'Guest NS, VanDusseldorp TA, Nelson MT, et al.', titulo: 'International society of sports nutrition position stand: caffeine and exercise performance', revista: 'Journal of the International Society of Sports Nutrition', anio: 2021, pmid: '33388079' },
    dantal: { modulo: 'Suplementos', ruta: 'nutricion/suplementos', texto: 'La cafeína está en el catálogo de Suplementos para registrarla como toma.' },
  },
  {
    id: 'proteina-cuanta-para-ganar-musculo',
    categoria: 'nutricion',
    titulo: 'Cuánta proteína necesitas para ganar músculo: unos 1,6 g por kilo',
    resumen: 'Por encima de ahí, añadir más proteína aporta cada vez menos.',
    encontrado: 'Una revisión de 49 estudios con 1.863 personas vio que la proteína extra ayuda a ganar masa y fuerza entrenando, y que el beneficio se aplana alrededor de 1,6 g de proteína por kilo de peso al día.',
    significa: 'Para 80 kg son unos 128 g diarios. DanTal calcula tu objetivo y te dice cuánto te queda cada día en Nutre.',
    matiz: 'Es una media: quien entrena muy fuerte o está en déficit puede beneficiarse de algo más. Y la proteína sola no hace nada sin entrenamiento y energía suficiente.',
    evidencia: 'Alta',
    evidenciaTxt: 'Revisión y análisis conjunto de 49 estudios.',
    fecha: '2018-03-01',
    fuente: { autores: 'Morton RW, Murphy KT, et al.', titulo: 'A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults', revista: 'British Journal of Sports Medicine', anio: 2018, pmid: '28698222' },
    dantal: { modulo: 'Nutre', ruta: 'nutricion', texto: 'Tu objetivo de proteína y lo que te queda hoy están en Nutre.' },
  },
  {
    id: 'proteina-en-deficit-efecto-modesto',
    categoria: 'nutricion',
    titulo: 'En déficit, más proteína protege el músculo, pero el efecto es modesto',
    resumen: 'Ayuda real, sin escudo total: unos 0,26 kg de masa libre de grasa preservados.',
    encontrado: 'Una revisión de 33 ensayos con 2.135 adultos con sobrepeso u obesidad que perdían peso comiendo menos calorías comparó una proteína más alta (de media, unos 1,25 g por kilo al día) con una normal (unos 0,79 g por kilo). Con más proteína se preservaron unos 0,26 kg más de masa libre de grasa y se perdió algo más de grasa (unos 0,69 kg más).',
    significa: 'Si estás en déficit, subir la proteína merece la pena, pero espera una ayuda pequeña, no un escudo total del músculo. En Nutre ves tu objetivo y lo que te queda cada día.',
    matiz: 'El margen del efecto es ancho (entre 0,04 y 0,48 kg) y los estudios diferían bastante entre sí. Era gente con sobrepeso en déficit, no personas entrenadas ganando músculo: no contradice la pieza de los 1,6 g por kilo, habla de otro contexto. En un análisis exploratorio, hacer ejercicio sumó protección, sobre todo en menores de 60 años, pero eso aún no es concluyente.',
    evidencia: 'Media',
    evidenciaTxt: 'Revisión de 33 ensayos; efecto pequeño y con margen ancho.',
    fecha: '2026-11-12',
    fuente: { autores: 'Belfield AE, Korzepa M, Waddell A, et al.', titulo: 'A higher dietary protein intake preserves fat-free mass during energy restriction-induced weight loss in individuals with overweight or obesity: a systematic review, meta-analysis, and meta-regression', revista: 'American Journal of Clinical Nutrition', anio: 2026, pmid: '43119536' },
    dantal: { modulo: 'Nutre', ruta: 'nutricion', texto: 'Tu objetivo de proteína y lo que te queda hoy están en Nutre.' },
  },
  {
    id: 'fibra-25-gramos',
    categoria: 'nutricion',
    titulo: 'Llegar a 25–29 g de fibra al día se asocia a mejor salud',
    resumen: 'Legumbres, verdura, fruta y cereales integrales: la fibra es la señal que mejor predice.',
    encontrado: 'Una revisión enorme (185 estudios de seguimiento y 58 ensayos) encontró que quienes más fibra comían tenían entre un 15 % y un 30 % menos de mortalidad y de varias enfermedades que quienes menos, con el mayor beneficio entre 25 y 29 g diarios.',
    significa: 'No hace falta un suplemento: lentejas, garbanzos, avena, verdura y fruta con piel suman rápido. En Nutre ves tu fibra del día junto al resto de nutrientes.',
    matiz: 'Gran parte es observación: quien come más fibra suele cuidarse en más cosas, así que no todo el beneficio es de la fibra sola. Sube la cantidad poco a poco para que el estómago se adapte.',
    evidencia: 'Media-alta',
    evidenciaTxt: 'Revisión muy amplia; certeza moderada para la fibra.',
    fecha: '2019-02-02',
    fuente: { autores: 'Reynolds A, Mann J, Cummings J, et al.', titulo: 'Carbohydrate quality and human health: a series of systematic reviews and meta-analyses', revista: 'The Lancet', anio: 2019, pmid: '30638909' },
    dantal: { modulo: 'Nutre', ruta: 'nutricion', texto: 'El rosco de fibra de hoy está en Nutre, junto a proteína, hidratos y grasa.' },
  },
  {
    id: 'series-semanales-por-musculo',
    categoria: 'entrenamiento',
    titulo: 'Más series semanales por músculo, más crecimiento (hasta un punto)',
    resumen: 'El volumen semanal es la palanca principal; pasarse solo añade fatiga.',
    encontrado: 'Una revisión de 15 estudios vio una relación clara: a más series semanales por músculo, más crecimiento, con ganancias que se van aplanando al subir mucho el volumen.',
    significa: 'Por eso tu programa reparte las series de la semana y las sube poco a poco en vez de machacar un día y olvidar el músculo el resto de la semana.',
    matiz: 'La cifra ideal depende de tu nivel, tu descanso y tu comida. Más no siempre es mejor: si el rendimiento cae semana tras semana, sobra volumen o falta recuperación.',
    evidencia: 'Media-alta',
    evidenciaTxt: 'Revisión y análisis conjunto de 15 estudios.',
    fecha: '2017-06-01',
    fuente: { autores: 'Schoenfeld BJ, Ogborn D, Krieger JW', titulo: 'Dose-response relationship between weekly resistance training volume and increases in muscle mass: A systematic review and meta-analysis', revista: 'Journal of Sports Sciences', anio: 2017, pmid: '27433992' },
    dantal: { modulo: 'Evoluciona', ruta: 'seguimiento/equilibrio', texto: 'Tus series por músculo de la semana están en Evoluciona · Equilibrio muscular.' },
  },
  {
    id: 'frecuencia-dos-veces-por-semana',
    categoria: 'entrenamiento',
    titulo: 'Entrenar cada músculo dos veces por semana funciona mejor que una',
    resumen: 'Repartir el mismo trabajo en dos días rinde más que concentrarlo en uno.',
    encontrado: 'Una revisión de 25 estudios comparó entrenar cada músculo una o varias veces por semana con el mismo volumen total: dos veces por semana dio más crecimiento que una, y subir a tres no aportó ventaja clara.',
    significa: 'Es la razón de que los programas de DanTal repitan torso y pierna dos veces por semana en vez de un día maratoniano por músculo.',
    matiz: 'Si solo puedes entrenar dos días, un cuerpo completo bien hecho sigue funcionando: la frecuencia ayuda, pero lo que manda es el total semanal y la constancia.',
    evidencia: 'Media-alta',
    evidenciaTxt: 'Revisión y análisis conjunto de 25 estudios.',
    fecha: '2019-01-01',
    fuente: { autores: 'Schoenfeld BJ, Grgic J, Krieger J', titulo: 'How many times per week should a muscle be trained to maximize muscle hypertrophy? A systematic review and meta-analysis', revista: 'Journal of Sports Sciences', anio: 2019, pmid: '30558493' },
    dantal: { modulo: 'Entrena', ruta: 'programa/sesiones', texto: 'Mira cómo tu semana reparte cada músculo en Entrena · Semana.' },
  },
  {
    id: 'cerca-del-fallo-sin-llegar',
    categoria: 'entrenamiento',
    titulo: 'Quedarte a 1–3 repeticiones del fallo estimula casi igual que llegar',
    resumen: 'Cerca del fallo sí; al fallo siempre, no hace falta y fatiga mucho más.',
    encontrado: 'Una revisión de estudios sobre cercanía al fallo vio que entrenar quedándote a pocas repeticiones de no poder más produce un crecimiento parecido a llegar al fallo, con mucha menos fatiga acumulada.',
    significa: 'En tus series, apunta a terminar pensando «me quedaban una o dos». DanTal te propone el objetivo de cada serie con esa idea.',
    matiz: 'Estimar cuánto te queda cuesta al principio y en ejercicios compuestos conviene dejar más margen por técnica y seguridad. La última serie de un ejercicio seguro sí puede ir al fallo de vez en cuando.',
    evidencia: 'Media-alta',
    evidenciaTxt: 'Revisión y análisis conjunto de estudios de entrenamiento.',
    fecha: '2023-03-01',
    fuente: { autores: 'Refalo MC, Helms ER, et al.', titulo: 'Influence of Resistance Training Proximity-to-Failure on Skeletal Muscle Hypertrophy: A Systematic Review with Meta-analysis', revista: 'Sports Medicine', anio: 2023, pmid: '36334240' },
    dantal: { modulo: 'Entrena', ruta: 'programa', texto: 'El objetivo sugerido de cada serie está en tu sesión de Entrena.' },
  },
  {
    id: 'descansos-largos-entre-series',
    categoria: 'entrenamiento',
    titulo: 'Descansos entre series: más no siempre es más, y no hay una cifra mágica',
    resumen: 'En ejercicios grandes no recortes por prisa; pero ningún descanso único está demostrado como el mejor.',
    encontrado: 'Dos miradas que se complementan. En un estudio con hombres entrenados, descansar 3 minutos entre series produjo más fuerza y más crecimiento que descansar 1 minuto durante 8 semanas. Pero una revisión de 2026 que juntó 21 ensayos aleatorizados no encontró una ventaja clara de descansar más para la fuerza máxima (lo que levantas una sola vez), ni en tren superior ni en pierna.',
    significa: 'El temporizador de DanTal te propone un descanso según el ejercicio y tu objetivo, y aparece en grande al marcar cada serie. Úsalo como punto de partida: lo que manda es que la siguiente serie salga con el peso y las repeticiones previstos. Si no sale, descansa un poco más; si sale sobrada y vas justo de tiempo, puedes recortar.',
    matiz: 'La revisión de 2026 tiene certeza baja: pocos ensayos por resultado y cada uno definía «corto» y «largo» a su manera (de 20 segundos a 5 minutos), así que no demuestra que dé igual, solo que no hay un descanso óptimo único demostrado. Y el estudio de 2016 midió también crecimiento muscular, donde descansar más ayuda a completar más trabajo total; en aislamiento o con poco peso, descansos cortos ahorran tiempo sin perder apenas nada.',
    evidencia: 'Media',
    evidenciaTxt: 'Un ensayo clásico y una revisión de 21 ensayos con certeza baja para fuerza máxima.',
    fecha: '2026-12-01',
    fuente: { autores: 'Men M, Wang D, Tian S, Xiong Z', titulo: 'Longer versus shorter interset rest for strength adaptation during resistance training: a systematic review and meta-analysis of randomized trials', revista: 'Frontiers in Physiology', anio: 2026, pmid: '43194899' },
    fuente2: { autores: 'Schoenfeld BJ, Pope ZK, et al.', titulo: 'Longer Interset Rest Periods Enhance Muscle Strength and Hypertrophy in Resistance-Trained Men', revista: 'Journal of Strength and Conditioning Research', anio: 2016, pmid: '26605807' },
    dantal: { modulo: 'Entrena', ruta: 'programa', texto: 'Marca una serie en tu sesión y el descanso salta en grande, sin deslizar.' },
  },
  {
    id: 'dormir-poco-rinde-menos',
    categoria: 'salud',
    titulo: 'Dormir poco una noche ya baja tu rendimiento al día siguiente',
    resumen: 'La falta de sueño recorta fuerza, resistencia y técnica de forma medible.',
    encontrado: 'Una revisión de estudios sobre pérdida aguda de sueño encontró bajadas claras de rendimiento físico al día siguiente, sobre todo en esfuerzos de resistencia y en tareas que piden precisión.',
    significa: 'Si has dormido mal, ese día baja un poco la carga o el volumen y no te castigues: no es falta de forma, es falta de sueño. Tu sueño de Google Health se ve en Evoluciona.',
    matiz: 'El efecto depende de cuánto sueño pierdas y de la persona; una mala noche no arruina tu progreso, pero encadenarlas sí frena la recuperación.',
    evidencia: 'Media-alta',
    evidenciaTxt: 'Revisión y análisis conjunto de estudios de sueño.',
    fecha: '2022-11-01',
    fuente: { autores: 'Craven J, McCartney D, et al.', titulo: 'Effects of Acute Sleep Loss on Physical Performance: A Systematic and Meta-Analytical Review', revista: 'Sports Medicine', anio: 2022, pmid: '35708888' },
    dantal: { modulo: 'Evoluciona', ruta: 'seguimiento/medidas', texto: 'Tu sueño y tu actividad diaria están en Evoluciona · Cuerpo.' },
  },
  {
    id: 'pasos-diarios-salud',
    categoria: 'salud',
    titulo: 'Más pasos al día, mejor salud: el beneficio se aplana sobre 8.000–10.000',
    resumen: 'No hacen falta 10.000 exactos: subir desde poco ya cuenta mucho.',
    encontrado: 'Un análisis de 15 estudios con 47.471 adultos vio que caminar más pasos al día se asociaba a menor mortalidad, con el beneficio aplanándose entre 6.000 y 8.000 pasos en mayores de 60 años y entre 8.000 y 10.000 en menores de 60.',
    significa: 'Si hoy haces 4.000, pasar a 7.000 ya es un salto grande. Tus pasos de Google Health se registran solos en DanTal.',
    matiz: 'Es observación, no un ensayo: quien camina más suele estar más sano por más motivos. Aun así, caminar es de lo más seguro y barato que puedes añadir.',
    evidencia: 'Media-alta',
    evidenciaTxt: 'Análisis conjunto de 15 estudios de seguimiento.',
    fecha: '2022-03-01',
    fuente: { autores: 'Paluch AE, Bajpai S, Bassett DR, et al.', titulo: 'Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts', revista: 'The Lancet Public Health', anio: 2022, pmid: '35247352' },
    dantal: { modulo: 'Evoluciona', ruta: 'seguimiento/pasos', texto: 'Tus pasos de cada día están en Evoluciona.' },
  },
];

// Bloque 4 (automática A): piezas vivas de Supabase. Solo entran si
// traen fuente primaria completa (PMID), evidencia y fecha; una pieza
// remota con el mismo id sustituye a la de serie. Sin SQL ejecutado,
// la lista queda vacía y manda el catálogo de serie.
let piezasRemotas = [];
const piezaRemotaValida = p => p && /^[\w-]{3,80}$/.test(p.id || '') &&
  CATEGORIAS_CIENCIA.some(([k]) => k === p.categoria) &&
  p.titulo && p.resumen && p.encontrado && p.significa && p.matiz &&
  p.evidencia && p.evidenciaTxt && /^\d{4}-\d{2}-\d{2}$/.test(p.fecha || '') &&
  p.fuente && /^\d{6,9}$/.test(String(p.fuente.pmid || '')) && p.fuente.autores && p.fuente.titulo;
export function fijarPiezasRemotas(lista) {
  piezasRemotas = (Array.isArray(lista) ? lista : []).filter(piezaRemotaValida);
  return piezasRemotas.length;
}
export const piezasCiencia = () => {
  const porIdPieza = new Map(PIEZAS_CIENCIA.map(p => [p.id, p]));
  for (const p of piezasRemotas) porIdPieza.set(p.id, p);
  return [...porIdPieza.values()].sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
};

const fechaCorta = iso => {
  const [a, m, d] = String(iso || '').split('-').map(Number);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return a && m ? `${d ? `${d} de ` : ''}${meses[m - 1]} de ${a}` : '';
};
const sinAcentosCiencia = t => String(t ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Lista de «Ciencia en claro»: buscador y filtro por categoría son
// enlaces y un campo que app.js cablea; aquí solo se pinta.
const botonGuardar = (p, guardadas) => `<button type="button" class="chip ciencia-guardar ${guardadas.has(p.id) ? 'on' : ''}" data-a="cienciaGuardar" data-id="${esc(p.id)}" aria-pressed="${guardadas.has(p.id)}">${guardadas.has(p.id) ? 'Guardada' : 'Guardar'}</button>`;

// Revista en Hoy (bloque 4): cabecera con Ver todo y carrusel de las
// 8 piezas más recientes, con categoría y evidencia.
export function htmlRevistaCiencia({ guardadas = new Set() } = {}) {
  const piezas = piezasCiencia().slice(0, 8);
  if (!piezas.length) return '';
  return `<section class="ciencia-revista" aria-label="Ciencia en claro">
    <div class="ciencia-revista-cab"><h2>Ciencia en claro</h2><a class="enlace fuerte" href="#ciencia">Ver todo ›</a></div>
    <div class="ciencia-carrusel">${piezas.map(p => `
      <article class="tarjeta ciencia-tarjeta">
        <div class="badges"><span class="badge prim">${esc(nombreCategoria(p.categoria))}</span><span class="badge">Evidencia ${esc(p.evidencia.toLowerCase())}</span></div>
        <a class="ciencia-tarjeta-t" href="#ciencia/${p.id}"><b>${esc(p.titulo)}</b><span class="tenue">${esc(p.resumen)}</span></a>
        ${botonGuardar(p, guardadas)}
      </article>`).join('')}
    </div>
  </section>`;
}

export function htmlCienciaEnClaro({ categoria = '', q = '', guardadas = new Set() } = {}) {
  const texto = sinAcentosCiencia(q).trim();
  const piezas = piezasCiencia().filter(p =>
    (!categoria || (categoria === 'guardadas' ? guardadas.has(p.id) : p.categoria === categoria)) &&
    (!texto || sinAcentosCiencia(`${p.titulo} ${p.resumen} ${p.encontrado}`).includes(texto)));
  const chips = [['', 'Todo'], ...CATEGORIAS_CIENCIA, ['guardadas', 'Guardadas']].map(([k, nombre]) =>
    `<button type="button" class="chip ${categoria === k ? 'on' : ''}" data-a="cienciaCat" data-v="${k}" aria-pressed="${categoria === k}">${nombre}</button>`).join('');
  return `
  <p class="tenue">Noticias y datos de entrenamiento, nutrición y salud, solo cuando hay estudios serios detrás. Cada pieza dice qué se encontró, qué significa para ti y qué no se puede afirmar todavía.</p>
  <div class="buscador"><span>${ico('buscar')}</span><input type="search" placeholder="Buscar: creatina, sueño, fibra…" value="${esc(q)}" data-a="cienciaBuscar" class="buscar-ciencia" aria-label="Buscar en Ciencia en claro"></div>
  <div class="chips" role="group" aria-label="Categorías">${chips}</div>
  ${piezas.length ? piezas.map(p => `
  <a class="tarjeta enlace-tarjeta" href="#ciencia/${p.id}">
    <div class="badges"><span class="badge prim">${esc(nombreCategoria(p.categoria))}</span><span class="badge">Evidencia ${esc(p.evidencia.toLowerCase())}</span><span class="badge">${esc(fechaCorta(p.fecha))}</span></div>
    <h2>${esc(p.titulo)}</h2>
    <p class="tenue">${esc(p.resumen)}</p>
    ${guardadas.has(p.id) ? '<span class="badge">Guardada</span>' : ''}
  </a>`).join('') : `<div class="tarjeta"><h2>Sin resultados</h2><p class="tenue">Ninguna pieza coincide con esa búsqueda. Prueba con otra palabra o quita el filtro.</p></div>`}
  <p class="tenue">Esto es información general con base científica, no consejo médico. Si algo te afecta a la salud, coméntalo con un profesional sanitario.</p>`;
}

export function htmlPiezaCiencia(id, { guardadas = new Set() } = {}) {
  const p = piezasCiencia().find(x => x.id === id);
  if (!p) return null;
  const f = p.fuente;
  return `
  <div class="badges"><span class="badge prim">${esc(nombreCategoria(p.categoria))}</span><span class="badge">Evidencia ${esc(p.evidencia.toLowerCase())}</span><span class="badge">${esc(fechaCorta(p.fecha))}</span>${botonGuardar(p, guardadas)}</div>
  <section class="tarjeta">
    <h2>Qué se encontró</h2>
    <p>${esc(p.encontrado)}</p>
  </section>
  <section class="tarjeta">
    <h2>Qué significa para ti</h2>
    <p>${esc(p.significa)}</p>
  </section>
  <section class="tarjeta">
    <h2>El matiz</h2>
    <p>${esc(p.matiz)}</p>
    <p class="tenue"><b>Nivel de evidencia: ${esc(p.evidencia.toLowerCase())}.</b> ${esc(p.evidenciaTxt)}</p>
  </section>
  ${p.dantal ? `<section class="tarjeta">
    <h2>En DanTal</h2>
    <p>${esc(p.dantal.texto)}</p>
    <a class="btn sec" href="#${esc(p.dantal.ruta)}">Ir a ${esc(p.dantal.modulo)}</a>
  </section>` : ''}
  <section class="tarjeta">
    <h2>Fuente</h2>
    <p class="tenue">${esc(f.autores)} (${f.anio}). ${esc(f.titulo)}. <i>${esc(f.revista)}</i>.</p>
    <a class="btn sec" href="${urlEstudio(f.pmid)}" target="_blank" rel="noopener noreferrer">Leer el estudio original</a>
    ${p.fuente2 ? `<p class="tenue">${esc(p.fuente2.autores)} (${p.fuente2.anio}). ${esc(p.fuente2.titulo)}. <i>${esc(p.fuente2.revista)}</i>.</p>
    <a class="btn sec" href="${urlEstudio(p.fuente2.pmid)}" target="_blank" rel="noopener noreferrer">Leer el otro estudio</a>` : ''}
  </section>`;
}

export const piezaCiencia = id => piezasCiencia().find(x => x.id === id) || null;
