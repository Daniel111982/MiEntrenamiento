// =====================================================================
// Tu entrenador · respuesta sin conexión de explicaciones y adaptación en tiempo real
// ---------------------------------------------------------------------
// Este módulo NO necesita internet. Analiza tu programa, tus series y tu
// historial, y devuelve sugerencias que tú confirmas con un toque.
// El chat puede usar además un IA externa real (js/llm.js); cuando
// no hay clave, responde este mismo motor con respuestas basadas en datos.
//
// Regla de oro (igual que en el resto de la app): separo siempre el
// «Dato real» (lo registrado) de la «Estimación» (lo calculado).
// =====================================================================
import { porId, MUSCULOS, EJERCICIOS, tecnicaChips } from './ejercicios.js';
import { buscarTemaApp, mapaDanTalParaIA, nombreVisibleRuta, normalizar } from './asistente.js';
import { OBJETIVOS, METODOS, SEMANAS_CICLO, fase, descansoRecomendado, unoRM, lunes, hoyIso, iso, sumarDias, alternativas, EQUIPAMIENTO, EQUIPAMIENTO_EXTRAS } from './generador.js';
import { racha, volumenSesion, volumenMuscular, recuperacion, mejorSerie } from './stats.js';
import { guiaEjercicio } from './tecnica.js';
import { ALIMENTOS, alimentosBuscables, alimentoPorId, macrosDe, RECETAS, resumenReceta, sumarMacros } from './alimentos.js';
import { proponerComidasPlan } from './plan-comidas.js';
import { resumenIntegralParaIA } from './contexto-ia.js';
import { ico, icoDe } from './iconos.js';

const n0 = v => Math.round(Number(v) || 0).toLocaleString('es-ES');
const comidasTxt = n => Number(n) === 1 ? '1 comida anotada' : `${n0(n)} comidas anotadas`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nombresMus = ms => ms.map(m => MUSCULOS[m] || m).join(' y ');

// Cuánto subir la carga según el tipo de ejercicio y cómo fue la última sesión.
function incremento(ej, valoracion) {
  let inc = !ej?.compuesto ? 1 : ['sentadilla', 'bisagra'].includes(ej.patron) ? 5 : 2.5;
  if (valoracion === 'facil') inc *= 2;
  return inc;
}

// =====================================================================
// Contexto
// =====================================================================
/**
 * Reúne todo lo que tu entrenador necesita saber en un objeto plano.
 * @param {object} estado  Estado del usuario (perfil, plan, historial, medidas…).
 * @param {object} objetivosNutri  Metas de nutrición calculadas.
 * @param {object} extras  { semana, enCurso, recetas } para forzar el contexto de una
 *   sesión concreta, y el contrato de la fase H para saber desde dónde se pregunta:
 *   - pantalla: ruta hash actual sin «#» (p. ej. 'sesion', 'nutricion') o { ruta, nombre }.
 *   - sesionEnCurso: null o { tipo: 'entrenamiento'|'running', nombre, ejercicioActual
 *     (nombre), seriesHechas, seriesTotal } (running: bloquesHechos/bloquesTotal).
 *   - ejercicioActual: nombre o { id, nombre } del ejercicio en contexto (ficha/sesión).
 *   app.js también puede asignar ctx.pantalla / ctx.sesionEnCurso tras construir el
 *   contexto; resumenParaIA() y responder() leen ambas vías.
 */
export function construirContextoCoach(estado = {}, objetivosNutri = {}, extras = {}) {
  const hist = estado.historial || [];
  const perfil = estado.perfil || {};
  const semana = extras.semana || 1;
  const f = fase(semana);
  const rec = recuperacion(hist);
  const hoy = hoyIso();
  const lunesHoy = lunes(hoy);
  const deSemana = hist.filter(h => lunes(iso(new Date(h.fecha))) === lunesHoy);
  const agenda = estado.plan?.agenda || [];
  const pasadas = agenda.filter(c => c.fecha <= hoy && c.estado !== 'saltada');
  const hechas = pasadas.filter(c => c.estado === 'hecha');
  const ult = hist[hist.length - 1] || null;
  const pesos = (estado.medidas || []).filter(m => m?.fecha && Number.isFinite(Number(m.peso))).sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
  const pesoActual = pesos.length ? Number(pesos[pesos.length - 1].peso) : null;
  const peso30 = pesos.filter(p => p.fecha <= sumarDias(hoy, -30)).pop();

  // Ingesta REAL del día (lo registrado, nunca una estimación). Se calcula
  // aquí para que tanto el prompt del LLM como la respuesta sin conexión la vean.
  const consumoHoy = consumoDelDia(estado, hoy);
  const estancamiento = detectarEstancamiento(hist);

  // Actividad diaria registrada (pasos/distancia): solo días con dato real,
  // un día sin registro no cuenta como 0 pasos.
  const actividadDias = (estado.actividad || []).filter(a => a?.fecha).slice().sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
  const actividadHoy = actividadDias.find(a => a.fecha === hoy) || null;
  const actividad7 = actividadDias.filter(a => a.fecha > sumarDias(hoy, -7) && a.pasos != null);
  const suenoDias = actividadDias.filter(a => a.suenoMin != null);
  const sueno7 = suenoDias.filter(a => a.fecha > sumarDias(hoy, -7));
  const actividad = {
    dias: actividadDias.length,
    hoy: actividadHoy,
    ultimo: actividadDias[actividadDias.length - 1] || null,
    media7: actividad7.length ? Math.round(actividad7.reduce((t, a) => t + (Number(a.pasos) || 0), 0) / actividad7.length) : null,
    dias7: actividad7.length,
    // Sueño y pulso en reposo (Google Health o a mano): solo días con
    // dato real; sin registro no se inventa ninguna cifra.
    suenoUltimo: suenoDias[suenoDias.length - 1] || null,
    suenoMedia7: sueno7.length ? Math.round(sueno7.reduce((t, a) => t + Number(a.suenoMin), 0) / sueno7.length) : null,
    suenoDias7: sueno7.length,
    fcReposoUltimo: [...actividadDias].reverse().find(a => a.fcReposo != null) || null,
    googleHealthConectado: Boolean(estado.saludGoogle?.conectado),
  };

  return {
    perfil, semana, fase: f,
    objetivo: OBJETIVOS[perfil.objetivo] || OBJETIVOS.musculo,
    historial: hist,
    enCurso: extras.enCurso || estado.enCurso || null,
    planSesiones: estado.plan?.sesiones || [],
    proxima: agenda.filter(c => ['pendiente', 'reorganizada'].includes(c.estado || 'pendiente') && c.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha))[0] || null,
    ultima: ult,
    racha: racha(hist),
    sesiones: hist.length,
    sesionesSemana: deSemana.length,
    volumenSemana: Math.round(deSemana.reduce((t, h) => t + volumenSesion(h), 0)),
    recuperacion: rec,
    fatigados: Object.keys(rec).filter(m => rec[m].pct < 60),
    listos: Object.keys(rec).filter(m => rec[m].horas != null && rec[m].pct >= 90),
    volumenMuscular: volumenMuscular(hist, 7),
    adherencia: { hechas: hechas.length, total: pasadas.length, pct: pasadas.length ? Math.round(hechas.length / pasadas.length * 100) : 0 },
    nutricion: objetivosNutri || {},
    recetasDisponibles: extras.recetas || RECETAS,
    consumoHoy,
    estancamiento,
    pesoActual,
    cambioPeso30: pesoActual && peso30 ? Math.round((pesoActual - Number(peso30.peso)) * 10) / 10 : null,
    actividad,
    // Fase H: desde dónde se pregunta (ver contrato arriba). Sin extras, null:
    // tu entrenador no finge una pantalla que nadie le ha dicho.
    pantalla: extras.pantalla || null,
    sesionEnCurso: extras.sesionEnCurso || null,
    ejercicioActual: extras.ejercicioActual || null,
  };
}

// Suma las entradas REALES del diario de hoy con las mismas reglas que usa la
// pantalla de Nutrición: escaneados (nutrientes principales por 100 g), recetas y catálogo.
function macrosEntradaCoach(en) {
  if (!en) return { kcal: 0, prot: 0, carbs: 0, grasa: 0, fibra: 0 };
  if (en.macros100) {
    const k = (Number(en.gramos) || 0) / 100;
    const m = en.macros100;
    return {
      kcal: (m.kcal || 0) * k, prot: (m.prot || 0) * k, carbs: (m.carbs || 0) * k,
      grasa: (m.grasa || 0) * k, fibra: (m.fibra || 0) * k,
    };
  }
  if (en.tipo === 'receta') {
    // Receta personalizada desde el menú: sus ingredientes son los que valen.
    if (Array.isArray(en.ingredientes) && en.ingredientes.length) {
      const t = sumarMacros(en.ingredientes.map(i => macrosDe(alimentoPorId(i.id), Number(i.gramos) || 0)));
      const k = Number(en.racion) || 1;
      return { kcal: t.kcal * k, prot: t.prot * k, carbs: t.carbs * k, grasa: t.grasa * k, fibra: (t.fibra || 0) * k };
    }
    const r = RECETAS.find(x => x.id === en.id);
    if (!r) return { kcal: 0, prot: 0, carbs: 0, grasa: 0, fibra: 0 };
    const k = Number(en.racion) || 1;
    const t = resumenReceta(r).total;
    return { kcal: t.kcal * k, prot: t.prot * k, carbs: t.carbs * k, grasa: t.grasa * k, fibra: (t.fibra || 0) * k };
  }
  return macrosDe(alimentoPorId(en.id), Number(en.gramos) || 0);
}

function consumoDelDia(estado, fecha) {
  const dia = estado.comidas?.[fecha] || {};
  const total = { kcal: 0, prot: 0, carbs: 0, grasa: 0 };
  let comidas = 0;
  for (const entradas of Object.values(dia)) {
    if (!Array.isArray(entradas) || !entradas.length) continue;
    comidas++;
    const s = sumarMacros(entradas.map(macrosEntradaCoach));
    total.kcal += s.kcal; total.prot += s.prot;
    total.carbs += s.carbs; total.grasa += s.grasa;
  }
  return {
    kcal: Math.round(total.kcal), prot: Math.round(total.prot),
    carbs: Math.round(total.carbs), grasa: Math.round(total.grasa),
    vasos: Number(estado.agua?.[fecha]) || 0, comidas,
  };
}

// Un ejercicio está estancado cuando lleva >= 3 registros y su mejor serie no
// mejora al menos un 2 % en las últimas 3 sesiones. También mira el volumen.
function detectarEstancamiento(hist) {
  const porEj = new Map();
  hist.forEach((h, idx) => {
    for (const e of h.ejercicios || []) {
      if (!e?.id) continue;
      if (!porEj.has(e.id)) porEj.set(e.id, []);
      const mejor = mejorSerie(e.series || []);
      porEj.get(e.id).push({
        idx, fecha: h.fecha, nombre: e.nombre || porId[e.id]?.nombre || e.id,
        val: mejor?.val || 0, kg: mejor?.kg || 0,
        volumen: (e.series || []).reduce((a, s) => a + (s.kg || 0) * (s.reps || 0), 0),
      });
    }
  });
  const parados = [];
  for (const [id, puntos] of porEj) {
    if (puntos.length < 3) continue;
    const recientes = puntos.slice(-3);
    const primeros = recientes[0].val;
    const ultimo = recientes[recientes.length - 1].val;
    const mejora = primeros > 0 ? (ultimo - primeros) / primeros : 0;
    const volAntes = recientes[0].volumen;
    const volAhora = recientes[recientes.length - 1].volumen;
    if (mejora < 0.02 && ultimo > 0) {
      parados.push({
        id, nombre: ultimo && recientes[recientes.length - 1].nombre,
        desde: primeros, hasta: ultimo,
        porcentaje: Math.round(mejora * 100),
        volumenCae: volAntes > 0 && volAhora < volAntes * 0.9,
      });
    }
  }
  return parados.sort((a, b) => a.porcentaje - b.porcentaje);
}

// Última vez que se hizo un ejercicio (con su valoración de sesión).
function ultimoDe(ctx, id) {
  for (let i = ctx.historial.length - 1; i >= 0; i--) {
    const h = ctx.historial[i];
    const e = h.ejercicios.find(x => x.id === id);
    if (e && e.series.length) return { ...e, valoracion: h.valoracion, fecha: h.fecha };
  }
  return null;
}

// Resumen en texto plano del contexto (para el prompt del IA externa).
export function resumenParaIA(ctx) {
  const l = [];
  const p = ctx.perfil || {};
  l.push(`Objetivo: ${ctx.objetivo.nombre}. Nivel: ${p.nivel || '—'}. Días/semana: ${(p.diasSemana || []).length}. Lugar: ${p.lugar || '—'}. Duración objetivo: ${p.duracion || '—'} min.`);
  // «Tu gimnasio» (fase E): el entrenador con IA debe conocer el material real para
  // no recomendar máquinas, polea o barras que el usuario no tiene. Sin
  // preset elegido no se afirma nada: vale el lugar/equipo del cuestionario.
  const presetGimnasio = EQUIPAMIENTO[p.equipamiento];
  if (presetGimnasio) {
    const extrasGimnasio = (p.equipamientoExtras || []).filter(x => x in EQUIPAMIENTO_EXTRAS).map(x => EQUIPAMIENTO_EXTRAS[x]);
    l.push(`Tu gimnasio (equipamiento declarado): ${presetGimnasio.nombre}. ${presetGimnasio.desc}${extrasGimnasio.length ? ` Extras que sí tiene: ${extrasGimnasio.join(', ')}.` : ''} No recomiendes ejercicios con material fuera de este equipamiento${extrasGimnasio.length ? ' y sus extras' : ''}.`);
  }
  l.push(`Semana ${ctx.semana} del ciclo de ${SEMANAS_CICLO} (fase ${ctx.fase.nombre}${ctx.fase.descarga ? ', semana de descarga' : ''}).`);
  l.push(`Sesiones completadas: ${ctx.sesiones}. Racha: ${ctx.racha} semanas. Esta semana: ${ctx.sesionesSemana} sesiones, ${n0(ctx.volumenSemana)} kg movidos.`);
  l.push(`Adherencia (sesiones previstas ya pasadas): ${ctx.adherencia.hechas}/${ctx.adherencia.total} (${ctx.adherencia.pct}%).`);
  if (ctx.pesoActual) l.push(`Peso actual: ${ctx.pesoActual} kg${ctx.cambioPeso30 != null ? ` (${ctx.cambioPeso30 > 0 ? '+' : ''}${ctx.cambioPeso30} kg en 30 días)` : ''}.`);
  if (ctx.ultima) l.push(`Última sesión: «${ctx.ultima.nombre}» (valoración: ${ctx.ultima.valoracion || 'sin valorar'}).`);
  if (ctx.proxima) l.push(`Próxima sesión prevista: «${ctx.planSesiones[ctx.proxima.sesion]?.nombre || '—'}» el ${ctx.proxima.fecha}.`);
  if (ctx.fatigados.length) l.push(`Músculos aún recuperándose: ${nombresMus(ctx.fatigados)}.`);
  else l.push('Músculos recuperados para entrenar.');
  const n = ctx.nutricion || {};
  if (n.kcal) l.push(`Metas de nutrición: ${n0(n.kcal)} kcal, ${n.protG} g de proteína, ${n.carbsG} g de hidratos, ${n.grasaG} g de grasa y ${(n.aguaMl / 1000).toFixed(1)} L de agua al día.`);
  const c = ctx.consumoHoy || {};
  const hoyDetalle = ctx.nutricionDetalle?.real?.hoy;
  l.push(hoyDetalle?.sinRegistros
    ? 'Consumo REAL registrado hoy: sin comidas anotadas. NO es 0 kcal; no des por cubiertos objetivos ni inventes ingestas.'
    : `Consumo REAL registrado hoy: ${n0(c.kcal)} kcal, ${c.prot || 0} g proteína, ${c.carbs || 0} g hidratos, ${c.grasa || 0} g grasa, ${c.vasos || 0} vasos de agua (${comidasTxt(c.comidas)}). Si faltan datos, no los inventes.`);
  if (ctx.estancamiento?.length) {
    l.push(`Posible estancamiento (datos reales): ${ctx.estancamiento.slice(0, 4).map(e => `${e.nombre} ${e.porcentaje}% en las últimas 3 sesiones${e.volumenCae ? ' y con volumen a la baja' : ''}`).join('; ')}.`);
  }
  if (ctx.planSesiones.length) l.push(`Sesiones del plan: ${ctx.planSesiones.map(s => s.nombre).join(', ')}.`);
  // FASE 9 · PARTE 4: observaciones ya calculadas por el módulo de adaptación,
  // dentro del mismo resumen. No cambia el contrato de chatear(): el modelo
  // sigue recibiendo un único texto de contexto y no aplica nada por su cuenta.
  if (ctx.adaptacion?.tendencia?.suficiente) {
    const t = ctx.adaptacion.tendencia;
    l.push(`Evolución corporal observada: ${t.clasificacion}, ${t.direccion}${t.ritmo != null ? ` (${t.ritmo > 0 ? '+' : ''}${t.ritmo} kg/semana)` : ''}. Es una observación, no una decisión; respeta los datos ausentes y las limitaciones registradas.`);
  }
  if (ctx.adaptacion?.pendientes) {
    l.push(`Hay ${ctx.adaptacion.pendientes} propuesta(s) de adaptación pendiente(s) de revisión en la app. Menciónalas, pero no las des por aceptadas ni las apliques sin consentimiento.`);
  }
  // FASE H: la IA sabe de la app. Pantalla actual y sesión en curso (si
  // app.js las pasa en ctx.pantalla / ctx.sesionEnCurso; si no, la sesión
  // sale de ctx.enCurso) y el mapa de rutas generado desde la misma base
  // de conocimiento que responde en local (js/asistente.js). Va antes del
  // contexto integral y del detalle nutricional para que el recorte a
  // 6000 caracteres del servicio no se lo coma.
  const pantallaRuta = typeof ctx.pantalla === 'string' ? ctx.pantalla : ctx.pantalla?.ruta;
  const pantallaNombre = typeof ctx.pantalla === 'object' ? ctx.pantalla?.nombre : null;
  // 2.76: a la IA va el nombre visible de la pantalla, nunca su ruta
  // interna, para que no la repita en la respuesta.
  if (pantallaRuta) l.push(`Pantalla actual: ${pantallaNombre || nombreVisibleRuta(pantallaRuta) || 'una pantalla de DanTal'}. El usuario pregunta desde ahí.`);
  const ejActualNombre = typeof ctx.ejercicioActual === 'string' ? ctx.ejercicioActual : ctx.ejercicioActual?.nombre;
  const ses = ctx.sesionEnCurso;
  if (ses) {
    const avance = ses.seriesTotal != null ? `, ${ses.seriesHechas || 0}/${ses.seriesTotal} series hechas`
      : ses.bloquesTotal != null ? `, ${ses.bloquesHechos || 0}/${ses.bloquesTotal} bloques hechos` : '';
    const ejSes = ses.ejercicioActual || ejActualNombre;
    l.push(`Sesión en curso (${ses.tipo || 'entrenamiento'}): «${ses.nombre || 'sin nombre'}»${avance}${ejSes ? `, ejercicio actual: ${ejSes}` : ''}${ses.pausada ? ', en pausa' : ''}.`);
  } else if (ctx.enCurso) {
    const ejs = ctx.enCurso.ejercicios || [];
    const hechas = ejs.reduce((t, e) => t + (e.series || []).filter(r => r.hecho).length, 0);
    const total = ejs.reduce((t, e) => t + (e.series || []).length, 0);
    const actual = ejs.find(e => (e.series || []).some(r => !r.hecho));
    l.push(`Sesión en curso: «${ctx.enCurso.nombre || 'sin nombre'}», ${hechas}/${total} series hechas${actual ? `, ejercicio actual: ${porId[actual.id]?.nombre || actual.nombre || actual.id}` : ''}.`);
  } else if (ejActualNombre) {
    l.push(`Ejercicio en contexto: ${ejActualNombre}.`);
  }
  const act = ctx.actividad;
  if (act?.dias) {
    l.push(`Actividad diaria registrada: ${act.hoy?.pasos != null ? `hoy ${n0(act.hoy.pasos)} pasos` : 'hoy sin pasos registrados'}${act.media7 != null ? `, media ${n0(act.media7)} pasos/día en ${act.dias7} días registrados de la última semana` : ''}. Un día sin registro no es 0 pasos.`);
  }
  // Catálogo completo (auditoría 884): la IA debe saber que la
  // biblioteca existe y no decir que un ejercicio de ahí no está en
  // DanTal, ni inventar su agarre o posición si no constan.
  const nBib = EJERCICIOS.filter(e => e.soloBiblioteca).length;
  l.push(`Catálogo de ejercicios de DanTal: ${EJERCICIOS.length} en Entrena → Ejercicios, de los que ${nBib} son de biblioteca (se pueden ver y añadir a mano; el generador de programas aún no los usa y su ficha tiene el paso a paso en revisión técnica). Si la persona nombra un ejercicio del catálogo, existe: no digas que no está en DanTal. De los de biblioteca solo constan nombre, músculos, material, implemento y lado; no inventes agarre, posición ni maneral que no vengan en el nombre.`);
  const ejCtxId = typeof ctx.ejercicioActual === 'object' ? ctx.ejercicioActual?.id : null;
  const ejCtx = (ejCtxId && porId[ejCtxId]) || EJERCICIOS.find(e => e.nombre === ejActualNombre) || null;
  if (ejCtx) {
    const g = guiaEjercicio(ejCtx);
    const chips = tecnicaChips(ejCtx);
    l.push(`Ejercicio en contexto (dato de DanTal): «${ejCtx.nombre}», trabaja ${nombresMus(ejCtx.musculos || [])}${chips.length ? `; técnica registrada: ${chips.join(', ')}` : ''}${ejCtx.soloBiblioteca ? '; es de biblioteca, paso a paso en revisión en su ficha' : ''}. Inicio/fin: ${(g.pasos || []).slice(0, 2).join(' / ')}. Claves: ${(g.claves || []).slice(0, 3).join('; ')}.`);
  }
  l.push(mapaDanTalParaIA());
  // FASE 7: el contexto integral entra en ESTE MISMO resumen (no hay segundo
  // prompt ni segundo endpoint). Se inserta antes del detalle nutricional
  // antiguo para que no se pierda si el servicio recorta el contexto a 6000.
  if (ctx.integral) l.push(resumenIntegralParaIA(ctx.integral));
  l.push(resumenNutricionParaIA(ctx));
  return l.join('\n');
}

/**
 * Serializa el detalle nutricional que app.js añade al contexto de tu entrenador.
 * Reglas explícitas para el modelo: solo registros reales, un día sin
 * anotaciones no es consumo cero, sin diagnósticos ni recetas médicas, y
 * siempre DATO REAL separado de ESTIMACIÓN. Se incluyen metas, los 7 DÍAS
 * con kcal reales, el peso y las preferencias de recetas.
 */
export function resumenNutricionParaIA(ctx) {
  const d = ctx?.nutricionDetalle;
  if (!d) return 'NUTRICIÓN: sin detalle de registros. No des por cubierto ningún objetivo ni inventes ingestas.';
  const real = d.real || {};
  const est = d.estimacion || {};
  const m = est.metas;
  const l = ['NUTRICIÓN · REGLAS: usa solo registros reales; un día sin registros NO es consumo cero; no diagnosticues ni recetes; separa DATO REAL de ESTIMACIÓN.'];
  l.push(`ESTIMACIÓN · metas: ${m
    ? `${n0(m.kcal)} kcal, ${m.protG} g proteína, ${m.carbsG} g hidratos, ${m.grasaG} g grasa, ${m.fibraG} g fibra, ${(m.aguaMl / 1000).toFixed(1)} L agua (${m.objetivo || 'objetivo sin definir'}, modo ${m.modo || '—'})`
    : 'sin calcular: faltan peso, altura o edad'}.`);

  const h = real.hoy || {};
  l.push(h.registrado
    ? `DATO REAL · hoy (${d.fecha || '—'}): ${n0(h.kcal)} kcal, ${h.prot || 0} g proteína, ${h.carbs || 0} g hidratos, ${h.grasa || 0} g grasa, ${h.fibra || 0} g fibra, ${h.vasos || 0} vasos (${comidasTxt(h.comidas)}).`
    : `DATO REAL · hoy (${d.fecha || '—'}): sin comidas registradas. NO es 0 kcal; no afirmes objetivos cubiertos ni déficits.`);

  const p7 = real.periodos?.['7d'] || {};
  const dias = (p7.porDia || []).map(x => `${String(x.fecha || '').slice(5)}:${x.kcal == null ? 'sin registro' : `${x.kcal} kcal`}`).join('; ');
  l.push(`DATO REAL · 7 DÍAS con kcal reales: ${p7.registrados || 0}/7 días registrados${dias ? ` (${dias})` : ''}.`);
  if (p7.medias) l.push(`ESTIMACIÓN · media de esos ${p7.registrados} días registrados: ${n0(p7.medias.kcal)} kcal, ${p7.medias.prot} g proteína, ${p7.medias.fibra} g fibra. No cuentes los días sin registro como 0.`);
  else l.push('DATO REAL · 7 DÍAS: sin registros; no hay media fiable.');
  const p30 = real.periodos?.['30d'] || {};
  const p90 = real.periodos?.['90d'] || {};
  l.push(`DATO REAL · periodos: 30 días ${p30.registrados || 0}/30 registrados, media ${p30.medias ? `${n0(p30.medias.kcal)} kcal` : 'no disponible'}${p30.previo ? ` (previos ${n0(p30.previo.kcal)} kcal)` : ''}; 90 días ${p90.registrados || 0}/90 registrados, media ${p90.medias ? `${n0(p90.medias.kcal)} kcal` : 'no disponible'}.`);
  if (p7.previo) l.push(`DATO REAL · semana anterior: media ${n0(p7.previo.kcal)} kcal sobre días registrados.`);

  const peso = real.peso;
  l.push(peso
    ? `DATO REAL · peso: ${peso.v} kg (${peso.fecha})${real.cambioPeso30 != null ? `; ${real.cambioPeso30 > 0 ? '+' : ''}${real.cambioPeso30} kg en 30 días` : ''}.${real.medidas?.cintura ? ` Cintura ${real.medidas.cintura.v} cm (${real.medidas.cintura.fecha}).` : ''}`
    : 'DATO REAL · peso: sin mediciones registradas.');
  const frec = (real.frecuentes || []).slice(0, 6).map(x => `${x.nombre} (${x.veces}${x.gramos ? ` · ~${x.gramos} g` : ''}: ${n0(x.kcal)} kcal, ${x.prot} g P)`).join('; ');
  if (frec) l.push(`DATO REAL · alimentos/recetas frecuentes: ${frec}.`);
  const pref = est.preferencias || {};
  l.push(`PREFERENCIAS DE RECETAS · favoritas: ${(pref.favoritas || []).length ? pref.favoritas.join(', ') : 'ninguna'}; excluidas: ${(pref.excluidas || []).length ? pref.excluidas.join(', ') : 'ninguna'}.`);
  const plan = d.planificador;
  if (plan) {
    const comidas = Object.entries(plan.comidas || {})
      .map(([c, x]) => `${c}: ${x.entradas.join(' + ')} (${x.kcal} kcal, ${x.prot} g P)`)
      .join('; ');
    l.push(`DATO REAL · planificador ${plan.fecha}: ${comidas || 'sin comidas planificadas'}; total ${plan.total?.kcal || 0} kcal y ${plan.total?.prot || 0} g P. El plan NO entra en el diario hasta que el usuario lo confirme.`);
  }
  const disp = d.disponibles;
  if (disp?.recetas?.length) l.push(`CATÁLOGO (nutrientes calculados desde los ingredientes) · recetas disponibles: ${disp.recetas.map(r => `${r.nombre} (${r.kcal} kcal, ${r.prot} g P${r.comidas?.length ? `, ${r.comidas.join('/')}` : ''})`).join('; ')}.`);
  if (disp?.alimentos?.length) l.push(`CATÁLOGO (valores por 100 g de alimentos.js) · alimentos disponibles: ${disp.alimentos.map(a => `${a.nombre} (${a.kcal} kcal, ${a.prot} g P)`).join('; ')}.`);
  const sug = (est.sugerencias || []).slice(0, 2).map(s => s.titulo).join('; ');
  if (sug) l.push(`ESTIMACIÓN · sugerencias calculadas: ${sug}. No son diagnósticos.`);
  return l.join('\n');
}

// =====================================================================
// Explicación de un ejercicio («cuánto y por qué»)
// =====================================================================
/**
 * Explicación breve y concreta de un ejercicio prescrito.
 * @returns {{titulo:string, html:string}}
 */
export function explicarEjercicio(item, perfil = {}, semana = 1, ctx = null) {
  const ej = porId[item.id] || {};
  const f = fase(semana);
  const obj = OBJETIVOS[perfil.objetivo] || OBJETIVOS.musculo;
  const rec = descansoRecomendado(ej, perfil);
  const series = Array.isArray(item.series) ? item.series.length : (item.series || 0);
  const reps = item.metodo === 'tabata' ? '8 × 20 s / 10 s'
    : item.repsMin == null && item.repsMax == null ? 'las repeticiones que te marque la sesión'
      : item.tipo === 'tiempo' ? `${item.repsMax ?? item.repsMin} s`
        : (item.repsMin === item.repsMax || item.repsMax == null
          ? `${item.repsMin ?? item.repsMax} repeticiones`
          : `${item.repsMin}-${item.repsMax} repeticiones`);
  const desc = item.metodo === 'tabata' ? '10 s entre rondas' : item.descanso != null ? `${item.descanso} s` : '—';
  const tipo = ej.compuesto ? 'compuesto' : ej.patron === 'core' ? 'de abdomen y tronco' : 'de aislamiento';
  const mus = ej.musculos ? nombresMus(ej.musculos) : 'varios músculos';

  const por = [];
  por.push(`Es un ejercicio <b>${tipo}</b> que trabaja sobre todo <b>${esc(mus)}</b>.`);
  if (ej.compuesto) por.push('Mueve varios músculos y bastante peso, así que va al principio de la sesión, cuando estás más fresco: así haces más repeticiones y con mejor técnica.');
  else por.push('Al ser más localizado, va después de los compuestos y ahí es más seguro acercarse al fallo.');

  por.push(`Haz <b>${series} series</b> de <b>${reps}</b>${item.metodo !== 'tabata' ? ` con <b>${desc}</b> de descanso` : ''}.`);

  if (item.metodo && item.metodo !== 'normal') por.push(`Usa el método <b>${esc(METODOS[item.metodo]?.nombre || item.metodo)}</b>: ${esc(METODOS[item.metodo]?.desc || '')}`);
  if (item.foco) por.push('Está marcado como <b>prioritario</b>: por eso va primero y lleva una serie extra. Es un músculo que has decidido reforzar.');
  if (f.clave === 'Acumulación') por.push('Estás en la fase de <b>base</b>: toca más trabajo total (repeticiones algo más altas y descansos más cortos) para construir base.');
  if (f.clave === 'Realización') por.push('Estás en la fase de <b>rendimiento máximo</b>: menos repeticiones y más descanso para mover la carga más alta con buena técnica.');
  if (f.descarga) por.push('Esta semana es de <b>descarga</b>: una serie menos a propósito, para disipar la fatiga.');
  if (item.descanso != null && item.descanso !== rec && item.metodo !== 'tabata') por.push(`Para este ejercicio y tu objetivo «${esc(obj.nombre)}», DanTal te sugiere <b>${rec} s</b> de descanso como punto de partida (no hay una cifra única demostrada); tú tienes ${item.descanso} s. Si la siguiente serie sale con el peso previsto, vas bien.`);

  const ult = ctx ? ultimoDe(ctx, item.id) : null;
  if (ult) {
    const m = mejorSerie(ult.series);
    if (m?.kg) por.push(`La última vez hiciste hasta <b>${m.kg} kg × ${m.reps}</b> (peso máximo estimado ${unoRM(m.kg, m.reps)} kg).`);
    else if (m?.reps) por.push(`La última vez hiciste hasta <b>${m.reps} repeticiones</b>.`);
  }

  return { titulo: `Por qué ${esc(ej.nombre || item.id)}`, html: `<ul class="ciencia-puntos">${por.map(x => `<li>${x}</li>`).join('')}</ul>` };
}

// =====================================================================
// Adaptación en tiempo real (mientras entrenas)
// =====================================================================
/**
 * Sugerencia para el ejercicio que estás haciendo, según las series ya hechas.
 * @returns {{id,icono,titulo,texto,motivo,label,accion}|null}
 */
export function sugerenciaEnVivo(item, perfil = {}, ctx = null) {
  const ej = porId[item.id];
  if (!ej || item.metodo === 'tabata') return null;
  const hechas = (item.series || []).filter(r => r.hecho && !r.tabata);
  const pend = (item.series || []).filter(r => !r.hecho);
  if (!hechas.length || !pend.length) return null;
  const norm = hechas.filter(r => !r.drop);
  if (!norm.length) return null;

  const ult = ctx ? ultimoDe(ctx, item.id) : null;
  const valoracion = ult?.valoracion || null;

  // Ejercicios por tiempo: segundos.
  if (item.tipo === 'tiempo') {
    const segs = norm.map(r => Number(r.reps) || 0);
    const obj = item.repsMax || 30;
    if (segs.every(s => s >= obj)) return {
      id: `tiempo-up:${item.id}:${hechas.length}`, icono: 'subir', titulo: 'Aguantas de sobra',
      texto: `Has llegado a ${obj} s en todas las series. La próxima vez apunta a ${obj + 5} s.`,
      motivo: 'Si completas el objetivo de tiempo en todas las series, el estímulo ya no crece: conviene añadir unos segundos.',
      label: 'Apuntar +5 s', accion: { tipo: 'objetivoTiempo', delta: 5 },
    };
    if (segs.every(s => s < obj - 5)) return {
      id: `tiempo-down:${item.id}:${hechas.length}`, icono: 'abajo', titulo: 'Vas justo de tiempo',
      texto: `Te has quedado por debajo de ${obj} s. Baja el objetivo a ${Math.max(10, obj - 5)} s para mantener la técnica.`,
      motivo: 'Mejor menos tiempo con buena postura que aguantar mal la posición.',
      label: 'Bajar a ' + Math.max(10, obj - 5) + ' s', accion: { tipo: 'objetivoTiempo', delta: -5 },
    };
    return null;
  }

  const kgs = norm.map(r => Number(r.kg) || 0);
  const reps = norm.map(r => Number(r.reps) || 0);
  const conPeso = Math.max(...kgs) > 0;
  const alcanzaMax = norm.every(r => (Number(r.reps) || 0) >= item.repsMax);
  const bajoMin = norm.filter(r => (Number(r.reps) || 0) < item.repsMin).length > norm.length / 2;
  const caida = reps.length >= 2 && reps[0] - reps[reps.length - 1] >= 4;

  if (alcanzaMax && conPeso) {
    const inc = incremento(ej, valoracion);
    return {
      id: `carga-up:${item.id}:${hechas.length}`, icono: 'subir', titulo: 'Vas sobrado: sube la carga',
      texto: `Has llegado a ${item.repsMax} repeticiones en todas las series. Suma ${inc} kg en las series que te quedan (${pend.length}).`,
      motivo: `Completar el tope del rango indica que el músculo ya tolera más. Subir ${inc} kg mantiene la sobrecarga progresiva.`,
      label: `Subir ${inc} kg`, accion: { tipo: 'carga', delta: inc },
    };
  }
  if (bajoMin && conPeso) {
    const kg = Math.round(Math.max(...kgs) * 0.95 * 2) / 2;
    return {
      id: `carga-down:${item.id}:${hechas.length}`, icono: 'abajo', titulo: 'Te has quedado corto',
      texto: `Estás por debajo de ${item.repsMin} repeticiones. Baja un 5 % (a ~${kg} kg) para recuperar el rango.`,
      motivo: 'Si no llegas al mínimo de repeticiones, la carga es demasiado alta: bajar un poco recupera la calidad del estímulo.',
      label: `Bajar a ${kg} kg`, accion: { tipo: 'cargaFija', kg },
    };
  }
  if (caida) {
    return {
      id: `descanso-up:${item.id}:${hechas.length}`, icono: 'reloj', titulo: 'Se te está cayendo la fuerza',
      texto: `Has bajado ${reps[0] - reps[reps.length - 1]} repeticiones entre la primera y la última serie. Añade 15 s de descanso.`,
      motivo: 'Una caída grande de repeticiones suele indicar descanso insuficiente: con un poco más mantienes el rendimiento serie a serie.',
      label: '+15 s de descanso', accion: { tipo: 'descanso', delta: 15 },
    };
  }
  if (alcanzaMax && !conPeso) {
    return {
      id: `reps-up:${item.id}:${hechas.length}`, icono: 'mas', titulo: 'Añade dificultad',
      texto: `Has llegado a ${item.repsMax} repeticiones sin peso. Ralentiza la bajada o pasa a una variante más difícil.`,
      motivo: 'En ejercicios de peso corporal, la progresión se hace con el control del movimiento o una variante más exigente.',
      label: 'Entendido', accion: { tipo: 'nada' },
    };
  }
  return null;
}

/**
 * Sugerencias para toda la sesión en curso (tiempo, fatiga, final intenso…).
 */
export function sugerenciasSesion(enCurso, perfil = {}, ctx = null, { minutos = null } = {}) {
  const out = [];
  if (!enCurso) return out;
  const ejs = enCurso.ejercicios || [];
  const pendientes = ejs.filter(e => e.series.some(r => !r.hecho));

  // 1) Se está alargando: el final intenso sobra.
  const finalizador = pendientes.find(e => e.final || e.metodo === 'tabata');
  if (finalizador && minutos != null && minutos > 75) {
    out.push({
      id: 'skip-final', icono: 'meta', titulo: 'La sesión se alarga',
      texto: `Llevas ${minutos} min. El bloque metabólico del final es lo primero que puedes quitar hoy sin perder lo importante.`,
      motivo: 'Los compuestos y accesorios ya han hecho el trabajo principal. Si el tiempo aprieta, el final intenso es prescindible.',
      label: 'Quitar el final intenso', accion: { tipo: 'saltarFinal' },
    });
  }

  // 2) Fatiga alta: venimos de una sesión dura y hoy las repeticiones caen.
  const conCaida = pendientes.filter(e => {
    const h = (e.series || []).filter(r => r.hecho && !r.drop);
    return h.length >= 2 && (Number(h[0].reps) || 0) - (Number(h[h.length - 1].reps) || 0) >= 4;
  });
  if (conCaida.length >= 2) {
    out.push({
      id: 'fatiga', icono: 'descanso', titulo: 'Hoy acumulas fatiga',
      texto: 'Varias series te están bajando el rendimiento. Prioriza los ejercicios que quedan y no fuerces el fallo.',
      motivo: 'Cuando el rendimiento cae en varios ejercicios a la vez, suele ser fatiga acumulada. Mantener la técnica vale más que una serie extra.',
      label: 'Vale', accion: { tipo: 'nada' },
    });
  }

  // 3) Un músculo que ibas a trabajar aún no está recuperado.
  if (ctx) {
    const musSesion = [...new Set(ejs.map(e => porId[e.id]?.musculos[0]).filter(Boolean))];
    const cansados = musSesion.filter(m => ctx.recuperacion[m]?.pct < 60);
    if (cansados.length) out.push({
      id: `rec-${cansados.join('-')}`, icono: 'descanso', titulo: 'Músculo aún cargado',
      texto: `${nombresMus(cansados)} ${cansados.length === 1 ? 'viene' : 'vienen'} de entrenar hace poco. Baja una serie o un poco el peso en esos ejercicios.`,
      motivo: 'Entrenar un músculo que no se ha recuperado del todo reduce la calidad de la sesión y puede acumular fatiga.',
      label: 'Entendido', accion: { tipo: 'nada' },
    });
  }
  return out;
}

/**
 * Adaptación del programa entre sesiones (semanal). Devuelve sugerencias
 * que el usuario puede aplicar o ignorar.
 */
export function sugerenciasSemana(ctx) {
  const out = [];
  if (!ctx) return out;

  // Poca adherencia: mejor menos días bien hechos que muchos a medias.
  if (ctx.adherencia.total >= 4 && ctx.adherencia.pct < 60) {
    out.push({
      id: 'adherencia', icono: 'calendario', titulo: 'Te está costando cumplir',
      texto: `Has completado ${ctx.adherencia.hechas} de ${ctx.adherencia.total} sesiones previstas (${ctx.adherencia.pct} %). Puede que hayas elegido demasiados días.`,
      motivo: 'La adherencia es el factor que más influye en el resultado. Es mejor bajar un día y cumplirlo que mantener una rutina que no cabe en tu semana.',
      label: 'Ajustar mi perfil', accion: { tipo: 'perfil' },
    });
  }

  // Volumen muy alto + fatiga: proponer descarga antes de tiempo.
  const volAlto = Object.values(ctx.volumenMuscular || {}).some(v => v >= 22);
  if (volAlto && ctx.fatigados.length >= 3) {
    out.push({
      id: 'descarga', icono: 'luna', titulo: 'Mucho volumen y poca recuperación',
      texto: `Llevas ${n0(ctx.volumenSemana)} kg esta semana y tienes ${ctx.fatigados.length} músculos aún cargados. Considera una semana más ligera.`,
      motivo: 'Cuando el volumen semanal es muy alto y la recuperación no llega, bajar el volumen una semana permite volver más fuerte (descarga).',
      label: 'Entendido', accion: { tipo: 'nada' },
    });
  }

  // Buen progreso: reforzar lo que funciona.
  if (ctx.adherencia.total >= 3 && ctx.adherencia.pct >= 80 && ctx.racha >= 2) {
    out.push({
      id: 'buen-progreso', icono: 'fuego', titulo: 'Vas muy bien',
      texto: `${ctx.adherencia.pct} % de adherencia y ${ctx.racha} semanas seguidas. Mantén el plan: las cargas suben solas cuando completas el rango.`,
      motivo: 'La constancia es lo que hace subir las cargas y el volumen. Con esta adherencia, no hace falta cambiar nada.',
      label: 'Vale', accion: { tipo: 'nada' },
    });
  }

  // Sin récords recientes: mirar recuperación y comida.
  if (ctx.sesiones >= 8 && ctx.pesoActual) {
    const hace = ctx.cambioPeso30;
    if (ctx.objetivo.nombre === 'Ganar músculo' && hace != null && hace <= 0) {
      out.push({
        id: 'peso-estancado', icono: 'comida', titulo: 'El peso no sube',
        texto: 'Para ganar músculo necesitas energía extra. Tu peso no ha subido en 30 días: prueba a añadir 150-200 kcal al día.',
        motivo: 'Sin comer más de lo que gastas, el cuerpo no tiene material para construir músculo aunque entrenes bien. Es una estimación, ajústala según tu evolución.',
        label: 'Ver mis objetivos', accion: { tipo: 'nutricion' },
      });
    }
  }
  return out;
}

// =====================================================================
// Chat integrado (sin IA externa)
// =====================================================================
/** Preguntas rápidas según el contexto. */
export function preguntasSugeridas(ctx) {
  const q = [];
  if (ctx.enCurso) {
    const ej = ctx.enCurso.ejercicios.find(e => e.series.some(r => !r.hecho));
    if (ej) q.push(`¿Cuánto peso pongo en ${porId[ej.id]?.nombre || 'el siguiente ejercicio'}?`);
  }
  q.push('¿Qué músculos puedo entrenar hoy?');
  q.push('¿Qué como hoy? ¿Cuánta proteína me falta?');
  q.push('¿Estoy progresando?');
  q.push('¿Cuánto debo descansar?');
  // 2.68: «este ejercicio» solo si hay uno en contexto; sin él, la
  // pregunta caía al primer ejercicio del plan (Press de banca).
  if (ctx.enCurso || ctx.ejercicioActual) q.push('¿Cómo se hace este ejercicio?');
  q.push('¿Cómo importo mis datos de salud?');
  return q.slice(0, 6);
}

// ---------------------------------------------------------------------
// Respuestas nutricionales dla respuesta sin conexión (mismo chat, mismo contexto)
// ---------------------------------------------------------------------
// Un vaso del diario son 250 ml, igual que en la pantalla de Hidratación.
const VASO_ML_COACH = 250;
const COMIDA_NOMBRES = { desayuno: 'desayuno', comida: 'comida', snack: 'snack', cena: 'cena' };
// Franja siguiente según la hora (fase K): a dónde iría lo que añadas ahora.
export function comidaSiguiente(hora = new Date().getHours()) {
  if (hora < 11) return 'desayuno';
  if (hora < 16) return 'comida';
  if (hora < 20) return 'snack';
  return 'cena';
}
const NUTRIENTES_COACH = [
  { k: 'prot', meta: 'protG', nombre: 'proteína', uni: 'g', umbral: 5, icono: 'proteina' },
  { k: 'carbs', meta: 'carbsG', nombre: 'hidratos', uni: 'g', umbral: 15, icono: 'arroz' },
  { k: 'grasa', meta: 'grasaG', nombre: 'grasa', uni: 'g', umbral: 3, icono: 'aguacate' },
  { k: 'fibra', meta: 'fibraG', nombre: 'fibra', uni: 'g', umbral: 2, icono: 'trigo' },
];
const numC = v => Number.isFinite(Number(v)) ? Number(v) : 0;

function datosNutri(ctx) {
  const detalle = ctx?.nutricionDetalle || {};
  const real = detalle.real || {};
  const est = detalle.estimacion || {};
  return {
    fecha: detalle.fecha || '', real, est,
    metas: est.metas && Object.keys(est.metas).length ? est.metas : (ctx?.nutricion || {}),
    hoy: real.hoy || {}, periodos: real.periodos || {},
    planificador: detalle.planificador || null,
    disponibles: detalle.disponibles || null,
    recetas: ctx?.recetasDisponibles || RECETAS,
  };
}

// Défices recalculados al momento: solo con registros reales de hoy y metas.
// Si no hay registro o no hay meta, no se devuelve ningún déficit.
function huecosNutri(d) {
  if (!d.hoy.registrado || !numC(d.metas.kcal)) return [];
  const todos = [{ k: 'kcal', meta: 'kcal', nombre: 'calorías', uni: 'kcal', umbral: 120, icono: 'fuego' }, ...NUTRIENTES_COACH];
  return todos.map(x => {
    const meta = numC(d.metas[x.meta]);
    const cons = numC(d.hoy[x.k]);
    return { ...x, meta, cons, falta: Math.round(meta - cons) };
  })
    .filter(x => x.meta > 0 && x.falta >= x.umbral)
    .sort((a, b) => b.falta / b.umbral - a.falta / a.umbral);
}

// Opciones reales del contexto: alimentos frecuentes y recetas de la app,
// respetando las recetas excluidas y priorizando las favoritas.
function opcionesNutri(d, nutrient, { comida = null, max = 2 } = {}) {
  const pref = d.est.preferencias || {};
  const excluidas = new Set((pref.excluidasIds || []).map(String));
  const favoritas = new Set((pref.favoritasIds || []).map(String));
  const minPorRacion = { prot: 8, carbs: 12, grasa: 4, fibra: 2, kcal: 100 }[nutrient.k] || 1;
  const vistos = new Set();
  const alimentos = (d.real.frecuentes || [])
    .filter(x => x.nombre && !excluidas.has(String(x.id || '')) && numC(x[nutrient.k]) >= minPorRacion)
    .slice(0, max)
    .map(x => ({
      nombre: x.nombre,
      detalle: `~${n0(x[nutrient.k])} ${nutrient.uni} por ración habitual${x.gramos ? ` (~${x.gramos} g)` : ''}`,
      href: d.recetas.some(r => r.id === x.id) ? `#nutricion/receta/${x.id}` : '#nutricion',
      // Fase K: botón para añadirlo al diario de hoy (nada se añade solo).
      accion: x.id ? { tipo: 'diarioAnadir', comida: comida || comidaSiguiente(), entradaTipo: x.tipo === 'receta' || d.recetas.some(r => r.id === x.id) ? 'receta' : 'alimento', id: x.id, gramos: x.gramos || null, nombre: x.nombre } : null,
    }));
  alimentos.forEach(x => vistos.add(x.nombre));

  let candidatas = d.recetas.filter(r => !excluidas.has(r.id) && (!comida || r.comidas.includes(comida)));
  if (!candidatas.length) candidatas = d.recetas.filter(r => !excluidas.has(r.id));
  const recetas = candidatas
    .map(r => ({ r, total: resumenReceta(r).total }))
    .sort((a, b) => (favoritas.has(b.r.id) ? 1 : 0) - (favoritas.has(a.r.id) ? 1 : 0)
      || numC(b.total[nutrient.k]) - numC(a.total[nutrient.k]))
    .slice(0, max)
    .filter(x => !vistos.has(x.r.nombre))
    .map(({ r, total }) => ({
      nombre: r.nombre,
      detalle: `${n0(total.kcal)} kcal · ${n0(total[nutrient.k])} ${nutrient.uni} por ración`,
      href: `#nutricion/receta/${r.id}`,
      accion: { tipo: 'diarioAnadir', comida: comida || comidaSiguiente(), entradaTipo: 'receta', id: r.id, racion: 1, nombre: r.nombre },
    }));
  return { alimentos, recetas };
}

function opcionesNutriHTML(opciones) {
  const filas = [...(opciones?.alimentos || []), ...(opciones?.recetas || [])].slice(0, 4);
  if (!filas.length) return '';
  return `<ul class="ciencia-puntos">${filas.map(o =>
    `<li>${o.href ? `<a href="${esc(o.href)}">${esc(o.nombre)}</a>` : esc(o.nombre)} · ${esc(o.detalle)}${o.accion ? ` <button class="btn peq" data-a="coachAccion" data-acc="${esc(JSON.stringify(o.accion))}">Añadir al diario (${esc(COMIDA_NOMBRES[o.accion.comida] || o.accion.comida)})</button>` : ''}</li>`).join('')}</ul>
  <p class="tenue">Nada se apunta solo: se añade a tu diario de hoy solo si pulsas el botón.</p>`;
}

function metasNutriTxt(d) {
  const m = d.metas;
  if (!numC(m.kcal)) return 'sin metas calculadas: declara sexo, edad, altura, peso y actividad en <a href="#nutricion/objetivos">Objetivos</a>';
  return `${n0(m.kcal)} kcal, ${n0(m.protG)} g proteína, ${n0(m.carbsG)} g hidratos, ${n0(m.grasaG)} g grasa, ${n0(m.fibraG)} g fibra y ${(numC(m.aguaMl) / 1000).toFixed(1)} L de agua`;
}

const AVISO_NUTRI = '<p class="tenue">Solo cuento lo que has anotado. Un día sin registros no es consumo cero. Es orientación, no consejo médico: no diagnostico ni receto.</p>';

/** Respuesta estructurada de tu entrenador nutricional con los datos del contexto. */
function responderNutricion(pregunta, ctx, tipo) {
  const d = datosNutri(ctx);
  const h = d.hoy;
  const metas = metasNutriTxt(d);
  const huecos = huecosNutri(d);
  const p7 = d.periodos['7d'] || {};
  const p30 = d.periodos['30d'] || {};
  const sinRegistro = !h.registrado;
  if (!numC(d.metas.kcal)) return {
    titulo: 'Nutrición sin metas calculadas',
    html: `<p><b>Dato real:</b> ${sinRegistro ? 'hoy no hay comidas registradas (no es 0 kcal)' : `${n0(h.kcal)} kcal y ${h.prot || 0} g de proteína anotados`}.</p>
      <p>Declara sexo, edad, altura, peso y actividad en <a href="#nutricion/objetivos">Nutrición → Objetivos</a> para tener metas estimadas y poder comparar.</p>${AVISO_NUTRI}`,
  };
  const huecosHTML = lista => lista.length
    ? `<ul class="ciencia-puntos">${lista.map(x => `<li><b>${x.nombre}:</b> ${n0(x.cons)} de ${n0(x.meta)} ${x.uni}; faltan ${n0(x.falta)} ${x.uni}.</li>`).join('')}</ul>`
    : '';

  if (tipo === 'plan') {
    const plan = d.planificador || { fecha: d.fecha || hoyIso(), comidas: {}, total: null };
    const fecha = plan.fecha || hoyIso();
    const comida = /desayuno/i.test(pregunta) ? 'desayuno'
      : /merienda|snack/i.test(pregunta) ? 'snack'
        : /\bcomida\b|comer/i.test(pregunta) ? 'comida' : 'cena';
    const pref = d.est.preferencias || {};
    const excluidasSet = new Set((pref.excluidasIds || []).map(String));
    const favoritasSet = new Set((pref.favoritasIds || []).map(String));
    const yaEnPlan = new Set(Object.values(plan.comidas || {}).flatMap(x => x.entradas || []));
    const recetas = d.recetas.filter(r => !excluidasSet.has(String(r.id)) && !yaEnPlan.has(r.nombre))
      .sort((a, b) => Number(favoritasSet.has(String(b.id))) - Number(favoritasSet.has(String(a.id))));
    const propuestas = proponerComidasPlan({
      recetas, metas: d.metas, consumo: plan.total || {}, comida, fecha, limite: 3,
    });
    return {
      titulo: `Propuestas para tu plan del ${fecha}`,
      html: `<p><b>Dato real del planificador:</b> ${plan.total
        ? `${n0(plan.total.kcal)} kcal y ${plan.total.prot} g de proteína previstos`
        : 'sin comidas planificadas'} para ${esc(fecha)}. Lo planificado NO está en el diario.</p>
        <p><b>Estimación:</b> ${metas}. Opciones para ${esc(COMIDA_NOMBRES[comida] || comida)} con recetas de la app: sus nutrientes están calculados desde los ingredientes${favoritasSet.size ? '; priorizo tus favoritas' : ''}.</p>
        ${propuestas.length ? propuestas.map(p => `<div class="coach-sug" data-sug="${esc(p.id)}">
          <span class="cs-ic">${icoDe(p.icono)}</span>
          <div class="cs-t"><b>${esc(p.titulo)}</b><p>${esc(p.texto)}</p>
            <details class="cs-por"><summary>¿Por qué?</summary><p>${esc(p.motivo)}</p></details></div>
          <div class="cs-acc">
            <button class="btn peq" data-a="coachAccion" data-acc="${esc(JSON.stringify(p.accion))}" data-sug="${esc(p.id)}">Añadir al plan</button>
            <button class="enlace cs-x" data-a="coachIgnorar" data-sug="${esc(p.id)}">Ignorar</button>
          </div></div>`).join('') : '<p class="tenue">No hay recetas disponibles para esa comida con tus filtros actuales.</p>'}
        <p class="tenue">Revisa cada opción antes de añadirla. No se apunta nada al diario automáticamente.</p>${AVISO_NUTRI}`,
    };
  }

  if (tipo === 'dia') {
    if (sinRegistro) return {
      titulo: 'Tu día de hoy: sin registros',
      html: `<p><b>Dato real (${esc(d.fecha)}):</b> no hay comidas anotadas hoy. No lo interpreto como 0 kcal ni doy por cubiertos tus objetivos.</p>
        <p><b>Estimación:</b> ${metas}.</p>
        <p>Anota lo que has tomado en <a href="#nutricion">Nutrición → Diario</a> y te digo con cifras reales qué falta y qué opciones tienes.</p>${AVISO_NUTRI}`,
    };
    const opciones = huecos.length ? opcionesNutri(d, huecos[0]) : null;
    return {
      titulo: 'Análisis de tu día de hoy',
      html: `<p><b>Dato real (${esc(d.fecha)}):</b> ${n0(h.kcal)} kcal · ${h.prot || 0} g proteína · ${h.carbs || 0} g hidratos · ${h.grasa || 0} g grasa · ${h.fibra || 0} g fibra · ${h.vasos || 0} vasos (${comidasTxt(h.comidas)}).</p>
        <p><b>Estimación:</b> ${metas}.</p>
        ${huecos.length ? `<p>Huecos claros con lo registrado:</p>${huecosHTML(huecos.slice(0, 4))}${opcionesNutriHTML(opciones)}` : '<p>No veo un déficit claro con lo registrado; no voy a inventar carencias.</p>'}
        <p class="tenue">${numC(d.metas.aguaMl) ? `Agua: ${h.vasos || 0} vasos de ${Math.round(numC(d.metas.aguaMl) / VASO_ML_COACH)} (${(numC(d.metas.aguaMl) / 1000).toFixed(1)} L estimados).` : ''}</p>${AVISO_NUTRI}`,
    };
  }

  if (tipo === 'semana') {
    if (!p7.registrados) return {
      titulo: 'Tu última semana: sin registros',
      html: `<p><b>Dato real:</b> no hay comidas anotadas en los últimos 7 días. Eso no son 7 días a 0 kcal: simplemente falta información.</p>
        <p><b>Estimación:</b> ${metas}.</p>
        <p>Registra aunque sea una comida al día en <a href="#nutricion">Nutrición → Diario</a> para poder comparar medias reales.</p>${AVISO_NUTRI}`,
    };
    const m = p7.medias || {};
    const tend = p7.previo && numC(p7.previo.kcal)
      ? ` La semana anterior tuvo una media de ${n0(p7.previo.kcal)} kcal sobre sus días registrados (${Math.round(numC(m.kcal) - numC(p7.previo.kcal)) >= 0 ? '+' : '−'}${n0(Math.abs(Math.round(numC(m.kcal) - numC(p7.previo.kcal))))} kcal).`
      : '';
    const porDia = (p7.porDia || []).map(x => `${String(x.fecha).slice(5)} ${x.kcal == null ? 'sin registro' : `${n0(x.kcal)} kcal`}`).join(' · ');
    return {
      titulo: 'Análisis de tu última semana',
      html: `<p><b>Dato real:</b> ${p7.registrados}/7 días con comidas. Media calculada solo sobre esos días: ${n0(m.kcal)} kcal, ${n0(m.prot)} g proteína, ${n0(m.fibra)} g fibra.${tend}</p>
        <p><b>Kcal reales por día:</b> ${esc(porDia)}. Los días sin registro no cuentan como 0.</p>
        <p><b>Estimación:</b> ${metas}.</p>
        ${numC(m.kcal) && numC(d.metas.kcal) && Math.round(numC(d.metas.kcal) - numC(m.kcal)) >= 120 ? `<p>La media semanal queda ${n0(numC(d.metas.kcal) - numC(m.kcal))} kcal por debajo de la meta estimada. Revisa si faltan comidas por anotar antes de ajustar nada.</p>` : '<p>Con los días registrados no aparece un déficit semanal claro; no invento carencias.</p>'}
        ${AVISO_NUTRI}`,
    };
  }

  if (tipo === 'mes') {
    const actual = p30.medias;
    const anterior = p30.previo;
    if (!p30.registrados || !actual || !anterior || !numC(anterior.kcal)) return {
      titulo: 'Comparación con el mes pasado',
      html: `<p><b>Dato real:</b> tienes ${p30.registrados} días registrados en los últimos 30 y no hay medias fiables de los 30 días anteriores. No puedo decir si mejoras sin ambos periodos; un día sin registro no es consumo cero.</p>
        <p><b>Estimación:</b> ${metas}.</p>
        <p>Sigue anotando comidas y vuelve a preguntarme dentro de unos días.</p>${AVISO_NUTRI}`,
    };
    const dK = Math.round(numC(actual.kcal) - numC(anterior.kcal));
    const dP = Math.round(numC(actual.prot) - numC(anterior.prot));
    const dF = Math.round(numC(actual.fibra) - numC(anterior.fibra));
    const objetivo = String(d.est.metas?.objetivo || '');
    const haciaObjetivo = /perder|recompo/i.test(objetivo) ? dK <= -80
      : /ganar/i.test(objetivo) ? dK >= 80 : Math.abs(dK) <= 80;
    return {
      titulo: '¿Estoy mejorando respecto al mes pasado?',
      html: `<p><b>Dato real (medias sobre días registrados):</b> últimos 30 días ${p30.registrados}/30 · ${n0(actual.kcal)} kcal, ${n0(actual.prot)} g proteína y ${n0(actual.fibra)} g fibra; 30 días anteriores ${n0(anterior.kcal)} kcal, ${n0(anterior.prot)} g proteína y ${n0(anterior.fibra)} g fibra.</p>
        <p><b>Cambio:</b> ${dK >= 0 ? '+' : '−'}${n0(Math.abs(dK))} kcal, ${dP >= 0 ? '+' : '−'}${n0(Math.abs(dP))} g proteína, ${dF >= 0 ? '+' : '−'}${n0(Math.abs(dF))} g fibra de media.${d.real.cambioPeso30 != null ? ` Peso: ${d.real.cambioPeso30 > 0 ? '+' : ''}${d.real.cambioPeso30} kg en 30 días (dato real).` : ''}</p>
        <p><b>Estimación:</b> objetivo ${esc(objetivo || 'sin definir')}, ${metas}. ${haciaObjetivo ? 'La media se mueve en la dirección de ese objetivo estimado.' : 'La media no se mueve claramente en esa dirección; revisa primero los registros.'} No afirmo que hayas alcanzado nada solo con estas medias.</p>${AVISO_NUTRI}`,
    };
  }

  if (tipo === 'cena') {
    if (sinRegistro) {
      const opciones = opcionesNutri(d, NUTRIENTES_COACH[0], { comida: 'cena' });
      return {
        titulo: 'Ideas para cenar',
        html: `<p><b>Dato real:</b> hoy no hay comidas registradas, así que no puedo calcular cuánto te falta para cenar sin inventar datos.</p>
          <p><b>Estimación:</b> ${metas}. Estas cenas salen de tus recetas y de lo que sueles anotar:</p>
          ${opcionesNutriHTML(opciones)}${AVISO_NUTRI}`,
      };
    }
    const principal = huecos.find(x => x.k === 'prot') || huecos[0] || NUTRIENTES_COACH[0];
    const opciones = opcionesNutri(d, principal, { comida: 'cena' });
    const restoProt = Math.round(numC(d.metas.protG) - numC(h.prot));
    return {
      titulo: 'Qué podrías cenar',
      html: `<p><b>Dato real de hoy:</b> ${n0(h.kcal)} kcal y ${h.prot || 0} g de proteína anotados.</p>
        <p><b>Estimación:</b> ${metas}.${huecos.length ? ` Con lo registrado, el hueco principal es ${esc(principal.nombre)} (${n0(principal.falta)} ${principal.uni}).` : ' No veo un hueco claro: una cena ligera es suficiente.'}</p>
        ${opcionesNutriHTML(opciones)}
        <p class="tenue">${restoProt > 0 ? `Si quieres cerrar la proteína del día, busca ~${n0(restoProt)} g más repartidos en la cena.` : 'La proteína registrada ya cubre la referencia estimada.'} Ajusta raciones a tu hambre; no es una receta médica.</p>${AVISO_NUTRI}`,
    };
  }

  if (tipo === 'proteinas') {
    const prot = NUTRIENTES_COACH[0];
    if (sinRegistro) return {
      titulo: 'Tu proteína de hoy',
      html: `<p><b>Dato real:</b> hoy no hay comidas anotadas, así que no puedo afirmar cuánta proteína te falta.</p>
        <p><b>Estimación:</b> ${metas}. Anota lo que comas en <a href="#nutricion">Nutrición → Diario</a> y te lo calculo con datos reales.</p>${AVISO_NUTRI}`,
    };
    const falta = Math.round(numC(d.metas.protG) - numC(h.prot));
    if (falta < prot.umbral) return {
      titulo: 'Tu proteína de hoy',
      html: `<p><b>Dato real:</b> ${n0(h.prot)} g de proteína anotados. <b>Estimación:</b> ${n0(d.metas.protG)} g de meta.</p>
        <p>Con lo registrado no aparece un déficit claro de proteína; no voy a inventar una carencia.</p>${AVISO_NUTRI}`,
    };
    const opciones = opcionesNutri(d, prot);
    return {
      titulo: `Te faltan ${n0(falta)} g de proteína`,
      html: `<p><b>Dato real:</b> ${n0(h.prot)} g anotados de ${n0(d.metas.protG)} g estimados.</p>
        <p><b>Opciones con tus datos</b> (alimentos que sueles registrar y recetas de la app):</p>${opcionesNutriHTML(opciones)}
        <p class="tenue">Reparte el objetivo entre comidas en lugar de concentrarlo todo en una. No es consejo médico.</p>${AVISO_NUTRI}`,
    };
  }

  // Pregunta libre de nutrición: resumen corto con lo que hay y opciones reales.
  const principal = huecos[0];
  return {
    titulo: 'Tu nutrición con datos reales',
    html: `<p><b>Dato real de hoy:</b> ${sinRegistro ? 'sin comidas registradas (no es 0 kcal)' : `${n0(h.kcal)} kcal, ${h.prot || 0} g proteína, ${h.carbs || 0} g hidratos, ${h.grasa || 0} g grasa, ${h.fibra || 0} g fibra`}.</p>
      <p><b>Estimación:</b> ${metas}.</p>
      ${principal ? `<p>El hueco más claro hoy es ${esc(principal.nombre)} (${n0(principal.falta)} ${principal.uni}).</p>${opcionesNutriHTML(opcionesNutri(d, principal))}` : '<p>No veo un déficit claro con lo registrado; no invento carencias.</p>'}
      <p class="tenue">Puedes preguntarme «Analiza mi día de hoy», «Analiza mi última semana», qué te falta, qué cenar o cómo va el mes.</p>${AVISO_NUTRI}`,
  };
}

/**
 * Respuesta dla respuesta sin conexión a una pregunta en lenguaje natural.
 * Es el único punto de entrada del chat local: en app.js, coachEnviar()
 * llega aquí tanto en modo local como sin conexión o cuando la IA falla.
 * Por eso la protección va aquí y no en cada llamada: si el motor lanza,
 * el chat recibe una respuesta honesta y terminar() guarda igual la
 * pregunta, la respuesta y el historial, sin dejar el chat colgado.
 *
 * Contrato para la interfaz (fase H): siempre { titulo, html }. Cuando la
 * respuesta es determinista y local —tema de la app o dato calculado de
 * tus registros— trae además `local: true` y `enlaces: [{ ruta, texto }]`
 * con rutas hash reales sin «#» (máx. 4) para pintar botones tocables y
 * responder sin esperar a la IA (sin cuenta, sin clave, sin conexión).
 * Sin `enlaces`, app.js puede dejar que responda la IA si está conectada
 * y usar esta respuesta como red de seguridad.
 * @returns {{titulo:string, html:string, local?:true, enlaces?:Array<{ruta:string, texto:string}>}}
 */
export function responder(pregunta, ctx) {
  try {
    const r = responderLocal(pregunta, ctx);
    if (!r || typeof r.titulo !== 'string' || typeof r.html !== 'string' || !r.html.trim()) {
      throw new Error('Respuesta local sin título o sin contenido');
    }
    return r;
  } catch (e) {
    console.error('Coach local: no se pudo preparar la respuesta', e);
    return {
      titulo: 'No he podido analizarlo',
      html: `<p>Algo ha fallado al preparar mi respuesta con tus datos, así que prefiero no inventar una. No se ha cambiado ningún registro y tu pregunta queda guardada en la conversación.</p>
        <p>Vuelve a preguntármelo; si sigue pasando, revisa que tus registros estén completos y prueba con una pregunta más concreta.</p>`,
    };
  }
}

// ---------------------------------------------------------------------
// Router del chat local (fase H). Orden de reconocimiento:
//  1. Preguntas deterministas con tus datos o en contexto (sesión en
//     curso, por qué este peso, peso corporal, músculos de hoy,
//     ejercicio nombrado, cambiar ejercicio, running/pasos/sueño/
//     suplementos/agua con datos reales o respuesta honesta).
//  2. Nutrición concreta (día, semana, mes, cena, proteína, plan).
//  3. Tema de la app (base de conocimiento de asistente.js): respuesta
//     local con enlaces a rutas reales, sin cuenta/clave/conexión.
//  4. Intenciones clásicas de entrenamiento y nutrición.
//  5. Fallback honesto que lista lo que sí sabe; sin enlaces, para que
//     la IA pueda responder si está conectada.
// Todo se compara sobre el texto normalizado (sin acentos ni signos) y
// con raíces verbales, para que «¿Cómo cambio un ejercicio?», «Quiero
// cambiar este ejercicio», «¿Qué ceno hoy?» y «¿Qué puedo cenar?»
// acierten igual.
// ---------------------------------------------------------------------
const conEnlaces = (r, enlaces) => ({ ...r, local: true, enlaces: enlaces.slice(0, 4) });
const fmtDec = v => Number(v).toLocaleString('es-ES', { maximumFractionDigits: 1 });

// Ejercicio al que se refiere «este ejercicio»: el de la sesión en curso
// (primero con series pendientes), el que app.js pase en contexto o el
// primero del plan.
function itemActual(ctx) {
  const enCurso = ctx.enCurso?.ejercicios || [];
  const item = enCurso.find(e => (e.series || []).some(r => !r.hecho)) || enCurso[0] || null;
  if (item) return item;
  const idCtx = typeof ctx.ejercicioActual === 'object' ? ctx.ejercicioActual?.id : null;
  if (idCtx && porId[idCtx]) return { id: idCtx, series: [] };
  const nombreCtx = (typeof ctx.ejercicioActual === 'string' && ctx.ejercicioActual)
    || ctx.sesionEnCurso?.ejercicioActual || null;
  if (nombreCtx) {
    const ej = Object.values(porId).find(e => e.nombre === nombreCtx);
    if (ej) return { id: ej.id, series: [] };
  }
  return ctx.planSesiones?.flatMap(s => s.ejercicios || [])[0] || null;
}

// 2.68: ejercicio «actual» de verdad (sesión en curso o ficha en
// contexto), sin caer al primero del plan. Caer al plan hizo que
// «¿Para qué sirve la canela…?» respondiera la técnica del Press de
// banca: «para que sirve» disparaba técnica y el «actual» era el plan.
function itemActualSeguro(ctx) {
  if (!ctx.enCurso && !ctx.ejercicioActual && !ctx.sesionEnCurso?.ejercicioActual) return null;
  return itemActual(ctx);
}

// Ejercicio nombrado en la pregunta («sentadilla búlgara», «press de
// banca»): coincidencia por palabras significativas del nombre del
// catálogo, sin acentos y tolerando el plural. Devuelve { ej, familia }
// donde familia son variantes empatadas, o null si no hay un nombre
// claro (una sola palabra genérica como «remo» no basta para elegir).
// «una/dos» y las letras sueltas (barra Z, remo en T, flexiones en V,
// elevación en W) distinguen variantes: no son palabras vacías. Sin
// esto, «a una mano» empataba con «a dos manos» y ganaba la variante
// equivocada (auditoría 884: 17 de 884 por nombre exacto).
const PALABRAS_VACIAS = new Set(['con', 'sin', 'de', 'la', 'el', 'en', 'y', 'a', 'al', 'del', 'para', 'por', 'los', 'las', 'su', 'se']);
const raizPalabra = w => (w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w);
// Alias en claro: la palabra antigua y la nueva nombran el mismo ejercicio.
const aliasEjercicio = txt => txt.replace(/\bface pull\b/g, 'tiron a la cara en polea')
  .replace(/\bdead bug\b/g, 'brazo y pierna contrarios boca arriba')
  .replace(/\bhack squat\b/g, 'sentadilla en maquina inclinada')
  .replace(/\bpull through\b/g, 'extension de cadera en polea baja')
  .replace(/\bthruster\b/g, 'sentadilla con empuje sobre la cabeza')
  .replace(/\bswing\b/g, 'balanceo')
  .replace(/\bgoblet\b/g, 'al pecho')
  .replace(/\bpike\b/g, 'en v invertida')
  .replace(/\bpistol\b/g, 'a una pierna')
  .replace(/\bsissy\b/g, 'inclinada atras')
  .replace(/\blandmine\b/g, 'con barra anclada en el suelo')
  .replace(/\brenegado\b/g, 'en plancha')
  .replace(/\bkettlebells?\b/g, 'pesa rusa')
  .replace(/\bfartlek\b/g, 'cambios de ritmo')
  .replace(/\btempo\b/g, 'ritmo fuerte controlado');
function ejercicioNombrado(p) {
  p = aliasEjercicio(p);
  const palabras = new Set(p.split(' ').filter(Boolean).map(raizPalabra));
  let mejor = null;
  let exacto = null;
  const candidatos = [];
  for (const ej of EJERCICIOS) {
    const nombreNorm = aliasEjercicio(normalizar(ej.nombre));
    // Nombre exacto dentro de la pregunta: manda el más largo, para
    // que «press de banca con mancuernas» no caiga en «press de banca»
    // y «leñador de abajo arriba» no empate con «de arriba abajo».
    if (nombreNorm && ` ${p} `.includes(` ${nombreNorm} `)
      && (!exacto || nombreNorm.length > exacto.nombreNorm.length)) exacto = { ej, nombreNorm };
    const tokens = [...new Set(nombreNorm.split(' ')
      .filter(w => (w.length > 2 || 'ztvw'.includes(w)) && !PALABRAS_VACIAS.has(w)).map(raizPalabra))];
    if (!tokens.length) continue;
    const tokensHallados = tokens.filter(t => palabras.has(t));
    const hallados = tokensHallados.length;
    if (!hallados) continue;
    const c = { ej, hallados, total: tokens.length, ratio: hallados / tokens.length, token: tokensHallados[0] };
    candidatos.push(c);
    if (!mejor
      || c.hallados > mejor.hallados
      || (c.hallados === mejor.hallados && c.ratio > mejor.ratio)
      || (c.hallados === mejor.hallados && c.ratio === mejor.ratio
        && (ej.equipo?.length || 9) < (mejor.ej.equipo?.length || 9))) mejor = c;
  }
  if (exacto) return { ej: exacto.ej, familia: [] };
  if (!mejor) return null;
  const familia = candidatos.filter(c => c.hallados === mejor.hallados && c.ratio === mejor.ratio && c.ej.id !== mejor.ej.id);
  // Una sola palabra solo nombra si es larga y distintiva: «peso» en
  // «¿Por qué este peso?» no es el peso muerto.
  const claro = mejor.hallados >= 2 || mejor.total === 1
    || (mejor.hallados === 1 && mejor.ratio >= 0.5 && familia.length <= 2 && (mejor.token || '').length >= 7);
  return claro ? { ej: mejor.ej, familia: familia.map(c => c.ej) } : null;
}
// Respuesta de técnica de un ejercicio concreto, con la guía existente.
// Biblioteca (soloBiblioteca): su ficha aún no tiene paso a paso propio
// (en revisión técnica), así que el coach cubre con el inicio/fin y las
// claves de su movimiento, sin inventar agarre ni posición que no
// consten y sin prometer pasos ni vídeo en la ficha.
function respuestaTecnica(ej, familia = []) {
  const guia = guiaEjercicio(ej);
  const pasos = (guia.pasos || []).slice(0, 4);
  const claves = (guia.claves || []).slice(0, 3);
  const errores = (guia.errores || []).slice(0, 3);
  const chips = tecnicaChips(ej);
  const intro = ej.soloBiblioteca
    ? `Trabaja sobre todo <b>${esc(nombresMus(ej.musculos || []))}</b>. Es un ejercicio de la biblioteca: en su ficha el paso a paso está en revisión técnica, así que te lo resumo aquí con su inicio y su fin.`
    : `Trabaja sobre todo <b>${esc(nombresMus(ej.musculos || []))}</b>. En su ficha tienes la animación, el inicio y el fin y el paso a paso.`;
  return conEnlaces({
    titulo: `Cómo hacer ${ej.nombre}`,
    html: `<p>${intro}</p>
      ${chips.length ? `<p><b>Con qué y cómo:</b> ${esc(chips.join(' · '))}.</p>` : ''}
      ${pasos.length ? `<ol class="ciencia-puntos">${pasos.map(c => `<li>${esc(c)}</li>`).join('')}</ol>` : ''}
      ${claves.length ? `<ul class="ciencia-puntos">${claves.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      ${guia.resp ? `<p><b>Respiración:</b> ${esc(guia.resp)}</p>` : ''}
      ${errores.length ? `<p><b>Errores que conviene evitar:</b> ${errores.map(c => esc(c)).join(' · ')}.</p>` : ''}
      ${familia.length ? `<p class="tenue">También tienes en el catálogo: ${familia.slice(0, 3).map(e => esc(e.nombre)).join(', ')}.</p>` : ''}
      <p class="tenue">Si al hacerlo notas dolor articular, para y consúltalo con un profesional. La técnica va antes que la carga.</p>`,
  }, [
    { ruta: `ejercicio/${ej.id}`, texto: `Ficha de ${ej.nombre}` },
    { ruta: 'ejercicios', texto: 'Entrena · Ejercicios' },
  ]);
}
// «¿Por qué este peso?» / «¿Cuánto pongo en X?»: la carga sugerida sale
// de tu última sesión de ese ejercicio, el rango objetivo y tu
// valoración. Sin referencia tuya, se dice y se da la regla general.
function respuestaCarga(ctx, item, { porQue = false } = {}) {
  const ej = item ? (porId[item.id] || {}) : {};
  const nombre = ej.nombre || item?.nombre || 'ese ejercicio';
  const ult = item ? ultimoDe(ctx, item.id) : null;
  const m = ult ? mejorSerie(ult.series) : null;
  const inc = incremento(ej, ult?.valoracion);
  const rango = item?.repsMin && item?.repsMax ? `${item.repsMin}-${item.repsMax} repeticiones` : null;
  const filaPendiente = (item?.series || []).find(r => !r.hecho && r.kgSug);
  const sugerido = filaPendiente?.kgSug || null;
  const enlaces = [
    ...(item?.id ? [{ ruta: `ejercicio/${item.id}`, texto: `Ficha de ${nombre}` }] : []),
    { ruta: ctx.enCurso ? 'sesion' : 'programa', texto: ctx.enCurso ? 'Sesión en curso' : 'Entrena · Hoy' },
  ];
  if (!m?.kg) {
    return conEnlaces({
      titulo: porQue ? `Por qué este peso en ${nombre}` : `Cuánto poner en ${nombre}`,
      html: `<p>No tengo una sesión tuya registrada de <b>${esc(nombre)}</b> todavía, así que no hay una carga tuya de la que partir${sugerido ? `; la sugerencia de hoy (${fmtDec(sugerido)} kg) es solo un punto de partida` : ''}.</p>
        <p>Empieza con un peso que te deje hacer ${rango ? `<b>${rango}</b>` : 'el rango'} con buena técnica, dejando 2-3 repeticiones en reserva (RIR 2-3 en compuestos, RIR 1-2 en aislamiento). Al marcar tus series, la app aprende de ese registro y ajusta la sugerencia.</p>`,
    }, enlaces);
  }
  const completo = item?.repsMax ? m.reps >= item.repsMax : null;
  const explicacion = ult.valoracion === 'duro'
    ? 'y valoraste la sesión como dura, así que se mantiene la carga'
    : completo
      ? `y completaste el tope del rango, así que toca subir <b>${fmtDec(inc)} kg</b> (a <b>${fmtDec(m.kg + inc)} kg</b>)`
      : completo === false
        ? 'y no llegaste al tope del rango, así que se repite la carga buscando sumar repeticiones'
        : 'y desde ahí se ajusta según completes el rango';
  return conEnlaces({
    titulo: porQue ? `Por qué este peso en ${nombre}` : `Cuánto poner en ${nombre}`,
    html: `<p>${sugerido ? `Te sugiere <b>${fmtDec(sugerido)} kg</b> porque ` : 'La referencia es tu última sesión: '}la última vez hiciste <b>${fmtDec(m.kg)} kg × ${m.reps} repeticiones</b>${rango ? ` con objetivo de <b>${rango}</b>` : ''} ${explicacion}.</p>
      <ul class="ciencia-puntos">
        <li>Si hoy completas el rango con margen, la próxima vez sube ${fmtDec(inc)} kg.</li>
        <li>Si te quedas corto de repeticiones, baja un 5 % o repite e intenta sumar una.</li>
        <li>Tu valoración al terminar (fácil, bien o duro) también ajusta cuánto sube.</li>
      </ul>
      <p class="tenue">Regla: deja <b>2-3 repeticiones en reserva</b> en los compuestos y <b>1-2</b> en los de aislamiento. Es una sugerencia desde tus datos, no una orden: si la técnica se rompe, baja.</p>`,
  }, enlaces);
}


// ---------------------------------------------------------------------
// Registro de comidas hablando o escribiendo al coach (2.60)
// ---------------------------------------------------------------------
// «Añade al desayuno 20 g de nueces, un yogur natural y un kiwi» se
// interpreta EN EL DISPOSITIVO contra el catálogo existente (base +
// naturales/importados ya descargados por coachEnviar). Nada se guarda
// hasta pulsar «Añadir a…», igual que en Cámara mágica: la respuesta es
// una propuesta con kcal/macros del catálogo, y lo que no se encuentra
// o es ambiguo se dice y queda fuera, sin inventar valores.
// Una pregunta nunca registra nada.
const NUMEROS_PALABRA = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, medio: 0.5, media: 0.5 };
const FRANJAS_TEXTO = { desayuno: 'desayuno', comida: 'comida', almuerzo: 'comida', cena: 'cena', snack: 'snack', merienda: 'snack' };
// Medidas caseras y su equivalencia visible en gramos (orientativa).
const MEDIDAS_CASERAS = [
  { re: /^(cucharaditas?|cucharadas? (pequenas?|de postre|de cafe)|cucharas? (pequenas?|de postre|de cafe))\b/, gramos: 5, texto: 'cucharada pequeña ≈ 5 g' },
  { re: /^(cucharadas? (soperas?|grandes?)|cucharas? (soperas?|grandes?)|cucharadas?|cucharas?)\b/, gramos: 15, texto: 'cucharada grande o sopera ≈ 15 g' },
  { re: /^punados?\b/, gramos: 30, texto: 'puñado ≈ 30 g' },
  { re: /^vasos?\b/, gramos: 250, texto: 'vaso ≈ 250 ml' },
  { re: /^tazas?\b/, gramos: 240, texto: 'taza ≈ 240 ml' },
];
const raizAlimento = w => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
const tokensAlimento = t => normalizar(t).split(' ').filter(w => w && !['de', 'del', 'la', 'el', 'en', 'con', 'sin'].includes(w)).map(raizAlimento);

// Busca un alimento del catálogo por el texto dictado. Solo acepta si
// todas las palabras del texto están en el nombre (o al revés): «frutos
// rojos» no se convierte en otra cosa. Empate claro = ambiguo.
function buscarAlimentoDictado(texto, catalogo) {
  const buscados = tokensAlimento(texto);
  if (!buscados.length) return { estado: 'no-encontrado' };
  let mejor = null; let empatados = [];
  for (const a of catalogo) {
    if (!a?.nombre || a.kcal == null) continue;
    // Nombre y alias naturales («boniato», «kéfir», «uvas»): gana la
    // mejor coincidencia de cualquiera de ellos.
    let puntos = null;
    // Nombre, alias y marca: dictar «yogur Hacendado» encuentra el
    // producto de supermercado igual que el buscador (2.72).
    for (const candidato of [a.nombre, ...(a.alias || []), a.marca ? `${a.nombre} ${a.marca}` : '']) {
      const nombre = tokensAlimento(candidato);
      if (!nombre.length) continue;
      const enNombre = buscados.every(w => nombre.includes(w));
      const nombreEnTexto = nombre.every(w => buscados.includes(w));
      if (!enNombre && !nombreEnTexto) continue;
      const exacto = nombre.length === buscados.length && enNombre;
      const p = (exacto ? 100 : nombreEnTexto ? 90 - (buscados.length - nombre.length) : 70 - (nombre.length - buscados.length) * 5) + (nombre[0] === buscados[0] ? 3 : 0);
      if (puntos == null || p > puntos) puntos = p;
    }
    if (puntos == null) continue;
    if (!mejor || puntos > mejor.puntos) { mejor = { alimento: a, puntos }; empatados = [a]; }
    else if (puntos === mejor.puntos && a.id !== mejor.alimento.id) empatados.push(a);
  }
  if (!mejor) return { estado: 'no-encontrado' };
  // Empate entre variantes de lo mismo («leche» desnatada o entera) es
  // ambiguo y se pregunta. Empate entre alimentos distintos que comparten
  // palabra («avena»: copos, harina, aceite) se resuelve por el orden del
  // catálogo, donde la forma habitual va primero, y la propuesta lo enseña.
  if (empatados.length > 1 && mejor.puntos < 100
    && empatados.every(a => tokensAlimento(a.nombre)[0] === tokensAlimento(empatados[0].nombre)[0])) {
    return { estado: 'ambiguo', candidatos: empatados.slice(0, 3) };
  }
  return { estado: 'ok', alimento: empatados[0] || mejor.alimento };
}

// Interpreta un fragmento («20 gramos de nueces», «un puñado de frutos
// rojos», «una cucharada pequeña de semillas de chía», «un kiwi»).
function interpretarFragmento(fragmento, catalogo) {
  let resto = fragmento.trim().replace(/^(y|e)\s+/, '').replace(/^(un poco|algo|un chorro|un chorrito)\s+(de\s+)?/, '');
  const original = resto;
  let cantidad = null; let medida = null; let textoCantidad = '';
  const num = t => NUMEROS_PALABRA[t] ?? (Number.isFinite(Number(t.replace(',', '.'))) ? Number(t.replace(',', '.')) : null);
  // Cantidad con unidad de peso/volumen, al principio o al final.
  const mPeso = resto.match(/(\d+(?:[.,]\d+)?|un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|medio|media)\s*(gramos?|g|kilos?|kg|mililitros?|ml|litros?|l)\b/);
  if (mPeso) {
    const n = num(mPeso[1]);
    const factor = /^(kilos?|kg|litros?|l)$/.test(mPeso[2]) ? 1000 : 1;
    cantidad = n * factor;
    textoCantidad = `${fmtDec(cantidad)} g`;
    resto = resto.replace(mPeso[0], ' ').replace(/\s+/g, ' ').trim();
  } else {
    // Cantidad + medida casera («un puñado de…», «dos cucharas grandes de…»).
    const mCant = resto.match(/^(un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|medio|media|\d+(?:[.,]\d+)?)\s+(.*)$/);
    const trasCantidad = mCant ? mCant[2] : resto;
    const casera = MEDIDAS_CASERAS.find(m => m.re.test(trasCantidad));
    if (casera) {
      const n = mCant ? num(mCant[1]) : 1;
      cantidad = n * casera.gramos;
      medida = casera.texto;
      textoCantidad = `${fmtDec(n)} × ${casera.texto} = ${fmtDec(cantidad)} g`;
      resto = trasCantidad.replace(casera.re, ' ').replace(/^\s*o\s+(soperas?|grandes?|pequenas?)\b/, ' ').replace(/\s+/g, ' ').trim();
    } else if (mCant) {
      // Unidades («2 huevos», «un yogur natural»): ración habitual del catálogo.
      cantidad = num(mCant[1]);
      medida = 'unidades';
      resto = trasCantidad;
    }
  }
  resto = resto.replace(/^(un poco|algo|un chorro|un chorrito)\s+(de\s+)?/, '').replace(/^(de|del)\s+/, '').trim();
  if (!resto) return { estado: 'sin-alimento', texto: original, textoCantidad };
  const hallado = buscarAlimentoDictado(resto, catalogo);
  if (hallado.estado !== 'ok') return { ...hallado, texto: resto, textoCantidad };
  const a = hallado.alimento;
  const porcion = Number(a.porcion) || 100;
  let gramos; let detalle;
  if (medida === 'unidades') {
    gramos = Math.round(cantidad * porcion);
    detalle = `${fmtDec(cantidad)} × ración habitual (${fmtDec(porcion)} g) = ${fmtDec(gramos)} g`;
  } else if (cantidad != null) {
    gramos = Math.round(cantidad);
    detalle = textoCantidad;
  } else {
    gramos = Math.round(porcion);
    detalle = `ración habitual (${fmtDec(gramos)} g)`;
  }
  return { estado: 'ok', alimento: a, gramos, detalle, macros: macrosDe(a, gramos) };
}

/**
 * ¿La frase pide registrar comida? Devuelve null si no (preguntas
 * incluidas) o la propuesta { comida, franjaSupuesta, items, total }.
 * Pura y comprobable en Node con un catálogo dado.
 */
export function interpretarRegistroComida(texto, { catalogo = alimentosBuscables(), hora = new Date().getHours() } = {}) {
  const bruto = String(texto || '').trim();
  if (!bruto || /[¿?]/.test(bruto)) return null;
  let p = normalizar(bruto)
    .replace(/\banaden?al\b/g, 'anade al').replace(/\banadeal\b/g, 'anade al');
  if (/^(que|como|cuanto|cuanta|cuantos|cuantas|cual|cuales|donde|cuando|por que|puedo|debo|deberia|es|son|hay)\b/.test(p)) return null;
  const verbo = p.match(/\b(anade|anadir|anademe|apunta|apuntar|apuntame|registra|registrar|registrame|agrega|agregar|mete|meteme|pon|ponme|incluye|suma|he comido|acabo de comer|he desayunado|he cenado|he merendado)\b/);
  if (!verbo) return null;
  let comida = null;
  for (const [palabra, clave] of Object.entries(FRANJAS_TEXTO)) {
    if (new RegExp(`\\b${palabra}\\b`).test(p)) { comida = clave; break; }
  }
  if (!comida && verbo[1] === 'he desayunado') comida = 'desayuno';
  if (!comida && verbo[1] === 'he cenado') comida = 'cena';
  if (!comida && verbo[1] === 'he merendado') comida = 'snack';
  const franjaSupuesta = !comida;
  if (!comida) comida = comidaSiguiente(hora);
  // Fuera el verbo, la franja y muletillas; queda la lista de alimentos.
  // Ojo: normalizar() borra las comas que separan alimentos, así que la
  // lista se limpia desde el texto original conservándolas.
  let lista = bruto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9,\s]/g, ' ').replace(/\banaden?al\b/g, 'anade al').replace(/\banadeal\b/g, 'anade al')
    .replace(verbo[0], ' ')
    .replace(/\b(al|a la|a el|en el|en la|para el|para la|de|del)\s+(desayuno|comida|almuerzo|cena|snack|merienda)\b/g, ' ')
    .replace(/\b(desayuno|comida|almuerzo|cena|snack|merienda)\b/g, ' ')
    .replace(/\b(de hoy|hoy|por favor|gracias)\b/g, ' ')
    .replace(/\s+/g, ' ').trim();
  if (!lista) return null;
  const fragmentos = lista.split(/\s*,\s*|\s+y\s+|\s+e\s+/)
    .flatMap(f => f.split(/\s+(?=(?:un|una|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|medio|media|\d+(?:[.,]\d+)?)\s+(?:punados?|cucharaditas?|cucharadas?|cucharas?|vasos?|tazas?|gramos?|g|kg|ml)\b)/))
    .flatMap(f => f.split(/\s+(?=(?:un|una)\s+[a-z])/))
    .map(f => f.trim()).filter(Boolean);
  if (!fragmentos.length) return null;
  const items = fragmentos.map(f => interpretarFragmento(f, catalogo));
  // Sin franja dicha y sin ningún alimento reconocido no es un registro:
  // es otra cosa («ponme un ejemplo») y sigue su camino normal.
  if (franjaSupuesta && !items.some(i => i.estado === 'ok')) return null;
  if (/^(pon|ponme|mete|meteme|suma|incluye)$/.test(verbo[1]) && !items.some(i => i.estado === 'ok')) return null;
  const total = sumarMacros(items.filter(i => i.estado === 'ok').map(i => i.macros));
  return { comida, franjaSupuesta, items, total, texto: bruto };
}

function respuestaRegistroComida(propuesta) {
  const nombreFranja = COMIDA_NOMBRES[propuesta.comida] || propuesta.comida;
  const ok = propuesta.items.filter(i => i.estado === 'ok');
  const fuera = propuesta.items.filter(i => i.estado !== 'ok');
  const filas = propuesta.items.map(i => {
    if (i.estado === 'ok') {
      const m = i.macros;
      return `<li><b>${esc(i.alimento.nombre)}</b> · ${esc(i.detalle)} · ${n0(m.kcal)} kcal · ${fmtDec(m.prot)} g proteína · ${fmtDec(m.carbs)} g hidratos · ${fmtDec(m.grasa)} g grasa · ${fmtDec(m.fibra)} g fibra</li>`;
    }
    if (i.estado === 'ambiguo') return `<li>${ico('aviso')} «${esc(i.texto)}» puede ser ${i.candidatos.map(c => esc(c.nombre)).join(' o ')}: dime cuál y lo añado.</li>`;
    if (i.estado === 'sin-alimento') return `<li>${ico('aviso')} «${esc(i.texto)}»: falta decir de qué alimento es esa cantidad.</li>`;
    return `<li>${ico('aviso')} «${esc(i.texto)}» no está en el catálogo de DanTal, así que no invento sus valores: no se añadirá. Puedes buscarlo en Nutre · Registrar comida o decirme otro nombre.</li>`;
  }).join('');
  const t = propuesta.total;
  const accion = {
    tipo: 'diarioAnadirVarios',
    propuesta: `voz-${Date.now()}`,
    comida: propuesta.comida,
    items: ok.map(i => ({ id: i.alimento.id, gramos: i.gramos, nombre: i.alimento.nombre })),
  };
  return conEnlaces({
    titulo: `¿Añado esto a tu ${nombreFranja} de hoy?`,
    html: `<p>He entendido esto de tu frase${propuesta.franjaSupuesta ? ` y, como no has dicho la comida, lo pondría en tu <b>${esc(nombreFranja)}</b> por la hora que es` : ''}. Revísalo: <b>nada se guarda hasta que pulses el botón</b>.</p>
      <ul class="ciencia-puntos">${filas}</ul>
      ${ok.length ? `<p><b>Total de lo que se añadiría:</b> ${n0(t.kcal)} kcal · ${fmtDec(t.prot)} g proteína · ${fmtDec(t.carbs)} g hidratos · ${fmtDec(t.grasa)} g grasa · ${fmtDec(t.fibra)} g fibra.</p>` : '<p>No he podido reconocer ningún alimento de la frase, así que no hay nada que añadir.</p>'}
      ${fuera.length && ok.length ? `<p class="tenue">Lo marcado con aviso queda fuera de este añadido; corrige la frase y te lo propongo de nuevo completo.</p>` : ''}
      <p class="coach-registro-botones">
        ${ok.length ? `<button class="btn" data-a="coachAccion" data-acc="${esc(JSON.stringify(accion))}">Añadir al ${esc(nombreFranja)}</button>` : ''}
        <button class="btn sec" data-a="coachCorregirRegistro" data-q="${esc(propuesta.texto)}">Corregir / no añadir</button>
      </p>`,
  }, [{ ruta: 'nutricion', texto: 'Nutre · Diario' }]);
}


// ---------------------------------------------------------------------
// Nutrición general frecuente (2.69): preguntas que cualquier usuario
// hace sobre alimentos, especias, suplementos, horarios y mitos. Antes
// caían al fallback y dependían de la IA, cuya instrucción («basa todo
// en los datos del usuario») las rechazaba por no estar en sus datos:
// Daniel preguntó por la canela de Ceilán y el coach dijo que no sabía.
// Son respuestas generales con matices, sin datos personales inventados
// y sin consejo médico: si hay medicación, embarazo o una enfermedad,
// manda el profesional sanitario. Lo que no está aquí sigue yendo a la
// IA, que ahora también tiene instrucción de responder lo general.
// ---------------------------------------------------------------------
const TEMAS_NUTRICION_GENERAL = [
  { claves: ['canela', 'casia', 'cassia', 'ceylan', 'ceilan', 'cumarina'], titulo: 'Canela de Ceilán y canela casia', html: `<p>La de <b>Ceilán</b> es la canela «verdadera», de sabor más suave; la <b>casia</b> es la más común y más intensa. Como especia culinaria ambas valen: dan sabor y dulzor sin azúcar.</p><p>Sobre el azúcar en sangre (glucosa): algunos estudios ven bajadas modestas y otros no; la evidencia es <b>no concluyente</b> y no hay efecto claro sobre la HbA1c (la media de glucosa de unos 3 meses). No es un tratamiento ni sustituye medicación. Si la tomas buscando ese efecto, lo razonable es <b>con las comidas</b>; no hay una hora mágica.</p><p>El problema de la casia es la <b>cumarina</b>, una sustancia que en dosis altas y sostenidas puede dañar el hígado: la casia tiene mucha y la de Ceilán una cantidad despreciable. La Autoridad Europea de Seguridad Alimentaria (EFSA) marca como referencia <b>0,1 mg de cumarina por kilo de peso al día</b>. Un poco de casia en la comida no es un drama, pero si la tomas a diario en cantidad (infusiones cargadas, suplementos), mejor Ceilán. Precaución extra si tomas medicación para la diabetes o tienes el hígado delicado: coméntalo con tu profesional sanitario.</p>` },
  { claves: ['creatina'], titulo: 'Creatina', html: `<p>Es de lo más estudiado en deporte: ayuda a rendir un poco más en esfuerzos cortos e intensos (series pesadas, esprints) y, con el entrenamiento, a ganar algo más de fuerza y músculo. El efecto es modesto, no milagroso.</p><p>La hora no importa mucho: funciona por acumulación diaria, así que vale cualquier momento que te sea fácil de recordar, con agua y si quieres con una comida. No hace falta fase de carga. En personas sanas se considera segura en las dosis habituales estudiadas; si tienes enfermedad renal o tomas medicación, consúltalo antes. No te la recomiendo ni te la quito: es información general.</p>` },
  { claves: ['cafeina', 'cafe', 'preentreno'], titulo: 'Cafeína y café', html: `<p>La cafeína puede ayudar a rendir y a notar menos el esfuerzo si la tomas unos 30-60 minutos antes de entrenar. El café normal no deshidrata en la práctica: cuenta como líquido, aunque orines un poco más.</p><p>Como referencia general en adultos sanos, la EFSA considera seguro hasta <b>400 mg al día</b> (unas 4 tazas de café), y menos si eres sensible: nervios, palpitaciones o mal sueño son señal de bajar. Evítala en las horas previas a dormir. Los «preentrenos» suelen ser cafeína con extras de efecto dudoso; mira siempre cuánta cafeína declara la etiqueta.</p>` },
  { claves: ['magnesio'], titulo: 'Magnesio', html: `<p>Es un mineral necesario para músculos y nervios, y está en frutos secos, legumbres, cereales integrales y verduras. Si tu dieta es variada, lo normal es cubrirlo sin suplemento.</p><p>Para dormir, la evidencia de que suplementarlo ayude es débil si no hay carencia. En exceso puede dar diarrea y bajar la tensión, y puede interferir con algunos medicamentos (por ejemplo, ciertos antibióticos). Si sospechas carencia, mejor analítica y profesional sanitario que probar a ciegas.</p>` },
  { claves: ['omega 3', 'omega-3', 'aceite de pescado'], titulo: 'Omega 3', html: `<p>Son grasas presentes sobre todo en pescado azul (sardinas, caballa, salmón). Comer pescado azul 1-2 veces por semana cubre lo habitual sin cápsulas.</p><p>Los suplementos tienen evidencia mixta según para qué: no son un escudo general. En dosis altas pueden aumentar el riesgo de sangrado y afectar al ritmo cardíaco en algunas personas, así que si tomas anticoagulantes o tienes un problema de corazón, consúltalo antes.</p>` },
  { claves: ['vitamina d'], titulo: 'Vitamina D', html: `<p>Se obtiene sobre todo del sol en la piel y en menor medida de pescado azul, huevos y alimentos enriquecidos. En invierno o con poca exposición solar es frecuente tenerla baja.</p><p>Suplementarla tiene sentido cuando hay carencia demostrada; sin analítica es adivinar, y en exceso se acumula y puede dañar riñón y hueso. Si te preocupa, pide que te la midan y que un profesional valore si necesitas suplemento y cuánto.</p>` },
  { claves: ['colageno'], titulo: 'Colágeno', html: `<p>Es una proteína de tendones, piel y articulaciones. Como suplemento, algunos estudios ven mejoras pequeñas en dolor articular o piel, pero la evidencia es modesta y muchos estudios los paga la industria.</p><p>Tu cuerpo lo fabrica si comes suficiente proteína total y vitamina C. No es imprescindible: antes que colágeno, asegura tu proteína diaria y entrena con progresión sensata.</p>` },
  { claves: ['jengibre'], titulo: 'Jengibre', html: `<p>Especia culinaria con efecto antiinflamatorio leve y ayuda conocida contra las náuseas en algunas personas. Para agujetas o dolor muscular el efecto, si lo hay, es pequeño.</p><p>En comida es seguro para casi todo el mundo. En suplemento concentrado puede dar acidez y, en dosis altas, interferir con anticoagulantes.</p>` },
  { claves: ['curcuma', 'curcumina'], titulo: 'Cúrcuma', html: `<p>La especia que tiñe el curry. Su compuesto activo, la curcumina, se estudia por efecto antiinflamatorio, pero se absorbe mal y la evidencia en personas es limitada: no esperes un antiinflamatorio de farmacia en una cucharadita.</p><p>En la cocina es segura y sabrosa (con pimienta negra se absorbe algo mejor). Los suplementos concentrados pueden dañar el hígado en casos raros y afectar a medicación; precaución si los tomas a diario.</p>` },
  { claves: ['huevo', 'huevos', 'colesterol'], titulo: 'Huevos y colesterol', html: `<p>Para la mayoría de personas sanas, el colesterol de la comida influye menos en el colesterol en sangre que las grasas saturadas y el conjunto de la dieta. Los estudios actuales no ven problema con <b>1 huevo al día</b> en personas sanas, dentro de una dieta equilibrada.</p><p>Si tienes el colesterol alto, diabetes o enfermedad cardiovascular, tu caso es personal: coméntalo con tu profesional sanitario en vez de aplicar la regla general.</p>` },
  { claves: ['ayuno intermitente', 'ayuno'], titulo: 'Ayuno intermitente', html: `<p>Comer en una ventana de horas (por ejemplo 16:8) funciona para perder grasa <b>si al final comes menos calorías</b>; no quema más por sí mismo que otra dieta con las mismas calorías. A quien le ordena el día, le ayuda; a quien le da atracones, le perjudica.</p><p>Si entrenas, procura meter tu proteína total en la ventana y no entrenar siempre vacío si rindes peor. No es para todo el mundo: embarazo, diabetes con medicación o historial de trastorno alimentario requieren supervisión profesional.</p>` },
  { claves: ['ventana anabolica', 'proteina despues de entrenar', 'proteina justo despues', 'despues de entrenar proteina', 'batido despues'], titulo: 'Proteína después de entrenar', html: `<p>La «ventana anabólica» de 30 minutos es un mito exagerado: lo que manda es tu <b>proteína total del día</b> y repartirla en 3-5 comidas. Comer proteína en las 1-2 horas siguientes al entreno es razonable, pero no pasa nada si tardas más, sobre todo si comiste antes.</p><p>Si entrenas en ayunas o pasarán muchas horas hasta comer, ahí sí conviene adelantar algo con proteína.</p>` },
  { claves: ['cuanta proteina necesito', 'proteina para ganar musculo', 'gramos de proteina por kilo'], titulo: 'Cuánta proteína para ganar músculo', html: `<p>La referencia con mejor apoyo es <b>1,6 g por kilo de peso al día</b>, y hasta unos 2,2 g/kg puede ayudar algo más a algunas personas, sobre todo en déficit. Más de ahí no suele aportar.</p><p>En DanTal tu objetivo de proteína se calcula con tus datos y lo ves en Nutre → Objetivos; eso es una estimación, y tu registro real es lo que cuenta.</p>` },
  { claves: ['hidratos por la noche', 'carbohidratos por la noche', 'cenar hidratos', 'pan por la noche'], titulo: 'Hidratos por la noche', html: `<p>No engordan por la hora: engorda comer más calorías de las que gastas en el conjunto del día. Cenar hidratos es perfectamente válido, y a mucha gente le ayuda a dormir y a entrenar bien al día siguiente.</p><p>Lo que sí puede pasar es que cenar muy tarde y mucho empeore el reflujo o el sueño. Ajusta la cantidad a tu objetivo diario, no al reloj.</p>` },
  { claves: ['detox', 'desintoxicar', 'limpiar el higado'], titulo: 'Dietas detox', html: `<p>Tu hígado y tus riñones ya desintoxican sin ayuda: las dietas y zumos «detox» no eliminan toxinas concretas ni hay evidencia de que limpien nada. Lo que pierdes en esos días es sobre todo agua y contenido intestinal.</p><p>Si quieres «resetear», funciona mejor lo aburrido: comida real, fibra, agua, dormir y moverte. Y ojo con productos detox con laxantes o diuréticos: pueden deshidratar y alterar sales minerales.</p>` },
  { claves: ['cuanta agua', 'agua debo beber', 'litros de agua', 'hidratacion'], titulo: 'Cuánta agua beber', html: `<p>No hay una cifra mágica para todo el mundo: depende de tu tamaño, el calor y cuánto sudas. Como orientación, la sed y una orina amarillo claro son buenas señales en personas sanas.</p><p>Al entrenar, bebe antes, durante si la sesión es larga o hace calor, y después para reponer. En DanTal puedes apuntar tus vasos en Nutre → Agua y ver tu referencia estimada, que es eso: una estimación.</p>` },
  { claves: ['la sal', 'sal es mala', 'sodio'], titulo: 'La sal', html: `<p>El problema no es la sal que echas al cocinar, sino el total, y la mayor parte viene de productos procesados (pan, embutidos, salsas, comida preparada). La referencia de la OMS es menos de <b>5 g de sal al día</b> (unos 2 g de sodio).</p><p>Si entrenas y sudas mucho pierdes sales, pero eso no justifica pasarse a diario. Si tienes la tensión alta o enfermedad renal, tu límite es personal y lo marca tu profesional sanitario.</p>` },
  { claves: ['edulcorante', 'edulcorantes', 'stevia', 'sucralosa', 'aspartamo'], titulo: 'Edulcorantes', html: `<p>Los autorizados en Europa (stevia, sucralosa, aspartamo y otros) se consideran seguros dentro de los límites diarios establecidos, muy por encima de un consumo normal. Pueden ayudar a quitar azúcar sin calorías.</p><p>Matiz: no «engañan» al cuerpo de forma demostrada, pero tampoco educan el paladar a sabores menos dulces. Úsalos como herramienta, no como base de la dieta. La excepción conocida: el aspartamo no vale para personas con fenilcetonuria.</p>` },
  { claves: ['alcohol'], titulo: 'Alcohol y músculo', html: `<p>El alcohol empeora la recuperación: baja la síntesis de proteína muscular, altera el sueño aunque te duermas antes y suma calorías que no sacian. Una copa ocasional no arruina tu progreso; beber fuerte tras entrenar, sí lo frena.</p><p>Si bebes, que sea lejos del entreno, con comida y agua, y asume que al día siguiente rendirás peor.</p>` },
  { claves: ['fibra'], titulo: 'Fibra', html: `<p>La fibra (verduras, fruta, legumbres, cereales integrales, frutos secos) ayuda a la saciedad, al tránsito intestinal y a suavizar las subidas de glucosa. La referencia habitual es unos <b>25-30 g al día</b> en adultos.</p><p>Sube la cantidad poco a poco y bebe agua, o tendrás gases. En DanTal ves tu fibra registrada frente a tu objetivo en Nutre.</p>` },
  { claves: ['kefir', 'probiotico', 'probioticos', 'microbiota'], titulo: 'Kéfir, probióticos y microbiota', html: `<p>El kéfir y el yogur con cultivos vivos son alimentos fermentados razonables dentro de una dieta variada. Los probióticos en cápsula tienen evidencia para casos concretos (por ejemplo, diarrea por antibióticos), no como mejora general demostrada para todo el mundo.</p><p>Para tu microbiota manda más el conjunto: fibra variada, legumbres, verduras y pocos ultraprocesados. Si tienes las defensas bajas, los fermentados y probióticos se comentan con un profesional.</p>` },
  { claves: ['hierro', 'anemia', 'ferritina'], titulo: 'Hierro y cansancio', html: `<p>El cansancio tiene mil causas y la falta de hierro es solo una: no se diagnostica por sensaciones. Si sospechas anemia, hace falta analítica (hemoglobina y ferritina, entre otros).</p><p>El hierro está en carne, legumbres, huevos y verduras de hoja verde; la vitamina C de la comida ayuda a absorber el de origen vegetal. No tomes hierro en suplemento sin analítica: en exceso también daña.</p>` },
  { claves: ['vitamina b12', 'b12'], titulo: 'Vitamina B12', html: `<p>Está casi solo en alimentos de origen animal. Si no comes carne ni pescado ni huevos ni lácteos, necesitas suplemento o alimentos enriquecidos: ahí no es opcional, es la forma de cubrirla.</p><p>Si comes de todo, lo normal es cubrirla. La carencia tarda en notarse y puede dañar los nervios, así que ante la duda, analítica.</p>` },
  { claves: ['quemagrasas', 'quemador de grasa', 'termogenico'], titulo: 'Quemagrasas', html: `<p>En general, no funcionan como promete la etiqueta: la mayoría son cafeína y extractos con efecto mínimo o nulo sobre la grasa corporal. Lo que quema grasa es el déficit de calorías sostenido, con proteína y entrenamiento para no perder músculo.</p><p>Algunos productos han tenido problemas de seguridad (tensión, corazón, hígado). Dinero mejor gastado en comida de verdad y constancia.</p>` },
  { claves: ['bcaa', 'aminoacidos ramificados', 'glutamina'], titulo: 'BCAA y glutamina', html: `<p>Si ya comes suficiente proteína total, los BCAA no añaden nada demostrado: tu proteína ya los trae. La glutamina tampoco ha mostrado beneficio claro para músculo o recuperación en personas sanas.</p><p>Antes de gastar en eso, asegura tu proteína diaria con comida; es donde está el efecto.</p>` },
  { claves: ['ashwagandha'], titulo: 'Ashwagandha', html: `<p>Planta usada en medicina tradicional; algunos estudios pequeños ven bajadas de cortisol y estrés percibido, pero la evidencia es limitada y de calidad irregular.</p><p>No es inocua: puede afectar a tiroides e hígado y no se recomienda en embarazo ni con medicación sedante o tiroidea sin supervisión. Si la tomas y notas ictericia (piel amarilla) o cansancio raro, para y consulta.</p>` },
  { claves: ['melatonina'], titulo: 'Melatonina', html: `<p>Ayuda sobre todo a ajustar el reloj de sueño (viajes, turnos), más que como somnífero potente. En dosis bajas suele tolerarse bien a corto plazo; dosis altas no duermen mejor y dan más resaca, sueños raros o mareo.</p><p>La base sigue siendo luz de día, horarios regulares y pantallas fuera antes de dormir. Si el insomnio dura semanas, merece valoración profesional, no solo melatonina.</p>` },
  { claves: ['electrolitos', 'sales minerales'], titulo: 'Electrolitos al entrenar', html: `<p>En sesiones normales de gimnasio con comida variada, agua y la sal de tus comidas bastan. Los electrolitos tienen sentido en entrenos largos, con mucho calor o sudor abundante (más de una hora intensa, running largo).</p><p>Señales de que te faltan sales: calambres repetidos, mareo o dolor de cabeza tras sudar mucho. Aun así, no son obligatorios en cada entreno.</p>` },
  { claves: ['proteina en polvo', 'whey', 'batido de proteina', 'proteina whey'], titulo: 'Proteína en polvo', html: `<p>Es comida en polvo, ni más ni menos: sirve para llegar a tu proteína diaria si con comida no llegas o te resulta cómodo. No es necesaria si ya cubres tu objetivo comiendo.</p><p>En personas sanas no daña el riñón en cantidades normales; si tienes enfermedad renal, tu proteína total la marca un profesional. Elige productos con etiqueta clara y sin promesas raras.</p>` },
  { claves: ['fruta engorda', 'azucar de la fruta', 'fructosa'], titulo: 'La fruta y su azúcar', html: `<p>La fruta entera no es «azúcar» a secas: trae fibra, agua y micronutrientes, y sacia. En los estudios, comer fruta se asocia a mejor salud, no a engordar.</p><p>Otra cosa es el zumo, que concentra el azúcar de varias piezas sin la fibra. Fruta entera, sin miedo; zumo, como capricho ocasional.</p>` },
  { claves: ['pan integral', 'pan blanco'], titulo: 'Pan integral o blanco', html: `<p>El integral aporta más fibra y sacia más, y suele ser mejor opción habitual. Pero ojo con el «integral» de color: mira que la harina sea integral de verdad en los ingredientes.</p><p>La diferencia no es enorme si el resto de tu dieta ya tiene fibra; manda el conjunto y la cantidad total.</p>` },
  { claves: ['avena'], titulo: 'Avena', html: `<p>Cereal integral con fibra soluble (betaglucanos) que puede bajar un poco el colesterol LDL si se toma a diario en cantidad suficiente, dentro de una dieta cuidada. También sacia bastante, útil en déficit.</p><p>No es mágica: es un buen desayuno si te gusta y te sienta bien, con proteína al lado (yogur, huevos, leche) para completar.</p>` },
  { claves: ['aceite de oliva'], titulo: 'Aceite de oliva', html: `<p>El virgen extra es de las grasas con mejor respaldo: base de la dieta mediterránea y asociado a mejor salud cardiovascular. Para cocinar a diario es una gran elección.</p><p>Matiz de calorías: es grasa pura, unas 90 kcal por cucharada sopera. Bueno no significa ilimitado si buscas perder grasa: mide la cantidad sin obsesionarte.</p>` },
  { claves: ['frutos secos'], titulo: 'Frutos secos', html: `<p>Nueces, almendras y compañía aportan grasas buenas, fibra y saciedad, y en estudios no engordan como predicen sus calorías, en parte porque no se absorbe todo.</p><p>Aun así son muy calóricos: un puñado de unos 30 g es la ración razonable habitual. Mejor naturales o tostados que fritos con sal y azúcar.</p>` },
  { claves: ['leche es mala', 'leche de adulto', 'lactosa'], titulo: 'La leche en adultos', html: `<p>Si la toleras, la leche es un alimento completo (proteína, calcio, vitaminas) y no hay evidencia de que sea mala por ser adulto. Mucha gente digiere peor la lactosa con la edad: gases o diarrea tras tomarla son la pista.</p><p>Si te sienta mal, prueba sin lactosa o yogur y queso curado, que suelen tolerarse mejor. Alergia a la proteína de la leche es otra cosa y requiere diagnóstico.</p>` },
  { claves: ['5 comidas', 'cinco comidas', 'acelera el metabolismo', 'saltarse el desayuno', 'desayuno es malo', 'cena ligera', 'cenar ligero', 'cena debe ser ligera', 'cenar poco'], titulo: 'Horarios y número de comidas', html: `<p>Comer 5 veces no acelera el metabolismo frente a 3 con las mismas calorías, saltarse el desayuno no es malo por sí mismo y la cena no tiene que ser ligera por obligación.</p><p>Lo que manda es el total del día, tu proteína y que el horario te ayude a cumplirlo sin pasar hambre ni atracones. Elige el reparto que encaje con tu vida y tu entreno.</p>` },
  { claves: ['azucar es adictivo', 'adiccion al azucar'], titulo: '¿El azúcar es adictivo?', html: `<p>El azúcar activa el sistema de recompensa y a mucha gente le cuesta parar con dulces, pero llamarlo adicción como una droga es discutido entre científicos. En la práctica: si un alimento te dispara el atracón, tenerlo menos a mano funciona mejor que la fuerza de voluntad.</p><p>Reducir el dulzor general poco a poco, dormir bien y comer suficiente proteína y fibra baja mucho los antojos.</p>` },
  { claves: ['indice glucemico', 'carga glucemica'], titulo: 'Índice glucémico', html: `<p>Mide cuánto sube la glucosa un alimento con hidratos frente a una referencia. Sirve como pista, pero en comidas reales manda el conjunto: fibra, grasa, proteína y cantidad total suavizan la subida.</p><p>No hace falta obsesionarse con tablas si tu dieta es variada y con fibra. Si tienes diabetes, tu pauta es personal y la marca tu equipo sanitario.</p>` },
];

function temaNutricionGeneral(p) {
  // Lo de la app («¿dónde registro la creatina?») y las cantidades de un
  // alimento concreto («¿cuánta proteína tiene la canela?») no son tema
  // general: siguen su vía (app o IA).
  if (/\b(cuanta|cuanto|cuantas|cuantos)\b[^.]*\b(tiene|hay en|aporta)\b/.test(p)
    && !p.includes('proteina necesito')) return null;
  const texto = ` ${p} `;
  let mejor = null;
  for (const tema of TEMAS_NUTRICION_GENERAL) {
    for (const clave of tema.claves) {
      if (!texto.includes(` ${clave} `) && !texto.includes(` ${clave}`)) continue;
      const puntos = clave.length + (clave.includes(' ') ? 10 : 0);
      if (!mejor || puntos > mejor.puntos) mejor = { tema, puntos };
    }
  }
  return mejor?.tema || null;
}

function responderLocal(pregunta, ctx) {
  // Registro de comida dictado o escrito: propuesta local con
  // confirmación, antes que cualquier otra intención (y sin IA).
  const registro = interpretarRegistroComida(pregunta);
  if (registro) return respuestaRegistroComida(registro);
  const p = normalizar(pregunta);
  const tiene = (...ws) => ws.some(w => p.includes(normalizar(w)));
  const re = (rx) => rx.test(p);

  // --- Sesión en curso: cómo va hasta ahora ---
  if (re(/\b(como ha ido|como va|como llevo) mi sesion\b/) || tiene('sesion hasta ahora')) {
    const ejs = ctx.enCurso?.ejercicios || [];
    if (!ejs.length) {
      return conEnlaces({
        titulo: 'Tu sesión',
        html: `<p>Ahora mismo no tienes una sesión en curso. Tu sesión de hoy está en Entrena, y el historial de las hechas en Evoluciona.</p>`,
      }, [{ ruta: 'programa', texto: 'Entrena · Hoy' }, { ruta: 'seguimiento/historial', texto: 'Historial' }]);
    }
    const hechas = ejs.reduce((t, e) => t + (e.series || []).filter(r => r.hecho).length, 0);
    const total = ejs.reduce((t, e) => t + (e.series || []).length, 0);
    const completados = ejs.filter(e => (e.series || []).length && e.series.every(r => r.hecho));
    const actual = ejs.find(e => (e.series || []).some(r => !r.hecho));
    const volumen = Math.round(ejs.reduce((t, e) => t + (e.series || []).filter(r => r.hecho)
      .reduce((a, r) => a + (Number(r.kg) || 0) * (Number(r.reps) || 0), 0), 0));
    return conEnlaces({
      titulo: `Tu sesión «${ctx.enCurso.nombre || 'en curso'}» hasta ahora`,
      html: `<p>Llevas <b>${hechas} de ${total} series</b> hechas${completados.length ? ` y ${completados.length} ${completados.length === 1 ? 'ejercicio completado' : 'ejercicios completados'} (${completados.map(e => esc(porId[e.id]?.nombre || e.nombre || e.id)).join(', ')})` : ''}${volumen ? `, con <b>${n0(volumen)} kg</b> movidos en las series registradas` : ''}.</p>
        <p>${actual ? `Te queda por delante <b>${esc(porId[actual.id]?.nombre || actual.nombre || actual.id)}</b> y lo que sigue en la sesión.` : 'Ya están todas las series hechas: solo falta terminar y valorar la sesión.'}</p>`,
    }, [{ ruta: 'sesion', texto: 'Sesión en curso' }]);
  }

  // Ejercicio nombrado en la pregunta, si lo hay: manda sobre «este».
  const nombrado = ejercicioNombrado(p);
  const itemNombrado = nombrado
    ? ((ctx.enCurso?.ejercicios || []).find(e => e.id === nombrado.ej.id)
      || ctx.planSesiones?.flatMap(s => s.ejercicios || []).find(e => e.id === nombrado.ej.id)
      || { id: nombrado.ej.id, series: [] })
    : null;

  // Técnica o carga de un ejercicio nombrado: manda sobre «peso
  // corporal» y «qué músculos entreno hoy» («sentadilla con peso
  // corporal» y «qué músculos trabaja X» son del ejercicio, no de la
  // báscula ni de la recuperación; auditoría 884).
  const esTecnica = re(/\b(como se hace|como hago|como se ejecuta|tecnica|postura|forma correcta|bien hecho|para que sirve|que musculos trabaja|que trabaja)\b/);
  const esCarga = re(/\b(cuanto peso (?!corporal\b)|que peso|cuanto pongo|cuantos kilos|que carga)\b/);
  const deEjercicioNombrado = Boolean(nombrado && (esTecnica || esCarga));

  // --- Por qué este peso / este objetivo ---
  if (re(/\bpor que (este|ese|el|me sugiere|sugiere|tan|tanto)\b/) && tiene('peso', 'carga', 'objetivo', 'kg', 'kilos')
    || re(/\bpor que (este|ese) (peso|objetivo)\b/)) {
    const item = itemNombrado || itemActual(ctx);
    if (item) return respuestaCarga(ctx, item, { porQue: true });
  }
  if (re(/\bcuanto y por que\b/) || tiene('por que este ejercicio')) {
    const item = itemNombrado || itemActual(ctx);
    if (item) {
      const nSeries = Array.isArray(item.series) ? item.series.filter(r => !r.drop).length : item.series;
      const e = explicarEjercicio({ ...item, series: nSeries || 3 }, ctx.perfil || {}, ctx.semana || 1, ctx);
      return conEnlaces(e, [{ ruta: `ejercicio/${item.id}`, texto: `Ficha de ${porId[item.id]?.nombre || 'el ejercicio'}` }]);
    }
  }

  // --- Peso corporal (no confundir con la carga en barra) ---
  const esPesoCorporal = (re(/\b(peso corporal|he perdido|he ganado|he adelgazado|he engordado|perdido peso|ganado peso|subido de peso|bajado de peso|mi peso|cuanto peso ahora|cuanto peso$|cuanto peso hoy)\b/)
    || (re(/\bcuanto peso\b/) && !tiene('pongo', 'poner', 'levanto', 'cargo') && !nombrado && !ctx.enCurso && !ctx.sesionEnCurso))
    && !deEjercicioNombrado
    && !re(/\b(registr|apunt|anot|donde|import)\w*\b/);
  if (esPesoCorporal) {
    const detalle = ctx.nutricionDetalle?.real || {};
    const peso = ctx.pesoActual ?? detalle.peso?.v ?? null;
    const cambio = ctx.cambioPeso30 ?? detalle.cambioPeso30 ?? null;
    const enlaces = [
      { ruta: 'seguimiento/medidas', texto: 'Peso y medidas' },
      { ruta: 'seguimiento/evolucion', texto: 'Evolución corporal' },
    ];
    if (peso == null) {
      return conEnlaces({
        titulo: 'Tu peso corporal',
        html: `<p>Todavía no tienes ningún peso registrado, así que no puedo decirte cuánto has perdido o ganado sin inventarlo. Apúntalo en «Peso y medidas» (o impórtalo desde tus datos de salud) y con dos registros ya verás la tendencia.</p>`,
      }, enlaces);
    }
    const cambioTxt = cambio == null
      ? 'No tengo un registro de hace unos 30 días para comparar el cambio.'
      : cambio < 0 ? `En los últimos 30 días has perdido <b>${fmtDec(Math.abs(cambio))} kg</b> según tus registros.`
        : cambio > 0 ? `En los últimos 30 días has ganado <b>${fmtDec(cambio)} kg</b> según tus registros.`
          : 'En los últimos 30 días tu peso registrado no ha cambiado.';
    return conEnlaces({
      titulo: 'Tu peso corporal',
      html: `<p>Tu último peso registrado es <b>${fmtDec(peso)} kg</b>. ${cambioTxt}</p>
        <p class="tenue">Es el peso de la báscula que has anotado, no la carga de ningún ejercicio. La tendencia completa está en «Evolución corporal».</p>`,
    }, enlaces);
  }

  // --- Qué músculos puedo entrenar hoy ---
  if (!deEjercicioNombrado && (re(/\bque musculos\b/) || re(/\bque (puedo )?entreno hoy\b/) || tiene('musculos listos', 'musculos recuperados', 'que entrenar hoy'))) {
    const rec = ctx.recuperacion || {};
    const entradas = Object.entries(rec);
    const listos = entradas.filter(([, r]) => r.pct >= 90).map(([m]) => MUSCULOS[m] || m);
    const medios = entradas.filter(([, r]) => r.pct >= 60 && r.pct < 90).map(([m, r]) => `${MUSCULOS[m] || m} (${r.pct} %)`);
    const cargados = entradas.filter(([, r]) => r.pct < 60).map(([m, r]) => `${MUSCULOS[m] || m} (${r.pct} %)`);
    const sinDatos = !ctx.sesiones;
    return conEnlaces({
      titulo: 'Qué músculos puedes entrenar hoy',
      html: sinDatos
        ? `<p>Aún no tienes sesiones registradas, así que no hay fatiga que estimar: puedes entrenar cualquier músculo. Cuando registres sesiones, calculo la recuperación de cada músculo (36-72 h según las series) y te digo cuáles están listos.</p>`
        : `<p><b>Listos para entrenar:</b> ${listos.length ? esc(listos.join(', ')) : 'ninguno del todo'}.</p>
          ${medios.length ? `<p><b>A medias:</b> ${esc(medios.join(', '))}. Puedes trabajarlos suave o dejarlos a mañana.</p>` : ''}
          ${cargados.length ? `<p><b>Aún cargados:</b> ${esc(cargados.join(', '))}. Mejor no repetirlos hoy con intensidad.</p>` : ''}
          ${ctx.proxima ? `<p class="tenue">Tu próxima sesión prevista es «${esc(ctx.planSesiones[ctx.proxima.sesion]?.nombre || '')}» el ${esc(ctx.proxima.fecha)}.</p>` : ''}
          <p class="tenue">Estimación desde tus series registradas y las horas desde que entrenaste cada músculo; si tienes agujetas fuertes o dolor, manda eso.</p>`,
    }, [
      { ruta: 'seguimiento/recuperacion', texto: 'Recuperación muscular' },
      { ruta: 'programa', texto: 'Entrena · Hoy' },
    ]);
  }

  // --- Cambiar / sustituir un ejercicio (nombrado o el actual) ---
  const esCambiarEjercicio = (re(/\b(cambi|sustitu|reemplaz)\w*\b/) && tiene('ejercicio', 'este', 'ese', 'maquina'))
    || tiene('alternativa', 'otro ejercicio', 'maquina ocupada', 'esta ocupada');
  if (esCambiarEjercicio) {
    const item = itemNombrado || itemActual(ctx);
    const actual = item ? (porId[item.id] || {}) : {};
    const opciones = item ? alternativas(item.id, ctx.perfil || {}) : [];
    const nombres = (opciones || []).slice(0, 3).map(a => esc(a.nombre || porId[a.id]?.nombre || a.id));
    return conEnlaces({
      titulo: 'Cambiar un ejercicio',
      html: `<p>${item ? `Para <b>${esc(actual.nombre || item.nombre || 'ese ejercicio')}</b>, mantén el mismo patrón y elige una de estas opciones${actual.soloBiblioteca ? ' de la biblioteca (comprueba el material en cada ficha)' : ' con tu material'}:` : 'Mantén el mismo patrón (empuje, tirón, sentadilla, bisagra…) para no desequilibrar el programa.'}</p>
      ${nombres.length ? `<ul class="ciencia-puntos">${nombres.map(n => `<li>${n}</li>`).join('')}</ul>` : ''}
      <ul class="ciencia-puntos">
        <li>Desde la sesión, pulsa <b>⇄</b> en el ejercicio para ver y aplicar las alternativas.</li>
        <li>Si una máquina está ocupada, pulsa <b>${ico('play')}</b> para hacer otro ejercicio antes.</li>
      </ul>
      <p class="tenue">${actual.soloBiblioteca ? 'Las alternativas de la biblioteca son del mismo patrón y aún no se filtran por tu material: míralo en cada ficha antes de elegir.' : 'Las alternativas se filtran por el equipamiento de «Tu gimnasio» y tu material del cuestionario.'}</p>`,
    }, [
      ...(ctx.enCurso ? [{ ruta: 'sesion', texto: 'Sesión en curso' }] : []),
      { ruta: 'ejercicios', texto: 'Entrena · Ejercicios' },
    ]);
  }

  // --- Técnica / cuánto peso de un ejercicio nombrado ---
  // 2.68: «para que sirve» solo es técnica si nombra un ejercicio.
  // Sin ejercicio nombrado es una pregunta general (un alimento, un
  // suplemento…) y debe ir a la IA, no a la técnica del plan.
  if (nombrado && esTecnica) {
    const tecnica = respuestaTecnica(nombrado.ej, nombrado.familia);
    // La hoja de la ficha pregunta técnica y peso a la vez: se responden las dos.
    if (esCarga) {
      const carga = respuestaCarga(ctx, itemNombrado);
      return { ...tecnica, html: tecnica.html + carga.html };
    }
    return tecnica;
  }
  if (nombrado && esCarga) {
    return respuestaCarga(ctx, itemNombrado);
  }

  // --- Sueño: con datos si los hay (Google Health o a mano) ---
  if (re(/\b(como he dormido|cuanto he dormido|cuanto dormi|mi sueno|horas de sueno|dormi anoche|sueno de anoche|que tal he dormido)\b/)) {
    const act = ctx.actividad || {};
    const fmtSueno = min => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')} min`;
    if (act.suenoUltimo) {
      return conEnlaces({
        titulo: 'Tu sueño',
        html: `<p>Tu última noche registrada (${esc(act.suenoUltimo.fecha)}) dormiste <b>${fmtSueno(act.suenoUltimo.suenoMin)}</b>${act.suenoMedia7 != null ? `, y tu media de los últimos 7 días con registro es <b>${fmtSueno(act.suenoMedia7)}</b> (${act.suenoDias7} ${act.suenoDias7 === 1 ? 'noche' : 'noches'})` : ''}.</p>
        <p>Como regla general, dormir 7-9 h y llegar a tu proteína es la base para que el entrenamiento se convierta en músculo. Tu recuperación muscular la estimo además desde tus sesiones.</p>`,
      }, [
        { ruta: 'seguimiento/pasos', texto: 'Actividad diaria' },
        { ruta: 'seguimiento/recuperacion', texto: 'Recuperación muscular' },
      ]);
    }
    return conEnlaces({
      titulo: 'Tu sueño',
      html: `<p>Todavía no tengo datos de tu sueño y no voy a inventarlos. Si conectas <b>Google Health</b> en Perfil → Conexiones, traigo tu sueño, pasos, peso y pulso en reposo desde tu reloj; también puedes apuntar el sueño a mano en Actividad diaria.</p>
        <p>Lo que sí estimo es la recuperación muscular desde tus sesiones. Y como regla general: dormir 7-9 h y llegar a tu proteína es la base para que el entrenamiento se convierta en músculo.</p>`,
    }, [
      { ruta: 'ajustes/conexiones', texto: 'Conexiones · Google Health' },
      { ruta: 'seguimiento/recuperacion', texto: 'Recuperación muscular' },
    ]);
  }

  // --- Pasos / actividad diaria con datos ---
  if (re(/\b(cuantos pasos|pasos de hoy|pasos llevo|llevo.*pasos|mi actividad de hoy)\b/) && !tiene('importar', 'traer', 'donde', 'sincronizar', 'hoja')) {
    const act = ctx.actividad || {};
    const enlaces = [
      { ruta: 'seguimiento/pasos', texto: 'Actividad diaria' },
      { ruta: 'ajustes/salud', texto: 'Importar salud' },
    ];
    if (!act.dias) {
      return conEnlaces({
        titulo: 'Tus pasos',
        html: `<p>Todavía no tienes pasos registrados en DanTal, así que no sé cuántos has hecho hoy. Puedes anotarlos a mano en «Actividad diaria» o traerlos importando tus datos de salud o conectando una hoja.</p>`,
      }, enlaces);
    }
    return conEnlaces({
      titulo: 'Tus pasos',
      html: `<p>${act.hoy?.pasos != null
        ? `Hoy llevas <b>${n0(act.hoy.pasos)} pasos</b> registrados.`
        : `Hoy aún no hay pasos registrados${act.ultimo?.pasos != null ? `; el último día con dato es el ${esc(act.ultimo.fecha)} con <b>${n0(act.ultimo.pasos)} pasos</b>` : ''}.`}</p>
        ${act.media7 != null ? `<p>Tu media de los últimos 7 días es <b>${n0(act.media7)} pasos/día</b>, calculada solo sobre los ${act.dias7} días registrados (un día sin registro no cuenta como 0).</p>` : ''}`,
    }, enlaces);
  }

  // --- Running con datos ---
  if ((tiene('running', 'correr', 'carrera') && re(/\b(como va|como voy|cuanto|cuantas|ultima|historial|he corrido|mis carreras|mi carrera)\b/))
    || tiene('como va mi carrera')) {
    let integral = null;
    try { integral = ctx.integral || null; } catch { integral = null; }
    const c = integral?.carrera || null;
    const enlaces = [
      { ruta: 'carrera', texto: 'Running' },
      { ruta: 'carrera/historial', texto: 'Historial de running' },
      { ruta: 'carrera/plan', texto: 'Plan de running' },
    ];
    if (!c || !c.resumen?.veces) {
      return conEnlaces({
        titulo: 'Tu running',
        html: `<p>No tienes carreras registradas en los últimos 30 días, así que no puedo resumir tu running con datos reales.${c?.plan ? ` Tu plan tiene <b>${c.plan.sesiones} sesiones</b> previstas (${c.plan.km} km)${c.objetivo ? ` con objetivo «${esc(c.objetivo)}»` : ''}: lo que toca esta semana está en el plan.` : ' En Entrena → Running puedes crear tu plan o registrar una salida; con dos o tres registros ya te digo cómo vas.'}</p>`,
      }, enlaces);
    }
    const r = c.resumen;
    const ritmo = r.ritmo ? `${Math.floor(r.ritmo / 60)}:${String(r.ritmo % 60).padStart(2, '0')} min/km` : null;
    const ultima = c.recientes?.[0];
    return conEnlaces({
      titulo: 'Tu running',
      html: `<p>En los últimos 30 días tienes <b>${r.veces} ${r.veces === 1 ? 'carrera' : 'carreras'}</b> registradas: <b>${fmtDec(r.km)} km</b> en ${r.min} min${ritmo ? `, a un ritmo medio de <b>${ritmo}</b>` : ''}.</p>
        ${ultima ? `<p>La última fue «${esc(ultima.nombre)}» el ${esc(ultima.fecha)}: ${fmtDec(ultima.km)} km en ${ultima.min} min.</p>` : ''}
        ${c.plan ? `<p>Tu plan de running tiene <b>${c.plan.sesiones} sesiones</b> previstas (${c.plan.km} km en total)${c.objetivo ? ` con objetivo «${esc(c.objetivo)}»` : ''}; lo que toca esta semana está en el plan.</p>` : ''}`,
    }, enlaces);
  }

  // --- Ritmo de running / empezar a correr ---
  if (re(/\b(a que ritmo|mi ritmo|ritmo de carrera|ritmo corriendo|ritmo en running)\b/) || re(/\bempiez\w* a (correr|hacer running)\b/) || re(/\bempezar (a correr|con el running)\b/)) {
    let integral = null;
    try { integral = ctx.integral || null; } catch { integral = null; }
    const r = integral?.carrera?.resumen || null;
    const ritmo = r?.ritmo ? `${Math.floor(r.ritmo / 60)}:${String(r.ritmo % 60).padStart(2, '0')} min/km` : null;
    return conEnlaces({
      titulo: tiene('ritmo') ? 'A qué ritmo correr' : 'Empezar a correr',
      html: `<p>${ritmo
        ? `Tu ritmo medio registrado en los últimos 30 días es <b>${ritmo}</b> (${r.veces} carreras, ${fmtDec(r.km)} km). Para carreras suaves, corre más lento que eso: a un ritmo en el que puedas hablar en frases completas; los bloques de calidad van cerca o algo por encima de tu ritmo medio, según marque tu plan.`
        : 'Sin carreras registradas no tengo tu ritmo real, así que no te doy una cifra inventada: empieza a un ritmo en el que puedas hablar en frases completas, alternando correr y caminar si hace falta, y registra la salida para que la app calcule tu ritmo.'}</p>
        <p>Sube los kilómetros poco a poco (en torno a un 10 % semanal como referencia), deja días de descanso entre salidas y para si aparece dolor articular: DanTal no es un servicio médico.</p>
        <p class="tenue">La calculadora de ritmos saca tus ritmos de entrenamiento a partir de una marca real tuya.</p>`,
    }, [
      { ruta: 'carrera/calculadora', texto: 'Calculadora de ritmos' },
      { ruta: 'carrera/plan', texto: 'Plan de running' },
    ]);
  }

  // --- Suplementos con datos (sin recomendar ninguno) ---
  if (re(/\b(mis suplementos|resumen de suplementos|que suplementos (tomo|he tomado)|componentes tiene el suplemento|suplementos del ultimo mes|suplementos registrados)\b/)
    && !tiene('donde', 'registro los', 'registrar', 'apuntar', 'catalogo')) {
    let integral = null;
    try { integral = ctx.integral || null; } catch { integral = null; }
    const s = integral?.suplementos || null;
    const enlaces = [{ ruta: 'nutricion/suplementos', texto: 'Suplementos' }];
    if (!s || !s.tomas) {
      return conEnlaces({
        titulo: 'Tus suplementos',
        html: `<p>No tienes tomas de suplementos registradas en el último mes, así que no puedo resumir qué tomas. Apúntalas en Nutre → Más → Suplementos y te lo resumo con datos reales. No recomiendo suplementos: eso, si acaso, con un profesional sanitario.</p>`,
      }, enlaces);
    }
    const productos = (s.productos || []).slice(0, 5);
    return conEnlaces({
      titulo: 'Tus suplementos',
      html: `<p>En el último mes tienes <b>${s.tomas} tomas</b> registradas${productos.length ? `: ${productos.map(x => `<b>${esc(x.nombre)}</b>${x.frecuencia ? ` (${esc(x.frecuencia)})` : ''}`).join(', ')}` : ''}.</p>
        <p class="tenue">Es el resumen de lo que has anotado; las tomas sin composición declarada no añaden cifras. No recomiendo ni ajusto suplementos: no es consejo médico.</p>`,
    }, enlaces);
  }

  // --- Agua con datos ---
  if (re(/\b(cuanta agua he bebido|agua he bebido hoy|vasos de agua (llevo|he bebido)|mi agua de hoy)\b/) && !tiene('donde', 'apunto', 'apuntar', 'registrar')) {
    const vasos = ctx.consumoHoy?.vasos || ctx.nutricionDetalle?.real?.hoy?.vasos || 0;
    const metaMl = ctx.nutricion?.aguaMl || ctx.nutricionDetalle?.estimacion?.metas?.aguaMl || 0;
    return conEnlaces({
      titulo: 'Tu agua de hoy',
      html: `<p>Hoy llevas <b>${vasos} ${vasos === 1 ? 'vaso' : 'vasos'}</b> registrados (${fmtDec(vasos * 0.25)} L)${metaMl ? ` de una referencia estimada de ${(metaMl / 1000).toFixed(1)} L (${Math.round(metaMl / 250)} vasos)` : ''}.</p>
        <p class="tenue">Solo cuento lo que has anotado en Nutre → Más → Agua; si has bebido fuera de la app, apúntalo para que el dato sea real.</p>`,
    }, [{ ruta: 'nutricion/hidratacion', texto: 'Agua · Hidratación' }]);
  }

  // --- Nutrición concreta (antes que las reglas genéricas) ---
  const nutriDia = tiene('analiza mi dia', 'mi dia de hoy', 'que he comido', 'comido hoy', 'resumen de hoy', 'como voy hoy');
  const nutriSemana = tiene('analiza mi ultima semana', 'mi ultima semana', 'balance semanal', 'resumen semanal', 'semana de comidas', 'semana nutricional', 'como he comido esta semana');
  const nutriMes = tiene('mes pasado', 'ultimo mes', '30 dias', 'comparacion mensual', 'respecto al mes');
  const nutriCena = re(/\b(que ceno|que puedo cenar|ideas para cenar|que cenar hoy|para cenar hoy)\b/) || tiene('comer para completar', 'comida para completar');
  const nutriProt = re(/\b(proteina me falta|cuanta proteina (llevo|he comido|me falta)|mi proteina de hoy|proteina de hoy)\b/);
  const nutriPlan = tiene('completar mi plan', 'completo mi plan', 'propuestas para mi plan', 'opciones para mi plan', 'mi plan del', 'plan de comidas');
  if (nutriPlan || nutriDia || nutriSemana || nutriMes || nutriCena || nutriProt) {
    const tipo = nutriPlan ? 'plan'
      : nutriDia ? 'dia'
      : nutriSemana ? 'semana'
        : nutriMes ? 'mes'
          : nutriCena ? 'cena' : 'proteinas';
    // 2.68: nutrición concreta con tus datos es local segura (con
    // enlaces): no necesita IA ni debe esperar a ella. La libre, no.
    return conEnlaces(responderNutricion(pregunta, ctx, tipo), [
      { ruta: 'nutricion', texto: 'Nutre · Diario' },
      { ruta: 'nutricion/objetivos', texto: 'Objetivos' },
    ]);
  }

  // --- Nutrición general frecuente (2.69): respuesta local con
  // matices, sin esperar a la IA ni rechazar por no estar en tus datos.
  const temaNutri = temaNutricionGeneral(p);
  if (temaNutri && /\b(donde|como) (registro|apunto|anoto|anado|guardo)\b/.test(p)) {
    return conEnlaces({
      titulo: 'Registrar suplementos',
      html: `<p>En Nutre → Más → Suplementos apuntas tus tomas del día, también esa. Las tomas sin composición declarada se quedan como dato desconocido: no añaden cifras inventadas a tu resumen.</p>`,
    }, [{ ruta: 'nutricion/suplementos', texto: 'Suplementos' }]);
  }
  if (temaNutri) {
    return conEnlaces({ titulo: temaNutri.titulo, html: temaNutri.html }, [
      { ruta: 'nutricion', texto: 'Nutre · Diario' },
      { ruta: 'nutricion/suplementos', texto: 'Suplementos' },
    ]);
  }

  // --- Tema de la app: respuesta local con enlaces a rutas reales ---
  const tema = buscarTemaApp(p);
  if (tema) {
    const { caso } = tema;
    return conEnlaces({
      titulo: caso.nombre,
      html: `<p>${esc(caso.respuestaChat || caso.respuesta)}</p>`,
    }, caso.enlaces || []);
  }

  // --- Nutrición libre ---
  const nutriLibre = tiene('nutricion', 'deficit', 'hidratos', 'carbohidratos', 'fibra', 'grasa corporal', 'kcal', 'caloria', 'calorias', 'dieta', 'alimentacion', 'registro de comidas', 'objetivos nutricionales');
  if (nutriLibre) return responderNutricion(pregunta, ctx, 'libre');

  // --- Peso / cuánto poner (carga) ---
  if (tiene('cuanto peso pongo', 'que peso pongo', 'kg pongo', 'cuanto pongo', 'que carga', 'cuanta carga', 'cuanto levanto')) {
    const item = itemNombrado || itemActual(ctx);
    if (item) return respuestaCarga(ctx, item);
    return { titulo: 'Cuánto peso poner', html: '<p>Empieza el primer ejercicio con un peso que te deje 2-3 repeticiones en reserva (RIR 2-3). A partir de ahí, si completas el tope del rango con margen, sube; si no llegas al mínimo, baja un 5 %. La app te sugiere la carga en cada serie.</p>' };
  }

  // --- Técnica del ejercicio actual: solo con contexto real y
  // refiriéndose a él («este ejercicio»). Sin eso, no se secuestra la
  // pregunta: sigue hacia la IA o el «no lo sé» honesto.
  if (esTecnica && re(/\b(este|ese) ejercicio\b/)) {
    const item = itemActualSeguro(ctx);
    const ej = item ? porId[item.id] : null;
    if (ej) return respuestaTecnica(ej);
  }

  // --- Orden ---
  if (re(/\b(por que este orden|orden de los ejercicios|orden de la sesion|piramide ascendente)\b/)) {
    return {
      titulo: 'Por qué este orden',
      html: `<p>Lo más exigente va primero. Los <b>compuestos</b> (sentadilla, press, remo…) mueven más músculo y peso, así que se hacen cuando el sistema nervioso está fresco: así haces más repeticiones y con mejor técnica.</p>
      <p>Después van los <b>accesorios de aislamiento</b>, luego el <b>abdomen y el tronco</b> y, si toca, un <b>final intenso y corto</b>. Los ejercicios que marcas como prioritarios suben al principio a propósito.</p>
      <p class="tenue">En la <b>pirámide ascendente</b> empiezas ligero y subes: una o dos series de aproximación y series de trabajo cada vez más pesadas con menos repeticiones.</p>
      <p class="tenue">Lo tienes detallado en <a href="#sesion/ciencia">${ico('cerebro')} Entender tu sesión</a>.</p>`,
    };
  }

  // --- Descanso entre series ---
  if (re(/\b(cuanto (debo )?descansar|descanso entre series|cuanto espero entre|pausa entre series)\b/)) {
    const d = ctx.enCurso ? (ctx.enCurso.ejercicios.find(e => e.series.some(r => !r.hecho))?.descanso ?? null) : null;
    return {
      titulo: 'Cuánto descansar',
      html: `<p>El descanso sirve para recargar la fosfocreatina del músculo. Si descansas poco, la siguiente serie baja en repeticiones y peso.</p>
      <ul class="ciencia-puntos">
        <li><b>Fuerza:</b> 2-3 min.</li><li><b>Músculo:</b> 1,5-2 min.</li><li><b>Tonificar/perder grasa:</b> 45-60 s.</li><li><b>Aislamiento:</b> algo menos que los compuestos.</li>
      </ul>
      ${d != null ? `<p>En tu objetivo actual y este ejercicio: <b>${d} s</b>.</p>` : ''}
      <p class="tenue">El temporizador aparece en la sesión al marcar la serie, y puedes ajustar el descanso por ejercicio desde la propia sesión.</p>`,
    };
  }

  // --- Series / volumen ---
  if (re(/\b(cuantas series|volumen de entrenamiento|cuanto entrenar|series son suficientes|series por musculo)\b/)) {
    const vol = ctx.volumenMuscular || {};
    const top = Object.entries(vol).sort((a, b) => b[1] - a[1]).filter(([, v]) => v > 0).slice(0, 4);
    return {
      titulo: 'Cuántas series son suficientes',
      html: `<p>Como referencia, entre <b>10 y 20 series por músculo a la semana</b> suponen buen crecimiento, repartidas en 2 sesiones. El programa apunta a un volumen alto pero recuperable.</p>
      ${top.length ? `<p>Esta semana llevas (series efectivas): ${top.map(([m, v]) => `<b>${MUSCULOS[m]}</b> ${Math.round(v)}`).join(' · ')}.</p>` : ''}
      <p class="tenue">Más no siempre es mejor: si no te recuperas, la calidad baja. Si te sobra energía, añade una serie a un ejercicio prioritario antes que alargar la sesión.</p>`,
    };
  }

  // --- Fallo / RIR ---
  if (re(/\b(hasta el fallo|que es el rir|repeticiones en reserva|entrenar al fallo)\b/)) {
    return {
      titulo: '¿Hasta el fallo?',
      html: `<p>No hace falta llegar siempre al fallo. Lo eficaz es <b>quedarte cerca</b>, medido en repeticiones en reserva (RIR).</p>
      <ul class="ciencia-puntos">
        <li><b>Compuestos: RIR 2-3</b> (deja margen para no romper la técnica).</li>
        <li><b>Aislamiento: RIR 1-2</b> en la última serie.</li>
        <li><b>Final intenso / Tabata (intervalos cortos):</b> al máximo, sin perder la forma.</li>
      </ul>
      <p class="tenue">Ir al fallo estimula de forma parecida, pero añade mucha más fatiga que luego hay que recuperar.</p>`,
    };
  }

  // --- Progreso / estancamiento ---
  if (re(/\b(estoy progresando|mi progreso|como voy entrenando|estancado en|no subo de peso en)\b/)) {
    const parados = ctx.estancamiento || [];
    return {
      titulo: '¿Estoy progresando?',
      html: `<p>${ctx.sesiones ? `Llevas <b>${ctx.sesiones} sesiones</b> registradas, racha de <b>${ctx.racha} semanas</b> y <b>${n0(ctx.volumenSemana)} kg</b> movidos esta semana.` : 'Todavía no tienes sesiones registradas.'}</p>
      ${ctx.ultima ? `<p>Última sesión: <b>${esc(ctx.ultima.nombre)}</b>${ctx.ultima.valoracion ? ` (${ctx.ultima.valoracion})` : ''}.</p>` : ''}
      ${parados.length ? `<div class="alerta"><b>He detectado un posible estancamiento</b>
        <p>${parados.slice(0, 3).map(e => `<b>${esc(e.nombre)}</b> lleva ${e.porcentaje}% de cambio en sus últimas 3 sesiones${e.volumenCae ? ' y su volumen baja' : ''}`).join('; ')}.</p>
        <p class="tenue">Son tus datos reales. Prueba a subir 1-2 kg o una repetición en esos ejercicios, o revisa descanso y comida antes de añadir volumen.</p></div>`
        : '<p>No detecto un estancamiento claro en tus últimas sesiones registradas; si un ejercicio concreto no sube, dímelo por su nombre y lo miramos.</p>'}
      <p class="tenue">La mejor señal de progreso es hacer más repeticiones o mover más peso con la misma técnica. Mira tus récords en <a href="#seguimiento/records">Evoluciona → Récords</a> y tu <a href="#seguimiento/informe">informe semanal</a>.</p>`,
    };
  }

  // --- Recuperación / dolor ---
  if (re(/\b(recuperacion muscular|estoy cansado para entrenar|descansar hoy|agujetas|dolor al entrenar|me duele al entrenar|lesion entrenando)\b/)) {
    if (tiene('dolor', 'lesion') && !tiene('sin lesionar', 'evitar lesionar', 'no lesionarme')) return {
      titulo: 'Sobre el dolor o una molestia',
      html: `<p>Si notas dolor articular, pinchazos o una molestia que no es simple agujetas, <b>para ese ejercicio</b> y no entrenes a través del dolor.</p>
      <p>DanTal no es un servicio médico. Ante cualquier duda, consulta con un fisio o un profesional sanitario antes de seguir.</p>`,
    };
    return {
      titulo: 'Recuperación',
      html: `<p>${ctx.fatigados.length ? `Aún están cargados: <b>${nombresMus(ctx.fatigados)}</b>.` : 'Tus músculos están recuperados.'}</p>
      <ul class="ciencia-puntos">
        <li>Deja <b>48-72 h</b> antes de volver a trabajar el mismo músculo con intensidad.</li>
        <li>Los días de descanso, la <b>recuperación activa</b> (caminar, moverte suave) ayuda más que el reposo total.</li>
        <li><b>Proteína</b> (~1,6 g/kg al día) y <b>sueño</b> son la base para que el entrenamiento se convierta en músculo.</li>
      </ul>`,
    };
  }

  // --- Nutrición (metas estimadas VS ingesta real) ---
  if (re(/\b(que como hoy|que debo comer|cuanto debo comer|que he comido hoy)\b/)) {
    const n = ctx.nutricion || {};
    const c = ctx.consumoHoy || {};
    const faltaKcal = n.kcal && c.kcal ? Math.round(n.kcal - c.kcal) : null;
    const faltaProt = n.protG && c.prot ? Math.round(n.protG - c.prot) : null;
    return {
      titulo: 'Nutrición para tu objetivo',
      html: `${n.kcal ? `<p><b>Objetivo estimado:</b> ${n0(n.kcal)} kcal, ${n.protG} g de proteína, ${n.carbsG} g de hidratos, ${n.grasaG} g de grasa y ${(n.aguaMl / 1000).toFixed(1)} L de agua al día.</p>`
          : `<p>Configura tus objetivos en <a href="#nutricion/objetivos">Nutre → Más → Objetivos</a> para calcular tus calorías, proteína, hidratos y grasa.</p>`}
        <p><b>Dato real de hoy:</b> ${n0(c.kcal || 0)} kcal, ${c.prot || 0} g de proteína, ${c.carbs || 0} g de hidratos, ${c.grasa || 0} g de grasa y ${c.vasos || 0} vasos de agua${c.comidas ? ` (${comidasTxt(c.comidas)})` : ''}.</p>
        ${faltaKcal != null ? `<p class="tenue">${faltaKcal > 0 ? `Te quedan <b>${n0(faltaKcal)} kcal</b> para llegar a tu objetivo estimado.` : `Ya has superado la estimación en <b>${n0(Math.abs(faltaKcal))} kcal</b>. No pasa nada: ajusta mañana, no hoy.`}${faltaProt != null && faltaProt > 0 ? ` Y te faltan <b>${faltaProt} g</b> de proteína.` : ''}</p>` : ''}
        <p class="tenue">Solo cuento lo que has registrado. Si comes algo fuera de la app, anótalo en <a href="#nutricion">Nutre → Diario</a> para que el dato real sea fiable. No es consejo médico.</p>`,
    };
  }

  // --- Descarga / ciclo ---
  if (re(/\b(semana de descarga|mi ciclo|que fase (estoy|toca)|en que semana del ciclo)\b/)) {
    return {
      titulo: 'Tu ciclo',
      html: `<p>Estás en la <b>semana ${ctx.semana}</b> del ciclo de ${SEMANAS_CICLO}, fase de <b>${ctx.fase.nombre}</b>${ctx.fase.descarga ? ' y es semana de <b>descarga</b>' : ''}.</p>
      <p>El ciclo tiene tres fases de 4 semanas (acumulación → intensificación → realización). La cuarta semana de cada fase es más ligera para disipar la fatiga y volver más fuerte.</p>`,
    };
  }

  // --- Adherencia / tiempo ---
  if (re(/\b(no tengo tiempo para entrenar|acortar la sesion|cuanto dura mi sesion|sesion mas corta)\b/)) {
    return {
      titulo: 'Si vas justo de tiempo',
      html: `<p>Tus sesiones están pensadas para ~${ctx.perfil.duracion || 60} min. Si un día vas justo:</p>
      <ul class="ciencia-puntos">
        <li>Quita primero el <b>final intenso y corto</b> y los accesorios, nunca los compuestos.</li>
        <li>Mantén el <b>calentamiento</b> (5 min): te protege y mejora el rendimiento.</li>
        <li>Puedes usar el botón <b>Acortar</b> en la tarjeta de la sesión.</li>
      </ul>`,
    };
  }

  // --- Fallback honesto y corto (2.67): sin la lista larga de temas en
  // cada fallo, que saturaba la hoja y repetía lo que ya dicen los chips.
  return {
    titulo: 'Eso no lo sé responder',
    html: `<p>No tengo una respuesta fiable para eso. Prueba con tu entrenamiento, tu comida o cómo funciona DanTal.</p>`,
  };
}
