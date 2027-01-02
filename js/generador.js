// Generador de programas de MiEntrenamiento.
import { EJERCICIOS, EQUIPOS, TECNICA_VOCAB, porId } from './ejercicios.js';

const NIVELES = ['principiante', 'intermedio', 'avanzado'];

export const OBJETIVOS = {
  musculo: { nombre: 'Ganar músculo', icono: 'musculo', series: 3, reps: [8, 12], descanso: 90, desc: 'Cantidad de trabajo moderada-alta (series × repeticiones × kilos).' },
  recomp: { nombre: 'Recomposición corporal', icono: 'bascula', series: 3, reps: [6, 10], descanso: 90, desc: 'Fuerza más un final intenso y corto.', finalizador: true },
  fuerza: { nombre: 'Ganar fuerza', icono: 'pesas', series: 4, reps: [4, 6], descanso: 180, desc: 'Cargas altas y pocas repeticiones.' },
  tonificar: { nombre: 'Verse más firme', icono: 'brillo', series: 3, reps: [12, 15], descanso: 60, desc: 'Muchas repeticiones y descansos cortos para ganar firmeza.' },
  perder: { nombre: 'Perder grasa', icono: 'fuego', series: 3, reps: [12, 15], descanso: 45, desc: 'Trabajo de fuerza para conservar músculo y un final intenso y corto.', finalizador: true },
};

export const METODOS = {
  normal: { nombre: 'Normal', desc: 'Series rectas con la misma carga.' },
  piramide: { nombre: 'Pirámide', desc: 'Cada serie sube la carga y baja las repeticiones.' },
  dropset: { nombre: 'Serie descendente', desc: 'Tras la última serie, baja un 20-30 % la carga y sigue sin descanso hasta no poder hacer otra repetición.' },
  tabata: { nombre: 'Tabata (intervalos cortos)', desc: '8 rondas de 20 s de trabajo y 10 s de descanso (4 minutos en total).' },
};

// Ciclo de 12 semanas en tres fases de 4, con la última semana de cada fase de descarga.
export const SEMANAS_CICLO = 12;
export function fase(semana) {
  const s = ((semana - 1) % SEMANAS_CICLO) + 1;
  const clave = s <= 4 ? 'Acumulación' : s <= 8 ? 'Intensificación' : 'Realización';
  const nombre = s <= 4 ? 'Base: más repeticiones' : s <= 8 ? 'Más carga' : 'Rendimiento máximo';
  return { semana: s, nombre, clave, descarga: s % 4 === 0 };
}

// Huecos de cada tipo de sesión, por orden de prioridad.
const SESIONES = {
  fullA: { nombre: 'Cuerpo completo A', huecos: ['sentadilla', 'empuje_h', 'tiron_v', 'bisagra', 'hombro_lat', 'core', 'biceps'] },
  fullB: { nombre: 'Cuerpo completo B', huecos: ['bisagra', 'empuje_h', 'tiron_h', 'zancada', 'empuje_v', 'biceps', 'triceps', 'core', 'gemelo'] },
  fullC: { nombre: 'Cuerpo completo C', huecos: ['zancada', 'empuje_h', 'tiron_h', 'sentadilla', 'hombro_post', 'biceps', 'core'] },
  torso: { nombre: 'Torso', huecos: ['empuje_h', 'tiron_h', 'empuje_v', 'tiron_v', 'hombro_lat', 'biceps', 'triceps'] },
  pierna: { nombre: 'Pierna', huecos: ['sentadilla', 'bisagra', 'zancada', 'femoral', 'gluteos_aisl', 'gemelo', 'core', 'cuadriceps_aisl'] },
  empuje: { nombre: 'Empuje', huecos: ['empuje_h', 'empuje_v', 'pecho_aisl', 'hombro_lat', 'triceps', 'core'] },
  tiron: { nombre: 'Tirón', huecos: ['tiron_v', 'tiron_h', 'hombro_post', 'biceps', 'core', 'tiron_h'] },
  piernaP: { nombre: 'Pierna', huecos: ['sentadilla', 'bisagra', 'zancada', 'cuadriceps_aisl', 'femoral', 'gemelo'] },
};

// Sesiones por grupos musculares (para trabajar cada músculo 1 vez por semana).
Object.assign(SESIONES, {
  pechoTri: { nombre: 'Pecho y tríceps', huecos: ['empuje_h', 'empuje_h', 'pecho_aisl', 'empuje_v', 'triceps', 'triceps'] },
  espaldaBi: { nombre: 'Espalda y bíceps', huecos: ['tiron_v', 'tiron_h', 'tiron_h', 'hombro_post', 'biceps', 'biceps'] },
  piernaCompleta: { nombre: 'Pierna completa', huecos: ['sentadilla', 'bisagra', 'zancada', 'cuadriceps_aisl', 'femoral', 'gemelo', 'core'] },
  hombrosCore: { nombre: 'Hombros y abdomen', huecos: ['empuje_v', 'hombro_lat', 'hombro_post', 'hombro_lat', 'core', 'core'] },
  pecho: { nombre: 'Pecho', huecos: ['empuje_h', 'empuje_h', 'pecho_aisl', 'pecho_aisl', 'empuje_h', 'empuje_v', 'triceps'] },
  espalda: { nombre: 'Espalda', huecos: ['tiron_v', 'tiron_h', 'tiron_v', 'tiron_h', 'hombro_post'] },
  brazos: { nombre: 'Brazos', huecos: ['biceps', 'triceps', 'biceps', 'triceps', 'core'] },
  cuadriceps: { nombre: 'Pierna: cuádriceps', huecos: ['sentadilla', 'zancada', 'sentadilla', 'cuadriceps_aisl', 'gemelo'] },
  gluteoFemoral: { nombre: 'Pierna: glúteo y femoral', huecos: ['bisagra', 'zancada', 'femoral', 'gluteos_aisl', 'bisagra', 'gemelo', 'core'] },
});

// Reparto según cuántas veces por semana se entrena cada músculo.
export const FRECUENCIAS = {
  auto: { nombre: 'Automática', desc: 'Elijo el reparto más eficaz para tus días.' },
  1: { nombre: '1 vez', desc: 'Un grupo muscular por día. Sesiones con mucho trabajo por músculo.' },
  2: { nombre: '2 veces', desc: 'El equilibrio recomendado para ganar músculo y fuerza.' },
  3: { nombre: '3 veces', desc: 'Cuerpo completo o torso/pierna. Menos trabajo por sesión, más práctica.' },
};
const DIVISIONES_FREC = {
  1: {
    1: ['fullA'], 2: ['torso', 'pierna'], 3: ['empuje', 'tiron', 'piernaCompleta'],
    4: ['pechoTri', 'espaldaBi', 'piernaCompleta', 'hombrosCore'],
    5: ['pecho', 'espalda', 'piernaCompleta', 'hombrosCore', 'brazos'],
    6: ['pecho', 'espalda', 'cuadriceps', 'hombrosCore', 'brazos', 'gluteoFemoral'],
  },
  2: {
    2: ['fullA', 'fullB'], 3: ['torso', 'pierna', 'fullC'], 4: ['torso', 'pierna', 'torso', 'pierna'],
    5: ['empuje', 'tiron', 'piernaP', 'torso', 'pierna'], 6: ['empuje', 'tiron', 'piernaP', 'empuje', 'tiron', 'piernaP'],
  },
  3: {
    3: ['fullA', 'fullB', 'fullC'], 4: ['torso', 'pierna', 'fullA', 'fullB'], 5: ['fullA', 'fullB', 'fullC', 'torso', 'pierna'],
    6: ['torso', 'pierna', 'torso', 'pierna', 'torso', 'pierna'],
  },
};
// Frecuencias posibles con un número de días (no se puede trabajar un músculo más veces que días).
export const frecuenciaPosible = (f, dias) => f === 'auto' || Boolean(DIVISIONES_FREC[f]?.[dias]);

const DIVISIONES = {
  1: ['fullA'],
  2: ['fullA', 'fullB'],
  3: ['fullA', 'fullB', 'fullC'],
  4: ['torso', 'pierna', 'torso', 'pierna'],
  5: ['empuje', 'tiron', 'piernaP', 'torso', 'pierna'],
  6: ['empuje', 'tiron', 'piernaP', 'empuje', 'tiron', 'piernaP'],
};

// Hueco que refuerza cada músculo cuando el usuario lo prioriza.
const HUECO_ENFOQUE = {
  pecho: 'pecho_aisl', espalda: 'tiron_h', hombros: 'hombro_lat', biceps: 'biceps', triceps: 'triceps',
  cuadriceps: 'cuadriceps_aisl', femorales: 'femoral', gluteos: 'bisagra', gemelos: 'gemelo', abdomen: 'core', antebrazos: 'antebrazo',
};

// ---- Equipamiento universal (fase E, 2.50) ----
// Preset de «Tu gimnasio» (perfil.equipamiento). Cada preset declara de
// forma explícita qué material incluye y qué implementos/manerales excluye
// aunque su equipo genérico esté incluido (p. ej. el Smith va como
// 'maquinas' y la barra Z como 'barra'). Sin preset elegido se mantiene el
// comportamiento anterior (lugar/equipo del cuestionario), para no romper
// a quien ya tiene programa. Cambiar de preset no toca el programa actual
// ni los récords: solo afecta a programas nuevos y a sustituciones.
export const EQUIPAMIENTO = {
  comercial: {
    nombre: 'Comercial completo',
    desc: 'Todo el material: barra, mancuernas, banco, máquinas, polea, multipower (Smith), barra Z y agarres de polea.',
    equipo: Object.keys(EQUIPOS), implementosExcluidos: [], maneralesExcluidos: [],
  },
  basico: {
    nombre: 'Básico',
    desc: 'Barra, mancuernas, banco, máquinas guiadas, polea, barra de dominadas, paralelas y bandas. Sin multipower (Smith), sin barra Z y sin pesa rusa (kettlebell).',
    equipo: ['barra', 'mancuernas', 'banco', 'maquinas', 'polea', 'dominadas', 'bandas', 'paralelas'],
    implementosExcluidos: ['smith', 'barra-z'], maneralesExcluidos: [],
  },
  casa: {
    nombre: 'Casa con mancuernas',
    desc: 'Mancuernas, banco y peso corporal. Sin barra, máquinas, polea, multipower (Smith) ni banco romano.',
    equipo: ['mancuernas', 'banco'], implementosExcluidos: ['banco-romano'], maneralesExcluidos: [],
  },
  corporal: {
    nombre: 'Peso corporal',
    desc: 'Sin material; solo un banco o silla de casa como apoyo, sin banco romano.',
    equipo: ['banco'], implementosExcluidos: ['banco-romano'], maneralesExcluidos: [],
  },
};

// Extras que el usuario puede declarar que sí tiene (perfil.equipamientoExtras):
// añaden material o levantan una exclusión del preset (barra Z, Smith…).
export const EQUIPAMIENTO_EXTRAS = {
  'barra-z': 'Barra Z', smith: 'Multipower (Smith)', kettlebell: 'Pesa rusa (kettlebell)',
  maquinas: 'Máquinas guiadas', polea: 'Polea', barra: 'Barra y discos',
  dominadas: 'Barra de dominadas', bandas: 'Bandas elásticas',
  paralelas: 'Barras paralelas', rueda: 'Rueda abdominal', comba: 'Comba',
};

const presetDe = perfil => EQUIPAMIENTO[perfil?.equipamiento] || null;
const extrasDe = perfil => (perfil?.equipamientoExtras || []).filter(x => x in EQUIPAMIENTO_EXTRAS);

export function equipoDisponible(perfil) {
  const preset = presetDe(perfil);
  if (preset) {
    const eq = new Set(preset.equipo);
    extrasDe(perfil).forEach(x => { if (x in EQUIPOS) eq.add(x); });
    return eq;
  }
  // Sin perfil todavía (biblioteca antes de crear el programa) no hay
  // equipamiento declarado: la ficha del ejercicio se pinta igual y
  // las alternativas salen sin material, no se cae la pantalla (2.74).
  if (perfil?.lugar === 'gimnasio') return new Set(Object.keys(EQUIPOS));
  return new Set(perfil?.equipo || []);
}

// ¿Puede hacerse este ejercicio con el equipamiento declarado? Además del
// equipo genérico, respeta las exclusiones de implemento/maneral del preset
// salvo que el usuario lo haya declarado como extra.
// Un extra de implemento cubre su equipo genérico solo para ese implemento:
// declarar barra Z no desbloquea la sentadilla con barra, ni el Smith todas
// las máquinas guiadas.
const EXTRA_CUBRE = { 'barra-z': 'barra', smith: 'maquinas' };
export function compatibleEquipamiento(ej, perfil, equipo = equipoDisponible(perfil)) {
  const extras = extrasDe(perfil);
  const faltantes = ej.equipo.filter(q => !equipo.has(q));
  if (faltantes.length && !faltantes.every(q => EXTRA_CUBRE[ej.tecnica?.implemento] === q && extras.includes(ej.tecnica.implemento))) return false;
  const preset = presetDe(perfil);
  // Sin preset (perfil antiguo o sesión a la carta en casa): un banco o
  // silla de casa no es un banco romano; solo entra en gimnasio.
  if (!preset) return ej.tecnica?.implemento !== 'banco-romano' || perfil?.lugar === 'gimnasio';
  const t = ej.tecnica || {};
  if (t.implemento && preset.implementosExcluidos.includes(t.implemento) && !extras.includes(t.implemento)) return false;
  if (t.maneral && preset.maneralesExcluidos.includes(t.maneral) && !extras.includes(t.maneral)) return false;
  return true;
}

export function candidatos(patron, perfil, equipo = equipoDisponible(perfil)) {
  const nivel = NIVELES.indexOf(perfil?.nivel || 'principiante');
  return EJERCICIOS.filter(e =>
    !e.soloBiblioteca &&
    e.patron === patron &&
    compatibleEquipamiento(e, perfil, equipo) &&
    NIVELES.indexOf(e.nivelMin || 'principiante') <= nivel);
}

// ---- Diversidad de variante (fase E) ----
// Al elegir entre candidatos del mismo hueco se puntúa que la variante
// aporte algo distinto de lo ya elegido en la sesión y en la semana:
// otro implemento, otro agarre, otro ángulo de banco y otro lado
// (unilateral/bilateral). Repetir implemento+agarre del mismo patrón
// penaliza fuerte: es casi el mismo ejercicio. Determinista: a igualdad
// de puntos manda la rotación por uso del patrón, como antes.
const claveInclinacion = e => typeof e.tecnica?.inclinacion === 'number' ? e.tecnica.inclinacion : null;
export function puntuacionDiversidad(ej, contexto = []) {
  const t = ej.tecnica || {};
  let puntos = 0;
  for (const otro of contexto) {
    const o = otro.tecnica || {};
    const mismoPatron = otro.patron === ej.patron;
    const peso = mismoPatron ? 1 : 0.35; // la semana también cuenta, menos
    if (t.implemento && o.implemento) puntos += (t.implemento !== o.implemento ? 3 : -2) * peso;
    if (t.agarre && o.agarre) puntos += (t.agarre !== o.agarre ? 2 : -2) * peso;
    const inc = claveInclinacion(ej), incO = claveInclinacion(otro);
    if (inc !== null && incO !== null) puntos += (inc !== incO ? 2 : -1) * peso;
    if (t.lado && o.lado) puntos += (t.lado !== o.lado ? 1 : 0) * peso;
    if (t.posicion && o.posicion && t.posicion !== o.posicion) puntos += 0.5 * peso;
    if (mismoPatron && t.implemento && t.implemento === o.implemento && t.agarre && t.agarre === o.agarre) puntos -= 4;
  }
  return puntos;
}
// Frescura por músculo como filtro SUAVE (fase K): puntúa, nunca excluye.
// `frescura` es { musculo: { pct, estado } } de stats.js (o null). Un
// músculo cargado resta; uno listo suma un poco; sin dato no mueve nada,
// para no inventar recuperación donde no hay historial.
export function puntuacionFrescura(ej, frescura) {
  if (!frescura || !ej?.musculos?.length) return 0;
  const f = frescura[ej.musculos[0]];
  if (!f || f.estado === 'sin-dato' || typeof f.pct !== 'number') return 0;
  if (f.pct < 50) return -6;
  if (f.pct < 75) return -3;
  if (f.pct >= 90) return 1;
  return 0;
}
function elegirCandidato(lista, contexto, rotacion = 0, frescura = null) {
  if (!lista.length) return null;
  let mejor = null, mejorPuntos = -Infinity;
  lista.forEach((ej, idx) => {
    // Desempate por rotación: el orden de catálogo rota según el uso del
    // patrón, para que sesiones repetidas no salgan idénticas.
    const orden = (idx - rotacion % lista.length + lista.length) % lista.length;
    const puntos = puntuacionDiversidad(ej, contexto) + puntuacionFrescura(ej, frescura) - orden * 0.01;
    if (puntos > mejorPuntos) { mejorPuntos = puntos; mejor = ej; }
  });
  return mejor;
}

// Descanso recomendado (segundos) según objetivo, tipo de ejercicio y nivel.
export function descansoRecomendado(ej, perfil = {}) {
  const obj = OBJETIVOS[perfil.objetivo] || OBJETIVOS.musculo;
  let d = obj.descanso;
  if (!ej?.compuesto) d = Math.min(d, 75);
  if (ej?.tipo === 'tiempo') d = Math.min(d, 60);
  if (ej?.patron === 'metabolico') d = 30;
  if (perfil.nivel === 'principiante') d = Math.round(d * 0.9);
  if (perfil.nivel === 'avanzado') d = Math.round(d * 1.1);
  // Menos de 75 s en un ejercicio compuesto resta rendimiento.
  if (ej?.compuesto && ej.tipo !== 'tiempo' && ej.patron !== 'metabolico') d = Math.max(75, d);
  return Math.max(20, Math.round(d / 5) * 5);
}

const PATRONES_FUERZA = new Set(['sentadilla', 'bisagra', 'empuje_h', 'empuje_v', 'tiron_h', 'tiron_v']);
function esBasicoDeFuerza(ej) {
  return PATRONES_FUERZA.has(ej.patron) && ej.equipo.some(q => q === 'barra' || q === 'maquinas' || q === 'mancuernas');
}

// Prescripción base de un ejercicio dentro del programa.
export function prescripcion(ej, perfil, enfoque = perfil.enfoque || []) {
  const obj = OBJETIVOS[perfil.objetivo];
  let series = obj.series + (perfil.nivel === 'principiante' ? -1 : perfil.nivel === 'avanzado' ? 1 : 0);
  let [min, max] = obj.reps;
  let descanso = descansoRecomendado(ej, perfil);
  if (perfil.objetivo === 'fuerza' && ej.compuesto) {
    // Las series pesadas solo tienen sentido donde se puede cargar.
    if (!esBasicoDeFuerza(ej)) { min = 8; max = 12; descanso = Math.min(descanso, 100); }
    else if ((perfil.nivel || 'principiante') === 'principiante') { min = 6; max = 8; }
  }
  if (!ej.compuesto) {
    min = Math.max(min, 8) + 2; max = Math.max(max, 12) + 3;
    series = Math.min(series, 3);
  }
  if (ej.musculos.some(m => enfoque.includes(m))) series += 1;
  series = Math.max(2, series);
  const base = { id: ej.id, series, metodo: 'normal', foco: ej.musculos.some(m => enfoque.includes(m)) };
  if (ej.tipo === 'tiempo') {
    const seg = perfil.nivel === 'principiante' ? 30 : perfil.nivel === 'avanzado' ? 60 : 45;
    return { ...base, tipo: 'tiempo', repsMin: seg, repsMax: seg, descanso };
  }
  if (ej.patron === 'metabolico') return { ...base, tipo: 'reps', repsMin: 10, repsMax: 15, descanso: 30 };
  return { ...base, tipo: 'reps', repsMin: min, repsMax: max, descanso };
}

// Ajusta la prescripción a la semana del ciclo (fase y descarga).
export function prescribir(item, semana) {
  const f = fase(semana);
  const ej = porId[item.id];
  let { series, repsMin, repsMax, descanso } = item;
  if (item.tipo !== 'tiempo' && ej?.compuesto && item.metodo !== 'tabata') {
    if (f.clave === 'Acumulación') { repsMin += 2; repsMax += 2; descanso = Math.max(60, descanso - 15); }
    if (f.clave === 'Realización') { repsMin = Math.max(3, repsMin - 2); repsMax = Math.max(4, repsMax - 2); descanso += 30; }
  }
  if (f.descarga) series = Math.max(1, series - 1);
  return { ...item, series, repsMin, repsMax, descanso, fase: f };
}

// Duración estimada en minutos: ~40 s por serie + descansos + 1 min de cambio por ejercicio.
export function duracionEstimada(ejercicios) {
  const seg = (ejercicios || []).reduce((t, e) => {
    if (e.metodo === 'tabata') return t + 240 + 60;
    // En la sesión en curso `series` es la lista de filas, no un número.
    const n = Array.isArray(e.series) ? e.series.length : (Number(e.series) || 0);
    const trabajo = e.tipo === 'tiempo' && Number.isFinite(e.repsMax) ? e.repsMax : 40;
    const descanso = Number.isFinite(e.descanso) ? e.descanso : 0;
    return t + n * trabajo + Math.max(0, n - 1) * descanso + 60 + (e.metodo === 'dropset' ? 45 : 0);
  }, 0);
  return Math.round(seg / 60) + 5; // + calentamiento
}

// Regla de duración aprobada por Daniel (2027-01-01): banda ±10 % de
// lo pedido. Si sobra, recorta como antes. Si falta: primero +1 serie
// a los accesorios, después un ejercicio más de los mismos huecos,
// después +1 serie a los compuestos; el finalizador solo va al final
// (ya lo añade construirSesion si el objetivo lo pide). Topes de
// volumen por nivel para no llenar minutos a base de series imposibles.
export const TOPES_VOLUMEN = {
  principiante: { seriesSesion: 32, seriesAccesorio: 4, seriesCompuesto: 5, ejercicios: 7 },
  intermedio: { seriesSesion: 40, seriesAccesorio: 4, seriesCompuesto: 5, ejercicios: 10 },
  avanzado: { seriesSesion: 46, seriesAccesorio: 5, seriesCompuesto: 6, ejercicios: 10 },
};
export function ajustarDuracion(ejercicios, minutos, { nivel = 'intermedio', anadirEjercicio = null } = {}) {
  const pedida = Number(minutos) || 60;
  const tope = TOPES_VOLUMEN[nivel] || TOPES_VOLUMEN.intermedio;
  let lista = ejercicios.map(e => ({ ...e }));
  const techo = pedida * 1.1, suelo = pedida * 0.9;
  while (duracionEstimada(lista) > techo && lista.length > 3) {
    let idx = -1;
    for (let i = lista.length - 1; i >= 0; i--) if (!lista[i].foco && !lista[i].final && !porId[lista[i].id]?.compuesto) { idx = i; break; }
    if (idx === -1) for (let i = lista.length - 1; i >= 0; i--) if (!lista[i].foco && !lista[i].final) { idx = i; break; }
    if (idx === -1) idx = lista.length - 1;
    lista.splice(idx, 1);
  }
  let guard = 50;
  while (duracionEstimada(lista) > techo && guard--) {
    const e = [...lista].sort((a, b) => b.series - a.series)[0];
    if (!e || e.series <= 2) break;
    e.series--;
  }
  const totalSeries = () => lista.reduce((t, e) => t + (e.metodo === 'tabata' ? 0 : e.series), 0);
  const subirSerie = compuesto => {
    const cand = lista.filter(e => !e.final && e.metodo !== 'tabata'
      && Boolean(porId[e.id]?.compuesto) === compuesto
      && e.series < (compuesto ? tope.seriesCompuesto : tope.seriesAccesorio))
      .sort((a, b) => a.series - b.series)[0];
    if (!cand || totalSeries() >= tope.seriesSesion) return false;
    cand.series++;
    return true;
  };
  guard = 60;
  while (duracionEstimada(lista) < suelo && guard--) {
    if (subirSerie(false)) continue;
    if (anadirEjercicio && lista.length < tope.ejercicios && totalSeries() < tope.seriesSesion) {
      const nuevo = anadirEjercicio(new Set(lista.map(e => e.id)));
      if (nuevo) {
        const fin = lista.findIndex(e => e.final);
        if (fin === -1) lista.push(nuevo); else lista.splice(fin, 0, nuevo);
        continue;
      }
    }
    if (subirSerie(true)) continue;
    break;
  }
  return lista;
}

const BASICOS_PRINCIPIANTE = new Set(`
  prensa prensa-horizontal sentadilla-goblet sentadilla-peso
  rumano-mancuernas hip-thrust-maquina hip-thrust-mancuerna puente-gluteo extension-lumbar-romano
  zancada-atras zancada-mancuernas subida-cajon
  press-maquina press-mancuernas press-inclinado-mancuernas flexiones flexiones-manos-elevadas flexiones-bandas
  press-hombro-maquina press-hombro-mancuernas press-hombro-bandas pike
  remo-polea remo-maquina remo-mancuerna remo-invertido remo-bandas
  jalon jalon-neutro-estrecho jalon-maquina jalon-bandas pullover-mancuerna superman
  pec-deck aperturas-mancuernas
  laterales-maquina elevaciones-laterales elevaciones-laterales-sentado laterales-bandas
  aperturas-posteriores-maquina face-pull pajaro ytw
  curl-mancuernas curl-polea curl-biceps-maquina curl-martillo curl-bandas curl-toalla
  extension-triceps-polea extension-triceps-cuerda extension-triceps-maquina press-frances triceps-bandas extension-triceps-corporal-rodillas
  plancha dead-bug plancha-lateral crunch-suelo crunch-maquina
  gemelos-maquina gemelos-pie gemelos-prensa gemelos-una-pierna
  curl-femoral curl-femoral-sentado
  extension-cuadriceps sentadilla-pared
  abductores-maquina puente-gluteo-una-pierna
  bicicleta-estatica jumping-jacks
`.trim().split(/\s+/));

export function preferirBasicos(lista, perfil) {
  if ((perfil?.nivel || 'principiante') !== 'principiante') return lista;
  let basicos = lista.filter(e => BASICOS_PRINCIPIANTE.has(e.id));
  // Con máquinas o polea, las bandas quedan para el final.
  const equipo = equipoDisponible(perfil);
  if (equipo.has('maquinas') || equipo.has('polea')) {
    const sinBandas = basicos.filter(e => !e.equipo.includes('bandas'));
    if (sinBandas.length) basicos = sinBandas;
  }
  return basicos.length ? basicos : lista;
}

// ---- Reparto semanal del volumen ----
// Series por músculo y semana: 1 si es el principal y 0,5 si es secundario.
// El margen es [mínimo, máximo] por nivel; el músculo prioritario sube 4.
export const VOLUMEN_SEMANAL = {
  principiante: { grande: [8, 12], brazo: [6, 12], pequeno: [4, 10] },
  intermedio: { grande: [10, 16], brazo: [8, 14], pequeno: [4, 12] },
  avanzado: { grande: [14, 20], brazo: [10, 18], pequeno: [6, 14] },
};
const GRUPO_MUSCULO = {
  pecho: 'grande', espalda: 'grande', cuadriceps: 'grande', femorales: 'grande', gluteos: 'grande', hombros: 'grande',
  biceps: 'brazo', triceps: 'brazo', gemelos: 'pequeno', abdomen: 'pequeno',
};
// Techo: se puede pasar del margen para cumplir el tiempo, pero no de aquí.
const TECHO_SEMANAL = { principiante: 18, intermedio: 22, avanzado: 26 };
const PESO_GRUPO = { grande: 3, brazo: 1, pequeno: 0.4 };
const PATRONES_OBLIGADOS = ['sentadilla', 'bisagra', 'femoral', 'empuje_h', 'tiron_h', 'empuje_v', 'tiron_v'];
const MAX_SERIES_MUSCULO_SESION = 11;

export function volumenSemanal(sesiones) {
  const v = {};
  for (const s of sesiones) for (const e of s.ejercicios) {
    if (e.metodo === 'tabata') continue;
    (porId[e.id]?.musculos || []).forEach((m, i) => { v[m] = (v[m] || 0) + e.series * (i ? 0.5 : 1); });
  }
  return v;
}

function limitesSeries(e, nivel) {
  const t = TOPES_VOLUMEN[nivel];
  return [2, porId[e.id]?.compuesto ? t.seriesCompuesto : t.seriesAccesorio];
}

// Cuanto menor, mejor: volumen fuera de margen, patrones básicos que
// faltan y sesiones fuera del tiempo pedido.
function costeSemana(sesiones, perfil, obligados) {
  const nivel = VOLUMEN_SEMANAL[perfil.nivel] ? perfil.nivel : 'principiante';
  const enfoque = perfil.enfoque || [];
  const pedida = Number(perfil.duracion) || 60;
  const tope = TOPES_VOLUMEN[nivel];
  const v = volumenSemanal(sesiones);
  let coste = 0;
  for (const [m, grupo] of Object.entries(GRUPO_MUSCULO)) {
    let [min, max] = VOLUMEN_SEMANAL[nivel][grupo];
    if (enfoque.includes(m)) { min += 4; max += 4; }
    const x = v[m] || 0;
    const peso = PESO_GRUPO[grupo] * (enfoque.includes(m) ? 2 : 1);
    if (x < min) coste += peso * (min - x) ** 2;
    if (x > max) coste += 0.15 * peso * (x - max) ** 2;
    const techo = TECHO_SEMANAL[nivel] + (enfoque.includes(m) ? 4 : 0);
    if (x > techo) coste += 4 * peso * (x - techo) ** 2;
    coste += 0.02 * peso * (x - (min + max) / 2) ** 2;
  }
  const patrones = new Set();
  for (const s of sesiones) {
    const porMusculo = {};
    let series = 0;
    for (const e of s.ejercicios) {
      const ej = porId[e.id];
      patrones.add(ej.patron);
      if (e.metodo === 'tabata') continue;
      series += e.series;
      if (!ej.compuesto && e.series > 3) coste += 2 * (e.series - 3);
      porMusculo[ej.musculos[0]] = (porMusculo[ej.musculos[0]] || 0) + e.series;
    }
    for (const x of Object.values(porMusculo)) if (x > MAX_SERIES_MUSCULO_SESION) coste += 3 * (x - MAX_SERIES_MUSCULO_SESION) ** 2;
    if (series > tope.seriesSesion) coste += 1000 * (series - tope.seriesSesion);
    const d = duracionEstimada(s.ejercicios);
    if (d > pedida * 1.1) coste += 1000 + 60 * (d - pedida * 1.1);
    if (d < pedida * 0.9) coste += 6 * (pedida * 0.9 - d) ** 2;
    coste += 0.01 * (d - pedida) ** 2;
  }
  for (const p of obligados) if (!patrones.has(p)) coste += 150;
  return coste;
}

// Búsqueda voraz: en cada paso aplica el cambio que más mejora la semana
// (subir o bajar una serie, añadir, quitar o sustituir un ejercicio).
function equilibrarSemana(sesiones, claves, perfil, equipo, frescura) {
  const nivel = VOLUMEN_SEMANAL[perfil.nivel] ? perfil.nivel : 'principiante';
  const maxEjercicios = TOPES_VOLUMEN[nivel].ejercicios;
  const todos = [...new Set(Object.values(SESIONES).flatMap(x => x.huecos))];
  const permitidos = claves.map(clave => clave.startsWith('full') ? todos
    : [...new Set([...SESIONES[clave].huecos, ...(clave === 'torso' ? ['hombro_post', 'pecho_aisl'] : []),
      ...(clave.startsWith('pierna') ? ['core', 'gluteos_aisl', 'femoral'] : [])])]);
  const obligados = PATRONES_OBLIGADOS.filter(p => candidatos(p, perfil, equipo).length
    && permitidos.some(x => x.includes(p)));
  const limitePatron = (i, p) => Math.max(2, SESIONES[claves[i]].huecos.filter(h => h === p).length);
  const cache = new Map();
  const opcion = (i, patron, fuera) => {
    const usados = new Set(sesiones[i].ejercicios.filter(e => e !== fuera).map(e => e.id));
    const k = `${i}|${patron}|${[...usados].join()}`;
    if (!cache.has(k)) {
      const lista = candidatos(patron, perfil, equipo).filter(e => !usados.has(e.id));
      const contexto = sesiones.flatMap(s => s.ejercicios.map(e => porId[e.id]));
      const ej = elegirCandidato(preferirBasicos(lista, perfil), contexto, 0, frescura);
      cache.set(k, ej ? prescripcion(ej, perfil, perfil.enfoque || []) : null);
    }
    return cache.get(k);
  };
  let actual = costeSemana(sesiones, perfil, obligados);
  for (let paso = 0; paso < 400; paso++) {
    let mejor = null, mejorCoste = actual - 0.01;
    const probar = (i, lista) => {
      const antes = sesiones[i].ejercicios;
      sesiones[i].ejercicios = lista;
      const c = costeSemana(sesiones, perfil, obligados);
      sesiones[i].ejercicios = antes;
      if (c < mejorCoste) { mejorCoste = c; mejor = { i, lista }; }
    };
    sesiones.forEach((s, i) => {
      const lista = s.ejercicios;
      const normales = lista.filter(e => !e.final).length;
      const cuantos = p => lista.filter(e => porId[e.id].patron === p).length;
      lista.forEach((e, k) => {
        if (e.final) return;
        const [min, max] = limitesSeries(e, nivel);
        for (const d of [1, -1]) {
          const n = e.series + d;
          if (n >= min && n <= max) probar(i, lista.map((x, j) => (j === k ? { ...x, series: n } : x)));
        }
        if (e.foco) return;
        if (normales > 3) probar(i, lista.filter((x, j) => j !== k));
      });
      for (const p of permitidos[i]) {
        if (normales < maxEjercicios - (lista.length - normales) && cuantos(p) < limitePatron(i, p)) {
          const nuevo = opcion(i, p);
          if (nuevo) probar(i, [...lista, nuevo]);
        }
        lista.forEach((e, k) => {
          if (e.final || e.foco || porId[e.id].patron === p || cuantos(p) >= limitePatron(i, p)) return;
          const nuevo = opcion(i, p, e);
          if (nuevo) probar(i, lista.map((x, j) => (j === k ? nuevo : x)));
        });
      }
    });
    if (!mejor) break;
    sesiones[mejor.i].ejercicios = mejor.lista;
    actual = mejorCoste;
  }
  // Orden: prioridad, compuestos, aislamiento y el bloque final.
  const rango = e => (e.final ? 3 : e.foco ? 0 : porId[e.id].compuesto ? 1 : 2);
  sesiones.forEach(s => { s.ejercicios.sort((a, b) => rango(a) - rango(b)); });
  return sesiones;
}

function construirSesion(nombre, huecos, perfil, usoPatron, equipo, contextoSemana = [], frescura = null) {
  const enfoque = perfil.enfoque || [];
  const max = perfil.nivel === 'principiante' ? 7 : 9;
  const usados = new Set();
  const elegidos = []; // ejercicios de esta sesión, para puntuar diversidad
  let ejercicios = [];
  for (const h of huecos) {
    if (ejercicios.length >= max) break;
    const lista = candidatos(h, perfil, equipo).filter(e => !usados.has(e.id));
    if (!lista.length) continue;
    const n = usoPatron[h] || 0;
    usoPatron[h] = n + 1;
    const ej = elegirCandidato(preferirBasicos(lista, perfil), [...contextoSemana, ...elegidos], n, frescura);
    usados.add(ej.id);
    elegidos.push(ej);
    ejercicios.push(prescripcion(ej, perfil, enfoque));
  }
  // Los ejercicios de los músculos prioritarios pasan al principio.
  ejercicios = [...ejercicios.filter(e => e.foco), ...ejercicios.filter(e => !e.foco)];
  // Enfoque abdominal: bloque de abdomen y tronco al final.
  if (enfoque.includes('abdomen')) {
    for (let k = 0; k < 2; k++) {
      const lista = candidatos('core', perfil, equipo).filter(e => !usados.has(e.id));
      const e = elegirCandidato(preferirBasicos(lista, perfil), [...contextoSemana, ...elegidos], k, frescura);
      if (!e) break;
      usados.add(e.id); elegidos.push(e); ejercicios.push(prescripcion(e, perfil, enfoque));
    }
  }
  // Perder grasa y recomposición terminan con un bloque metabólico (Tabata).
  if (OBJETIVOS[perfil.objetivo]?.finalizador) {
    const met = elegirCandidato(preferirBasicos(candidatos('metabolico', perfil, equipo).filter(e => !usados.has(e.id)), perfil), [...contextoSemana, ...elegidos], 0, frescura);
    if (met) { elegidos.push(met); ejercicios.push({ ...prescripcion(met, perfil, enfoque), metodo: 'tabata', final: true }); }
  }
  contextoSemana.push(...elegidos);
  return { nombre, duracionPedida: perfil.duracion || 60, ejercicios };
}

export function generarPrograma(perfil, { frescura = null } = {}) {
  const dias = perfil.diasSemana?.length || 3;
  const enfoque = perfil.enfoque || [];
  const usoPatron = {};
  const contextoSemana = []; // variantes ya elegidas en la semana (diversidad)
  const equipo = equipoDisponible(perfil);

  const d = Math.min(6, Math.max(1, dias));
  const division = DIVISIONES_FREC[perfil.frecuencia]?.[d] || DIVISIONES[d];
  const sesiones = division.map(clave => {
    const plantilla = SESIONES[clave];
    const huecos = [...plantilla.huecos];
    for (const m of enfoque) {
      const h = HUECO_ENFOQUE[m];
      if (h && h !== 'core' && !huecos.slice(0, 4).includes(h)) huecos.splice(Math.min(3, huecos.length), 0, h);
    }
    return construirSesion(plantilla.nombre, huecos, perfil, usoPatron, equipo, contextoSemana, frescura);
  });

  equilibrarSemana(sesiones, division, perfil, equipo, frescura);

  const cuenta = {};
  sesiones.forEach(s => { cuenta[s.nombre] = (cuenta[s.nombre] || 0) + 1; });
  const visto = {};
  sesiones.forEach(s => {
    if (cuenta[s.nombre] > 1 && !/ [A-C]$/.test(s.nombre)) {
      visto[s.nombre] = (visto[s.nombre] || 0) + 1;
      s.nombre += ' ' + 'ABC'[visto[s.nombre] - 1];
    }
  });

  const plan = { creado: new Date().toISOString(), inicio: perfil.inicio, sesiones };
  plan.agenda = generarAgenda(plan, perfil);
  return plan;
}

// ---- Fechas (formato YYYY-MM-DD en hora local) ----
export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const deIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const hoyIso = () => iso(new Date());
export function lunes(fechaIso) {
  const d = deIso(fechaIso); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d);
}
export function sumarDias(fechaIso, n) { const d = deIso(fechaIso); d.setDate(d.getDate() + n); return iso(d); }

// Reparte las sesiones del ciclo en los días de la semana elegidos (0 = lunes).
export function generarAgenda(plan, perfil) {
  const dias = [...(perfil.diasSemana || [0, 2, 4])].sort((a, b) => a - b);
  const inicio = perfil.inicio || hoyIso();
  let lun = lunes(inicio);
  // Si en la semana de inicio ya no queda ningún día de entrenamiento, el ciclo empieza el lunes siguiente.
  if (!dias.some(d => sumarDias(lun, d) >= inicio)) lun = sumarDias(lun, 7);
  plan.base = lun;
  const agenda = [];
  for (let s = 0; s < SEMANAS_CICLO; s++) {
    dias.forEach((d, idxDia) => {
      const fecha = sumarDias(lun, s * 7 + d);
      if (fecha < inicio) return;
      // La rotación se ancla al día de la semana (lunes = primera sesión
      // de la división), no a «la primera cita que se genera»: si el plan
      // empieza un miércoles, el lunes siguiente sigue siendo la primera.
      const secuencia = s * dias.length + idxDia;
      agenda.push({ id: `${s + 1}-${d}`, fecha, semana: s + 1, sesion: secuencia % plan.sesiones.length, estado: 'pendiente' });
    });
  }
  return agenda;
}

// Sesión a la carta: músculos elegidos, material y duración.
const HUECOS_MUSCULO = {
  pecho: ['empuje_h', 'pecho_aisl'], espalda: ['tiron_v', 'tiron_h'], hombros: ['empuje_v', 'hombro_lat', 'hombro_front', 'hombro_post'],
  biceps: ['biceps'], triceps: ['triceps'], cuadriceps: ['sentadilla', 'zancada', 'cuadriceps_aisl'],
  femorales: ['bisagra', 'femoral'], gluteos: ['bisagra', 'zancada', 'gluteos_aisl'], gemelos: ['gemelo'], abdomen: ['core', 'core'],
};
export function sesionALaCarta({ musculos, lugar, equipo, duracion, nombre }, perfil, { frescura = null } = {}) {
  // La elección explícita de esta sesión (gimnasio/casa y material) manda
  // sobre el preset de «Tu gimnasio».
  const p = { ...perfil, lugar, equipo, duracion, enfoque: [] };
  delete p.equipamiento; delete p.equipamientoExtras;
  const eq = equipoDisponible(p);
  const huecos = [];
  const colas = musculos.map(m => [...(HUECOS_MUSCULO[m] || [])]);
  while (colas.some(c => c.length)) colas.forEach(c => { if (c.length) huecos.push(c.shift()); });
  const s = construirSesion(nombre || 'Sesión a la carta', huecos, p, {}, eq, [], frescura);
  s.personal = true;
  return s;
}

// Sustituciones por cercanía real (fase E): mismo patrón siempre, y se
// ordenan por músculos compartidos y técnica parecida (implemento, agarre,
// ángulo, lado, posición, compuesto y tipo), solo entre los compatibles
// con el equipamiento declarado. Cada alternativa lleva su porqué visible
// en `motivo` para enseñarlo en la UI. Devuelve copias: el catálogo no se
// muta.
export function cercania(ej, otro) {
  const t = ej.tecnica || {}, o = otro.tecnica || {};
  let puntos = 0;
  const compartidos = otro.musculos.filter(m => ej.musculos.includes(m));
  puntos += compartidos.length * 4;
  if (otro.musculos[0] === ej.musculos[0]) puntos += 3;
  if (Boolean(otro.compuesto) === Boolean(ej.compuesto)) puntos += 2;
  if ((otro.tipo || 'reps') === (ej.tipo || 'reps')) puntos += 2;
  if (t.implemento && t.implemento === o.implemento) puntos += 3;
  if (t.agarre && t.agarre === o.agarre) puntos += 3;
  const inc = claveInclinacion(ej), incO = claveInclinacion(otro);
  if (inc !== null && incO !== null) puntos += inc === incO ? 2 : Math.abs(inc - incO) <= 15 ? 1 : 0;
  if (t.lado && t.lado === o.lado) puntos += 1;
  if (t.posicion && t.posicion === o.posicion) puntos += 1;
  if (t.maneral && t.maneral === o.maneral) puntos += 1;
  return puntos;
}
function motivoSustitucion(ej, otro) {
  const t = ej.tecnica || {}, o = otro.tecnica || {};
  const v = TECNICA_VOCAB;
  const partes = ['mismo patrón'];
  const compartidos = otro.musculos.filter(m => ej.musculos.includes(m));
  if (compartidos.length) partes.push(compartidos.length === ej.musculos.length && compartidos.length === otro.musculos.length ? 'mismos músculos' : 'músculos en común');
  if (t.agarre && o.agarre) partes.push(t.agarre === o.agarre ? (v.agarre[o.agarre] || o.agarre).toLowerCase() : `otro agarre: ${(v.agarre[o.agarre] || o.agarre).toLowerCase()}`);
  const inc = claveInclinacion(ej), incO = claveInclinacion(otro);
  if (inc !== null && incO !== null && inc !== incO) partes.push(`banco a ${incO}°`);
  if (t.implemento && o.implemento && t.implemento !== o.implemento) partes.push(`con ${(v.implemento[o.implemento] || o.implemento).toLowerCase()}`);
  if (t.lado && o.lado && t.lado !== o.lado) partes.push((v.lado[o.lado] || o.lado).toLowerCase());
  return partes.join(' · ');
}
export function alternativas(id, perfil) {
  const ej = porId[id];
  if (!ej) return [];
  const pool = ej.soloBiblioteca ? EJERCICIOS.filter(e => e.soloBiblioteca && e.patron === ej.patron) : candidatos(ej.patron, perfil);
  return pool
    .filter(e => e.id !== id)
    .map(e => ({ ...e, cercania: cercania(ej, e), motivo: motivoSustitucion(ej, e) }))
    .sort((a, b) => b.cercania - a.cercania || a.nombre.localeCompare(b.nombre, 'es'));
}

// peso máximo estimado (fórmula de Epley).
export function unoRM(kg, reps) {
  if (!kg || !reps) return 0;
  if (reps === 1) return kg;
  return Math.round(kg * (1 + reps / 30) * 10) / 10;
}
