// Planificación adaptativa de MiEntrenamiento: funciones puras, sin DOM ni almacenamiento.
import { lunes, hoyIso, sumarDias } from './generador.js';
import { porId } from './ejercicios.js';

const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const DIAS_PREDET = [0, 2, 4];
const MAX_CITAS_POR_DIA = 2;
const CALENTAMIENTO = 5;
const MINUTOS_POR_EJERCICIO = 9; // Aproximación de 8-10 min por ejercicio contando descansos.
const MAX_SEMANAS_BUSQUEDA = 16;

// Copia profunda (structuredClone si está disponible; fallback para datos simples).
function copiar(valor) {
  if (typeof structuredClone === 'function') {
    try { return structuredClone(valor); } catch { /* se usa el fallback */ }
  }
  if (valor instanceof Date) return new Date(valor.getTime());
  if (Array.isArray(valor)) return valor.map(copiar);
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(Object.entries(valor).map(([clave, v]) => [clave, copiar(v)]));
  }
  return valor;
}

// Acepta Date, ISO con hora o cadena YYYY-MM-DD; si falla, usa hoy.
function aIso(fecha) {
  if (fecha instanceof Date && !Number.isNaN(fecha.getTime())) {
    const d = fecha;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  if (typeof fecha === 'string') {
    if (/^\d{4}-\d{2}-\d{2}/.test(fecha)) return fecha.slice(0, 10);
    const d = new Date(fecha);
    if (!Number.isNaN(d.getTime())) return aIso(d);
  }
  if (typeof fecha === 'number' && Number.isFinite(fecha)) return aIso(new Date(fecha));
  return hoyIso();
}

function parseIso(texto) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(texto ?? ''));
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

function diaSemana(fecha) {
  const d = parseIso(fecha);
  return d ? (d.getDay() + 6) % 7 : 0;
}

function diasDelPerfil(perfil) {
  const brutos = Array.isArray(perfil?.diasSemana) ? perfil.diasSemana.map(Number) : [];
  const dias = [...new Set(brutos.filter(d => Number.isInteger(d) && d >= 0 && d <= 6))].sort((a, b) => a - b);
  return dias.length ? dias : [...DIAS_PREDET];
}

function semanaDe(fecha, base) {
  if (!parseIso(fecha) || !parseIso(base)) return 1;
  const inicio = parseIso(lunes(base));
  const actual = parseIso(lunes(fecha));
  return Math.max(1, Math.round((actual - inicio) / (7 * 864e5)) + 1);
}

function unir(items) {
  if (items.length <= 1) return items[0] || '';
  if (items.length === 2) return `${items[0]} y ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`;
}

function cuenta(n, singular, plural) {
  return `${n} ${n === 1 ? singular : plural}`;
}

function perdida(cita, hoy) {
  if (!cita || cita.estado === 'hecha' || cita.estado === 'saltada') return false;
  // Una cita ya reorganizada puede volver a recuperarse si tampoco se hizo.
  return cita.estado === 'perdida' || cita.fecha < hoy;
}

function mensajeDe(cambios, sinHueco) {
  if (!cambios.length) {
    return sinHueco
      ? 'No he encontrado hueco para recuperar la sesión perdida.'
      : 'No hay sesiones perdidas esta semana.';
  }
  const porFecha = new Map();
  cambios.forEach(c => porFecha.set(c.hasta, (porFecha.get(c.hasta) || 0) + 1));
  const dias = [...porFecha].map(([fecha, n]) =>
    `${DIAS[diaSemana(fecha)].toLowerCase()}${n > 1 ? ` (${n})` : ''}`);
  let texto = `He movido ${cuenta(cambios.length, 'sesión', 'sesiones')} al ${unir(dias)}.`;
  if (sinHueco) texto += ` No he encontrado hueco para ${cuenta(sinHueco, 'sesión', 'sesiones')}.`;
  return texto;
}

/**
 * Recupera las sesiones perdidas de la semana actual. Mantiene el id de cada
 * cita, le cambia la fecha y la marca como 'reorganizada'; el estado original
 * nunca se toca.
 */
export function reorganizarSemana(estado, { fecha = new Date() } = {}) {
  const original = estado?.plan?.agenda;
  if (!Array.isArray(original)) {
    return { agenda: [], cambios: [], mensaje: 'No hay planificación que reorganizar.' };
  }

  const agenda = copiar(original);
  const hoy = aIso(fecha);
  const lunActual = lunes(hoy);
  const dias = diasDelPerfil(estado?.perfil);
  const base = parseIso(estado?.plan?.base) ? lunes(aIso(estado.plan.base)) : lunActual;

  const perdidas = agenda
    .filter(c => parseIso(c?.fecha) && lunes(c.fecha) === lunActual && perdida(c, hoy))
    .sort((a, b) => a.fecha.localeCompare(b.fecha) || String(a.id).localeCompare(String(b.id)));

  if (!perdidas.length) {
    return { agenda, cambios: [], mensaje: 'No hay sesiones perdidas esta semana.' };
  }

  // Las citas que se mueven dejan sus huecos libres; las demás fijan ocupación.
  const enJuego = new Set(perdidas);
  const ocupacion = new Map();
  const fechaSesion = new Set();
  agenda.forEach(c => {
    if (enJuego.has(c) || !parseIso(c?.fecha)) return;
    ocupacion.set(c.fecha, (ocupacion.get(c.fecha) || 0) + 1);
    fechaSesion.add(`${c.fecha}|${c.sesion}`);
  });

  // Primero la semana actual (solo días futuros) y después las siguientes,
  // pero nunca fuera del ciclo: antes buscaba un día totalmente libre
  // hasta 16 semanas y las perdidas acababan en febrero, semana 13,
  // fuera del ciclo (descartadas en la práctica). Si no hay día libre
  // dentro del ciclo, se dobla sesión en un día próximo (máx. 2).
  const finCiclo = sumarDias(base, 12 * 7 - 1);
  const destinos = [];
  for (let f = hoy; f <= finCiclo; f = sumarDias(f, 1)) {
    if (dias.includes(diaSemana(f))) destinos.push(f);
  }

  const cambios = [];
  for (const cita of perdidas) {
    const desde = cita.fecha;
    const permitido = f => f !== desde &&
      (ocupacion.get(f) || 0) < MAX_CITAS_POR_DIA &&
      !fechaSesion.has(`${f}|${cita.sesion}`);
    // Orden de preferencia: día de entrenamiento libre cercano, descanso
    // libre cercano (convertirlo en entrenamiento), doblar un día
    // próximo y, en último caso, un hueco lejano dentro del ciclo.
    const limiteCercano = sumarDias(hoy, 14);
    const descansos = [];
    for (let f = hoy; f <= limiteCercano && f <= finCiclo; f = sumarDias(f, 1)) {
      if (!dias.includes(diaSemana(f))) descansos.push(f);
    }
    const destino =
      destinos.find(f => f <= limiteCercano && permitido(f) && !ocupacion.has(f)) ||
      descansos.find(f => permitido(f) && !ocupacion.has(f)) ||
      destinos.find(f => f <= limiteCercano && permitido(f)) ||
      destinos.find(f => permitido(f) && !ocupacion.has(f)) ||
      destinos.find(permitido);
    if (!destino) continue;

    cita.fechaOriginal = cita.fechaOriginal || desde;
    cita.fecha = destino;
    cita.semana = semanaDe(destino, base);
    cita.estado = 'reorganizada';
    cita.movida = true;
    ocupacion.set(destino, (ocupacion.get(destino) || 0) + 1);
    fechaSesion.add(`${destino}|${cita.sesion}`);
    cambios.push({
      id: cita.id,
      desde,
      hasta: destino,
      motivo: destino < sumarDias(lunActual, 7)
        ? 'Sesión perdida recuperada en otro hueco de la semana'
        : 'Sin hueco en la semana: recuperada en una semana posterior',
    });
  }

  return {
    agenda,
    cambios,
    mensaje: mensajeDe(cambios, perdidas.length - cambios.length),
  };
}

// Minutos estimados de un ejercicio: cambio + trabajo + descansos.
function costeEjercicio(ej) {
  if (ej?.metodo === 'tabata') return 5;
  const series = Math.max(1, Number(ej?.series) || 1);
  const descanso = Math.max(0, Number(ej?.descanso) || 0);
  const trabajo = ej?.tipo === 'tiempo' ? (Math.max(0, Number(ej?.repsMax) || 0) / 60) : (40 / 60);
  return 1 + series * trabajo + (Math.max(0, series - 1) * descanso) / 60 +
    (ej?.metodo === 'dropset' ? 0.75 : 0);
}

function equipoRequerido(ej) {
  const fuente = porId[ej?.id] || ej || {};
  return Array.isArray(fuente.equipo) ? fuente.equipo.map(String) : [];
}

/**
 * Recorta una sesión al tiempo disponible y al equipo real. Siempre devuelve
 * una copia; si la original tenía ejercicios, conserva al menos uno.
 */
export function ajustarSesion(sesion, { minutos = 45, equipo = [], lugar = 'gimnasio' } = {}) {
  const copia = copiar(sesion && typeof sesion === 'object' ? sesion : {});
  const originales = Array.isArray(copia.ejercicios) ? copia.ejercicios : [];
  if (!originales.length) {
    copia.ajuste = 'No hay ejercicios que ajustar.';
    return copia;
  }

  const disponible = lugar === 'gimnasio' ? null : new Set((Array.isArray(equipo) ? equipo : []).map(String));
  const cabe = ej => !disponible || equipoRequerido(ej).every(q => disponible.has(q));
  const aptos = originales.filter(cabe);
  const sinEquipoTodos = aptos.length === 0;
  const candidatos = sinEquipoTodos
    ? [originales.slice().sort((a, b) => equipoRequerido(a).length - equipoRequerido(b).length)[0]]
    : aptos;
  const descartadosEquipo = sinEquipoTodos ? 0 : originales.length - aptos.length;

  const duracion = Number.isFinite(Number(minutos)) && Number(minutos) > 0 ? Number(minutos) : 45;
  const cupo = Math.max(1, Math.floor(duracion / MINUTOS_POR_EJERCICIO));
  const elegidos = [];
  let carga = CALENTAMIENTO;
  for (const ej of candidatos) {
    if (elegidos.length >= cupo) break;
    const coste = costeEjercicio(ej);
    if (elegidos.length && carga + coste > duracion) break;
    elegidos.push(ej);
    carga += coste;
  }
  if (!elegidos.length) elegidos.push(candidatos[0]);

  copia.ejercicios = elegidos;
  const porTiempo = candidatos.length - elegidos.length;
  const partes = [];
  if (porTiempo) partes.push(`se han quitado ${cuenta(porTiempo, 'ejercicio', 'ejercicios')} por falta de tiempo`);
  if (descartadosEquipo) partes.push(`${cuenta(descartadosEquipo, 'ejercicio', 'ejercicios')} descartados por equipo no disponible`);
  if (sinEquipoTodos) partes.push('se conserva el que menos equipo necesita para no dejar la sesión vacía');
  if (!partes.length) partes.push(`los ${cuenta(originales.length, 'ejercicio', 'ejercicios')} caben sin cambios`);
  copia.ajuste = `Ajuste para ${duracion} min en ${lugar}: ${partes.join('; ')}.`;
  return copia;
}

// Días entrenables de esta semana sin ninguna cita y que aún no han pasado.
export function huecosLibres(estado, { fecha = new Date() } = {}) {
  const agenda = estado?.plan?.agenda;
  if (!Array.isArray(agenda)) return [];
  const hoy = aIso(fecha);
  const lunActual = lunes(hoy);
  const ocupadas = new Set(agenda.filter(c => parseIso(c?.fecha)).map(c => c.fecha));
  return diasDelPerfil(estado?.perfil)
    .map(dia => ({ fecha: sumarDias(lunActual, dia), dia }))
    .filter(hueco => hueco.fecha >= hoy && !ocupadas.has(hueco.fecha));
}

// =====================================================================
// Agenda coherente (2.71): próxima, mover, intercambiar, saltar y
// reparación. Funciones puras: la app, el coach y la herramienta de
// pruebas leen exactamente el mismo calendario.
// =====================================================================

export function esPendiente(cita) {
  return !!cita && ['pendiente', 'reorganizada'].includes(cita.estado || 'pendiente');
}

// La próxima es la primera cita pendiente de hoy en adelante. Una cita
// saltada o hecha nunca es «la próxima», aunque esté en el futuro.
export function proximaCita(agenda, fecha = new Date()) {
  const hoy = aIso(fecha);
  return (Array.isArray(agenda) ? agenda : [])
    .filter(c => esPendiente(c) && parseIso(c.fecha) && c.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha) || String(a.id).localeCompare(String(b.id)))[0] || null;
}

function baseDe(estado, hoy) {
  return parseIso(estado?.plan?.base) ? lunes(aIso(estado.plan.base)) : lunes(hoy);
}

function validarMovible(agenda, id, hoy) {
  const cita = agenda.find(c => c.id === id);
  if (!cita) return { error: 'Esa sesión ya no está en tu calendario.' };
  if (cita.estado === 'hecha') return { error: 'Esa sesión ya está hecha; no se mueve para no tocar tu historial.' };
  if (cita.estado === 'saltada') return { error: 'Esa sesión está saltada; reactívala antes de moverla.' };
  return { cita };
}

/** Mueve una cita a un día libre (también un descanso u otra semana). */
export function moverCitaAgenda(estado, id, destino, { fecha = new Date() } = {}) {
  const hoy = aIso(fecha);
  const agenda = copiar(Array.isArray(estado?.plan?.agenda) ? estado.plan.agenda : []);
  const { cita, error } = validarMovible(agenda, id, hoy);
  if (error) return { ok: false, agenda, mensaje: error };
  if (!parseIso(destino) || destino < hoy) return { ok: false, agenda, mensaje: 'Elige hoy o un día que venga.' };
  if (agenda.some(c => c.id !== id && c.fecha === destino && esPendiente(c))) {
    return { ok: false, agenda, mensaje: 'Ese día ya tiene una sesión; intercámbialas si quieres cambiarlas.' };
  }
  const desde = cita.fecha;
  cita.fechaOriginal = cita.fechaOriginal || desde;
  cita.fecha = destino;
  cita.semana = semanaDe(destino, baseDe(estado, hoy));
  cita.movida = true;
  cita.estado = 'pendiente';
  return { ok: true, agenda, desde, hasta: destino, mensaje: `Sesión movida al ${DIAS[diaSemana(destino)]} ${destino.slice(8, 10)}/${destino.slice(5, 7)}. El día que dejas queda de descanso.` };
}

/** Intercambia dos citas pendientes: cada una va al día de la otra. */
export function intercambiarCitas(estado, idA, idB, { fecha = new Date() } = {}) {
  const hoy = aIso(fecha);
  const agenda = copiar(Array.isArray(estado?.plan?.agenda) ? estado.plan.agenda : []);
  const a = validarMovible(agenda, idA, hoy);
  const b = validarMovible(agenda, idB, hoy);
  if (a.error || b.error) return { ok: false, agenda, mensaje: a.error || b.error };
  if (a.cita.id === b.cita.id) return { ok: false, agenda, mensaje: 'Elige otra sesión para intercambiar.' };
  const base = baseDe(estado, hoy);
  const fechaA = a.cita.fecha, fechaB = b.cita.fecha;
  a.cita.fechaOriginal = a.cita.fechaOriginal || fechaA;
  b.cita.fechaOriginal = b.cita.fechaOriginal || fechaB;
  a.cita.fecha = fechaB; b.cita.fecha = fechaA;
  a.cita.semana = semanaDe(fechaB, base); b.cita.semana = semanaDe(fechaA, base);
  a.cita.movida = b.cita.movida = true;
  a.cita.estado = b.cita.estado = 'pendiente';
  return { ok: true, agenda, mensaje: 'Sesiones intercambiadas. Cada una queda en el día de la otra.' };
}

/** Salta una cita: queda marcada y la próxima pasa a la siguiente. */
export function saltarCitaAgenda(estado, id, { fecha = new Date() } = {}) {
  const agenda = copiar(Array.isArray(estado?.plan?.agenda) ? estado.plan.agenda : []);
  const cita = agenda.find(c => c.id === id);
  if (!cita) return { ok: false, agenda, mensaje: 'Esa sesión ya no está en tu calendario.' };
  if (cita.estado === 'hecha') return { ok: false, agenda, mensaje: 'Esa sesión ya está hecha.' };
  cita.estado = 'saltada';
  return { ok: true, agenda, mensaje: 'Sesión saltada. No contará como perdida; puedes reactivarla en Semana.' };
}

export function reactivarCitaAgenda(estado, id) {
  const agenda = copiar(Array.isArray(estado?.plan?.agenda) ? estado.plan.agenda : []);
  const cita = agenda.find(c => c.id === id);
  if (!cita || cita.estado !== 'saltada') return { ok: false, agenda, mensaje: 'Esa sesión no está saltada.' };
  cita.estado = 'pendiente';
  return { ok: true, agenda, mensaje: 'Sesión reactivada en su día.' };
}

// Qué sesión toca por rotación en una fecha de entrenamiento: se deduce
// el desplazamiento de la propia agenda (la mayoría manda), así una
// agenda antigua con otro arranque no se «corrige» a otro patrón.
function desplazamientoRotacion(agenda, dias, sesiones, base) {
  const votos = new Map();
  for (const c of agenda) {
    if (!parseIso(c.fecha) || c.extra || c.movida || !Number.isInteger(c.sesion)) continue;
    const idxDia = dias.indexOf(diaSemana(c.fecha));
    if (idxDia < 0) continue;
    const secuencia = (semanaDe(c.fecha, base) - 1) * dias.length + idxDia;
    const off = ((c.sesion - secuencia) % sesiones + sesiones) % sesiones;
    votos.set(off, (votos.get(off) || 0) + 1);
  }
  return [...votos].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0;
}

export function sesionEsperada(estado, fechaIso) {
  const sesiones = estado?.plan?.sesiones?.length || 0;
  if (!sesiones || !parseIso(fechaIso)) return null;
  const dias = diasDelPerfil(estado?.perfil);
  const idxDia = dias.indexOf(diaSemana(fechaIso));
  if (idxDia < 0) return null;
  const base = baseDe(estado, fechaIso);
  const off = desplazamientoRotacion(estado.plan.agenda || [], dias, sesiones, base);
  const secuencia = (semanaDe(fechaIso, base) - 1) * dias.length + idxDia;
  return ((off + secuencia) % sesiones + sesiones) % sesiones;
}

/**
 * Analiza el calendario día a día y devuelve incoherencias en español.
 * Lo usa la herramienta de pruebas; la app usa repararAgenda.
 */
export function analizarAgenda(estado, { fecha = new Date(), diasVista = 21 } = {}) {
  const hoy = aIso(fecha);
  const agenda = Array.isArray(estado?.plan?.agenda) ? estado.plan.agenda : [];
  const sesiones = estado?.plan?.sesiones || [];
  const dias = diasDelPerfil(estado?.perfil);
  const base = baseDe(estado, hoy);
  const hallazgos = [];
  const nombre = i => sesiones[i]?.nombre || `sesión ${i + 1}`;

  for (const c of agenda) {
    if (!parseIso(c.fecha)) { hallazgos.push(`cita ${c.id}: fecha no válida «${c.fecha}»`); continue; }
    if (c.estado === 'hecha' && c.fecha > hoy) {
      hallazgos.push(`${c.fecha} ${nombre(c.sesion)}: marcada hecha en el futuro (se adelantó sin traerla al día en que se hizo); ese día queda consumido y la próxima salta al siguiente`);
    }
    const sem = semanaDe(c.fecha, base);
    if (!c.extra && Number(c.semana) !== sem) {
      hallazgos.push(`${c.fecha} ${nombre(c.sesion)}: dice semana ${c.semana} pero por fecha es la ${sem} (carga/descarga equivocadas)`);
    }
  }
  // Dos pendientes el mismo día sin ser extra.
  const porDia = new Map();
  for (const c of agenda.filter(c => esPendiente(c) && !c.extra && c.estado !== 'reorganizada')) {
    porDia.set(c.fecha, [...(porDia.get(c.fecha) || []), c]);
  }
  for (const [f, cs] of porDia) {
    if (cs.length > 1) hallazgos.push(`${f}: ${cs.length} sesiones pendientes el mismo día (${cs.map(c => nombre(c.sesion)).join(', ')})`);
  }
  // Días de entrenamiento próximos sin cita (y sin movimiento explícito
  // que los haya dejado de descanso a propósito).
  const ocupados = new Set(agenda.map(c => c.fecha));
  const dejados = new Set(agenda.filter(c => c.movida && c.fechaOriginal).map(c => c.fechaOriginal));
  const finCiclo = sumarDias(base, 12 * 7 - 1);
  for (let i = 0; i < diasVista; i++) {
    const f = sumarDias(hoy, i);
    if (f > finCiclo) break; // ciclo terminado: no falta ninguna sesión
    if (f < base) continue; // el ciclo aún no ha empezado
    if (!dias.includes(diaSemana(f)) || ocupados.has(f) || dejados.has(f)) continue;
    const esperada = sesionEsperada(estado, f);
    hallazgos.push(`${f} es día de entrenamiento y no hay sesión; por rotación tocaba ${esperada == null ? 'una sesión' : nombre(esperada)} y la próxima anunciada lo salta`);
  }
  // La próxima anunciada debe ser la primera pendiente desde hoy.
  const prox = proximaCita(agenda, hoy);
  const primera = agenda.filter(c => esPendiente(c) && c.fecha >= hoy)
    .sort((a, b) => a.fecha.localeCompare(b.fecha))[0] || null;
  if ((prox?.id || null) !== (primera?.id || null)) {
    hallazgos.push(`la próxima anunciada no es la primera pendiente del calendario`);
  }
  return hallazgos;
}

/**
 * Repara sin tocar historial ni récords: una cita hecha en el futuro
 * vuelve al día en que se hizo (su historial) y el día de entrenamiento
 * que quedó vacío recupera la sesión que tocaba por rotación. Los
 * movimientos explícitos (movida/fechaOriginal) y las saltadas se
 * respetan. Devuelve { agenda, cambios[] }.
 */
export function repararAgenda(estado, { fecha = new Date() } = {}) {
  const hoy = aIso(fecha);
  const agenda = copiar(Array.isArray(estado?.plan?.agenda) ? estado.plan.agenda : []);
  const sesiones = estado?.plan?.sesiones || [];
  const dias = diasDelPerfil(estado?.perfil);
  const base = baseDe(estado, hoy);
  const historial = Array.isArray(estado?.historial) ? estado.historial : [];
  const cambios = [];
  if (!sesiones.length) return { agenda, cambios };

  for (const c of agenda) {
    if (c.estado === 'hecha' && parseIso(c.fecha) && c.fecha > hoy) {
      const hist = Number.isInteger(c.hist) ? historial[c.hist] : null;
      const fechaReal = hist && parseIso(aIso(hist.fecha)) && aIso(hist.fecha) <= hoy ? aIso(hist.fecha) : null;
      if (fechaReal) {
        cambios.push(`${sesiones[c.sesion]?.nombre || 'Sesión'} estaba marcada hecha el ${c.fecha}; se hizo el ${fechaReal} y vuelve a ese día`);
        c.fecha = fechaReal;
        c.semana = semanaDe(fechaReal, base);
      } else {
        cambios.push(`${sesiones[c.sesion]?.nombre || 'Sesión'} del ${c.fecha} estaba marcada hecha sin historial; vuelve a pendiente`);
        c.estado = 'pendiente';
        delete c.hist;
      }
    }
    // Semana coherente con la fecha tras movimientos antiguos.
    if (parseIso(c.fecha) && !c.extra && c.estado !== 'hecha') {
      const sem = semanaDe(c.fecha, base);
      if (Number(c.semana) !== sem) { c.semana = sem; }
    }
  }

  // Rellenar días de entrenamiento próximos que quedaron sin sesión,
  // salvo que el usuario los dejara de descanso moviendo a propósito.
  const ocupados = new Set(agenda.map(c => c.fecha));
  const dejados = new Set(agenda.filter(c => c.movida && c.fechaOriginal).map(c => c.fechaOriginal));
  const finCiclo = sumarDias(base, 12 * 7 - 1);
  for (let f = hoy < base ? base : hoy; f <= finCiclo; f = sumarDias(f, 1)) {
    if (!dias.includes(diaSemana(f)) || ocupados.has(f) || dejados.has(f)) continue;
    const esperada = sesionEsperada({ ...estado, plan: { ...estado.plan, agenda } }, f);
    if (esperada == null) continue;
    const nueva = {
      id: `reparada-${f}`, fecha: f, semana: semanaDe(f, base),
      sesion: esperada, estado: 'pendiente', reparada: true,
    };
    agenda.push(nueva);
    ocupados.add(f);
    cambios.push(`${f}: faltaba ${sesiones[esperada]?.nombre || 'la sesión'} por rotación y se ha recuperado`);
  }
  agenda.sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)) || String(a.id).localeCompare(String(b.id)));
  return { agenda, cambios };
}
