import { EJERCICIOS, EJERCICIOS_BASE, EQUIPOS, MUSCULOS, PATRONES, porId, sincronizarEjerciciosUsuario, sincronizarEjerciciosGlobales, TECNICA_VOCAB, tecnicaChips, tecnicaLinea } from './ejercicios.js';
import {
  OBJETIVOS, METODOS, FRECUENCIAS, frecuenciaPosible, SEMANAS_CICLO, fase, prescribir, generarPrograma, generarAgenda, alternativas,
  duracionEstimada, ajustarDuracion, sesionALaCarta, descansoRecomendado, hoyIso, iso, deIso, lunes, sumarDias,
  EQUIPAMIENTO, EQUIPAMIENTO_EXTRAS,
} from './generador.js';
import { pasosDibujo, guiaEjercicio } from './tecnica.js';
import { medioOculto, medioLocal, cargarMediosLocales, mediosLocalesListos, estadoMediosLocales, mensajeMediosSinDescargar, SIN_FUNDIDO_ESCENA_DISTINTA } from './verificacion-medios.js';
import { urlGif, esGifDelRepositorio } from './gifs.js';
import { CUERPO_REAL, ZONA_A_GRUPOS, NOMBRES_GRUPOS } from './cuerpo-real.js';
import { aplicarAyudas, esconder as esconderAyuda } from './ayudas.js';
import { volumenSesion, mejorSerie, recordAntes, recordsDeSesion, racha, volumenMuscular, recuperacion, volumenSemanas, recuperacionDiaria, historialCSV, TIPOS_SERIE, tipoSerie, esEfectiva, seriesEfectivas, frescuraMuscular } from './stats.js';
import { MARCA, logoDantal, isotipoCuadrado, cabeceraMarca } from './marca.js';
import { COMIDAS, CATEGORIAS_ALIMENTO, ALIMENTOS, alimentoPorId, macrosDe, sumarMacros, buscarAlimentos, RECETAS, categoriasEnEspanol, resumenReceta, resumenRecetaPorRacion, estadoDatosReceta, sincronizarAlimentosGlobales, cargarCatalogoSupermercados, hayMicros, macrosEntrada, microsEntrada, detalleComercial, alergenosDe, ALERGENOS_UE, habitualesComida, entradasParaCopiar, cargarCatalogosAlimentos, catalogosAlimentosListos, estadoCatalogosAlimentos, mensajeCatalogosSinDescargar, idsAlimentosDeSerie, cuentaSupermercado, desgloseAlimentosDeSerie, unidadesCantidad, ultimaCantidadDe } from './alimentos.js';
import { FILTROS_DIETA, clasificarReceta, recetaCumpleDieta, etiquetaDieta } from './dieta.js';
import { generarInsightsDantal } from './ia.js';
import {
  planVacio, normalizarPlan, diaDelPlan, semanaDelPlan, macrosDiaPlan, macrosComidaPlan,
  crearEntradaAlimento, crearEntradaReceta, anadirEntradaPlan, actualizarEntradaPlan,
  quitarEntradaPlan, copiarComidaPlan, copiarDiaPlan, pasarComidaAlDiario,
  compararConObjetivos, proponerComidasPlan, normalizarRacionesReceta, listaCompraPlan, COMIDA_KEYS,
} from './plan-comidas.js';
import { EQUIPO_TECHNOGYM, urlVideoTechnogym, infoTechnogym } from './technogym.js';
import { videoEjercicio } from './videos.js';
import {
  CLAVE_INCIDENCIAS, TIPOS_INCIDENCIA, CATEGORIAS_INCIDENCIA, ESTADOS_INCIDENCIA, cargarIncidencias, guardarIncidencias,
  contarNuevas, contarEscaladas, contarPendientes, nuevaIncidencia, nombreCategoria, textoIncidencia,
  actualizarIncidencia, resolverIncidencia, escalarIncidencia, decidirPermiso, fusionarIncidenciasServidor,
} from './incidencias.js';
import { analizar, promptClasificar, interpretarIA, limpiarRutasCoach } from './asistente.js';
import { interpretarSalud, fusionarMedidas, fusionarActividad, fusionarMedidasGoogle, fusionarActividadGoogle, borrarGoogleHealth, hayGoogleHealth } from './salud.js';
import { htmlCiencia, htmlCienciaEnClaro, htmlPiezaCiencia, htmlRevistaCiencia, piezaCiencia, piezasCiencia, fijarPiezasRemotas } from './ciencia.js';
import {
  construirContextoCoach, resumenParaIA, explicarEjercicio, sugerenciaEnVivo, sugerenciasSesion, sugerenciasSemana, preguntasSugeridas, responder, comidaSiguiente,
} from './coach.js';
import { PROVEEDORES, leerConfig, guardarConfig, borrarConfig, chatear, probar, analizarImagen } from './llm.js';
import { ICONOS_AVATAR, LISTA_ICONOS } from './avatares.js';
import {
  OBJETIVOS_CARRERA, NIVELES_CARRERA, DURACIONES, DISTANCIAS,
  generarPlanCarrera, progresoCarrera, sesionesSemana, proximaCarrera, semanaCarrera,
  resumenPlan, resumenHechas, ritmosDe, facilDesdeMarca, marcasDesde, leerTiempo, fmtRitmo, fmtTiempo, fmtKm,
  normalizarTextosCarrera,
} from './carrera.js';
import {
  leerCodigo, sumarDiasIso, estaCaducada, diasRestantes, etiquetaDuracion,
} from './beta.js';
import {
  nubeConfigurada, usuarioNube, haySesionNube, registrarNube, entrarNube, refrescarNube, salirNube,
  miPerfilNube, listarPerfilesNube, actualizarPerfilNube, actualizarMiPerfilNube,
  estadoRegistroNube, actualizarConfigRegistroNube, generarCodigoBetaNube, canjearBetaNube,
  solicitarRecuperacionNube, actualizarClaveRecuperacionNube,
  leerDatosNube, guardarDatosNubeRevision, borrarCuentaNube,
  guardarConflictoNubeServidor, listarConflictosNubeServidor,
  resolverConflictoNubeServidor, borrarConflictoNubeServidor,
  listarContenidosNube, guardarContenidoNube, borrarContenidoNube,
  listarCatalogoNube, guardarCatalogoNube, borrarCatalogoNube, borrarUsuarioAdminNube, googleHealthNube, cuentaCatalogoGlobal, cuentaVisiblesOcultos,
  enviarIncidenciaNube, listarMisIncidenciasNube, listarIncidenciasAdminNube, actualizarIncidenciaAdminNube, confirmarIncidenciaNube, borrarMiIncidenciaNube, listarCienciaNube, aceptarMiPoliticaNube,
} from './nube.js';
import { LOGROS, RETOS, retoDelMes, calcularLogros, progresoReto } from './logros.js';
import { informeSemanal, textoInforme } from './informe.js';
import { informeNutricional, textoInformeNutricional, aporteNutricional, clasificarAporte } from './informe-nutricion.js';
import { generarMenu, listaCompra, textoListaCompra, planAlimentacion, candidatasReceta, comidaConReceta, recalcularComida, recalcularDia } from './menu.js';
import { soportaCodigos, escanearCodigo, historialEscaner, limpiarHistorialEscaner, productoManual, guardarProductoLocal, CLAVES_MICROS } from './escaner.js';
import { anilloKcal, roscoProgreso, donutMacros, miniMacros, barrasComidas, sparklineKcal, tarjetaEntrada, barraMicro, barrasSemana, barrasComparacion, barrasVolumen, lineaRecuperacion, evolucionFuerza, evolucionMedidas } from './graficos.js';
import { PASO_VER_MAS, ventanaVerMas, htmlVerMas } from './ver-mas.js';
import { reorganizarSemana, ajustarSesion, huecosLibres, proximaCita, esPendiente, moverCitaAgenda, intercambiarCitas, saltarCitaAgenda, reactivarCitaAgenda, repararAgenda } from './planificador.js';
import { POLITICA, politicaHTML, consentimiento, registrarConsentimiento, necesitaReaceptacion, finalidadAutorizada } from './rgpd.js';
import {
  buscarSuplementos, calcularToma, detectarDuplicados, entradaSuplemento, esSuplemento,
  esVarianteProducto, identificadoresProducto, recalcularToma, semillaSuplementos, UNIDADES_CONVERSION,
} from './suplementos.js';
import { HSN_META } from './hsn-catalogo.js';
import {
  abrirFichaSuplemento, abrirFormSuplemento, etiquetaComponente,
  configurarBuscadorSuplementos, configurarSuplementosUI, vistaSuplementos,
} from './suplementos-ui.js';
import { identificarCodigo } from './escaner-identidad.js';
import { contextoIntegralCoach } from './contexto-ia.js';
import { configurarFotoComidaUI, abrirFotoComida } from './foto-comida.js';
import {
  numero, tmbMifflin, desgloseEnergia, repartoMacros, estimar1RM, cargasPorPorcentaje, repsEstimadas, volumenEntrenamiento,
  CAMPOS_META, ETIQUETAS_META, propuestaNutricionInicial, aplicarObjetivosNutricion,
} from './calculadoras.js';
import { validarMedicion, mediasPorPeriodo, conHuecos, resumenEvolucion } from './evolucion.js';
import { ico, icoDe } from './iconos.js';
import {
  analizarEvolucion, crearPropuesta, decidir, yaRegistrada, proximosRecordatorios,
  contextoParaCoach, TIPOS_RECORDATORIO, FRECUENCIAS_RECORDATORIO, ETIQUETAS_RECORDATORIO, DECISIONES,
} from './adaptacion.js';

// =====================================================================
// Estado
// =====================================================================
// Cada usuario guarda sus datos por separado: 'mientrenamiento:u:<id>'.
// La lista de usuarios y cuál está activo van en 'mientrenamiento:usuarios'.
const APP_VERSION = '2.140'; // versión de la app (historial en version-manifest.json)
const CLAVE = 'mientrenamiento:v2'; // formato anterior, de un solo usuario
const CLAVE_USUARIOS = 'mientrenamiento:usuarios';
const claveDe = id => `mientrenamiento:u:${id}`;
// Copia de rescate de un JSON dañado: si los datos guardados no se
// pueden leer, el texto crudo se conserva en «<clave>:danado» antes de
// que cualquier guardado posterior lo sobrescriba con un estado vacío.
// Solo se escribe la primera vez (un daño posterior no destruye el
// rescate anterior) y se borra al eliminar la cuenta o sus datos.
const claveDanadaDe = clave => `${clave}:danado`;
function preservarDanado(clave, crudo) {
  if (typeof crudo !== 'string' || !crudo) return;
  try {
    if (localStorage.getItem(claveDanadaDe(clave)) == null) {
      localStorage.setItem(claveDanadaDe(clave), crudo);
    }
  } catch { /* sin espacio: se sigue con el estado vacío de siempre */ }
}
const borrarDanadoDe = id => {
  try { localStorage.removeItem(claveDanadaDe(claveDe(id))); } catch { /* da igual */ }
};
// Tema Claro / Oscuro / Sistema: preferencia del dispositivo en
// localStorage (como ya anuncia la política de privacidad), nunca en los
// datos del usuario ni en Supabase. Por defecto Sistema, que reproduce el
// comportamiento anterior de seguir al móvil. El atributo data-tema en
// <html> lo fija index.html antes del CSS para que no haya destello; aquí
// se mantiene al cambiarlo y cuando el sistema cambia de modo.
const CLAVE_TEMA = 'mientrenamiento:tema';
const TEMAS = ['claro', 'oscuro', 'sistema'];
const temaValido = t => TEMAS.includes(t) ? t : 'sistema';
function temaGuardado() {
  try { return temaValido(localStorage.getItem(CLAVE_TEMA)); } catch { return 'sistema'; }
}
const temaEfectivo = (pref, sistemaOscuro) =>
  pref === 'claro' || pref === 'oscuro' ? pref : (sistemaOscuro ? 'oscuro' : 'claro');
function aplicarTema(pref = temaGuardado()) {
  const t = temaValido(pref);
  document.documentElement.dataset.tema = t;
  const oscuro = temaEfectivo(t, window.matchMedia('(prefers-color-scheme: dark)').matches) === 'oscuro';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', oscuro ? '#0B1E27' : '#123C50');
  return t;
}
aplicarTema();
window.matchMedia('(prefers-color-scheme: dark)')
  .addEventListener?.('change', () => { if (temaGuardado() === 'sistema') aplicarTema('sistema'); });
// FASE 9 · PARTE 4: la adaptación vive DENTRO de estado.nutricion, igual que
// los objetivos. No hay segunda fuente de datos ni objetivos paralelos.
const adaptacionVacia = () => ({ historial: [], ultimoAnalisis: null });
const recordatoriosCorporalesDef = () => ({
  peso: { activo: false, frecuencia: 'semanal' },
  medidas: { activo: false, frecuencia: 'quincenal' },
  objetivos: { activo: false, frecuencia: 'mensual' },
  evolucion: { activo: false, frecuencia: 'quincenal' },
});
// `objetivos` vive DENTRO de estado.nutricion: no es un modelo paralelo.
// { valores, origen, grasaPct, aceptadoEn } · origen: calculado | manual | aceptado.
// Sin declarar sexo, edad, altura o actividad no hay metas que calcular:
// desconocido es null («sin dato»), nunca un defecto disfrazado de dato
// propio. Los datos ya guardados por cada usuario se conservan tal cual.
const NUTRICION_DEF = {
  sexo: null, edad: null, altura: null, peso: null, actividad: null,
  objetivo: 'mantener', adaptativo: true, kcalManual: null, objetivos: null,
  adaptacion: adaptacionVacia(),
  // Fase K: objetivos por tipo de día, desactivados por defecto. Los
  // ajustes los pone la persona; DanTal no impone ninguna cifra.
  objetivosDia: { activo: false, entrenamiento: 0, descanso: 0, social: 0 },
  diasSociales: [],
};
const VASO_ML = 250; // capacidad de un vaso de agua
const vacio = () => ({
  perfil: null, plan: null, historial: [], enCurso: null, misSesiones: [], videos: {}, fotos: {}, medidas: [],
  actividad: [], saludUrl: '', saludSync: '',
  // Google Health: solo el estado que se ve en Conexiones. El acceso
  // (refresh token) vive cifrado en el servidor, nunca en estos datos.
  saludGoogle: { conectado: false, estado: '', conectadoEn: '', ultimaSincronizacion: '', ultimoError: '' },
  nutricion: { ...NUTRICION_DEF },
  ajustes: {
    recordatorio: false, hora: '18:00', avisado: '', ayudas: true, consejoVisto: false,
    recordatoriosCorporales: recordatoriosCorporalesDef(), avisadoAdaptacion: {},
  },
  comidas: {}, agua: {}, ejerciciosPropios: [], seguridad: null, avisos: [],
  carrera: null, carreraEnCurso: null,
  beta: { codigos: [] },
  // Novedades de esta fase (todas locales y opcionales).
  progresoFotos: {},      // galería corporal privada: { id: {fecha, angulo, nota, datos} }
  metaCorporal: null,     // {peso, grasa, fecha}
  menu: null,             // menú semanal generado
  menuPreferencias: { favoritas: [], excluidas: [] }, // recetas que el usuario quiere ver o evitar
  logrosVistos: [],       // ids de logros ya celebrados
  rgpd: null,             // registro de consentimiento
  coachChat: [],          // historial persistente de tu entrenador
  planComidas: planVacio(), // planificador: { fecha: { comidas: { desayuno|comida|snack|cena: [entradas] } } }
  recetasPropias: [],      // recetas creadas o editadas por este usuario
  recetasFavoritas: [],    // ids de recetas marcadas como favoritas
  compraMarcados: {},      // lista de la compra del planificador: { idIngrediente: true }
});
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// --- Medios que vienen de una copia (importada, de la nube o guardada) ---
// Una copia manipulada no puede colar HTML ni código por los campos que
// luego se pintan en un src/href: la foto de técnica y la de progreso solo
// valen como imagen data: de las que la propia app guarda (jpeg/png/webp/
// gif en base64), el vídeo guardado solo como identificador de YouTube de
// 11 caracteres (lo que idYouTube extrae al guardarlo) y un enlace solo
// como https: o ruta interna #. Lo que no encaja se descarta, nunca se
// pinta tal cual. Es la misma idea que colorValido/avatarImportado para la
// identidad, extendida al resto de campos pintables de la copia; la CSP de
// index.html y el escape de modal/confirmar/toast son la segunda barrera.
const esFotoSegura = v => typeof v === 'string' && v.length <= 3000000
  && /^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(v);
const esIdVideoSeguro = v => typeof v === 'string' && /^[A-Za-z0-9_-]{11}$/.test(v);
const enlaceSeguro = u => {
  const s = String(u ?? '').trim();
  return /^(?:https:\/\/[^\s"'<>]+|#[A-Za-z0-9_\/-]*)$/.test(s) ? s : '#';
};
function sanearMediosDeCopia(datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return datos;
  const mapaSeguro = (mapa, vale) => Object.fromEntries(
    Object.entries(mapa && typeof mapa === 'object' && !Array.isArray(mapa) ? mapa : {})
      .filter(([k, v]) => /^[A-Za-z0-9_-]{1,64}$/.test(k) && vale(v)));
  datos.fotos = mapaSeguro(datos.fotos, esFotoSegura);
  datos.videos = mapaSeguro(datos.videos, esIdVideoSeguro);
  datos.progresoFotos = Object.fromEntries(
    Object.entries(datos.progresoFotos && typeof datos.progresoFotos === 'object'
      && !Array.isArray(datos.progresoFotos) ? datos.progresoFotos : {})
      .filter(([k, f]) => /^[A-Za-z0-9_-]{1,64}$/.test(k)
        && f && typeof f === 'object' && !Array.isArray(f) && esFotoSegura(f.datos))
      .map(([k, f]) => [k, {
        fecha: typeof f.fecha === 'string' ? f.fecha.slice(0, 10) : '',
        angulo: typeof f.angulo === 'string' ? f.angulo.slice(0, 40) : 'Frente',
        nota: typeof f.nota === 'string' ? f.nota.slice(0, 200) : '',
        datos: f.datos,
      }]));
  return datos;
}

// --- Identificadores y marcas de las sesiones de entrenamiento -----------
// Una sesión (en curso o guardada en el historial) conserva siempre el mismo
// identificador: se reutiliza el que ya tenga y solo se deriva uno cuando falta.
// En los datos antiguos se parte de la fecha para que cualquier dispositivo
// calcule el mismo valor y la fusión no duplique la misma sesión.
const esSesion = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const idSesion = s => {
  if (typeof s?.id === 'string' && s.id) return s.id;
  if (typeof s?.id === 'number' && Number.isFinite(s.id)) return String(s.id);
  const ref = typeof s?.fecha === 'string' ? s.fecha : (s?.inicio ?? '');
  return `ses-${ref || nuevoId()}`;
};
// Completa lo que falte en los datos ya guardados: identificador estable y
// marca de actualización (en el historial antiguo se usa su propia fecha).
// No cambia nada si ya están puestos ni altera el formato que viaja a la nube.
function normalizarSesiones(datos) {
  if (!esSesion(datos)) return datos;
  if (Array.isArray(datos.historial)) {
    datos.historial = datos.historial.map(h => {
      if (!esSesion(h)) return h;
      const id = idSesion(h);
      const marca = typeof h.actualizado === 'string' && h.actualizado
        ? h.actualizado : (typeof h.fecha === 'string' ? h.fecha : null);
      if (h.id === id && h.actualizado === marca) return h;
      return { ...h, id, ...(marca ? { actualizado: marca } : {}) };
    });
  }
  if (esSesion(datos.enCurso)) {
    const s = datos.enCurso;
    const id = idSesion(s);
    const marca = typeof s.actualizado === 'string' && s.actualizado
      ? s.actualizado : (Number.isFinite(s.inicio) ? new Date(s.inicio).toISOString() : null);
    if (s.id !== id || s.actualizado !== marca) {
      datos.enCurso = { ...s, id, ...(marca ? { actualizado: marca } : {}) };
    }
  }
  return datos;
}
const AVATARES = [
  '🙂', '😎', '🤠', '🥳', '😺', '🐯', '🦁', '🐻', '🦊', '🐺', '🐼', '🐨', '🐸', '🐵', '🦄', '🐲',
  '💪', '🏋️', '🏃', '🚴', '🧘', '🤸', '⛹️', '🏊', '🥊', '⛷️', '🧗', '🚶', '🤾', '🏄', '🥇', '🏆',
  '🔥', '⚡', '🌟', '🎯', '🚀', '👑', '💎', '🦾', '🧠', '❤️', '🍀', '🌙', '☀️', '🎮', '🎧', '🛡️',
];
// Los 6 primeros se mantienen igual para no cambiar el color de los usuarios ya existentes.
const COLORES = [
  'linear-gradient(135deg,#2563eb,#16a34a)', 'linear-gradient(135deg,#7c3aed,#db2777)', 'linear-gradient(135deg,#ea580c,#facc15)',
  'linear-gradient(135deg,#0891b2,#22d3ee)', 'linear-gradient(135deg,#dc2626,#f97316)', 'linear-gradient(135deg,#334155,#64748b)',
  'linear-gradient(135deg,#38bdf8,#6366f1)', 'linear-gradient(135deg,#fb7185,#f59e0b)', 'linear-gradient(135deg,#34d399,#a3e635)',
  'linear-gradient(135deg,#a78bfa,#ec4899)', 'linear-gradient(135deg,#fb923c,#ef4444)', 'linear-gradient(135deg,#2dd4bf,#0ea5e9)',
  'linear-gradient(135deg,#fde047,#f97316)', 'linear-gradient(135deg,#818cf8,#22d3ee)', 'linear-gradient(135deg,#6ee7b7,#14b8a6)',
  'linear-gradient(135deg,#fb7185,#8b5cf6)', 'linear-gradient(135deg,#94a3b8,#475569)', 'linear-gradient(135deg,#fbbf24,#b45309)',
];
// Iconos de ojo (mostrar/ocultar contraseña) en SVG para un aspecto más cuidado.
const ICO_OJO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
const ICO_OJO_OFF = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>';

let usuarios = cargarUsuarios();
let estado = cargar();

// Los ejercicios propios del usuario se añaden a la biblioteca al arrancar.
sincronizarEjerciciosUsuario(estado.ejerciciosPropios);
// El acceso se resuelve en cada sesión: nunca se guarda.
// La app siempre pide usuario y contraseña antes de entrar.
let desbloqueado = false;
let usuarioLogin = null; // usuario elegido en la pantalla de acceso
const estaBloqueado = () => !desbloqueado;
// Modo nube: cuando hay servidor configurado, el acceso usa cuentas reales.
const modoNube = () => nubeConfigurada();
// Al abrir la app con una sesión de la nube guardada, se comprueba antes de
// mostrar nada, para no pedir el acceso si ya se había entrado.
let arrancandoNube = false;
// Sincronización de datos con el servidor (Fase 2). Todo el estado de sync es
// POR CUENTA: una sesión puede cerrarse o cambiar mientras otra operación sigue
// viva, y nada de la cuenta anterior debe atribuirse a la nueva.
const nubeTimers = new Map();   // uid -> espera para no subir en cada tecla
let nubeSilencio = false;       // evita reenviar mientras se aplican datos del servidor
const nubeSubiendo = new Map(); // uid -> subida en curso (nunca dos a la vez por cuenta)
// Lecturas correctas de esta sesión de la app, por uid. Sin una lectura correcta
// previa de ESA cuenta no se sube nada: así un error de lectura nunca se
// interpreta como "servidor vacío", y un error de una cuenta no bloquea a otra.
const nubeLecturaOk = new Set();
// La nube solo se sincroniza cuando la cuenta de la sesión es la cuenta activa
// del dispositivo. Evita leer o subir datos con una sesión que no le toca.
const cuentaNubeActiva = uid => Boolean(uid && modoNube() && haySesionNube()
  && usuarioNube()?.id === uid && usuarioActual()?.id === uid && usuarioActual()?.nube);
// Marca persistente de sincronización pendiente, por cuenta de la nube.
// Se escribe al cambiar datos y solo se borra cuando Supabase confirma el guardado.
const CLAVE_NUBE_PENDIENTE = id => `mientrenamiento:nube-pendiente:${id}`;
const nubePendienteDe = id => {
  if (!id) return false;
  try { return JSON.parse(localStorage.getItem(CLAVE_NUBE_PENDIENTE(id)))?.pendiente === true; }
  catch { return false; }
};
const marcarNubePendiente = (id, motivo = 'cambio-local') => {
  if (!id) return;
  try {
    localStorage.setItem(CLAVE_NUBE_PENDIENTE(id), JSON.stringify({
      pendiente: true, motivo, ts: new Date().toISOString(),
    }));
  } catch { /* sin espacio: la subida seguirá intentándose en esta sesión */ }
};
const limpiarNubePendiente = id => {
  if (!id) return;
  try { localStorage.removeItem(CLAVE_NUBE_PENDIENTE(id)); } catch { /* da igual */ }
};
const nubeMarcaDe = id => {
  if (!id) return null;
  try { return JSON.parse(localStorage.getItem(CLAVE_NUBE_PENDIENTE(id))) || null; }
  catch { return null; }
};

// --- Base común y conflictos entre dispositivos (Fase 2 · Parte 3) -------
// Se guarda la última copia que este dispositivo sabe que está en la nube.
// Compararla con la copia remota permite detectar cambios hechos en otro
// dispositivo aunque los relojes no coincidan. También es el ancestro común
// que hace posible una fusión de tres vías sin perder cambios de nadie.
const CLAVE_NUBE_BASE = id => `mientrenamiento:nube-base:${id}`;
const CLAVE_NUBE_CONFLICTO = id => `mientrenamiento:nube-conflicto:${id}`;
const CLAVE_NUBE_RESPALDO = id => `mientrenamiento:nube-respaldo-conflicto:${id}`;

const esObjetoPlano = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const clonarJSON = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
const mismoJSON = (a, b) => {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null || typeof a !== 'object') return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((v, i) => mismoJSON(v, b[i]));
  }
  if (esObjetoPlano(a) && esObjetoPlano(b)) {
    const ka = Object.keys(a);
    if (ka.length !== Object.keys(b).length) return false;
    return ka.every(k => Object.prototype.hasOwnProperty.call(b, k) && mismoJSON(a[k], b[k]));
  }
  return false;
};
// El campo técnico `actualizado` no es un dato del usuario: no debe provocar
// conflictos por sí solo. Se compara el resto del contenido.
const sinActualizado = d => {
  if (!esObjetoPlano(d)) return d;
  const c = { ...d };
  delete c.actualizado;
  return c;
};
const mismoContenido = (a, b) => mismoJSON(sinActualizado(a), sinActualizado(b));
const vacioJSON = v => v === undefined || v === null
  || (Array.isArray(v) && !v.length) || (esObjetoPlano(v) && !Object.keys(v).length);
const esPrimitivo = v => v === null || ['string', 'number', 'boolean'].includes(typeof v);

function leerBaseNube(id) {
  if (!id) return null;
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE_NUBE_BASE(id)));
    return d && esObjetoPlano(d.contenido) ? d : null;
  } catch { return null; }
}
function guardarBaseNube(id, contenido) {
  if (!id || !esObjetoPlano(contenido)) return;
  try {
    localStorage.setItem(CLAVE_NUBE_BASE(id), JSON.stringify({
      guardado: new Date().toISOString(),
      contenido: clonarJSON(contenido),
    }));
  } catch { /* sin espacio: se pedirá confirmación si no se puede comparar */ }
}
function limpiarBaseNube(id) {
  if (!id) return;
  try { localStorage.removeItem(CLAVE_NUBE_BASE(id)); } catch { /* da igual */ }
}

function conflictoNubeDe(id) {
  if (!id) return null;
  try {
    const c = JSON.parse(localStorage.getItem(CLAVE_NUBE_CONFLICTO(id)));
    if (!c || !esObjetoPlano(c.remoto) || !Array.isArray(c.campos)) return null;
    return c;
  } catch { return null; }
}
function guardarConflictoNube(id, remoto, campos, extra = {}) {
  if (!id || !esObjetoPlano(remoto)) return null;
  const registro = {
    ts: new Date().toISOString(),
    remoto: clonarJSON(remoto),
    campos: [...new Set((campos || []).filter(Boolean))].slice(0, 300),
  };
  // Fase 3: el registro guarda también la copia de este dispositivo y
  // la revisión remota del aviso, para poder persistirlo en el
  // servidor y recuperarlo en cualquier dispositivo de la cuenta.
  if (esObjetoPlano(extra.local)) registro.local = clonarJSON(extra.local);
  if (Number.isFinite(extra.revisionRemota)) registro.revisionRemota = extra.revisionRemota;
  if (extra.servidorId) registro.servidorId = extra.servidorId;
  if (extra.clave) registro.clave = extra.clave;
  if (extra.recuperado) registro.recuperado = true;
  try { localStorage.setItem(CLAVE_NUBE_CONFLICTO(id), JSON.stringify(registro)); }
  catch { /* sin espacio: se mantiene el bloqueo de subida en esta sesión */ }
  return registro;
}

// --- Conflicto persistido en servidor (P0-1 Fase 3) ------------------
// El aviso local sigue siendo la vía inmediata en este dispositivo;
// además, el conflicto se guarda en la cuenta (tabla conflictos_sync)
// para recuperarlo al abrir en otro dispositivo o tras perder los
// datos locales. Si el SQL de la Fase 3 aún no está ejecutado, el
// servidor devuelve null y todo sigue como en la 2.86 (solo local).
// Al resolver, la fila del servidor se borra en la misma operación.
const canonConflicto = (v, vistos = new Set()) => {
  if (v === null || typeof v !== 'object') return JSON.stringify(v) ?? 'null';
  if (vistos.has(v)) throw new Error('ciclo en el conflicto');
  vistos.add(v);
  const salida = Array.isArray(v)
    ? '[' + v.map(x => canonConflicto(x === undefined ? null : x, vistos)).join(',') + ']'
    : '{' + Object.keys(v).filter(k => v[k] !== undefined).sort()
        .map(k => JSON.stringify(k) + ':' + canonConflicto(v[k], vistos)).join(',') + '}';
  vistos.delete(v);
  return salida;
};

// Clave determinista del conflicto: las mismas dos copias producen la
// misma clave en cualquier dispositivo, así reintentar no duplica la
// fila del servidor. Sin crypto.subtle no se inventa huella: el
// conflicto queda solo local, como antes de la Fase 3.
async function claveConflictoServidor(registro) {
  if (!registro?.local || !registro?.remoto || !globalThis.crypto?.subtle) return null;
  const canon = canonConflicto({
    local: sinActualizado(registro.local),
    remoto: sinActualizado(registro.remoto),
  });
  return `conflicto:${await sha256Hex(canon)}`;
}

const conflictosServidorRevisados = new Set();

// Detalle en claro del último fallo al resolver un conflicto, para
// enseñarlo en el aviso en vez de un «no se ha podido» sin causa
// (captura de Daniel 2026-12-30 13:53: el error se tragaba entero).
let ultimoErrorConflicto = '';

// Sube el conflicto al servidor y anota su id en el registro local.
// Nunca lanza: si falla (sin red, sin SQL, sin consentimiento de
// sincronización), el aviso local sigue protegiendo este dispositivo.
async function persistirConflictoServidor(uid, registro) {
  try {
    if (!uid || !registro?.local || !registro?.remoto) return null;
    if (!modoNube() || !haySesionNube() || !cuentaNubeActiva(uid)) return null;
    if (!finalidadAutorizada(estado, 'sincronizacion')) return null;
    const clave = registro.clave || await claveConflictoServidor(registro);
    if (!clave) return null;
    const fila = await guardarConflictoNubeServidor({
      clave,
      local: registro.local,
      remoto: registro.remoto,
      campos: registro.campos,
      revisionRemota: registro.revisionRemota ?? null,
    });
    if (!fila?.id) return null;
    // Anotar el id solo si el aviso local sigue siendo este conflicto.
    const actual = conflictoNubeDe(uid);
    if (actual && mismoContenido(actual.remoto, registro.remoto)) {
      guardarConflictoNube(uid, actual.remoto, actual.campos, {
        local: actual.local, revisionRemota: actual.revisionRemota,
        servidorId: fila.id, clave, recuperado: Boolean(actual.recuperado),
      });
    }
    return fila;
  } catch { return null; }
}

// Recupera al abrir un conflicto guardado en la cuenta que este
// dispositivo no conoce (otro móvil lo detectó, o se perdieron los
// datos locales). Deja el aviso local de siempre, con la misma
// interfaz de resolución. Solo se consulta una vez por cuenta y
// sesión; si ya hay aviso local sin id de servidor, se sube ese.
async function recuperarConflictoServidor(uid) {
  try {
    if (!uid || !modoNube() || !haySesionNube() || !cuentaNubeActiva(uid)) return null;
    if (!finalidadAutorizada(estado, 'sincronizacion')) return null;
    const local = conflictoNubeDe(uid);
    if (local) {
      if (!local.servidorId && local.local) await persistirConflictoServidor(uid, local);
      return local;
    }
    if (conflictosServidorRevisados.has(uid)) return null;
    conflictosServidorRevisados.add(uid);
    const filas = await listarConflictosNubeServidor();
    const fila = filas.find(f => esObjetoPlano(f.local) && esObjetoPlano(f.remoto));
    if (!fila) return null;
    await normalizarIdsEstables(fila.local);
    await normalizarIdsEstables(fila.remoto);
    const actual = datosLocales(estado);
    // Si este dispositivo ya tiene la copia remota, es el otro lado
    // del conflicto: la copia guardada como «local» en el servidor es
    // la del otro dispositivo. Se marca `recuperado` para que al
    // resolver, «quedarme con este dispositivo» conserve lo de aquí
    // y «traer los de la nube» traiga esa otra copia, sin perder
    // ninguna de las dos antes de que el usuario elija.
    const recuperado = mismoContenido(actual, fila.remoto) && !mismoContenido(actual, fila.local);
    const registro = guardarConflictoNube(uid, fila.remoto, fila.campos, {
      local: fila.local, revisionRemota: fila.revisionRemota,
      servidorId: fila.id, clave: fila.clave, recuperado,
    });
    if (registro) marcarNubePendiente(uid, 'conflicto');
    return registro;
  } catch { return null; }
}
function limpiarConflictoNube(id) {
  if (!id) return;
  try { localStorage.removeItem(CLAVE_NUBE_CONFLICTO(id)); } catch { /* da igual */ }
}
// Copia de la versión que pierde al resolver un conflicto. Así una elección
// explícita del usuario nunca destruye la otra versión sin dejar rastro.
function guardarRespaldoConflicto(id, lado, contenido) {
  if (!id || !esObjetoPlano(contenido)) return;
  try {
    localStorage.setItem(CLAVE_NUBE_RESPALDO(id), JSON.stringify({
      ts: new Date().toISOString(), lado, contenido: clonarJSON(contenido),
    }));
  } catch { /* sin espacio */ }
}
const ETIQUETAS_DATOS = {
  perfil: 'perfil', plan: 'programa', historial: 'historial', enCurso: 'sesión en curso',
  misSesiones: 'sesiones propias', videos: 'vídeos', fotos: 'fotos', medidas: 'medidas',
  actividad: 'actividad', saludUrl: 'salud', saludSync: 'salud', saludGoogle: 'salud', nutricion: 'nutrición',
  ajustes: 'ajustes', comidas: 'diario de comidas', agua: 'hidratación',
  ejerciciosPropios: 'ejercicios propios', avisos: 'avisos', carrera: 'carrera',
  carreraEnCurso: 'carrera en curso', beta: 'acceso de prueba', metaCorporal: 'meta corporal',
  menu: 'menú', menuPreferencias: 'preferencias de menú', logrosVistos: 'logros',
  rgpd: 'consentimiento', coachChat: 'conversación con tu coach', planComidas: 'planificador',
  recetasPropias: 'recetas propias', recetasFavoritas: 'recetas favoritas',
  compraMarcados: 'lista de la compra',
};
const etiquetasConflicto = campos => [...new Set((campos || []).map(c => {
  const clave = String(c || '').split(/[.[]/)[0];
  return ETIQUETAS_DATOS[clave] || clave;
}).filter(Boolean))];
// Primera vez en este dispositivo: todavía no hay una cuenta real que se pueda abrir.
const esCuentaNueva = () => usuarios.lista.length === 1 && !estado.plan && !estado.seguridad
  && !(estado.historial || []).length && usuarioActual().nombre === 'Usuario 1';
// Datos guardados de un usuario, sea el activo o no.
const datosUsuario = id => (id === usuarios.activo ? estado : cargar(id));
const sincronizarPropios = () => sincronizarEjerciciosUsuario(estado.ejerciciosPropios || []);

function cargarUsuarios() {
  const crudoUsuarios = (() => { try { return localStorage.getItem(CLAVE_USUARIOS); } catch { return null; } })();
  try {
    const u = JSON.parse(crudoUsuarios);
    if (u?.lista?.length) return u;
    if (crudoUsuarios) preservarDanado(CLAVE_USUARIOS, crudoUsuarios);
  } catch { preservarDanado(CLAVE_USUARIOS, crudoUsuarios); /* lista corrupta: se reconstruye */ }
  // Primera vez con usuarios: los datos que hubiera pasan a un primer usuario.
  const id = nuevoId();
  const v2 = localStorage.getItem(CLAVE);
  const v1 = localStorage.getItem('mientrenamiento:v1');
  if (v2) localStorage.setItem(claveDe(id), v2);
  else if (v1) { try { localStorage.setItem(claveDe(id), JSON.stringify({ ...vacio(), historial: JSON.parse(v1).historial || [] })); } catch { /* sin datos útiles */ } }
  const u = { activo: id, lista: [{ id, nombre: v2 || v1 ? 'Yo' : 'Usuario 1', avatar: '🙂', color: 0, creado: new Date().toISOString() }] };
  localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(u));
  if (v2) localStorage.removeItem(CLAVE);
  return u;
}
function guardarUsuarios() { localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios)); }

// Normalización defensiva: los perfiles antiguos no tenían estas claves.
function normalizarAdaptacion(a) {
  return {
    historial: Array.isArray(a?.historial) ? a.historial.filter(p => p && p.id) : [],
    ultimoAnalisis: a?.ultimoAnalisis && typeof a.ultimoAnalisis === 'object' ? a.ultimoAnalisis : null,
  };
}
function normalizarRecordatoriosCorporales(r) {
  const salida = recordatoriosCorporalesDef();
  TIPOS_RECORDATORIO.forEach(tipo => {
    const c = r?.[tipo];
    if (!c || typeof c !== 'object') return;
    salida[tipo] = {
      activo: c.activo === true,
      frecuencia: FRECUENCIAS_RECORDATORIO[c.frecuencia] ? c.frecuencia : salida[tipo].frecuencia,
    };
  });
  return salida;
}

// Las recetas retiradas del catálogo dejan de estar referenciadas por
// favoritos, preferencias del Coach y planificador. El diario histórico no se toca.
function depurarReferenciasRecetas(datos) {
  const activas = new Set([
    ...RECETAS.map(r => r.id),
    ...(Array.isArray(datos.recetasPropias) ? datos.recetasPropias.map(r => r?.id) : []),
  ].filter(Boolean));
  const esActiva = id => activas.has(String(id));
  datos.recetasFavoritas = (datos.recetasFavoritas || []).filter(id => esActiva(id));
  const pref = datos.menuPreferencias || { favoritas: [], excluidas: [] };
  pref.favoritas = (pref.favoritas || []).filter(id => esActiva(id));
  pref.excluidas = (pref.excluidas || []).filter(id => esActiva(id));
  datos.menuPreferencias = pref;
  for (const dia of Object.values(datos.planComidas || {})) {
    if (!dia?.comidas) continue;
    for (const c of COMIDA_KEYS) {
      dia.comidas[c] = (dia.comidas[c] || []).filter(e => e?.tipo !== 'receta' || esActiva(e.id));
    }
  }
  return datos;
}

// Normalización defensiva de datos antiguos o rotos (herramienta de
// pruebas, 2026-12-26): una medida sin fecha o con el peso en texto
// tumbaba Hoy y el coach, y pintaba «NaN kg». Lo desconocido se retira
// como campo (nunca se convierte en cero ni se inventa); el registro
// se conserva. Solo se toca la forma, no los valores válidos.
function normalizarDatosRaros(datos) {
  const esObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const numero = v => {
    if (typeof v === 'number') return Number.isFinite(v) ? v : undefined;
    if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v.replace(',', '.')))) {
      return Number(v.replace(',', '.'));
    }
    return undefined;
  };
  const limpiaNumeros = (registro, campos) => {
    for (const k of campos) {
      if (!(k in registro)) continue;
      const n = numero(registro[k]);
      if (n === undefined) delete registro[k]; else registro[k] = n;
    }
    return registro;
  };
  const fechaOk = f => (typeof f === 'string' && /^\d{4}-\d{2}-\d{2}/.test(f) ? f : '');
  datos.medidas = (datos.medidas || []).filter(esObj).map(m => limpiaNumeros(
    { ...m, fecha: fechaOk(m.fecha) },
    ['peso', 'grasa', 'cintura', 'pecho', 'cadera', 'brazo', 'muslo']));
  datos.actividad = (datos.actividad || []).filter(esObj).map(a => limpiaNumeros(
    { ...a, fecha: fechaOk(a.fecha) },
    ['pasos', 'distancia', 'calorias', 'minutos', 'suenoMin', 'fcReposo']));
  datos.historial = (Array.isArray(datos.historial) ? datos.historial : []).filter(esObj).map(h => ({
    ...h,
    fecha: typeof h.fecha === 'string' ? h.fecha : '',
    nombre: typeof h.nombre === 'string' && h.nombre ? h.nombre : 'Sesión',
    duracion: numero(h.duracion) ?? 0,
    ejercicios: (Array.isArray(h.ejercicios) ? h.ejercicios : []).filter(esObj).map(e => ({
      ...e,
      id: typeof e.id === 'string' ? e.id : '',
      series: (Array.isArray(e.series) ? e.series : []).filter(esObj)
        .map(s => limpiaNumeros({ ...s }, ['kg', 'reps'])),
    })),
  }));
  if (esObj(datos.enCurso)) {
    datos.enCurso = {
      ...datos.enCurso,
      ejercicios: (Array.isArray(datos.enCurso.ejercicios) ? datos.enCurso.ejercicios : [])
        .filter(esObj).map(e => ({ ...e, series: (Array.isArray(e.series) ? e.series : []).filter(esObj) })),
    };
  }
  for (const dia of Object.values(datos.comidas || {})) {
    if (!esObj(dia)) continue;
    for (const franja of Object.keys(dia)) {
      dia[franja] = (Array.isArray(dia[franja]) ? dia[franja] : []).filter(esObj)
        .map(e => limpiaNumeros({ ...e }, ['gramos', 'kcal', 'prot', 'carbs', 'grasa', 'fibra']));
    }
  }
  if (esObj(datos.carrera)) {
    datos.carrera = {
      ...datos.carrera,
      plan: esObj(datos.carrera.plan) && Array.isArray(datos.carrera.plan.sesiones)
        ? datos.carrera.plan : null,
      hechas: (Array.isArray(datos.carrera.hechas) ? datos.carrera.hechas : []).filter(esObj)
        .map(h => limpiaNumeros({ ...h, fecha: typeof h.fecha === 'string' ? h.fecha : '' }, ['km', 'seg', 'min'])),
    };
  }
  if (esObj(datos.carreraEnCurso)) {
    datos.carreraEnCurso = {
      ...datos.carreraEnCurso,
      nombre: typeof datos.carreraEnCurso.nombre === 'string' ? datos.carreraEnCurso.nombre : 'Running',
      bloques: (Array.isArray(datos.carreraEnCurso.bloques) ? datos.carreraEnCurso.bloques : []).filter(esObj),
    };
  }
  if (esObj(datos.perfil)) {
    datos.perfil = {
      ...datos.perfil,
      diasSemana: (Array.isArray(datos.perfil.diasSemana) ? datos.perfil.diasSemana : [])
        .filter(d => Number.isInteger(d) && d >= 0 && d <= 6),
      nivel: typeof datos.perfil.nivel === 'string' ? datos.perfil.nivel : '',
      duracion: numero(datos.perfil.duracion) ?? null,
      enfoque: Array.isArray(datos.perfil.enfoque) ? datos.perfil.enfoque : [],
      equipo: Array.isArray(datos.perfil.equipo) ? datos.perfil.equipo : [],
    };
  }
  return datos;
}

function cargar(id = usuarios.activo) {
  const crudo = (() => { try { return localStorage.getItem(claveDe(id)); } catch { return null; } })();
  try {
    const d = JSON.parse(crudo);
    if (d && typeof d === 'object' && !Array.isArray(d)) {
      const datos = {
        ...vacio(), ...d,
        medidas: Array.isArray(d.medidas) ? d.medidas : [],
        actividad: Array.isArray(d.actividad) ? d.actividad : [],
        saludGoogle: d.saludGoogle && typeof d.saludGoogle === 'object'
          ? { ...vacio().saludGoogle, ...d.saludGoogle } : vacio().saludGoogle,
        nutricion: {
          ...NUTRICION_DEF, ...(d.nutricion || {}),
          adaptacion: normalizarAdaptacion(d.nutricion?.adaptacion),
        },
        ajustes: {
          ...vacio().ajustes, ...d.ajustes,
          recordatoriosCorporales: normalizarRecordatoriosCorporales(d.ajustes?.recordatoriosCorporales),
          avisadoAdaptacion: d.ajustes?.avisadoAdaptacion && typeof d.ajustes.avisadoAdaptacion === 'object'
            ? d.ajustes.avisadoAdaptacion : {},
        },
        comidas: d.comidas && typeof d.comidas === 'object' ? d.comidas : {},
        agua: d.agua && typeof d.agua === 'object' ? d.agua : {},
        ejerciciosPropios: Array.isArray(d.ejerciciosPropios) ? d.ejerciciosPropios : [],
        seguridad: d.seguridad && typeof d.seguridad === 'object' ? d.seguridad : null,
        avisos: Array.isArray(d.avisos) ? d.avisos : [],
        carrera: d.carrera && typeof d.carrera === 'object' ? d.carrera : null,
        carreraEnCurso: d.carreraEnCurso && typeof d.carreraEnCurso === 'object' ? d.carreraEnCurso : null,
        beta: { codigos: Array.isArray(d.beta?.codigos) ? d.beta.codigos : [] },
        progresoFotos: d.progresoFotos && typeof d.progresoFotos === 'object' ? d.progresoFotos : {},
        metaCorporal: d.metaCorporal && typeof d.metaCorporal === 'object' ? d.metaCorporal : null,
        menu: d.menu && typeof d.menu === 'object' ? d.menu : null,
        menuPreferencias: {
          favoritas: Array.isArray(d.menuPreferencias?.favoritas) ? d.menuPreferencias.favoritas : [],
          excluidas: Array.isArray(d.menuPreferencias?.excluidas) ? d.menuPreferencias.excluidas : [],
        },
        logrosVistos: Array.isArray(d.logrosVistos) ? d.logrosVistos : [],
        rgpd: d.rgpd && typeof d.rgpd === 'object' ? d.rgpd : null,
        coachChat: Array.isArray(d.coachChat) ? d.coachChat.slice(-60) : [],
        planComidas: normalizarPlan(d.planComidas),
        recetasPropias: Array.isArray(d.recetasPropias) ? d.recetasPropias : [],
        recetasFavoritas: Array.isArray(d.recetasFavoritas) ? d.recetasFavoritas : [],
        compraMarcados: d.compraMarcados && typeof d.compraMarcados === 'object' ? d.compraMarcados : {},
      };
      const normal = normalizarRacionesReceta(datos);
      datos.planComidas = normal.planComidas;
      datos.comidas = normal.comidas;
      const limpios = sanearMediosDeCopia(normalizarTextosCarrera(depurarReferenciasRecetas(normalizarSesiones(normalizarDatosRaros(datos)))));
      // 2.71: si una sesión se adelantó y quedó «hecha» en el futuro, ese
      // día quedaba consumido y la próxima saltaba el lunes que tocaba.
      // Se repara al cargar sin tocar historial ni récords.
      if (limpios.plan?.agenda?.length) {
        const reparacion = repararAgenda(limpios);
        if (reparacion.cambios.length) limpios.plan.agenda = reparacion.agenda;
      }
      return limpios;
    }
    if (crudo) preservarDanado(claveDe(id), crudo);
  } catch { preservarDanado(claveDe(id), crudo); /* datos corruptos: rescate en :danado */ }
  return vacio();
}

// --- Identidades estables de chat y avisos (P0-1 Fase 2) -----------------
// Cada mensaje del coach y cada aviso lleva un id materializado y persistido
// una sola vez: chat:v2:<huella> / aviso:v2:<huella>, con sufijo -dN solo
// para duplicados exactos. La huella es SHA-256 sobre la representación
// canónica (claves ordenadas, sin id, sin idHeredado y sin el campo volátil
// `leido` en avisos), sin truncar por profundidad y con fallo cerrado ante
// ciclos o elementos que no sean objetos. Un id ya materializado y único
// nunca se recalcula ni se renumera, aunque el contenido se edite después.
// Los ids heredados duplicados con contenido distinto se reidentifican
// ambos de forma determinista conservando el id anterior en `idHeredado`;
// ningún duplicado se descarta ni gana por orden de llegada.
// Estados de la puerta del usuario activo: 'pendiente' (aún preparando, no
// es un fallo), 'lista' (materializado y persistido) y 'bloqueada' (falló
// la preparación; se puede reintentar, nunca es un bloqueo permanente).
let identidadEstado = 'pendiente';
let identidadUid = null;
let identidadMotivo = '';
let identidadPersistiendo = 0;
let identidadAvisado = false;
let identidadCola = Promise.resolve();

const esIdMaterializado = (id, tipo) =>
  typeof id === 'string' && new RegExp(`^${tipo}:v2:[0-9a-f]{64}(-d[2-9]\\d*)?$`).test(id);

function canonIdentidad(v, tipo, vistos = new Set()) {
  if (v === null || typeof v === 'string' || typeof v === 'boolean') return JSON.stringify(v);
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) throw new Error('número no finito en un registro con identidad');
    return JSON.stringify(v);
  }
  if (Array.isArray(v)) {
    if (vistos.has(v)) throw new Error('ciclo en un registro con identidad');
    vistos.add(v);
    const salida = '[' + v.map(x => (x === undefined ? 'null' : canonIdentidad(x, tipo, vistos))).join(',') + ']';
    vistos.delete(v);
    return salida;
  }
  if (esObjetoPlano(v)) {
    if (vistos.has(v)) throw new Error('ciclo en un registro con identidad');
    vistos.add(v);
    const claves = Object.keys(v)
      .filter(k => k !== 'id' && k !== 'idHeredado' && !(tipo === 'aviso' && k === 'leido'))
      .filter(k => v[k] !== undefined)
      .sort();
    const salida = '{' + claves.map(k => JSON.stringify(k) + ':' + canonIdentidad(v[k], tipo, vistos)).join(',') + '}';
    vistos.delete(v);
    return salida;
  }
  throw new Error('valor no válido en un registro con identidad');
}

const listasIdentidad = datos => [['chat', datos?.coachChat], ['aviso', datos?.avisos]];

function todoMaterializado(datos) {
  return listasIdentidad(datos).every(([tipo, lista]) => {
    if (lista === undefined) return true;
    if (!Array.isArray(lista)) return false;
    const ids = new Set();
    return lista.every(e => esObjetoPlano(e) && esIdMaterializado(e.id, tipo)
      && !ids.has(e.id) && ids.add(e.id));
  });
}

// Normaliza una lista en memoria (sin persistir): la usan también la copia
// remota y la base de fusión antes de fusionar, para que ninguna estructura
// antigua o con duplicados contamine la fusión.
async function normalizarListaIds(lista, tipo) {
  if (lista === undefined) return lista;
  if (!Array.isArray(lista)) throw new Error(`la lista de ${tipo} no es una lista`);
  const registros = lista.map((e, i) => {
    if (!esObjetoPlano(e)) throw new Error(`un registro de ${tipo} no es un objeto`);
    return { e: { ...e }, i, canon: canonIdentidad(e, tipo) };
  });
  const cuentaId = new Map();
  for (const r of registros) {
    if (typeof r.e.id === 'string' && r.e.id) cuentaId.set(r.e.id, (cuentaId.get(r.e.id) || 0) + 1);
  }
  const ocupados = new Map(); // id -> canon del registro que lo ocupa
  const pendientes = [];
  for (const r of registros) {
    if (esIdMaterializado(r.e.id, tipo) && cuentaId.get(r.e.id) === 1) {
      ocupados.set(r.e.id, r.canon);
    } else pendientes.push(r);
  }
  // Orden canónico: el resultado no depende del orden de llegada ni del
  // idioma del dispositivo. Los duplicados exactos forman un multiconjunto
  // estable con sufijos -dN. Comparación por codepoints (determinista entre
  // dispositivos/locales), nunca localeCompare.
  const cmpTxt = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  pendientes.sort((a, b) => cmpTxt(a.canon, b.canon)
    || cmpTxt(String(a.e.idHeredado || a.e.id || ''), String(b.e.idHeredado || b.e.id || ''))
    || cmpTxt(String(a.e.leido ?? ''), String(b.e.leido ?? '')));
  for (const r of pendientes) {
    if (typeof r.e.id === 'string' && r.e.id && !r.e.idHeredado) r.e.idHeredado = r.e.id;
    let base = `${tipo}:v2:${await sha256Hex(r.canon)}`;
    let intento = 0;
    while (ocupados.has(base) && ocupados.get(base) !== r.canon) {
      // Colisión de huella con contenido distinto: segunda huella sobre el
      // contenido completo; nunca se fusiona por hash.
      intento++;
      base = `${tipo}:v2:${await sha256Hex(`colision:${intento}:${r.canon}`)}`;
    }
    let id = base;
    for (let n = 2; ocupados.has(id); n++) id = `${base}-d${n}`;
    r.e.id = id;
    ocupados.set(id, r.canon);
  }
  return registros.sort((a, b) => a.i - b.i).map(r => r.e);
}

async function normalizarIdsEstables(datos) {
  if (!esObjetoPlano(datos)) throw new Error('los datos no son un objeto');
  if (datos.coachChat !== undefined) datos.coachChat = await normalizarListaIds(datos.coachChat, 'chat');
  if (datos.avisos !== undefined) datos.avisos = await normalizarListaIds(datos.avisos, 'aviso');
  return datos;
}

function avisarBloqueoIdentidades(motivo) {
  if (identidadAvisado) return;
  identidadAvisado = true;
  try { toast(motivo, { ms: 9000 }); } catch { /* la interfaz aún no está lista */ }
}

// Escritura local cruda con verificación de lectura. Es la única vía que
// puede escribir mientras la puerta de identidades está cerrada, y solo la
// usa la propia preparación (identidadPersistiendo cuenta referencias para
// que preparaciones en paralelo no abran la puerta a cualquier llamante).
function guardarInterno(datos, uid) {
  try {
    const clave = claveDe(uid);
    const texto = JSON.stringify({ ...datos, actualizado: null });
    if (ultimoGuardado.clave === clave && ultimoGuardado.texto === texto
      && localStorage.getItem(clave) === ultimoGuardado.guardado) return true;
    datos.actualizado = new Date().toISOString();
    const guardado = JSON.stringify(datos);
    localStorage.setItem(clave, guardado);
    if (localStorage.getItem(clave) !== guardado) return false;
    ultimoGuardado = { clave, texto, guardado };
    return true;
  } catch { return false; }
}

// Materializa y persiste las identidades de un usuario. Serializada: dos
// preparaciones nunca corren a la vez. Si falla (sin crypto.subtle y algo
// sin materializar, ciclo, sin espacio…), la puerta queda 'bloqueada' con
// el motivo en claro y un nuevo intento puede recuperarla: un fallo
// transitorio no envenena la sesión. Sin crypto.subtle se continúa solo
// cuando todo ya está materializado y único; nunca se inventa un hash.
function prepararIdentidades(uid, datos, { forzar = false } = {}) {
  const tarea = async () => {
    // Pestaña antigua: si en disco ya hay una copia más nueva de este
    // usuario (otra pestaña guardó y esta no recibió o no procesó el
    // aviso «storage»: congelada, descartada o restaurada), no se pisa
    // con el estado viejo de memoria. Se adopta la de disco. Solo las
    // sustituciones intencionadas (importar, bajar de la nube) fuerzan.
    if (!forzar && datos === estado && uid === usuarios.activo
      && adoptarCopiaOtraPestana()) return true;
    const esActivo = uid === usuarios.activo;
    if (esActivo) { identidadEstado = 'pendiente'; identidadUid = uid; identidadMotivo = ''; }
    try {
      if (!globalThis.crypto?.subtle) {
        if (!todoMaterializado(datos)) {
          throw new Error('Este navegador no permite preparar las identidades de tus mensajes y avisos (falta el cifrado seguro). No se ha cambiado nada.');
        }
      } else {
        await normalizarIdsEstables(datos);
      }
      identidadPersistiendo++;
      let ok;
      try { ok = guardarInterno(datos, uid); } finally { identidadPersistiendo--; }
      if (!ok) throw new Error('No se ha podido guardar en este dispositivo. Revisa el espacio disponible y vuelve a intentarlo.');
      if (esActivo && uid === usuarios.activo) {
        identidadEstado = 'lista'; identidadMotivo = ''; identidadAvisado = false;
      }
      return true;
    } catch (e) {
      if (esActivo && uid === usuarios.activo) {
        identidadEstado = 'bloqueada';
        identidadMotivo = e?.message || 'No se han podido preparar las identidades de tus mensajes y avisos.';
        avisarBloqueoIdentidades(identidadMotivo);
      }
      return false;
    }
  };
  const resultado = identidadCola.then(tarea, tarea);
  identidadCola = resultado.then(() => {}, () => {});
  return resultado;
}

// Al cambiar de estado (otro usuario, importación, cuenta borrada) la
// puerta se cierra y se prepara el nuevo estado: nunca se hereda el
// 'lista' del usuario anterior.
function cerrarPuertaIdentidades(uid, datos, opciones) {
  identidadEstado = 'pendiente';
  identidadUid = uid;
  identidadMotivo = '';
  identidadAvisado = false;
  return prepararIdentidades(uid, datos, opciones);
}

// --- Pestaña antigua: no pisar lo anotado en otra, ni en disco ni en nube ---
// La escucha «storage» recarga esta pestaña cuando otra guarda, pero no
// basta: una pestaña congelada/descartada/restaurada puede no recibirla y
// al ocultarse o cerrarse su guardar() (pagehide/visibilitychange) escribía
// el estado viejo encima del nuevo con marca de ahora; como la base común
// de la nube vive en localStorage compartido, la subida siguiente veía
// remoto == base y subía ese estado viejo, borrando también la nube.
// Guarda: antes de escribir o subir, si la copia en disco de este usuario
// es más nueva que la de memoria, manda la de disco y esta pestaña la
// adopta (conservando su sesión/carrera en curso si no quedó ya guardada
// en el historial de la copia nueva). Distinto del seguro 2.108, que era
// un navegador vacío subiendo el vacío: aquí el estado viejo tiene datos.
function copiaMasNuevaEnDisco(crudo, actual) {
  if (!crudo) return null;
  let guardada = null;
  try { guardada = JSON.parse(crudo); } catch { return null; }
  if (!guardada || typeof guardada !== 'object' || Array.isArray(guardada)) return null;
  const tGuardada = Date.parse(guardada.actualizado || '') || 0;
  const tActual = Date.parse(actual?.actualizado || '') || 0;
  return tGuardada > tActual ? guardada : null;
}
function adoptarCopiaOtraPestana() {
  let crudo = null;
  try { crudo = localStorage.getItem(claveDe(usuarios.activo)); } catch { return false; }
  const nueva = copiaMasNuevaEnDisco(crudo, estado);
  if (!nueva) return false;
  const enCursoAqui = estado.enCurso;
  const carreraAqui = estado.carreraEnCurso;
  estado = cargar(usuarios.activo);
  const yaEnHistorial = s => Boolean(s?.id)
    && (estado.historial || []).some(h => h?.id === s.id);
  if (enCursoAqui && !yaEnHistorial(enCursoAqui)) estado.enCurso = enCursoAqui;
  if (carreraAqui) estado.carreraEnCurso = carreraAqui;
  sincronizarPropios();
  if (!todoMaterializado(estado)) cerrarPuertaIdentidades(usuarios.activo, estado);
  if (!ui.coachPensando) restaurarChatCoach();
  renderSeguro();
  toast('Se ha actualizado desde otra pestaña: se conserva lo anotado allí.', { ms: 7000 });
  return true;
}

// Escritura local deduplicada: si el estado no ha cambiado (y nadie ha
// sobrescrito la clave), no se vuelve a serializar ni a guardar. Así se
// evitan escrituras innecesarias durante entrenamientos y se reduce el riesgo
// de perder datos si el dispositivo se cierra a mitad de una operación.
// Con la puerta de identidades cerrada no se guarda el estado activo:
// 'pendiente' espera a que termine la preparación y 'bloqueada' reintenta
// la preparación en segundo plano, para recuperarse de fallos transitorios.
let ultimoGuardado = { clave: null, texto: null, guardado: null };
function guardar(datos = estado, uid = usuarios.activo, { forzar = false } = {}) {
  if (!forzar && datos === estado && uid === usuarios.activo
    && adoptarCopiaOtraPestana()) return false;
  // La puerta 'lista' solo vale si es del usuario activo: si es de otro
  // (ventana al cambiar de usuario), no se escribe y se prepara la suya.
  if (uid === usuarios.activo && identidadPersistiendo === 0
    && (identidadEstado !== 'lista' || identidadUid !== uid)) {
    if (identidadUid !== uid) {
      if (datos === estado) cerrarPuertaIdentidades(uid, estado);
    } else if (identidadEstado === 'bloqueada') {
      avisarBloqueoIdentidades(identidadMotivo);
      prepararIdentidades(uid, estado);
    }
    return false;
  }
  if (!guardarInterno(datos, uid)) {
    avisarBloqueoIdentidades('No se ha podido guardar en este dispositivo. Revisa el espacio disponible.');
    return false;
  }
  if (uid === usuarios.activo) programarGuardadoNube();
  return true;
}

const usuarioActual = () => usuarios.lista.find(u => u.id === usuarios.activo) || usuarios.lista[0];
const esImagenAvatar = a => /^(data:image\/|https?:\/\/|blob:)/i.test(String(a || ''));
const esIconoAvatar = a => /^ico:/.test(String(a || ''));
const esColorHex = c => /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(c || ''));
// perfiles.color es un entero (índice de la paleta). El color personalizado
// (#rrggbb) viaja en ese mismo entero con un desplazamiento por encima de
// cualquier índice, sin cambiar el esquema: 0x1000000 + 0xrrggbb. Un cliente
// antiguo lo lee como un índice más (otro color de la paleta, sin romperse)
// y al entrar se decodifica aquí de vuelta a #rrggbb.
const COLOR_NUBE_BASE = 0x1000000;
const colorParaNube = c => {
  if (!esColorHex(c)) return Number(c) || 0;
  let hex = String(c).slice(1);
  if (hex.length === 3) hex = [...hex].map(x => x + x).join('');
  return COLOR_NUBE_BASE + (parseInt(hex.slice(0, 6), 16) || 0);
};
const colorDesdeNube = c => (Number(c) >= COLOR_NUBE_BASE
  ? '#' + (Number(c) - COLOR_NUBE_BASE).toString(16).padStart(6, '0')
  : c);
// u.color solo puede ser un índice de la paleta o un color hexadecimal
// (#rgb / #rrggbb). Cualquier otra cosa (p. ej. un CSS importado como
// «red; background:url(…)») se descarta: nunca llega al style.
const colorValido = c => {
  if (esColorHex(c)) return String(c).toLowerCase();
  const n = typeof c === 'number' ? c : (/^\d+$/.test(String(c ?? '')) ? Number(c) : NaN);
  return Number.isInteger(n) && n >= 0 && n < 10000 ? n : 0;
};
const colorAvatar = c => {
  const v = colorValido(c);
  return typeof v === 'string' ? v : (COLORES[v % COLORES.length] || COLORES[0]);
};
// Validación de la identidad importada (copia de otro dispositivo):
// id seguro y único, nombre de texto acotado sin controles, avatar de
// las formas que la app sabe pintar y color índice/hex. Lo que no
// encaja se sustituye por un valor seguro, nunca se guarda tal cual.
const idImportadoValido = id => typeof id === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(id);
const nombreImportado = nombre => {
  const limpio = typeof nombre === 'string'
    ? nombre.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80)
    : '';
  return limpio || 'Usuario';
};
const avatarImportado = avatar => {
  const a = typeof avatar === 'string' ? avatar.trim() : '';
  if (/^ico:[a-z0-9-]+$/i.test(a) && ICONOS_AVATAR[a.slice(4)]) return a;
  if (/^data:image\/(?:png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(a) && a.length <= 2000000) return a;
  if (/^https:\/\/[^\s"'<>]+$/i.test(a) && a.length <= 2048) return a;
  // Formas con esquema o prefijo que no encajan arriba no se cuelan
  // como «emoji» corto (ico: desconocido, javascript:, data: raro…).
  if (/^(?:ico:|data:|https?:|javascript:)/i.test(a)) return '🙂';
  if (a && a.length <= 16 && !/[<>&"'`\\]/.test(a)) return a;
  return '🙂';
};
function sanearUsuariosImportados(entrada) {
  const listaEntrada = Array.isArray(entrada?.lista) ? entrada.lista : [];
  const usados = new Set();
  const mapa = new Map(); // id original (primera vez) -> id saneado
  const lista = [];
  for (const u of listaEntrada) {
    if (!u || typeof u !== 'object' || Array.isArray(u)) continue;
    let id = idImportadoValido(u.id) ? u.id : nuevoId();
    while (usados.has(id)) id = nuevoId();
    usados.add(id);
    if (typeof u.id === 'string' && !mapa.has(u.id)) mapa.set(u.id, id);
    lista.push({
      ...u, id,
      nombre: nombreImportado(u.nombre),
      avatar: avatarImportado(u.avatar),
      color: colorValido(u.color),
    });
  }
  const activo = mapa.get(entrada?.activo) || lista[0]?.id || null;
  return { usuarios: { activo, lista }, mapa };
}
// Contenido SVG de un icono de avatar ('ico:dumbbell') o cadena vacía.
const svgIconoAvatar = a => esIconoAvatar(a) ? (ICONOS_AVATAR[String(a).slice(4)] || '') : '';
const svgAvatar = inner => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const avatarHTML = (u, clase = '') => {
  const img = esImagenAvatar(u?.avatar);
  const ico = svgIconoAvatar(u?.avatar);
  const fondo = img ? 'var(--tarjeta2)' : colorAvatar(u?.color);
  const dentro = img ? `<img src="${esc(u.avatar)}" alt="" loading="lazy" decoding="async">`
    : ico ? svgAvatar(ico)
    : esc(u?.avatar || '🙂');
  return `<span class="avatar-u ${clase}${img ? ' foto' : ''}${ico ? ' ico' : ''}" style="background:${fondo}">${dentro}</span>`;
};

// El «dueño» es la cuenta marcada como administradora: es la única que ve la
// bandeja de ideas e incidencias. Si todavía no hay ninguna, la primera cuenta
// que se cree pasa a serlo.
const esDueno = u => Boolean(u?.admin);
const hayDueno = () => usuarios.lista.some(esDueno);
const soyDueno = () => esDueno(usuarioActual());
const dueno = () => usuarios.lista.find(esDueno) || null;

// --- Personas de prueba ---------------------------------------------------
// El dueño reparte códigos de invitación; cada cuenta de prueba tiene su propia
// fecha de fin. El dueño nunca se bloquea. La información beta vive en el
// registro del usuario (u.beta) y los códigos generados en estado.beta.
const esBeta = u => Boolean(u?.beta);
const betaCaducada = () => {
  const b = usuarioActual()?.beta;
  return Boolean(b?.expira) && estaCaducada(b.expira, hoy());
};
// ¿La cuenta activa tiene beta en vigor? (sin beta, o ya caducada, = no).
const betaActiva = () => {
  const b = usuarioActual()?.beta;
  return Boolean(b) && !(b.expira && estaCaducada(b.expira, hoy()));
};
const betaDeUsuario = u => u?.beta || null;
// Texto corto del estado beta de una cuenta (para listados).
function textoBeta(u) {
  const b = betaDeUsuario(u);
  if (!b) return '';
  if (!b.expira) return 'Acceso de prueba · sin límite';
  const d = diasRestantes(b.expira, hoy());
  if (d < 0) return `Acceso de prueba caducado el ${fmtDia(b.expira)}`;
  if (d === 0) return 'Acceso de prueba · termina hoy';
  return `Acceso de prueba · ${d} ${d === 1 ? 'día' : 'días'} restantes`;
}
const chipBeta = u => esBeta(u)
  ? `<span class="chip-mini ${betaDeUsuario(u)?.expira && diasRestantes(betaDeUsuario(u).expira, hoy()) < 0 ? 'alt' : 'oro'}">prueba</span>`
  : '';

// Con cuántos días de antelación se avisa de que la beta está a punto de acabar.
const DIAS_AVISO_BETA = 7;

// Aviso en la pantalla de inicio cuando a la cuenta de prueba le queda poco tiempo.
function avisoBeta() {
  const u = usuarioActual();
  if (!esBeta(u) || soyDueno()) return '';
  const b = betaDeUsuario(u);
  if (!b?.expira) return '';
  const d = diasRestantes(b.expira, hoy());
  if (d < 0 || d > DIAS_AVISO_BETA) return '';
  const cuando = d === 0 ? 'Hoy es tu último día' : d === 1 ? 'Te queda 1 día' : `Te quedan ${d} días`;
  return `<div class="alerta beta-aviso">
 <b>${ico('entrada')} Tu acceso de prueba termina pronto</b>
 <p>${cuando} de acceso (hasta el ${fmtDia(b.expira)}). Cuando acabe, la cuenta se bloqueará y podrás reactivarla con un código nuevo. Tus datos no se borran.</p>
 <div class="botones"><button class="btn sec" data-a="exportar">${ico('descargar')} Descargar mi copia</button></div>
 </div>`;
}

// Borrador del chat: se guarda SOLO en esta pestaña , nunca
// se sube a la nube. Así un fallo de red no pierde lo que se estaba escribiendo.
const CLAVE_BORRADOR_COACH = 'mientrenamiento:coach-borrador';
const claveBorradorCoach = () => `${CLAVE_BORRADOR_COACH}:${usuarios.activo || 'anon'}`;
function leerBorradorCoach() {
  try { return sessionStorage.getItem(claveBorradorCoach()) || ''; }
  catch { return ''; }
}
function guardarBorradorCoach(texto) {
  ui.coachBorrador = String(texto || '');
  try { sessionStorage.setItem(claveBorradorCoach(), ui.coachBorrador); } catch { /* modo privado */ }
}
// El historial viaja con el usuario (estado.coachChat). Se vuelve a enganchar
// a la interfaz en cada arranque, cambio de cuenta o sincronización: si no,
// los mensajes siguen guardados pero la vista muestra el saludo inicial.
function restaurarChatCoach() {
  ui.coachChat = Array.isArray(estado.coachChat) ? estado.coachChat : [];
  ui.coachPensando = false;
  ui.coachBorrador = leerBorradorCoach();
}

// Estado de interfaz que se reinicia al cambiar de usuario.
const UI_INICIAL = {
  semanaVista: null, mesVista: null, ejSel: null, fuerzaSel: null, filtro: '', q: '', listaSesion: false, cartaPrev: null,
  medidaEdit: null, pasoEdit: null, metricaMedida: 'peso', periodoMedida: 'todo', diaNutri: null,
  comidaSel: null, nutriCat: '', nutriQ: '', nutriFiltro: '', nutriVistaMacros: 'restante', soloPropios: false, soloTG: false, videoAbierto: null,
  verMaestro: false, recMetodo: null, incFiltro: 'nuevas', coachChat: [], coachPensando: false, coachBorrador: '',
  planFecha: null, planSemana: null, planBusca: '', planPregunta: '',
  recetaBusca: '', recetaCategoria: '', recetaFiltro: '', recetaSoloFavoritas: false, recetaSoloPropias: false,
  recetaDietas: [],
  recetaTipo: '', recetaIng: '', recetaKcalMax: '', recetaProtMin: '', recetaTiempoMax: '',
  recetaCategoriaActual: '',
  recetaRaciones: {}, // raciones elegidas por receta en la ficha
  // Ventanas «ver más» (2.58): se reinician al cambiar búsqueda o filtro.
  alimentosVisibles: PASO_VER_MAS.alimentos, recetasVisibles: PASO_VER_MAS.recetas,
  historialVisibles: PASO_VER_MAS.historial, fotosVisibles: PASO_VER_MAS.fotos,
  recetaModalVisibles: PASO_VER_MAS.recetas, prefVisibles: PASO_VER_MAS.recetas,
  menuCambiarVisibles: PASO_VER_MAS.recetas,
  recetaBorrador: null,
  alimentoDestino: 'diario', // diario | receta: a dónde va lo elegido en el buscador
  recetaCatalogoIntentado: {}, // recetas propias ya intentadas resolver con catálogos
  coachIgnorados: [], coachIAOk: null, coachHoja: null, coachOrigen: null,
  informeOffset: 0, informeNutriOffset: 0, informeNutriPeriodo: 'semanal',
  informeNutriDesde: '', informeNutriHasta: '',
  escanerResultado: null, escanerComida: 'comida', escanerNuevo: false, escanerManual: null,
  escanerCodigo: null, escanerIdentidad: null, escanerCandidatos: [], escanerSuplemento: null, menuSemilla: 0,
  cienciaCat: '', cienciaQ: '',
  ultimaEntrada: null, // gráfico de la comida recién añadida al diario
  propuestaPendiente: null, // propuesta inicial de la Parte 2, pendiente de aceptar
  contenidos: [], contenidosEstado: 'inicial', contenidoEdit: null,
  catalogos: { ejercicio: [], alimento: [], rutina: [] },
  catalogosEstado: 'inicial', catalogosError: '', adminEdit: null,
};

// Cambia de usuario. Sin `entrar`, la sesión queda bloqueada y se pide la contraseña.
async function cambiarUsuario(id, { entrar: entrarYa = false } = {}) {
  if (id === usuarios.activo) {
    if (!entrarYa) return true;
    const ok = identidadEstado === 'lista' && identidadUid === id
      ? true : await cerrarPuertaIdentidades(id, estado);
    desbloqueado = ok;
    if (!ok) toast(identidadMotivo, { ms: 9000 });
    return ok;
  }
  const destino = usuarios.lista.find(x => x.id === id);
  // La sesión de la nube es única. No se puede cambiar a otra cuenta de la nube
  // sin volver a entrar: se cierra la sesión actual SIN tocar datos ni marcas
  // pendientes (cada cuenta conserva los suyos) y se pide el acceso de la nueva.
  if (modoNube() && destino?.nube && usuarioNube()?.id !== id) {
    await cerrarNubeDelDispositivo();
    desbloqueado = false;
    usuarioLogin = null;
    ui.recMetodo = null;
    recuperacionProc.ok = false; recuperacionProc.codigo = null; recuperacionProc.usuario = null;
    ir('login');
    toast(`Entra con la cuenta de ${destino.nombre} para cambiar.`, { ms: 7000 });
    return false;
  }
  guardar();
  // La lectura correcta de la cuenta que se deja no vale para otra: al volver
  // a ella se releerá antes de permitir subidas (nunca se borra su marca).
  if (haySesionNube() && usuarioActual()?.nube) nubeLecturaOk.delete(usuarioActual().id);
  pararDescanso();
  usuarios.activo = id;
  guardarUsuarios();
  estado = cargar(id);
  const identidadesOk = await cerrarPuertaIdentidades(id, estado);
  desbloqueado = Boolean(entrarYa) && identidadesOk;
  usuarioLogin = id;
  recuperacionProc.ok = false; recuperacionProc.codigo = null; recuperacionProc.usuario = null;
  sincronizarPropios();
  Object.assign(ui, UI_INICIAL);
  // El historial de tu entrenador viaja con el usuario, no con la pestaña: se restaura
  // después de reiniciar la interfaz para que el reinicio no lo borre.
  restaurarChatCoach();
  cerrarModal();
  ir(estado.plan ? 'hoy' : 'bienvenida');
  if (!entrarYa) toast(`Usuario activo: ${usuarioActual().nombre}`);
  // Si se vuelve a la cuenta cuya sesión de nube sigue abierta, se relee antes
  // de permitir subidas: la lectura anterior era de otra cuenta.
  if (cuentaNubeActiva(id)) {
    sincronizarDatosNube().then(r => {
      if (r === 'bajado') { render(); toast('Datos actualizados desde la nube'); }
      else if (r === 'conflicto') toast('Hay un conflicto entre este dispositivo y la nube: revísalo en Perfil → Tus datos.', { ms: 9000 });
    });
  }
  return identidadesOk;
}

// Inicia sesión con un usuario cuya contraseña ya se ha comprobado.
async function entrarComo(id) {
  usuarioLogin = id;
  if (id !== usuarios.activo) return cambiarUsuario(id, { entrar: true });
  if (identidadEstado !== 'lista' || identidadUid !== id) {
    const ok = await cerrarPuertaIdentidades(id, estado);
    if (!ok) { desbloqueado = false; toast(identidadMotivo, { ms: 9000 }); return false; }
  }
  desbloqueado = true;
  // Recarga con el mismo usuario activo: el chat guardado también se recupera.
  restaurarChatCoach();
  recuperacionProc.ok = false; recuperacionProc.codigo = null; recuperacionProc.usuario = null; ui.recMetodo = null;
  ir(estado.plan ? 'hoy' : 'bienvenida');
  return true;
}

// =====================================================================
// Utilidades
// =====================================================================
const $ = sel => document.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const DIAS_CORTOS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const diaSemana = f => (deIso(f).getDay() + 6) % 7;
const fmtFecha = f => deIso(f).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtCorta = f => { const s = String(f || ''); const d = deIso(s.length > 10 ? iso(new Date(s)) : s); return Number.isNaN(d.getTime()) ? 'sin fecha' : d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' }); };
const fmtDia = f => { const s = String(f || ''); const d = deIso(s.length > 10 ? iso(new Date(s)) : s); return Number.isNaN(d.getTime()) ? 'sin fecha' : d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }); };
const fmtDec = v => Number(v).toLocaleString('es-ES', { maximumFractionDigits: 1 });
const fmtSeg = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const nombreEj = id => porId[id]?.nombre || id;
const objetivoTxt = p => p.tipo === 'tiempo' && p.repsMax != null ? `${p.repsMax} s` : (p.repsMin == null && p.repsMax == null ? '—' : (p.repsMin === p.repsMax || p.repsMax == null ? `${p.repsMin}` : `${p.repsMin}-${p.repsMax}`));
const musculosDe = ejs => [...new Set(ejs.map(e => porId[e.id]?.musculos[0]).filter(Boolean))];
const equipoTxt = e => (e.equipo || []).length ? e.equipo.map(q => EQUIPOS[q] || q).join(', ') : 'Sin material';

// Semana del ciclo para una fecha cualquiera.
function semanaDe(fecha = hoyIso()) {
  if (!estado.plan) return 1;
  const ini = estado.plan.base || lunes(estado.plan.inicio || estado.plan.creado.slice(0, 10));
  const n = Math.floor((deIso(lunes(fecha)) - deIso(ini)) / (7 * 864e5)) + 1;
  return Math.min(SEMANAS_CICLO, Math.max(1, n));
}

const agenda = () => estado.plan?.agenda || [];
const hoy = () => hoyIso();
function estadoCita(c) {
  if (c.estado === 'hecha') return 'hecha';
  if (c.estado === 'saltada') return 'saltada';
  return c.fecha < hoy() ? 'perdida' : 'pendiente';
}
const citasSemana = (lun = lunes(hoy())) => agenda().filter(c => lunes(c.fecha) === lun);
const proxima = () => proximaCita(agenda(), hoy()) || undefined;
const perdidasSemana = () => citasSemana().filter(c => estadoCita(c) === 'perdida');

// =====================================================================
// Coach: carga sugerida para cada serie
// =====================================================================
function ultimoRegistro(id) {
  for (let i = estado.historial.length - 1; i >= 0; i--) {
    const h = estado.historial[i];
    const e = h.ejercicios.find(x => x.id === id);
    if (e && e.series.length) return { ...e, valoracion: h.valoracion };
  }
  return null;
}

function sugerencia(item) {
  const ult = ultimoRegistro(item.id);
  if (!ult || item.tipo === 'tiempo') return null;
  // Fase K: la carga se sugiere desde las series de trabajo (normal/al
  // fallo); calentamiento y descendente no cuentan para la sugerencia.
  const normales = ult.series.filter(s => ['normal', 'fallo'].includes(tipoSerie(s)));
  const kgs = normales.map(s => s.kg).filter(k => k > 0);
  if (!kgs.length) {
    const todas = normales.every(s => s.reps >= item.repsMax);
    return { kg: 0, texto: todas ? 'Has superado el rango: ralentiza la bajada o pasa a una variante más difícil' : 'Intenta sumar una repetición por serie' };
  }
  const kg = Math.max(...kgs);
  const conKg = normales.filter(s => s.kg === kg);
  const superado = conKg.length >= Math.max(1, item.series - 1) && conKg.every(s => s.reps >= item.repsMax);
  const ej = porId[item.id];
  let inc = !ej?.compuesto ? 1 : ['sentadilla', 'bisagra'].includes(ej.patron) ? 5 : 2.5;
  if (item.fase?.descarga) return { kg: Math.round(kg * 0.9 * 2) / 2, texto: 'Semana de descarga: 90 % de tu última carga' };
  if (ult.valoracion === 'duro') return { kg, texto: 'La última sesión fue dura: mantén la carga' };
  if (superado) {
    if (ult.valoracion === 'facil') inc *= 2;
    return { kg: kg + inc, texto: `Completaste el rango: sube ${inc} kg` };
  }
  const flojas = normales.filter(s => s.reps < item.repsMin).length;
  if (flojas > normales.length / 2) return { kg: Math.round(kg * 0.95 * 2) / 2, texto: 'Te quedaste corto de repeticiones: baja un 5 %' };
  return { kg, texto: 'Repite la carga e intenta sumar repeticiones' };
}

// Objetivo de cada serie según el método de intensificación.
function seriesObjetivo(item) {
  const sug = sugerencia(item);
  const base = sug?.kg || 0;
  const n = item.series;
  const filas = [];
  for (let k = 0; k < n; k++) {
    let reps = item.repsMax, kg = base;
    if (item.metodo === 'piramide' && n > 1) {
      reps = Math.round(item.repsMax - (item.repsMax - item.repsMin) * k / (n - 1)) + (k === 0 ? 2 : 0);
      kg = base ? Math.round(base * (0.85 + 0.15 * k / (n - 1)) * 2) / 2 : 0;
    }
    filas.push({ objetivo: reps, kgSug: kg, kg: null, reps: null, hecho: false, tipo: 'normal' });
  }
  if (item.metodo === 'dropset') filas.push({ objetivo: 'fallo', kgSug: base ? Math.round(base * 0.75 * 2) / 2 : 0, kg: null, reps: null, hecho: false, drop: true, tipo: 'descendente' });
  if (item.metodo === 'tabata') return [{ objetivo: 8, kgSug: 0, kg: null, reps: null, hecho: false, tabata: true }];
  return filas;
}

// =====================================================================
// Navegación: cada parte es una página con su propia dirección (#seguimiento/historial…)
// =====================================================================
const ui = { ...UI_INICIAL };
restaurarChatCoach();

// [patrón de la dirección, página, pestaña de la barra inferior]
const RUTAS = [
  [/^(|hoy|inicio)$/, inicio, 'inicio'],
  [/^programa$/, programa, 'programa'],
  [/^programa\/sesiones$/, programaSesiones, 'programa'],
  [/^programa\/sesion\/(\d+)$/, programaSesion, 'programa'],
  [/^programa\/cita\/([\w-]+)(?:\/(hoy|semana))?$/, programaCita, 'programa'],
  [/^programa\/sesion\/(\d+)\/ciencia$/, programaSesionCiencia, 'programa'],
  [/^programa\/mias$/, programaMias, 'programa'],
  [/^programa\/mia\/(\d+)$/, programaMia, 'programa'],
  [/^programa\/mia\/(\d+)\/ciencia$/, programaMiaCiencia, 'programa'],
  [/^programa\/carta$/, programaCarta, 'programa'],
  [/^sesion$/, sesion, 'sesion'],
  [/^sesion\/ciencia$/, sesionCiencia, 'sesion'],
  [/^coach$/, coach, 'coach'],
  [/^ciencia$/, cienciaEnClaro, 'inicio'],
  [/^ciencia\/([\w-]+)$/, cienciaPieza, 'inicio'],
  [/^seguimiento$/, seguimiento, 'seguimiento'],
  [/^seguimiento\/actividad$/, segActividad, 'seguimiento'],
  [/^seguimiento\/recuperacion$/, segRecuperacion, 'seguimiento'],
  [/^seguimiento\/equilibrio$/, segEquilibrio, 'seguimiento'],
  [/^seguimiento\/medidas$/, segMedidas, 'seguimiento'],
  [/^seguimiento\/evolucion$/, segEvolucion, 'seguimiento'],
  [/^seguimiento\/pasos$/, segPasos, 'seguimiento'],
  [/^seguimiento\/nutricion$/, segNutricion, 'seguimiento'],
  [/^seguimiento\/rendimiento$/, segRendimiento, 'seguimiento'],
  [/^seguimiento\/progreso$/, segProgreso, 'seguimiento'],
  [/^seguimiento\/records$/, segRecords, 'seguimiento'],
  [/^seguimiento\/historial$/, segHistorial, 'seguimiento'],
  [/^seguimiento\/calculadora$/, () => segCalculadora('energia'), 'seguimiento'],
  [/^seguimiento\/calculadora\/nutricion$/, () => segCalculadora('nutricion'), 'seguimiento'],
  [/^seguimiento\/calculadora\/fuerza$/, () => segCalculadora('fuerza'), 'seguimiento'],
  [/^seguimiento\/logros$/, segLogros, 'seguimiento'],
  [/^seguimiento\/informe$/, segInforme, 'seguimiento'],
  [/^seguimiento\/fotos$/, segFotos, 'seguimiento'],
  [/^seguimiento\/objetivo$/, segObjetivo, 'seguimiento'],
  [/^historial\/(\d+)$/, historialDetalle, 'seguimiento'],
  [/^carrera$/, carrera, 'carrera'],
  [/^carrera\/nueva$/, carreraNueva, 'carrera'],
  [/^carrera\/plan$/, carreraPlan, 'carrera'],
  [/^carrera\/sesion\/([\w-]+)$/, carreraSesion, 'carrera'],
  [/^carrera\/entreno$/, carreraEntreno, 'carrera'],
  [/^carrera\/historial$/, carreraHistorial, 'carrera'],
  [/^carrera\/calculadora$/, carreraCalculadora, 'carrera'],
  [/^nutricion$/, nutricion, 'nutricion'],
  [/^nutricion\/diario$/, nutricion, 'nutricion'],
  [/^nutricion\/suplementos$/, nutricionSuplementos, 'nutricion'],
  [/^nutricion\/informe$/, nutricionInforme, 'nutricion'],
  [/^nutricion\/recetas$/, nutricionRecetas, 'nutricion'],
  [/^nutricion\/receta\/([\w-]+)$/, nutricionReceta, 'nutricion'],
  [/^nutricion\/hidratacion$/, nutricionAgua, 'nutricion'],
  [/^nutricion\/ia$/, nutricionIA, 'nutricion'],
  [/^nutricion\/objetivos$/, nutricionObjetivos, 'nutricion'],
  [/^nutricion\/adaptacion$/, nutricionAdaptacion, 'nutricion'],
  [/^nutricion\/menu$/, nutricionMenu, 'nutricion'],
  [/^nutricion\/planificador$/, nutricionPlanificador, 'nutricion'],
  [/^nutricion\/compra$/, nutricionCompra, 'nutricion'],
  [/^nutricion\/recetas\/nueva$/, nutricionRecetaForm, 'nutricion'],
  [/^nutricion\/receta\/([\w-]+)\/editar$/, nutricionRecetaForm, 'nutricion'],
  [/^nutricion\/escaner$/, nutricionEscaner, 'nutricion'],
  [/^nutricion\/foto-comida$/, nutricionFotoComida, 'nutricion'],
  [/^ejercicios$/, ejercicios, 'ejercicios'],
  [/^ejercicios\/nuevo$/, ejercicioNuevo, 'ejercicios'],
  [/^ejercicios\/mios$/, ejerciciosPropios, 'ejercicios'],
  [/^ejercicio\/([\w-]+)\/editar$/, ejercicioEditar, 'ejercicios'],
  [/^ejercicio\/([\w-]+)$/, ejercicioDetalle, 'ejercicios'],
  [/^ajustes$/, ajustes, 'ajustes'],
  [/^ajustes\/perfil$/, vistaPerfil, 'ajustes'],
  [/^ajustes\/recordatorios$/, ajRecordatorios, 'ajustes'],
  [/^ajustes\/seguridad$/, ajSeguridad, 'ajustes'],
  [/^ajustes\/datos$/, ajDatos, 'ajustes'],
  [/^ajustes\/acerca$/, ajAcerca, 'ajustes'],
  [/^ajustes\/versiones$/, ajVersiones, 'ajustes'],
  [/^ajustes\/idea$/, ajIdea, 'ajustes'],
  [/^ajustes\/incidencias$/, ajIncidencias, 'ajustes'],
  [/^ajustes\/beta$/, ajBeta, 'ajustes'],
  [/^ajustes\/contenidos$/, ajContenidos, 'ajustes'],
  [/^ajustes\/admin$/, () => ajAdmin('ejercicios'), 'ajustes'],
  [/^ajustes\/admin\/(ejercicios|alimentos|rutinas|usuarios)$/, ajAdmin, 'ajustes'],
  [/^ajustes\/avisos$/, ajAvisos, 'ajustes'],
  [/^ajustes\/salud$/, ajSalud, 'ajustes'],
  [/^ajustes\/conexiones$/, ajConexiones, 'ajustes'],
  [/^ajustes\/coach$/, ajCoach, 'ajustes'],
  [/^ajustes\/privacidad$/, ajPrivacidad, 'ajustes'],
  [/^privacidad$/, ajPrivacidad, 'ajustes'],
  [/^bienvenida$/, bienvenida, 'bienvenida'],
  [/^login$/, login, 'login'],
  [/^registro$/, registroNube, 'login'],
  [/^beta$/, betaCodigo, 'login'],
  [/^beta\/fin$/, betaFin, 'login'],
  [/^recuperar-clave$/, recuperarClaveNube, 'login'],
  [/^recuperar-clave\/nueva$/, nuevaClaveNube, 'login'],
  [/^recuperar$/, recuperar, 'recuperar'],
  [/^usuarios$/, gestorUsuarios, 'ajustes'],
  [/^usuarios\/nuevo$/, usuarioNuevo, 'ajustes'],
  [/^usuario\/([\w-]+)$/, usuarioEditar, 'ajustes'],
];

const ruta = () => decodeURIComponent(location.hash.slice(1)).replace(/^\/+|\/+$/g, '');
function ir(v) { if (ruta() === v) render(); else location.hash = v; }
window.addEventListener('hashchange', render);

// Atrás y adelante coherentes (2.76, petición de Daniel): la app lleva
// su propia pila espejo del historial del navegador. Volver usa
// history.back() y adelante history.forward(), así el botón de la
// cabecera, el atrás/adelante del móvil y el del navegador recorren la
// misma cadena sin bucles ni saltos a destinos fijos. El destino de
// «atrás» es la pantalla real de la que venías (el padre declarado
// solo manda en entrada directa, sin origen), con su nombre visible, y
// cada pantalla recuerda su posición de scroll para restaurarla en
// ambos sentidos. Cambiar de sección en la barra inferior es un paso
// más de la misma cadena, no la rompe.
const pilaNav = [];
let indiceNav = -1;
const posicionesNav = new Map();
let navActual = { ruta: null, origen: null, adelante: null, movimiento: 'nueva' };
// Pantallas transitorias o formularios: nunca son destino de «atrás»
// (volver a un formulario ya enviado o al acceso no aporta nada).
const esOrigenNavValido = r => Boolean(r)
  && !/^(login|registro|beta|beta\/fin|recuperar|recuperar-clave|recuperar-clave\/nueva|bienvenida)$/.test(r)
  && !/(^|\/)(nueva|nuevo|editar)$/.test(r);
// Nombre visible de cada pantalla para el control de vuelta: lo que
// Daniel lee en la app, nunca la ruta interna.
function nombreRutaNav(r) {
  const exactos = {
    '': 'Hoy', hoy: 'Hoy', inicio: 'Hoy', programa: 'Entrena',
    'programa/sesiones': 'Semana', 'programa/mias': 'Mis sesiones',
    'programa/carta': 'Sesión a la carta', sesion: 'Sesión',
    'sesion/ciencia': 'Sesión', coach: 'Tu coach', ciencia: 'Ciencia en claro',
    seguimiento: 'Evoluciona', 'seguimiento/historial': 'Historial',
    carrera: 'Running', 'carrera/plan': 'Plan de running',
    'carrera/historial': 'Historial', nutricion: 'Nutre',
    'nutricion/diario': 'Diario', 'nutricion/recetas': 'Recetas',
    'nutricion/menu': 'Plan', 'nutricion/planificador': 'Planificador',
    'nutricion/suplementos': 'Suplementos', ejercicios: 'Ejercicios',
    'ejercicios/mios': 'Mis ejercicios', ajustes: 'Perfil',
    'ajustes/conexiones': 'Conexiones', 'ajustes/perfil': 'Perfil',
    'ajustes/coach': 'Tu coach', usuarios: 'Usuarios',
  };
  if (exactos[r]) return exactos[r];
  const prefijos = [
    [/^programa\/(sesion|cita|mia)\//, 'Sesión'], [/^ciencia\//, 'Ciencia en claro'],
    [/^seguimiento\//, 'Evoluciona'], [/^historial\//, 'Historial'],
    [/^nutricion\/receta\//, 'Receta'], [/^nutricion\//, 'Nutre'],
    [/^ejercicio\//, 'Ejercicio'], [/^ajustes\/admin/, 'Administración'],
    [/^ajustes\//, 'Perfil'], [/^usuario\//, 'Usuarios'],
    [/^carrera\//, 'Running'],
  ];
  for (const [re, nombre] of prefijos) if (re.test(r)) return nombre;
  return 'Atrás';
}
function registrarRutaNav(r) {
  if (pilaNav[indiceNav] === r) {
    navActual = { ruta: r, origen: pilaNav[indiceNav - 1] || null, adelante: pilaNav[indiceNav + 1] || null, movimiento: 'misma' };
    return navActual;
  }
  let movimiento = 'nueva';
  if (pilaNav[indiceNav - 1] === r) { indiceNav--; movimiento = 'atras'; }
  else if (pilaNav[indiceNav + 1] === r) { indiceNav++; movimiento = 'adelante'; }
  else {
    // Paso nuevo (enlace, barra inferior, coach…): corta el «adelante»
    // que hubiera, igual que hace el historial del navegador.
    pilaNav.length = indiceNav + 1;
    pilaNav.push(r);
    indiceNav = pilaNav.length - 1;
  }
  navActual = { ruta: r, origen: pilaNav[indiceNav - 1] || null, adelante: pilaNav[indiceNav + 1] || null, movimiento };
  return navActual;
}
// Si la pantalla no existe (html null) y se redirige, ese paso no
// queda en la cadena: atrás no debe volver a un callejón.
function deshacerRegistroNav(r) {
  if (navActual.movimiento === 'nueva' && pilaNav[indiceNav] === r) {
    pilaNav.pop();
    indiceNav = pilaNav.length - 1;
    navActual = { ruta: pilaNav[indiceNav] || null, origen: pilaNav[indiceNav - 1] || null, adelante: null, movimiento: 'misma' };
  }
}
// Tocar el destino en el que ya estás (o al que el hash ya apunta tras un
// fallo) no dispara hashchange: sin esto el botón parece no funcionar.
document.addEventListener('click', ev => {
  const a = ev.target.closest?.('a[href^="#"]');
  if (!a) return;
  const destino = a.getAttribute('href').slice(1);
  if (destino && destino === ruta()) { ev.preventDefault(); render(); }
});

// Re-aceptación bloqueante: con cuenta abierta y aceptación de una versión
// anterior (o sin registro), no se usa la app hasta aceptar la vigente.
// Salidas sin callejón: leerla, descargar copia, cerrar sesión o borrar.
const debeReaceptar = () => desbloqueado && !esCuentaNueva() && necesitaReaceptacion(estado);
function pantallaReaceptar() {
  const c = consentimiento(estado);
  const sync = c ? c.finalidades.includes('sincronizacion') : Boolean(usuarioActual()?.nube);
  const ia = Boolean(c?.finalidades?.includes('analitica_ia'));
  const gh = Boolean(c?.finalidades?.includes('google_health'));
  return `<div class="login reaceptar">
    ${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
    <h1>Política de privacidad actualizada</h1>
    <p class="tenue">${c?.version ? `Aceptaste la versión ${esc(c.version)} y ahora está vigente la ${esc(POLITICA.version)}.` : `Para seguir usando DanTal tienes que aceptar la política de privacidad vigente (versión ${esc(POLITICA.version)}).`}</p>
    <div class="tarjeta" style="text-align:left">
      <h2>Qué cambia</h2>
      <ul>${POLITICA.cambios.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <label class="interruptor"><span><b>Sincronización en la nube</b><br><small class="tenue">Tus datos de salud en tu cuenta. Si la apagas, no se sube nada nuevo.</small></span>
        <input type="checkbox" id="reaceptaSync" ${sync ? 'checked' : ''}></label>
      <label class="interruptor"><span><b>Asistencia con IA</b><br><small class="tenue">Coach con IA e incidencias, solo cuando los usas. La foto de comida pide autorización cada vez.</small></span>
        <input type="checkbox" id="reaceptaIA" ${ia ? 'checked' : ''}></label>
      <label class="interruptor"><span><b>Google Health</b><br><small class="tenue">Solo si conectas tu cuenta de Google en Perfil → Conexiones. Sin conectar, no se lee nada.</small></span>
        <input type="checkbox" id="reaceptaGoogleHealth" ${gh ? 'checked' : ''}></label>
      <button class="btn" data-a="reaceptarPolitica">Aceptar</button>
      <button class="btn sec" data-a="verPolitica">Leer la política completa</button>
    </div>
    <p class="tenue">Si no la aceptas, no podrás seguir usando la app, pero sí salir con tus datos:</p>
    <div class="botones">
      <button class="btn sec" data-a="exportar">${ico('descargar')} Descargar mi copia</button>
      ${modoNube() ? '<button class="btn sec" data-a="cerrarSesion">Cerrar sesión</button>' : ''}
      <button class="btn rojo" data-a="borrarCuenta">Borrar mi cuenta y mis datos</button>
    </div>
  </div>`;
}

// Fase J (2.56): catálogos pesados fuera del arranque. Hoy pinta con el
// núcleo; al abrir la pantalla que los necesita se descargan una vez,
// quedan en la caché del service worker y la pantalla se re-renderiza
// con el contenido completo. Si no están descargados y no hay conexión,
// se avisa con honestidad en la propia pantalla.
function catalogosDeRuta(r) {
  const lista = [];
  if (/^(nutricion|coach)/.test(r) || r === 'ajustes/admin/alimentos') {
    lista.push({ cargar: cargarCatalogosAlimentos, listo: catalogosAlimentosListos, estado: estadoCatalogosAlimentos, mensaje: mensajeCatalogosSinDescargar });
  }
  if (/^(programa|sesion|ejercicios|ejercicio)/.test(r)) {
    lista.push({ cargar: cargarMediosLocales, listo: mediosLocalesListos, estado: estadoMediosLocales, mensaje: mensajeMediosSinDescargar });
  }
  return lista;
}
const intentoCatalogo = new Map(); // catálogo -> ruta del último intento
function asegurarCatalogos(r) {
  for (const c of catalogosDeRuta(r)) {
    if (c.listo() || c.estado() === 'cargando') continue;
    // Sin conexión no se reintenta en cada render (bucle): un intento
    // por llegada a la pantalla; al volver a entrar se prueba de nuevo.
    if (c.estado() === 'error' && intentoCatalogo.get(c.cargar) === r) continue;
    intentoCatalogo.set(c.cargar, r);
    c.cargar().then(ok => {
      // Solo re-renderizar si seguimos en una pantalla que lo usa y sin
      // pisar lo que la persona esté escribiendo en un campo.
      if (catalogosDeRuta(ruta()).length) renderSeguro();
    });
  }
}
function avisoCatalogosDiferidos(r) {
  return catalogosDeRuta(r)
    .filter(c => !c.listo())
    .map(c => c.estado() === 'error'
      ? `<p class="aviso" role="status">${esc(c.mensaje())}</p>`
      : '<p class="tenue centro" role="status">Descargando el catálogo completo…</p>')
    .join('');
}

// --- Render seguro y cambios de otra pestaña -------------------------
// Si otra pestaña guarda datos (evento «storage»), esta recarga el
// estado en memoria al momento, pero NO repinta mientras haya un
// diálogo abierto o el foco en un campo: repintar ahí perdería el
// formulario a medias, el diálogo y el foco. El repintado queda
// pendiente y se hace al cerrar el diálogo o salir del campo. La
// sesión en curso de ESTA pestaña se conserva (es donde se está
// entrenando) y el acceso desbloqueado no se toca.
let repintadoPendiente = false;
function interaccionEnCurso() {
  if (document.querySelector('dialog[open]')) return true;
  const activo = document.activeElement;
  return Boolean(activo && (/^(INPUT|TEXTAREA|SELECT)$/.test(activo.tagName)
    || activo.isContentEditable));
}
function renderSeguro() {
  if (interaccionEnCurso()) { repintadoPendiente = true; return false; }
  repintadoPendiente = false;
  render();
  return true;
}
const repintarSiPendiente = () => { if (repintadoPendiente) renderSeguro(); };
document.addEventListener('focusout', () => setTimeout(repintarSiPendiente, 0));
for (const idDialogo of ['modal', 'confirmar', 'descanso']) {
  document.getElementById(idDialogo)
    ?.addEventListener('close', () => setTimeout(repintarSiPendiente, 0));
}
window.addEventListener('storage', ev => {
  if (!ev.key) return; // clear() de otra pestaña: no se improvisa un estado
  if (ev.key === CLAVE_TEMA) { aplicarTema(); return; }
  if (ev.key === CLAVE_USUARIOS) {
    let nuevos = null;
    try { nuevos = JSON.parse(ev.newValue); } catch { nuevos = null; }
    if (!nuevos?.lista?.length) return;
    const activoAqui = usuarios.activo;
    usuarios = nuevos;
    // Esta pestaña sigue con su usuario si continúa existiendo: que
    // otra pestaña cambie de usuario no echa a nadie de su sesión.
    if (usuarios.lista.some(u => u.id === activoAqui)) usuarios.activo = activoAqui;
    else {
      estado = cargar();
      sincronizarPropios();
      if (!todoMaterializado(estado)) cerrarPuertaIdentidades(usuarios.activo, estado);
      restaurarChatCoach();
    }
    renderSeguro();
    return;
  }
  if (ev.key !== claveDe(usuarios.activo)) return;
  const enCursoAqui = estado.enCurso;
  const carreraAqui = estado.carreraEnCurso;
  estado = cargar(usuarios.activo);
  if (enCursoAqui) estado.enCurso = enCursoAqui;
  if (carreraAqui) estado.carreraEnCurso = carreraAqui;
  sincronizarPropios();
  // Sin re-preparar identidades si ya vienen materializadas: escribir
  // aquí rebotaría el evento entre pestañas sin fin.
  if (!todoMaterializado(estado)) cerrarPuertaIdentidades(usuarios.activo, estado);
  if (!ui.coachPensando) restaurarChatCoach();
  renderSeguro();
});

function render() {
  if (arrancandoNube) {
    document.body.dataset.vista = 'login';
    $('#vista').innerHTML = `<div class="login">
      ${isotipoCuadrado({ tam: 72, clase: 'login-logo' })}
      <h1>${esc(MARCA.nombre)}</h1>
      <p class="tenue">Un momento…</p>
    </div>`;
    $('.nav').hidden = true;
    return;
  }
  capturarRecuperacionNubeDesdeUrl();
  capturarRetornoGoogleHealth();
  if (debeReaceptar()) {
    document.body.dataset.vista = 'login';
    $('#vista').innerHTML = pantallaReaceptar();
    $('.nav').hidden = true;
    render.ultima = 'privacidad/reaceptar';
    return;
  }
  let r = ruta();
  if (estaBloqueado()) {
    // Con cuentas reales, estando fuera solo tienen sentido el acceso, registro y recuperación de clave.
    const permitidas = modoNube()
      ? /^(login|registro|recuperar-clave|recuperar-clave\/nueva|privacidad)$/
      : /^(login|recuperar|beta|beta\/fin|privacidad|usuarios|usuarios\/nuevo|usuario\/[\w-]+)$/;
    if (!permitidas.test(r)) r = 'login';
    if (!modoNube() && esCuentaNueva() && r === 'login') r = 'usuarios/nuevo';
  } else if (betaCaducada() && !soyDueno()) {
    // Solo una beta caducada debe renovarse con un código. Las cuentas
    // creadas con el registro normal abierto no tienen beta y entran directas.
    r = 'beta/fin';
  } else if (modoNube() && !soyDueno() && r === 'beta/fin') {
    // Una cuenta sin beta vencida no debe ver la pantalla de invitación beta.
    r = (!estado.plan || !estado.perfil) ? 'bienvenida' : 'hoy';
  } else if ((!estado.plan || !estado.perfil) && !/^usuario/.test(r)) {
    // Un registro bajado de la nube puede tener plan pero no perfil: se
    // ofrece el asistente en lugar de mostrar una página rota ni inventar datos.
    r = 'bienvenida';
  } else if (r === 'bienvenida') {
    r = 'hoy';
  }
  if (r === 'sesion' && !estado.enCurso) r = 'hoy';
  if (r === 'carrera/entreno' && !estado.carreraEnCurso) r = 'carrera';
  let entrada = RUTAS.find(([re]) => re.test(r));
  if (!entrada) { r = 'hoy'; entrada = RUTAS[0]; }
  // Fase H: al llegar a la pantalla de tu entrenador desde otra (estrella, Hoy,
  // Perfil…) se recuerda de dónde venías para ofrecer la vuelta clara.
  // Re-renderizar el propio coach no pisa ese origen.
  if (r === 'coach' && render.ultima && render.ultima !== 'coach') {
    ui.coachOrigen = render.ultima === '' ? 'hoy' : render.ultima;
  }
  const [re, pagina, tab] = entrada;
  // 2.76: antes de salir de la pantalla anterior se guarda su posición
  // y se registra el paso en la cadena atrás/adelante, para que la
  // cabecera sepa el origen real y el adelante real al pintarse.
  if (render.ultima && render.ultima !== r) {
    posicionesNav.set(render.ultima, window.scrollY || 0);
  }
  const nav = registrarRutaNav(r);
  // 2.64: si una pantalla falla al pintarse (p. ej. con datos recién
  // sincronizados), el hash ya cambió y sin esto la app se quedaba en la
  // pantalla anterior y el botón parecía muerto: volver a tocarlo no
  // dispara hashchange porque la ruta ya es esa. Se enseña el error, la
  // navegación sigue viva y se puede salir a Hoy o reintentar.
  let html;
  try {
    html = pagina(...r.match(re).slice(1));
  } catch (e) {
    console.error('[DanTal render]', r, e);
    html = `<header class="barra"><div class="barra-fila"><div class="barra-tit"><h1>Algo no se pudo mostrar</h1><p class="tenue">Tus datos están guardados; esta pantalla ha fallado al abrirse.</p></div></div></header>
      <div class="tarjeta"><p>Prueba de nuevo o vuelve a Hoy. Si se repite, díselo a tu coach o revisa la pantalla desde otro destino de la barra inferior.</p>
      <div class="botones"><button class="btn" data-a="ir" data-v="${r}">Reintentar</button><a class="btn sec" href="#hoy">Ir a Hoy</a></div></div>`;
  }
  if (html == null) { deshacerRegistroNav(r); ir('hoy'); return; } // p. ej. una sesión o ejercicio que ya no existe
  document.body.dataset.vista = tab;
  const v = $('#vista');
  v.innerHTML = avisoCatalogosDiferidos(r) + html;
  asegurarCatalogos(r);
  if (render.ultima !== r) {
    // Atrás/adelante restaura el punto exacto donde estabas en esa
    // pantalla; un paso nuevo empieza arriba, como siempre.
    const destinoScroll = (nav.movimiento === 'atras' || nav.movimiento === 'adelante')
      ? (posicionesNav.get(r) || 0) : 0;
    window.scrollTo(0, destinoScroll);
    v.classList.remove('entra'); void v.offsetWidth; v.classList.add('entra');
  }
  render.ultima = r;
  // Rediseño fase 1: la barra inferior tiene cuatro destinos (Hoy, Entrena,
  // Nutre, Evoluciona) y la estrella central. Cada pestaña interna antigua
  // se marca en su verbo; ajustes/perfil y coach no marcan ninguna.
  const seccionNav = {
    inicio: 'inicio', programa: 'entrena', carrera: 'entrena', ejercicios: 'entrena', sesion: 'entrena',
    nutricion: 'nutre', seguimiento: 'evoluciona',
  }[tab] || '';
  document.querySelectorAll('.nav a').forEach(a => {
    const activa = a.dataset.v === seccionNav;
    a.classList.toggle('activo', activa);
    if (activa) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  pintarBadges();
  $('.nav').hidden = !estado.plan || tab === 'sesion' || tab === 'bienvenida' || tab === 'login' || tab === 'recuperar' || r === 'carrera/entreno';
  // 2.65: cada gancho tras pintar va protegido; si una gráfica o un cálculo
  // falla con datos raros, la pantalla ya está pintada y el resto sigue vivo
  // (antes la excepción cortaba los ganchos siguientes y parecía muerta).
  const gancho = (nombre, fn) => { try { fn(); } catch (e) { console.error('[DanTal gancho]', nombre, e); } };
  gancho('coachFab', () => coachFab(tab));
  // Cabecera compacta: al bajar solo queda la fila del coach.
  gancho('cabecera', () => {
    const cab = $('#vista .barra'), fila = cab?.querySelector('.coach-fila');
    if (fila && ['hoy', 'programa', 'nutricion', 'seguimiento'].includes(r)) {
      cab.style.top = `calc(env(safe-area-inset-top) + 8px - ${fila.offsetTop}px)`;
    }
  });
  if ($('#grafica')) gancho('grafica', dibujarGrafica);
  if ($('#graficaFuerza')) gancho('graficaFuerza', dibujarGraficaFuerza);
  if ($('#graficaMedidas')) gancho('graficaMedidas', dibujarGraficaMedidas);
  if ($('#graficaEvolucion')) gancho('graficaEvolucion', dibujarGraficaEvolucion);
  if ($('#graficaPasos')) gancho('graficaPasos', dibujarGraficaPasos);
  if ($('#nutriResultados')) gancho('nutricion', actualizarNutricion);
  if ($('#formObjetivos')) gancho('objetivos', actualizarObjetivos);
  if ($('#calcEnergia') || $('#calcNutricion') || $('#calcFuerza')) gancho('calculadora', actualizarCalculadora);
  if ($('#formTomaEscaneo')) gancho('escaneo', actualizarVistaTomaEscaneo);
  if ($('#calcCarRes')) gancho('calcCarrera', actualizarCalcCarrera);
  const chat = $('#coachChat');
  if (chat) desplazarCoachAlInicio(chat);
  if (tab === 'sesion') gancho('crono', actualizarCrono);
  if (r === 'carrera/entreno') gancho('cronoCarrera', actualizarCronoCarrera);
  document.body.classList.toggle('sin-ayudas', estado.ajustes.ayudas === false);
  gancho('ayudas', () => { esconderAyuda(); aplicarAyudas(); });
  gancho('pantallaEncendida', pantallaEncendida);
  gancho('consejoAyudas', () => consejoAyudas(tab));
  gancho('conexion', actualizarIndicadorConexion);
  // 2.78: si el aviso de actualización esperaba por el entrenamiento,
  // al pintar ya sin sesión/running en curso reaparece solo.
  gancho('avisoActualizacion', revisarAvisoActualizacion);
}

// Insignia sobre el avatar de Hoy (antes sobre «Ajustes» en la barra
// inferior): junta lo que el dueño tiene pendiente de revisar con los
// avisos que este usuario todavía no ha leído. Esos avisos siguen
// accesibles desde Ajustes, a un toque del avatar.
function pintarBadges() {
  const avatar = document.querySelector('.avatar-btn');
  if (!avatar) return;
  const pendientes = soyDueno() ? contarPendientes() : 0;
  const sinLeer = pendientes + avisosSinLeer();
  let b = avatar.querySelector('.nav-badge');
  if (sinLeer) {
    if (!b) { b = document.createElement('i'); b.className = 'nav-badge'; avatar.appendChild(b); }
    b.textContent = sinLeer > 9 ? '9+' : String(sinLeer);
    avatar.setAttribute('aria-label', `Perfil y ajustes. ${sinLeer} aviso${sinLeer === 1 ? '' : 's'} sin leer`);
  } else if (b) b.remove();
}

// ---------- Piezas comunes de las páginas ----------
// 2.60: el acceso al coach vive en la cabecera fija, siempre visible al
// deslizar en cualquier pantalla (corrección de Daniel con captura de
// Nutre: la tarjeta dentro del scroll desaparecía). Es la misma hoja en
// contexto de la fase H (mismo historial y coachEnviar), con texto claro
// y a todo el ancho para tocarlo sin buscarlo. No aparece en la propia
// pantalla del coach ni en la de nutrición con IA (sinCoach), ni sin
// sesión desbloqueada con plan y perfil: en acceso, registro, bienvenida
// y con el aviso de política bloqueante no hay botón que salte el bloqueo.
function botonCoachFijo(sugerencia = '') {
  return `<button type="button" class="coach-fijo" data-a="coachHoja" data-q="${esc(sugerencia)}" aria-haspopup="dialog">
      <span class="coach-fijo-ic" aria-hidden="true">✦</span>
      <span class="coach-fijo-txt">Preguntar a tu coach</span>
      <span class="chev" aria-hidden="true">›</span>
    </button>`;
}
const coachFijoVisible = () => desbloqueado && Boolean(estado.plan && estado.perfil) && !debeReaceptar();
function pagina({ titulo, padre = null, sub = '', extra = '', cuerpo, sinCoach = false, coachSugerencia = '' }) {
  // Patrón único de vuelta (2.76, raíces incluidas en la 2.77): mismo
  // sitio y aspecto en toda la app. Bloque 2 (opción A de Daniel,
  // 2026-12-30): flechas circulares ‹/› sin texto visible en la misma
  // fila que el título; el destino va solo en aria-label. Si falta
  // una flecha se reserva su hueco (44 px) para que el título
  // centrado no salte entre atrás solo y atrás+adelante.
  // Si hay origen real en la cadena, el control recorre el historial
  // (history.back) para que atrás y adelante sean simétricos, también
  // en las pantallas raíz y de pestaña (Recetas, Hoy, Entrena…), que
  // no declaran padre y antes quedaban sin atrás aunque vinieras de
  // otra pantalla (captura de Daniel en Recetas, 2026-12-27). En
  // entrada directa sin origen enlaza al padre declarado si lo hay;
  // una raíz sin origen no inventa un atrás falso. Adelante solo
  // aparece cuando hay adelante real, con el mismo patrón visual.
  const enRutaActual = Boolean(navActual.ruta) && navActual.ruta === ruta();
  const origenReal = enRutaActual && esOrigenNavValido(navActual.origen) ? navActual.origen : null;
  const destinoAtras = origenReal || padre;
  const nombreAtras = destinoAtras ? nombreRutaNav(destinoAtras) : '';
  const adelanteReal = enRutaActual && esOrigenNavValido(navActual.adelante) ? navActual.adelante : null;
  const nombreAdelante = adelanteReal ? nombreRutaNav(adelanteReal) : '';
  const huecoNav = '<span class="atras-hueco" aria-hidden="true"></span>';
  const controlAtras = !destinoAtras ? huecoNav
    : origenReal
      ? `<button type="button" class="atras" data-a="navAtras" aria-label="Volver a ${esc(nombreAtras)}"><span aria-hidden="true">‹</span></button>`
      : `<a class="atras" href="#${esc(destinoAtras)}" aria-label="Volver a ${esc(nombreAtras)}"><span aria-hidden="true">‹</span></a>`;
  const controlAdelante = adelanteReal
    ? `<button type="button" class="atras adelante" data-a="navAdelante" aria-label="Adelante a ${esc(nombreAdelante)}"><span aria-hidden="true">›</span></button>`
    : huecoNav;
  // Cabecera simétrica (capturas de Daniel, 2026-12-31 00:14:
  // «No puedes estar una flecha arriba y otra en otra fila. O por
  // encima de las letras. Tiene que estar más simétrico»). Antes
  // el lado derecho agrupaba «En línea» + extra + adelante con
  // flex-wrap: en Hoy la flecha adelante caía a otra fila y en
  // Ciencia el título largo quedaba pisado. Ahora dos filas:
  // utilidad en los extremos («En línea» izquierda, extra/avatar
  // derecha, misma altura) y título entre flechas en una rejilla
  // 44px 1fr 44px, flechas siempre en la misma fila y a la misma
  // altura, título entero y centrado sin pisar ni ser pisado.
  return `<header class="barra ${destinoAtras || adelanteReal ? 'con-nav' : ''} ${destinoAtras ? 'con-atras' : ''} ${adelanteReal ? 'con-adelante' : ''}">
      <div class="barra-util">
        <span class="estado-conexion" id="estadoConexion" role="status" aria-live="polite">${textoIndicadorConexion()}</span>
        ${extra || '<span class="barra-util-hueco" aria-hidden="true"></span>'}
      </div>
      <div class="barra-fila">
        ${controlAtras}
        <div class="barra-tit"><h1>${titulo}</h1>${sub ? `<p class="tenue">${sub}</p>` : ''}</div>
        ${controlAdelante}
      </div>
      ${!sinCoach && coachFijoVisible() ? `<div class="coach-fila">${botonCoachFijo(coachSugerencia)}${globoIdea()}</div>` : ''}
    </header>
    ${cuerpo}
    ${sinCoach ? globoIdea() : ''}`;
}
const celda = (href, icono, titulo, sub = '', color = 'azul', valor = '') =>
  `<a class="celda" href="#${href}"><span class="ic ${color}">${icoDe(icono)}</span>
    <span class="celda-t"><b>${titulo}</b>${sub ? `<small>${sub}</small>` : ''}</span>
    ${valor !== '' ? `<span class="celda-v">${valor}</span>` : ''}<span class="chev">›</span></a>`;
const grupo = (titulo, html, clase = '') => `<section class="grupo ${clase}">${titulo ? `<h3>${titulo}</h3>` : ''}<div class="celdas">${html}</div></section>`;
const tile = (icono, valor, texto, color = 'azul') => `<div class="tile"><span class="ic ${color}">${icoDe(icono)}</span><b>${valor}</b><small>${texto}</small></div>`;
const fmtNum = n => Math.round(n).toLocaleString('es-ES');
const ICONO_PATRON = {
  sentadilla: 'pierna', bisagra: 'gluteo', zancada: 'caminar', empuje_h: 'musculo', empuje_v: 'subir', tiron_h: 'pesas', tiron_v: 'escalar',
  cuadriceps_aisl: 'pierna', femoral: 'pierna', gemelo: 'pasos', pecho_aisl: 'musculo', hombro_lat: 'musculo', hombro_front: 'musculo', hombro_post: 'objetivo',
  biceps: 'musculo', triceps: 'musculo', core: 'objetivo', metabolico: 'fuego', antebrazo: 'musculo', gluteos_aisl: 'gluteo',
};
// Miniatura real del ejercicio (2.45): siempre anatómica, el fotograma
// final de su propio GIF o su imagen anatómica propia; nunca fondo azul.
// El icono lineal del patrón queda solo para ejercicios propios sin medio.
const iconoReal = e => {
  const emoji = ICONO_PATRON[e?.patron] || 'pesas';
  const gif = urlGif(e?.id);
  const src = medioLocal(e?.id, 'fin') || gif;
  // Sin medio real correcto (ejercicio propio sin foto), icono del patrón:
  // nunca un dibujo esquemático ni la imagen de otro ejercicio.
  if (!src) return `<span class="ic azul">${icoDe(emoji)}</span>`;
  // Respaldo estático (inicio), nunca el -mov.webp animado rápido de la
  // tanda 2: una miniatura que falla no debe resucitar el fantasma.
  const ini = medioLocal(e?.id, 'ini');
  const fallback = ini && src !== ini ? esc(ini) : '';
  return `<span class="ic-foto" data-icono="${emoji}" data-fallback="${fallback}"><img class="ic-foto-img" src="${esc(src)}" alt="" loading="lazy" decoding="async"></span>`;
};

// Celda de lista con miniatura real en vez de icono.
const celdaReal = (href, e, titulo, sub = '', valor = '') =>
  `<a class="celda" href="#${href}">${iconoReal(e)}
    <span class="celda-t"><b>${titulo}</b>${sub ? `<small>${sub}</small>` : ''}</span>
    ${valor !== '' ? `<span class="celda-v">${valor}</span>` : ''}<span class="chev">›</span></a>`;

const vacioMsg = (icono, titulo, texto, boton = '') => `<div class="vacio"><div class="vacio-ic" aria-hidden="true">${icoDe(icono)}</div><h2>${titulo}</h2><p class="tenue">${texto}</p>${boton}</div>`;
const subnav = (items, actual) => `<nav class="subnav">${items.map(([h, t]) => `<a href="#${h}" class="${h === actual ? 'on' : ''}">${t}</a>`).join('')}</nav>`;
// Rediseño fase 2: Entrena es una sola sección con tres segmentos. Las
// rutas hash no cambian: Hoy es `programa`, Semana es `programa/sesiones`
// (ciclo, calendario y sesiones) y Ejercicios es la biblioteca existente.
// Running vive dentro de Semana; sus subrutas marcan ese segmento.
const SEGMENTOS_ENTRENA = [['programa', 'Hoy', 'hoy'], ['programa/sesiones', 'Semana', 'semana'], ['ejercicios', 'Ejercicios', 'ejercicios']];
const segmentosEntrena = actual => `<nav class="segmentos" aria-label="Entrena">${SEGMENTOS_ENTRENA.map(([h, t, k]) =>
  `<a href="#${h}" class="${k === actual ? 'on' : ''}"${k === actual ? ' aria-current="true"' : ''}>${t}</a>`).join('')}</nav>`;
const iconoLineal = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const ICONO_RUNNING = iconoLineal('<circle cx="14" cy="4.5" r="1.8"/><path d="M13 8l-2.5 3L13 14l1 4M10.5 11L7 13l-2 3M13 14l3 2 1 4M13 8l3 2 3 1"/>');
const ICONO_CALENDARIO = iconoLineal('<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>');
const ICONO_LISTA = iconoLineal('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>');
const ICONO_ESTRELLA = iconoLineal('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>');
const ICONO_RELOJ = iconoLineal('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>');
const ICONO_OBJETIVO = iconoLineal('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>');
const ICONO_GOTA = iconoLineal('<path d="M12 3.5c3 4.2 6 7.6 6 11a6 6 0 1 1-12 0c0-3.4 3-6.8 6-11z"/>');
const ICONO_CAMARA = iconoLineal('<rect x="3" y="7" width="18" height="13" rx="2.5"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.2-2.5h4.6L15.5 7"/>');
const ICONO_ESCANER = iconoLineal('<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M7 8v8M10.5 8v8M14 8v8M17 8v8"/>');
const ICONO_CALCULADORA = iconoLineal('<rect x="5.5" y="3" width="13" height="18" rx="2"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>');
const ICONO_CARRITO = iconoLineal('<circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2.2l2.3 11h10.3l1.7-8H6"/>');
const ICONO_GRAFICO = iconoLineal('<path d="M4 4v16h16"/><path d="M8 16v-5M12 16V8M16 16v-8"/>');
const ICONO_PASTILLA = iconoLineal('<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>');
// Rediseño fase 3: Nutre es una sola sección con cuatro segmentos. Las
// rutas hash no cambian: Diario es `nutricion`, Plan entra por el menú
// semanal (con accesos a planificador y compra) y Recetas es el catálogo
// existente. «Más» no tiene ruta propia: abre una hoja con sus destinos
// (suplementos, agua, objetivos, adaptación, informe, escáner, Cámara
// Mágica, coach y calculadoras), que siguen en sus rutas de siempre.
const SEGMENTOS_NUTRE = [['nutricion', 'Diario', 'diario'], ['nutricion/menu', 'Plan', 'plan'], ['nutricion/recetas', 'Recetas', 'recetas']];
const segmentosNutre = actual => `<nav class="segmentos cuatro" aria-label="Nutre">${SEGMENTOS_NUTRE.map(([h, t, k]) =>
  `<a href="#${h}" class="${k === actual ? 'on' : ''}"${k === actual ? ' aria-current="true"' : ''}>${t}</a>`).join('')}<button type="button" class="${actual === 'mas' ? 'on' : ''}" data-a="nutreMas" aria-haspopup="dialog"${actual === 'mas' ? ' aria-current="true"' : ''}>Más</button></nav>`;
const ACCESOS_PLAN_NUTRE = [['nutricion/menu', 'Menú semanal'], ['nutricion/planificador', 'Planificador'], ['nutricion/compra', 'Lista de la compra']];
const accesosPlanNutre = actual => `<nav class="subnav accesos-plan" aria-label="Plan de Nutre">${ACCESOS_PLAN_NUTRE.map(([h, t]) =>
  `<a href="#${h}" class="${h === actual ? 'on' : ''}"${h === actual ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <p class="tenue relato-plan">El <b>menú semanal</b> te propone recetas · el <b>planificador</b> es tu plan · la <b>lista de la compra</b> es una sola, la de tu plan.</p>`;
function nutreMas() {
  const opciones = [
    ['nutricion/suplementos', ICONO_PASTILLA, 'Suplementos', 'Catálogo y tomas del día'],
    ['nutricion/hidratacion', ICONO_GOTA, 'Agua', 'Hidratación del día'],
    ['nutricion/objetivos', ICONO_OBJETIVO, 'Objetivos', 'Gasto, proteína, hidratos, grasa, fibra y agua'],
    ['nutricion/adaptacion', ICONO_GRAFICO, 'Adaptación', 'Ajustes graduales con tus datos'],
    ['nutricion/informe', ICONO_LISTA, 'Informe', 'Tu periodo en cifras'],
    ['nutricion/escaner', ICONO_ESCANER, 'Escáner', 'Código de barras con confirmación'],
    ['nutricion/foto-comida', ICONO_CAMARA, 'Cámara mágica', 'Foto al plato y te estima las calorías'],
    ['nutricion/ia', ICONO_ESTRELLA, 'Coach de nutrición', 'Dudas de nutrición con tus registros'],
    ['seguimiento/calculadora/nutricion', ICONO_CALCULADORA, 'Calculadoras', 'Energía y nutrientes a mano'],
  ];
  modal(`<h2 class="registro-tit">Nutre · Más</h2>
    <div class="celdas registro-rapido">${opciones.map(([v, icono, titulo, sub]) => `
      <button class="celda" data-a="ir" data-v="${v}">
        <span class="ic azul">${icoDe(icono)}</span>
        <span class="celda-t"><b>${titulo}</b><small>${sub}</small></span>
        <span class="chev" aria-hidden="true">›</span>
      </button>`).join('')}
    </div>`);
  $('#modal .registro-rapido .celda')?.focus();
}

// Rediseño fase 4: Evoluciona es una sola sección con cuatro segmentos.
// Las rutas hash no cambian: Resumen es `seguimiento`, Fuerza entra por
// rendimiento, Cuerpo por peso y medidas e Historial por el historial de
// sesiones. Cada destino del antiguo menú de seguimiento queda alcanzable
// desde los accesos de su segmento; las calculadoras viven en su contexto
// (fuerza/energía en Fuerza, nutrición también en Nutre · Más) y la
// importación de salud se enlaza desde Cuerpo y desde Perfil · Conexiones.
const ICONO_TROFEO = iconoLineal('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4"/>');
const ICONO_BASCULA = iconoLineal('<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M9 8.5a3 3 0 0 1 6 0"/><path d="M12 8.5l1.6-1.6"/>');
const ICONO_PASOS = iconoLineal('<path d="M7 4.5c1.7 0 2.5 1.8 2.5 4S8.7 12 7 12 4.5 10.2 4.5 8.5 5.3 4.5 7 4.5z"/><path d="M16.5 11c1.7 0 2.5 1.8 2.5 4s-.8 3.5-2.5 3.5S14 16.7 14 15s.8-4 2.5-4z"/><path d="M6 15.5c1 0 1.8.8 1.8 1.8S7 19.5 6 19.5s-1.8-.8-1.8-2.2S5 15.5 6 15.5zM17.5 4.5c1 0 1.8.8 1.8 1.8s-.8 2.2-1.8 2.2-1.8-.8-1.8-2.2.8-1.8 1.8-1.8z"/>');
const ICONO_CORAZON = iconoLineal('<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/><path d="M6.5 12h3l1.5-3 2 5 1.5-2h3"/>');
const ICONO_CAMPANA = iconoLineal('<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>');
const ICONO_ESCUDO = iconoLineal('<path d="M12 3l7 2.5V11c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.5z"/><path d="M9 11.5l2 2 4-4.5"/>');
const ICONO_DATOS = iconoLineal('<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>');
const ICONO_SALIR = iconoLineal('<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 8l-4 4 4 4M6 12h11"/>');
const ICONO_PERSONA = iconoLineal('<circle cx="12" cy="8" r="3.8"/><path d="M5 20c1.2-3.2 3.8-4.8 7-4.8s5.8 1.6 7 4.8"/>');
const ICONO_TEMA = iconoLineal('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>');
const ICONO_AYUDA = iconoLineal('<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.3A2.6 2.6 0 0 1 12 7.5c1.4 0 2.5 1 2.5 2.2 0 1.7-2.5 2-2.5 3.8"/><path d="M12 17h.01"/>');
const SEGMENTOS_EVOLUCIONA = [['seguimiento', 'Resumen', 'resumen'], ['seguimiento/rendimiento', 'Fuerza', 'fuerza'], ['seguimiento/medidas', 'Cuerpo', 'cuerpo'], ['seguimiento/historial', 'Historial', 'historial']];
const segmentosEvoluciona = actual => `<nav class="segmentos cuatro" aria-label="Evoluciona">${SEGMENTOS_EVOLUCIONA.map(([h, t, k]) =>
  `<a href="#${h}" class="${k === actual ? 'on' : ''}"${k === actual ? ' aria-current="true"' : ''}>${t}</a>`).join('')}</nav>`;
const ACCESOS_EVOLUCIONA = {
  fuerza: [['seguimiento/rendimiento', 'Rendimiento'], ['seguimiento/progreso', 'Progreso'], ['seguimiento/records', 'Récords'], ['seguimiento/equilibrio', 'Equilibrio'], ['seguimiento/recuperacion', 'Recuperación'], ['seguimiento/calculadora', 'Calculadoras']],
  cuerpo: [['seguimiento/medidas', 'Peso y medidas'], ['seguimiento/evolucion', 'Evolución'], ['seguimiento/fotos', 'Fotos'], ['seguimiento/pasos', 'Actividad diaria'], ['seguimiento/objetivo', 'Meta corporal'], ['seguimiento/nutricion', 'Calorías y proteína'], ['seguimiento/calculadora/nutricion', 'Calculadoras'], ['ajustes/salud', 'Importar salud']],
  historial: [['seguimiento/historial', 'Sesiones'], ['seguimiento/actividad', 'Actividad'], ['carrera/historial', 'Running'], ['seguimiento/logros', 'Logros'], ['seguimiento/informe', 'Informe semanal']],
};
const accesosEvoluciona = (segmento, actual) => `<nav class="subnav accesos-evoluciona" aria-label="Evoluciona · ${segmento}">${(ACCESOS_EVOLUCIONA[segmento] || []).map(([h, t]) =>
  `<a href="#${h}" class="${h === actual ? 'on' : ''}"${h === actual ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const cabeceraEvoluciona = (segmento, actual) => segmentosEvoluciona(segmento) + (segmento === 'resumen' ? '' : accesosEvoluciona(segmento, actual));

// Conclusiones del Resumen: funciones puras sobre datos ya calculados.
// Sin datos suficientes devuelven un estado vacío honesto que invita a
// registrar; nunca un cero ni una tendencia inventada.
function conclusionFuerza({ sesiones = 0, record = null } = {}) {
  if (record) return { vacia: false, valor: `${record.nombre}: ${record.antes} → ${record.ahora} ${record.unidad}`, detalle: `Récord más reciente · ${record.fechaTxt}` };
  if (sesiones > 0) return { vacia: false, valor: `${sesiones} ${sesiones === 1 ? 'sesión registrada' : 'sesiones registradas'}`, detalle: 'Aún sin un récord nuevo: tu progreso por ejercicio está en Fuerza.' };
  return { vacia: true, valor: 'Sin sesiones todavía', detalle: 'Completa tu primera sesión y aquí verás tu fuerza.' };
}
function conclusionCuerpo({ cambioTxt = null, ultimo = null } = {}) {
  if (cambioTxt) return { vacia: false, valor: `Peso ${cambioTxt} en 4 semanas`, detalle: ultimo ? `Último registro: ${ultimo.valorTxt} · ${ultimo.fechaTxt}` : 'Tendencia con tus registros reales.' };
  if (ultimo) return { vacia: false, valor: `Peso: ${ultimo.valorTxt}`, detalle: `Registrado el ${ultimo.fechaTxt}. Con otro registro verás la tendencia.` };
  return { vacia: true, valor: 'Sin peso registrado', detalle: 'Registra tu peso y aquí verás tu tendencia corporal.' };
}
function conclusionConstancia({ hechas = 0, total = 0, rachaSem = 0, totalSesiones = 0 } = {}) {
  if (!totalSesiones) return { vacia: true, valor: 'Tu constancia empieza hoy', detalle: 'Tu primera sesión completada aparecerá aquí.' };
  const semana = total ? `${hechas} de ${total} sesiones esta semana` : `${totalSesiones} sesiones en total`;
  return { vacia: false, valor: semana, detalle: rachaSem ? `${rachaSem} ${rachaSem === 1 ? 'semana' : 'semanas'} de racha` : 'Sin racha activa: una sesión esta semana la arranca.' };
}

// =====================================================================
// Nutrición: objetivos, consumo del día y agua
// =====================================================================
const ceroMacros = () => ({ kcal: 0, prot: 0, carbs: 0, grasa: 0, fibra: 0, azucares: 0, saturada: 0, sal: 0, sodio: 0 });
// Copia solo los campos que la ficha declaró: los desconocidos no se inventan
// como ceros al guardar la entrada en el diario.
const CAMPOS_MACRO_OPCIONALES = ['fibra', 'azucares', 'saturada', 'sal', 'sodio'];
function macros100De(origen = {}) {
  const out = { kcal: origen.kcal, prot: origen.prot, carbs: origen.carbs, grasa: origen.grasa };
  for (const k of CAMPOS_MACRO_OPCIONALES) {
    if (k in origen && origen[k] != null) out[k] = origen[k];
  }
  return out;
}

// Referencias orientativas para adultos. Nunca son objetivos médicos y solo se
// comparan con valores que la etiqueta declaró de verdad.
const MICROS_REF = [
  { k: 'calcio', nombre: 'Calcio', uni: 'mg', ref: 800, color: 'var(--acento2)' },
  { k: 'hierro', nombre: 'Hierro', uni: 'mg', ref: 12, color: 'var(--naranja)' },
  { k: 'vitD', nombre: 'Vitamina D', uni: 'µg', ref: 15, color: 'var(--amarillo)' },
  { k: 'vitC', nombre: 'Vitamina C', uni: 'mg', ref: 80, color: 'var(--acento)' },
  { k: 'potasio', nombre: 'Potasio', uni: 'mg', ref: 2000, color: 'var(--violeta)' },
  { k: 'magnesio', nombre: 'Magnesio', uni: 'mg', ref: 375, color: 'var(--acento2)' },
  { k: 'fosforo', nombre: 'Fósforo', uni: 'mg', ref: 700, color: 'var(--amarillo)' },
  { k: 'zinc', nombre: 'Zinc', uni: 'mg', ref: 10, color: 'var(--naranja)' },
  { k: 'vitA', nombre: 'Vitamina A', uni: 'µg', ref: 800, color: 'var(--acento)' },
  { k: 'vitE', nombre: 'Vitamina E', uni: 'mg', ref: 12, color: 'var(--violeta)' },
  { k: 'vitB1', nombre: 'Vitamina B1', uni: 'mg', ref: 1.1, color: 'var(--acento2)' },
  { k: 'vitB2', nombre: 'Vitamina B2', uni: 'mg', ref: 1.2, color: 'var(--naranja)' },
  { k: 'vitB6', nombre: 'Vitamina B6', uni: 'mg', ref: 1.4, color: 'var(--amarillo)' },
  { k: 'vitB12', nombre: 'Vitamina B12', uni: 'µg', ref: 2.4, color: 'var(--acento)' },
  { k: 'folato', nombre: 'Folato', uni: 'µg', ref: 400, color: 'var(--violeta)' },
];
const ceroMicros = () => Object.fromEntries(MICROS_REF.map(m => [m.k, 0]));
// escalarMicros, microsDeAlimento y microsEntrada viven ahora en alimentos.js
// para que diario, informes y coach usen exactamente el mismo cálculo.

const esAporteDesconocido = en => clasificarAporte(en) === 'desconocido';
const esAporteParcial = en => clasificarAporte(en) === 'parcial';
const conDatoNutricional = en => !esAporteDesconocido(en);

function microsComida(entradas = []) {
  const partes = (entradas || []).filter(conDatoNutricional).map(microsEntrada);
  const presentes = CLAVES_MICROS.filter(k => partes.some(p => k in p));
  return Object.fromEntries(presentes.map(k => [k, partes.reduce((s, p) => s + (p[k] || 0), 0)]));
}

function microsDia(fecha = diaNutri()) {
  const dia = comidasDia(fecha);
  return microsComida(Object.keys(COMIDAS).flatMap(c => dia[c] || []));
}

function tarjetaMicros(micros) {
  const datos = MICROS_REF.filter(m => m.k in (micros || {}));
  return `<div class="tarjeta tarjeta-micros">
    <h2>${ico('probeta')} Vitaminas y minerales declarados</h2>
    ${datos.length
      ? datos.map(m => `<div class="micro-fila">
          <div class="fila"><span>${m.nombre}</span><b>${fmtDec(micros[m.k])} ${m.uni} <small>de ~${m.ref} ${m.uni}</small></b></div>
          ${barraMicro(micros[m.k], m.ref, m.color)}
        </div>`).join('')
      : '<p class="tenue">Todavía no hay minerales ni vitaminas declarados en tus registros. Al escanear un producto, DanTal muestra solo los que figuran en su etiqueta; nunca los inventa.</p>'}
    <p class="tenue">Referencias orientativas para adultos, no objetivos médicos. Los datos vienen de la ficha del producto; comprueba siempre la etiqueta.</p>
  </div>`;
}

// Ritmo semanal razonable para cada objetivo nutricional (kg/semana).
const RITMO_OBJETIVO = {
  perder: { esperado: -0.5, texto: 'perder grasa' },
  recomp: { esperado: -0.2, texto: 'recomponer' },
  mantener: { esperado: 0, texto: 'mantener tu peso' },
  ganar: { esperado: 0.25, texto: 'ganar músculo' },
};

// Ajuste suave del objetivo con datos reales. El peso manda; si no hay bastantes
// pesajes se usa lo registrado en el diario. Nunca saltos bruscos ni ayunos.
function calcularAdaptacion(n, { bmr, tdee, base, objetivo }) {
  const suelo = Math.max(1200, Math.round(bmr));
  const techo = Math.round(tdee * 1.25);
  const aplicar = kcal => Math.max(
    Math.max(suelo, base - 200),
    Math.min(Math.min(techo, base + 200), Math.round(kcal / 10) * 10),
  );
  const sinDatos = motivo => ({ base, kcal: base, ajuste: 0, motivo, senal: 'ninguna', detalle: 'Sin datos suficientes', suficiente: false });

  const puntos = valoresMedida('peso').filter(p => p.fecha >= sumarDias(hoy(), -28));
  const primero = puntos[0], ultimo = puntos[puntos.length - 1];
  const dias = primero && ultimo ? Math.round((deIso(ultimo.fecha) - deIso(primero.fecha)) / 86400000) : 0;
  if (puntos.length >= 2 && dias >= 10 && primero.v > 0 && ultimo.v > 0) {
    const ritmo = (ultimo.v - primero.v) / dias * 7;
    const esperado = RITMO_OBJETIVO[objetivo]?.esperado ?? 0;
    const dif = ritmo - esperado;
    const paso = Math.abs(dif) >= 0.3 ? 200 : Math.abs(dif) >= 0.1 ? 100 : 0;
    const kcal = aplicar(base - paso * Math.sign(dif));
    const ajuste = kcal - base;
    const ritmoTxt = `${ritmo >= 0 ? '+' : '−'}${Math.abs(ritmo).toFixed(2)} kg/semana`;
    let motivo;
    if (!ajuste) motivo = 'Tu peso evoluciona como cabe esperar para tu objetivo. Mantenemos el cálculo.';
    else if (ajuste > 0) motivo = `Tu peso se mueve más rápido de lo previsto (${ritmoTxt}). Subimos ${ajuste} kcal para conservar músculo.`;
    else motivo = `Tu peso se mueve más despacio de lo previsto (${ritmoTxt}). Bajamos ${Math.abs(ajuste)} kcal.`;
    return { base, kcal, ajuste, motivo, senal: 'peso', detalle: `${puntos.length} pesajes · ${dias} días · ${ritmoTxt}`, suficiente: true };
  }

  const corte = sumarDias(hoy(), -14);
  const fechas = Object.keys(estado.comidas || {}).filter(f =>
    f >= corte && f <= hoy() && Object.values(estado.comidas[f] || {}).some(v => Array.isArray(v) && v.length));
  const ingestas = fechas.map(f => macrosDia(f).kcal).filter(k => k > 0);
  if (ingestas.length >= 5) {
    const media = Math.round(ingestas.reduce((a, b) => a + b, 0) / ingestas.length);
    const dif = media - base;
    const paso = Math.abs(dif) >= 400 ? 200 : Math.abs(dif) >= 200 ? 100 : 0;
    const kcal = aplicar(base + paso * Math.sign(dif));
    const ajuste = kcal - base;
    let motivo;
    if (!ajuste) motivo = 'Tus registros encajan con el cálculo. Mantenemos el objetivo.';
    else if (ajuste > 0) motivo = `Registras de media ${fmtNum(media)} kcal al día, por encima del cálculo. Subimos ${ajuste} kcal para acercarnos a lo que comes de verdad.`;
    else motivo = `Registras de media ${fmtNum(media)} kcal al día, por debajo del cálculo. Bajamos ${Math.abs(ajuste)} kcal para que el objetivo sea realista.`;
    return { base, kcal, ajuste, motivo, senal: 'diario', detalle: `${ingestas.length} días registrados · media ${fmtNum(media)} kcal`, suficiente: true };
  }
  return sinDatos('Necesito dos pesajes con 10 días de diferencia o cinco días de comidas registradas para ajustar. Mientras tanto usamos el cálculo base.');
}

// Gasto energético y reparto AUTOMÁTICO a partir del perfil nutricional.
// Es la base única: metasNutricion() añade encima lo que la persona haya
// aceptado o fijado manualmente, sin duplicar el cálculo.
function metasAutoNutricion(n = estado.nutricion) {
  const ult = ultimoPeso();
  const peso = Number(n?.peso) || Number(ult?.v) || 0;
  const cm = Number(n?.altura) || 0;
  const edad = Number(n?.edad) || 0;
  if (!peso || !cm || !edad) return null;
  if (n?.sexo !== 'hombre' && n?.sexo !== 'mujer') return null;
  const act = ACTIVIDADES[n.actividad];
  if (!act) return null;
  const obj = OBJETIVOS_NUTRI[n.objetivo] || OBJETIVOS_NUTRI.mantener;
  const bmr = 10 * peso + 6.25 * cm - 5 * edad + (n.sexo === 'mujer' ? -161 : 5);
  const tdee = bmr * act.factor;
  const base = Math.round(tdee * (1 + obj.factor));
  if (!Number.isFinite(base) || base <= 0) return null;
  const adapt = calcularAdaptacion(n, { bmr, tdee, base, objetivo: n?.objetivo });
  const manual = Number(n?.kcalManual);
  const usaManual = Number.isFinite(manual) && manual > 0;
  const adaptativo = n?.adaptativo !== false;
  // Suelo único de seguridad: nunca por debajo de 1200 kcal ni de la
  // tasa metabólica basal, venga el número de manual, adaptativo o base.
  const sueloKcal = Math.max(1200, Math.round(bmr));
  const kcal = Math.max(sueloKcal, usaManual
    ? Math.min(Math.round(tdee * 1.4), Math.round(manual))
    : adaptativo ? adapt.kcal : base);
  const modo = usaManual ? 'manual' : adaptativo ? 'adaptativo' : 'base';
  const protMin = Math.round(peso * obj.prot[0]);
  const protMax = Math.round(peso * obj.prot[1]);
  const protG = Math.round((protMin + protMax) / 2);
  const grasaG = Math.round(kcal * 0.25 / 9);
  const carbsG = Math.max(0, Math.round((kcal - protG * 4 - grasaG * 9) / 4));
  const fibraG = Math.round(kcal * 14 / 1000);
  const aguaMl = Math.round((peso * 0.035 + 0.5) * 1000);
  const imc = peso / Math.pow(cm / 100, 2);
  return { peso, cm, edad, bmr, tdee, kcal, kcalBase: base, sueloKcal, ajuste: kcal - base, modo, adaptativo, adapt, protMin, protMax, protG, grasaG, carbsG, fibraG, aguaMl, imc, act, obj };
}

// Pasa los objetivos guardados dentro de estado.nutricion al motor puro.
// El kcalManual histórico sigue siendo válido para perfiles anteriores.
function objetivosGuardados(n = estado.nutricion, sueloKcal = 1200) {
  const suelo = Math.max(1200, Math.round(Number(sueloKcal) || 0));
  const salida = {};
  const o = n?.objetivos;
  CAMPOS_META.forEach(campo => {
    const origen = o?.origen?.[campo];
    if ((origen === 'manual' || origen === 'aceptado') && o?.valores?.[campo] != null) {
      // Un objetivo guardado antiguo por debajo del suelo se eleva al
      // suelo al aplicarlo (el dato guardado no se reescribe aquí).
      const valor = campo === 'kcal' && Number.isFinite(Number(o.valores[campo]))
        ? Math.max(suelo, Number(o.valores[campo])) : o.valores[campo];
      salida[campo] = { valor, origen };
    }
  });
  const manual = numero(n?.kcalManual, { min: 1, max: 6000 });
  if (manual.ok && !salida.kcal) {
    salida.kcal = { valor: Math.max(suelo, manual.valor), origen: 'manual' };
  }
  return salida;
}

// ---- Objetivos por tipo de día (fase K) ----
// El tipo de día sale de datos reales: social si la persona lo marca para
// esa fecha; entrenamiento si hay sesión en la agenda o en el historial
// ese día; si no, descanso. El ajuste (kcal que suma o resta) lo elige la
// persona en Objetivos y viene desactivado: sin activarlo, nada cambia.
const TIPOS_DIA = { entrenamiento: 'Día de entrenamiento', descanso: 'Día de descanso', social: 'Día social' };
function objetivosDiaDe(n = estado.nutricion) {
  const o = n?.objetivosDia || {};
  const num = v => Number.isFinite(Number(v)) ? Math.max(-1000, Math.min(1000, Math.round(Number(v)))) : 0;
  return { activo: !!o.activo, entrenamiento: num(o.entrenamiento), descanso: num(o.descanso), social: num(o.social) };
}
function tipoDia(fecha = hoy()) {
  if ((estado.nutricion?.diasSociales || []).includes(fecha)) return 'social';
  if (agenda().some(c => c.fecha === fecha)) return 'entrenamiento';
  if ((estado.historial || []).some(h => String(h.fecha || '').slice(0, 10) === fecha)) return 'entrenamiento';
  return 'descanso';
}
function ajusteDia(n, fecha) {
  const o = objetivosDiaDe(n);
  if (!o.activo) return { tipo: tipoDia(fecha), ajuste: 0, activo: false };
  const tipo = tipoDia(fecha);
  return { tipo, ajuste: o[tipo] || 0, activo: true };
}

// Punto de integración: conserva la firma y el papel de metasNutricion().
// Toda la app sigue leyendo aquí los objetivos activos. `fecha` decide el
// tipo de día (por defecto hoy); el ajuste se suma a las kcal y se
// recalculan los hidratos manteniendo proteína y grasa.
function metasNutricion(n = estado.nutricion, fecha = hoy()) {
  const auto = metasAutoNutricion(n);
  if (!auto) return null;
  const aplicadas = aplicarObjetivosNutricion({
    auto: {
      kcal: auto.kcal, protG: auto.protG, grasaG: auto.grasaG,
      carbsG: auto.carbsG, fibraG: auto.fibraG, aguaMl: auto.aguaMl,
    },
    overrides: objetivosGuardados(n, auto.sueloKcal),
    grasaPct: n?.objetivos?.grasaPct ?? 25,
  });
  if (!aplicadas.ok) return null;
  const dia = ajusteDia(n, fecha);
  // El suelo manda también tras el ajuste por tipo de día: un día de
  // descanso no puede bajar el objetivo de max(1200, TMB).
  const kcalSinSuelo = aplicadas.valores.kcal + dia.ajuste;
  const kcalDia = Math.max(auto.sueloKcal, kcalSinSuelo);
  const carbsDia = (dia.ajuste || kcalDia !== aplicadas.valores.kcal)
    ? Math.max(0, Math.round((kcalDia - aplicadas.valores.protG * 4 - aplicadas.valores.grasaG * 9) / 4))
    : aplicadas.valores.carbsG;
  return {
    ...auto,
    tipoDia: dia.tipo, ajusteDia: dia.ajuste, objetivosDiaActivos: dia.activo,
    kcal: kcalDia,
    protG: aplicadas.valores.protG,
    grasaG: aplicadas.valores.grasaG,
    carbsG: carbsDia,
    fibraG: aplicadas.valores.fibraG,
    aguaMl: aplicadas.valores.aguaMl,
    ajuste: aplicadas.valores.kcal - auto.kcalBase,
    modo: aplicadas.origen.kcal === 'manual' ? 'manual' : auto.modo,
    objetivos: aplicadas,
    auto: {
      kcal: auto.kcal, protG: auto.protG, grasaG: auto.grasaG,
      carbsG: auto.carbsG, fibraG: auto.fibraG, aguaMl: auto.aguaMl,
    },
  };
}

// ---------------------------------------------------------------------
// FASE 9 · PARTE 4 — adaptación inteligente sobre los datos que ya tiene
// la app. Solo lee; las decisiones se escriben en estado.nutricion.adaptacion.
// ---------------------------------------------------------------------
function adaptacionEstado() {
  return normalizarAdaptacion(estado.nutricion?.adaptacion);
}
function guardarAdaptacion(ad) {
  estado.nutricion = estado.nutricion || { ...NUTRICION_DEF };
  estado.nutricion.adaptacion = normalizarAdaptacion(ad);
  guardar();
}
function resumenEvolucionAdaptacion() {
  return resumenEvolucion(medidasDe(), {
    hoy: hoy(), campos: Object.keys(MEDIDAS_CAMPOS), semanas: 4,
  });
}

// Contexto real: días con registros, nunca días ausentes contados como cero.
function contextoAdaptacion(resumen) {
  const hoyIsoDia = hoy();
  const corteComidas = sumarDias(hoyIsoDia, -14);
  const ingestas = Object.keys(estado.comidas || {})
    .filter(f => f >= corteComidas && f <= hoyIsoDia)
    .map(f => ({ fecha: f, ...macrosDia(f) }))
    .filter(d => Number(d.kcal) > 0);
  const corteActividad = sumarDias(hoyIsoDia, -28);
  const actividad = (estado.actividad || [])
    .filter(a => a && a.fecha >= corteActividad && a.fecha <= hoyIsoDia && a.pasos != null);
  const historial = (estado.historial || []).filter(h => String(h?.fecha || '').slice(0, 10) >= corteActividad);
  const citas = (estado.plan?.agenda || []).filter(c => c?.fecha >= corteActividad && c.fecha <= hoyIsoDia);
  const marcas = [
    estado.plan?.creado ? String(estado.plan.creado).slice(0, 10) : null,
    estado.nutricion?.objetivos?.aceptadoEn || null,
  ].filter(Boolean).sort();
  const puntos = resumen?.peso?.puntos || [];
  const comp = resumen?.comparaciones?.peso;
  const tend = resumen?.peso?.tendencia;
  // Comparación de periodos en sentido opuesto a la tendencia = señal dudosa.
  const registrosContradictorios = comp?.suficiente && comp.deltaMedia != null
    && tend?.disponible && Math.abs(comp.deltaMedia) >= 0.2
    && Math.sign(comp.deltaMedia) !== Math.sign(tend.porSemana || 0) ? 1 : 0;
  return {
    hoy: hoyIsoDia,
    ingestas,
    actividad,
    sesionesReales: historial.length,
    sesionesProgramadas: citas.length,
    perfilCambioEn: marcas.pop() || null,
    anomalias: (medidasDe() || []).filter(m => Array.isArray(m?.anomalias) && m.anomalias.length).length,
    huecos: conHuecos(puntos, { periodo: 'todo', maxDias: 10 }).filter(p => p.hueco).length,
    registrosContradictorios,
  };
}

function generarAnalisisAdaptacion() {
  const resumen = resumenEvolucionAdaptacion();
  const contextoReal = contextoAdaptacion(resumen);
  return {
    resumen,
    contexto: contextoReal,
    analisis: analizarEvolucion(resumen, contextoReal),
  };
}

function generarPropuestaAdaptacion() {
  const n = estado.nutricion || {};
  const m = metasNutricion(n);
  if (!m) {
    return { ok: false, motivo: 'Faltan datos del perfil (sexo, edad, altura, peso o actividad). Sin declararlos no se calcula ninguna propuesta.' };
  }
  const manual = CAMPOS_META.some(c => (m.objetivos?.origen?.[c] === 'manual')
    || (c === 'kcal' && Number(n.kcalManual) > 0 && !m.objetivos?.origen?.kcal));
  if (manual) {
    return { ok: false, motivo: 'Tienes objetivos fijados a mano. DanTal no los sobrescribe: edítalos tú si quieres cambiarlos.' };
  }
  const { resumen, analisis } = generarAnalisisAdaptacion();
  const ad = adaptacionEstado();
  ad.ultimoAnalisis = { ...analisis, generado: hoy() };
  if (!analisis.suficiente) {
    guardarAdaptacion(ad);
    return { ok: false, motivo: 'No hay datos suficientes y fiables para proponer un cambio. No se genera ninguna propuesta ficticia.', analisis };
  }
  const ajuste = calcularAdaptacion(n, {
    bmr: m.bmr, tdee: m.tdee, base: m.kcalBase, objetivo: n.objetivo,
  });
  const grasaPct = n.objetivos?.grasaPct ?? 25;
  const propuestaAuto = propuestaNutricionInicial({
    sexo: n.sexo, edad: m.edad, altura: m.cm, peso: m.peso,
    factorActividad: m.act.factor, objetivoFactor: m.obj.factor,
    kcalManual: null, kcalObjetivo: ajuste.kcal,
    protG: m.protG, grasaPct,
  });
  const actual = m.objetivos?.valores
    ? { valores: m.objetivos.valores, origen: m.objetivos.origen || {} }
    : {
      valores: {
        kcal: m.kcal, protG: m.protG, grasaG: m.grasaG,
        carbsG: m.carbsG, fibraG: m.fibraG, aguaMl: m.aguaMl,
      },
      origen: {},
    };
  const propuesta = crearPropuesta({
    analisis, actual, ajuste, propuestaAuto, grasaPct, hoy: hoy(),
  });
  if (!propuesta) {
    guardarAdaptacion(ad);
    return {
      ok: false,
      motivo: ajuste.suficiente
        ? 'El ajuste calculado no supone un cambio real de objetivos. No se crea una propuesta vacía.'
        : ajuste.motivo,
      analisis,
    };
  }
  const duplicada = ad.historial.find(p => p?.huella === propuesta.huella);
  if (duplicada) {
    guardarAdaptacion(ad);
    return { ok: false, motivo: 'Ya existe una propuesta igual para este periodo y estos datos. No se duplica.', propuesta: duplicada, analisis };
  }
  ad.historial.push(propuesta);
  guardarAdaptacion(ad);
  return { ok: true, propuesta, analisis, resumen };
}

function decidirAdaptacion(id, decision) {
  if (!DECISIONES.includes(decision)) return;
  const ad = adaptacionEstado();
  const p = ad.historial.find(x => x?.id === id);
  if (!p) { toast('No se ha encontrado esa propuesta.'); return; }
  if (p.decision && p.decision !== 'pospuesta') {
    toast('Esa propuesta ya tiene una decisión definitiva.');
    return;
  }
  const dia = hoy();
  const extra = {
    motivo: p.motivo,
    objetivosAnteriores: p.objetivosAnteriores || {},
    objetivosPropuestos: p.objetivosRecomendados || {},
    periodo: p.periodo,
    situacion: p.situacion,
  };
  const r = decidir(ad.historial, id, decision, dia, extra);
  if (!r.actualizada) { toast('La decisión ya estaba registrada.'); return; }
  ad.historial = r.historial;
  if (decision === 'aceptada') {
    const origen = {};
    CAMPOS_META.forEach(c => { origen[c] = 'aceptado'; });
    estado.nutricion = estado.nutricion || { ...NUTRICION_DEF };
    estado.nutricion.objetivos = {
      valores: { ...p.valores }, origen,
      grasaPct: p.grasaPct ?? 25, aceptadoEn: dia,
    };
    // La decisión aceptada NO es manual: el motor de la PARTE 2 puede
    // recalcularla cuando cambie el perfil, como cualquier otro 'aceptado'.
    estado.nutricion.kcalManual = null;
  }
  guardarAdaptacion(ad);
  render();
  toast(decision === 'aceptada' ? 'Propuesta aceptada: objetivos actualizados.'
    : decision === 'rechazada' ? 'Propuesta rechazada. Tus objetivos no han cambiado.'
      : 'Propuesta pospuesta. Puedes decidirla más tarde desde el historial.');
}

const diaNutri = () => ui.diaNutri || hoy();
const comidasDia = (fecha = diaNutri()) => (estado.comidas || {})[fecha] || {};
const vasosDia = (fecha = diaNutri()) => Number((estado.agua || {})[fecha]) || 0;

// macrosEntrada() se importa de alimentos.js: una sola implementación para
// el diario, el informe semanal y tu entrenador.
const macrosComida = entradas => sumarMacros((entradas || []).filter(conDatoNutricional).map(macrosEntrada));
function macrosDia(fecha = diaNutri()) {
  const dia = comidasDia(fecha);
  return sumarMacros(Object.keys(COMIDAS).map(c => macrosComida(dia[c])));
}


// =====================================================================
// Seguridad local: contraseña con SHA-256 + salt, pregunta y código maestro
// =====================================================================
async function sha256Hex(txt) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const nuevoSalt = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
const hashClave = (clave, salt) => sha256Hex(`${salt}::${clave}`);
function generarMaestro() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const blk = n => Array.from(crypto.getRandomValues(new Uint8Array(n))).map(x => abc[x % abc.length]).join('');
  return `DNT-${blk(4)}-${blk(4)}`;
}
const PREGUNTAS_SEG = [
  '¿Cuál es el nombre de tu primera mascota?',
  '¿En qué ciudad naciste?',
  '¿Cuál es tu comida favorita?',
  '¿Cómo se llamaba tu primer entrenador?',
  '¿Cuál es tu grupo o cantante favorito?',
];
// Estado temporal del proceso de recuperación (no se guarda).
const recuperacionProc = { ok: false, codigo: null, expira: 0, usuario: null };
// Recuperación de contraseña de cuentas nube (Supabase Auth). Token temporal en memoria, nunca persistido.
const recuperacionNube = { token: null, tipo: null };

function limpiarRecuperacionNube() {
  recuperacionNube.token = null;
  recuperacionNube.tipo = null;
}

function capturarRecuperacionNubeDesdeUrl() {
  if (!modoNube()) return false;
  const fuentes = [];
  const hashCrudo = String(location.hash || '').replace(/^#/, '');
  if (hashCrudo.includes('=')) fuentes.push(hashCrudo);
  const searchCrudo = String(location.search || '').replace(/^\?/, '');
  if (searchCrudo.includes('=')) fuentes.push(searchCrudo);
  for (const crudo of fuentes) {
    const params = new URLSearchParams(crudo);
    const tipo = String(params.get('type') || '').toLowerCase();
    const token = String(params.get('access_token') || '').trim();
    const errorCode = String(params.get('error_code') || params.get('error') || '').trim();
    const errorDesc = String(params.get('error_description') || '').replace(/\+/g, ' ').trim();
    if (tipo === 'recovery' && token) {
      recuperacionNube.token = token;
      recuperacionNube.tipo = 'recovery';
      recuperacionNube.error = '';
      const url = new URL(location.href);
      url.hash = '#recuperar-clave/nueva';
      url.search = '';
      history.replaceState(null, '', url.pathname + url.search + url.hash);
      return true;
    }
    if (tipo === 'recovery' && (errorCode || errorDesc)) {
      recuperacionNube.token = null;
      recuperacionNube.tipo = 'recovery_error';
      recuperacionNube.error = errorDesc || 'El enlace de recuperación no es válido o ha caducado.';
      const url = new URL(location.href);
      url.hash = '#recuperar-clave/nueva';
      url.search = '';
      history.replaceState(null, '', url.pathname + url.search + url.hash);
      return true;
    }
  }
  return false;
}

// Mapa corporal anatómico: foto base recortada a la silueta y músculos separados.
const GRUPO_A_ZONA = Object.fromEntries(Object.entries(ZONA_A_GRUPOS).flatMap(([zona, grupos]) => grupos.map(g => [g, zona])));
let seqCuerpo = 0;
function cuerpoSVG(colores = {}, { mini = false, nombres = {} } = {}) {
  const uid = `cuerpo-${++seqCuerpo}`;
  const vista = (clave, etiqueta) => {
    const d = CUERPO_REAL.vistas[clave];
    const clip = `${uid}-${clave}`;
    const musculos = d.musculos.map(([grupo, forma]) => {
      const zona = GRUPO_A_ZONA[grupo];
      const color = zona ? colores[zona] : null;
      const activo = Boolean(color);
      const titulo = activo && nombres[zona]?.length
        ? nombres[zona].join(', ')
        : NOMBRES_GRUPOS[grupo] || (zona ? MUSCULOS[zona] : grupo);
      return `<path class="musc${activo ? ' activo' : ''}" d="${forma}" fill="${color || 'var(--cuerpo)'}"><title>${esc(titulo)}</title></path>`;
    }).join('');
    return `<figure><svg viewBox="${CUERPO_REAL.viewBox}" role="img" aria-label="Músculos de ${etiqueta}">
      <defs><clipPath id="${clip}"><path d="${d.silueta}"/></clipPath></defs>
      <image class="cuerpo-foto" href="${d.foto}" x="0" y="0" width="1024" height="1536" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clip})"/>
      <path class="cuerpo-contorno" d="${d.silueta}"/>
      ${musculos}
    </svg><figcaption>${etiqueta === 'frente' ? 'Frente' : 'Espalda'}</figcaption></figure>`;
  };
  return `<div class="cuerpo ${mini ? 'mini' : ''}">${vista('frente', 'frente')}${vista('espalda', 'espalda')}</div>`;
}
const colorRec = pct => pct >= 90 ? 'var(--acento)' : pct >= 60 ? 'var(--amarillo)' : 'var(--peligro)';
const coloresRecuperacion = rec => Object.fromEntries(Object.entries(rec).map(([m, r]) => [m, r.horas == null ? 'var(--cuerpo-ok)' : colorRec(r.pct)]));
const leyendaRec = `<p class="leyenda centro"><i class="lg" style="background:var(--peligro)"></i>fatigado <i class="lg" style="background:var(--amarillo)"></i>recuperándose <i class="lg" style="background:var(--acento)"></i>listo</p>`;

// =====================================================================
// Página: Hoy
// =====================================================================
function tiraSemana(lun = lunes(hoy()), interactiva = false) {
  const citas = citasSemana(lun);
  return `<div class="tira">${DIAS_CORTOS.map((d, i) => {
    const f = sumarDias(lun, i);
    const c = citas.find(x => x.fecha === f);
    const est = c ? estadoCita(c) : 'libre';
    return `<button class="dia ${est} ${f === hoy() ? 'hoy' : ''}" ${interactiva ? `data-a="verDia" data-f="${f}"` : 'tabindex="-1"'}>
      <small>${d}</small><b>${deIso(f).getDate()}</b><i>${est === 'hecha' ? '✓' : est === 'perdida' ? '!' : est === 'pendiente' ? '●' : ''}</i></button>`;
  }).join('')}</div>`;
}

function resumenCitaHTML(cita) {
  const s = estado.plan.sesiones[cita.sesion];
  const ejs = s.ejercicios.map(e => prescribir(e, cita.semana));
  const f = fase(cita.semana);
  return `<div class="badges">
        <span class="badge">Semana ${f.semana} · ${f.nombre}</span>
        ${f.descarga ? '<span class="badge aviso-b">Descarga</span>' : ''}
        <span class="badge">${ico('reloj')} ~${duracionEstimada(ejs)} min</span>
        <span class="badge">${ejs.length} ejercicios</span>
      </div>
      <p class="musculos">${musculosDe(ejs).map(m => MUSCULOS[m]).join(' · ')}</p>`;
}
function botonesCitaHTML(cita, etiquetaEmpezar) {
  // «Ver» abre esta cita concreta (su día y su semana), no la plantilla
  // genérica en la pestaña Semana: era la mezcla que vio Daniel (2.71).
  return `<div class="botones">
        <button class="btn" data-a="empezar" data-cita="${cita.id}">${ico('play')} ${etiquetaEmpezar}</button>
        <button class="btn sec" data-a="acortar" data-cita="${cita.id}">Acortar</button>
        <a class="btn sec" href="#programa/cita/${cita.id}/hoy">Ver</a>
        <button class="btn sec" data-a="mover" data-cita="${cita.id}">Mover</button>
      </div>`;
}
function tarjetaSesion(cita, titulo) {
  const s = estado.plan.sesiones[cita.sesion];
  return `
    <div class="hero">
      <p class="eyebrow">${titulo}</p>
      <h2>${esc(s.nombre)}</h2>
      ${resumenCitaHTML(cita)}
      ${botonesCitaHTML(cita, 'Empezar')}
    </div>`;
}

// Fase I: bloque principal único de Hoy y Entrena · Hoy (antes copiado en
// las dos pantallas). En descanso o con la sesión hecha hay UNA sola
// tarjeta principal: el estado de hoy y, dentro, la próxima sesión como
// información secundaria. El botón dice qué sesión empieza, para que no
// parezca que «Empezar» es de hoy cuando es de otro día.
function bloquePrincipalEntrena() {
  if (estado.enCurso) {
    const hechas = estado.enCurso.ejercicios.reduce((t, e) => t + e.series.filter(r => r.hecho).length, 0);
    return `<div class="hero"><p class="eyebrow">Entrena · Sesión en curso</p><h2>${esc(estado.enCurso.nombre)}</h2>
      <p>${hechas} series hechas</p>
      <button class="btn" data-a="ir" data-v="sesion">Continuar entrenamiento</button></div>`;
  }
  const citaHoy = agenda().find(c => c.fecha === hoy() && c.estado !== 'saltada');
  const prox = proxima();
  if (citaHoy && esPendiente(citaHoy)) return tarjetaSesion(citaHoy, 'Entrena · Hoy');
  if (!citaHoy && !prox) return `<div class="hero"><p class="eyebrow">Entrena · Ciclo terminado</p><h2>Has completado tu ciclo de ${SEMANAS_CICLO} semanas</h2>
    <button class="btn" data-a="nuevoCiclo">Empezar un ciclo nuevo</button></div>`;
  // 2.78: si hoy toca carrera, Hoy no dice «Día de descanso» a secas:
  // el running de hoy se enseña en su tarjeta (runningHoyEnHoy) y esta
  // principal habla de la fuerza sin taparlo.
  const carreraHoy = Boolean(estado.carreraEnCurso) || proximaCarrera(carPlan())?.fecha === hoy();
  const titulo = citaHoy ? 'Sesión completada' : carreraHoy ? 'Hoy toca running' : 'Día de descanso';
  const texto = citaHoy ? 'Descansa y recupérate para la siguiente.'
    : carreraHoy ? 'Sin fuerza hoy: tu carrera está justo debajo.'
      : 'La recuperación también es entrenamiento.';
  if (!prox) return `<div class="hero"><p class="eyebrow">Entrena · Hoy</p><h2>${titulo}</h2><p>${texto}</p></div>`;
  const s = estado.plan.sesiones[prox.sesion];
  return `<div class="hero">
      <p class="eyebrow">Entrena · Hoy</p>
      <h2>${titulo}</h2>
      <p>${texto}</p>
      <div class="hero-proxima">
        <p class="eyebrow">Próxima · ${fmtFecha(prox.fecha)}</p>
        <h3>${esc(s.nombre)}</h3>
        ${resumenCitaHTML(prox)}
        ${botonesCitaHTML(prox, `Empezar ${esc(s.nombre)}`)}
      </div>
    </div>`;
}

function saludo() {
  const h = new Date().getHours();
  return h < 6 ? 'Buenas noches' : h < 14 ? 'Buenos días' : h < 21 ? 'Buenas tardes' : 'Buenas noches';
}

// Fila de estado de un verbo en Hoy: dato real y, si hay objetivo real,
// rosco de progreso de 52 px (2.58, sustituye a la barra de 6 px). Sin
// objetivo (Evoluciona) se mantiene el icono: no se inventa un porcentaje.
const filaVerbo = (href, icono, verbo, texto, progreso = null) => `
  <a class="verbo" href="#${href}">
    ${progreso
      ? `<span class="verbo-rosco">${roscoProgreso({ valor: progreso.valor, meta: progreso.meta,
          tam: 52, grosor: 6, centro: progreso.centro, aria: progreso.aria })}</span>`
      : `<span class="verbo-ic" aria-hidden="true">${icoDe(icono)}</span>`}
    <span class="verbo-t"><b>${verbo}</b><small>${texto}</small></span>
    <span class="chev" aria-hidden="true">›</span>
  </a>`;
const ICONO_ENTRENA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>';
const ICONO_NUTRE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/></svg>';
const ICONO_EVOLUCIONA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19 9 12l4 3 7-9"/><path d="M15 6h5v5"/></svg>';

// Hoy (rediseño fase 1): una acción principal, los tres verbos con su estado
// real y una recomendación de tu entrenador. Los avisos de beta, contenidos,
// avisos e incidencias ya no ocupan Hoy: viven en Ajustes, tras el avatar,
// con insignia si hay algo sin leer. Solo se muestra en Hoy lo que exige
// acción inmediata: beta que termina hoy o mañana y sesiones perdidas.
function inicio() {
  const cabecera = pagina({
    titulo: `${saludo()}, ${esc(usuarioActual().nombre)}`, sub: fmtFecha(hoy()),
    extra: `<a class="avatar-btn" href="#ajustes" aria-label="Perfil y ajustes" title="Perfil y ajustes">${avatarHTML(usuarioActual())}</a>`,
    cuerpo: '',
  });
  const beta = betaDeUsuario(usuarioActual());
  const betaUrgente = beta?.expira && !soyDueno() && diasRestantes(beta.expira, hoy()) <= 1 ? avisoBeta() : '';

  const perdidas = perdidasSemana();
  const principal = bloquePrincipalEntrena();

  return `
    ${cabecera}
    ${betaUrgente}
    ${principal}
    ${perdidas.length ? `<div class="alerta">
      <b>Tienes ${perdidas.length === 1 ? 'una sesión perdida' : `${perdidas.length} sesiones perdidas`} esta semana</b>
      ${perdidas.map(c => `<div class="fila"><span>${esc(estado.plan.sesiones[c.sesion].nombre)} · ${DIAS[diaSemana(c.fecha)]}</span>
        <span><button class="enlace" data-a="hacerHoy" data-cita="${c.id}">Hacer hoy</button> · <button class="enlace" data-a="mover" data-cita="${c.id}">Mover</button> · <button class="enlace" data-a="descartarPerdida" data-cita="${c.id}">Descartar</button></span></div>`).join('')}
    </div>` : ''}
    ${runningHoyEnHoy()}
    ${filasVerbosHoy()}
    ${tarjetaCienciaEnClaro()}
    ${tarjetaIdea()}
  `;
}

// 2.78: el running de hoy también vive en Hoy (antes solo en Entrena y
// Hoy decía «Día de descanso» un día de carrera). Reutiliza la misma
// tarjeta de Entrena · Hoy sin duplicarla; solo aparece cuando hoy toca
// carrera o hay una en curso, para no cargar Hoy los demás días. La
// tarjeta del coach sale de Hoy en la misma versión: el botón fijo
// «Preguntar a tu coach» ya está siempre arriba y la recomendación
// semanal sigue en la pantalla del coach. Hoy no gana bloques netos.
function runningHoyEnHoy() {
  if (estado.carreraEnCurso) return bloqueRunningHoy();
  const prox = proximaCarrera(carPlan());
  return prox && prox.fecha === hoy() ? bloqueRunningHoy() : '';
}

// Las tres filas de Hoy con datos reales ya calculados por la app. Sin
// metas o sin registros se dice qué falta; nunca se inventa una cifra.
function filasVerbosHoy() {
  const hechasSemana = citasSemana().filter(c => c.estado === 'hecha').length;
  const totalSemana = citasSemana().length;
  // 2.78: la fila Entrena ya no repite la próxima sesión (está en la
  // tarjeta principal de arriba); se queda en progreso semanal.
  const textoEntrena = totalSemana
    ? `${hechasSemana} de ${totalSemana} sesiones esta semana`
    : 'Sin sesiones esta semana';

  const metas = metasNutricion();
  const consumo = macrosDia(hoy());
  let textoNutre, progresoNutre = null;
  if (metas) {
    const kcalRest = Math.round(metas.kcal - consumo.kcal);
    const protRest = Math.round(metas.protG - consumo.prot);
    textoNutre = kcalRest >= 0
      ? `Te quedan ${fmtNum(kcalRest)} kcal${protRest > 0 ? ` y ${protRest} g de proteína` : ''}`
      : `Te has pasado ${fmtNum(-kcalRest)} kcal del objetivo`;
    if (metas.kcal) progresoNutre = {
      valor: consumo.kcal, meta: metas.kcal,
      centro: `${Math.round(consumo.kcal / metas.kcal * 100)} %`,
      aria: `Nutre: ${fmtNum(consumo.kcal)} de ${fmtNum(metas.kcal)} kcal, ${Math.round(consumo.kcal / metas.kcal * 100)} por ciento`,
    };
  } else {
    textoNutre = consumo.kcal > 0
      ? `${fmtNum(consumo.kcal)} kcal registradas hoy`
      : 'Registra tu primera comida del día';
  }

  const cambioPeso = cambioMedida('peso', 28);
  const rachaSem = racha(estado.historial);
  const textoEvoluciona = cambioPeso != null
    ? `Peso ${fmtDeltaMedida(cambioPeso, 'peso')} en 4 semanas · ${rachaSem} ${rachaSem === 1 ? 'semana' : 'semanas'} de racha`
    : estado.historial.length
      ? `${estado.historial.length} sesiones · ${rachaSem} ${rachaSem === 1 ? 'semana' : 'semanas'} de racha`
      : 'Tu evolución aparecerá con tu primera sesión';

  return `<section class="verbos" aria-label="Entrena, nutre, evoluciona">
    ${filaVerbo('programa', ICONO_ENTRENA, 'Entrena', textoEntrena, totalSemana ? {
      valor: hechasSemana, meta: totalSemana, centro: `${hechasSemana}/${totalSemana}`,
      aria: `Entrena: ${hechasSemana} de ${totalSemana} sesiones esta semana`,
    } : null)}
    <div class="verbo verbo-nutre">
      <a class="verbo-enlace" href="#nutricion">
        ${progresoNutre
          ? `<span class="verbo-rosco">${roscoProgreso({ valor: progresoNutre.valor, meta: progresoNutre.meta, tam: 52, grosor: 6, centro: progresoNutre.centro, aria: progresoNutre.aria })}</span>`
          : `<span class="verbo-ic" aria-hidden="true">${icoDe(ICONO_NUTRE)}</span>`}
        <span class="verbo-t"><b>Nutre</b><small>${textoNutre}</small></span>
      </a>
      <button type="button" class="btn sec verbo-registrar" data-a="registroComidaDirecto">＋ Registrar comida</button>
    </div>
    ${filaVerbo('seguimiento', ICONO_EVOLUCIONA, 'Evoluciona', textoEvoluciona)}
  </section>`;
}

// «Ciencia en claro» (2.75): tarjeta en Hoy con la pieza más reciente y
// sección propia con buscador y categorías. El contenido vive en
// js/ciencia.js, junto a «Entender tu sesión», sin sistema paralelo.
// Guardadas y caché de la fuente viva: solo en este dispositivo.
const CLAVE_CIENCIA_GUARDADAS = 'dantal:ciencia:guardadas';
const CLAVE_CIENCIA_CACHE = 'dantal:ciencia:cache';
const cienciaGuardadas = () => { try { return new Set(JSON.parse(localStorage.getItem(CLAVE_CIENCIA_GUARDADAS)) || []); } catch { return new Set(); } };
// Consulta como mucho una vez al día; sin red o sin SQL, caché o serie.
async function refrescarCiencia() {
  try {
    const cache = JSON.parse(localStorage.getItem(CLAVE_CIENCIA_CACHE) || 'null');
    if (cache?.piezas) fijarPiezasRemotas(cache.piezas);
    if (cache && Date.now() - cache.en < 86400000) return;
    const piezas = await listarCienciaNube();
    if (Array.isArray(piezas)) {
      fijarPiezasRemotas(piezas);
      localStorage.setItem(CLAVE_CIENCIA_CACHE, JSON.stringify({ en: Date.now(), piezas }));
      if (ruta() === 'hoy' || ruta().startsWith('ciencia')) render();
    }
  } catch { /* sin SQL o sin red: quedan caché y piezas de serie */ }
}
function tarjetaCienciaEnClaro() {
  return htmlRevistaCiencia({ guardadas: cienciaGuardadas() });
}
function cienciaEnClaro() {
  return pagina({
    titulo: 'Ciencia en claro', padre: 'hoy',
    sub: 'Entrena · Nutre · Evoluciona, con estudios detrás',
    cuerpo: htmlCienciaEnClaro({ categoria: ui.cienciaCat, q: ui.cienciaQ, guardadas: cienciaGuardadas() }),
  });
}
function cienciaPieza(id) {
  const p = piezaCiencia(id);
  if (!p) return null;
  return pagina({
    titulo: p.titulo, padre: 'ciencia',
    sub: 'Ciencia en claro',
    cuerpo: htmlPiezaCiencia(id, { guardadas: cienciaGuardadas() }),
  });
}

// Registro rápido de la estrella central: accesos a funciones existentes.
function registroRapido() {
  const entreno = estado.enCurso
    ? ['sesion', 'Continuar entrenamiento', esc(estado.enCurso.nombre)]
    : ['programa', 'Entrenamiento', 'Tu sesión de hoy y tu programa'];
  const opciones = [
    ['__comida', 'Registrar comida', 'Tus habituales y el registro de hoy'],
    ['__camara', 'Cámara mágica', 'Foto al plato y te estima las calorías'],
    ['seguimiento/medidas', 'Peso y medidas', 'Registra tu peso de hoy'],
    entreno,
    ['nutricion/hidratacion', 'Agua', 'Registra lo que has bebido'],
    ['coach', 'Preguntar a tu coach', 'Dudas de entrenamiento y nutrición'],
  ];
  modal(`<h2 class="registro-tit"><span aria-hidden="true">✦</span> Registrar</h2>
    <div class="celdas registro-rapido">${opciones.map(([v, titulo, sub]) => `
      <button class="celda" data-a="${v === '__comida' ? 'registroComidaDirecto' : v === '__camara' ? 'fotoComidaAbrir' : 'ir'}" data-v="${v}"${v === '__camara' ? ` data-comida="${comidaSugerida()}"` : ''}>
        <span class="celda-t"><b>${titulo}</b><small>${sub}</small></span>
        <span class="chev" aria-hidden="true">›</span>
      </button>`).join('')}
    </div>`);
  $('#modal .registro-rapido .celda')?.focus();
}
function barraRecuperacion(m, r) {
  return `<div class="barra-m"><span>${MUSCULOS[m]}</span><div><i style="width:${r.pct}%;background:${colorRec(r.pct)}"></i></div><b>${r.pct}%</b></div>`;
}

// =====================================================================
// Páginas: Programa
// =====================================================================
const TEXTO_FASE = {
  'Base: más repeticiones': 'Más repeticiones y más trabajo total para construir una buena base.',
  'Más carga': 'Repeticiones medias y más carga para progresar.',
  'Rendimiento máximo': 'Menos repeticiones y más descanso para rendir al máximo.',
};

function barraCiclo(sem) {
  return `<div class="ciclo">${Array.from({ length: SEMANAS_CICLO }, (_, i) => {
    const fi = fase(i + 1);
    return `<span class="${i + 1 === sem ? 'act' : ''} ${i + 1 < sem ? 'pasada' : ''} ${fi.descarga ? 'desc' : ''} f-${fi.clave[0]}" title="Semana ${i + 1}: ${fi.nombre}${fi.descarga ? ' (semana suave)' : ''}"></span>`;
  }).join('')}</div>
  <p class="tenue centro leyenda-fases"><b class="f-A-t">● Base: más repeticiones</b> <b class="f-I-t">● Más carga</b> <b class="f-R-t">● Rendimiento máximo</b></p>`;
}

// Entrena · Hoy (rediseño fase 2): la sesión que toca, el running de hoy
// si lo hay y nada más. La semana completa vive en el segmento Semana.
function bloqueRunningHoy() {
  const c = estado.carreraEnCurso;
  if (c) return `<div class="tarjeta">
      <p class="eyebrow">Entrena · Running en curso</p>
      <h2>${esc(c.nombre)}</h2>
      <p class="tenue">${(Array.isArray(c.bloques) ? c.bloques : []).filter(b => b.hecho).length} de ${(Array.isArray(c.bloques) ? c.bloques : []).length} bloques hechos</p>
      <button class="btn" data-a="ir" data-v="carrera/entreno">Continuar la carrera</button>
    </div>`;
  const plan = carPlan();
  if (!plan) return grupo('Running',
    celda('carrera', ICONO_RUNNING, 'Running', 'Crea un plan de running a tu medida', 'azul'));
  const prox = proximaCarrera(plan);
  if (prox && prox.fecha === hoy()) return `<div class="tarjeta">
      <p class="eyebrow">Entrena · Running de hoy</p>
      <h2>${esc(prox.nombre)}</h2>
      <p class="tenue">${esc(prox.desc)} · ${prox.min} min${prox.km ? ` · ${fmtKm(prox.km)}` : ''}</p>
      <div class="botones">
        <button class="btn" data-a="carEmpezar" data-id="${prox.id}">Empezar la carrera</button>
        <a class="btn sec" href="#carrera/sesion/${prox.id}">Ver sesión</a>
      </div>
    </div>`;
  return grupo('Running',
    celda('carrera', ICONO_RUNNING, 'Running', prox ? `Próxima: ${esc(prox.nombre)} · ${fmtFecha(prox.fecha)}` : 'Plan completado: crea uno nuevo', 'azul'));
}

function programa() {
  const p = estado.perfil;
  if (!p) return bienvenida();
  const sem = semanaDe();
  const f = fase(sem);
  const principal = bloquePrincipalEntrena();
  return pagina({
    titulo: 'Entrena',
    sub: `${OBJETIVOS[p.objetivo].nombre} · Semana ${sem} · ${f.nombre} · ${p.duracion} min`,
    cuerpo: `
      ${segmentosEntrena('hoy')}
      ${principal}
      ${bloqueRunningHoy()}
    `,
  });
}

function vistaCalendario() {
  const base = estado.plan.base && estado.plan.base > lunes(hoy()) ? estado.plan.base : lunes(hoy());
  const lun = ui.semanaVista || base;
  const sem = semanaDe(lun);
  const f = fase(sem);
  const citas = citasSemana(lun);
  return `
    <div class="fila nav-semana">
      <button class="icono" data-a="semana" data-d="-7" aria-label="Semana anterior">‹</button>
      <div class="centro"><b>${lun === lunes(hoy()) ? 'Esta semana' : `Semana ${sem}`}</b> <span class="tenue">· ${f.nombre}${f.descarga ? ' · descarga' : ''}</span><br>
        <span class="tenue">${fmtCorta(lun)} – ${fmtCorta(sumarDias(lun, 6))}</span></div>
      <button class="icono" data-a="semana" data-d="7" aria-label="Semana siguiente">›</button>
    </div>
    <div class="semana-lista">
    ${DIAS.map((d, i) => {
      const fecha = sumarDias(lun, i);
      const delDia = citas.filter(x => x.fecha === fecha);
      const estDia = delDia.length ? estadoCita(delDia[0]) : 'libre';
      const filaCita = c => {
        const est = estadoCita(c);
        return `<div class="fila">
          <div class="dia-cont">
            <a class="enlace fuerte" href="#${est === 'hecha' && c.hist != null ? `historial/${c.hist}` : `programa/cita/${c.id}/semana`}">${esc(estado.plan.sesiones[c.sesion].nombre)}</a><br>
            <span class="estado-${est}">${{ hecha: '✓ Hecha', perdida: '! Perdida', saltada: 'Saltada', pendiente: fecha === hoy() ? 'Hoy' : 'Pendiente' }[est]}</span>${c.movida ? ' <span class="tenue">· movida</span>' : ''}${c.extra ? ' <span class="tenue">· extra</span>' : ''}
          </div>
          <div class="acciones">
            ${est === 'saltada' ? `<button class="icono con-texto" title="Reactivar esta sesión" data-a="reactivarCita" data-cita="${c.id}">↩ Reactivar</button>` : ''}
            ${est !== 'hecha' && est !== 'saltada' ? `
              <button class="icono" title="Empezar" data-a="empezar" data-cita="${c.id}">${ico('play')}</button>
              <button class="icono con-texto" title="Mover o intercambiar de día" data-a="mover" data-cita="${c.id}">⇆ Mover</button>
              <button class="icono con-texto" title="Descartar esta sesión" data-a="descartarPerdida" data-cita="${c.id}">✕ Descartar</button>` : ''}
          </div>
        </div>`;
      };
      return `<div class="dia-fila ${estDia} ${fecha === hoy() ? 'hoy' : ''}">
        <div class="dia-fecha"><small>${d.slice(0, 3)}</small><b>${deIso(fecha).getDate()}</b></div>
        <div class="dia-cont">
          ${delDia.length ? delDia.map(filaCita).join('') : `<span class="tenue">Descanso</span>`}
        </div>
        <div class="acciones">
          ${!delDia.length && fecha >= hoy() ? `<button class="icono" title="Entrenar este día" data-a="anadirDia" data-f="${fecha}">＋</button>` : ''}
        </div>
      </div>`;
    }).join('')}
    </div>`;
}

// Control para ajustar el descanso de un ejercicio desde el programa.
function restControl(e, i, j) {
  const rec = descansoRecomendado(porId[e.id] || e, estado.perfil);
  return `<span class="rest-edit"><span>Descanso</span>
    <input type="number" inputmode="numeric" min="0" max="600" step="5" value="${e.descanso}" data-a="rest" data-i="${i}" data-j="${j}" aria-label="Descanso en segundos"><span>s ✎</span>
    ${e.descanso !== rec ? `<button class="chip-mini" data-a="restRec" data-i="${i}" data-j="${j}" data-d="${rec}" title="Descanso recomendado para este ejercicio">Usar sugerido ${rec} s</button>` : ''}
  </span>`;
}

function listaEjercicios(ejs, { editable = false, i = null } = {}) {
  return `<ul class="lista lista-ej">${ejs.map((e, j) => {
    const ej = porId[e.id];
    const abierto = videoAbierto(ej);
    return `
    <li class="ej-item ${abierto ? 'con-video' : ''}">
      <div class="ej-cab">
        ${iconoEjercicio(ej)}
        <div class="li-t">
          <span class="ej-nombre">${esc(nombreEj(e.id))}</span>
          ${e.foco ? '<span class="chip-mini">foco</span>' : ''}
          ${e.metodo && e.metodo !== 'normal' && METODOS[e.metodo] ? `<span class="chip-mini alt">${METODOS[e.metodo].nombre}</span>` : ''}
          <br><span class="tenue">${e.metodo === 'tabata' ? '8 × 20 s / 10 s' : `${e.series} × ${objetivoTxt(e)}`} series</span>${tecnicaLinea(ej) ? `<br><span class="tenue tecnica-linea">${esc(tecnicaLinea(ej))}</span>` : ''}
        </div>
      </div>
      ${e.metodo === 'tabata' ? '' : editable ? `<div class="ej-descanso">${restControl(e, i, j)}</div>` : `<div class="ej-descanso"><span class="rest-edit"><span>Descanso</span> <b>${e.descanso} s</b></span></div>`}
      <div class="ej-acciones">
        <a class="btn-accion prim" href="#ejercicio/${e.id}">${ico('play')} Cómo se hace</a>
        ${editable ? `<button class="btn-accion" title="Método de intensificación" data-a="metodo" data-i="${i}" data-j="${j}">${ico('rayo')} Método</button>
        <button class="btn-accion" title="Cambiar ejercicio" data-a="cambiar" data-i="${i}" data-j="${j}">⇄ Cambiar</button>` : ''}
      </div>
      ${abierto ? playerVideo(ej) : ''}
    </li>`;
  }).join('')}</ul>`;
}

// Estimada frente a pedida (regla de duración 2027-01-01): si los
// topes de volumen impiden llegar a la banda ±10 %, se dice claro.
const badgeDuracion = s => `<span class="badge">${ico('reloj')} ~${duracionEstimada(s.ejercicios)} min${s.duracionPedida ? ` de ${s.duracionPedida} pedidos` : ''}</span>`;
function tarjetaResumenSesion(s, href, extra = '') {
  return `<a class="tarjeta enlace-tarjeta ses-card" href="#${href}">
    <div class="fila"><h2>${esc(s.nombre)}</h2><span class="chev">›</span></div>
    <div class="badges">${badgeDuracion(s)}<span class="badge">${s.ejercicios.length} ejercicios</span>${extra}</div>
    <p class="musculos">${musculosDe(s.ejercicios).map(m => MUSCULOS[m]).join(' · ')}</p>
  </a>`;
}

// Entrena · Semana: ciclo, calendario, sesiones del programa y accesos a
// mis sesiones, sesión a la carta, running y perfil. Reutiliza las vistas
// y handlers que antes vivían en la antigua pantalla Programa.
function programaSesiones() {
  const p = estado.perfil;
  if (!p) return bienvenida();
  const sem = semanaDe();
  const f = fase(sem);
  const visibles = estado.plan.sesiones.filter(x => !x.oculta).length;
  return pagina({
    titulo: 'Entrena',
    sub: `Semana ${sem} · ${f.nombre} · ${(p.diasSemana || []).length} días · ${frecTxt(p)}`,
    cuerpo: `
      ${segmentosEntrena('semana')}
      <div class="tarjeta ciclo-card">
        <div class="fila">
          <div><p class="eyebrow">Ciclo de ${SEMANAS_CICLO} semanas</p><h2>Semana ${sem} · ${f.nombre}</h2></div>
          <div class="anillo-mini" style="--p:${sem / SEMANAS_CICLO}"><b>${sem}/${SEMANAS_CICLO}</b></div>
        </div>
        ${barraCiclo(sem)}
        <p class="tenue">${f.descarga ? 'Semana de descarga: una serie menos y un 10 % menos de carga para recuperarte.' : TEXTO_FASE[f.nombre]}</p>
      </div>
      <details class="tarjeta plegable">
        <summary>Planificación adaptativa</summary>
        <div class="fila"><div>
          <p class="tenue">¿No pudiste entrenar? Muevo las sesiones perdidas a huecos libres de los próximos días.</p></div>
          <button class="btn sec" data-a="reorganizar">Reorganizar semana</button></div>
        ${(() => {
          const libres = huecosLibres(estado);
          return libres.length
            ? `<p class="tenue">Huecos libres esta semana: <b>${libres.map(h => DIAS[h.dia]).join(', ')}</b>. También ajusto cada sesión a tu material y al tiempo disponible.</p>`
            : '<p class="tenue">No tienes huecos libres esta semana con tus días habituales.</p>';
        })()}
      </details>
      ${vistaCalendario()}
      <h2 class="sec-tit">Sesiones del programa</h2>
      ${estado.plan.sesiones.map((x, i) => x.oculta ? '' :
        tarjetaResumenSesion({ ...x, ejercicios: x.ejercicios.map(e => prescribir(e, sem)) }, `programa/sesion/${i}`)).join('')}
      <details class="tarjeta plegable">
        <summary>Frecuencia por músculo</summary>
        <p class="tenue">Días por semana que cada músculo es protagonista (${frecTxt(estado.perfil)}).</p>
        <div class="frec-grid">${Object.entries(frecuenciaReal()).map(([m, n]) => `<div><span>${MUSCULOS[m]}</span><b>${'●'.repeat(n)}<i>${'●'.repeat(Math.max(0, 3 - n))}</i></b><small>${n}×</small></div>`).join('')}</div>
      </details>
      ${grupo('Tu semana',
        celda('programa/mias', ICONO_ESTRELLA, 'Mis sesiones', estado.misSesiones.length ? `${estado.misSesiones.length} guardadas` : 'Tus sesiones propias', 'azul') +
        celda('programa/carta', ICONO_LISTA, 'Crear sesión a la carta', 'Elige músculos, material y tiempo', 'azul') +
        celda('carrera', ICONO_RUNNING, 'Running', 'Plan, historial y calculadora de ritmos', 'azul') +
        celda('ajustes/perfil', ICONO_OBJETIVO, 'Cambiar objetivo, días, frecuencia o material', 'Regenera el programa', 'azul'))}
      <p class="tenue centro">${visibles} sesiones que se repiten cada semana</p>
    `,
  });
}

function programaSesion(i) {
  const s = estado.plan.sesiones[i];
  if (!s) return null;
  const sem = semanaDe();
  const ejs = s.ejercicios.map(e => prescribir(e, sem));
  const musc = musculosDe(ejs);
  return pagina({
    titulo: esc(s.nombre), padre: 'programa/sesiones', sub: 'Entrena · Semana',
    cuerpo: `
      ${segmentosEntrena('semana')}
      <div class="hero compacto">
        <div class="badges"><span class="badge">Semana ${sem} · ${fase(sem).nombre}</span><span class="badge">${ico('reloj')} ~${duracionEstimada(ejs)} min</span><span class="badge">${ejs.length} ejercicios</span></div>
        <div class="hero-cuerpo">${cuerpoSVG(Object.fromEntries(musc.map(m => [m, '#fff'])), { mini: true })}</div>
        <div class="botones">
          <button class="btn" data-a="adelantar" data-i="${i}" ${estado.enCurso ? 'disabled' : ''}>${ico('play')} Hacer ahora</button>
          <button class="btn sec" data-a="pdfPlan" data-i="${i}">PDF</button>
        </div>
      </div>
      <div class="fila"><h2>Ejercicios</h2></div>
      ${listaEjercicios(ejs, { editable: true, i })}
      ${tarjetaCiencia(`programa/sesion/${i}`)}
    `,
  });
}

// Detalle de UNA cita del calendario (2.71): su día, su semana y su carga.
// El segmento activo y el botón de volver siguen el origen: si vienes de
// Hoy/próxima, Hoy; si vienes del calendario, Semana. Antes «Ver» abría
// la plantilla siempre en Semana y mezclaba pestañas.
function programaCita(id, origen = 'hoy') {
  const cita = agenda().find(c => c.id === id);
  if (!cita) return null;
  const i = cita.sesion;
  const s = estado.plan.sesiones[i];
  if (!s) return null;
  const sem = cita.semana || semanaDe(cita.fecha);
  const ejs = s.ejercicios.map(e => prescribir(e, sem));
  const musc = musculosDe(ejs);
  const desdeHoy = origen !== 'semana';
  const est = estadoCita(cita);
  const cuando = cita.fecha === hoy() ? 'Hoy' : fmtFecha(cita.fecha);
  return pagina({
    titulo: esc(s.nombre),
    padre: desdeHoy ? 'programa' : 'programa/sesiones',
    sub: desdeHoy ? `Entrena · Hoy · ${cuando}` : `Entrena · Semana · ${cuando}`,
    cuerpo: `
      ${segmentosEntrena(desdeHoy ? 'hoy' : 'semana')}
      <div class="hero compacto">
        <p class="eyebrow">${est === 'hecha' ? 'Sesión hecha' : est === 'saltada' ? 'Sesión saltada' : cita.fecha === hoy() ? 'Tu sesión de hoy' : 'Sesión programada'} · ${fmtFecha(cita.fecha)}</p>
        <div class="badges"><span class="badge">Semana ${sem} · ${fase(sem).nombre}</span>${fase(sem).descarga ? '<span class="badge aviso-b">Descarga</span>' : ''}<span class="badge">${ico('reloj')} ~${duracionEstimada(ejs)} min</span><span class="badge">${ejs.length} ejercicios</span>${cita.movida ? '<span class="badge">Movida por ti</span>' : ''}</div>
        <div class="hero-cuerpo">${cuerpoSVG(Object.fromEntries(musc.map(m => [m, '#fff'])), { mini: true })}</div>
        ${est === 'hecha' ? (cita.hist != null ? `<div class="botones"><a class="btn sec" href="#historial/${cita.hist}">Ver en tu historial</a></div>` : '')
          : est === 'saltada' ? `<div class="botones"><button class="btn" data-a="reactivarCita" data-cita="${cita.id}">Reactivar esta sesión</button></div>`
          : `<div class="botones">
              <button class="btn" data-a="empezar" data-cita="${cita.id}" ${estado.enCurso ? 'disabled' : ''}>${ico('play')} ${cita.fecha > hoy() ? 'Hacerla hoy' : 'Empezar'}</button>
              <button class="btn sec" data-a="acortar" data-cita="${cita.id}">Acortar</button>
              <button class="btn sec" data-a="mover" data-cita="${cita.id}">Mover de día</button>
              <button class="btn sec" data-a="saltarCita" data-cita="${cita.id}">Saltar</button>
            </div>
            ${cita.fecha > hoy() ? `<p class="tenue">Si la haces hoy, se mueve a hoy y el ${DIAS[diaSemana(cita.fecha)]} queda de descanso. Si hoy ya tienes otra sesión, te preguntaré si intercambiarlas.</p>` : ''}`}
      </div>
      <div class="fila"><h2>Ejercicios</h2></div>
      ${listaEjercicios(ejs, { editable: true, i })}
      ${tarjetaCiencia(`programa/sesion/${i}`)}
    `,
  });
}

function programaMias() {
  const m = estado.misSesiones;
  const globales = (ui.catalogos.rutina || []).filter(x => x.activo !== false);
  return pagina({
    titulo: 'Mis sesiones', padre: 'programa/sesiones', sub: 'Entrena · Semana',
    extra: '<a class="icono" href="#programa/carta" title="Crear sesión">＋</a>',
    cuerpo: segmentosEntrena('semana') + (m.length ? m.map((s, i) => tarjetaResumenSesion(s, `programa/mia/${i}`)).join('')
      : vacioMsg('✦', 'Aún no tienes sesiones propias', 'Crea una sesión a la carta y guárdala para repetirla cuando quieras.', '<a class="btn" href="#programa/carta">Crear sesión a la carta</a>'))
      + (globales.length ? grupo('Rutinas de DanTal', globales.map(r => `
        <div class="celda">
          <span class="ic azul">${ICONO_LISTA}</span>
          <span class="celda-t"><b>${esc(r.datos?.nombre || r.id)}</b><small>${esc(r.datos?.desc || '')} · ${(r.datos?.ejercicios || []).length} ejercicios</small></span>
          <button class="btn sec peq" data-a="rutinaCopiar" data-id="${esc(r.id)}">Copiar</button>
        </div>`).join('')) : ''),
  });
}

function programaMia(i) {
  const s = estado.misSesiones[i];
  if (!s) return null;
  return pagina({
    titulo: esc(s.nombre), padre: 'programa/mias', sub: 'Entrena · Semana',
    cuerpo: `
      ${segmentosEntrena('semana')}
      <div class="hero compacto">
        <div class="badges"><span class="badge">Sesión propia</span><span class="badge">${ico('reloj')} ~${duracionEstimada(s.ejercicios)} min</span><span class="badge">${s.ejercicios.length} ejercicios</span></div>
        <div class="hero-cuerpo">${cuerpoSVG(Object.fromEntries(musculosDe(s.ejercicios).map(m => [m, '#fff'])), { mini: true })}</div>
        <div class="botones">
          <button class="btn" data-a="empezarMia" data-i="${i}" ${estado.enCurso ? 'disabled' : ''}>${ico('play')} Empezar</button>
          <button class="btn sec" data-a="pdfMia" data-i="${i}">PDF</button>
        </div>
      </div>
      ${listaEjercicios(s.ejercicios)}
      ${tarjetaCiencia(`programa/mia/${i}`)}
      <button class="btn peligro" data-a="borrarMia" data-i="${i}">Borrar esta sesión</button>
    `,
  });
}

// Enlace a «Entender tu sesión» desde una sesión concreta.
function tarjetaCiencia(href) {
  return `<a class="tarjeta enlace-tarjeta" href="#${href}/ciencia">
    <div class="fila"><h2>Entender tu sesión</h2><span class="chev">›</span></div>
    <p class="tenue">Ciencia y método: cómo se organiza, por qué este orden de ejercicios, los descansos, el calentamiento y cómo ajustar el esfuerzo y la recuperación. Con los estudios que lo respaldan.</p>
  </a>`;
}

function programaSesionCiencia(i) {
  const s = estado.plan?.sesiones[i];
  if (!s) return null;
  const sem = semanaDe();
  const ejs = s.ejercicios.map(e => prescribir(e, sem));
  return pagina({
    titulo: 'Entender tu sesión', padre: `programa/sesion/${i}`, sub: esc(s.nombre),
    cuerpo: htmlCiencia({ nombre: s.nombre, ejercicios: ejs }, estado.perfil, sem),
  });
}

function programaMiaCiencia(i) {
  const s = estado.misSesiones[i];
  if (!s) return null;
  return pagina({
    titulo: 'Entender tu sesión', padre: `programa/mia/${i}`, sub: esc(s.nombre),
    cuerpo: htmlCiencia({ nombre: s.nombre, ejercicios: s.ejercicios }, estado.perfil, null),
  });
}

function sesionCiencia() {
  const s = estado.enCurso;
  if (!s) return null;
  return pagina({
    titulo: 'Entender tu sesión', padre: 'sesion', sub: esc(s.nombre),
    cuerpo: htmlCiencia({ nombre: s.nombre, ejercicios: s.ejercicios }, estado.perfil, s.semana || (s.fase ? s.fase.semana : null)),
  });
}

// =====================================================================
// Tu entrenador: explicaciones, adaptación en tiempo real y chat
// ---------------------------------------------------------------------
// El motor (js/coach.js) funciona siempre, sin conexión. Si el usuario
// conecta un IA externa real (js/llm.js), el chat lo usa; si falla,
// se responde con la respuesta sin conexión para que nunca te quedes sin respuesta.
// =====================================================================

// Resumen de la sesión en curso para el contexto de tu entrenador (fase H):
// datos reales del estado, sin inventar nada si no hay sesión.
function sesionEnCursoCoach() {
  const s = estado.enCurso;
  if (s) {
    const pos = actual();
    return {
      tipo: 'entrenamiento',
      nombre: s.nombre,
      ejercicioActual: pos ? nombreEj(s.ejercicios[pos.i].id) : null,
      seriesHechas: s.ejercicios.reduce((t, e) => t + e.series.filter(r => r.hecho).length, 0),
      seriesTotal: s.ejercicios.reduce((t, e) => t + e.series.length, 0),
      pausada: Boolean(s.pausado),
    };
  }
  const c = estado.carreraEnCurso;
  if (c) {
    return {
      tipo: 'running',
      nombre: c.nombre,
      bloquesHechos: c.bloques.filter(b => b.hecho).length,
      bloquesTotal: c.bloques.length,
      pausada: Boolean(c.pausado),
    };
  }
  return null;
}

// Contexto de tu entrenador a partir del estado actual (y de la sesión en curso, si la hay).
function coachContexto(extras = {}) {
  const ctx = construirContextoCoach(estado, metasNutricion() || {}, {
    semana: extras.semana || estado.enCurso?.fase?.semana || semanaDe(),
    // Las recetas propias también están disponibles para tu entrenador.
    recetas: todasRecetas(),
    ...extras,
  });
  // Fase H: tu entrenador sabe desde qué pantalla le preguntan y si hay una
  // sesión en curso (de fuerza o de running). construirContextoCoach no
  // copia estos campos, así que se añaden aquí, sobre el mismo contexto.
  ctx.pantalla = extras.pantalla || ruta() || 'hoy';
  ctx.sesionEnCurso = extras.sesionEnCurso !== undefined ? extras.sesionEnCurso : sesionEnCursoCoach();
  // El detalle nutricional viaja con el mismo contexto del motor de siempre:
  // ni segundo chatbot ni prompt paralelo. Separa dato real de estimación.
  ctx.nutricionDetalle = extras.nutricionDetalle || contextoNutricionalCoach();
  // FASE 9 · PARTE 4: el resumen de adaptación entra en el MISMO contexto del
  // coach; no es otro chatbot ni otro prompt. Solo se incluye si hay datos.
  const ad = adaptacionEstado();
  const resumenAdaptacion = contextoParaCoach({
    analisis: ad.ultimoAnalisis, propuestas: ad.historial, metas: metasNutricion(),
  });
  if (resumenAdaptacion) ctx.adaptacion = resumenAdaptacion;
  // FASE 7: contexto integral calculado SOLO cuando alguien lo pide (enviar
  // una pregunta o abrir la vista de tu entrenador). panelCoach() no lo toca, para
  // no añadir trabajo en cada repetición de una sesión en curso.
  let integral = extras.integral || null;
  Object.defineProperty(ctx, 'integral', {
    configurable: true,
    get() {
      if (!integral) integral = contextoIntegralCoach(estado, {
        hoy: hoy(), metas: metasNutricion(), macroDe: macrosEntrada, microDe: microsEntrada, vasoMl: VASO_ML,
      });
      return integral;
    },
  });
  return ctx;
}

// Qué motor de conversación está disponible ahora mismo:
// 'clave' (modelo propio) > 'servidor' (IA incluida con tu cuenta) > 'local'.
function motorCoach() {
  const cfg = leerConfig();
  if (cfg.proveedor && cfg.clave) return { tipo: 'clave', nombre: PROVEEDORES[cfg.proveedor]?.nombre || 'IA conectada' };
  if (haySesionNube()) return { tipo: 'servidor' };
  return { tipo: 'local' };
}

// Renderizador seguro de un texto del modelo: negritas, código y listas.
function markdownSeguro(texto) {
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');
  const out = [];
  let enLista = false;
  for (const cruda of String(texto ?? '').split('\n')) {
    const l = cruda.trim();
    if (!l) { if (enLista) { out.push('</ul>'); enLista = false; } continue; }
    if (/^[-*•]\s+/.test(l)) {
      if (!enLista) { out.push('<ul class="ciencia-puntos">'); enLista = true; }
      out.push(`<li>${inline(l.replace(/^[-*•]\s+/, ''))}</li>`);
    } else {
      if (enLista) { out.push('</ul>'); enLista = false; }
      out.push(`<p>${inline(l)}</p>`);
    }
  }
  if (enLista) out.push('</ul>');
  return out.join('');
}

const soloTexto = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// Una sugerencia de tu entrenador, con su acción para confirmar o descartar.
function tarjetaSugerencia(sug, { i = null } = {}) {
  const conAccion = sug.accion && sug.accion.tipo && sug.accion.tipo !== 'nada';
  return `<div class="coach-sug" data-sug="${esc(sug.id)}">
    <span class="cs-ic">${icoDe(sug.icono)}</span>
    <div class="cs-t">
      <b>${esc(sug.titulo)}</b>
      <p>${esc(sug.texto)}</p>
      <details class="cs-por"><summary>¿Por qué?</summary><p>${esc(sug.motivo)}</p></details>
    </div>
    <div class="cs-acc">
      <button class="btn ${conAccion ? '' : 'sec'} peq" ${conAccion
        ? `data-a="coachAccion" data-acc="${esc(JSON.stringify(sug.accion))}"`
        : `data-a="coachIgnorar"`} data-sug="${esc(sug.id)}" ${i != null ? `data-i="${i}"` : ''}>${esc(sug.label || 'Vale')}</button>
      ${conAccion ? `<button class="enlace cs-x" data-a="coachIgnorar" data-sug="${esc(sug.id)}">Ignorar</button>` : ''}
    </div>
  </div>`;
}

// Panel que aparece dentro de la sesión, sobre el ejercicio en curso.
function panelCoach(pos) {
  const s = estado.enCurso;
  if (!s) return '';
  const ctx = coachContexto();
  const minutos = Math.round(tiempoSesion() / 60);
  const lista = [];
  let expl = '';
  if (pos) {
    const item = s.ejercicios[pos.i];
    const viva = sugerenciaEnVivo(item, estado.perfil, ctx);
    if (viva) lista.push({ ...viva, i: pos.i });
    // Explicación «cuánto y por qué» del ejercicio actual. En la sesión las
    // series son filas, así que se le pasa el número de series efectivas.
    const nSeries = seriesEfectivas(item.series || []).length;
    const e = explicarEjercicio({ ...item, series: nSeries }, estado.perfil, ctx.semana, ctx);
    expl = `<details class="coach-expl"><summary>¿Cuánto y por qué este ejercicio?</summary>${e.html}</details>`;
  }
  lista.push(...sugerenciasSesion(s, estado.perfil, ctx, { minutos }));
  const visibles = lista.filter(x => !ui.coachIgnorados.includes(x.id));
  // Fase I: la explicación y las sugerencias van plegadas tras la lista de
  // ejercicios; preguntar vive en el botón fijo de la cabecera (2.60), sin
  // tapar la tabla de series ni el descanso.
  if (!expl && !visibles.length) return '';
  return `<details class="coach-panel">
    <summary class="coach-panel-t">Tu coach · explicación y sugerencias${visibles.length ? ` (${visibles.length})` : ''}</summary>
    ${expl}
    ${visibles.map(x => tarjetaSugerencia(x, { i: x.i ?? null })).join('')}
  </details>`;
}

// Pregunta contextual de la sesión (fase H): desde la 2.60 la lleva el
// botón fijo de la cabecera de sesión como primer chip de la hoja.
function sugerenciaCoachSesion(pos) {
  const s = estado.enCurso;
  if (!s) return '';
  if (s.pausado) return '¿Cómo ha ido mi sesión hasta ahora?';
  const item = pos ? s.ejercicios[pos.i] : null;
  const conPeso = item && item.tipo !== 'tiempo' && porId[item.id]?.equipo?.length;
  return item
    ? (conPeso ? `¿Por qué este peso en ${nombreEj(item.id)}?` : `¿Por qué este objetivo en ${nombreEj(item.id)}?`)
    : '¿Cómo ha ido mi sesión?';
}

// Aplica la acción de una sugerencia. Solo se ejecuta si el usuario la confirma.
function coachAplicar(d) {
  let accion = { tipo: 'nada' };
  try { accion = JSON.parse(d.acc || '{}'); } catch { /* descriptor ilegible: se ignora */ }
  const i = Number(d.i);
  const s = estado.enCurso;
  const e = Number.isInteger(i) ? s?.ejercicios?.[i] : null;
  const descartar = () => { if (d.sug && !ui.coachIgnorados.includes(d.sug)) ui.coachIgnorados.push(d.sug); };
  switch (accion.tipo) {
    case 'carga': case 'cargaFija': {
      if (!e) break;
      e.series.filter(r => !r.hecho && !r.tabata).forEach(r => {
        if (accion.tipo === 'cargaFija') { r.kgSug = accion.kg; if (r.kg != null) r.kg = accion.kg; }
        else {
          r.kgSug = Math.max(0, Math.round(((Number(r.kgSug) || 0) + accion.delta) * 2) / 2);
          if (r.kg != null) r.kg = Math.max(0, Math.round((Number(r.kg) + accion.delta) * 2) / 2);
        }
      });
      descartar(); guardar(); render();
      toast(`Carga ajustada en ${nombreEj(e.id)}`);
      return;
    }
    case 'descanso': {
      if (!e) break;
      e.descanso = Math.max(0, Math.round(((Number(e.descanso) || 0) + accion.delta) / 5) * 5);
      descartar(); guardar(); render();
      toast(`Descanso de ${nombreEj(e.id)}: ${e.descanso} s`);
      return;
    }
    case 'objetivoTiempo': {
      if (!e) break;
      const nuevo = Math.max(5, (Number(e.repsMax) || 30) + accion.delta);
      e.repsMax = nuevo; e.repsMin = Math.max(5, (Number(e.repsMin) || nuevo) + accion.delta);
      e.series.filter(r => !r.hecho).forEach(r => { r.objetivo = nuevo; });
      descartar(); guardar(); render();
      toast(`Objetivo: ${nuevo} s`);
      return;
    }
    case 'saltarFinal': {
      if (!s) break;
      s.ejercicios = s.ejercicios.filter(x => !((x.final || x.metodo === 'tabata') && x.series.some(r => !r.hecho)));
      descartar(); guardar(); render();
      toast('Bloque final quitado de esta sesión');
      return;
    }
    case 'planificadorAnadir': {
      const r = recetaPorId(accion.recetaId);
      const e = r ? crearEntradaReceta(r, { racion: Number(accion.racion) || 1 }) : null;
      if (e) {
        const fecha = /^\d{4}-\d{2}-\d{2}$/.test(accion.fecha) ? accion.fecha : diaNutri();
        const comida = COMIDAS[accion.comida] ? accion.comida : 'cena';
        estado.planComidas = anadirEntradaPlan(estado.planComidas, fecha, comida, e);
        ui.planFecha = fecha;
        descartar(); guardar(); render();
        toast(`Añadido al plan del ${fmtCorta(fecha)}`);
      } else { descartar(); render(); }
      return;
    }
    case 'diarioAnadir': {
      // Fase K: el coach propone y la persona decide con el botón. Se añade
      // al diario de hoy con las mismas entradas de siempre.
      const comida = COMIDAS[accion.comida] ? accion.comida : 'cena';
      const entrada = accion.entradaTipo === 'receta'
        ? (() => { const r = recetaPorId(accion.id); return r ? crearEntradaReceta(r, { racion: Number(accion.racion) || 1 }) : null; })()
        : crearEntradaAlimento(accion.id, Number(accion.gramos) || undefined);
      if (entrada) {
        ui.diaNutri = hoy();
        anadirEntrada(comida, entrada, hoy());
        toast(`${accion.nombre || entrada.nombre} añadido a ${COMIDAS[comida].nombre.toLowerCase()} de hoy`);
      } else toast('No he podido añadirlo: ya no está en el catálogo.');
      return;
    }
    case 'diarioAnadirVarios': {
      // Registro dictado/escrito al coach: solo se guarda al pulsar
      // «Añadir a…» en la propuesta, y una sola vez por propuesta.
      const hechas = estado.registroCoachHechos = Array.isArray(estado.registroCoachHechos) ? estado.registroCoachHechos : [];
      if (accion.propuesta && hechas.includes(accion.propuesta)) { toast('Esa propuesta ya la añadiste a tu diario.'); return; }
      const comida = COMIDAS[accion.comida] ? accion.comida : 'cena';
      const entradas = (accion.items || [])
        .map(i => crearEntradaAlimento(i.id, Number(i.gramos) || undefined))
        .filter(Boolean);
      if (!entradas.length) { toast('No he podido añadirlo: ya no está en el catálogo.'); return; }
      if (accion.propuesta) { hechas.push(accion.propuesta); estado.registroCoachHechos = hechas.slice(-30); }
      ui.diaNutri = hoy();
      entradas.forEach(e => anadirEntrada(comida, e, hoy()));
      toast(`${entradas.length} ${entradas.length === 1 ? 'alimento añadido' : 'alimentos añadidos'} a ${COMIDAS[comida].nombre.toLowerCase()} de hoy`);
      return;
    }
    case 'perfil': ir('ajustes/perfil'); return;
    case 'nutricion': ir('nutricion/objetivos'); return;
    default: descartar(); render(); return;
  }
}

function coachIgnorar(id) {
  if (id && !ui.coachIgnorados.includes(id)) ui.coachIgnorados.push(id);
  render();
}

// =====================================================================
// Fase H: acceso a tu entrenador en contexto (hoja sobre la pantalla actual)
// ---------------------------------------------------------------------
// La hoja reutiliza el diálogo modal existente y el MISMO chat de siempre
// (ui.coachChat / estado.coachChat y coachEnviar): no hay otro historial.
// Al abrirla no se toca la pantalla de debajo —ni su scroll, ni su
// formulario, ni la sesión— y al cerrarla se vuelve exactamente ahí,
// con el foco en el botón que la abrió (lo hace modal()).
// =====================================================================


// Entrada del coach, una sola para la hoja en contexto y las dos
// pantallas: texto + dictado por voz si el navegador lo permite. El
// micrófono solo se activa al pulsar; el texto dictado queda en el campo
// para revisarlo antes de enviar, nunca se envía solo.
function hayDictadoVoz() {
  return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}
function formCoachHTML(id, placeholder, aria) {
  const micro = hayDictadoVoz()
    ? `<button type="button" class="btn sec coach-micro" data-a="coachDictar" data-f="${id}" aria-label="Dictar por voz. En Chrome el audio va a Google; DanTal no lo guarda" title="Dictar por voz">${ico('microfono')}</button>`
    : '';
  // 2.70: el aviso de privacidad del dictado no roba altura de lectura
  // siempre: aparece al usar el micrófono (dictarAlCoach lo muestra y
  // queda visible) y va en la etiqueta accesible del botón.
  const aviso = hayDictadoVoz()
    ? `<p class="tenue coach-dictado-aviso" ${ui.coachDictadoAviso ? '' : 'hidden'}>Al dictar, tu navegador pasa la voz a texto (en Chrome el audio va a Google; DanTal no lo guarda).</p>`
    : '';
  return `<form id="${id}" class="coach-entrada">
      <input type="text" name="q" value="${esc(ui.coachBorrador || '')}" placeholder="${esc(placeholder)}" autocomplete="off" enterkeyhint="send" aria-label="${esc(aria)}">
      ${micro}
      <button class="btn" type="submit" aria-label="Enviar">➤</button>
    </form>${aviso}`;
}
let reconocimientoVoz = null;
function dictarAlCoach(formId) {
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const campo = document.querySelector(`#${formId} input[name=q]`);
  if (!Rec || !campo) { toast('Este navegador no permite dictar aquí; usa el micrófono de tu teclado.'); return; }
  try { reconocimientoVoz?.stop(); } catch { /* ya parado */ }
  const rec = new Rec();
  reconocimientoVoz = rec;
  rec.lang = 'es-ES';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  ui.coachDictadoAviso = true;
  const avisoEl = document.querySelector(`#${formId}`)?.parentElement?.querySelector('.coach-dictado-aviso')
    || document.querySelector('.coach-dictado-aviso');
  if (avisoEl) avisoEl.hidden = false;
  toast('Escuchando… En Chrome el audio va a Google; DanTal no lo guarda. Revisa el texto antes de enviarlo.');
  rec.onresult = ev => {
    const texto = ev.results?.[0]?.[0]?.transcript?.trim();
    if (texto) {
      campo.value = campo.value ? `${campo.value.trim()} ${texto}` : texto;
      guardarBorradorCoach(campo.value);
      campo.focus();
      campo.setSelectionRange(campo.value.length, campo.value.length);
    }
  };
  rec.onerror = ev => {
    toast(ev.error === 'not-allowed' || ev.error === 'service-not-allowed'
      ? 'Sin permiso de micrófono no puedo dictar; puedes escribir o usar el micrófono de tu teclado.'
      : 'No te he entendido; inténtalo otra vez o escribe la frase.');
  };
  try { rec.start(); } catch { toast('No he podido abrir el micrófono; escribe la frase o usa el dictado de tu teclado.'); }
}

function coachHojaHTML() {
  // 2.67: sin nota repetida y chips solo para empezar la conversación;
  // con mensajes ya en curso no compiten con lo que se está hablando.
  const chips = ui.coachChat.length ? [] : chipsCoachDisponibles(ui.coachHoja?.chips || []).slice(0, 3);
  // 2.70: «Nueva conversación» arriba, junto al título y compacta
  // (44 px táctiles): en el pie robaba altura de lectura a la respuesta.
  return `<div class="coach-hoja-cab"><h2 class="registro-tit"><span aria-hidden="true">✦</span> Tu coach</h2>
    ${ui.coachChat.length ? '<button type="button" class="enlace coach-nueva" data-a="coachLimpiar">Nueva conversación</button>' : ''}</div>
    <div class="coach-chat coach-hoja-chat" id="coachChat" role="log" aria-live="polite" aria-label="Conversación con tu coach">
      ${coachChatHTML('<div class="chat-b coach"><p>¡Hola! Pregúntame por tu entrenamiento, tu comida o cómo funciona DanTal.</p></div>')}
      ${ui.coachPensando ? '<div class="chat-b coach pensando" aria-label="Tu coach está pensando"><span></span><span></span><span></span></div>' : ''}
    </div>
    ${chips.length ? `<div class="chips coach-chips coach-hoja-chips">${chips.map(q => `<button type="button" class="chip" data-a="coachPreg" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : ''}
    ${formCoachHTML('formCoachHoja', 'Pregunta o dicta tu comida…', 'Escribe tu pregunta')}`;
}

function abrirCoachHoja(sugerencia = '') {
  const ctx = coachContexto();
  const chips = [...new Set([sugerencia, ...preguntasSugeridas(ctx)].filter(Boolean))].slice(0, 3);
  ui.coachHoja = { chips };
  modal(coachHojaHTML(), { clase: 'coach-hoja-dialog' });
  ajustarHojaCoachAlTeclado();
  desplazarCoachAlInicio($('#coachChat'));
  // Sin abrir el teclado de golpe: el foco va al cierre y los chips quedan
  // a la vista; tocar el campo abre el teclado cuando Daniel quiera.
  $('#modal .cerrar-x')?.focus();
}

// 2.70: la hoja sigue al área visible real (visualViewport): con el
// teclado abierto se encoge a lo que se ve y el campo queda justo sobre
// el teclado; sin teclado aprovecha casi toda la pantalla. Sin
// visualViewport manda el CSS (100dvh), como hasta ahora.
function ajustarHojaCoachAlTeclado() {
  const d = $('#modal');
  const vv = window.visualViewport;
  if (!d?.open || !d.classList.contains('coach-hoja-dialog') || !vv) return;
  d.style.setProperty('--coach-vv-h', `${Math.round(vv.height)}px`);
  d.style.transform = vv.offsetTop ? `translateY(${Math.round(vv.offsetTop)}px)` : '';
}
let hojaCoachEscuchaTeclado = false;
function escucharTecladoHojaCoach() {
  if (hojaCoachEscuchaTeclado || !window.visualViewport) return;
  hojaCoachEscuchaTeclado = true;
  window.visualViewport.addEventListener('resize', ajustarHojaCoachAlTeclado);
  window.visualViewport.addEventListener('scroll', ajustarHojaCoachAlTeclado);
}

// 2.70: al llegar la respuesta se lee DESDE SU PRINCIPIO (tu pregunta y
// el inicio de la respuesta), no desde el final: antes se saltaba al
// fondo y una respuesta larga quedaba cortada a media frase. Si todo
// cabe, no hay salto. La marca la pone coachChatHTML en tu última
// pregunta; sin marca (bienvenida) se va al final, como siempre.
function desplazarCoachAlInicio(chat) {
  if (!chat) return;
  const maximo = Math.max(0, chat.scrollHeight - chat.clientHeight);
  if (!maximo) { chat.scrollTop = 0; return; }
  const inicio = chat.querySelector?.('.coach-ultimo-inicio');
  if (!inicio) { chat.scrollTop = maximo; return; }
  const destino = inicio.offsetTop - chat.offsetTop - 4;
  chat.scrollTop = Math.max(0, Math.min(maximo, destino));
}

// Repinta SOLO la hoja (la pantalla de debajo ni se re-renderiza): así el
// scroll, el formulario y la tabla de series quedan intactos al responder.
function pintarCoachHoja() {
  const d = $('#modal');
  const cont = d?.querySelector('.modal-cont');
  if (!ui.coachHoja || !d?.open || !cont) { render(); return; }
  const focoEnCampo = document.activeElement?.closest?.('#formCoachHoja');
  // 2.70: tras enviar no se devuelve el foco al campo: el teclado se
  // cierra y la hoja recupera toda su altura para leer la respuesta
  // desde el principio. Tocar el campo vuelve a escribir cuando quiera.
  const leerRespuesta = ui.coachLeerRespuesta;
  cont.innerHTML = `<button class="cerrar-x" data-a="cerrar" aria-label="Cerrar"><span aria-hidden="true">✕</span> Cerrar</button>${coachHojaHTML()}`;
  ajustarHojaCoachAlTeclado();
  desplazarCoachAlInicio($('#coachChat'));
  if (focoEnCampo && !leerRespuesta) {
    const campo = $('#formCoachHoja input[name=q]');
    campo?.focus();
    campo?.setSelectionRange(campo.value.length, campo.value.length);
  } else if (leerRespuesta) {
    document.activeElement?.blur?.();
  } else {
    $('#modal .cerrar-x')?.focus();
  }
}

// Enlaces a rutas reales que puede traer la respuesta local (fase H):
// solo rutas hash internas con forma válida; nada externo ni inventado.
function enlacesCoachValidos(enlaces) {
  if (!Array.isArray(enlaces)) return [];
  return enlaces
    .filter(e => e && typeof e.ruta === 'string' && /^[\w-]+(\/[\w-]+)*$/.test(e.ruta) && String(e.texto || '').trim())
    .slice(0, 4)
    .map(e => ({ ruta: e.ruta, texto: String(e.texto).trim() }));
}

// 2.68: historial limpio. Se pinta solo el último intercambio (desde
// tu última pregunta) y lo anterior queda plegado en «Conversación
// anterior», sin deslizar entre respuestas viejas. El historial se
// sigue guardando (60) y la IA recibe los últimos 12 mensajes; además
// «Nueva conversación» está a un toque también en la hoja.
function coachChatHTML(vacioHTML) {
  if (!ui.coachChat.length) return vacioHTML;
  let corte = ui.coachChat.length - 1;
  while (corte > 0 && ui.coachChat[corte].rol !== 'usuario') corte--;
  const anteriores = ui.coachChat.slice(0, corte);
  const ultimos = ui.coachChat.slice(corte);
  const plegado = anteriores.length
    ? `<details class="coach-anterior"><summary>Conversación anterior (${anteriores.length} ${anteriores.length === 1 ? 'mensaje' : 'mensajes'})</summary>${anteriores.map(burbujaChat).join('')}</details>`
    : '';
  return plegado + ultimos.map((m, i) => burbujaChat(m, i === 0 ? ' coach-ultimo-inicio' : '')).join('');
}

function burbujaChat(m, extraClase = '') {
  if (m.rol === 'usuario') return `<div class="chat-b usuario${extraClase}"><p>${esc(m.texto)}</p></div>`;
  let cuerpo;
  if (m.error) cuerpo = `<p class="chat-error">${ico('aviso')} ${esc(m.texto)}</p>`;
  else if (m.html) cuerpo = m.html;
  // 2.76: también al pintar, para que el historial guardado por
  // versiones anteriores no siga enseñando rutas internas.
  else cuerpo = markdownSeguro(limpiarRutasCoach(m.texto));
  const enlaces = enlacesCoachValidos(m.enlaces);
  const enlacesHTML = enlaces.length ? `<span class="chat-enlaces">${enlaces.map(e =>
    `<button type="button" class="chat-enlace" data-a="coachEnlace" data-v="${esc(e.ruta)}">${esc(e.texto)}<span aria-hidden="true">›</span></button>`).join('')}</span>` : '';
  const etiqueta = m.local ? 'Respuesta local'
    : m.fuente === 'servidor' ? 'IA de DanTal'
      : m.fuente === 'clave' ? 'IA conectada' : '';
  return `<div class="chat-b coach${extraClase}">${cuerpo}${enlacesHTML}${etiqueta ? `<span class="chat-fuente">${etiqueta}</span>` : ''}</div>`;
}

function mensajeBienvenidaCoach(ctx) {
  return `<div class="chat-b coach">
    <p>¡Hola! Soy tu coach de DanTal. Te explico <b>cuánto</b> y <b>por qué</b> de tu programa, y lo adapto a cómo vas. Nada cambia sin tu permiso.</p>
    <p class="tenue">${ctx.sesiones ? `Llevas ${ctx.sesiones} sesiones y una racha de ${ctx.racha} semanas.` : 'Cuando registres tus primeras sesiones tendré más que decirte.'}</p>
  </div>`;
}

// Envía una pregunta a tu entrenador: usa el IA externa si está conectado y, si falla,
// responde siempre la respuesta sin conexión.
async function coachEnviar(texto) {
  const q = String(texto || '').trim();
  if (!q || ui.coachPensando) return;
  // 2.66: el campo se limpia en cuanto se envía y el indicador de
  // «pensando» sale al momento. Si algo falla, la pregunta vuelve al
  // campo para reintentarla o corregirla: no se pierde.
  guardarBorradorCoach('');
  ui.coachChat.push({ rol: 'usuario', texto: q });
  ui.coachPensando = true;
  ui.coachLeerRespuesta = true; // 2.70: teclado cerrado para leer (hoja)
  ui.coachDictadoAviso = false; // la ayuda del dictado ya se vio; no roba lectura
  const pintar = () => { if (ui.coachHoja && $('#modal')?.open) pintarCoachHoja(); else render(); };
  pintar();
  // Fase J: recetas y alimentos completos para responder de nutrición;
  // si no están descargados y no hay conexión, responde con la base.
  try { await cargarCatalogosAlimentos(); } catch { /* sin catálogos se responde con la base */ }
  const ctx = coachContexto();
  // La respuesta local se calcula una sola vez: sirve para decidir el
  // camino y como red de seguridad si la IA no puede responder.
  let respuestaLocal = null;
  try {
    const r = responder(q, ctx);
    const enlaces = enlacesCoachValidos(r.enlaces);
    respuestaLocal = {
      rol: 'coach',
      texto: `${r.titulo}. ${soloTexto(r.html)}`,
      html: `<b class="chat-titulo">${esc(r.titulo)}</b>${r.html}`,
      local: true,
      ...(enlaces.length ? { enlaces } : {}),
      ...(r.local ? { app: true } : {}),
    };
  } catch { respuestaLocal = null; }
  // Con la hoja en contexto abierta se repinta solo la hoja; en la pantalla
  // de tu entrenador (o la nutricional) se re-renderiza como siempre.
  const terminar = async añadir => {
    ui.coachChat.push(...añadir.filter(Boolean));
    estado.coachChat = ui.coachChat.slice(-60);
    // Los mensajes nuevos se materializan y persisten antes de seguir; si
    // no se puede, la puerta queda bloqueada con el motivo en claro.
    await prepararIdentidades(usuarios.activo, estado);
    ui.coachChat = estado.coachChat;
    ui.coachPensando = false;
    pintar();
    ui.coachLeerRespuesta = false;
  };
  const errorLocal = { rol: 'coach', error: true, texto: 'No he podido responder. Tu pregunta queda en el campo para reintentarla.' };
  // Fase H: si la respuesta sin conexión ya sabe la respuesta y trae enlaces a rutas
  // reales (tema de la app), se responde al momento, sin esperar a la IA:
  // funciona sin cuenta, sin clave y sin conexión.
  // 2.68: solo secuestra la pregunta lo local SEGURO (app: tema de la
  // app o dato determinista). Tener enlaces ya no basta: una respuesta
  // local con enlaces pero sin seguridad dejaba a la IA sin llamarse
  // (la canela respondió Press de banca y ni llegó petición al servidor).
  if (respuestaLocal?.app && respuestaLocal.enlaces?.length) {
    guardarBorradorCoach('');
    await terminar([respuestaLocal]);
    return;
  }
  if (motorCoach().tipo === 'local' || !finalidadAutorizada(estado, 'analitica_ia')) {
    if (motorCoach().tipo !== 'local' && respuestaLocal) {
      respuestaLocal = { ...respuestaLocal, texto: `${respuestaLocal.texto} (Sin IA: no la has autorizado; actívala en Perfil · Privacidad.)` };
    }
    if (!respuestaLocal) guardarBorradorCoach(q);
    await terminar([respuestaLocal || errorLocal]);
    return;
  }
  // Sin red no se finge una respuesta del servicio: se dice claro y se
  // entrega solo la respuesta dla respuesta sin conexión, que sí funciona offline.
  if (navigator.onLine === false) {
    guardarBorradorCoach(q);
    await terminar([
      { rol: 'coach', error: true, texto: 'Sin conexión: te respondo con lo que sé sin IA.' },
      respuestaLocal || errorLocal,
    ]);
    return;
  }
  // 2.68: a la IA va el contexto reciente (últimos 12 mensajes), no
  // todo el historial acumulado: basta para seguir la conversación.
  const mensajes = ui.coachChat.filter(m => m.texto).slice(-12).map(m => ({ rol: m.rol, texto: m.texto }));
  let res;
  try {
    res = await chatear({ mensajes, contexto: resumenParaIA(ctx) });
  } catch (e) {
    res = { ok: false, error: e?.message || 'La IA no ha podido responder.' };
  }
  if (res.ok) {
    guardarBorradorCoach('');
    await terminar([{ rol: 'coach', texto: res.texto, fuente: res.fuente }]);
    return;
  }
  // Fallo del servicio (429 de límite, clave inválida, 502, espera
  // agotada…): se muestra el error tal cual, la pregunta vuelve al campo
  // para reintentarla y se etiqueta la respuesta local como local.
  guardarBorradorCoach(q);
  await terminar([
    { rol: 'coach', error: true, texto: res.error },
    respuestaLocal || errorLocal,
  ]);
}

// Preguntas que usan el contexto integral sin crear otra conversación.
const PREGUNTAS_INTEGRALES = [
  '¿Cómo va mi nutrición respecto a mis entrenamientos?',
  '¿Estoy cumpliendo mis objetivos nutricionales?',
  'Resúmeme el consumo de suplementos del último mes',
  '¿Qué componentes tiene el suplemento que registré?',
  '¿Qué relación hay entre mi frecuencia de entrenamiento y mi evolución?',
  '¿Qué datos faltan para analizarme mejor?',
];

function chipsCoachDisponibles(preguntas) {
  return preguntas.filter(q => !ui.coachChat.some(m => m.rol === 'usuario' && m.texto === q));
}

function periodoCoachHTML(integral) {
  const p = integral?.periodo || {};
  const n = integral?.nutricion || {};
  const t = integral?.entrenamiento || {};
  const c = integral?.carrera || {};
  return `<div class="coach-datos-periodo" role="status">
    <b>Periodo de datos:</b> ${esc(p.etiqueta || 'sin datos')} · ${n.diasRegistrados || 0} días con comidas · ${t.sesiones || 0} ${t.sesiones === 1 ? 'sesión' : 'sesiones'} · ${c.resumen?.veces || 0} ${c.resumen?.veces === 1 ? 'carrera' : 'carreras'}.
    <span class="tenue">Tu coach recibe resúmenes agregados, no todo el historial.</span>
  </div>`;
}

function faltantesCoachHTML(integral) {
  const falt = Array.isArray(integral?.faltantes) ? integral.faltantes : [];
  if (!falt.length) return '';
  return `<p class="coach-faltantes">${ico('aviso')} <b>Datos que faltan:</b> ${esc(falt.join('; '))}. Sin ellos no saco conclusiones.</p>`;
}

function avisoCoachOffline(motor) {
  if (motor.tipo === 'local' || navigator.onLine !== false) return '';
  return `<p class="aviso-coach-offline" role="status">${ico('aviso')} Sin conexión: la IA no puede generar una respuesta nueva. Puedes consultar el historial y seguir escribiendo; tu texto se conserva al recuperar la red.</p>`;
}

function coach() {
  const ctx = coachContexto();
  const integral = ctx.integral;
  const motor = motorCoach();
  const semana = sugerenciasSemana(ctx).filter(x => !ui.coachIgnorados.includes(x.id));
  const chips = ui.coachChat.length ? [] : chipsCoachDisponibles([...preguntasSugeridas(ctx), ...PREGUNTAS_INTEGRALES]).slice(0, 4);
  const sub = motor.tipo === 'clave' ? `IA conectada · ${esc(motor.nombre)}`
    : motor.tipo === 'servidor' ? 'IA de DanTal incluida · servidor seguro'
      : 'Tu coach, siempre disponible';
  const cta = motor.tipo !== 'local' ? ''
    : !haySesionNube()
      ? `<a class="tarjeta enlace-tarjeta coach-cta" href="#login">
        <span class="celda-t"><b>Entra en tu cuenta para usar la IA incluida ${ico('brillo')}</b><small>Sin claves ni configuración: responde desde el servidor de DanTal.</small></span><span class="chev">›</span></a>`
      : `<a class="tarjeta enlace-tarjeta coach-cta" href="#ajustes/coach">
        <span class="celda-t"><b>¿Quieres conversar con un IA externa?</b><small>Conecta tu clave de OpenAI, Gemini o Claude. Es opcional.</small></span><span class="chev">›</span></a>`;
  return pagina({
    titulo: 'Tu coach',
    // Mismo patrón de vuelta que el resto de la app (2.76): la cabecera
    // dice adónde vuelves; el origen real manda y Hoy es el padre en
    // entrada directa.
    padre: ui.coachOrigen || 'hoy',
    sinCoach: true,
    sub,
    extra: `<button class="icono con-texto" data-a="ir" data-v="ajustes/coach" title="Configuración de tu coach con IA" aria-label="Configuración de tu coach con IA">${ico('ajustes')} Ajustes</button>`,
    cuerpo: `
      ${avisoCoachOffline(motor)}
      ${ui.coachChat.length ? '' : periodoCoachHTML(integral) + faltantesCoachHTML(integral)}
      <div class="coach-chat" id="coachChat">
        ${coachChatHTML(mensajeBienvenidaCoach(ctx))}
        ${ui.coachPensando ? '<div class="chat-b coach pensando"><span></span><span></span><span></span></div>' : ''}
      </div>
      ${formCoachHTML('formCoach', 'Pregúntame el cuánto y el porqué… o dicta tu comida', 'Escribe tu pregunta')}
      ${chips.length ? `<div class="chips coach-chips">${chips.map(q => `<button class="chip" data-a="coachPreg" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : ''}
      ${semana.length ? `<h2 class="coach-h">Sugerencias para tu semana</h2>${semana.map(x => tarjetaSugerencia(x)).join('')}` : ''}
      ${ui.coachChat.length ? '<button class="enlace centro bloque" data-a="coachLimpiar">' + ico('papelera') + ' Empezar una conversación nueva</button>' : ''}
      ${cta}
      <a class="btn sec bloque" href="#ajustes/idea">${ico('bombilla')} ¿Una idea o un problema?</a>
      <p class="tenue">DanTal no es un servicio médico. Ante cualquier duda de salud, consulta con un profesional.</p>
    `,
  });
}

function ajCoach() {
  const cfg = leerConfig();
  const prov = PROVEEDORES[cfg.proveedor];
  const ok = ui.coachIAOk;
  const motor = motorCoach();
  return pagina({
    titulo: 'Configuración de tu coach con IA', padre: 'ajustes', sub: 'Clave y cómo responde tu coach · la conversación es otra pantalla',
    cuerpo: `
      <div class="tarjeta">
        <h2>${ico('cerebro')} Cómo funciona</h2>
        <p>Tu coach de DanTal <b>ya funciona sin configurar nada</b>: te explica el cuánto y el porqué y adapta tus cargas con reglas basadas en tus datos.</p>
        <p>Para <b>conversar en lenguaje natural</b>, tu coach prueba estas vías en este orden:</p>
        <ol class="ciencia-puntos">
          <li><b>Tu propia clave</b> de OpenAI, Gemini, Claude… Si la configuras, esa manda.</li>
          <li><b>IA de DanTal</b> en el servidor: incluida al entrar con tu cuenta, sin claves y con un límite diario para cuidar el plan gratuito.</li>
          <li><b>Respuesta sin conexión</b>: responde siempre, incluso sin conexión y sin cuenta.</li>
        </ol>
        <p class="tenue">Si no hay cuenta o el servidor falla, el chat lo dice y responde con la respuesta sin conexión. En cualquier caso, nada cambia en tu programa sin tu permiso.</p>
      </div>
      <form id="formCoachIA" class="tarjeta">
        <h2>${ico('llave')} Tu clave de acceso de tu proveedor de IA (API)</h2>
        <label class="campo">Proveedor
          <select name="proveedor">
            <option value="">— Sin clave (usa la IA de DanTal o la respuesta sin conexión) —</option>
            ${Object.entries(PROVEEDORES).map(([k, p]) => `<option value="${k}" ${cfg.proveedor === k ? 'selected' : ''}>${esc(p.nombre)}</option>`).join('')}
          </select>
        </label>
        <label class="campo">Clave de acceso (API)
          <span class="clave-fila">
            <input type="password" name="clave" value="${esc(cfg.clave)}" placeholder="${prov ? esc(prov.claveEjemplo) : 'Pega aquí tu clave'}" autocomplete="off" spellcheck="false">
            <button type="button" class="icono" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la clave">${ICO_OJO}</button>
          </span>
        </label>
        <label class="campo">Modelo
          <input type="text" name="modelo" list="modelosIA" value="${esc(cfg.modelo)}" placeholder="${prov ? esc(prov.defecto) : 'modelo'}" autocomplete="off" spellcheck="false">
          <datalist id="modelosIA">${prov ? prov.modelos.map(m => `<option value="${esc(m)}"></option>`).join('') : ''}</datalist>
        </label>
        ${prov ? `<p class="tenue">Consigue tu clave en <a href="${prov.claveUrl}" target="_blank" rel="noopener">${esc(prov.nombre)}</a>. El modelo se puede escribir a mano.</p>` : ''}
        <div class="botones">
          <button class="btn" type="submit">Guardar</button>
          ${cfg.proveedor && cfg.clave ? '<button class="btn sec" type="button" data-a="coachIAProbar">Probar conexión</button>' : ''}
          ${cfg.proveedor ? '<button class="btn peligro" type="button" data-a="coachIABorrar">Quitar la clave</button>' : ''}
        </div>
        ${ok ? `<p class="aviso-ia ${ok.ok ? 'ok' : 'mal'}">${ok.ok ? `${ico('hecho')} Funciona: el modelo ha respondido.` : `${ico('aviso')} ${esc(ok.error)}`}</p>` : ''}
      </form>
      <p class="tenue">Tu clave se guarda <b>solo en este navegador</b>. No forma parte de tus datos, no se exporta y no se comparte. Si la usas, tus preguntas van directamente al proveedor que elijas y puede tener coste. Sin clave, la IA de DanTal usa una clave única guardada como secreto en el servidor: nunca aparece en la app ni en tu dispositivo.</p>
      <p class="tenue">Estado actual: <b>${motor.tipo === 'clave' ? `IA conectada (${esc(motor.nombre)})` : motor.tipo === 'servidor' ? 'IA de DanTal · servidor' : 'respuesta sin conexión'}</b>.</p>
    `,
  });
}

// Rediseño fase 1: sin botón flotante (tapaba contenido). Desde la 2.60 el
// acceso siempre visible es el botón de la cabecera fija; la estrella, la
// recomendación de Hoy y Perfil siguen llevando a la conversación completa.
function coachFab() {
  $('#coachFab')?.remove();
}

function programaCarta() {
  const p = estado.perfil;
  const prev = ui.cartaPrev;
  return pagina({
    titulo: 'Sesión a la carta', padre: 'programa/sesiones', sub: 'Entrena · Semana',
    cuerpo: `
      ${segmentosEntrena('semana')}
      <form id="formCarta" class="tarjeta">
        <label class="campo">Nombre<input type="search" name="nombre" value="${esc(prev?.nombre || 'Mi sesión')}" maxlength="40"></label>
        <fieldset><legend>¿Qué quieres trabajar?</legend><div class="chips">${Object.entries(MUSCULOS).map(([k, v]) => `<label class="chip"><input type="checkbox" name="musculos" value="${k}" ${prev?.musculos?.includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset>
        <fieldset><legend>¿Dónde?</legend><div class="chips">
          <label class="chip"><input type="radio" name="lugar" value="gimnasio" ${p.lugar === 'gimnasio' ? 'checked' : ''}>${ico('edificio')} Gimnasio</label>
          <label class="chip"><input type="radio" name="lugar" value="casa" ${p.lugar === 'casa' ? 'checked' : ''}>${ico('casa')} Casa (mi material)</label>
          <label class="chip"><input type="radio" name="lugar" value="corporal">${ico('musculo')} Sin material</label>
        </div></fieldset>
        <fieldset><legend>¿Cuánto tiempo tienes?</legend><div class="chips">${[20, 30, 45, 60, 75].map(d => `<label class="chip"><input type="radio" name="duracion" value="${d}" ${d === 45 ? 'checked' : ''}>${d} min</label>`).join('')}</div></fieldset>
        <button class="btn" type="submit">${ico('brillo')} Generar sesión</button>
      </form>
      ${prev ? `<section id="cartaPrev">
        <div class="fila"><h2>${esc(prev.nombre)}</h2>${badgeDuracion(prev)}</div>
        ${listaEjercicios(prev.ejercicios)}
        <div class="botones"><button class="btn" data-a="empezarCarta">${ico('play')} Empezar ahora</button><button class="btn sec" data-a="guardarCarta">${ico('estrella')} Guardar</button></div>
      </section>` : ''}
    `,
  });
}

// =====================================================================
// Vista: Sesión en curso (modo guiado)
// =====================================================================
function tiempoSesion() {
  const s = estado.enCurso;
  return (s.acumulado + (s.pausado ? 0 : Date.now() - s.reanudado)) / 1000;
}

function actual() {
  const s = estado.enCurso;
  for (let i = 0; i < s.ejercicios.length; i++) {
    const k = s.ejercicios[i].series.findIndex(r => !r.hecho);
    if (k !== -1) return { i, k };
  }
  return null;
}

function sesion() {
  const s = estado.enCurso;
  const total = s.ejercicios.reduce((t, e) => t + e.series.length, 0);
  const hechas = s.ejercicios.reduce((t, e) => t + e.series.filter(r => r.hecho).length, 0);
  const pos = actual();
  return `
    <div class="cab-fija">
      <header class="cab-sesion">
        <button class="icono" data-a="salirSesion" title="Salir (la sesión queda guardada)">‹ Salir</button>
        <div class="centro"><b>${esc(s.nombre)}</b><br><span id="crono" class="crono"></span></div>
        <button class="icono" data-a="pausa" title="${s.pausado ? 'Reanudar' : 'Pausar'}">${ico(s.pausado ? 'play' : 'pausa')}</button>
      </header>
      ${botonCoachFijo(sugerenciaCoachSesion(pos))}
    </div>
    <div class="progreso-ses"><i style="width:${total ? hechas / total * 100 : 0}%"></i></div>
    <p class="tenue centro">${hechas} de ${total} series${s.fase ? ` · Semana ${s.fase.semana} · ${s.fase.nombre}${s.fase.descarga ? ' (descarga)' : ''}` : ''}</p>
    ${s.pausado ? '<div class="alerta centro"><b>Sesión en pausa</b><br><button class="btn" data-a="pausa">Reanudar</button></div>' : ''}
    ${!pos ? '<p class="alerta centro"><b>Todas las series hechas.</b> Termina la sesión cuando quieras.</p>' : ''}
    <div class="fila"><h2>Ejercicios</h2><span class="tenue">Anterior · kilos · repeticiones</span></div>
    ${s.ejercicios.map((e, i) => {
      const ej = porId[e.id];
      const abierto = videoAbierto(ej);
      const hechasEj = e.series.filter(r => r.hecho).length;
      const completo = hechasEj === e.series.length;
      const cabecera = `
        <div class="ej-cab">
          ${iconoEjercicio(ej)}
          <div class="li-t"><span class="ej-nombre">${esc(nombreEj(e.id))}</span>
            ${e.metodo && e.metodo !== 'normal' && METODOS[e.metodo] ? `<span class="chip-mini alt">${METODOS[e.metodo].nombre}</span>` : ''}<br>
            <span class="tenue">${completo ? '✓ ' : ''}${hechasEj}/${e.series.length} series</span>
            ${tecnicaLinea(ej) ? `<br><span class="tenue tecnica-linea">${esc(tecnicaLinea(ej))}</span>` : ''}
            ${hechasEj ? '<br><span class="tenue motivo-cambio">⇄ No se puede cambiar: ya hay series hechas</span>' : ''}</div>
        </div>
        <div class="ej-acciones">
          <button class="btn-accion prim" data-a="detalle" data-id="${e.id}">${ico('play')} Cómo se hace</button>
          ${pos && pos.i !== i && e.series.some(r => !r.hecho) ? `<button class="btn-accion" title="Hacer este ejercicio ahora" data-a="irEj" data-i="${i}">${ico('play')} Hacer ahora</button>` : ''}
          ${hechasEj
            ? `<button class="btn-accion" disabled title="No se puede cambiar: ya hay series hechas" aria-label="Cambiar ejercicio no disponible: ya hay series hechas">⇄ Cambiar</button>`
            : `<button class="btn-accion" title="Cambiar ejercicio" data-a="cambiarSes" data-i="${i}">⇄ Cambiar</button>`}
        </div>`;
      const kTabata = e.series.findIndex(r => r.tabata && !r.hecho);
      const cuerpoEj = `
        ${abierto ? playerVideo(ej) : ''}
        ${kTabata !== -1 && !s.pausado ? `<button class="btn grande" data-a="tabata" data-i="${i}" data-k="${kTabata}">${ico('play')} Empezar los intervalos · 8 × 20 s trabajo / 10 s descanso</button>` : ''}
        ${tablaSeries(e, i)}
        ${e.tipo === 'tiempo' && e.series.some(r => !r.hecho) ? `<button class="btn sec" data-a="cronoSerie" data-s="${e.series.find(r => !r.hecho).objetivo}">Cronometrar ${e.series.find(r => !r.hecho).objetivo} s</button>` : ''}`;
      // Completado: fila-resumen plegada (se puede desplegar para corregir).
      if (completo && pos?.i !== i) return `
      <details class="tarjeta completo ejercicio-resumen">
        <summary><span class="fila resumen-fila">${iconoReal(ej)}<span class="celda-t"><b>${esc(nombreEj(e.id))}</b><small>✓ ${hechasEj}/${e.series.length} series · toca para ver o corregir</small></span><span class="chev" aria-hidden="true">›</span></span></summary>
        ${cabecera}
        ${cuerpoEj}
      </details>`;
      return `
      <div class="tarjeta ${pos?.i === i ? 'activo' : ''} ${completo ? 'completo' : ''}">
        ${cabecera}
        ${cuerpoEj}
      </div>`;
    }).join('')}
    ${!s.pausado ? panelCoach(pos) : ''}
    <details class="tarjeta plegable sesion-mas">
      <summary>Más opciones de la sesión</summary>
      <div class="botones">
        <a class="btn sec" href="#sesion/ciencia">Entender esta sesión</a>
        <button class="btn sec" data-a="pdfCurso">Resumen PDF</button>
        <button class="btn peligro" data-a="descartar">Descartar sesión</button>
      </div>
    </details>
    <div class="barra-terminar"><button class="btn" data-a="terminar">Terminar sesión</button></div>
  `;
}

// Tabla de series (rediseño fase 2): Serie · Anterior · Kilos · Reps ·
// Hecho. «Anterior» sale del último registro del ejercicio; si no hay, se
// muestra «—», nunca un cero inventado. Los handlers son los de siempre:
// data-a="dato" edita kilos y repeticiones y data-a="hecho" marca la serie.
function tablaSeries(e, i) {
  const tiempo = e.tipo === 'tiempo';
  const ult = ultimoRegistro(e.id);
  const sug = tiempo ? null : sugerencia(e);
  // «Anterior» empareja por grupo de tipo: calentamiento con calentamiento,
  // descendente con descendente, normal/al fallo con series de trabajo.
  const grupo = r => tipoSerie(r) === 'calentamiento' ? 'calentamiento'
    : tipoSerie(r) === 'descendente' ? 'descendente' : 'trabajo';
  const anterior = (r, k) => {
    if (!ult) return '—';
    const delGrupo = ult.series.filter(x => grupo(x) === grupo(r));
    const pos = e.series.slice(0, k).filter(x => grupo(x) === grupo(r)).length;
    const prev = delGrupo[pos];
    if (!prev) return '—';
    if (tiempo) return prev.reps ? `${prev.reps} s` : '—';
    if (prev.reps == null) return '—';
    return prev.kg ? `${prev.kg} × ${prev.reps}` : `${prev.reps}`;
  };
  // Objetivo sugerido visible como texto (fase K), no solo como placeholder.
  // Sin historial no se inventa cifra: se dice.
  const objetivoTxt = r => {
    if (r.objetivo == null) return 'Obj. —';
    if (tiempo) return `Obj. ${r.objetivo} s`;
    const reps = r.objetivo === 'fallo' ? 'al fallo' : `${r.objetivo} veces`;
    if (r.kgSug) return `Obj. ${r.kgSug} kg × ${reps}`;
    return ult ? `Obj. ${reps}` : `Obj. ${reps} · sin historial`;
  };
  let nTrabajo = 0;
  const kActual = e.series.findIndex(r => !r.hecho);
  const etiquetaSerie = r => {
    if (r.tabata) return 'Tabata';
    const t = tipoSerie(r);
    if (t === 'calentamiento') return 'Calentamiento';
    if (t === 'descendente') return 'Descendente';
    nTrabajo += 1;
    return t === 'fallo' ? `${nTrabajo} · al fallo` : `${nTrabajo}`;
  };
  const rAct = kActual >= 0 ? e.series[kActual] : null;
  const lineaObjetivo = rAct?.tabata ? 'Objetivo: 8 rondas · 20 s trabajo / 10 s descanso'
    : tiempo ? `Objetivo: ${rAct?.objetivo ?? '—'} s por serie`
    : sug ? `Objetivo: ${rAct?.kgSug ? `${rAct.kgSug} kg · ` : ''}${esc(sug.texto)}`
    : 'Sin historial: elige una carga que te deje 2 repeticiones en reserva';
  const ayudaLarga = 'Carga sugerida|Se calcula con tu última sesión de este ejercicio: si completaste el rango, sube; si te quedaste corto, mantiene o baja. Toca el tipo de serie para cambiarlo: Normal, Calentamiento, Descendente, Al fallo. El calentamiento no cuenta como serie efectiva.';
  return `<p class="objetivo-linea"><span>${lineaObjetivo}</span><button type="button" class="info" aria-label="Ayuda: carga sugerida y tipos de serie" data-info="${ayudaLarga}">i</button></p>
  <table class="series">
    <thead><tr><th scope="col">Serie</th><th scope="col">Anterior</th>${tiempo ? '' : '<th scope="col">Kilos</th>'}<th scope="col">${tiempo ? 'Segundos' : 'Veces'}</th><th scope="col">Hecho</th></tr></thead>
    <tbody>${e.series.map((r, k) => `
      <tr class="${r.hecho ? 'hecho' : k === kActual ? 'actual' : ''} tipo-${tipoSerie(r)}"${k === kActual ? ' aria-current="true"' : ''}>
        <td>${r.tabata ? `<span class="chip-mini alt">${etiquetaSerie(r)}</span>` : `<button class="tipo-serie" data-a="tipoSerie" data-i="${i}" data-k="${k}" aria-label="Tipo de serie: ${TIPOS_SERIE[tipoSerie(r)]}. Tocar para cambiar">${etiquetaSerie(r)}</button>`}</td>
        <td class="anterior">${anterior(r, k)}</td>
        ${tiempo ? '' : `<td><input type="number" inputmode="decimal" step="0.5" min="0" max="500" value="${r.kg ?? ''}" placeholder="${r.kgSug || '—'}" data-a="dato" data-i="${i}" data-k="${k}" data-c="kg" aria-label="Kilos, serie ${k + 1}"></td>`}
        <td><input type="number" inputmode="numeric" min="0" max="${tiempo ? 3600 : 200}" value="${r.reps ?? ''}" placeholder="${r.objetivo === 'fallo' ? '—' : r.objetivo}" data-a="dato" data-i="${i}" data-k="${k}" data-c="reps" aria-label="${tiempo ? 'Segundos' : 'Repeticiones'}, serie ${k + 1}"></td>
        <td><button class="check" data-a="hecho" data-i="${i}" data-k="${k}" aria-pressed="${r.hecho ? 'true' : 'false'}" aria-label="Serie ${k + 1} ${r.hecho ? 'hecha' : 'sin hacer'}">${r.hecho ? '✓' : ''}</button></td>
      </tr>`).join('')}</tbody>
  </table>
  <div class="fila series-acciones"><button class="enlace" data-a="serie" data-i="${i}" data-d="1">+ Serie</button>
  ${tiempo ? '' : `<button class="enlace" data-a="calentamiento" data-i="${i}">+ Calentamiento</button>`}
  ${e.series.length > 1 ? `<button class="enlace" data-a="serie" data-i="${i}" data-d="-1">− Serie</button>` : ''}</div>
`;
}

// =====================================================================
// Páginas: Seguimiento
// =====================================================================
const ejerciciosEntrenados = () => [...new Set(estado.historial.flatMap(h => (h.ejercicios || []).map(e => e.id)))].filter(id => id && porId[id]);
const totalRecords = () => estado.historial.reduce((t, _, i) => t + recordsDeSesion(estado.historial, i).length, 0);
const VALORACION = { facil: '😌 Fácil', bien: '🙂 Bien', duro: '🥵 Duro' };

function seguimiento() {
  const hist = estado.historial;
  // Récord más reciente: se busca desde la última sesión hacia atrás.
  let record = null;
  for (let i = hist.length - 1; i >= 0 && !record; i--) {
    const prs = recordsDeSesion(hist, i);
    if (prs.length) {
      const p = prs[0];
      record = { nombre: nombreEj(p.id), antes: p.antes, ahora: p.ahora, unidad: p.kg ? 'kg' : 'repeticiones', fechaTxt: fmtCorta(hist[i].fecha) };
    }
  }
  const fuerza = conclusionFuerza({ sesiones: hist.length, record });
  const cambioPeso = cambioMedida('peso', 28);
  const ultPeso = ultimoPeso();
  const cuerpo = conclusionCuerpo({
    cambioTxt: cambioPeso != null ? fmtDeltaMedida(cambioPeso, 'peso') : null,
    ultimo: ultPeso ? { valorTxt: fmtMedida(ultPeso.v, 'peso'), fechaTxt: fmtCorta(ultPeso.fecha) } : null,
  });
  const citas = citasSemana();
  const constancia = conclusionConstancia({
    hechas: citas.filter(c => c.estado === 'hecha').length,
    total: citas.length,
    rachaSem: racha(hist),
    totalSesiones: hist.length,
  });
  const inf = informeSemanal(estado, { fecha: new Date() });
  const lectura = inf.recomendaciones[0]?.texto || inf.avances[0]?.texto || '';
  const tarjeta = (href, icono, etiqueta, c, extra = '') => `
    <a class="conclusion${c.vacia ? ' vacia' : ''}" href="#${href}">
      <span class="conclusion-ic" aria-hidden="true">${icoDe(icono)}</span>
      <span class="conclusion-t"><small>${etiqueta}</small><b>${esc(c.valor)}</b><span>${esc(c.detalle)}</span>${extra}</span>
      <span class="chev" aria-hidden="true">›</span>
    </a>`;
  return pagina({
    titulo: 'Evoluciona', sub: hist.length ? `Última sesión: ${fmtCorta(hist[hist.length - 1].fecha)}` : '¿Estoy avanzando hacia mi objetivo?',
    cuerpo: `
      ${cabeceraEvoluciona('resumen', 'seguimiento')}
      <section class="conclusiones" aria-label="Tus conclusiones">
        ${tarjeta(fuerza.vacia ? 'programa' : 'seguimiento/records', ICONO_ENTRENA, 'Fuerza', fuerza,
          hist.length ? barrasVolumen(volumenSemanas(hist, 4), { mini: true }) : '')}
        ${tarjeta(cuerpo.vacia ? 'seguimiento/medidas' : 'seguimiento/evolucion', ICONO_BASCULA, 'Peso y cuerpo', cuerpo)}
        ${tarjeta(constancia.vacia ? 'programa' : 'seguimiento/historial', ICONO_CALENDARIO, 'Constancia', constancia)}
      </section>
      ${lectura ? `<a class="coach-hoy" href="#seguimiento/informe">
        <span class="coach-hoy-estrella" aria-hidden="true">✦</span>
        <span><b>Lectura de la semana</b><small>${esc(lectura)}</small></span>
        <span class="chev" aria-hidden="true">›</span>
      </a>` : ''}
    `,
  });
}

function graficaFuerzaHTML(id) {
  const puntos = datosEjercicio(id);
  const unidad = puntos.some(p => p.m.kg) ? 'kg (máx. est.)' : porId[id]?.tipo === 'tiempo' ? 's' : 'repeticiones';
  return evolucionFuerza(puntos, { unidad, nombre: nombreEj(id) });
}

function dibujarGraficaFuerza() {
  const cont = $('#graficaFuerza');
  if (cont) cont.innerHTML = graficaFuerzaHTML(ui.fuerzaSel);
}

function segRendimiento() {
  const hist = estado.historial;
  const semanas = volumenSemanas(hist, 8);
  const dias = recuperacionDiaria(hist, 14);
  const ids = ejerciciosEntrenados();
  ui.fuerzaSel = ids.includes(ui.fuerzaSel) ? ui.fuerzaSel : ids[0] || null;
  const activas = semanas.filter(s => s.sesiones > 0);
  const media = activas.length ? Math.round(activas.reduce((t, s) => t + s.kg, 0) / activas.length) : null;
  const sesiones8 = semanas.reduce((t, s) => t + s.sesiones, 0);
  const recActual = hist.length ? (dias[dias.length - 1]?.pct ?? null) : null;
  const selector = ids.length
    ? `<select id="fuerzaSel" data-a="selFuerza" aria-label="Ejercicio">${ids.map(id =>
        `<option value="${esc(id)}" ${id === ui.fuerzaSel ? 'selected' : ''}>${esc(nombreEj(id))}</option>`).join('')}</select>`
    : '';
  return pagina({
    titulo: 'Rendimiento', padre: 'seguimiento', sub: 'Evoluciona · Fuerza',
    cuerpo: `${cabeceraEvoluciona('fuerza', 'seguimiento/rendimiento')}
      <div class="tiles cuatro">
        ${tile('caja', media == null ? '—' : fmtNum(media), 'kg/semana (media)', 'verde')}
        ${tile('pesas', sesiones8, 'sesiones · 8 semanas', 'azul')}
        ${tile('descanso', recActual == null ? '—' : `${recActual}%`, 'recuperación media', 'violeta')}
        ${tile('fuego', racha(hist), 'semanas seguidas', 'naranja')}
      </div>
      <div class="tarjeta">
        <div class="fila"><h2>${ico('caja')} Volumen semanal</h2>${activas.length ? `<span class="chip-mini alt">${activas.length} semanas activas</span>` : ''}</div>
        ${barrasVolumen(semanas, { media: true })}
        <p class="tenue">Suma de kg × repeticiones de cada sesión. Las barras punteadas son semanas sin sesiones registradas, no un cero medido.</p>
      </div>
      <div class="tarjeta">
        <div class="fila"><h2>${ico('descanso')} Recuperación estimada</h2><span class="chip-mini">14 días</span></div>
        ${lineaRecuperacion(dias)}
        <p class="tenue">Media de los músculos calculada con las series y las horas desde cada sesión. 100 % significa que no queda fatiga estimada en las últimas 96 h; no es una medida médica.</p>
      </div>
      ${ids.length ? `<div class="tarjeta">
        <div class="fila"><h2>${ico('musculo')} Evolución de fuerza</h2>${selector}</div>
        <div id="graficaFuerza"></div>
      </div>` : `<div class="tarjeta">${vacioMsg('sube', 'Sin datos de fuerza', 'Completa una sesión para ver cómo sube tu mejor serie.', '<a class="btn" href="#hoy">Ir a Hoy</a>')}</div>`}
      <p class="tenue centro">Los gráficos usan solo lo que has registrado. Si borras una sesión, sus barras y puntos desaparecen.</p>
    `,
  });
}

function segActividad() {
  const base = ui.mesVista ? deIso(ui.mesVista) : new Date();
  const delMes = estado.historial.map((h, i) => ({ h, i })).filter(({ h }) => { const d = new Date(h.fecha); return d.getMonth() === base.getMonth() && d.getFullYear() === base.getFullYear(); });
  return pagina({
    titulo: 'Actividad', padre: 'seguimiento', sub: 'Evoluciona · Historial',
    cuerpo: `${cabeceraEvoluciona('historial', 'seguimiento/actividad')}
      <div class="tarjeta">
        <div class="fila nav-semana">
          <button class="icono" data-a="mes" data-d="-1" aria-label="Mes anterior">‹</button>
          <b class="mes-tit">${base.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</b>
          <button class="icono" data-a="mes" data-d="1" aria-label="Mes siguiente">›</button>
        </div>
        ${calendarioMes()}
      </div>
      <div class="tiles">
        ${tile('pesas', delMes.length, 'sesiones este mes', 'azul')}
        ${tile('reloj', delMes.length ? fmtNum(delMes.reduce((t, { h }) => t + h.duracion, 0) / 60) : '—', 'minutos', 'violeta')}
        ${tile('caja', delMes.length ? fmtNum(delMes.reduce((t, { h }) => t + volumenSesion(h), 0)) : '—', 'kg movidos', 'verde')}
      </div>
      ${delMes.length ? `<div class="celdas">${delMes.reverse().map(({ h, i }) => celda(`historial/${i}`, 'pesas', esc(h.nombre), `${fmtCorta(h.fecha)} · ${Math.round(h.duracion / 60)} min`, 'azul', `${fmtNum(volumenSesion(h))} kg`)).join('')}</div>`
        : '<p class="tenue centro">No hay sesiones este mes.</p>'}
    `,
  });
}

function segRecuperacion() {
  const rec = recuperacion(estado.historial);
  const valores = Object.values(rec).map(r => r.pct);
  const media = valores.length ? Math.round(valores.reduce((t, x) => t + x, 0) / valores.length) : null;
  const listos = valores.filter(x => x >= 90).length;
  return pagina({
    titulo: 'Recuperación', padre: 'seguimiento', sub: 'Evoluciona · Fuerza · Estimada según las series y las horas desde que entrenaste cada músculo',
    cuerpo: `${cabeceraEvoluciona('fuerza', 'seguimiento/recuperacion')}
      <div class="tarjeta"><div class="rosco-principal">
        ${roscoProgreso({ valor: media ?? 0, meta: 100, tam: 104, grosor: 11,
          centro: media == null ? '—' : `${media} %`, sub: 'media',
          sinDato: media == null,
          aria: media == null ? 'Recuperación media: sin dato' : `Recuperación media: ${media} por ciento, ${listos} de ${valores.length} músculos listos` })}
        <div class="rosco-principal-txt"><p class="kcal-etiqueta">Recuperación media</p>
        <p class="tenue kcal-secundario">${media == null ? 'Sin sesiones todavía: no hay fatiga que estimar.' : `${listos} de ${valores.length} músculos listos (90 % o más). El detalle por músculo va debajo, en barras.`}</p></div>
      </div></div>
      <div class="tarjeta">${cuerpoSVG(coloresRecuperacion(rec))}${leyendaRec}</div>
      <div class="tarjeta">${Object.entries(rec).sort((a, b) => a[1].pct - b[1].pct).map(([m, r]) => barraRecuperacion(m, r)).join('')}</div>
      <p class="tenue">Un músculo se considera listo a partir del 90 %. Más series exigen más descanso: entre 36 y 72 horas.</p>
    `,
  });
}

// Aviso «Ciencia en claro» (2.75): sesiones del programa con más de
// unas 11 series de un mismo músculo (secundarios = media serie),
// donde el beneficio extra apenas se detecta (Remmert 2026). Solo
// avisa y enlaza la pieza; no toca programas guardados ni el generador.
function avisoSeriesPorSesion() {
  const sesiones = estado.plan?.sesiones || [];
  const avisos = [];
  for (const ses of sesiones) {
    const cuenta = {};
    for (const e of ses.ejercicios || []) {
      const ej = porId[e.id];
      if (!ej?.musculos?.length) continue;
      ej.musculos.forEach((m, i) => { cuenta[m] = (cuenta[m] || 0) + (e.series || 0) * (i === 0 ? 1 : 0.5); });
    }
    for (const [m, v] of Object.entries(cuenta)) {
      if (v > 11) avisos.push(`${esc(ses.nombre)}: ${Math.round(v * 10) / 10} series de ${esc(MUSCULOS[m] || m)} en una sesión`);
    }
  }
  if (!avisos.length) return '';
  return `<div class="alerta"><b>Mucho volumen amontonado en un día</b>
    ${avisos.map(a => `<p>${a}</p>`).join('')}
    <p class="tenue">Pasadas unas 11 series por músculo en una sesión, el beneficio extra apenas se detecta: suele rendir más repartirlas en la semana. <a class="enlace" href="#ciencia/series-por-sesion-rendimiento-decreciente">Leerlo en Ciencia en claro</a></p></div>`;
}
function segEquilibrio() {
  const vol = volumenMuscular(estado.historial);
  const frescura = frescuraMuscular(estado.historial);
  const hayHistorial = (estado.historial || []).some(h => h.ejercicios?.some(e => seriesEfectivas(e.series).length));
  const color = v => !v ? 'var(--cuerpo)' : v < 10 ? 'var(--acento2)' : v <= 20 ? 'var(--acento)' : 'var(--amarillo)';
  const estadoTxt = f => f.estado === 'sin-dato' ? 'sin dato todavía'
    : f.estado === 'listo' ? 'listo para entrenar'
    : f.estado === 'casi' ? 'casi recuperado' : 'todavía cargado';
  const diasTxt = f => f.diasUltimo == null ? 'nunca registrado'
    : f.diasUltimo === 0 ? 'hoy' : f.diasUltimo === 1 ? 'ayer' : `hace ${f.diasUltimo} días`;
  const num = v => Math.round(v * 10) / 10;
  return pagina({
    titulo: 'Equilibrio muscular', padre: 'seguimiento', sub: 'Evoluciona · Fuerza · Series efectivas por músculo y frescura',
    cuerpo: `${cabeceraEvoluciona('fuerza', 'seguimiento/equilibrio')}
      ${avisoSeriesPorSesion()}
      ${hayHistorial ? `
      <div class="tarjeta">${cuerpoSVG(Object.fromEntries(Object.entries(vol).map(([m, v]) => [m, color(v)])))}
        <p class="leyenda centro"><i class="lg" style="background:var(--acento2)"></i>menos de 10 <i class="lg" style="background:var(--acento)"></i>10-20 <i class="lg" style="background:var(--amarillo)"></i>más de 20</p></div>
      <div class="tarjeta">
        <h2>Series y frescura por músculo</h2>
        <p class="tenue">Semana en curso (lunes a hoy) y últimos 7 días. El calentamiento no cuenta como serie efectiva.</p>
        ${Object.entries(vol).sort((a, b) => b[1] - a[1]).map(([m, v]) => { const f = frescura[m]; return `<div class="barra-m vol"><span>${MUSCULOS[m]}</span>
          <div><em></em><i style="width:${Math.min(100, v / 25 * 100)}%"></i></div><b>${num(v)}</b></div>
          <p class="tenue frescura-linea">Esta semana: <b>${num(f.seriesSemana)}</b> · último estímulo: ${diasTxt(f)} · ${estadoTxt(f)}${f.estado !== 'sin-dato' ? ` (${f.pct} %)` : ''}</p>`; }).join('')}
      </div>
      <p class="tenue">La franja verde marca el rango orientativo para ganar músculo (10-20 series por semana). Los músculos secundarios de un ejercicio cuentan media serie. Al generar un programa nuevo o una sesión a la carta, el generador tiene en cuenta esta frescura como filtro suave: prefiere músculos listos, sin excluir ninguno.</p>`
      : `<div class="tarjeta"><p class="tenue centro">Todavía no hay sesiones guardadas, así que no hay series ni frescura que mostrar. Cuando completes tu primera sesión, aquí verás las series por músculo y cuándo tocaste cada uno por última vez.</p></div>`}
    `,
  });
}

// =====================================================================
// Páginas: Peso, medidas y nutrición
// =====================================================================
// FASE 9 · PARTE 3 — se amplía el catálogo existente, no se crea otro modelo.
// Los campos siguen viviendo dentro de cada fecha de estado.medidas.
const MEDIDAS_CAMPOS = {
  peso: { nombre: 'Peso', unidad: 'kg', paso: 0.1, min: 20, max: 400 },
  grasa: { nombre: 'Grasa corporal', unidad: '%', paso: 0.1, min: 1, max: 75 },
  masaMuscular: { nombre: 'Masa muscular', unidad: 'kg', paso: 0.1, min: 10, max: 200 },
  masaGrasa: { nombre: 'Masa grasa', unidad: 'kg', paso: 0.1, min: 1, max: 200 },
  cintura: { nombre: 'Cintura', unidad: 'cm', paso: 0.5, min: 30, max: 250 },
  pecho: { nombre: 'Pecho', unidad: 'cm', paso: 0.5, min: 30, max: 250 },
  cadera: { nombre: 'Cadera', unidad: 'cm', paso: 0.5, min: 30, max: 250 },
  brazo: { nombre: 'Brazo', unidad: 'cm', paso: 0.5, min: 10, max: 100 },
  muslo: { nombre: 'Muslo', unidad: 'cm', paso: 0.5, min: 20, max: 150 },
  hombro: { nombre: 'Hombro', unidad: 'cm', paso: 0.5, min: 25, max: 160 },
  gemelo: { nombre: 'Gemelo', unidad: 'cm', paso: 0.5, min: 15, max: 80 },
  muñeca: { nombre: 'Muñeca', unidad: 'cm', paso: 0.5, min: 8, max: 40 },
};
// Estos tres campos pueden venir de una báscula o de una estimación: siempre
// se guarda su origen dentro del registro (medido | estimado | desconocido).
const COMPOSICION_CAMPOS = ['grasa', 'masaMuscular', 'masaGrasa'];
const medidasDe = () => (estado.medidas || []).filter(m => m?.fecha).slice().sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));

function valoresMedida(campo) {
  return medidasDe()
    .filter(m => m[campo] != null && m[campo] !== '')
    .map(m => ({ fecha: m.fecha, v: Number(m[campo]) }))
    .filter(p => Number.isFinite(p.v));
}
const ultimaMedida = campo => valoresMedida(campo).pop() || null;
const ultimoPeso = () => ultimaMedida('peso');
const fmtMedida = (v, campo) => v == null ? '—' : `${fmtDec(v)} ${MEDIDAS_CAMPOS[campo].unidad}`;

function fmtDeltaMedida(d, campo) {
  if (d == null) return '—';
  if (Math.abs(d) < 0.05) return `0 ${MEDIDAS_CAMPOS[campo].unidad}`;
  return `${d > 0 ? '+' : '−'}${fmtDec(Math.abs(d))} ${MEDIDAS_CAMPOS[campo].unidad}`;
}

function cambioMedida(campo, dias = null) {
  const p = valoresMedida(campo);
  if (p.length < 2) return null;
  let base = p[0];
  if (dias != null) {
    const corte = sumarDias(hoy(), -dias);
    const anteriores = p.filter(x => x.fecha <= corte);
    if (!anteriores.length) return null;
    base = anteriores[anteriores.length - 1];
  }
  return p[p.length - 1].v - base.v;
}

function notaPesoHTML(n, ult) {
  if (!ult) return 'Aún no tienes un peso registrado. Escríbelo o <a class="enlace" href="#seguimiento/medidas">añádelo en Peso y medidas</a>.';
  if (n.peso == null) return `Usando tu último registro de peso (${fmtCorta(ult.fecha)}). Si escribes otro, se usará el tuyo.`;
  if (Math.abs(n.peso - ult.v) > 0.05) return `Peso manual. Tu último registro es <b>${fmtMedida(ult.v, 'peso')}</b> · <button type="button" class="enlace" data-a="usarUltimoPeso">Usar el último</button>`;
  return `Usando tu último registro (${fmtCorta(ult.fecha)}).`;
}

// Registro rápido: solo peso. No toca las demás medidas del mismo día.
function formPesoRapidoHTML() {
  const ult = ultimoPeso();
  return `<form id="formPeso" class="tarjeta peso-rapido-card" novalidate>
    <div class="fila"><h2>${ico('bascula')} Tu peso de hoy</h2>${ult ? `<span class="tenue">Último: ${fmtDec(ult.v)} kg · ${fmtCorta(ult.fecha)}</span>` : ''}</div>
    <div class="peso-rapido">
      <label class="campo">Peso (kg)<input type="number" name="peso" inputmode="decimal" step="0.1" min="20" max="400" placeholder="—" required></label>
      <button class="btn" type="submit">Guardar peso</button>
    </div>
    <details class="plegable-suave">
      <summary>Otra fecha, hora o nota</summary>
      <div class="peso-rapido">
        <label class="campo">Fecha<input type="date" name="fecha" value="${hoy()}" max="${hoy()}" required></label>
        <label class="campo">Hora (opcional)<input type="time" name="hora"></label>
        <label class="campo">Nota (opcional)<input type="text" name="nota" maxlength="90" placeholder="En ayunas…"></label>
      </div>
      <p class="tenue">Si ya hay un registro ese día, se conservan las medidas y la nota anteriores.</p>
    </details>
  </form>`;
}

function segMedidas() {
  const edit = ui.medidaEdit ? (estado.medidas || []).find(m => m.fecha === ui.medidaEdit) : null;
  if (ui.medidaEdit && !edit) ui.medidaEdit = null;
  const lista = medidasDe().slice().reverse();
  const fechaForm = edit?.fecha || hoy();
  const valorForm = c => edit && edit[c] != null ? edit[c] : '';
  const origenForm = c => edit?.origen?.[c] === 'estimado' ? 'estimado' : 'medido';
  const ultPeso = ultimoPeso();
  const ultGrasa = ultimaMedida('grasa');
  const ultCintura = ultimaMedida('cintura');
  const cambioPeso = cambioMedida('peso');
  const cambio30 = cambioMedida('peso', 30);
  return pagina({
    titulo: 'Peso y medidas', padre: 'seguimiento', sub: 'Evoluciona · Cuerpo',
    cuerpo: `
      ${cabeceraEvoluciona('cuerpo', 'seguimiento/medidas')}
      ${formPesoRapidoHTML()}
      <div class="tiles cuatro">
        ${tile('bascula', ultPeso ? fmtDec(ultPeso.v) : '—', 'kg · peso actual', 'verde')}
        ${tile('baja', ultGrasa ? `${fmtDec(ultGrasa.v)} %` : '—', 'grasa corporal', 'violeta')}
        ${tile('regla', ultCintura ? `${fmtDec(ultCintura.v)} cm` : '—', 'cintura', 'azul')}
        ${tile('calendario', lista.length, lista.length === 1 ? 'registro' : 'registros', 'amarillo')}
      </div>
      ${cambioPeso != null || cambio30 != null ? `<p class="tenue centro">
        ${cambioPeso != null ? `Peso: <b>${fmtDeltaMedida(cambioPeso, 'peso')}</b> desde el primer registro` : ''}
        ${cambioPeso != null && cambio30 != null ? ' · ' : ''}
        ${cambio30 != null ? `<b>${fmtDeltaMedida(cambio30, 'peso')}</b> en los últimos 30 días` : ''}
      </p>` : ''}
      <div class="tarjeta">
        <div class="fila chart-cab">
          <h2>${ico('sube')} Evolución</h2>
          <div class="acciones">
            <select class="sel-mini" data-a="periodoMedida" aria-label="Periodo de la gráfica">
              <option value="todo" ${ui.periodoMedida === 'todo' ? 'selected' : ''}>Todo</option>
              <option value="semanal" ${ui.periodoMedida === 'semanal' ? 'selected' : ''}>Semanal</option>
              <option value="mensual" ${ui.periodoMedida === 'mensual' ? 'selected' : ''}>Mensual</option>
            </select>
            <select class="sel-mini" data-a="metrica" aria-label="Dato que quieres ver en la gráfica">
              ${Object.entries(MEDIDAS_CAMPOS).map(([k, c]) => `<option value="${k}" ${ui.metricaMedida === k ? 'selected' : ''}>${c.nombre}</option>`).join('')}
            </select>
          </div>
        </div>
        <div id="graficaMedidas"></div>
      </div>
      <details class="tarjeta plegable" ${edit ? 'open' : ''}>
        <summary>${edit ? `${ico('lapiz')} Editar medición` : `${ico('mas')} Medición completa (grasa, cintura, pecho…)`}</summary>
      <form id="formMedida" novalidate>
        ${edit ? '<div class="fila"><span></span><button type="button" class="enlace" data-a="cancelarMedida">Cancelar</button></div>' : ''}
        <p class="tenue">${edit ? `Editando el ${fmtCorta(edit.fecha)}.` : 'Rellena solo lo que hayas medido; los campos vacíos quedan como «sin dato», nunca como cero.'}</p>
        <div class="medida-grid">
          <label class="campo">Fecha<input type="date" name="fecha" value="${fechaForm}" max="${hoy()}" ${edit ? 'disabled' : ''} required></label>
          <label class="campo">Hora (opcional)<input type="time" name="hora" value="${esc(edit?.hora || '')}"></label>
        </div>
        <div class="medida-grid">
          ${Object.entries(MEDIDAS_CAMPOS).map(([k, c]) => `<label class="campo"><span>${c.nombre} <small class="tenue">(${c.unidad})</small></span>
            <input type="number" name="${k}" inputmode="decimal" step="${c.paso}" min="${c.min}" max="${c.max}" value="${valorForm(k)}" placeholder="—">
            ${COMPOSICION_CAMPOS.includes(k) ? `<select class="origen-select" name="origen_${k}" aria-label="Origen de ${c.nombre}">
              <option value="medido" ${origenForm(k) === 'medido' ? 'selected' : ''}>Medido</option>
              <option value="estimado" ${origenForm(k) === 'estimado' ? 'selected' : ''}>Estimado</option>
            </select>` : ''}</label>`).join('')}
        </div>
        <label class="campo">Nota (opcional)<input type="text" name="nota" maxlength="90" value="${esc(edit?.nota || '')}" placeholder="En ayunas, después de entrenar…"></label>
        <button class="btn" type="submit">${edit ? 'Guardar cambios' : 'Guardar medición'}</button>
      </form>
      </details>
      ${lista.length ? `<details class="tarjeta plegable">
        <summary>${ico('carpeta')} Historial de medidas (${lista.length} ${lista.length === 1 ? 'registro' : 'registros'})</summary>
        ${lista.map(m => `<div class="medida-item">
          <div class="fila"><b>${fmtCorta(m.fecha)}${m.hora ? ` · ${esc(m.hora)}` : ''}</b><div class="acciones">
            <button class="icono peq con-texto" data-a="editarMedida" data-f="${m.fecha}" title="Editar esta medición">✎ Editar</button>
            <button class="icono peq con-texto" data-a="borrarMedida" data-f="${m.fecha}" title="Borrar esta medición">${ico('papelera')} Borrar</button>
          </div></div>
          <div class="series-chips">${Object.entries(MEDIDAS_CAMPOS).filter(([k]) => m[k] != null && m[k] !== '').map(([k, c]) => `<span><small>${c.nombre}</small>${fmtDec(m[k])} ${c.unidad}${m.origen?.[k] === 'estimado' ? '<i class="medida-chip estimado">estimado</i>' : ''}</span>`).join('')}</div>
          ${Array.isArray(m.anomalias) && m.anomalias.length ? `<p class="tenue nota-medida"><span class="medida-chip alerta">${ico('aviso')} Revisar</span> ${esc(m.anomalias.map(k => MEDIDAS_CAMPOS[k]?.nombre || k).join(', '))}. Puedes editar este registro para corregirlo.</p>` : ''}
          ${m.nota ? `<p class="tenue nota-medida">${esc(m.nota)}</p>` : ''}
        </div>`).join('')}
      </details>` : ''}
      <p class="tenue">Consejo: mide siempre en las mismas condiciones (por la mañana, en ayunas y con la misma cinta) para que la tendencia sea fiable.</p>
    `,
  });
}

// Vista de evolución: misma persistencia y mismos cálculos que el registro,
// presentados para consultar tendencias sin mezclarlos con datos medidos.
function segEvolucion() {
  const campo = MEDIDAS_CAMPOS[ui.metricaMedida] ? ui.metricaMedida : 'peso';
  const meta = MEDIDAS_CAMPOS[campo];
  const puntos = puntosPorPeriodo(valoresMedida(campo), ui.periodoMedida);
  const resumen = resumenEvolucion(medidasDe(), { hoy: hoy(), campos: Object.keys(MEDIDAS_CAMPOS), semanas: 4 });
  const semanales = resumen.peso.mediasSemanales.filter(m => m.n >= 2).slice(-6).reverse();
  const mensuales = resumen.peso.mediasMensuales.filter(m => m.n >= 2).slice(-6).reverse();
  const tend = resumen.peso.tendencia;
  const compPeso = resumen.comparaciones.peso || {};
  const filasComp = Object.entries(resumen.comparaciones)
    .filter(([k, c]) => MEDIDAS_CAMPOS[k] && c.suficiente && c.actual.media != null && c.anterior.media != null)
    .map(([k, c]) => ({ nombre: MEDIDAS_CAMPOS[k].nombre, actual: c.actual.media, anterior: c.anterior.media, uni: MEDIDAS_CAMPOS[k].unidad }));
  const tendTexto = tend.disponible
    ? `${tend.porSemana > 0 ? '+' : tend.porSemana < 0 ? '−' : ''}${fmtDec(Math.abs(tend.porSemana))} kg/semana`
    : '—';
  const tablaPuntos = puntos.slice().reverse().slice(0, 12).map(p => `<tr>
      <td>${fmtCorta(p.fecha)}</td><td>${fmtDec(p.v)} ${meta.unidad}</td>
      <td>${p.n > 1 ? `${p.n} registros` : p.origen === 'estimado' ? 'estimado' : 'medido'}</td>
    </tr>`).join('');
  const mediaHTML = (titulo, filas) => filas.length
    ? `<div class="tabla-scroll"><table class="evo-tabla"><thead><tr><th>Periodo</th><th>Media (${meta.unidad})</th><th>Registros</th></tr></thead>
        <tbody>${filas.map(m => `<tr><td>${fmtCorta(m.fecha)}</td><td>${fmtDec(m.v)}</td><td>${m.n}</td></tr>`).join('')}</tbody></table></div>`
    : `<p class="tenue">Aún no hay suficientes registros para calcular la media ${titulo.toLowerCase()} (se necesitan al menos dos en el periodo).</p>`;

  return pagina({
    titulo: 'Evolución corporal', padre: 'seguimiento', sub: 'Evoluciona · Cuerpo · Datos medidos y tendencias calculadas, sin valores inventados',
    cuerpo: `
      ${cabeceraEvoluciona('cuerpo', 'seguimiento/evolucion')}
      <div class="tiles cuatro">
        ${tile('bascula', resumen.ultimoPeso ? fmtDec(resumen.ultimoPeso.v) : '—', 'kg · último peso', 'verde')}
        ${tile('calendario', resumen.mediaSemanal ? fmtDec(resumen.mediaSemanal.v) : '—', 'kg · media semanal', 'azul')}
        ${tile('sube', tendTexto, tend.disponible ? tend.direccion : 'sin tendencia', tend.direccion === 'subiendo' ? 'naranja' : 'violeta')}
        ${tile('repetir', compPeso.deltaMedia != null ? fmtDeltaMedida(compPeso.deltaMedia, 'peso') : '—', 'vs semana anterior', 'amarillo')}
      </div>
      <div class="tarjeta">
        <div class="fila chart-cab">
          <h2>${ico('sube')} ${meta.nombre}</h2>
          <div class="acciones">
            <select class="sel-mini" data-a="periodoMedida" aria-label="Periodo de la gráfica">
              <option value="todo" ${ui.periodoMedida === 'todo' ? 'selected' : ''}>Todo</option>
              <option value="semanal" ${ui.periodoMedida === 'semanal' ? 'selected' : ''}>Semanal</option>
              <option value="mensual" ${ui.periodoMedida === 'mensual' ? 'selected' : ''}>Mensual</option>
            </select>
            <select class="sel-mini" data-a="metrica" aria-label="Dato que quieres ver en la gráfica">
              ${Object.entries(MEDIDAS_CAMPOS).map(([k, c]) => `<option value="${k}" ${ui.metricaMedida === k ? 'selected' : ''}>${c.nombre}</option>`).join('')}
            </select>
          </div>
        </div>
        <div id="graficaEvolucion"></div>
      </div>
      <div class="tarjeta">
        <h2>${ico('repetir')} Comparación de periodos</h2>
        <p class="tenue">Media de esta semana natural frente a la anterior. Solo se comparan datos registrados.</p>
        ${filasComp.length ? barrasComparacion(filasComp) + Object.entries(resumen.comparaciones)
          .filter(([k, c]) => MEDIDAS_CAMPOS[k] && c.deltaMedia != null)
          .map(([k, c]) => `<div class="nutri-linea"><span>${MEDIDAS_CAMPOS[k].nombre}</span><b>${fmtDeltaMedida(c.deltaMedia, k)}</b></div>`).join('')
          : `<p class="tenue">${compPeso.motivo || 'Necesitas al menos dos registros en cada periodo para comparar.'}</p>`}
      </div>
      <div class="tarjeta">
        <h2>${ico('calendario')} Medias</h2>
        <h3>Semanales</h3>${mediaHTML('semanal', semanales)}
        <h3>Mensuales</h3>${mediaHTML('mensual', mensuales)}
      </div>
      <div class="tarjeta">
        <h2>${ico('pin')} Últimas medidas</h2>
        ${Object.entries(resumen.ultimasMedidas).map(([k, u]) => `<div class="nutri-linea">
          <span>${MEDIDAS_CAMPOS[k]?.nombre || k} · ${fmtCorta(u.fecha)}${u.origen === 'estimado' ? ' · estimado' : ''}</span>
          <b>${fmtDec(u.v)} ${MEDIDAS_CAMPOS[k]?.unidad || ''}${u.cambio != null ? ` (${fmtDeltaMedida(u.cambio, k)})` : ''}</b>
        </div>`).join('') || '<p class="tenue">Aún no hay medidas registradas.</p>'}
      </div>
      <div class="tarjeta">
        <h2>${ico('lista')} ${meta.nombre} por fechas</h2>
        ${tablaPuntos
          ? `<div class="tabla-scroll"><table class="evo-tabla"><thead><tr><th>Fecha</th><th>Valor</th><th>Origen</th></tr></thead><tbody>${tablaPuntos}</tbody></table></div>`
          : '<p class="tenue">Aún no hay registros de este dato.</p>'}
      </div>
      <a class="tarjeta enlace-tarjeta" href="#seguimiento/medidas">
        <div class="fila"><div><h2>${ico('mas')} Registrar una medición</h2><p class="tenue">Añade o corrige un registro sin borrar el historial.</p></div><span class="chev">›</span></div>
      </a>
    `,
  });
}

// =====================================================================
// Páginas: actividad diaria (pasos, distancia y calorías)
// =====================================================================
const ACTIVIDAD_CAMPOS = {
  pasos: { nombre: 'Pasos', unidad: 'pasos', min: 0, max: 200000, paso: 1 },
  distancia: { nombre: 'Distancia', unidad: 'km', min: 0, max: 500, paso: 0.1 },
  calorias: { nombre: 'Calorías', unidad: 'kcal', min: 0, max: 20000, paso: 1 },
  minutos: { nombre: 'Minutos activos', unidad: 'min', min: 0, max: 1440, paso: 1 },
  suenoMin: { nombre: 'Sueño', unidad: 'min', min: 0, max: 1440, paso: 1 },
  fcReposo: { nombre: 'Pulso en reposo', unidad: 'ppm', min: 25, max: 220, paso: 1 },
};

const actividadDe = () => (estado.actividad || []).filter(a => a?.fecha).slice().sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
const diaActividad = f => (estado.actividad || []).find(a => a.fecha === f) || null;
const ultimosDias = n => Array.from({ length: n }, (_, i) => sumarDias(hoy(), i - (n - 1)));
const fmtFechaHora = iso => { const d = new Date(iso); return isNaN(d) ? '' : `${d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} · ${d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`; };
const esEntero = k => ['pasos', 'calorias', 'minutos', 'suenoMin', 'fcReposo'].includes(k);
const fmtActividad = (k, v) => esEntero(k) ? fmtNum(v) : fmtDec(v);

function segPasos() {
  intentarSyncAutomatico();
  const hoyF = hoy();
  const lista = actividadDe();
  const hoyD = diaActividad(hoyF);
  const conDatos = ultimosDias(7).map(diaActividad).filter(Boolean);
  const media = conDatos.length ? Math.round(conDatos.reduce((t, d) => t + (d.pasos || 0), 0) / conDatos.length) : 0;
  const mejor = lista.reduce((m, d) => Math.max(m, d.pasos || 0), 0);
  const total = lista.reduce((t, d) => t + (d.pasos || 0), 0);
  let edit = ui.pasoEdit ? lista.find(d => d.fecha === ui.pasoEdit) : null;
  if (ui.pasoEdit && !edit) ui.pasoEdit = null;
  const v = k => edit && edit[k] != null ? edit[k] : '';
  const recientes = lista.slice().reverse().slice(0, 30);
  return pagina({
    titulo: 'Actividad diaria', padre: 'seguimiento', sub: 'Evoluciona · Cuerpo · Pasos, distancia, calorías, sueño y pulso en reposo, día a día',
    cuerpo: `${cabeceraEvoluciona('cuerpo', 'seguimiento/pasos')}
      <div class="tiles cuatro">
        ${tile('pasos', hoyD && hoyD.pasos != null ? fmtNum(hoyD.pasos) : '—', 'pasos hoy', 'azul')}
        ${tile('grafico', media ? fmtNum(media) : '—', 'media 7 días', 'violeta')}
        ${tile('medalla', mejor ? fmtNum(mejor) : '—', 'mejor día', 'amarillo')}
        ${tile('calendario', lista.length, lista.length === 1 ? 'día registrado' : 'días registrados', 'verde')}
      </div>
      <div class="tarjeta">
        <div class="fila"><h2>${ico('sube')} Últimos 14 días</h2><span class="tenue">${total ? `${fmtNum(total)} pasos en total` : ''}</span></div>
        <div id="graficaPasos"></div>
      </div>
      ${estado.saludUrl ? `<div class="tarjeta">
        <div class="fila"><div><h2>${ico('repetir')} Sincronización automática</h2><p class="tenue">${estado.saludSync ? `Última vez: ${fmtFechaHora(estado.saludSync)}` : 'Todavía no se ha sincronizado'}</p></div>
        <button class="btn sec" data-a="syncSalud">${ico('sincronizar')} Sincronizar</button></div>
      </div>` : `<a class="tarjeta enlace-tarjeta" href="#ajustes/salud">
        <div class="fila"><div><h2>${ico('repetir')} Traer los pasos desde otra app</h2><p class="tenue">Conecta una hoja de Google y DanTal los leerá solo.</p></div><span class="chev">›</span></div>
      </a>`}
      <form id="formPasos" class="tarjeta" novalidate>
        <div class="fila"><h2>${edit ? `${ico('lapiz')} Editar día` : `${ico('mas')} Añadir día`}</h2>${edit ? '<button type="button" class="enlace" data-a="cancelarPaso">Cancelar</button>' : ''}</div>
        <p class="tenue">${edit ? `Editando el ${fmtCorta(edit.fecha)}.` : 'Anota lo que te marque el reloj o el móvil. Solo hacen falta los pasos.'}</p>
        <label class="campo">Fecha<input type="date" name="fecha" value="${edit?.fecha || hoyF}" max="${hoyF}" ${edit ? 'disabled' : ''} required></label>
        <div class="medida-grid">
          ${Object.entries(ACTIVIDAD_CAMPOS).map(([k, c]) => `<label class="campo"><span>${c.nombre} <small class="tenue">(${c.unidad})</small></span>
            <input type="number" name="${k}" inputmode="numeric" step="${c.paso}" min="${c.min}" max="${c.max}" value="${v(k)}" placeholder="—"></label>`).join('')}
        </div>
        <button class="btn" type="submit">${edit ? 'Guardar cambios' : 'Guardar día'}</button>
      </form>
      ${recientes.length ? `<div class="tarjeta">
        <div class="fila"><h2>${ico('carpeta')} Días registrados</h2><span class="tenue">${lista.length} en total</span></div>
        ${recientes.map(d => `<div class="medida-item">
          <div class="fila"><b>${fmtCorta(d.fecha)}</b><div class="acciones">
            <button class="icono peq con-texto" data-a="editarPaso" data-f="${d.fecha}" title="Editar este día">✎ Editar</button>
            <button class="icono peq con-texto" data-a="borrarPaso" data-f="${d.fecha}" title="Borrar este día">${ico('papelera')} Borrar</button>
          </div></div>
          <div class="series-chips">${Object.entries(ACTIVIDAD_CAMPOS).filter(([k]) => d[k] != null && d[k] !== '').map(([k, c]) => `<span><small>${c.nombre}</small>${fmtActividad(k, d[k])} ${c.unidad}</span>`).join('')}</div>
        </div>`).join('')}
      </div>` : ''}
      <p class="tenue">${ico('candado')} Estos datos se guardan en tu dispositivo${modoNube() ? ' y en tu cuenta' : ''}. Puedes apuntarlos a mano, importarlos de un archivo, conectar una hoja publicada o conectar Google Health en Perfil → Conexiones.</p>
    `,
  });
}

function guardarPasos(f) {
  const fecha = ui.pasoEdit || String(f.get('fecha') || hoy());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || fecha > hoy()) { toast('Elige una fecha válida que no sea futura.'); return; }
  const datos = { fecha };
  let alguno = false;
  for (const [k, c] of Object.entries(ACTIVIDAD_CAMPOS)) {
    const raw = String(f.get(k) ?? '').trim();
    if (raw === '') { datos[k] = null; continue; }
    const num = Number(raw);
    if (!Number.isFinite(num)) { toast(`Revisa el campo ${c.nombre.toLowerCase()}.`); return; }
    if (num < c.min || num > c.max) { toast(`${c.nombre}: usa un valor entre ${c.min} y ${c.max} ${c.unidad}.`); return; }
    datos[k] = esEntero(k) ? Math.round(num) : Math.round(num * 10) / 10;
    alguno = true;
  }
  if (!alguno) { toast('Anota al menos los pasos del día.'); return; }
  const lista = estado.actividad || (estado.actividad = []);
  const idx = lista.findIndex(a => a.fecha === fecha);
  const actualizada = idx !== -1;
  if (actualizada) {
    // Lo que corriges a mano manda: deja de contar como traído de
    // Google Health y la sincronización ya no lo pisa.
    const fuente = { ...(lista[idx].fuente || {}) };
    for (const k of Object.keys(ACTIVIDAD_CAMPOS)) if (datos[k] != null) delete fuente[k];
    lista[idx] = { ...lista[idx], ...datos, ...(Object.keys(fuente).length ? { fuente } : {}) };
    if (!Object.keys(fuente).length) delete lista[idx].fuente;
  }
  else lista.push(datos);
  lista.sort((a, b) => a.fecha.localeCompare(b.fecha));
  ui.pasoEdit = null;
  guardar(); render();
  toast(actualizada ? 'Día actualizado' : 'Día guardado');
}

function dibujarGraficaPasos() {
  const cont = $('#graficaPasos');
  if (!cont) return;
  const dias = ultimosDias(14);
  const mapa = new Map(actividadDe().map(d => [d.fecha, d]));
  const vals = dias.map(f => Number(mapa.get(f)?.pasos || 0));
  if (!vals.some(v => v > 0)) {
    cont.innerHTML = `<p class="tenue centro">Aún no hay pasos. Añádelos a mano o conecta una hoja para verlos aquí.</p>`;
    return;
  }
  const W = 320, H = 150, P = 28, base = H - P;
  const max = Math.max(1000, ...vals);
  const n = dias.length;
  const ancho = (W - 2 * P) / n;
  const hoyF = hoy();
  cont.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="svg-graf" role="img" aria-label="Pasos de los últimos 14 días">
      <line x1="${P}" y1="${base}" x2="${W - P}" y2="${base}" class="eje"/>
      <text x="${P - 4}" y="26" text-anchor="end" class="etq">${fmtNum(max)}</text>
      ${vals.map((v, i) => {
        const h = v ? Math.max(2, (base - 16) * (v / max)) : 0;
        const x = P + i * ancho + ancho * 0.16, w = ancho * 0.68;
        return `<rect class="barra ${dias[i] === hoyF ? 'hoy' : ''}" x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2"><title>${fmtCorta(dias[i])}: ${fmtNum(v)} pasos</title></rect>`;
      }).join('')}
      <text x="${P}" y="${H - 6}" class="etq">${fmtDia(dias[0])}</text>
      <text x="${W - P}" y="${H - 6}" text-anchor="end" class="etq">${fmtDia(dias[n - 1])}</text>
    </svg>`;
}

// ------------------ Sincronización automática ------------------------
let syncEnCurso = false;
let saludIntento = 0;

// Intenta traer datos de la dirección guardada, como mucho una vez por hora.
function intentarSyncAutomatico() {
  if (!estado.saludUrl) return;
  const ahora = Date.now();
  const ultima = Date.parse(estado.saludSync || '') || 0;
  if (ahora - saludIntento < 3600000 || ahora - ultima < 3600000) return;
  saludIntento = ahora;
  sincronizarSalud({ silencioso: true });
}

async function sincronizarSalud({ silencioso = false } = {}) {
  const url = String(estado.saludUrl || '').trim();
  if (!url) { if (!silencioso) toast('Primero pega la dirección de tu hoja o archivo.'); return; }
  if (syncEnCurso) return;
  syncEnCurso = true;
  try {
    const resp = await fetch(url, { cache: 'no-store' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const r = interpretarSalud(await resp.text(), url);
    if (!r.ok) { if (!silencioso) toast(r.error, { ms: 7000 }); return; }
    const antes = JSON.stringify(estado);
    const m = fusionarMedidas(estado.medidas || (estado.medidas = []), r.filas || []);
    const a = fusionarActividad(estado.actividad || (estado.actividad = []), r.actividad || []);
    estado.saludSync = new Date().toISOString();
    guardar();
    const cambios = m.nuevas + m.completadas + a.nuevas + a.actualizadas;
    if (!silencioso || cambios) {
      render();
      toast(cambios
        ? `Sincronizado: ${a.nuevas} ${a.nuevas === 1 ? 'día nuevo' : 'días nuevos'} de actividad y ${m.nuevas} de medidas`
        : 'Todo estaba al día',
        { accion: 'Deshacer', alPulsar: () => { estado = JSON.parse(antes); guardar(); render(); } });
    }
  } catch {
    if (!silencioso) toast('No he podido leer esa dirección. Comprueba que la hoja esté publicada y que tengas internet.', { ms: 7000 });
  } finally { syncEnCurso = false; }
}

// Agrupa las mediciones por semana o mes (media del periodo). El cálculo vive
// en el módulo puro para que la interfaz y la PARTE 4 usen el mismo criterio.
function puntosPorPeriodo(puntos, periodo) {
  return mediasPorPeriodo(puntos, periodo);
}

function graficaMedidasHTML() {
  const campo = MEDIDAS_CAMPOS[ui.metricaMedida] ? ui.metricaMedida : 'peso';
  const meta = MEDIDAS_CAMPOS[campo];
  const puntos = conHuecos(puntosPorPeriodo(valoresMedida(campo), ui.periodoMedida), { periodo: ui.periodoMedida });
  if (!puntos.length) {
    return `<p class="tenue centro">Aún no hay datos de ${meta.nombre.toLowerCase()}. Anota una medición para ver la evolución.</p>`;
  }
  const ult = puntos[puntos.length - 1];
  const cambio = ult.v - puntos[0].v;
  const vals = puntos.map(p => p.v);
  const min = Math.min(...vals), max = Math.max(...vals);
  return `${evolucionMedidas(puntos, { unidad: meta.unidad, nombre: meta.nombre, periodo: ui.periodoMedida })}
    <div class="stats mini">
      <div><b>${fmtDec(ult.v)}</b><span>${ui.periodoMedida === 'todo' ? 'último' : 'media'} · ${meta.unidad}</span></div>
      <div><b>${fmtDeltaMedida(cambio, campo)}</b><span>desde el inicio</span></div>
      <div><b>${fmtDec(min)}–${fmtDec(max)}</b><span>rango · ${meta.unidad}</span></div>
    </div>
    <p class="tenue">${puntos.length} ${puntos.length === 1 ? 'punto' : 'puntos'} de ${meta.nombre.toLowerCase()}. Los círculos son datos; la línea discontinua es la tendencia calculada y se corta donde no hay registros.</p>`;
}

function dibujarGraficaMedidas() {
  const cont = $('#graficaMedidas');
  if (cont) cont.innerHTML = graficaMedidasHTML();
}

function dibujarGraficaEvolucion() {
  const cont = $('#graficaEvolucion');
  if (cont) cont.innerHTML = graficaMedidasHTML();
}

// Nutrición: gasto energético y reparto de proteína, hidratos y grasa.
const ACTIVIDADES = {
  sedentario: { nombre: 'Sedentario', factor: 1.2, desc: 'Poco o nada de ejercicio' },
  ligero: { nombre: 'Ligero', factor: 1.375, desc: '1-3 días de entrenamiento por semana' },
  moderado: { nombre: 'Moderado', factor: 1.55, desc: '3-5 días de entrenamiento por semana' },
  alto: { nombre: 'Alto', factor: 1.725, desc: '6-7 días de entrenamiento por semana' },
  muyalto: { nombre: 'Muy alto', factor: 1.9, desc: 'Trabajo físico o doble sesión' },
};
const OBJETIVOS_NUTRI = {
  perder: { nombre: 'Perder grasa', factor: -0.2, prot: [2, 2.4], desc: 'Déficit moderado con proteína alta para conservar músculo.' },
  recomp: { nombre: 'Recomposición', factor: -0.1, prot: [1.8, 2.2], desc: 'Déficit suave: fuerza + proteína para cambiar composición.' },
  mantener: { nombre: 'Mantener', factor: 0, prot: [1.6, 2], desc: 'Mantén tu peso y mejora el rendimiento.' },
  ganar: { nombre: 'Ganar músculo', factor: 0.1, prot: [1.8, 2.2], desc: 'Superávit pequeño para ganar músculo sin grasa de más.' },
};

// El objetivo de entrenamiento y los días ya se preguntan en el asistente de bienvenida:
// los reutilizo para la nutrición y no repetir preguntas.
const NUTRI_DE_OBJETIVO = { musculo: 'ganar', recomp: 'recomp', fuerza: 'mantener', tonificar: 'recomp', perder: 'perder' };
const actividadPorDias = d => d <= 3 ? 'ligero' : d <= 5 ? 'moderado' : d <= 6 ? 'alto' : 'muyalto';

function nutricionDeForm(f) {
  const actividad = String(f.get('actividad') || '');
  const objetivo = String(f.get('objetivo') || '');
  const numONulo = v => {
    const t = String(v ?? '').trim();
    const n = Number(t);
    return t !== '' && Number.isFinite(n) && n > 0 ? n : null;
  };
  return {
    sexo: ['hombre', 'mujer'].includes(f.get('sexo')) ? f.get('sexo') : null,
    edad: numONulo(f.get('edad')),
    altura: numONulo(f.get('altura')),
    peso: String(f.get('peso') || '').trim() === '' ? null : Number(f.get('peso')),
    actividad: ACTIVIDADES[actividad] ? actividad : null,
    objetivo: OBJETIVOS_NUTRI[objetivo] ? objetivo : 'mantener',
    // El alta no pregunta por el ajuste adaptativo: no se desactiva en
    // silencio por la ausencia del checkbox (solo manda si el formulario
    // de nutrición lo incluye, marcado con adaptativoPresente).
    // Selector Automático | Manual (2.100): automático conserva el
    // ajuste guardado (adaptativo o cálculo base) y limpia el objetivo
    // fijo; manual conserva el número escrito. Sin cambiar el cálculo.
    adaptativo: f.has('adaptativoPresente') ? f.has('adaptativo') : true,
    kcalManual: f.get('modoKcal') === 'automatico' || String(f.get('kcalManual') || '').trim() === ''
      ? null : Number(f.get('kcalManual')),
  };
}

function leerNutricion() {
  const form = $('#formNutricion');
  if (!form) return null;
  // El formulario solo toca datos del perfil: conserva los objetivos
  // aceptados/manuales que ya vivían dentro de estado.nutricion.
  return { ...(estado.nutricion || {}), ...nutricionDeForm(new FormData(form)) };
}

function guardarNutricion() {
  const n = leerNutricion();
  if (!n) return;
  estado.nutricion = n;
  guardar();
}

// Guarda en el lista de medidas de siempre. La validación y las medias viven
// en js/evolucion.js; aquí solo se pide confirmación y se fusiona por fecha
// conservando los campos que el formulario no ha tocado.
async function guardarMedida(f, { soloPeso = false } = {}) {
  const editando = ui.medidaEdit;
  const fecha = editando || String(f.get('fecha') || hoy());
  const campos = soloPeso ? { peso: MEDIDAS_CAMPOS.peso } : MEDIDAS_CAMPOS;
  const origen = {};
  if (!soloPeso) {
    for (const k of COMPOSICION_CAMPOS) {
      const v = String(f.get(`origen_${k}`) || 'medido');
      origen[k] = ['medido', 'estimado'].includes(v) ? v : 'medido';
    }
  }
  const entrada = { fecha, hora: f.get('hora'), nota: f.get('nota'), origen };
  for (const k of Object.keys(campos)) entrada[k] = f.get(k);
  const r = validarMedicion(entrada, { campos, hoy: hoy(), registros: estado.medidas || [] });
  if (!r.valido) { toast(r.errores[0].mensaje); return; }

  const lista = estado.medidas || (estado.medidas = []);
  const idx = lista.findIndex(m => m.fecha === r.datos.fecha);
  const anterior = idx >= 0 ? lista[idx] : null;
  if (!editando && r.advertencias.some(a => a.duplicado)) {
    const mismosValores = Object.keys(campos).every(k => {
      const a = r.datos[k], b = anterior?.[k] ?? null;
      return (a == null && b == null) || a === b;
    });
    if (mismosValores && (anterior?.hora || null) === r.datos.hora && (anterior?.nota || '') === (r.datos.nota || '')) {
      toast('Ese dato ya está registrado en esta fecha.');
      return;
    }
    const aceptar = await confirmar(`Ya hay un registro del ${fmtCorta(r.datos.fecha)}. Se conservarán las medidas y la nota anteriores; solo se actualizarán los campos rellenados.`,
      { titulo: 'Registro duplicado', ok: 'Actualizar' });
    if (!aceptar) return;
  }

  const anomaliasNuevas = r.advertencias.filter(a => !a.duplicado && a.campo in campos).map(a => a.campo);
  if (anomaliasNuevas.length) {
    const detalle = r.advertencias.find(a => a.campo === anomaliasNuevas[0])?.mensaje || '';
    const aceptar = await confirmar(`${detalle} ¿Guardarlo de todos modos y marcarlo para corregirlo después?`,
      { titulo: 'Revisa la medición', ok: 'Guardar y marcar' });
    if (!aceptar) { toast('Revisa el valor y vuelve a guardar.'); return; }
  }

  const aplicar = { fecha: r.datos.fecha };
  if (soloPeso) {
    // El registro rápido nunca pone a null las medidas que no ha enviado.
    aplicar.peso = r.datos.peso;
    if (r.datos.hora) aplicar.hora = r.datos.hora;
    else if (anterior?.hora) aplicar.hora = anterior.hora;
    if (r.datos.nota) aplicar.nota = r.datos.nota;
    else if (anterior?.nota) aplicar.nota = anterior.nota;
  } else {
    Object.assign(aplicar, r.datos);
    const origenes = {};
    for (const k of COMPOSICION_CAMPOS) origenes[k] = r.datos[k] == null ? 'desconocido' : r.origen[k];
    aplicar.origen = { ...(anterior?.origen || {}), ...origenes };
  }
  const corregidas = Object.keys(campos).filter(k => r.datos[k] != null && !anomaliasNuevas.includes(k));
  const anomalias = [...new Set([...(anterior?.anomalias || []), ...anomaliasNuevas])].filter(k => !corregidas.includes(k));
  if (anomalias.length) aplicar.anomalias = anomalias;
  else delete aplicar.anomalias;

  if (anterior) {
    const fuente = { ...(anterior.fuente || {}) };
    for (const k of Object.keys(campos)) if (r.datos[k] != null) delete fuente[k];
    lista[idx] = { ...anterior, ...aplicar, ...(Object.keys(fuente).length ? { fuente } : {}) };
    if (!Object.keys(fuente).length) delete lista[idx].fuente;
  } else lista.push(aplicar);
  lista.sort((a, b) => a.fecha.localeCompare(b.fecha));
  ui.medidaEdit = null;
  guardar(); render();
  toast(anomaliasNuevas.length ? 'Guardado con aviso: revisa el dato marcado'
    : anterior ? 'Medición actualizada' : 'Medición guardada');
}

function formNutricionHTML() {
  const n = { ...NUTRICION_DEF, ...(estado.nutricion || {}) };
  const ult = ultimoPeso();
  const peso = n.peso ?? ult?.v ?? '';
  const manual = Number(n.kcalManual) > 0;
  const sueloKcal = metasAutoNutricion(n)?.sueloKcal || 1200;
  return `<form id="formNutricion" class="tarjeta" novalidate>
    <div class="nutri-grid">
      <label class="campo">Sexo<select name="sexo" data-a="nutricion">
        <option value="" ${!n.sexo ? 'selected' : ''}>Sin declarar</option>
        <option value="hombre" ${n.sexo === 'hombre' ? 'selected' : ''}>Hombre</option>
        <option value="mujer" ${n.sexo === 'mujer' ? 'selected' : ''}>Mujer</option>
      </select></label>
      <label class="campo">Edad<input type="number" name="edad" inputmode="numeric" min="14" max="100" value="${n.edad ?? ''}" placeholder="—" data-a="nutricion"></label>
      <label class="campo">Altura (cm)<input type="number" name="altura" inputmode="numeric" min="120" max="230" value="${n.altura ?? ''}" placeholder="—" data-a="nutricion"></label>
      <label class="campo">Peso (kg)<input type="number" name="peso" inputmode="decimal" step="0.1" min="30" max="400" value="${peso}" placeholder="—" data-a="nutricion"></label>
    </div>
    <div class="nutri-grid">
      <label class="campo">Actividad<select name="actividad" data-a="nutricion">
        <option value="" ${!n.actividad ? 'selected' : ''}>Sin declarar</option>
        ${Object.entries(ACTIVIDADES).map(([k, a]) => `<option value="${k}" ${n.actividad === k ? 'selected' : ''}>${a.nombre} · ${a.desc}</option>`).join('')}
      </select></label>
      <label class="campo">Objetivo<select name="objetivo" data-a="nutricion">
        ${Object.entries(OBJETIVOS_NUTRI).map(([k, o]) => `<option value="${k}" ${n.objetivo === k ? 'selected' : ''}>${o.nombre}</option>`).join('')}
      </select></label>
    </div>
    <fieldset class="modo-kcal">
      <legend>¿Cómo se calculan tus calorías?</legend>
      <input type="hidden" name="adaptativoPresente" value="1">
      <input type="checkbox" name="adaptativo" hidden aria-hidden="true" tabindex="-1" ${n.adaptativo !== false ? 'checked' : ''}>
      <div class="modo-kcal-sel">
        <label><input type="radio" name="modoKcal" value="automatico" data-a="nutricion" ${manual ? '' : 'checked'}><span>Automático</span></label>
        <label><input type="radio" name="modoKcal" value="manual" data-a="nutricion" ${manual ? 'checked' : ''}><span>Manual</span></label>
      </div>
      <p class="modo-kcal-estado" id="modoKcalEstado" role="status"></p>
      <label class="campo">Objetivo fijo (kcal, solo en manual)<input type="number" name="kcalManual" inputmode="numeric" min="${sueloKcal}" max="5000" step="50" value="${n.kcalManual || ''}" placeholder="—" data-a="nutricion" ${manual ? '' : 'disabled'}></label>
    </fieldset>
    <p class="tenue" id="nutriPesoNota">${notaPesoHTML(n, ult)}</p>
    <p class="tenue">Los resultados se actualizan al escribir. Mifflin-St Jeor usa el <b>sexo fisiológico</b> solo como constante de la fórmula (+5 hombre, −161 mujer); no es una etiqueta de identidad. Un campo vacío es «desconocido», nunca cero.</p>
  </form>`;
}

function segNutricion() {
  return pagina({
    titulo: 'Calorías y proteína', padre: 'seguimiento', sub: 'Evoluciona · Cuerpo · Gasto diario, nutrientes, fibra, agua e índice de masa corporal',
    cuerpo: `${cabeceraEvoluciona('cuerpo', 'seguimiento/nutricion')}
      ${formNutricionHTML()}
      <div id="nutriResultados"></div>
      <div class="botones"><a class="btn sec" href="#seguimiento/medidas">${ico('bascula')} Registrar mi peso</a></div>
      <p class="tenue">Es una estimación, no consejo médico. DanTal ajusta el objetivo hasta 200 kcal según tu peso y tus registros; también puedes fijar tu propio número.</p>
    `,
  });
}

function actualizarNutricion() {
  const cont = $('#nutriResultados');
  if (!cont) return;
  const n = leerNutricion() || estado.nutricion;
  const ult = ultimoPeso();
  const nota = $('#nutriPesoNota');
  if (nota) nota.innerHTML = notaPesoHTML(n, ult);
  // Estado del selector Automático | Manual, siempre visible junto al
  // control: manual si hay objetivo fijo, automático si no (con ajuste
  // según evolución o cálculo base, según lo guardado).
  const estadoModo = $('#modoKcalEstado');
  const campoFijo = document.querySelector('#formNutricion [name="kcalManual"]');
  const radioManual = document.querySelector('#formNutricion [name="modoKcal"][value="manual"]');
  if (estadoModo && campoFijo && radioManual) {
    const esManual = radioManual.checked;
    campoFijo.disabled = !esManual;
    const sueloKcal = metasAutoNutricion(n)?.sueloKcal || 1200;
    campoFijo.min = String(sueloKcal);
    estadoModo.innerHTML = esManual
      ? (Number(n?.kcalManual) > 0
        ? `<b>Estás en manual:</b> tu objetivo fijo es ${fmtNum(Math.max(sueloKcal, Number(n.kcalManual)))} kcal y no se mueve solo.${Number(n.kcalManual) < sueloKcal ? ` El mínimo seguro para ti es ${fmtNum(sueloKcal)} kcal.` : ''}`
        : `<b>Estás en manual:</b> escribe tu objetivo fijo en kcal (mínimo seguro: ${fmtNum(sueloKcal)}).`)
      : n?.adaptativo !== false
        ? '<b>Estás en automático:</b> DanTal ajusta según tu evolución, hasta 200 kcal.'
        : '<b>Estás en automático</b> sin ajuste según tu evolución: se usa el cálculo base.';
  }
  const m = metasNutricion(n);
  if (!m) {
    cont.innerHTML = `<div class="tarjeta"><p class="tenue centro">Sin dato: falta declarar <b>${esc(datosNutricionFaltantes(n).join(', ') || 'datos del perfil')}</b> para ver el cálculo. No se inventa ninguna cifra.</p></div>`;
    return;
  }
  const { bmr, tdee, kcal, protMin, protMax, protG, grasaG, carbsG, fibraG, imc, act, obj } = m;
  const aguaL = Math.round(m.aguaMl / 100) / 10;
  const imcCat = imc < 18.5 ? 'Bajo peso' : imc < 25 ? 'Peso dentro del rango habitual' : imc < 30 ? 'Sobrepeso' : 'Obesidad';
  const signo = obj.factor > 0 ? '+' : obj.factor < 0 ? '−' : '';
  const diferencia = Math.abs(kcal - tdee);
  const exceso = protG * 4 + grasaG * 9 > kcal;
  cont.innerHTML = `
    <div class="tiles cuatro">
      ${tile('fuego', fmtNum(kcal), 'kcal al día', 'naranja')}
      ${tile('proteina', `${protG} g`, 'proteína', 'verde')}
      ${tile('bascula', `${fmtDec(m.peso)} kg`, 'peso usado', 'azul')}
      ${tile('grafico', imc.toFixed(1), imcCat.toLowerCase(), 'violeta')}
    </div>
    <div class="tarjeta">
      <h2>${ico('fuego')} Cómo sale el número</h2>
      <div class="nutri-linea"><span>Gasto en reposo (lo que gastas sin moverte)</span><b>${fmtNum(bmr)} kcal</b></div>
      <div class="nutri-linea"><span>Gasto total · ${act.nombre}</span><b>${fmtNum(tdee)} kcal</b></div>
      <div class="nutri-linea"><span>${obj.nombre}${obj.factor ? ` (${signo}${Math.abs(Math.round(obj.factor * 100))} %)` : ''}</span><b>${fmtNum(m.kcalBase)} kcal</b></div>
      ${m.ajuste ? `<div class="nutri-linea"><span>Ajuste adaptativo</span><b>${m.ajuste > 0 ? '+' : '−'}${fmtNum(Math.abs(m.ajuste))} kcal</b></div>` : ''}
      <div class="nutri-linea destacada"><span>Objetivo que usa DanTal</span><b>${fmtNum(kcal)} kcal</b></div>
      <p class="tenue">${obj.desc}${obj.factor ? `<br>${obj.factor < 0 ? 'Comer menos de lo que gastas' : 'Comer más de lo que gastas'} de ${fmtNum(diferencia)} kcal al día sobre tu gasto.` : ''}</p>
    </div>
    <div class="tarjeta" id="nutriAdapt">
      <h2>${ico('repetir')} Calorías adaptativas</h2>
      ${m.modo === 'manual'
        ? `<p class="tenue">Estás usando un objetivo fijo de <b>${fmtNum(kcal)} kcal</b>. Para volver al ajuste automático, elige «Automático» arriba.</p>`
        : m.modo === 'base'
          ? `<p class="tenue">Estás en automático sin ajuste según tu evolución. Se usa el cálculo inicial de <b>${fmtNum(m.kcalBase)} kcal</b>.</p>`
          : `<div class="nutri-linea"><span>Cálculo inicial</span><b>${fmtNum(m.kcalBase)} kcal</b></div>
             <div class="nutri-linea destacada"><span>Objetivo adaptado</span><b>${fmtNum(kcal)} kcal</b></div>
             <p class="tenue">${esc(m.adapt.motivo)}</p>
             <p class="tenue">${esc(m.adapt.detalle)}.${m.adapt.suficiente ? '' : ' Sigue registrando peso y comidas para afinar el número.'}</p>`}
      <p class="tenue">Es una orientación, no un diagnóstico. El ajuste es como máximo de 200 kcal y nunca sustituye el consejo de un profesional.</p>
    </div>
    <div class="tarjeta">
      <h2>${ico('comida')} Reparto diario</h2>
      <div class="tiles">
        <div class="tile"><span class="ic verde">${ico('proteina')}</span><b>${protG} g</b><small>proteína · ${obj.prot[0]}–${obj.prot[1]} g/kg</small></div>
        <div class="tile"><span class="ic amarillo">${ico('aguacate')}</span><b>${grasaG} g</b><small>grasas · 25 % de las kcal</small></div>
        <div class="tile"><span class="ic azul">${ico('arroz')}</span><b>${carbsG} g</b><small>carbohidratos · el resto</small></div>
      </div>
      <div class="nutri-linea"><span>Rango de proteína</span><b>${protMin}–${protMax} g</b></div>
      <div class="nutri-linea"><span>Fibra orientativa</span><b>${fibraG} g</b></div>
      <div class="nutri-linea"><span>Agua orientativa</span><b>${aguaL} L</b></div>
      <div class="nutri-linea"><span>Proteína por comida (4 comidas)</span><b>${Math.round(protG / 4)} g</b></div>
      ${exceso ? '<p class="tenue">Con este objetivo, la proteína y la grasa ocupan casi todas las calorías: reduce un poco la grasa o elige un objetivo con más margen.</p>' : ''}
      <p class="tenue">${CAMPOS_META.map(c => `${ETIQUETAS_META[c]} ${ORIGEN_TXT[m.objetivos?.origen?.[c]] || 'Automático'}`).join(' · ')}</p>
      ${explicacionCambiosHTML(m.objetivos?.cambios)}
    </div>
    <div class="tarjeta">
      <h2>${ico('bascula')} Índice de masa corporal (IMC)</h2>
      <p><b>${imc.toFixed(1)}</b> · ${imcCat}</p>
      <p class="tenue">Es la relación entre tu peso y tu altura, y solo sirve como referencia: no distingue masa muscular de grasa. Para valorar tu composición, usa también el peso, la cintura y las fotos.</p>
    </div>
  `;
}

// ---------------------------------------------------------------------
// FASE 9 · PARTE 2 — propuesta inicial, objetivos editables y su explicación.
// Todo se guarda DENTRO de estado.nutricion.objetivos; no hay otro modelo.
// ---------------------------------------------------------------------
const ORIGEN_TXT = { calculado: 'Automático', manual: 'Manual', aceptado: 'Aceptado' };
const META_ICONOS = { kcal: 'fuego', protG: 'proteina', grasaG: 'aguacate', carbsG: 'arroz', fibraG: 'trigo', aguaMl: 'gota' };
const META_CONFIG = {
  kcal: { unidad: 'kcal', min: 1200, max: 6000, step: 50 },
  protG: { unidad: 'g', min: 0, max: 500, step: 1 },
  grasaG: { unidad: 'g', min: 0, max: 1000, step: 1 },
  carbsG: { unidad: 'g', min: 0, max: 1000, step: 1 },
  fibraG: { unidad: 'g', min: 0, max: 200, step: 1 },
  aguaMl: { unidad: 'ml', min: 0, max: 10000, step: 50 },
};

function origenChipHTML(origen) {
  const k = ORIGEN_TXT[origen] ? origen : 'calculado';
  return `<small class="chip-origen ${k}">${ORIGEN_TXT[k]}</small>`;
}

function explicacionCambiosHTML(cambios = []) {
  if (!cambios.length) return '<p class="tenue">Ningún valor difiere del cálculo automático actual.</p>';
  return `<p class="tenue"><b>Qué ha cambiado y por qué:</b> ${cambios.map(c =>
    `${esc(ETIQUETAS_META[c.campo] || c.campo)} ${fmtNum(c.antes)} → ${fmtNum(c.despues)} (${esc(c.motivo)})`).join('; ')}.</p>`;
}

function datosNutricionFaltantes(n = estado.nutricion) {
  const ult = ultimoPeso();
  const peso = n?.peso != null && String(n.peso).trim() !== '' ? n.peso : ult?.v;
  const faltan = [];
  if (n?.sexo !== 'hombre' && n?.sexo !== 'mujer') faltan.push('sexo');
  if (!numero(n?.edad, { min: 14, max: 100 }).ok) faltan.push('edad');
  if (!numero(n?.altura, { min: 120, max: 230 }).ok) faltan.push('altura');
  if (!numero(peso, { min: 30, max: 400 }).ok) faltan.push('peso');
  if (!ACTIVIDADES[n?.actividad]) faltan.push('actividad');
  return faltan;
}

// Calcula la propuesta con el motor de la Parte 1 y le aplica encima los
// objetivos ya elegidos para no sobrescribirlos sin permiso.
function propuestaDesdeEstado(n = estado.nutricion) {
  const auto = metasAutoNutricion(n);
  if (!auto) {
    const faltan = datosNutricionFaltantes(n);
    return {
      ok: false, faltan: faltan.length ? faltan : ['datos del perfil'],
      avisos: ['Faltan datos para calcular la propuesta inicial. No se inventan valores.'],
      propuesta: null,
    };
  }
  const r = propuestaNutricionInicial({
    sexo: n?.sexo, edad: auto.edad, altura: auto.cm, peso: auto.peso,
    factorActividad: auto.act.factor, objetivoFactor: auto.obj.factor,
    kcalManual: n?.kcalManual, kcalObjetivo: auto.kcal,
    protG: auto.protG, grasaPct: n?.objetivos?.grasaPct ?? 25,
  });
  if (!r.ok) return r;
  const aplicadas = aplicarObjetivosNutricion({
    auto: {
      kcal: r.propuesta.kcal, protG: r.propuesta.protG, grasaG: r.propuesta.grasaG,
      carbsG: r.propuesta.carbsG, fibraG: r.propuesta.fibraG, aguaMl: r.propuesta.aguaMl,
    },
    overrides: objetivosGuardados(n, auto.sueloKcal),
    grasaPct: n?.objetivos?.grasaPct ?? 25,
  });
  return { ...r, aplicadas };
}

function metaTilesHTML(valores, origen = {}) {
  return `<div class="tiles cuatro">${CAMPOS_META.map((campo, i) => {
    const color = ['naranja', 'verde', 'amarillo', 'azul', 'violeta', 'azul'][i % 6];
    return tile(META_ICONOS[campo], `${fmtNum(valores[campo])} ${META_CONFIG[campo].unidad}`,
      `${ETIQUETAS_META[campo]} · ${ORIGEN_TXT[origen[campo]] || 'Automático'}`, color);
  }).join('')}</div>`;
}

function propuestaPendienteHTML() {
  const p = ui.propuestaPendiente;
  if (!p) return '';
  if (!p.ok) {
    return `<div class="tarjeta" id="propuestaInicial">
      <h2>${ico('recibo')} Propuesta inicial pendiente</h2>
      <p class="tenue">No se han podido calcular todos los valores: falta <b>${esc(p.faltan.join(', '))}</b>.</p>
      ${avisosHTML(p.avisos)}
      <p class="tenue">Puedes completar los datos arriba y recalcular cuando quieras. Mientras tanto, la app sigue usando tus objetivos anteriores.</p>
      <div class="botones"><button class="btn sec" data-a="propuestaRecalcular">Recalcular propuesta</button>
        <button class="btn sec" data-a="propuestaDescartar">Descartar aviso</button></div>
    </div>`;
  }
  const v = p.aplicadas.valores;
  return `<div class="tarjeta" id="propuestaInicial">
    <h2>${ico('recibo')} Propuesta inicial para revisar</h2>
    <p class="tenue">Gasto en reposo <b>${fmtNum(p.propuesta.tmb)}</b> kcal · gasto total diario <b>${fmtNum(p.propuesta.tdee)}</b> kcal · mantenimiento <b>${fmtNum(p.propuesta.mantenimiento)}</b> kcal. El objetivo se ajusta según ${esc(OBJETIVOS_NUTRI[estado.nutricion?.objetivo]?.nombre.toLowerCase() || 'tu objetivo')}.</p>
    ${metaTilesHTML(v, p.aplicadas.origen)}
    ${explicacionCambiosHTML(p.aplicadas.cambios)}
    ${formulaHTML(p.formulas, {
      tmb: 'Gasto en reposo', tdee: 'Gasto total diario', tef: 'Energía al digerir', neat: 'Movimiento diario sin entrenar', ejercicio: 'Ejercicio',
      grasa: 'Grasa', carbs: 'Hidratos', fibra: 'Fibra', agua: 'Agua',
    })}
    ${avisosHTML([...p.avisos, ...p.aplicadas.avisos])}
    <div class="botones"><button class="btn" data-a="propuestaAceptar">Aceptar estos objetivos</button>
      <button class="btn sec" data-a="propuestaDescartar">Revisar y editar abajo</button></div>
  </div>`;
}

function formObjetivosHTML() {
  const m = metasNutricion();
  const valores = m?.objetivos?.valores || {};
  const origen = m?.objetivos?.origen || {};
  const sueloKcal = m?.sueloKcal || 1200;
  return `<form id="formObjetivos" class="tarjeta" novalidate>
    <h2>${ico('objetivo')} Mis objetivos diarios</h2>
    <p class="tenue">Escribe solo lo que quieres fijar a mano. Deja un campo vacío para usar el cálculo automático del perfil. Cada valor muestra si es <b>automático</b>, <b>manual</b> o <b>aceptado</b>.</p>
    <div class="nutri-grid">
      ${CAMPOS_META.map(campo => {
    const c = META_CONFIG[campo];
    const min = campo === 'kcal' ? sueloKcal : c.min;
    return `<label class="campo">${ETIQUETAS_META[campo]} ${origenChipHTML(origen[campo])}
        <input type="number" data-a="objetivo" data-c="${campo}" inputmode="${campo === 'kcal' ? 'numeric' : 'decimal'}"
          min="${min}" max="${c.max}" step="${c.step}" value="${valores[campo] ?? ''}" placeholder="${m ? 'automático' : 'sin dato'}">
        <small class="tenue">${c.unidad}</small></label>`;
  }).join('')}
    </div>
    <p class="tenue">Si fijas calorías, proteína o grasa, los valores dependientes se recalculan; los demás campos manuales se conservan. Agua y fibra se pueden fijar por separado.</p>
    <div id="objetivosRes"></div>
    <div class="botones"><button type="button" class="btn" data-a="objetivosGuardar">Guardar objetivos</button>
      <button type="button" class="btn sec" data-a="objetivosCancelar">Cancelar</button>
      <button type="button" class="btn sec" data-a="objetivosAuto">Volver a automático</button></div>
  </form>`;
}

function objetivosDelFormulario() {
  const overrides = {};
  const avisos = [];
  const auto = metasAutoNutricion() || {};
  const guardados = objetivosGuardados(estado.nutricion, auto.sueloKcal);
  document.querySelectorAll('#formObjetivos [data-a="objetivo"]').forEach(inp => {
    const campo = inp.dataset.c;
    const raw = String(inp.value ?? '').trim();
    if (raw === '' || !META_CONFIG[campo]) return;
    const min = campo === 'kcal' ? Math.max(1200, auto.sueloKcal || 0) : META_CONFIG[campo].min;
    const v = numero(raw, { min, max: META_CONFIG[campo].max });
    if (!v.ok) {
      avisos.push(campo === 'kcal'
        ? `Calorías: el mínimo seguro para ti es ${fmtNum(min)} kcal (nunca menos de 1200 ni de tu gasto en reposo).`
        : `${ETIQUETAS_META[campo]}: usa un valor entre ${min} y ${META_CONFIG[campo].max} ${META_CONFIG[campo].unidad}.`);
      return;
    }
    // El formulario viene precargado: un valor igual al automático NO es un
    // cambio manual, salvo que ya estuviera fijado a mano y se conserve.
    const igualAuto = Math.abs(v.valor - Number(auto[campo] ?? 0)) < 0.5;
    const manualGuardado = guardados[campo]?.origen === 'manual'
      && Math.abs(v.valor - guardados[campo].valor) < 0.5;
    if (igualAuto && !manualGuardado) return;
    overrides[campo] = { valor: v.valor, origen: 'manual' };
  });
  return { overrides, avisos };
}

function grasaPctDe(overrides, auto) {
  const grasa = overrides.grasaG?.valor;
  const kcal = overrides.kcal?.valor ?? auto.kcal;
  if (grasa == null || !kcal) return estado.nutricion?.objetivos?.grasaPct ?? 25;
  return Math.max(5, Math.min(70, Math.round(grasa * 9 / kcal * 1000) / 10));
}

function actualizarObjetivos() {
  const cont = $('#objetivosRes');
  if (!cont) return;
  const auto = metasAutoNutricion();
  if (!auto) {
    cont.innerHTML = `<p class="tenue">Falta <b>${esc(datosNutricionFaltantes().join(', ') || 'datos del perfil')}</b> para recalcular los objetivos.</p>`;
    return;
  }
  const { overrides, avisos } = objetivosDelFormulario();
  const r = aplicarObjetivosNutricion({
    auto: {
      kcal: auto.kcal, protG: auto.protG, grasaG: auto.grasaG,
      carbsG: auto.carbsG, fibraG: auto.fibraG, aguaMl: auto.aguaMl,
    },
    overrides, grasaPct: grasaPctDe(overrides, auto),
  });
  if (!r.ok) { cont.innerHTML = `<p class="tenue">Revisa: ${esc(r.faltan.join(', '))}.</p>`; return; }
  cont.innerHTML = `
    <div class="nutri-linea"><span>Reparto</span><b>${r.coherente ? 'Cuadra con las calorías' : 'No cuadra: revisa los manuales'}</b></div>
    ${CAMPOS_META.map(campo => `<div class="nutri-linea"><span>${ETIQUETAS_META[campo]} ${origenChipHTML(r.origen[campo])}</span><b>${fmtNum(r.valores[campo])} ${META_CONFIG[campo].unidad}</b></div>`).join('')}
    ${explicacionCambiosHTML(r.cambios)}
    ${avisosHTML([...avisos, ...r.avisos])}`;
}

function guardarObjetivos() {
  const auto = metasAutoNutricion();
  if (!auto) { toast(`Completa tu perfil antes de guardar objetivos: falta ${datosNutricionFaltantes().join(', ') || 'datos del perfil'}.`); return; }
  const { overrides, avisos } = objetivosDelFormulario();
  if (avisos.length) { toast(avisos[0]); return; }
  const pct = grasaPctDe(overrides, auto);
  const r = aplicarObjetivosNutricion({
    auto: {
      kcal: auto.kcal, protG: auto.protG, grasaG: auto.grasaG,
      carbsG: auto.carbsG, fibraG: auto.fibraG, aguaMl: auto.aguaMl,
    },
    overrides, grasaPct: pct,
  });
  if (!r.ok) { toast('Revisa los valores de los objetivos.'); return; }
  const origen = {};
  CAMPOS_META.forEach(campo => { origen[campo] = overrides[campo] ? 'manual' : 'aceptado'; });
  estado.nutricion = estado.nutricion || { ...NUTRICION_DEF };
  estado.nutricion.objetivos = { valores: { ...r.valores }, origen, grasaPct: pct, aceptadoEn: hoy() };
  estado.nutricion.kcalManual = origen.kcal === 'manual' ? r.valores.kcal : null;
  ui.propuestaPendiente = null;
  guardar(); render();
  toast('Objetivos guardados');
}

function aceptarPropuestaInicial() {
  const p = ui.propuestaPendiente;
  if (!p?.ok) return;
  estado.nutricion = estado.nutricion || { ...NUTRICION_DEF };
  const origen = {};
  CAMPOS_META.forEach(campo => { origen[campo] = p.aplicadas.origen[campo] === 'manual' ? 'manual' : 'aceptado'; });
  estado.nutricion.objetivos = {
    valores: { ...p.aplicadas.valores }, origen,
    grasaPct: p.aplicadas.grasaPct ?? 25, aceptadoEn: hoy(),
  };
  estado.nutricion.kcalManual = origen.kcal === 'manual' ? p.aplicadas.valores.kcal : null;
  ui.propuestaPendiente = null;
  cerrarModal(); guardar(); render();
  toast('Objetivos aceptados y guardados');
}

function mostrarPropuestaInicial() {
  const p = propuestaDesdeEstado();
  ui.propuestaPendiente = p;
  if (!p.ok) {
    toast(`No he podido calcular los objetivos: falta ${p.faltan.join(', ')}. Puedes completarlos en Nutrición/Objetivos.`);
    return p;
  }
  modal(`<h2>¿Aceptas estos objetivos?</h2>
    <p class="tenue">Son una estimación con tus datos actuales. Puedes revisarlos y cambiarlos antes de guardarlos.</p>
    <p class="tenue">Gasto en reposo <b>${fmtNum(p.propuesta.tmb)}</b> kcal · gasto total diario <b>${fmtNum(p.propuesta.tdee)}</b> kcal · mantenimiento <b>${fmtNum(p.propuesta.mantenimiento)}</b> kcal. El objetivo se ajusta según ${esc(OBJETIVOS_NUTRI[estado.nutricion?.objetivo]?.nombre.toLowerCase() || 'tu objetivo')}.</p>
    ${metaTilesHTML(p.aplicadas.valores, p.aplicadas.origen)}
    ${explicacionCambiosHTML(p.aplicadas.cambios)}
    ${formulaHTML(p.formulas, {
      tmb: 'Gasto en reposo', tdee: 'Gasto total diario', tef: 'Energía al digerir', neat: 'Movimiento diario sin entrenar', ejercicio: 'Ejercicio',
      grasa: 'Grasa', carbs: 'Hidratos', fibra: 'Fibra', agua: 'Agua',
    })}
    ${avisosHTML([...p.avisos, ...p.aplicadas.avisos])}
    <div class="botones"><button class="btn" data-a="propuestaAceptar">Aceptar objetivos</button>
      <button class="btn sec" data-a="propuestaDescartar">Revisar antes de aceptar</button></div>`);
  return p;
}

// =====================================================================
// Páginas: Nutrición (diario, recetas, agua, asistente y objetivos)
// =====================================================================
const fechaLargaNutri = f => deIso(f).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

function resumenDia(fecha = diaNutri()) {
  const metas = metasNutricion(estado.nutricion, fecha);
  const consumo = macrosDia(fecha);
  const entradas = entradasDelDia(fecha);
  const vasos = vasosDia(fecha);
  return {
    metas, consumo, vasos, aguaMl: vasos * VASO_ML, aguaMeta: metas ? metas.aguaMl : 0,
    sinDato: entradas.filter(esAporteDesconocido).length,
    parciales: entradas.filter(esAporteParcial).length,
    conDato: entradas.some(conDatoNutricional),
  };
}

// Detalle nutricional compacto que acompaña al contexto de tu entrenador (mismo flujo
// coachEnviar → chatear → coach-ia / responder). Solo hay dos bloques:
//   real       = lo que el usuario ha anotado de verdad (nunca se rellena con 0
//                un día sin registros);
//   estimacion = metas calculadas, preferencias y sugerencias derivadas.
function contextoNutricionalCoach() {
  const fecha = hoy();
  const metas = metasNutricion();
  const dia = comidasDia(fecha);
  const registradoHoy = Object.values(dia).some(v => Array.isArray(v) && v.length);
  const consumo = macrosDia(fecha);
  const red = v => Math.round(Number(v) || 0);
  const conRegistro = f => Object.values((estado.comidas || {})[f] || {}).some(v => Array.isArray(v) && v.length);

  // Un periodo guarda sus medias SOLO sobre días con registros. Los días sin
  // anotaciones se cuentan aparte: no son ingestas de 0 kcal.
  function periodo(dias, desplazamiento = 0) {
    const desde = sumarDias(fecha, -(desplazamiento + dias - 1));
    const hasta = sumarDias(fecha, -desplazamiento);
    const fechas = Object.keys(estado.comidas || {})
      .filter(f => f >= desde && f <= hasta && conRegistro(f)).sort();
    const total = { kcal: 0, prot: 0, carbs: 0, grasa: 0, fibra: 0 };
    let vasos = 0;
    const porDia = [];
    for (let i = dias - 1; i >= 0; i--) {
      const f = sumarDias(fecha, -(desplazamiento + i));
      const m = fechas.includes(f) ? macrosDia(f) : null;
      porDia.push({ fecha: f, kcal: m ? red(m.kcal) : null, prot: m ? red(m.prot) : null });
      if (m) {
        for (const k of Object.keys(total)) total[k] += Number(m[k]) || 0;
        vasos += vasosDia(f);
      }
    }
    const n = fechas.length;
    return {
      desde, hasta, dias, registrados: n,
      medias: n ? Object.fromEntries(Object.keys(total).map(k => [k, red(total[k] / n)])) : null,
      vasosMedios: n ? Math.round(vasos / n) : null,
      porDia: dias <= 7 ? porDia : undefined,
    };
  }
  const periodos = { '7d': periodo(7), '30d': periodo(30), '90d': periodo(90) };
  periodos['7d'].previo = periodo(7, 7).medias;
  periodos['30d'].previo = periodo(30, 30).medias;

  // Medidas reales (peso y cintura sobre todo) con su fecha, no solo el último número.
  const medidas = {};
  for (const [campo, cfg] of Object.entries(MEDIDAS_CAMPOS)) {
    const puntos = valoresMedida(campo);
    const ult = puntos[puntos.length - 1];
    if (ult) medidas[campo] = { v: ult.v, fecha: ult.fecha, unidad: cfg.unidad };
  }
  const pesos = valoresMedida('peso');
  const pesoRef = pesos.filter(p => p.fecha <= sumarDias(fecha, -30)).pop() || null;
  const pesoActual = medidas.peso || null;
  const cambioPeso30 = pesoActual && pesoRef
    ? Math.round((pesoActual.v - pesoRef.v) * 10) / 10 : null;

  // Alimentos/recetas que aparecen de verdad en los registros de los últimos 90 días.
  const conteo = new Map();
  const desde90 = sumarDias(fecha, -89);
  for (const [f, comidas] of Object.entries(estado.comidas || {})) {
    if (f < desde90 || f > fecha) continue;
    for (const entradas of Object.values(comidas || {})) {
      for (const en of Array.isArray(entradas) ? entradas : []) {
        if (esAporteDesconocido(en)) continue;
        const receta = en.tipo === 'receta' ? RECETAS.find(r => r.id === en.id) : null;
        const al = receta ? null : alimentoPorId(en.id);
        const nombre = receta?.nombre || al?.nombre || en.nombre || en.id;
        if (!nombre) continue;
        const m = macrosEntrada(en);
        const x = conteo.get(nombre) || { nombre, id: receta?.id || al?.id || null, tipo: receta ? 'receta' : 'alimento', veces: 0, gramos: 0, kcal: 0, prot: 0, carbs: 0, grasa: 0, fibra: 0 };
        x.veces++;
        x.gramos += Number(en.gramos) || 0;
        for (const k of ['kcal', 'prot', 'carbs', 'grasa', 'fibra']) x[k] += Number(m[k]) || 0;
        conteo.set(nombre, x);
      }
    }
  }
  const frecuentes = [...conteo.values()]
    .sort((a, b) => b.veces - a.veces).slice(0, 8)
    .map(x => ({
      nombre: x.nombre, id: x.id, tipo: x.tipo, veces: x.veces,
      gramos: x.gramos ? red(x.gramos / x.veces) : null,
      kcal: red(x.kcal / x.veces), prot: red(x.prot / x.veces),
      carbs: red(x.carbs / x.veces), grasa: red(x.grasa / x.veces),
      fibra: red(x.fibra / x.veces),
    }));

  const pref = estado.menuPreferencias || {};
  const nombreReceta = id => recetaPorId(id)?.nombre || RECETAS.find(r => r.id === id)?.nombre || String(id);
  // Los favoritos marcados en la biblioteca también son preferencias de tu entrenador.
  const favoritas = [...new Set([...(pref.favoritas || []), ...(estado.recetasFavoritas || [])])].map(String);
  const excluidas = (pref.excluidas || []).map(String);
  const preferencias = {
    favoritasIds: favoritas.slice(0, 8),
    excluidasIds: excluidas.slice(0, 8),
    favoritas: favoritas.slice(0, 5).map(nombreReceta),
    excluidas: excluidas.slice(0, 5).map(nombreReceta),
  };

  // Planificador: lo ya previsto para la fecha elegida, con los mismos cálculos
  // de alimentos.js. El plan nunca se confunde con consumo real del diario.
  const fechaPlan = /^\d{4}-\d{2}-\d{2}$/.test(ui.planFecha || '') ? ui.planFecha : fecha;
  const diaPlan = diaDelPlan(estado.planComidas, fechaPlan);
  const comidasPlanificadas = {};
  for (const c of COMIDA_KEYS) {
    const entradas = diaPlan.comidas[c] || [];
    if (!entradas.length) continue;
    const m = macrosComidaPlan(entradas);
    comidasPlanificadas[c] = {
      entradas: entradas.map(e => e.nombre).slice(0, 6),
      kcal: red(m.kcal), prot: red(m.prot), carbs: red(m.carbs), grasa: red(m.grasa), fibra: red(m.fibra),
      pendientes: entradas.filter(e => !e.pasadoAlDiario).length,
    };
  }
  const totPlan = macrosDiaPlan(diaPlan);
  const planificador = {
    fecha: fechaPlan,
    comidas: comidasPlanificadas,
    total: {
      kcal: red(totPlan.kcal), prot: red(totPlan.prot), carbs: red(totPlan.carbs),
      grasa: red(totPlan.grasa), fibra: red(totPlan.fibra),
    },
  };

  // Catálogo real que tu entrenador puede usar en sus propuestas: recetas con nutrientes principales
  // calculados desde ingredientes y alimentos verificados (valores por 100 g).
  const favoritasSet = new Set(favoritas);
  const excluidasSet = new Set(excluidas);
  const usadas = new Set([...conteo.values()].map(x => x.id).filter(Boolean));
  const recetasDisponibles = todasRecetas().filter(r => !excluidasSet.has(String(r.id)))
    .sort((a, b) => Number(favoritasSet.has(String(b.id))) - Number(favoritasSet.has(String(a.id))))
    .slice(0, 8)
    .map(r => {
      const t = resumenReceta(r).total;
      return {
        nombre: r.nombre, kcal: red(t.kcal), prot: red(t.prot), fibra: red(t.fibra),
        comidas: (r.comidas || []).slice(0, 3),
      };
    });
  const alimentosDisponibles = ALIMENTOS.filter(a => Number(a.kcal) > 0)
    .sort((a, b) => Number(usadas.has(b.id)) - Number(usadas.has(a.id)))
    .slice(0, 10)
    .map(a => ({
      nombre: a.nombre, kcal: red(a.kcal), prot: red(a.prot),
      carbs: red(a.carbs), grasa: red(a.grasa), fibra: red(a.fibra),
    }));

  // Sugerencias calculadas de los datos anteriores. Sin registros no se afirma
  // que falte nada: solo se pide el dato.
  const sugerencias = [];
  if (!metas) {
    sugerencias.push({ icono: 'objetivo', titulo: 'Faltan datos para comparar', texto: 'Declara sexo, edad, altura, peso y actividad en Objetivos para calcular metas estimadas.', motivo: 'Sin esos datos no hay una referencia fiable.' });
  } else if (!registradoHoy) {
    sugerencias.push({ icono: 'nota', titulo: 'Hoy aún sin registros', texto: 'No puedo decir qué te falta hoy: un día sin anotaciones no es consumo cero.', motivo: 'Las comparaciones se hacen solo con entradas reales del diario.' });
  } else {
    const huecos = [
      ['prot', 'protG', 'proteína', 'g', 5, 'proteina'],
      ['carbs', 'carbsG', 'hidratos', 'g', 15, 'arroz'],
      ['grasa', 'grasaG', 'grasa', 'g', 3, 'aguacate'],
      ['fibra', 'fibraG', 'fibra', 'g', 2, 'trigo'],
    ];
    for (const [k, mk, nombre, uni, umbral, icono] of huecos) {
      const falta = red(Number(metas[mk]) - Number(consumo[k] || 0));
      if (falta >= umbral) sugerencias.push({
        icono, titulo: `Te faltan ${falta} ${uni} de ${nombre}`,
        texto: `Con lo anotado hoy (${red(consumo[k])} ${uni}) y la meta estimada (${red(metas[mk])} ${uni}).`,
        motivo: 'Es una resta de datos reales frente a una estimación, no un diagnóstico.',
      });
    }
    if (!sugerencias.length) sugerencias.push({
      icono: 'hecho', titulo: 'Sin déficit claro hoy', texto: 'Con lo registrado no aparece un hueco destacable respecto a las metas estimadas.', motivo: 'No invento carencias cuando la diferencia no es clara.',
    });
  }

  return {
    fecha,
    planificador,
    disponibles: { recetas: recetasDisponibles, alimentos: alimentosDisponibles },
    real: {
      hoy: registradoHoy
        ? {
          fecha, registrado: true, comidas: Object.values(dia).filter(v => Array.isArray(v) && v.length).length,
          kcal: red(consumo.kcal), prot: red(consumo.prot), carbs: red(consumo.carbs),
          grasa: red(consumo.grasa), fibra: red(consumo.fibra), vasos: vasosDia(fecha),
        }
        : { fecha, registrado: false, sinRegistros: true, comidas: 0, vasos: vasosDia(fecha) },
      periodos,
      peso: pesoActual,
      cambioPeso30,
      medidas,
      frecuentes,
    },
    estimacion: {
      metas: metas ? {
        kcal: red(metas.kcal), protG: red(metas.protG), carbsG: red(metas.carbsG),
        grasaG: red(metas.grasaG), fibraG: red(metas.fibraG), aguaMl: red(metas.aguaMl),
        modo: metas.modo, objetivo: OBJETIVOS_NUTRI[estado.nutricion?.objetivo]?.nombre || '—',
      } : null,
      preferencias,
      sugerencias: sugerencias.slice(0, 4),
    },
  };
}

function navegadorDiasNutri() {
  const f = diaNutri();
  return `<div class="fila nav-semana nav-dia">
    <button class="icono" data-a="nutriDia" data-d="-1" aria-label="Día anterior">‹</button>
    <div class="centro nav-dia-centro"><b>${f === hoy() ? 'Hoy' : fmtCorta(f)}</b> <span class="tenue">${fechaLargaNutri(f)}</span>
      <input type="date" data-a="nutriFecha" value="${f}" max="${hoy()}" aria-label="Elegir fecha del diario">
    </div>
    <button class="icono" data-a="nutriDia" data-d="1" ${f >= hoy() ? 'disabled' : ''} aria-label="Día siguiente">›</button>
  </div>`;
}

// Bloque único de nutrientes principales del Diario: rosco principal de
// kcal (arco = consumido/objetivo, cifra del centro según el selector
// Restante/Consumido) y cuatro roscos pequeños por macro con % en el
// centro y gramos/objetivo y restante en texto (2.58, pedido de Daniel:
// «gráficos en forma de rosco, como en otras apps de nutrición»). El
// exceso llena el arco, lleva marca radial y texto «+X sobre el objetivo»,
// nunca rojo ni solo color. Sin objetivo no se inventa porcentaje; sin
// dato declarado el rosco va vacío y punteado con «sin dato declarado»,
// no un cero. El donut del detalle del día es otro dato (reparto de
// energía entre proteína/hidratos/grasa), no este progreso: se mantiene.
function lecturaMacro(valor, meta) {
  const v = Number(valor) || 0;
  const m = Number(meta) || 0;
  if (!m) return { pct: null, restante: null, exceso: 0, ancho: 0, anchoExceso: 0 };
  const exceso = Math.max(0, v - m);
  return {
    pct: Math.round(v / m * 100),
    restante: Math.max(0, m - v),
    exceso,
    // La pista representa el mayor de consumido/objetivo: si hay exceso,
    // la parte hasta el objetivo y la zona rayada comparten la pista.
    ancho: exceso ? m / v * 100 : v / m * 100,
    anchoExceso: exceso ? exceso / v * 100 : 0,
  };
}
function roscoMacroNutre(nombre, valor, meta, clase, conDato) {
  const l = lecturaMacro(valor, meta);
  const centro = !conDato ? '—' : meta ? `${l.pct} %` : fmtDec(valor);
  const detalle = !conDato
    ? '<span>sin dato declarado</span>'
    : !meta
      ? `<span><b>${fmtDec(valor)} g</b> registrados</span><span>sin objetivo</span>`
      : `<span><b>${fmtDec(valor)} / ${fmtDec(meta)} g</b></span><span class="rosco-resto">${l.exceso
        ? `+${fmtDec(l.exceso)} g sobre el objetivo`
        : l.restante ? `te quedan ${fmtDec(l.restante)} g` : 'objetivo alcanzado'}</span>`;
  const aria = `${nombre}: ${!conDato ? 'sin dato declarado'
    : meta ? `${fmtDec(valor)} gramos de ${fmtDec(meta)}, ${l.pct} por ciento${l.exceso ? `, ${fmtDec(l.exceso)} gramos sobre el objetivo` : ''}`
    : `${fmtDec(valor)} gramos registrados, sin objetivo`}`;
  return `<div class="rosco-macro p-${clase}">
    ${roscoProgreso({ valor, meta, tam: 56, grosor: 7, color: `var(--macro-${clase})`, centro, aria, sinDato: !conDato })}
    <span class="rosco-macro-n">${nombre}</span>
    <div class="rosco-detalle">${detalle}</div>
  </div>`;
}
// Mini vista de 7 días que termina en el día seleccionado: barras de kcal
// registradas con línea de objetivo. Un día sin registros con dato se
// dibuja hueco, no como cero.
function miniSemanaNutri(fecha, metas, consumoFecha, conDatoSel = true) {
  const dias = [];
  for (let i = 6; i >= 0; i--) {
    const d = sumarDias(fecha, -i);
    const conDato = i === 0 ? null : entradasDelDia(d).some(conDatoNutricional);
    dias.push({
      fecha: d,
      kcal: i === 0 ? consumoFecha.kcal : macrosDia(d).kcal,
      conDato: i === 0 ? conDatoSel : conDato,
      etiqueta: ['D', 'L', 'M', 'X', 'J', 'V', 'S'][deIso(d).getDay()],
      sel: i === 0,
    });
  }
  const objetivo = metas?.kcal || 0;
  const techo = Math.max(objetivo, ...dias.map(d => d.kcal), 1);
  const linea = objetivo ? `<i class="mini-semana-meta" style="bottom:${(objetivo / techo * 100).toFixed(1)}%"></i>` : '';
  return `<div class="mini-semana">
    <div class="fila mini-semana-cab"><span>Últimos 7 días</span>${objetivo ? `<span class="tenue">objetivo ${fmtNum(objetivo)} kcal</span>` : ''}</div>
    <div class="mini-semana-barras">${linea}${dias.map(d => `
      <div class="mini-semana-dia${d.sel ? ' sel' : ''}" title="${fmtCorta(d.fecha)}: ${d.conDato ? `${fmtNum(d.kcal)} kcal` : 'sin registros con dato'}">
        <span class="mini-semana-pista"><i class="${d.conDato ? '' : 'sin-dato'}" style="height:${d.conDato ? Math.max(3, d.kcal / techo * 100).toFixed(1) : 100}%"></i></span>
        <small>${d.etiqueta}</small>
      </div>`).join('')}
    </div>
  </div>`;
}
function bloqueMacrosHTML(consumo, metas, fecha, aguaMl = 0, aguaMeta = 0, conDato = true) {
  const vista = ui.nutriVistaMacros === 'consumido' ? 'consumido' : 'restante';
  const selector = `<div class="selector-vista" role="group" aria-label="Lectura de nutrientes">
      <button type="button" data-a="nutriMacrosVista" data-v="restante" aria-pressed="${vista === 'restante'}" class="${vista === 'restante' ? 'on' : ''}">Restante</button>
      <button type="button" data-a="nutriMacrosVista" data-v="consumido" aria-pressed="${vista === 'consumido'}" class="${vista === 'consumido' ? 'on' : ''}">Consumido</button>
    </div>`;
  let principal;
  if (!conDato) {
    principal = `<div class="rosco-principal">
      ${anilloKcal(0, 0, { sinDato: true, centro: '—', pie: false })}
      <div class="rosco-principal-txt"><p class="kcal-etiqueta">kcal</p>
      <p class="tenue">${entradasDelDia(fecha).length ? 'Los registros de este día no declaran aporte nutricional; no se cuentan como cero.' : 'Aún no has registrado comidas este día.'}</p></div>
    </div>`;
  } else if (!metas) {
    principal = `<div class="rosco-principal">
      ${anilloKcal(consumo.kcal, 0, { pie: false })}
      <div class="rosco-principal-txt"><p class="kcal-etiqueta">kcal registradas</p>
      <p class="tenue">Define tus <a class="enlace" href="#nutricion/objetivos">objetivos</a> para ver cuánto te queda cada día.</p></div>
    </div>`;
  } else {
    const l = lecturaMacro(consumo.kcal, metas.kcal);
    const cifra = vista === 'consumido' ? consumo.kcal : l.exceso || l.restante;
    const etiqueta = vista === 'consumido' ? 'kcal consumidas' : l.exceso ? 'kcal sobre el objetivo' : 'kcal restantes';
    principal = `<div class="rosco-principal">
      ${anilloKcal(consumo.kcal, metas.kcal, { centro: fmtNum(cifra), pie: false,
        aria: `Calorías: ${fmtNum(cifra)} ${etiqueta}. Consumidas ${fmtNum(consumo.kcal)} de ${fmtNum(metas.kcal)} kcal, ${l.pct} por ciento${l.exceso ? `, ${fmtNum(l.exceso)} sobre el objetivo` : ''}` })}
      <div class="rosco-principal-txt"><p class="kcal-etiqueta">${etiqueta}</p>
      <p class="tenue kcal-secundario">Objetivo ${fmtNum(metas.kcal)} kcal · consumidas ${fmtNum(consumo.kcal)} · ${l.pct} % del día</p>
      ${l.exceso && vista === 'consumido' ? `<p class="rosco-exceso">+${fmtNum(l.exceso)} kcal sobre el objetivo</p>` : ''}</div>
    </div>`;
  }
  return `<section class="tarjeta bloque-macros" aria-label="Resumen de calorías, proteína, hidratos, grasa y fibra del día">
    <div class="fila bloque-macros-cab"><h2>${fecha === hoy() ? 'Hoy' : fmtCorta(fecha)}</h2>${selector}</div>
    ${principal}
    <div class="roscos-macros">
      ${roscoMacroNutre('Proteína', consumo.prot, metas?.protG, 'prot', conDato)}
      ${roscoMacroNutre('Hidratos', consumo.carbs, metas?.carbsG, 'carbs', conDato)}
      ${roscoMacroNutre('Grasa', consumo.grasa, metas?.grasaG, 'grasa', conDato)}
      ${roscoMacroNutre('Fibra', consumo.fibra, metas?.fibraG, 'fibra', conDato)}
    </div>
  </section>`;
}
// Comida sugerida según la hora para el registro rápido del Diario; el
// usuario puede cambiarla en cada bloque de comida.
const comidaSugerida = () => {
  const h = new Date().getHours();
  return h < 11 ? 'desayuno' : h < 16 ? 'comida' : h < 19 ? 'snack' : 'cena';
};
// Registro primero en el Diario (corrección de Daniel, 2026-12-26): los
// botones de registrar van encima de la tarjeta «Hoy» de kcal/macros, justo
// tras el selector de día, para que sea lo primero que ve el usuario. Son 3
// (Registrar comida, Escanear y Cámara mágica destacada a todo el ancho,
// corrección de Daniel 2026-12-26: «Foto» no decía qué hacía) + habituales
// de la franja; Receta vive
// en la hoja «Añadir» de cada comida (4 bloques), total 7 como en la fase I.
function avisoPerfilNutriHTML() {
  const faltan = datosNutricionFaltantes();
  if (!faltan.length) return '';
  return `<div class="tarjeta">
    <h2>Completa tu perfil</h2>
    <p class="tenue">Para calcular tus calorías y macros falta: ${esc(faltan.join(', '))}.</p>
    <a class="btn" href="#nutricion/objetivos">Completar ahora</a>
  </div>`;
}

function accesosRegistroNutre() {
  const c = comidaSugerida();
  return `<div class="accesos-registro">
    <button class="btn" data-a="anadirComida" data-comida="${c}">＋ Registrar comida</button>
    <a class="btn sec" href="#nutricion/escaner">${ICONO_ESCANER} Escanear</a>
    <button class="btn sec camara-magica" data-a="fotoComidaAbrir" data-comida="${c}">${ICONO_CAMARA}<span><b>Cámara mágica</b><small>Foto al plato y te estima las calorías</small></span></button>
  </div>
  ${habitualesHTML(c)}`;
}

// Fase I: tus habituales de la franja, en 1 toque desde el Diario. Salen
// de tu diario real (últimos 90 días, misma base que los frecuentes del
// coach) con la última cantidad que registraste. Sin historial no se
// inventa ninguno: la tira simplemente no aparece.
function habitualesDe(clave) {
  return habitualesComida(estado.comidas, clave, diaNutri())
    .map(h => {
      const nombre = h.tipo === 'receta'
        ? (recetaPorId(h.id)?.nombre || RECETAS.find(r => r.id === h.id)?.nombre)
        : alimentoPorId(h.id)?.nombre;
      return nombre && !esAporteDesconocido(h.plantilla) ? { ...h, nombre, comida: clave } : null;
    })
    .filter(Boolean)
    .slice(0, 4);
}
function habitualesHTML(clave) {
  const lista = habitualesDe(clave);
  (ui.habituales = ui.habituales || {})[clave] = lista;
  if (!lista.length) return '';
  return `<section class="habituales" aria-label="Tus habituales de ${COMIDAS[clave].nombre.toLowerCase()}">
    <p class="habituales-t">Tus habituales de ${COMIDAS[clave].nombre.toLowerCase()} · 1 toque</p>
    <div class="chips habituales-chips">${lista.map((h, i) => `
      <button type="button" class="chip habitual" data-a="habitual" data-comida="${clave}" data-i="${i}"
        aria-label="Añadir ${esc(h.nombre)} a ${COMIDAS[clave].nombre.toLowerCase()}">
        ＋ ${esc(h.nombre)} <small>${h.tipo === 'receta' ? `${fmtDec(h.plantilla.racion || 1)} ración` : `${fmtNum(h.plantilla.gramos)} g`} · ${fmtNum(macrosEntrada(h.plantilla).kcal)} kcal</small>
      </button>`).join('')}
    </div>
  </section>`;
}

// Hoja única de «Añadir» por comida: habituales en 1 toque, copiar de ayer
// y las vías de siempre (buscar, receta, foto, escanear, suplemento).
// Antes cada comida repetía 4 botones (16 en el Diario) más los 4 de arriba.
function anadirComidaHoja(clave) {
  ui.comidaSel = clave;
  const lista = habitualesDe(clave);
  (ui.habituales = ui.habituales || {})[clave] = lista;
  const ayer = sumarDias(diaNutri(), -1);
  const copiaComida = entradasParaCopiar(estado.comidas, ayer, clave)[clave] || [];
  const copiaDia = entradasParaCopiar(estado.comidas, ayer);
  const nDia = Object.values(copiaDia).reduce((t, l) => t + l.length, 0);
  modal(`<h2>${icoDe(COMIDAS[clave].icono)} Añadir a ${COMIDAS[clave].nombre}</h2>
    ${lista.length ? `<p class="habituales-t">Tus habituales · 1 toque, con tu última cantidad</p>
    <div class="celdas">${lista.map((h, i) => `
      <button class="celda" data-a="habitual" data-comida="${clave}" data-i="${i}">
        <span class="celda-t"><b>${esc(h.nombre)}</b><small>${h.tipo === 'receta' ? `${fmtDec(h.plantilla.racion || 1)} ración` : `${fmtNum(h.plantilla.gramos)} g`} · ${fmtNum(macrosEntrada(h.plantilla).kcal)} kcal · ${h.veces} ${h.veces === 1 ? 'vez' : 'veces'} en 90 días</small></span>
        <span class="chev" aria-hidden="true">＋</span>
      </button>`).join('')}
    </div>` : '<p class="tenue">Cuando registres comidas, aquí saldrán tus habituales para añadirlos en 1 toque.</p>'}
    ${copiaComida.length || nDia ? `<div class="botones">
      ${copiaComida.length ? `<button class="btn sec" data-a="copiarAyerComida" data-comida="${clave}">⧉ Copiar ${COMIDAS[clave].nombre.toLowerCase()} de ayer (${copiaComida.length})</button>` : ''}
      ${nDia ? `<button class="btn sec" data-a="copiarAyerDia">⧉ Copiar todo el día de ayer (${nDia})</button>` : ''}
    </div>` : ''}
    <div class="celdas">
      <button class="celda" data-a="addAlimento" data-comida="${clave}"><span class="celda-t"><b>Buscar alimento</b><small>Catálogo y marcas de supermercado</small></span><span class="chev" aria-hidden="true">›</span></button>
      <button class="celda" data-a="addReceta" data-comida="${clave}"><span class="celda-t"><b>Receta</b><small>De tu biblioteca de recetas</small></span><span class="chev" aria-hidden="true">›</span></button>
      <button class="celda" data-a="fotoComidaAbrir" data-comida="${clave}"><span class="celda-t"><b>Cámara mágica</b><small>Foto al plato y te estima las calorías</small></span><span class="chev" aria-hidden="true">›</span></button>
      <a class="celda" href="#nutricion/escaner"><span class="celda-t"><b>Escanear</b><small>Código de barras con confirmación</small></span><span class="chev" aria-hidden="true">›</span></a>
      <a class="celda" href="#nutricion/suplementos"><span class="celda-t"><b>Suplemento</b><small>Registra una toma</small></span><span class="chev" aria-hidden="true">›</span></a>
    </div>`);
}
// Detalle fuera del flujo principal: reparto de energía, calorías por
// comida y vitaminas y minerales, desplegable tras las comidas.
function detalleDiaNutreHTML(consumo, comidas, fecha, metas = null, aguaMl = 0, aguaMeta = 0, conDato = true) {
  const porComida = Object.entries(COMIDAS).map(([k, c]) => ({
    nombre: c.nombre, kcal: macrosComida(comidas[k] || []).kcal,
  }));
  return `<details class="tarjeta nutre-detalle">
    <summary>Detalle del día: semana, agua, reparto y vitaminas y minerales</summary>
    ${miniSemanaNutri(fecha, metas, consumo, conDato)}
    <p class="tenue bloque-agua"><span class="ic azul">${ICONO_GOTA}</span> ${aguaMl || aguaMeta ? `${(aguaMl / 1000).toFixed(2)} L ${aguaMeta ? `de ${(aguaMeta / 1000).toFixed(1)} L` : 'registrados'}` : 'sin agua registrada'} · <a class="enlace" href="#nutricion/hidratacion">Registrar agua</a></p>
    <h3>Reparto de energía</h3>
    ${donutMacros(consumo)}
    <h3>Calorías por comida</h3>
    ${barrasComidas(porComida)}
    ${tarjetaMicros(microsDia(fecha))}
    <p class="tenue">Los gráficos se dibujan con lo que has anotado. Si un producto no declara fibra o vitaminas y minerales, DanTal no los calcula. <a class="enlace" href="#nutricion/informe">Ver informe</a></p>
  </details>`;
}

// Tipo de día en el Diario (fase K): se ve el ajuste aplicado y se puede
// marcar/desmarcar el día social. Sin objetivos por tipo de día activos,
// solo se informa del tipo y se ofrece activarlos en Objetivos.
function tipoDiaHTML(fecha, metas) {
  const tipo = metas?.tipoDia || tipoDia(fecha);
  const social = tipo === 'social';
  const ajuste = metas?.ajusteDia || 0;
  return `<div class="fila tipo-dia">
    <span class="tenue">${ico(tipo === 'entrenamiento' ? 'pesas' : tipo === 'social' ? 'fiesta' : 'sofa')} ${TIPOS_DIA[tipo]}${metas?.objetivosDiaActivos ? (ajuste ? ` · ajuste <b>${ajuste > 0 ? '+' : ''}${fmtNum(ajuste)} kcal</b>` : ' · sin ajuste') : ''}</span>
    <span>${metas?.objetivosDiaActivos ? '' : '<a class="enlace" href="#nutricion/objetivos">Objetivos por tipo de día</a> · '}
    <button class="enlace" data-a="diaSocial" data-f="${fecha}">${social ? 'Quitar día social' : 'Marcar día social'}</button></span>
  </div>`;
}

// Revisión semanal adaptativa (fase K): reutiliza la adaptación existente.
// Si el último análisis tiene 7 días o más (o no hay ninguno) y no hay
// propuesta pendiente, se ofrece analizar. Tono sin culpa y sin cambios
// automáticos: la propuesta se acepta, rechaza o pospone como siempre.
function revisionSemanalHTML() {
  const ad = adaptacionEstado();
  if (ad.historial.some(p => p?.estado === 'pendiente')) return '';
  const ultimo = ad.ultimoAnalisis?.fecha || ad.historial.map(p => p?.fecha).filter(Boolean).sort().pop() || null;
  const dias = ultimo ? Math.floor((new Date(hoy()) - new Date(String(ultimo).slice(0, 10))) / 864e5) : null;
  if (dias != null && dias < 7) return '';
  return `<div class="tarjeta revision-semanal">
    <h2>${ico('cerebro')} Revisión semanal</h2>
    <p class="tenue">${ultimo ? `Tu último análisis fue hace ${dias} días.` : 'Todavía no has hecho ningún análisis de tu evolución.'}
    Si quieres, DanTal mira tu peso, tu ingesta registrada y tus sesiones y te propone un ajuste gradual de objetivos. Nada cambia sin que lo aceptes.</p>
    <div class="botones"><button class="btn sec" data-a="adaptAnalizar">Analizar mi evolución</button>
    <a class="btn sec" href="#nutricion/adaptacion">Ver adaptación</a></div>
  </div>`;
}

// «Qué comer con lo que te queda» (fase K): habituales reales de la franja
// siguiente que caben en el restante de hoy, con añadir en 1 toque. Solo
// con metas, restante positivo y habituales con dato; si no, no aparece.
function queComerHTML(fecha, metas, consumo) {
  if (fecha !== hoy() || !metas?.kcal) return '';
  const restante = Math.round(metas.kcal - (consumo?.kcal || 0));
  const protRestante = Math.round((metas.protG || 0) - (consumo?.prot || 0));
  if (restante < 100) return '';
  const clave = comidaSiguiente();
  const lista = habitualesDe(clave)
    .map(h => ({ ...h, macros: macrosEntrada(h.plantilla) }))
    .filter(h => h.macros.kcal > 0 && h.macros.kcal <= restante)
    .sort((a, b) => (protRestante > 20 ? b.macros.prot - a.macros.prot : b.macros.kcal - a.macros.kcal))
    .slice(0, 3);
  if (!lista.length) return '';
  (ui.habituales = ui.habituales || {})[clave] = habitualesDe(clave);
  const indice = h => (ui.habituales[clave] || []).findIndex(x => x.id === h.id && x.tipo === h.tipo);
  return `<div class="tarjeta que-comer">
    <h2>${ico('comida')} Qué comer con lo que te queda</h2>
    <p class="tenue">Te quedan <b>${fmtNum(restante)} kcal</b>${protRestante > 0 ? ` y <b>${fmtNum(protRestante)} g de proteína</b>` : ''}. De tus habituales de ${COMIDAS[clave].nombre.toLowerCase()}, estos caben:</p>
    <div class="chips habituales-chips">${lista.map(h => `
      <button type="button" class="chip habitual" data-a="habitual" data-comida="${clave}" data-i="${indice(h)}"
        aria-label="Añadir ${esc(h.nombre)} a ${COMIDAS[clave].nombre.toLowerCase()}">
        ＋ ${esc(h.nombre)} <small>${fmtNum(h.macros.kcal)} kcal · ${fmtNum(h.macros.prot)} g proteína</small>
      </button>`).join('')}</div>
    <p class="tenue">1 toque y se apunta en ${COMIDAS[clave].nombre.toLowerCase()} de hoy. ¿Otra cosa? Pregunta a tu coach: «¿Qué puedo cenar con lo que me queda?».</p>
  </div>`;
}

function nutricion() {
  const f = diaNutri();
  const { metas, consumo, aguaMl, aguaMeta, sinDato, parciales, conDato } = resumenDia(f);
  const comidas = comidasDia(f);
  const entradasHoy = entradasDelDia(f);
  const duplicidad = detectarDuplicados(entradasHoy);
  const avisoDato = sinDato + parciales
    ? `${sinDato + parciales} registro(s) sin aporte nutricional completo (${sinDato} sin dato, ${parciales} parciales). No se han contado como cero: el resumen solo suma datos declarados.`
    : '';
  return pagina({
    titulo: 'Nutre', sub: MARCA.eslogan,
    coachSugerencia: '¿Qué me falta hoy y qué puedo cenar?',
    cuerpo: `
      ${segmentosNutre('diario')}
      ${navegadorDiasNutri()}
      ${accesosRegistroNutre()}
      ${avisoPerfilNutriHTML()}
      ${bloqueMacrosHTML(consumo, metas, f, aguaMl, aguaMeta, conDato)}
      ${tipoDiaHTML(f, metas)}
      ${queComerHTML(f, metas, consumo)}
      ${revisionSemanalHTML()}
      ${duplicidad.avisos.map(a => `<p class="aviso">${ico('aviso')} ${esc(a.texto)}</p>`).join('')}
      ${avisoDato ? `<p class="aviso">${ico('aviso')} ${avisoDato}</p>` : entradasHoy.some(esSuplemento) ? '<p class="tenue">Las tomas de suplementos se identifican como «Suplemento». Las que no declaran composición no añaden cifras al resumen: se mantienen como dato desconocido.</p>' : ''}
      ${ui.ultimaEntrada?.fecha === f ? `<div class="ultima-entrada entrance">
        <button class="icono peq cerrar-ultima" data-a="cerrarUltimaEntrada" title="Cerrar">✕</button>
        ${tarjetaEntrada(ui.ultimaEntrada.macros, ui.ultimaEntrada.nombre, ui.ultimaEntrada.micros)}
      </div>` : ''}
      <div class="fila"><h2>Comidas</h2><span><a class="enlace" href="#nutricion/informe">Informe</a> · <a class="enlace" href="#nutricion/ia">Coach de nutrición</a></span></div>
      ${Object.entries(COMIDAS).map(([k, c]) => bloqueComida(k, c, comidas[k] || [])).join('')}
      ${detalleDiaNutreHTML(consumo, comidas, f, metas, aguaMl, aguaMeta, conDato)}
    `,
  });
}

// Entradas del día en todas las comidas (alimentos, recetas y suplementos).
// Se usa para detectar duplicidades sin alterar ningún registro histórico.
function entradasDelDia(fecha = diaNutri()) {
  return Object.values(comidasDia(fecha) || {})
    .filter(Array.isArray).reduce((t, lista) => t.concat(lista), []);
}

// Añade una toma de suplemento al Diario con tipoEntrada propio y snapshot.
// Reutiliza anadirEntrada(): el resumen se recalcula con macrosEntrada().
function anadirSuplementoAlDiario(comida, entrada) {
  if (!COMIDAS[comida] || !entrada?.suplementoId) return;
  const fecha = entrada.fecha || diaNutri();
  ui.diaNutri = fecha;
  anadirEntrada(comida, entrada, fecha);
}

// ---------- Escáner: identificar antes de registrar (Fase 4) ----------
// Un mismo código puede estar en suplementos y en alimentos. La decisión
// la toma siempre el usuario: aquí solo se preparan los candidatos.
async function buscarCodigoEscaneado(codigo, opciones = {}) {
  ui.escanerCodigo = String(codigo || '').trim();
  ui.escanerNuevo = false;
  ui.escanerManual = null;
  ui.escanerResultado = null;
  ui.escanerSuplemento = null;
  ui.escanerCandidatos = [];
  ui.escanerIdentidad = null;
  const id = await identificarCodigo(ui.escanerCodigo, opciones);
  ui.escanerIdentidad = id;
  if (!id) return null;
  if (id.estado === 'ambiguo') { ui.escanerCandidatos = id.candidatos; return id; }
  const unico = id.candidatos[0];
  if (unico) seleccionarCandidatoEscaneo(unico);
  return id;
}

function avisarEscaneo(id) {
  if (!id) { toast('No he podido leer ese código.', { ms: 6000 }); return; }
  if (id.estado === 'ambiguo') toast('Varios productos comparten ese código. Elige uno antes de registrar.', { ms: 7000 });
  else if (id.estado === 'no_encontrado') toast('Producto no registrado. Puedes darlo de alta sin inventar datos.', { ms: 7000 });
  else if (id.conSuplemento) toast('Suplemento identificado. Confirma la variante y la cantidad.');
  else toast('Alimento identificado. Confirma antes de añadirlo.');
}

function seleccionarCandidatoEscaneo(candidato) {
  ui.escanerCandidatos = [];
  if (candidato?.tipo === 'suplemento') {
    ui.escanerSuplemento = candidato.suplemento;
    ui.escanerResultado = null;
  } else {
    // Las fichas del catálogo local tienen `ean`, no siempre `codigo`.
    // Conservamos el código normalizado para el snapshot del Diario.
    ui.escanerResultado = candidato?.producto
      ? { ...candidato.producto, codigo: candidato.producto.codigo || candidato.codigo }
      : null;
    ui.escanerSuplemento = null;
  }
}

function actualizarVistaTomaEscaneo() {
  const form = document.querySelector('#formTomaEscaneo');
  const vista = document.querySelector('#vistaTomaEscaneo');
  const s = ui.escanerSuplemento;
  if (!form || !vista || !s) return;
  const f = new FormData(form);
  const c = calcularToma(s, f.get('cantidad'), f.get('unidad'));
  const composicion = Object.keys(s.macros100 || {}).length || Object.keys(s.micros100 || {}).length;
  const componentes = Object.entries(c.componentes || {});
  vista.innerHTML = `
    <p><b>${c.gramos != null ? `${fmtNum(c.gramos)} g` : 'Cantidad no convertible'}</b>
      · ${composicion ? 'Composición declarada' : 'Composición desconocida'}</p>
    ${c.macros ? `<p>${fmtNum(c.macros.kcal)} kcal · ${fmtDec(c.macros.prot)} g proteína · ${fmtDec(c.macros.carbs)} g hidratos · ${fmtDec(c.macros.grasa)} g grasa</p>` : ''}
    ${componentes.length ? `<p class="tenue">${componentes.map(([k, v]) => `${esc(k)}: ${fmtDec(v.valor)} ${esc(v.unidad || '')}`).join(' · ')}</p>` : ''}
    ${c.advertencias.map(a => `<p class="aviso">${ico('aviso')} ${esc(a)}</p>`).join('')}`;
}

function nutricionSuplementos() {
  return pagina({
    titulo: 'Suplementos', padre: 'nutricion',
    sub: 'Nutre · Más · Catálogo propio · datos declarados o pendientes',
    cuerpo: `
      ${segmentosNutre('mas')}
      ${vistaSuplementos()}
      <p class="tenue centro">Las fichas viven en IndexedDB, sin sincronización con la nube. Los ejemplos con datos reales se distinguen de los pendientes y de tus propios registros.</p>
    `,
  });
}

const PERIODOS_INFORME_NUTRI = [
  ['diario', 'Diario'], ['semanal', 'Semanal'], ['mensual', 'Mensual'], ['personalizado', 'Personalizado'],
];

// El desplazamiento significa un día, una semana o un mes según el periodo.
// En un rango personalizado se usan las fechas escritas por la persona.
function informeNutriRango() {
  const tipo = PERIODOS_INFORME_NUTRI.some(([k]) => k === ui.informeNutriPeriodo)
    ? ui.informeNutriPeriodo : 'semanal';
  const offset = Number(ui.informeNutriOffset) || 0;
  const d = new Date();
  if (tipo === 'mensual') d.setMonth(d.getMonth() + offset);
  else if (tipo === 'diario') d.setDate(d.getDate() + offset);
  else d.setDate(d.getDate() + offset * 7);
  return {
    tipo,
    fecha: iso(d),
    desde: tipo === 'personalizado' ? (ui.informeNutriDesde || hoy()) : '',
    hasta: tipo === 'personalizado' ? (ui.informeNutriHasta || hoy()) : '',
  };
}

function fechaInformeNutri() {
  return deIso(informeNutriRango().fecha);
}

function informeNutriActual() {
  const metas = metasNutricion() || {};
  const rango = informeNutriRango();
  return informeNutricional(estado.comidas, {
    periodo: rango.tipo,
    fecha: rango.fecha,
    desde: rango.desde,
    hasta: rango.hasta,
    metas: { ...metas, objetivoNombre: OBJETIVOS_NUTRI[estado.nutricion?.objetivo]?.nombre || null },
    agua: estado.agua,
    vasoMl: VASO_ML,
    macroDe: macrosEntrada,
    microDe: microsEntrada,
  });
}

function tablaProductosInforme(productos = []) {
  if (!productos.length) return '<p class="tenue">No hay tomas de suplementos en este periodo. Las fichas del catálogo no cuentan como consumo.</p>';
  const comidasDe = pr => Object.entries(pr.comidas || {})
    .filter(([, n]) => n > 0)
    .map(([k, n]) => `${COMIDAS[k]?.nombre || k}: ${n}`).join(' · ') || 'sin comida asignada';
  const componentesDe = pr => (pr.componentes?.filas || []).slice(0, 3)
    .map(f => `${etiquetaComponente(f.clave)} ${fmtDec(f.media)} ${f.unidad || ''}`.trim()).join(' · ')
    || 'sin componentes cuantificados';
  return `<div class="tabla-scroll"><table class="tabla-sup">
    <thead><tr><th>Producto</th><th>Cantidad</th><th>Frecuencia</th><th>Comidas</th><th>Componentes / día con dato</th><th>Estado</th></tr></thead>
    <tbody>${productos.map(pr => `<tr>
      <td><b>${esc(pr.nombre)}</b><br><small>${pr.marca ? esc(pr.marca) : 'marca desconocida'} · ${pr.esVariante ? 'variante' : 'producto base'}${pr.nombreBase && pr.esVariante ? ` de ${esc(pr.nombreBase)}` : ''}</small>
        ${pr.ean ? `<br><small>EAN ${esc(pr.ean)}</small>` : ''}${pr.sku ? ` · <small>SKU ${esc(pr.sku)}</small>` : ''}
        <details><summary>${pr.tomas} toma(s): evolución</summary><ul>
          ${pr.cantidades.map(c => `<li>${esc(c.fecha)} · ${esc(COMIDAS[c.comida]?.nombre || c.comida || 'sin comida')} · ${c.cantidad != null ? `${fmtDec(c.cantidad)} ${esc(c.unidad)}` : 'cantidad no usable'}${c.gramos != null ? ` (${fmtDec(c.gramos)} g)` : ''}</li>`).join('')}
        </ul>${pr.motivos.length ? `<p class="tenue">${esc(pr.motivos.join('. '))}.</p>` : ''}</details>
      </td>
      <td>${pr.unidad ? `${fmtDec(pr.mediaCantidad)} ${esc(pr.unidad)}/toma<br><small>${fmtDec(pr.totalCantidad)} ${esc(pr.unidad)} en total</small>` : 'unidades distintas: sin media'}${pr.totalGramos != null ? `<br><small>${fmtDec(pr.totalGramos)} g · ${fmtDec(pr.mediaGramos)} g/toma</small>` : ''}</td>
      <td>${esc(pr.frecuencia)}</td>
      <td>${esc(comidasDe(pr))}</td>
      <td>${esc(componentesDe(pr))}</td>
      <td><span class="badge sup-estado ${pr.estado}">${pr.estado === 'completo' ? 'Completo' : pr.estado === 'parcial' ? 'Parcial' : 'Incompleto'}</span>${pr.sinDato ? `<br><small>${pr.sinDato} sin composición</small>` : ''}</td>
    </tr>`).join('')}
    </tbody></table></div>`;
}

function tablaComponentesInforme(filas = [], declaraciones = false) {
  if (!filas.length) {
    return `<p class="tenue">${declaraciones
      ? 'Ningún suplemento consumido declara componentes cuantificados en el registro.'
      : 'No hay componentes consumidos calculables en este periodo.'}</p>`;
  }
  if (declaraciones) {
    return `<div class="tabla-scroll"><table class="tabla-sup">
      <thead><tr><th>Componente</th><th>Declaración</th><th>Base</th><th>Procedencia de alias</th><th>Tomas</th></tr></thead>
      <tbody>${filas.map(f => `<tr>
        <td title="${esc(f.alias.join(', '))}">${esc(etiquetaComponente(f.clave))}</td>
        <td>${f.valores.map(v => fmtDec(v)).join(' / ')} ${esc(f.unidad || '')}</td>
        <td>${f.base === 'racion' ? 'por ración' : 'por 100 g'}</td>
        <td>${f.alias.length ? esc(f.alias.join(', ')) : 'clave directa'}</td>
        <td>${f.tomas}</td>
      </tr>`).join('')}</tbody></table></div>`;
  }
  return `<div class="tabla-scroll"><table class="tabla-sup">
    <thead><tr><th>Componente</th><th>Media / día con dato</th><th>Total</th><th>Días</th><th>Tomas</th><th>Nota</th></tr></thead>
    <tbody>${filas.map(f => `<tr>
      <td title="${esc(f.alias.join(', '))}">${esc(etiquetaComponente(f.clave))}${f.alias.length ? ` <small>(${esc(f.alias.join(', '))})</small>` : ''}</td>
      <td>${fmtDec(f.media)} ${esc(f.unidad || '')}</td>
      <td>${fmtDec(f.total)} ${esc(f.unidad || '')}</td>
      <td>${f.diasConDato}</td>
      <td>${f.tomas}</td>
      <td>${f.base === 'racion' ? 'declarado por ración' : 'declarado por 100 g'}${f.conflictos ? ' · alias con otro valor no sumado' : ''}${f.sinDato ? ` · ${f.sinDato} sin dato` : ''}</td>
    </tr>`).join('')}</tbody></table></div>`;
}

function nutricionInforme() {
  const metas = metasNutricion() || null;
  const inf = informeNutriActual();
  const per = inf.periodo || {};
  const { desde, hasta } = per;
  const rango = informeNutriRango();
  const comparacion = inf.comparacion || {};
  const supInf = inf.suplementos || {};
  const combInf = inf.combinado || {};
  const compInf = inf.componentes || {};
  const pasoEtiqueta = Math.max(1, Math.ceil((inf.dias.length || 1) / 7));
  const etiquetas = inf.dias.map((d, i) => (i % pasoEtiqueta === 0 || d.hoy ? d.etiqueta : ''));
  const filas = [
    { nombre: 'Calorías', actual: inf.medias.kcal, anterior: comparacion.previas?.kcal || 0, uni: 'kcal' },
    { nombre: 'Proteína', actual: inf.medias.prot, anterior: comparacion.previas?.prot || 0, uni: 'g' },
    { nombre: 'Hidratos', actual: inf.medias.carbs, anterior: comparacion.previas?.carbs || 0, uni: 'g' },
    { nombre: 'Grasa', actual: inf.medias.grasa, anterior: comparacion.previas?.grasa || 0, uni: 'g' },
    { nombre: 'Fibra', actual: inf.medias.fibra, anterior: comparacion.previas?.fibra || 0, uni: 'g' },
    {
      nombre: 'Tomas de suplementos', actual: comparacion.suplementos?.tomas || 0,
      anterior: comparacion.suplementos?.tomasPrevios || 0, uni: '',
    },
    ...(comparacion.suplementos?.componentes || []).slice(0, 5).map(f => ({
      nombre: `${etiquetaComponente(f.clave)} (${f.unidad || ''})`.trim(),
      actual: f.actual, anterior: f.anterior, uni: '',
    })),
  ];
  const microDatos = MICROS_REF.filter(m => inf.micros[m.k]?.dias > 0);
  const microSup = MICROS_REF.filter(m => supInf.micros?.[m.k]?.dias > 0);
  const objetivoNombre = OBJETIVOS_NUTRI[estado.nutricion?.objetivo]?.nombre || '—';

  return pagina({
    titulo: 'Informe nutricional', padre: 'nutricion', sub: 'Nutre · Más',
    sub: `${fmtCorta(desde)} – ${fmtCorta(hasta)}`,
    cuerpo: `
      ${segmentosNutre('mas')}
      <div class="tarjeta">
        <div class="fila"><h2>${ico('calendario')} Periodo</h2><span class="badge">${esc(per.etiqueta || 'Semanal')}</span></div>
        <div class="chips">
          ${PERIODOS_INFORME_NUTRI.map(([k, n]) => `<button class="chip ${rango.tipo === k ? 'on' : ''}" data-a="informeNutriPeriodo" data-m="${k}">${n}</button>`).join('')}
        </div>
        ${rango.tipo === 'personalizado' ? `<div class="fila">
          <label class="campo">Desde<input type="date" value="${esc(rango.desde)}" data-a="informeNutriDesde"></label>
          <label class="campo">Hasta<input type="date" value="${esc(rango.hasta)}" data-a="informeNutriHasta"></label>
        </div>` : `<div class="fila nav-semana">
          <button class="icono" data-a="informeNutriMover" data-d="-1" aria-label="Periodo anterior">‹</button>
          <b>${ui.informeNutriOffset ? `${esc(per.etiqueta)} del ${fmtCorta(desde)}` : `Este ${esc((per.etiqueta || 'semanal').toLowerCase())}`}</b>
          <button class="icono" data-a="informeNutriMover" data-d="1" aria-label="Periodo siguiente">›</button>
        </div>`}
        <p class="tenue">${esc(per.etiqueta || 'Semanal')}: ${fmtCorta(desde)} – ${fmtCorta(hasta)} · ${per.dias || '—'} día(s). ${comparacion.disponible
    ? comparacion.suficiente ? 'Hay registros suficientes para comparar con el periodo anterior.'
      : `Comparativa orientativa: ${esc((comparacion.motivos || []).join('. '))}.`
    : 'Todavía no hay registros en el periodo anterior para comparar.'}</p>
      </div>
      ${!inf.diasRegistrados && !inf.alimentos.diasConRegistros && !supInf.diasConRegistros
    ? vacioMsg('manzana', 'Aún sin registros', 'Anota comidas o tomas de suplementos en el Diario para ver este informe.')
    : ''}
      ${!inf.diasRegistrados && (inf.alimentos.diasConRegistros || supInf.diasConRegistros)
    ? '<p class="aviso">Hay registros, pero su contenido nutricional es desconocido: cuentan como consumo, no como cero ni como dato válido.</p>' : ''}
      <div class="tiles">
        ${tile('calendario', `${inf.diasRegistrados}/${per.dias || '—'}`, 'días con datos', 'azul')}
        ${tile('ayuda', `${inf.diasConRegistros || 0}`, 'días con registros', 'violeta')}
        ${tile('fuego', inf.diasRegistrados ? fmtNum(inf.medias.kcal) : '—', metas ? `media de ${fmtNum(metas.kcal)} kcal` : 'kcal de media', 'naranja')}
        ${tile('proteina', inf.diasRegistrados ? `${fmtDec(inf.medias.prot)} g` : '—', metas ? `de ${metas.protG} g de proteína` : 'proteína media', 'verde')}
        ${tile('trigo', inf.diasRegistrados ? `${fmtDec(inf.medias.fibra)} g` : '—', metas ? `de ${metas.fibraG} g de fibra` : 'fibra media', 'verde')}
        ${tile('gota', inf.diasRegistrados ? fmtDec(inf.medias.vasos) : '—', metas ? `vasos/día de ${fmtDec(metas.aguaMl / VASO_ML)}` : 'vasos/día', 'azul')}
      </div>
      <div class="tarjeta">
        <div class="fila"><h2>${ico('objetivo')} Objetivo</h2><span class="badge">${esc(metas?.modo || 'sin calcular')}</span></div>
        ${metas ? `<div class="tiles">
          ${tile('fuego', `${fmtNum(metas.kcal)} kcal`, 'energía diaria', 'naranja')}
          ${tile('proteina', `${metas.protG} g`, 'proteína', 'verde')}
          ${tile('trigo', `${metas.carbsG} g`, 'hidratos', 'amarillo')}
          ${tile('mantequilla', `${metas.grasaG} g`, 'grasa', 'naranja')}
          ${tile('trigo', `${metas.fibraG} g`, 'fibra', 'verde')}
          ${tile('gota', `${fmtDec(metas.aguaMl / 1000)} L`, 'agua', 'azul')}
        </div>
        <p class="tenue">Objetivo nutricional: <b>${esc(objetivoNombre)}</b> · modo ${esc(metas.modo)}. Las metas son orientativas y se calculan con tus datos del perfil.</p>`
    : `<p class="tenue">Aún no hay objetivos calculados: falta declarar ${esc(datosNutricionFaltantes().join(', ') || 'datos del perfil')}.</p>`}
        <p><a class="btn sec" href="#nutricion/objetivos">Editar objetivos</a></p>
      </div>
      <div class="tarjeta">
        <div class="fila"><h2>${ico('fuego')} Evolución de calorías</h2><span class="badge">Datos reales</span></div>
        ${per.tipo === 'semanal' && inf.dias.length === 7
    ? barrasSemana(inf.dias, metas?.kcal)
    : sparklineKcal(inf.evolucion.map(d => d.kcal), metas?.kcal, etiquetas)}
        <details><summary>Ver evolución de nutrientes, suplementos y componentes</summary>
          <div class="tabla-scroll"><table class="tabla-sup">
            <thead><tr><th>Fecha</th><th>kcal</th><th>Prot.</th><th>Hidratos</th><th>Grasa</th><th>kcal sup.</th><th>Tomas</th><th>Componentes</th></tr></thead>
            <tbody>${(inf.evolucion || []).map(d => `<tr>
              <td>${esc(d.fecha)}</td><td>${fmtNum(d.kcal)}</td><td>${fmtDec(d.prot)}</td>
              <td>${fmtDec(d.carbs)}</td><td>${fmtDec(d.grasa)}</td><td>${fmtNum(d.supKcal)}</td>
              <td>${d.tomasSup}</td><td>${esc(Object.entries(d.componentes || {}).map(([k, v]) => `${etiquetaComponente(k.split('|')[0])} ${fmtDec(v)}`).join(' · ') || '—')}</td>
            </tr>`).join('')}</tbody></table></div>
        </details>
      </div>
      <div class="tarjeta">
        <h2>${ico('ensalada')} Reparto medio de proteína, hidratos y grasa</h2>
        ${inf.diasRegistrados ? donutMacros(inf.medias) : '<p class="tenue">Sin días con datos en este periodo: no hay reparto que mostrar.</p>'}
        ${metas ? `<div class="roscos-macros">
          ${roscoMacroNutre('Proteína', inf.medias.prot, metas.protG, 'prot', Boolean(inf.diasRegistrados))}
          ${roscoMacroNutre('Hidratos', inf.medias.carbs, metas.carbsG, 'carbs', Boolean(inf.diasRegistrados))}
          ${roscoMacroNutre('Grasa', inf.medias.grasa, metas.grasaG, 'grasa', Boolean(inf.diasRegistrados))}
          ${roscoMacroNutre('Fibra', inf.medias.fibra, metas.fibraG, 'fibra', Boolean(inf.diasRegistrados))}
        </div>
        <p class="tenue">Media diaria frente a tu objetivo, con los mismos roscos del Diario.</p>`
        : '<p class="tenue">Configura tus objetivos para comparar con tus metas.</p>'}
      </div>
      <div class="tarjeta">
        <h2>${ico('grafico')} Comparativa con el ${esc((per.etiqueta || 'periodo').toLowerCase())} anterior</h2>
        ${comparacion.suficiente && comparacion.deltas?.kcal != null
    ? barrasComparacion(filas)
    : `<p class="tenue">${comparacion.disponible
      ? `No hay registros suficientes para una comparativa fiable: ${esc((comparacion.motivos || []).join('. '))}.`
      : 'Todavía no hay registros en el periodo anterior. Cuando los anotes, podrás comparar.'}</p>`}
      </div>
      <div class="tarjeta tarjeta-micros">
        <h2>${ico('probeta')} Vitaminas y minerales declarados</h2>
        <h3>De alimentos</h3>
        ${microDatos.length
    ? microDatos.map(m => {
      const x = inf.micros[m.k];
      return `<div class="micro-fila">
        <div class="fila"><span>${m.nombre}</span><b>${fmtDec(x.media)} ${m.uni} <small>de media · ${fmtDec(x.total)} ${m.uni} en ${x.dias} ${x.dias === 1 ? 'día' : 'días'}</small></b></div>
        ${barraMicro(x.media, m.ref, m.color)}
      </div>`;
    }).join('')
    : '<p class="tenue">No hay vitaminas y minerales declarados en los alimentos de este periodo. DanTal no los inventa ni los estima.</p>'}
        <h3>De suplementos (aparte)</h3>
        ${microSup.length
    ? microSup.map(m => {
      const x = supInf.micros[m.k];
      return `<div class="micro-fila"><div class="fila"><span>${m.nombre}</span><b>${fmtDec(x.media)} ${m.uni} <small>de media · ${x.dias} ${x.dias === 1 ? 'día' : 'días'}</small></b></div></div>`;
    }).join('')
    : '<p class="tenue">Ningún suplemento consumido declara estos vitaminas y minerales.</p>'}
        <p class="tenue">Medias calculadas solo sobre los días que declararon el dato, incluido un 0 declarado. Los bloques no se suman entre sí porque la etiqueta puede expresar unidades distintas.</p>
      </div>
      <div class="tarjeta sup-informe">
        <div class="fila"><h2>${ico('pastilla')} Suplementos (aparte)</h2><span class="badge">${supInf.diasRegistrados || 0}/${per.dias || '—'} días</span></div>
        <p class="tenue">Sus nutrientes NO se han mezclado con los de los alimentos ni con tus objetivos. Una toma sin composición sigue siendo una toma registrada: no se cuenta como cero.</p>
        <div class="tiles">
          ${tile('fuego', supInf.diasRegistrados ? fmtNum(supInf.medias?.kcal || 0) : '—', 'kcal/día de suplementos', 'naranja')}
          ${tile('proteina', supInf.diasRegistrados ? `${fmtDec(supInf.medias?.prot || 0)} g` : '—', 'proteína/día', 'verde')}
          ${tile('pastilla', `${supInf.registros || 0}`, 'tomas registradas', 'azul')}
          ${tile('?', `${supInf.sinDato || 0}`, 'sin composición declarada', 'violeta')}
        </div>
        <h3>Productos consumidos</h3>
        ${tablaProductosInforme(inf.productos || [])}
      </div>
      <div class="tarjeta">
        <h2>${ico('adn')} Componentes declarados de suplementos</h2>
        <h3>Consumidos en el periodo</h3>
        ${tablaComponentesInforme(compInf.filas || [])}
        <h3>Declaración original de las fichas</h3>
        ${tablaComponentesInforme(compInf.declaraciones || [], true)}
        <p class="tenue">Los aminoácidos se muestran una sola vez con su clave canónica. Las claves originales (componentesAlias) aparecen como procedencia; un alias con valor distinto no se suma dos veces.</p>
      </div>
      <div class="tarjeta">
        <h2>${ico('recibo')} Total combinado</h2>
        <p class="tenue">${esc(combInf.nota || 'Solo datos declarados y comparables.')}</p>
        ${combInf.diasConDatos ? `<p><b>${fmtNum(combInf.medias?.kcal || 0)} kcal/día</b> · ${fmtDec(combInf.medias?.prot || 0)} g proteína · ${fmtDec(combInf.medias?.carbs || 0)} g hidratos · ${fmtDec(combInf.medias?.grasa || 0)} g grasa · ${fmtDec(combInf.medias?.fibra || 0)} g fibra</p>` : '<p><b>—</b> <span class="tenue">sin días con datos en este periodo</span></p>'}
        <p class="tenue">Calculado sobre ${combInf.diasConDatos || 0} día(s) con datos; ${combInf.diasConAmbos || 0} con alimentos y suplementos a la vez. Cafeína, creatina, aminoácidos y otros componentes no entran en esta suma.</p>
      </div>
      <div class="tarjeta"><h2>${ico('nota')} Lo que dice tu registro</h2>
        ${inf.observaciones.map(o => `<div class="fila informe-linea"><span>${icoDe(o.icono || 'info')} ${esc(o.texto)}</span></div>`).join('')}
      </div>
      <div class="botones">
        <button class="btn sec" data-a="copiarInformeNutri">${ico('lista')} Copiar informe</button>
        <button class="btn sec" data-a="descargarInformeNutri">${ico('descargar')} Descargar</button>
      </div>
      <p class="tenue centro">El informe usa solo lo que has anotado y se queda en tu dispositivo. No es consejo médico.</p>
    `,
  });
}

function bloqueComida(clave, c, entradas) {
  const macros = macrosComida(entradas);
  return `<div class="comida-bloque">
    <div class="fila"><h3>${c.nombre}</h3><span class="kcal-comida">${fmtNum(macros.kcal)} kcal</span></div>
    ${entradas.length ? miniMacros(macros) : ''}
    ${entradas.length ? entradas.map((en, idx) => itemComida(en, clave, idx)).join('') : '<p class="tenue">Sin registros todavía.</p>'}
    <button class="btn sec anadir-comida" data-a="anadirComida" data-comida="${clave}">＋ Añadir a ${c.nombre.toLowerCase()}</button>
  </div>`;
}

function itemComida(en, clave, idx) {
  const esReceta = en.tipo === 'receta';
  const esSup = esSuplemento(en);
  const receta = esReceta ? RECETAS.find(r => r.id === en.id) : null;
  const al = esReceta || esSup ? null : alimentoPorId(en.id);
  const macros = macrosEntrada(en);
  const aporte = aporteNutricional(en);
  const sinDatoItem = aporte.estado === 'desconocido';
  const parcialItem = aporte.estado === 'parcial';
  const etiquetaDato = sinDatoItem ? 'Composición desconocida' : parcialItem ? 'Dato parcial' : '';
  const nombre = esSup ? (en.nombre || en.suplementoId || en.id)
    : esReceta ? (receta?.nombre || en.id) : (al?.nombre || en.nombre || en.id);
  const sub = esSup
    ? `${en.cantidadConsumida ?? '—'} ${en.unidad || ''}${en.gramos != null ? ` · ${fmtDec(en.gramos)} g` : ' · sin conversión declarada'}`
    : esReceta ? `${fmtDec(en.racion || 1)} ${Number(en.racion || 1) === 1 ? 'ración' : 'raciones'}`
    : en.gramos != null ? `${fmtDec(en.gramos)} g` : 'cantidad sin declarar';
  const etiquetas = esSup
    ? `<span class="badge sup-estado ${en.estadoComposicion || 'desconocido'}">${ico('pastilla')} Suplemento</span>
       ${etiquetaDato ? `<span class="badge sup-estado desconocido">${etiquetaDato}</span>` : ''}
       ${en.procedencia?.esEjemplo ? '<span class="badge">Ejemplo</span>' : ''}`
    : etiquetaDato ? `<span class="badge sup-estado desconocido">${etiquetaDato}</span>` : '';
  const sinKcal = sinDatoItem || (parcialItem && !aporte.macros.includes('kcal'));
  const kcal = sinKcal ? '—' : fmtNum(macros.kcal);
  return `<div class="alimento-item${esSup ? ' item-suplemento' : ''}">
    <div class="ai-t"><b>${esc(nombre)}</b> ${etiquetas}<small>${esc(sub)}</small>${aporte.estado === 'conocido' ? miniMacros(macros) : ''}</div>
    <div class="ai-m"><b>${kcal}</b><small>kcal</small></div>
    <div class="acciones">
      <button class="icono peq con-texto" data-a="moverComida" data-comida="${clave}" data-i="${idx}" title="Mover a otra comida">⇄ Mover</button>
      <button class="icono peq con-texto" data-a="editCantidad" data-comida="${clave}" data-i="${idx}" title="Cambiar cantidad">✎ Cambiar</button>
      <button class="icono peq con-texto" data-a="quitarComida" data-comida="${clave}" data-i="${idx}" title="Quitar">${ico('papelera')} Quitar</button>
    </div>
  </div>`;
}

function listaAlimentosHTML() {
  const destinoReceta = ui.alimentoDestino === 'receta';
  const hab = !destinoReceta && ui.comidaSel ? habitualesDe(ui.comidaSel).map(h => h.id) : [];
  const lista = buscarAlimentos(ui.nutriQ, ui.nutriCat, { habituales: hab, filtro: ui.nutriFiltro });
  if (!lista.length) return '<p class="tenue centro">Sin resultados. Prueba con otra palabra o escribe una marca (Lidl, Dia, Carrefour…).</p>';
  // Ventana «ver más» de 40 (2.58): al abrir ya no se pintan los 662.
  // Con búsqueda, buscarAlimentos corta a 80: se anuncia, no se oculta.
  const v = ventanaVerMas(lista, ui.alimentosVisibles, PASO_VER_MAS.alimentos);
  const corte = ui.nutriQ && lista.length >= 80
    ? '<p class="tenue centro">La búsqueda se corta en los 80 primeros resultados: afina la palabra o la marca para ver otros.</p>' : '';
  return v.mostradas.map(a => `<button class="celda" data-a="${destinoReceta ? 'ponerIngredienteReceta' : 'ponerAlimento'}" data-id="${a.id}">
    <span class="ic ${a.supermercado ? 'azul' : 'verde'}">${ico(a.supermercado ? 'carrito' : 'comida')}</span>
    <span class="celda-t"><b>${esc(a.nombre)}</b>${a.marca ? ` <small class="tenue">(${esc(a.marca)})</small>` : ''}
      <small>${a.cantidad ? `${esc(a.cantidad)} · ` : ''}${a.porcion} g · ${fmtNum(a.kcal * a.porcion / 100)} kcal · ${fmtNum(a.prot * a.porcion / 100)} g proteína</small></span>
    <span class="chev">＋</span></button>`).join('')
    + htmlVerMas({ ...v, paso: PASO_VER_MAS.alimentos, accion: 'alimentosVerMas', sustantivo: ' alimentos' })
    + corte;
}

// Vuelve a pintar la lista dentro del modal de alimentos (sin cerrarlo).
function refrescarListaAlimentos() {
  const cont = $('#listaAlimentos');
  if (!cont) return;
  cont.innerHTML = listaAlimentosHTML();
  document.querySelectorAll('#modal .chip[data-a="nutriCat"]').forEach(c =>
    c.classList.toggle('on', (c.dataset.m || '') === (ui.nutriCat || '')));
}

// Buscador de alimentos reutilizado: destino 'diario' registra en la
// comida elegida; destino 'receta' añade el ingrediente a la receta
// que se está creando o editando (capturas de Daniel, 2026-12-31:
// crear receta solo tenía 3 huecos con un select interminable).
function elegirAlimento(comida, destino = 'diario') {
  ui.alimentoDestino = destino === 'receta' ? 'receta' : 'diario';
  if (ui.alimentoDestino === 'diario') ui.comidaSel = comida;
  ui.nutriQ = '';
  ui.nutriCat = ''; ui.nutriFiltro = '';
  ui.alimentosVisibles = PASO_VER_MAS.alimentos;
  modal(`<h2>${ui.alimentoDestino === 'receta'
    ? `${ico('recibo')} Añadir ingrediente a la receta`
    : `${icoDe(COMIDAS[comida].icono)} Añadir a ${COMIDAS[comida].nombre}`}</h2>
    <div class="buscador"><span>${ico('buscar')}</span><input type="search" placeholder="Buscar alimento o marca (Lidl, Dia…)" data-a="nutriBuscar" class="buscar" aria-label="Buscar alimento"></div>
    <div class="chips scroll">
      ${(ui.alimentoDestino === 'receta'
        ? [['','Todo'],['generico','Genérico'],['supermercado','Supermercado']]
        : [['','Todo'],['habituales','Habituales'],['generico','Genérico'],['supermercado','Supermercado']]
      ).map(([k,v]) => `<button class="chip ${ui.nutriFiltro === k ? 'on' : ''}" data-a="nutriFiltro" data-m="${k}">${v}</button>`).join('')}
    </div>
    <div class="chips scroll">
      <button class="chip ${!ui.nutriCat ? 'on' : ''}" data-a="nutriCat" data-m="">Todos</button>
      ${Object.entries(CATEGORIAS_ALIMENTO).map(([k, v]) => `<button class="chip ${ui.nutriCat === k ? 'on' : ''}" data-a="nutriCat" data-m="${k}">${v}</button>`).join('')}
    </div>
    <p id="estadoCatalogo" class="tenue centro">Cargando productos de supermercado…</p>
    <div id="listaAlimentos">${listaAlimentosHTML()}</div>
    <p class="tenue centro">Incluye marcas de supermercado. Comprueba la etiqueta.</p>`);
  setTimeout(() => $('#listaAlimentos')?.closest('.modal-cont')?.querySelector('input')?.focus(), 50);
  // Fase J: el catálogo completo de alimentos se descarga al abrir el
  // buscador (también desde la estrella en Hoy) y la lista se refresca.
  cargarCatalogosAlimentos().then(ok => {
    if (ok) refrescarListaAlimentos();
    else { const aviso = $('#estadoCatalogo'); if (aviso) aviso.textContent = mensajeCatalogosSinDescargar(); }
  });
  cargarCatalogoSupermercados().then(ok => {
    const aviso = $('#estadoCatalogo');
    const cue = cuentaAlimentosAdmin();
    if (aviso) aviso.textContent = ok
      ? `${fmtMiles(cue.totalBuscable)} alimentos buscables: ${fmtMiles(cue.serie)} de serie y ${fmtMiles(cue.supermercado)} de supermercado. Busca por producto o marca: Lidl, Dia, Carrefour, Hacendado, Eroski, Aldi y más.`
      : 'El catálogo de supermercado no está disponible ahora. Se usa la base de serie.';
    refrescarListaAlimentos();
  });
}

// ---------------------------------------------------------------------
// Ficha del producto comercial: nutrición declarada, alérgenos e ingredientes
// ---------------------------------------------------------------------
const NUTRI_FICHA = [
  ['Energía', 'kcal', 'kcal', ''],
  ['Energía', 'kJ', 'kJ', ''],
  ['Proteínas', 'prot', 'g', ''],
  ['Hidratos de carbono', 'carbs', 'g', ''],
  ['de los cuales, azúcares', 'azucares', 'g', 'sub'],
  ['Grasas', 'grasa', 'g', ''],
  ['de las cuales, saturadas', 'saturada', 'g', 'sub'],
  ['monoinsaturadas', 'monoinsaturada', 'g', 'sub'],
  ['poliinsaturadas', 'poliinsaturada', 'g', 'sub'],
  ['Fibra alimentaria', 'fibra', 'g', ''],
  ['Sal', 'sal', 'g', ''],
  ['Sodio', 'sodio', 'mg', ''],
  ['Alcohol', 'alcohol', 'g', ''],
];

const dashFicha = '—';
const valorFicha = (v, unidad) => (Number.isFinite(Number(v)) && v !== null && v !== '')
  ? `${fmtDec(v)} ${unidad}` : dashFicha;

function tablaNutricionFicha(a, det) {
  const rac = det?.nutricionRacion || null;
  const noDisp = new Set(Array.isArray(a.noDisponible) ? a.noDisponible : []);
  const filas = NUTRI_FICHA.map(([nombre, clave, unidad, tipo]) => {
    const existe = (clave in a) || (rac && clave in rac);
    if (!existe) return '';
    const v100 = (!noDisp.has(clave) && (clave in a)) ? a[clave] : null;
    const vRac = (rac && clave in rac) ? rac[clave] : null;
    return `<tr${tipo ? ` class="${tipo}"` : ''}><th>${nombre}</th>
      <td>${valorFicha(v100, unidad)}</td>${rac ? `<td>${valorFicha(vRac, unidad)}</td>` : ''}</tr>`;
  }).join('');
  if (!filas) return '';
  return `<div class="ficha-bloque">
    <h3>${ico('grafico')} Información nutricional</h3>
    <div class="tabla-scroll"><table class="tabla-nutri">
      <thead><tr><th>Nutriente</th><th>por 100 g o 100 ml</th>
      ${rac ? `<th>por ración<br><small>${esc(rac.base)}</small></th>` : ''}</tr></thead>
      <tbody>${filas}</tbody>
    </table></div>
    <p class="tenue">${dashFicha} = sin dato en la etiqueta.</p>
  </div>`;
}

function bloqueAlergenos(a) {
  if (!a.alergenos14) return '';
  const orden = { presente: 0, trazas: 1, ausencia_declarada: 2, desconocido: 3 };
  const lista = alergenosDe(a).sort((x, y) => orden[x.estado.clave] - orden[y.estado.clave]);
  const clases = {
    presente: 'presente', trazas: 'trazas',
    ausencia_declarada: 'ausencia', desconocido: 'desconocido',
  };
  const iconos = { presente: 'aviso', trazas: 'info', ausencia_declarada: 'hecho', desconocido: 'ayuda' };
  const presentes = lista.filter(x => x.estado.clave === 'presente').length;
  const trazas = lista.filter(x => x.estado.clave === 'trazas').length;
  return `<div class="ficha-bloque">
    <h3>${ico('alarma')} Alérgenos (14 de declaración obligatoria UE)</h3>
    <div class="alergenos-grid">
      ${lista.map(x => `<span class="alergeno ${clases[x.estado.clave]}">
        <b>${icoDe(iconos[x.estado.clave])} ${esc(x.nombre)}</b>
        <small>${x.estado.texto}</small></span>`).join('')}
    </div>
    <p class="tenue">${presentes || trazas
      ? `Declarados: ${presentes} como ingrediente y ${trazas} como posibles trazas.`
      : 'Sin alérgenos declarados.'}
    Un alérgeno «sin datos» no significa que no esté: comprueba siempre el envase.</p>
  </div>`;
}

function fichaComercialHTML(a, det) {
  const datos = [
    a.marca ? `Marca: <b>${esc(a.marca)}</b>` : '',
    a.cantidad ? `Formato: <b>${esc(a.cantidad)}</b>` : '',
    det?.denominacion ? `Denominación: <b>${esc(det.denominacion)}</b>` : '',
    det?.pais ? `País o mercado: <b>${esc(det.pais)}</b>` : '',
    det?.fabricante ? `Fabricante: <b>${esc(det.fabricante)}</b>` : '',
    det?.lugarFabricacion ? `Lugar de fabricación: <b>${esc(det.lugarFabricacion)}</b>` : '',
    det?.envase ? `Envase: <b>${esc(det.envase)}</b>` : '',
  ].filter(Boolean);
  const aditivos = det?.aditivos?.length
    ? `<p class="ficha-aditivos"><b>Aditivos:</b> ${det.aditivos.map(x => `<span class="aditivo">${esc(x)}</span>`).join(' ')}</p>`
    : '';
  const ingredientes = det?.ingredientes
    ? `<div class="ficha-bloque"><h3>${ico('cuenco')} Ingredientes</h3>
        <p class="ficha-ingredientes">${esc(det.ingredientes)}</p>${aditivos}</div>`
    : (det?.aditivos?.length
      ? `<div class="ficha-bloque"><h3>${ico('cuenco')} Aditivos</h3>${aditivos}</div>`
      : `<div class="ficha-bloque"><h3>${ico('cuenco')} Ingredientes</h3>
          <p class="tenue">Sin lista de ingredientes en la ficha. Comprueba el envase.</p></div>`);
  const fuente = det?.url
    ? `<p class="tenue ficha-fuente"><a href="${esc(enlaceSeguro(det.url))}" target="_blank" rel="noopener">Ver ficha original</a> · Comprueba siempre la etiqueta del envase.</p>`
    : `<p class="tenue ficha-fuente">Comprueba siempre la etiqueta del envase.</p>`;
 const avisoRevision = Array.isArray(a.revisar) && a.revisar.length
 ? `<div class="ficha-revision"><b>Revisar en la etiqueta:</b> ${a.revisar.map(x => `<span>${esc(x)}</span>`).join(' ')}
        Hay valores contradictorios en la ficha.</div>`
 : '';
 return `${datos.length ? `<p class="ficha-datos">${datos.join(' · ')}</p>` : ''}
    ${avisoRevision}
    ${tablaNutricionFicha(a, det)}
    ${bloqueAlergenos(a)}
    ${ingredientes}
    ${fuente}`;
}

// Paso intermedio del diario: elegir gramos y ver sus nutrientes antes de guardar.
function cantidadAlimento(id) {
 const a = alimentoPorId(id);
 if (!a) return;
 const uc = unidadesCantidad(a);
 const ultima = ultimaCantidadDe(estado.comidas, a.id);
 const porcion = ultima || uc.inicial;
 const macros = macrosDe(a, porcion);
 const comercial = !!a.supermercado;
 const etiquetaCantidad = ultima ? 'Tu última cantidad' : (comercial ? 'Cantidad inicial' : 'Ración habitual');
 modal(`<h2>${ico(comercial ? 'carrito' : 'comida')} ${esc(a.nombre)}</h2>
    <p class="tenue">${a.marca ? `${esc(a.marca)} · ` : ''}${etiquetaCantidad}: ${porcion} ${uc.unidad}. ${comercial ? 'Cámbiala si vas a tomar otra cantidad.' : 'Cambia la cantidad si vas a tomar otra.'}</p>
    <form id="formAlimento" data-id="${esc(a.id)}">
      <label class="campo">Comida
        <select name="comida" aria-label="Comida del alimento">
          ${Object.entries(COMIDAS).map(([k, c]) => `<option value="${k}" ${k === ui.comidaSel ? 'selected' : ''}>${c.nombre}</option>`).join('')}
        </select>
      </label>
      <div class="chips">${uc.chips.map(c => `<button type="button" class="chip" data-a="chipCantidad" data-g="${c.gramos}">${esc(c.texto)}</button>`).join('')}</div>
      <label class="campo">${uc.etiqueta}<input type="number" name="gramos" data-a="cantidadAlimento" data-unidad="${uc.unidad}" inputmode="numeric" step="1" min="1" value="${porcion}" required></label>
      <div id="vistaCantidadAlimento" class="alimento-item"><div class="ai-t"><b>${fmtNum(macros.kcal)} kcal</b><small>para ${porcion} ${uc.unidad}</small>${miniMacros(macros)}</div></div>
      <div class="botones">
        <button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
        <button class="btn" type="submit">＋ Añadir al diario</button>
      </div>
    </form>
    ${comercial ? '<div id="fichaComercial" class="ficha-comercial"><p class="tenue centro">Cargando ingredientes, alérgenos y ración declarada…</p></div>' : ''}`);
 setTimeout(() => $('#formAlimento input')?.focus(), 50);
 if (comercial) {
 detalleComercial(a).then(det => {
 const cont = $('#fichaComercial');
 if (cont) cont.innerHTML = fichaComercialHTML(a, det);
 const uc2 = unidadesCantidad(a, det);
 const inp = $('#formAlimento input[name="gramos"]');
 if (uc2.racionDeclarada && inp && !ultima && !inp.dataset.tocado) {
   inp.value = uc2.racionDeclarada;
   inp.dispatchEvent(new Event('input', { bubbles: true }));
 }
 });
 }
}

function listaElegirRecetaHTML() {
 const v = ventanaVerMas(RECETAS, ui.recetaModalVisibles, PASO_VER_MAS.recetas);
 return `<div class="celdas">${v.mostradas.map(r => {
      const t = resumenRecetaPorRacion(r).total;
      return `<button class="celda" data-a="ponerReceta" data-id="${r.id}">
 <span class="ic naranja">${icoDe(r.icono || 'comida')}</span>
 <span class="celda-t"><b>${esc(r.nombre)}</b><small>${fmtNum(t.kcal)} kcal · ${Math.round(t.prot)} g proteína</small></span>
 <span class="chev">＋</span></button>`;
    }).join('')}</div>`
 + htmlVerMas({ ...v, paso: PASO_VER_MAS.recetas, accion: 'recetaModalVerMas', sustantivo: ' recetas' });
}
function elegirReceta(comida) {
 ui.comidaSel = comida;
 ui.recetaModalVisibles = PASO_VER_MAS.recetas;
 modal(`<h2>${icoDe(COMIDAS[comida].icono)} Recetas para ${COMIDAS[comida].nombre}</h2>
    <div id="listaElegirReceta">${listaElegirRecetaHTML()}</div>`);
}


// ---------------------------------------------------------------------
// Planificador de alimentación y biblioteca de recetas
// ---------------------------------------------------------------------
// Las recetas propias se derivan en lectura: así responden a los mismos filtros
// por comida y categoría que la biblioteca, sin modificar lo guardado.
const todasRecetas = () => [
 ...(Array.isArray(estado.recetasPropias) ? estado.recetasPropias : [])
 .map(r => ({ ...r, categorias: categoriasEnEspanol(r), dieta: clasificarReceta(r, alimentoPorId) })),
 ...RECETAS,
];
const recetaPorId = id => todasRecetas().find(r => r.id === id) || null;
const recetaEsPropia = id => (estado.recetasPropias || []).some(r => r.id === id);
const recetaEsFavorita = id => (estado.recetasFavoritas || []).includes(id);
// El criterio vive en alimentos.js: la biblioteca y las recetas propias se
// clasifican con la misma regla, incluidos los nutrientes desconocidos.
const recetaEstado = r => estadoDatosReceta(r);
function recetaMacros(r) {
 try { return resumenRecetaPorRacion(r).total; } catch { return ceroMacros(); }
}
const estadoRecetaTexto = estado => ({
 calculado: { titulo: 'Calculado con los ingredientes de la receta' },
 estimado: { titulo: 'Estimado: puede diferir del plato real' },
 incompleto: { titulo: 'Información incompleta: hay nutrientes desconocidos' },
}[estado] || { titulo: '' });
const CATS_FICHA = ['desayunos', 'comidas', 'snacks', 'antes de entrenar', 'después de entrenar', 'cenas', 'ensaladas', 'platos de cuchara', 'carnes', 'pescados', 'vegetarianas'];
function categoriasFicha(r) {
 const todas = (r?.categorias || []).filter(c => !/^[A-Z]{2}$/.test(String(c)));
 const destacadas = todas.filter(c => CATS_FICHA.includes(String(c).toLowerCase()));
 return [...destacadas, ...todas.filter(c => !destacadas.includes(c))].slice(0, 12);
}
const racionesFicha = r => Math.max(1, Number(r?.raciones) || 1);
function racionesElegidas(r) {
 const n = Number(ui.recetaRaciones?.[r?.id]);
 // La ficha muestra una ración real por defecto, aunque la receta rinda más.
 return Number.isFinite(n) && n >= 0.25 ? Math.min(24, n) : 1;
}
const pctObjetivo = (valor, objetivo) => objetivo > 0 ? Math.round(valor / objetivo * 100) : null;

function nutricionPlanificador() {
 const metas = metasNutricion() || {};
 // metasNutricion usa sufijos G; los nutrientes principales de alimentos.js no. Normalizo
 // aquí para comparar siempre contra los objetivos reales del usuario.
 const objetivos = {
 kcal: metas.kcal ?? null, prot: metas.protG ?? null, carbs: metas.carbsG ?? null,
 grasa: metas.grasaG ?? null, fibra: metas.fibraG ?? null,
 };
 const metaTxt = v => v == null ? '—' : fmtNum(v);
 const fSel = ui.planFecha && /^\d{4}-\d{2}-\d{2}$/.test(ui.planFecha) ? ui.planFecha : diaNutri();
 const plan = estado.planComidas || {};
 const semana = semanaDelPlan(plan, fSel, estado.comidas);
 const dia = diaDelPlan(plan, fSel);
 const tot = macrosDiaPlan(dia);
 const hayPlan = Object.values(dia.comidas || {}).some(l => l?.length);
 const rel = compararConObjetivos(tot, objetivos);
 const consumo = estado.comidas?.[fSel]
 ? macrosComidaPlan(Object.values(estado.comidas[fSel]).flat()) : null;
 const pKcal = pctObjetivo(tot.kcal, objetivos.kcal);
 return pagina({
 titulo: 'Planificador', padre: 'nutricion/menu', sub: 'Nutre · Plan',
 coachSugerencia: '¿Cómo completo mi plan de comidas de esta semana?',
 sub: 'Organiza tu semana. El diario solo cambia cuando tú lo confirmes.',
 cuerpo: `
      ${segmentosNutre('plan')}${accesosPlanNutre('nutricion/planificador')}
      <div class="tarjeta">
        <div class="fila plan-cab"><h2>${ico('calendario')} Tu semana</h2><span class="chips">
          <button class="chip" data-a="planSemana" data-d="-7">‹ Semana</button>
          <button class="chip" data-a="planHoy">Hoy</button>
          <button class="chip" data-a="planSemana" data-d="7">Semana ›</button>
          <a class="chip" href="#nutricion/compra">${ico('carrito')} Lista de la compra</a>
        </span></div>
        <div class="plan-semana">${semana.map(s => `
 <button class="plan-dia ${s.fecha === fSel ? 'on' : ''} ${s.fecha === hoy() ? 'hoy' : ''} ${!Object.values(s.comidas).some(l => l.length) ? 'vacio' : ''}"
 data-a="planDia" data-f="${s.fecha}" aria-label="${DIAS[s.indice]} ${fmtCorta(s.fecha)}">
 <b>${DIAS[s.indice]}</b>
 <small>${deIso(s.fecha).getDate()}/${deIso(s.fecha).getMonth() + 1}</small>
 <small>${Object.values(s.comidas || {}).some(l => l?.length) ? `${fmtNum(s.macros.kcal)} kcal` : '— kcal'}</small>
 <div class="plan-mini"><i style="width:${Math.min(100, pctObjetivo(s.macros.kcal, objetivos.kcal) || 0)}%"></i></div>
 </button>`).join('')}</div>
        <p class="tenue">${consumo
          ? `Ya registrado en el diario este día: ${fmtNum(consumo.kcal)} kcal. `
          : 'Sin registros en el diario este día. '}Lo planificado no se añade automáticamente.</p>
      </div>
      <div class="tarjeta">
        <div class="fila plan-cab"><h2 style="text-transform:capitalize">${esc(fmtFecha(fSel))}</h2>
          <span class="chips">
            <button class="chip" data-a="planCopiarDia" data-f="${fSel}">⧉ Copiar día</button>
            <button class="chip" data-a="planCoach">${ico('robot')} Pedir propuestas</button>
          </span></div>
        <div class="plan-totales">
          <span class="${pKcal != null && pKcal > 105 ? 'over' : ''}"><b>${hayPlan ? fmtNum(tot.kcal) : '—'}</b> / ${metaTxt(objetivos.kcal)} kcal · ${pKcal == null ? '—' : pKcal + ' %'}</span>
          <span><b>${hayPlan ? Math.round(tot.prot) : '—'}</b> / ${metaTxt(objetivos.prot)} g proteína · ${rel.prot == null ? '—' : rel.prot + ' %'}</span>
          <span><b>${hayPlan ? Math.round(tot.carbs) : '—'}</b> / ${metaTxt(objetivos.carbs)} g hidratos · ${rel.carbs == null ? '—' : rel.carbs + ' %'}</span>
          <span><b>${hayPlan ? Math.round(tot.grasa) : '—'}</b> / ${metaTxt(objetivos.grasa)} g grasa · ${rel.grasa == null ? '—' : rel.grasa + ' %'}</span>
          <span><b>${hayPlan ? Math.round(tot.fibra) : '—'}</b> / ${metaTxt(objetivos.fibra)} g fibra · ${rel.fibra == null ? '—' : rel.fibra + ' %'}</span>
        </div>
        <p class="tenue">${objetivos.kcal != null ? `Comparado con tus objetivos personales (${esc(OBJETIVOS_NUTRI[estado.nutricion?.objetivo || 'mantener']?.nombre || 'mantener')}).` : `Sin objetivo calculado: falta declarar ${esc(datosNutricionFaltantes().join(', ') || 'datos del perfil')} en <a class="enlace" href="#nutricion/objetivos">Objetivos</a>.`} Un día sin registros en el diario no es consumo cero.</p>
      </div>
      ${COMIDA_KEYS.map(c => planComidaHTML(c, dia, fSel)).join('')}
    `,
 });
}

function nutricionCompra() {
 const fecha = ui.planFecha && /^\d{4}-\d{2}-\d{2}$/.test(ui.planFecha) ? ui.planFecha : diaNutri();
 const inicio = lunes(fecha);
 const fin = sumarDias(inicio, 6);
 const lista = listaCompraPlan(estado.planComidas, fecha, 7);
 const listaMenu = estado.menu ? listaCompra(estado.menu) : [];
 const marcados = estado.compraMarcados || {};
 const comprados = lista.filter(i => marcados[i.id]).length;
 const texto = lista.map(i => `- [${marcados[i.id] ? 'x' : ' '}] ${i.gramos} g ${i.nombre}`).join('\n');
 ui.compraTexto = texto;
 return pagina({
 titulo: 'Lista de la compra', padre: 'nutricion/menu', sub: 'Nutre · Plan',
 sub: `Semana del ${fmtCorta(inicio)} al ${fmtCorta(fin)} · ${lista.length ? `${comprados}/${lista.length} comprados` : 'sin ingredientes'}`,
 cuerpo: `
      ${segmentosNutre('plan')}${accesosPlanNutre('nutricion/compra')}
      <div class="tarjeta">
        <div class="fila"><div><h2>${ico('carrito')} Tu lista de la compra</h2>
          <p class="tenue">Ingredientes de las recetas y alimentos planificados del ${esc(fmtCorta(inicio))} al ${esc(fmtCorta(fin))}. Los ingredientes repetidos se suman en gramos. Marcar un producto se guarda en este dispositivo.</p></div>
          <a class="btn sec" href="#nutricion/planificador">${ico('calendario')} Ir al planificador</a></div>
        <div class="fila"><span class="chips">
          <button class="chip" data-a="planSemana" data-d="-7">‹ Semana</button>
          <button class="chip" data-a="planHoy">Hoy</button>
          <button class="chip" data-a="planSemana" data-d="7">Semana ›</button>
        </span><span class="tenue" id="compraContador">${comprados} de ${lista.length} marcados</span></div>
      </div>
      <div class="tarjeta">
        ${lista.length ? `<ul class="lista-compra-plan">${lista.map(i => `
 <li class="${marcados[i.id] ? 'comprado' : ''}">
 <label><input type="checkbox" data-a="compraMarcar" data-id="${esc(i.id)}" ${marcados[i.id] ? 'checked' : ''}>
 <span><b>${i.gramos} g</b> ${esc(i.nombre)} <small class="tenue">${esc(i.categoria)}</small></span></label>
 </li>`).join('')}</ul>` : vacioMsg('carrito', 'Sin compra todavía', 'Añade recetas o alimentos al planificador para generar la lista.')}
        <div class="botones">
          <button class="btn sec" data-a="copiarCompraPlan" ${lista.length ? '' : 'disabled'}>${ico('lista')} Copiar lista</button>
          <button class="btn sec" data-a="descargarCompraPlan" ${lista.length ? '' : 'disabled'}>${ico('descargar')} Descargar</button>
          <button class="btn sec" data-a="compraReiniciar" ${comprados ? '' : 'disabled'}>↺ Quitar marcas</button>
        </div>
      </div>
      ${listaMenu.length ? `<details class="tarjeta plegable">
 <summary>Ingredientes de tu menú semanal guardado (${listaMenu.length} alimentos)</summary>
 <p class="tenue">El menú propone; tu lista oficial es la de arriba, la de tu planificador. Esto es solo la referencia de lo que usa el menú guardado, por si quieres añadir algo a tu plan.</p>
 <ul class="lista-compra">${listaMenu.map(x => `<li><b>${fmtNum(x.gramos)} g</b> ${esc(x.nombre)} <small class="tenue">${esc(x.categoria || '')}</small></li>`).join('')}</ul>
 <div class="botones">
 <button class="btn sec" data-a="copiarCompra">${ico('lista')} Copiar ingredientes del menú</button>
 <button class="btn sec" data-a="descargarCompra">${ico('descargar')} Descargar</button>
 </div>
 </details>` : ''}
      <p class="tenue centro">Las cantidades salen de los ingredientes guardados en tu plan. Comprueba siempre el envase real: los valores son orientativos.</p>
    `,
 });
}

function planComidaHTML(clave, dia, fecha) {
 const info = COMIDAS[clave];
 const entradas = dia.comidas[clave] || [];
 const m = macrosComidaPlan(entradas);
 const pendientes = entradas.filter(e => !e.pasadoAlDiario);
 return `<section class="tarjeta plan-comida">
    <div class="fila"><h3>${icoDe(info.icono)} ${info.nombre}</h3>
      <span class="plan-kcal">${entradas.length ? `${fmtNum(m.kcal)} kcal · ${Math.round(m.prot)} g P · ${Math.round(m.carbs)} g C · ${Math.round(m.grasa)} g G · ${Math.round(m.fibra)} g fibra` : '—'}</span></div>
    ${entradas.length ? entradas.map(e => {
      const em = macrosEntrada(e);
      return `<div class="plan-entrada">
 <div class="pe-t"><b>${esc(e.nombre)}</b><small>${e.tipo === 'alimento'
          ? `${e.gramos} g` : `${fmtDec(e.racion || 1)} ración(es)`}${e.pasadoAlDiario ? '· ya en el diario' : ''}${e.estado === 'estimado' ? ' · estimado' : ''}</small></div>
 <div class="pe-m">${fmtNum(em.kcal)} kcal<br>${Math.round(em.prot)} g P</div>
 <div class="acciones">
 <button class="icono peq con-texto" data-a="planEditar" data-f="${fecha}" data-c="${clave}" data-e="${e.entradaId}" title="Modificar cantidad">${ico('bascula')} Modificar</button>
 <button class="icono peq con-texto" data-a="planCopiarComida" data-f="${fecha}" data-c="${clave}" title="Copiar comida">⧉ Copiar</button>
 <button class="icono peq con-texto" data-a="planQuitar" data-f="${fecha}" data-c="${clave}" data-e="${e.entradaId}" title="Eliminar">${ico('papelera')} Eliminar</button>
 </div>
 </div>`;
    }).join('') : '<p class="plan-vacio">Sin alimentos planificados en esta comida.</p>'}
    <div class="botones">
      <button class="btn sec peq" data-a="planAddAlimento" data-f="${fecha}" data-c="${clave}">＋ Alimento</button>
      <button class="btn sec peq" data-a="planAddReceta" data-f="${fecha}" data-c="${clave}">＋ Receta</button>
      <button class="btn sec peq" data-a="planCopiarComida" data-f="${fecha}" data-c="${clave}">⧉ Copiar</button>
      <button class="btn peq" data-a="planPasarDiario" data-f="${fecha}" data-c="${clave}" ${pendientes.length ? '' : 'disabled'}>Pasar al diario${pendientes.length ? ` (${pendientes.length})` : ''}</button>
    </div>
  </section>`;
}

function planAddAlimento(fecha, comida) {
 const q = (ui.planBusca || '').trim().toLowerCase();
 const todos = buscarAlimentos(q);
 const lista = todos.slice(0, 60);
 // Como en el diario: el catálogo de serie completo y el de supermercado
 // (26.856 productos de Open Food Facts) se descargan al buscar, no al
 // arrancar. Antes el planificador solo los encontraba si ya se habían
 // descargado en el diario en esta sesión (2.72).
 if (!catalogosAlimentosListos() || !cuentaSupermercado().cargado) {
   Promise.all([cargarCatalogosAlimentos(), cargarCatalogoSupermercados()]).then(() => {
     const form = document.querySelector('#modal #formPlanBuscar');
     if (form && form.dataset.f === fecha && form.dataset.c === comida) planAddAlimento(fecha, comida);
   });
 }
 modal(`<h2>${icoDe(COMIDAS[comida].icono)} Añadir alimento</h2>
    <form id="formPlanBuscar" data-f="${fecha}" data-c="${comida}" class="plan-select">
      <label class="campo">Buscar<input name="q" value="${esc(ui.planBusca || '')}" placeholder="Nombre, producto o marca"></label>
      <button class="btn sec" type="submit">Buscar</button>
    </form>
    <p class="tenue centro">${cuentaSupermercado().cargado ? `${fmtMiles(cuentaAlimentosAdmin().totalBuscable)} alimentos buscables, supermercado incluido.` : 'Cargando el catálogo completo, supermercado incluido…'}</p>
    <div class="celdas">${lista.map(a => `<button class="celda" data-a="planPonerAlimento" data-f="${fecha}" data-c="${comida}" data-id="${a.id}">
 <span class="ic verde">${ico('ensalada')}</span>
 <span class="celda-t"><b>${esc(a.nombre)}</b><small>${fmtNum(a.kcal)} kcal/100 g · ración ${a.porcion || 100} g</small></span>
 <span class="chev">＋</span></button>`).join('') || '<p class="tenue">Sin resultados.</p>'}</div>
    ${todos.length > lista.length ? `<p class="tenue centro">Mostrando ${lista.length} de ${todos.length} alimentos: busca por nombre para afinar.</p>` : ''}`);
}

function planAddReceta(fecha, comida) {
 const q = (ui.planBusca || '').trim().toLowerCase();
 const todas = todasRecetas().filter(r => !q
 || String(r.nombre).toLowerCase().includes(q)
 || (r.ingredientes || []).some(i => String(i.nombre || '').toLowerCase().includes(q)))
 .filter(r => !(r.comidas || []).length || r.comidas.includes(comida));
 const lista = todas.slice(0, 80);
 modal(`<h2>${icoDe(COMIDAS[comida].icono)} Añadir receta</h2>
    <form id="formPlanBuscar" data-f="${fecha}" data-c="${comida}" class="plan-select">
      <label class="campo">Buscar<input name="q" value="${esc(ui.planBusca || '')}" placeholder="Nombre o ingrediente"></label>
      <button class="btn sec" type="submit">Buscar</button>
    </form>
    <div class="celdas">${lista.map(r => {
      const t = recetaMacros(r);
      return `<button class="celda" data-a="planPonerReceta" data-f="${fecha}" data-c="${comida}" data-id="${esc(r.id)}">
 ${r.imagen ? `<img class="mini-producto" src="${esc(r.imagen)}" alt="" loading="lazy">` : `<span class="ic naranja">${icoDe(r.icono || 'comida')}</span>`}
 <span class="celda-t"><b>${esc(r.nombre)}</b><small>${fmtNum(t.kcal)} kcal · ${Math.round(t.prot)} g proteína · ${recetaEstado(r)}</small></span>
 <span class="chev">＋</span></button>`;
    }).join('') || '<p class="tenue">No hay recetas para esta comida con ese filtro.</p>'}</div>
    ${todas.length > lista.length ? `<p class="tenue centro">Mostrando ${lista.length} de ${todas.length} recetas: busca por nombre o ingrediente para afinar.</p>` : ''}`);
}

function planEditar(fecha, comida, entradaId) {
 const entrada = diaDelPlan(estado.planComidas, fecha).comidas[comida]
 .find(e => e.entradaId === entradaId);
 if (!entrada) return;
 const esAli = entrada.tipo === 'alimento';
 modal(`<h2>${ico('bascula')} ${esc(entrada.nombre)}</h2>
    <form id="formPlanEditar" data-f="${fecha}" data-c="${comida}" data-e="${entradaId}" data-tipo="${entrada.tipo}">
      ${esAli
        ? `<label class="campo">Gramos<input type="number" name="gramos" min="1" max="5000" step="1" value="${Number(entrada.gramos) || 100}" required></label>`
        : `<label class="campo">Raciones<input type="number" name="racion" min="0.25" max="24" step="0.25" value="${Number(entrada.racion) || 1}" required></label>
 <p class="tenue">1 ración es una ración real de la receta (${Math.max(1, Number(entrada.racionesReceta) || 1)} en total). Los gramos siguientes son los de la receta completa; ajusta las raciones para cambiar el consumo.</p>
 <h3>Ingredientes de la receta completa (gramos)</h3>
 ${(entrada.ingredientes || []).map((i, idx) => `<label class="campo">${esc(i.nombre || i.id)}
 <input type="number" name="g${idx}" min="1" max="5000" step="1" value="${Number(i.gramos) || 1}" required></label>`).join('')}`}
      <div class="botones">
        <button class="btn sec" type="button" data-a="planEscalar" data-factor="0.75">−25 %</button>
        <button class="btn sec" type="button" data-a="planEscalar" data-factor="1.25">+25 %</button>
      </div>
      <div class="botones"><button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
        <button class="btn" type="submit">Guardar cantidades</button></div>
    </form>`);
}

function planElegirDestino(id, tipo) {
 const receta = recetaPorId(id);
 const raciones = receta ? racionesElegidas(receta) : 1;
 modal(`<h2>${ico('calendario')} Añadir al planificador</h2>
    <form id="formPlanDestino" data-id="${esc(id)}" data-tipo="${tipo}" class="plan-select">
      <label class="campo">Fecha<input type="date" name="fecha" value="${ui.planFecha || diaNutri()}" required></label>
      <label class="campo">Comida<select name="comida">${COMIDA_KEYS.map(c =>
        `<option value="${c}" ${c === 'cena' ? 'selected' : ''}>${COMIDAS[c].nombre}</option>`).join('')}</select></label>
      ${tipo === 'receta' ? `<label class="campo">Raciones<input type="number" name="raciones" min="0.25" max="24" step="0.25" inputmode="decimal" value="${fmtDec(raciones)}" required></label>` : ''}
      <div class="botones" style="width:100%"><button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
        <button class="btn" type="submit">Añadir al plan</button></div>
    </form>`);
}

function planCopiarModal(fecha, comida, tipo) {
 modal(`<h2>⧉ Copiar ${tipo === 'dia' ? 'día' : COMIDAS[comida].nombre.toLowerCase()}</h2>
    <p class="tenue">Se copiarán las entradas a otra fecha sin borrar el original.</p>
    <form id="formPlanCopiar" data-f="${fecha}" data-c="${comida || ''}" data-tipo="${tipo}" class="plan-select">
      <label class="campo">Fecha destino<input type="date" name="fecha" value="${fecha}" required></label>
      ${tipo === 'comida' ? `<label class="campo">Comida destino<select name="comida">${COMIDA_KEYS.map(c =>
        `<option value="${c}" ${c === comida ? 'selected' : ''}>${COMIDAS[c].nombre}</option>`).join('')}</select></label>` : ''}
      <div class="botones" style="width:100%"><button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
        <button class="btn" type="submit">Copiar</button></div>
    </form>`);
}

function planConfirmarDiario(fecha, comida) {
 const dia = diaDelPlan(estado.planComidas, fecha);
 const pendientes = (dia.comidas[comida] || []).filter(e => !e.pasadoAlDiario);
 if (!pendientes.length) { toast('No hay nada pendiente en esta comida.'); return; }
 modal(`<h2>${ico('hecho')} Pasar al diario</h2>
    <p class="tenue">Se añadirán ${pendientes.length} entradas al ${esc(fmtFecha(fecha))} en ${COMIDAS[comida].nombre.toLowerCase()}. Si ya están en el diario no se duplicarán.</p>
    ${pendientes.map(e => `<div class="plan-entrada"><div class="pe-t"><b>${esc(e.nombre)}</b>
 <small>${e.tipo === 'alimento' ? `${e.gramos} g` : `${fmtDec(e.racion || 1)} ración(es)`}</small></div>
 <div class="pe-m">${fmtNum(macrosEntrada(e).kcal)} kcal</div></div>`).join('')}
    <div class="botones"><button class="btn sec" data-a="cerrar">Cancelar</button>
      <button class="btn" data-a="planPasarConfirm" data-f="${fecha}" data-c="${comida}">Confirmar</button></div>`);
}

function planPedirCoach() {
 const fecha = ui.planFecha || diaNutri();
 const metas = metasNutricion() || {};
 const m = macrosDiaPlan(diaDelPlan(estado.planComidas, fecha));
 const objetivoTxt = metas.kcal != null
 ? `Objetivo: ${fmtNum(metas.kcal)} kcal y ${Math.round(metas.protG)} g de proteína.`
 : 'Todavía no tengo objetivo calculado porque faltan datos de mi perfil: no inventes unas kcal para mí.';
 const q = `Propón opciones reales para completar mi plan del ${fecha}. ${objetivoTxt} Ya tengo planificadas ${fmtNum(m.kcal)} kcal y ${Math.round(m.prot)} g de proteína. Usa solo mis recetas y alimentos disponibles y mis preferencias. Quiero revisar las propuestas antes de añadirlas al plan.`;
 ui.planPregunta = q;
 // Fase H: las propuestas llegan en la hoja en contexto, sin sacar a
 // Daniel del planificador (antes navegaba a tu entrenador nutricional).
 abrirCoachHoja();
 coachEnviar(q);
}

// Navegación principal de Recetas: seis categorías reales visibles al entrar.
const RECETA_CATEGORIAS = [
 { id: 'desayunos', nombre: 'DESAYUNOS', titulo: 'Desayunos', icono: '', comidas: ['desayuno'], cats: ['desayunos'] },
 { id: 'comidas', nombre: 'COMIDAS', titulo: 'Comidas', icono: '', comidas: ['comida'], cats: ['comidas'] },
 { id: 'meriendas', nombre: 'SNACKS', titulo: 'Snacks', icono: '', comidas: ['snack'], cats: ['meriendas', 'snacks'] },
 { id: 'antes de entrenar', nombre: 'PREENTRENO', titulo: 'Antes de entrenar', icono: '', cats: ['antes de entrenar'] },
 { id: 'después de entrenar', nombre: 'POSTENTRENO', titulo: 'Después de entrenar', icono: '', cats: ['después de entrenar'] },
 { id: 'cenas', nombre: 'CENAS', titulo: 'Cenas', icono: '', comidas: ['cena'], cats: ['cenas'] },
];
const normBuscar = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const categoriaRecetaPorId = id => RECETA_CATEGORIAS.find(c => c.id === id) || null;

function recetaEnCategoria(r, id) {
 const cat = categoriaRecetaPorId(id);
 if (!cat) return true;
 const comidas = (r?.comidas || []).map(normBuscar);
 const cats = (r?.categorias || []).map(normBuscar);
 return (cat.comidas || []).some(c => comidas.includes(normBuscar(c)))
 || (cat.cats || []).some(c => cats.includes(normBuscar(c)));
}

function textoIngredientesReceta(r) {
 const partes = [];
 for (const i of (r?.ingredientes || [])) {
 const a = i?.id ? alimentoPorId(i.id) : null;
 partes.push(i?.nombre, i?.id, a?.nombre, a?.cat, a ? CATEGORIAS_ALIMENTO[a.cat] : '');
 }
 return normBuscar(partes.filter(Boolean).join(' '));
}

function textoBusquedaReceta(r) {
 return normBuscar([
 r?.nombre, r?.descripcion, r?.nota, r?.fuente?.nombre,
 ...(r?.categorias || []), ...(r?.pasos || []), textoIngredientesReceta(r),
 ].filter(Boolean).join(' '));
}

function recetaFiltrosActivos() {
 const out = [];
 if (ui.recetaBusca) out.push(`Buscar: ${ui.recetaBusca}`);
 if (ui.recetaSoloFavoritas) out.push('Favoritas');
 if (ui.recetaSoloPropias) out.push('Mis recetas');
 if (ui.recetaTipo) out.push(COMIDAS[ui.recetaTipo]?.nombre || ui.recetaTipo);
 if (ui.recetaCategoria) out.push(`Categoría: ${ui.recetaCategoria}`);
 if (ui.recetaIng) out.push(`Ingrediente: ${ui.recetaIng}`);
 if (ui.recetaKcalMax) out.push(`≤ ${ui.recetaKcalMax} kcal`);
 if (ui.recetaProtMin) out.push(`≥ ${ui.recetaProtMin} g proteína`);
 if (ui.recetaTiempoMax) out.push(`≤ ${ui.recetaTiempoMax} min`);
 const rapidos = { calculadas: 'Calculadas', proteicas: 'Altas en proteína', rapidas: 'Rápidas ≤ 20 min', adelantadas: 'Preparables antes' };
 if (ui.recetaFiltro) out.push(rápidos[ui.recetaFiltro] || ui.recetaFiltro);
 for (const f of FILTROS_DIETA) if ((ui.recetaDietas || []).includes(f.clave)) out.push(f.nombre);
 return out;
}

function resumenFiltrosHTML(lista) {
 const activos = recetaFiltrosActivos();
 const cat = categoriaRecetaPorId(ui.recetaCategoriaActual);
 return `<b>${activos.length ? activos.map(a => esc(a)).join(' · ') : 'Sin filtros activos'}</b>
    <span>${lista.length} receta${lista.length === 1 ? '' : 's'}${cat ? ` en ${esc(cat.titulo)}` : ''}</span>`;
}

function recetasFiltradas() {
 const q = normBuscar(ui.recetaBusca);
 const ing = normBuscar(ui.recetaIng);
 const kcalMax = Number(ui.recetaKcalMax);
 const protMin = Number(ui.recetaProtMin);
 const tiempoMax = Number(ui.recetaTiempoMax);
 let lista = todasRecetas();
 if (ui.recetaSoloFavoritas) lista = lista.filter(r => recetaEsFavorita(r.id));
 if (ui.recetaSoloPropias) lista = lista.filter(r => recetaEsPropia(r.id));
 if (ui.recetaCategoriaActual) lista = lista.filter(r => recetaEnCategoria(r, ui.recetaCategoriaActual));
 if (ui.recetaTipo) lista = lista.filter(r => (r.comidas || []).includes(ui.recetaTipo));
 if (ui.recetaCategoria) {
 const cat = normBuscar(ui.recetaCategoria);
 lista = lista.filter(r => (r.categorias || []).some(c => normBuscar(c).includes(cat))
 || (r.comidas || []).some(c => normBuscar(COMIDAS[c]?.nombre || '').includes(cat)));
 }
 if (q) lista = lista.filter(r => textoBusquedaReceta(r).includes(q));
 if (ing) lista = lista.filter(r => textoIngredientesReceta(r).includes(ing));
 if (Number.isFinite(kcalMax) && kcalMax > 0) lista = lista.filter(r => recetaMacros(r).kcal <= kcalMax);
 if (Number.isFinite(protMin) && protMin > 0) lista = lista.filter(r => recetaMacros(r).prot >= protMin);
 if (Number.isFinite(tiempoMax) && tiempoMax > 0) lista = lista.filter(r => {
 const t = (Number(r.tiempoPrep) || 0) + (Number(r.tiempoCoccion) || 0);
 return t > 0 && t <= tiempoMax;
 });
 if (ui.recetaFiltro === 'calculadas') lista = lista.filter(r => recetaEstado(r) === 'calculado');
 if (ui.recetaFiltro === 'proteicas') lista = lista.filter(r => recetaMacros(r).prot >= 25);
 if (ui.recetaFiltro === 'rapidas') lista = lista.filter(r => {
 const t = (Number(r.tiempoPrep) || 0) + (Number(r.tiempoCoccion) || 0);
 return t > 0 && t <= 20;
 });
 if (ui.recetaFiltro === 'adelantadas') lista = lista.filter(r => (r.categorias || []).some(c => /prep|anticip|make/i.test(String(c))));
 // Los filtros dietéticos se aplican con AND: solo pasan las recetas cuyas
 // clasificaciones implicadas están verificadas. Lo desconocido nunca es «apta».
 for (const { clave } of FILTROS_DIETA) {
 if ((ui.recetaDietas || []).includes(clave)) lista = lista.filter(r => recetaCumpleDieta(r, clave));
 }
 return lista;
}

function recetaCardHTML(r) {
 const estado = recetaEstado(r);
 const t = recetaMacros(r);
 const dietas = FILTROS_DIETA.filter(f => recetaCumpleDieta(r, f.clave));
 // Celda densa (2.58): miniatura cuadrada pequeña o icono, nombre y una
 // línea de macros por ración. La foto grande y el detalle viven en la
 // ficha (un toque); favorita y editar siguen en la celda.
 return `<div class="tarjeta receta-card">
    <a class="receta-titulo" href="#nutricion/receta/${encodeURIComponent(r.id)}">
      ${r.imagen
        ? `<img class="receta-mini" src="${esc(r.imagen)}" alt="" loading="lazy" decoding="async">`
        : `<span class="ic naranja receta-mini-ic" aria-hidden="true">${icoDe(r.icono || 'comida')}</span>`}
      <span class="celda-t"><b>${esc(r.nombre)}</b>
        <small>${fmtNum(t.kcal)} kcal · ${Math.round(t.prot)} g P · ${Math.round(t.carbs)} g C · ${Math.round(t.grasa)} g G por ración${(r.comidas || []).length ? ` · ${(r.comidas || []).map(c => COMIDAS[c]?.nombre).filter(Boolean).join(' · ')}` : ''}</small>
        ${dietas.length ? `<span class="receta-dietas">${dietas.map(f => `<span class="dieta-badge verificada" title="Verificada: ${esc(f.nombre.toLowerCase())}">${icoDe(f.icono)} ${f.nombre}</span>`).join('')}</span>` : ''}
      </span>
      <span class="receta-estado ${estado}" title="${estadoRecetaTexto(estado).titulo}">${estado}</span>
    </a>
    <span class="receta-acciones"><button class="icono peq" data-a="recetaFav" data-id="${esc(r.id)}" title="Favorita" aria-label="Favorita">${ico('estrella', recetaEsFavorita(r.id) ? '' : 'ico-vacio')}</button>
      ${recetaEsPropia(r.id) ? `<a class="enlace" href="#nutricion/receta/${encodeURIComponent(r.id)}/editar">Editar</a>` : ''}</span>
  </div>`;
}

function recetasResultadosHTML(lista) {
 const v = ventanaVerMas(lista, ui.recetasVisibles, PASO_VER_MAS.recetas);
 return `<div class="receta-grid">${v.mostradas.map(recetaCardHTML).join('')
    || vacioMsg('buscar', 'Sin recetas', 'Prueba con otra búsqueda, cambia de categoría o limpia los filtros.')}</div>
    ${htmlVerMas({ ...v, paso: PASO_VER_MAS.recetas, accion: 'recetasVerMas', sustantivo: ' recetas' })}`;
}

function botonFiltrosHTML() {
 const n = recetaFiltrosActivos().length;
 return `<button class="btn sec peq receta-boton-filtros" data-a="recetaPanelAbrir" aria-label="Abrir filtros" title="Abrir filtros">${ico('ajustes')} Filtros${n ? ` <span id="recetaFiltrosNumero" class="receta-filtros-num">${n}</span>` : ''}</button>`;
}

function buscadorRecetasHTML() {
 return `<label class="campo receta-buscar-principal">
    <span>${ico('buscar')} Buscar por nombre, ingrediente, tipo de alimento o descripción</span>
    <input type="search" id="recetaBuscar" data-a="recetaBuscar" value="${esc(ui.recetaBusca || '')}" placeholder="pollo, arroz, tomate…" autocomplete="off">
  </label>`;
}

function recetaPanelFiltrosHTML() {
 const cats = [...new Set(todasRecetas().flatMap(r => r.categorias || []))]
 .filter(c => !/^[A-Z]{2}$/.test(String(c)))
 .sort((a, b) => String(a).localeCompare(String(b), 'es')).slice(0, 60);
 return `
    <div class="receta-filtros-fondo" data-a="recetaPanelCerrar" aria-hidden="true"></div>
    <aside class="receta-filtros-panel" role="dialog" aria-label="Filtros de recetas" aria-hidden="true">
      <div class="fila"><h2>${ico('ajustes')} Filtros</h2><button class="icono peq" data-a="recetaPanelCerrar" aria-label="Cerrar filtros">✕</button></div>
      <p class="tenue">Se aplican al escribir o al pulsar una opción. No hace falta guardar.</p>
      <h3>Dieta verificada</h3>
      <div class="receta-filtros dieta" role="group" aria-label="Filtros dietéticos">
        ${FILTROS_DIETA.map(f => {
          const on = (ui.recetaDietas || []).includes(f.clave);
          return `<button type="button" class="chip ${on ? 'on' : ''}" data-a="recetaDieta" data-v="${f.clave}" aria-pressed="${on}" title="Mostrar solo recetas verificadas como ${esc(f.nombre.toLowerCase())}">${icoDe(f.icono)} ${f.nombre}</button>`;
        }).join('')}
      </div>
      <h3>Comida y categoría</h3>
      <label class="campo">Tipo de comida<select data-a="recetaCampo" data-c="tipo"><option value="">Todas</option>${COMIDA_KEYS.map(c =>
        `<option value="${c}" ${ui.recetaTipo === c ? 'selected' : ''}>${COMIDAS[c].nombre}</option>`).join('')}</select></label>
      <label class="campo">Categoría avanzada<select data-a="recetaCampo" data-c="cat"><option value="">Todas</option>${cats.map(c =>
        `<option value="${esc(c)}" ${ui.recetaCategoria === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
      <h3>Ingredientes y valores</h3>
      <label class="campo">Ingrediente<input data-a="recetaCampo" data-c="ing" value="${esc(ui.recetaIng || '')}" placeholder="tomate, pollo…"></label>
      <label class="campo">Calorías máx.<input data-a="recetaCampo" data-c="kcal" type="number" min="0" max="5000" step="10" inputmode="numeric" value="${esc(ui.recetaKcalMax || '')}" placeholder="500"></label>
      <label class="campo">Proteínas mín. (g)<input data-a="recetaCampo" data-c="prot" type="number" min="0" max="200" step="1" inputmode="numeric" value="${esc(ui.recetaProtMin || '')}" placeholder="25"></label>
      <label class="campo">Tiempo máx. (min)<input data-a="recetaCampo" data-c="tiempo" type="number" min="0" max="600" step="5" inputmode="numeric" value="${esc(ui.recetaTiempoMax || '')}" placeholder="30"></label>
      <h3>Más opciones</h3>
      <div class="receta-filtros">
        ${[['', 'Todas'], ['calculadas', 'Calculadas'], ['proteicas', 'Altas en proteína'], ['rapidas', 'Rápidas ≤ 20 min'], ['adelantadas', 'Preparables antes']]
          .map(([v, t]) => `<button class="chip ${ui.recetaFiltro === v ? 'on' : ''}" data-a="recetaFiltro" data-v="${v}">${t}</button>`).join('')}
        <button class="chip ${ui.recetaSoloFavoritas ? 'on' : ''}" data-a="recetaFavFiltro">${ico('estrella')} Favoritas</button>
        <button class="chip ${ui.recetaSoloPropias ? 'on' : ''}" data-a="recetaPropiasFiltro">${ico('lapiz')} Mis recetas</button>
      </div>
      <div class="botones">
        <button class="btn sec" data-a="recetaLimpiarFiltros">Limpiar filtros</button>
        <button class="btn" data-a="recetaPanelCerrar">Cerrar panel</button>
      </div>
    </aside>`;
}

const AVISO_RECETAS = '<p class="tenue aviso-recetas">Nutrientes principales <b>por ración</b>.</p>';

function recetasInicioHTML() {
 const todas = todasRecetas();
 const lista = recetasFiltradas();
 const hayResultados = Boolean(ui.recetaBusca || recetaFiltrosActivos().length);
 return `
    ${segmentosNutre('recetas')}
    <div class="tarjeta receta-portada">
      <div class="fila">
        <div><h2>¿Qué vas a cocinar?</h2><p class="tenue">Elige una categoría para ver sus recetas. ${todas.length} recetas disponibles.</p></div>
        <div class="botones">${botonFiltrosHTML()}<a class="btn peq" href="#nutricion/recetas/nueva">＋ Nueva receta</a></div>
      </div>
      ${buscadorRecetasHTML()}
      <p class="receta-filtros-activos" id="recetaResumenFiltros" aria-live="polite">${resumenFiltrosHTML(lista)}</p>
    </div>
    <div class="receta-cats-grid">${RECETA_CATEGORIAS.map(c => {
      const n = todas.filter(r => recetaEnCategoria(r, c.id)).length;
      return `<button class="receta-cat-card" data-a="recetaCategoriaIr" data-v="${c.id}" aria-label="Abrir ${esc(c.titulo)}">
 <span class="receta-cat-icono">${icoDe(c.icono)}</span><b>${c.nombre}</b><small>${n} coincidencia${n === 1 ? '' : 's'}</small>
 </button>`;
    }).join('')}</div>
    <p class="tenue centro aviso-contadores-recetas">${todas.length} recetas únicas. Una receta puede aparecer en varias categorías; las tarjetas suman ${RECETA_CATEGORIAS.reduce((t, c) => t + todas.filter(r => recetaEnCategoria(r, c.id)).length, 0)} asignaciones</p>
    <div id="recetaResultados">${hayResultados ? recetasResultadosHTML(lista) : ''}</div>
    ${AVISO_RECETAS}`;
}

function recetasCategoriaHTML(cat) {
 const lista = recetasFiltradas();
 return `
    ${segmentosNutre('recetas')}
    <div class="tarjeta receta-portada">
      <div class="fila">
        <button class="btn sec peq" data-a="recetaCategoriaIr" data-v="">‹ Todas las categorías</button>
        <h2 class="receta-cat-activa">${icoDe(cat.icono)} ${esc(cat.titulo)}</h2>
        <div class="botones">${botonFiltrosHTML()}<a class="btn peq" href="#nutricion/recetas/nueva">＋ Nueva receta</a></div>
      </div>
      <div class="chips receta-cambiar-cat" role="group" aria-label="Cambiar de categoría">${RECETA_CATEGORIAS.map(c =>
        `<button class="chip ${c.id === cat.id ? 'on' : ''}" data-a="recetaCategoriaIr" data-v="${c.id}">${icoDe(c.icono)} ${esc(c.titulo)}</button>`).join('')}</div>
      ${buscadorRecetasHTML()}
      <p class="receta-filtros-activos" id="recetaResumenFiltros" aria-live="polite">${resumenFiltrosHTML(lista)}</p>
    </div>
    <div id="recetaResultados">${recetasResultadosHTML(lista)}</div>
    ${AVISO_RECETAS}`;
}

function nutricionRecetas() {
 const cat = categoriaRecetaPorId(ui.recetaCategoriaActual);
 return pagina({
 titulo: 'Recetas',
 sub: cat ? `${cat.titulo}` : 'Elige una categoría o busca en toda la biblioteca',
 cuerpo: `${cat ? recetasCategoriaHTML(cat) : recetasInicioHTML()}${recetaPanelFiltrosHTML()}`,
 });
}

function actualizarResultadosRecetas(reiniciar = false) {
 if (reiniciar) ui.recetasVisibles = PASO_VER_MAS.recetas;
 const cont = $('#recetaResultados');
 if (!cont) return;
 const lista = recetasFiltradas();
 const enInicio = !categoriaRecetaPorId(ui.recetaCategoriaActual);
 cont.innerHTML = (enInicio && !ui.recetaBusca && !recetaFiltrosActivos().length) ? '' : recetasResultadosHTML(lista);
 const resumen = $('#recetaResumenFiltros');
 if (resumen) resumen.innerHTML = resumenFiltrosHTML(lista);
 const abrir = $('.receta-boton-filtros');
 if (abrir) {
 abrir.innerHTML = `${ico('ajustes')} Filtros${recetaFiltrosActivos().length ? ` <span class="receta-filtros-num">${recetaFiltrosActivos().length}</span>` : ''}`;
 }
 const dietaChips = document.querySelectorAll('[data-a="recetaDieta"]');
 dietaChips.forEach(chip => {
 const on = (ui.recetaDietas || []).includes(chip.dataset.v);
 chip.classList.toggle('on', on);
 chip.setAttribute('aria-pressed', on ? 'true' : 'false');
 });
 const opcionesChips = document.querySelectorAll('[data-a="recetaFiltro"], [data-a="recetaFavFiltro"], [data-a="recetaPropiasFiltro"]');
 opcionesChips.forEach(chip => {
 const a = chip.dataset.a;
 const on = a === 'recetaFiltro' ? (chip.dataset.v || '') === (ui.recetaFiltro || '')
 : a === 'recetaFavFiltro' ? Boolean(ui.recetaSoloFavoritas) : Boolean(ui.recetaSoloPropias);
 chip.classList.toggle('on', on);
 });
 const catChips = document.querySelectorAll('.receta-cambiar-cat [data-a="recetaCategoriaIr"]');
 catChips.forEach(chip => chip.classList.toggle('on', chip.dataset.v === ui.recetaCategoriaActual));
}

function actualizarCampoReceta(input) {
 switch (input.dataset.c) {
 case 'tipo': ui.recetaTipo = input.value; break;
 case 'cat': ui.recetaCategoria = input.value; break;
 case 'ing': ui.recetaIng = input.value; break;
 case 'kcal': ui.recetaKcalMax = input.value; break;
 case 'prot': ui.recetaProtMin = input.value; break;
 case 'tiempo': ui.recetaTiempoMax = input.value; break;
 }
 actualizarResultadosRecetas(true);
}

// Descripción de la ficha sin repetir el título ni la preparación:
// 210 recetas importadas traen «Nombre. Preparación: …» y eso ya se
// lee en el título y en la lista de pasos. Solo se limpia al mostrar;
// el dato guardado no se toca.
function descripcionFichaReceta(r) {
 let d = String(r?.descripcion || '').trim();
 const nombre = String(r?.nombre || '').trim();
 if (nombre && d.toLowerCase().startsWith(nombre.toLowerCase())) {
 d = d.slice(nombre.length).replace(/^[\s.:;·-]+/, '').trim();
 }
 if ((r?.pasos || []).length) {
 const i = d.search(/preparaci[oó]n\s*:/i);
 if (i >= 0) d = d.slice(0, i).trim();
 }
 return d.toLowerCase() === nombre.toLowerCase() ? '' : d;
}

function nutricionReceta(id) {
 const r = recetaPorId(id);
 if (!r) return null;
 const estado = recetaEstado(r);
 const aviso = estadoRecetaTexto(estado);
 const elegidas = racionesElegidas(r);
 const res = resumenRecetaPorRacion(r, elegidas);
 const propia = recetaEsPropia(r.id);
 cargarCatalogosRecetaSiFaltan(r);
 const minutos = (Number(r.tiempoPrep) || 0) + (Number(r.tiempoCoccion) || 0);
 return pagina({
 titulo: 'Receta', padre: 'nutricion/recetas',
 sub: (r.comidas || []).map(c => COMIDAS[c]?.nombre).filter(Boolean).join(' · '),
 extra: `<button class="icono" data-a="recetaFav" data-id="${esc(r.id)}" title="Favorita">${ico('estrella', recetaEsFavorita(r.id) ? '' : 'ico-vacio')}</button>`,
 cuerpo: `
      ${segmentosNutre('recetas')}
      <div class="tarjeta receta-ficha">
        ${r.imagen ? `<img class="receta-foto" src="${esc(r.imagen)}" alt="" loading="lazy" decoding="async">` : ''}
        <div class="fila receta-ficha-cab"><h2>${icoDe(r.icono || 'comida')} ${esc(r.nombre)}</h2><span class="receta-estado ${estado}" title="${esc(aviso.titulo)}">${estado}</span></div>
        ${descripcionFichaReceta(r) ? `<p class="receta-descripcion">${esc(descripcionFichaReceta(r))}</p>` : ''}
        ${(r.objetivos || []).length ? `<p class="tenue">Objetivos orientativos: ${esc(r.objetivos.join(', '))}${r.momentoEntrenamiento && r.momentoEntrenamiento !== 'indiferente' ? ` · Momento: ${esc(r.momentoEntrenamiento === 'pre' ? 'antes de entrenar' : 'después de entrenar')}` : ''}</p>` : ''}
        <div class="chips receta-cats">${categoriasFicha(r).map(c => `<span class="chip on">${esc(c)}</span>`).join('')}</div>
        <div class="receta-dietas ficha" id="recetaDietasFicha" aria-label="Clasificación dietética">
          ${FILTROS_DIETA.map(f => {
            const estadoDieta = r.dieta?.[f.clave]?.estado || 'desconocida';
            const motivo = r.dieta?.[f.clave]?.motivo || 'Sin datos suficientes';
            return `<span class="dieta-badge ${estadoDieta}" title="${esc(f.nombre + ': ' + etiquetaDieta(estadoDieta) + ' — ' + motivo)}">${icoDe(f.icono)} ${f.nombre}: <b>${etiquetaDieta(estadoDieta)}</b></span>`;
          }).join('')}
        </div>
        <div class="receta-raciones">
          <span><b>Raciones</b> <small class="tenue">(la receta original da ${racionesFicha(r)})</small></span>
          <span class="contador-raciones">
            <button class="icono peq" type="button" data-a="recetaRacion" data-id="${esc(r.id)}" data-d="-1" aria-label="Quitar una ración">−</button>
            <form id="formRecetaRaciones" data-id="${esc(r.id)}">
              <input id="recetaRacionesInput" name="raciones" type="number" min="0.25" max="24" step="0.25" inputmode="decimal" value="${fmtDec(elegidas)}" aria-label="Número de raciones">
            </form>
            <button class="icono peq" type="button" data-a="recetaRacion" data-id="${esc(r.id)}" data-d="1" aria-label="Añadir una ración">＋</button>
          </span>
        </div>
        ${avisoSinResolverHTML(r)}
        <div class="receta-macros"><span>${fmtNum(res.total.kcal)} kcal</span><span>${Math.round(res.total.prot)} g proteína</span><span>${Math.round(res.total.carbs)} g hidratos</span><span>${Math.round(res.total.grasa)} g grasas</span><span>${Math.round(res.total.fibra)} g fibra</span></div>
        <p class="tenue" id="recetaRacionesTotal">Cantidades para ${fmtDec(elegidas)} ración(es). ${minutos ? ` ${minutos} min (${Number(r.tiempoPrep) || 0} de preparación + ${Number(r.tiempoCoccion) || 0} de cocción).` : ''}.</p>
        <p class="tenue">${(r.alergenos || []).length ? `Alérgenos declarados: ${esc(r.alergenos.join(', '))}` : 'Alérgenos: no declarados por la fuente.'}</p>
        <h2>${ico('recibo')} Ingredientes <small class="tenue">para ${fmtDec(elegidas)} ración(es)</small></h2>
        <div class="receta-ing" id="recetaIngredientes">${res.items.map((i, idx) => {
          const orig = (r.ingredientes || [])[idx] || {};
          const factor = elegidas / Math.max(1, Number(r.raciones) || 1);
          const cantOrig = Number(orig.cantidadOriginal);
          const unidad = String(orig.unidadOriginal || '').trim();
          const textoOrig = unidad && Number.isFinite(cantOrig) && cantOrig > 0
            ? `${fmtDec(cantOrig * factor)} ${esc(unidad)} ≈ ` : '';
          const conv = orig.conversion === 'estimada' ? ' · conversión estimada' : '';
          return `<span>${esc(orig.nombre || i.alimento?.nombre || 'Ingrediente')}</span><small>${textoOrig}${fmtDec(i.gramos)} g · ${i.alimento ? `${fmtNum(i.macros?.kcal || 0)} kcal` : 'sin datos todavía'}${conv}</small>`;
        }).join('') || '<span class="tenue">Sin ingredientes declarados.</span>'}</div>
        <h2>${ico('cocina')} Preparación</h2>
        <ol class="pasos">${(r.pasos || []).map(p => `<li>${esc(p)}</li>`).join('') || '<li>Sin pasos declarados por la fuente.</li>'}</ol>
      </div>
      <div class="tarjeta">
        <h2>Usar esta receta</h2>
        <p class="tenue">Se añadirán ${fmtDec(elegidas)} ración(es) de ${esc(r.nombre)}.</p>
        <div class="botones">
          <button class="btn sec" data-a="planRecetaAnadir" data-id="${esc(r.id)}" data-raciones="${elegidas}">${ico('calendario')} Añadir al planificador</button>
          <button class="btn sec" data-a="recetaDuplicar" data-id="${esc(r.id)}">⧉ Duplicar como propia</button>
          ${propia ? `<a class="btn sec" href="#nutricion/receta/${encodeURIComponent(r.id)}/editar">${ico('lapiz')} Editar</a>
 <button class="btn sec" data-a="recetaEliminar" data-id="${esc(r.id)}">${ico('papelera')} Eliminar</button>` : ''}
        </div>
        <h2>Añadir a mi diario</h2>
        <div class="botones">${(r.comidas || []).map(c => `<button class="btn sec" data-a="recetaA" data-receta="${esc(r.id)}" data-comida="${c}" data-raciones="${elegidas}">＋ ${icoDe(COMIDAS[c].icono)} ${COMIDAS[c].nombre}</button>`).join('')
          || '<button class="btn sec" data-a="recetaA" data-receta="' + esc(r.id) + '" data-comida="comida" data-raciones="' + elegidas + '">＋ ' + ico('comida') + ' Comida</button>'}</div>
      </div>
      ${propia ? '' : '<p class="tenue centro">Las recetas compartidas nunca se modifican: duplícalas como propias para editar una copia solo para tu cuenta.</p>'}
    `,
 });
}

// ---------------------------------------------------------------------
// Crear/editar receta: ingredientes con buscador, sin límite práctico
// (capturas de Daniel, 2026-12-31). Antes solo se pintaban 3 huecos
// con un select interminable sin buscador y el guardado cortaba a 12:
// una receta duplicada con más ingredientes los perdía al editarla.
// Ahora cada ingrediente es una fila (nombre, gramos editables y
// «Quitar» con texto), se añade desde el mismo buscador de registrar
// comida y el borrador se vuelca antes de abrir el buscador o de
// repintar, para no perder nada de lo escrito.
// ---------------------------------------------------------------------
const nombreIngredienteReceta = ing =>
  ing?.nombre || alimentoPorId(ing?.id)?.nombre || ing?.id || 'Ingrediente';
// Gramos con decimales: el azafrán de una paella son 0,1 g y
// redondear a entero lo hacía desaparecer al guardar.
const gramosReceta = v => Math.round((Number(v) || 0) * 100) / 100;

// Un ingrediente de supermercado solo resuelve cuando su catálogo está
// descargado. Se conserva con su nombre (nunca desaparece en silencio)
// y se intenta cargar el catálogo una vez por receta y sesión.
function ingredientesSinResolver(r) {
  return (r?.ingredientes || []).filter(i => i?.id && !alimentoPorId(i.id));
}
function cargarCatalogosRecetaSiFaltan(r) {
  if (!r?.id || !ingredientesSinResolver(r).length) return;
  ui.recetaCatalogoIntentado = ui.recetaCatalogoIntentado || {};
  if (ui.recetaCatalogoIntentado[r.id]) return;
  ui.recetaCatalogoIntentado[r.id] = true;
  const rutaAlPedir = ruta();
  Promise.allSettled([cargarCatalogosAlimentos(), cargarCatalogoSupermercados()])
    .then(() => { if (ruta() === rutaAlPedir) { volcarBorradorReceta(); render(); } });
}
const avisoSinResolverHTML = r => {
  const faltan = ingredientesSinResolver(r);
  if (!faltan.length) return '';
  return `<p class="aviso" role="status">Sin datos todavía de: ${faltan.map(i => esc(nombreIngredienteReceta(i))).join(', ')}. `
    + 'Se conserva en la receta con su nombre; sus calorías no se cuentan hasta que el catálogo de supermercado se descargue.</p>';
};

function filaIngredienteRecetaHTML(ing, idx) {
  const a = alimentoPorId(ing.id);
  const sinDatos = !a;
  return `<div class="form-ing">
    <div class="form-ing-nombre"><b>${esc(nombreIngredienteReceta(ing))}</b>${a?.marca ? ` <small class="tenue">(${esc(a.marca)})</small>` : ''}${sinDatos ? ' <small class="tenue">· sin datos todavía</small>' : ''}
      <input type="hidden" name="ingId" value="${esc(ing.id)}">
      <input type="hidden" name="ingNombre" value="${esc(ing.nombre || a?.nombre || ing.id)}">
    </div>
    <label class="campo">Gramos<input name="ingGramos" type="number" min="0" max="5000" step="any" inputmode="decimal" value="${Number(ing.gramos) || 0}" aria-label="Gramos de ${esc(nombreIngredienteReceta(ing))}"></label>
    <button class="btn sec peq" type="button" data-a="recetaQuitarIngrediente" data-i="${idx}" aria-label="Quitar ${esc(nombreIngredienteReceta(ing))}">${ico('papelera')} Quitar</button>
  </div>`;
}

// Vuelca el formulario a ui.recetaBorrador tal como está en pantalla
// (nombre, descripción, comidas, raciones, tiempos, pasos e
// ingredientes con sus gramos). Sin esto, abrir el buscador o
// repintar al añadir/quitar perdería lo escrito.
function volcarBorradorReceta() {
  const form = document.getElementById('formReceta');
  if (!form) return ui.recetaBorrador;
  const f = new FormData(form);
  const ids = f.getAll('ingId');
  const nombres = f.getAll('ingNombre');
  const gramos = f.getAll('ingGramos');
  ui.recetaBorrador = {
    id: form.dataset.id || '',
    nombre: String(f.get('nombre') || ''),
    descripcion: String(f.get('descripcion') || ''),
    comidas: f.getAll('comida').filter(c => COMIDAS[c]),
    raciones: Math.max(1, Number(f.get('raciones')) || 1),
    tiempoPrep: Math.max(0, Number(f.get('tiempoPrep')) || 0),
    tiempoCoccion: Math.max(0, Number(f.get('tiempoCoccion')) || 0),
    pasos: String(f.get('pasos') || '').split(/\r?\n/),
    ingredientes: ids.map((id, i) => ({
      id: String(id || '').trim(),
      nombre: String(nombres[i] || '').trim() || String(id || '').trim(),
      gramos: gramosReceta(gramos[i]),
    })).filter(i => i.id),
  };
  return ui.recetaBorrador;
}

// Lo elegido en el buscador entra como fila nueva con la ración
// habitual del alimento, editable en la propia fila.
function ponerIngredienteReceta(id) {
  const a = alimentoPorId(id);
  if (!a) return;
  const borrador = volcarBorradorReceta() || { ingredientes: [] };
  borrador.ingredientes = [...(borrador.ingredientes || []),
    { id: a.id, nombre: a.nombre, gramos: gramosReceta(a.porcion) || 100 }];
  ui.recetaBorrador = borrador;
  cerrarModal();
  render();
  const filas = document.querySelectorAll('#formReceta .form-ing');
  filas[filas.length - 1]?.scrollIntoView({ block: 'center' });
}

function nutricionRecetaForm(id = null) {
 const original = id ? recetaPorId(id) : null;
 if (id && !original) return null;
 const base = original && recetaEsPropia(original.id) ? original : null;
 // El borrador solo vale para la receta que se estaba creando o
 // editando: uno de otra receta no debe pisar este formulario.
 const borrador = ui.recetaBorrador
   && String(ui.recetaBorrador.id || '') === String(base?.id || '')
   ? ui.recetaBorrador : null;
 const r = borrador || base || {
 nombre: '', descripcion: '', comidas: ['comida'], ingredientes: [], pasos: [],
 raciones: 1, tiempoPrep: 10, tiempoCoccion: 20,
 };
 const ings = Array.isArray(r.ingredientes) ? r.ingredientes : [];
 cargarCatalogosRecetaSiFaltan({ id: base?.id || 'nueva', ingredientes: ings });
 return pagina({
 titulo: base ? 'Editar receta' : 'Nueva receta', padre: 'nutricion/recetas',
 sub: base ? 'Tus cambios no afectan a las recetas de otros usuarios' : 'Se guarda solo en tu cuenta',
 cuerpo: `
      ${segmentosNutre('recetas')}
      <div class="tarjeta"><form id="formReceta" data-id="${base ? esc(base.id) : ''}">
        <label class="campo">Nombre<input name="nombre" value="${esc(r.nombre)}" required maxlength="90"></label>
        <label class="campo">Descripción<textarea name="descripcion" rows="2">${esc(r.descripcion || '')}</textarea></label>
        <fieldset><legend>Comidas</legend><div class="chips">${COMIDA_KEYS.map(c =>
          `<label class="chip"><input type="checkbox" name="comida" value="${c}" ${(r.comidas || []).includes(c) ? 'checked' : ''}> ${icoDe(COMIDAS[c].icono)} ${COMIDAS[c].nombre}</label>`).join('')}</div></fieldset>
        <div class="fila">
          <label class="campo">Raciones<input name="raciones" type="number" min="1" max="20" value="${Number(r.raciones) || 1}"></label>
          <label class="campo">Preparación (min)<input name="tiempoPrep" type="number" min="0" value="${Number(r.tiempoPrep) || 0}"></label>
          <label class="campo">Cocción (min)<input name="tiempoCoccion" type="number" min="0" value="${Number(r.tiempoCoccion) || 0}"></label>
        </div>
        <h2>${ico('recibo')} Ingredientes${ings.length ? ` (${ings.length})` : ''}</h2>
        ${avisoSinResolverHTML({ ingredientes: ings })}
        ${ings.length ? ings.map((ing, idx) => filaIngredienteRecetaHTML(ing, idx)).join('')
          : '<p class="tenue">Todavía sin ingredientes. Añade el primero buscándolo por su nombre o su marca, como al registrar una comida.</p>'}
        <div class="botones"><button class="btn sec" type="button" data-a="recetaAnadirIngrediente">＋ Añadir ingrediente</button></div>
        <h2>${ico('cocina')} Preparación</h2>
        <label class="campo">Un paso por línea<textarea name="pasos" rows="6">${esc((r.pasos || []).join('\n'))}</textarea></label>
        <div class="botones"><a class="btn sec" href="#nutricion/recetas" data-a="recetaCancelar">Cancelar</a>
          <button class="btn" type="submit">Guardar receta</button></div>
      </form></div>
    `,
 });
}

function nutricionAgua() {
 const f = diaNutri();
 const { vasos, aguaMl, aguaMeta } = resumenDia(f);
 const objetivo = aguaMeta || 2500;
 const nVasos = Math.max(8, Math.ceil(objetivo / VASO_ML));
 const pct = Math.min(100, Math.round(aguaMl / objetivo * 100));
 return pagina({
 titulo: 'Hidratación', padre: 'nutricion', sub: 'Nutre · Más · Agua del día',
 cuerpo: `
      ${segmentosNutre('mas')}
      ${navegadorDiasNutri()}
      <div class="tarjeta">
        <div class="rosco-principal">
          ${roscoProgreso({ valor: aguaMl, meta: objetivo, tam: 104, grosor: 11,
            color: 'var(--acento2)', centro: (aguaMl / 1000).toFixed(2), sub: 'L',
            aria: `Agua: ${(aguaMl / 1000).toFixed(2)} de ${(objetivo / 1000).toFixed(1)} litros, ${pct} por ciento` })}
          <div class="rosco-principal-txt"><p class="kcal-etiqueta">${ico('gota')} Agua del día</p>
          <p class="tenue kcal-secundario">Objetivo ${(objetivo / 1000).toFixed(1)} L · ${pct} %${aguaMl > objetivo ? ` · +${((aguaMl - objetivo) / 1000).toFixed(2)} L sobre el objetivo` : ''}</p></div>
        </div>
        <div class="agua-vasos">${Array.from({ length: nVasos }, (_, i) => `<button class="vaso-btn ${i < vasos ? 'lleno' : ''}" data-a="vaso" data-n="${i + 1}" aria-label="Vaso ${i + 1} de ${nVasos}"></button>`).join('')}</div>
        <div class="botones">
          <button class="btn sec" data-a="aguaMenos" ${vasos ? '' : 'disabled'}>− Un vaso</button>
          <button class="btn" data-a="aguaMas">＋ Un vaso</button>
        </div>
        <p class="tenue">Cada vaso son ${VASO_ML} ml. Toca un vaso para marcar hasta ahí.</p>
      </div>
      <p class="tenue">La recomendación incluye el agua de los alimentos y sube los días de entrenamiento o con calor. Si tienes sed, bebe.</p>
    `,
 });
}

// Preguntas rápidas de tu entrenador nutricional. Se ocultan las ya formuladas en
// esta conversación, igual que en tu entrenador general.
const PREGUNTAS_NUTRI_COACH = [
 'Analiza mi día de hoy',
 'Analiza mi última semana',
 '¿Qué me falta para alcanzar mis proteínas?',
 '¿Qué podría cenar para completar mis objetivos?',
 '¿Estoy mejorando respecto al mes pasado?',
];

function nutricionIA() {
 const metas = metasNutricion();
 const consumo = macrosDia();
 const avisos = generarInsightsDantal(estado, metas || {}, consumo);
 const ctx = coachContexto();
 const detalle = ctx.nutricionDetalle;
 const integral = ctx.integral;
 const hoyReal = detalle.real.hoy;
 const motor = motorCoach();
 const chips = ui.coachChat.length ? [] : chipsCoachDisponibles([...PREGUNTAS_NUTRI_COACH, ...PREGUNTAS_INTEGRALES]).slice(0, 4);
 const sub = motor.tipo === 'clave' ? `IA conectada · ${esc(motor.nombre)}`
 : motor.tipo === 'servidor' ? 'IA de DanTal incluida · servidor seguro'
 : 'Respuestas con la respuesta sin conexión, también sin conexión';
 const dato = (valor, etiqueta) => `<span><b>${valor}</b><br>${etiqueta}</span>`;
 const datos = hoyReal.registrado
 ? `${dato(`${fmtNum(hoyReal.kcal)}`, `de ${metas ? fmtNum(metas.kcal) : '—'} kcal`)}
       ${dato(`${hoyReal.prot} g`, `de ${metas ? metas.protG : '—'} g proteína`)}
       ${dato(`${hoyReal.carbs} g`, `de ${metas ? metas.carbsG : '—'} g hidratos`)}
       ${dato(`${hoyReal.grasa} g`, `de ${metas ? metas.grasaG : '—'} g grasa`)}
       ${dato(`${hoyReal.fibra} g`, `de ${metas ? metas.fibraG : '—'} g fibra`)}`
 : `${dato('—', 'sin comidas registradas hoy')}${metas ? dato(`${fmtNum(metas.kcal)} kcal`, `meta estimada · ${metas.protG} g proteína`) : dato('—', 'sin objetivo calculado')}`;
 return pagina({
 titulo: 'Coach con IA nutricional', padre: 'nutricion', sinCoach: true, sub: `Nutre · Más · ${sub}`,
 cuerpo: `
      ${segmentosNutre('mas')}
      <div class="coach-nutri-cabecera">
        <h2>Tu coach de nutrición</h2>
        <p class="tenue">Te contesto con tus registros reales y tus metas estimadas. Un día sin anotaciones no es consumo cero.</p>
        <div class="coach-nutri-datos">${datos}</div>
      </div>
      ${avisoCoachOffline(motor)}
      ${ui.coachChat.length ? '' : periodoCoachHTML(integral) + faltantesCoachHTML(integral)}
      ${detalle.estimacion.sugerencias.length ? `<div class="tarjeta">
 <h2>${ico('buscar')} Lo que veo en tus datos</h2>
 ${detalle.estimacion.sugerencias.map(s => `<div class="coach-sug">
 <span class="cs-ic">${icoDe(s.icono)}</span>
 <div class="cs-t"><b>${esc(s.titulo)}</b><p>${esc(s.texto)}</p>
 <details class="cs-por"><summary>¿Por qué?</summary><p>${esc(s.motivo || '')}</p></details>
 </div>
 </div>`).join('')}
 </div>` : ''}
      <div class="coach-chat coach-nutri-chat" id="coachChat" role="log" aria-live="polite" aria-label="Conversación con tu coach nutricional">
        ${coachChatHTML(`<div class="chat-b coach">
 <p>¡Hola! Soy tu coach nutricional. Pregúntame por tu día, tu semana, qué te falta o qué podrías cenar.</p>
 <p class="tenue">Solo uso lo que has anotado: ${hoyReal.registrado ? `hoy tienes ${hoyReal.comidas} ${hoyReal.comidas === 1 ? 'comida anotada' : 'comidas anotadas'}.` : 'hoy todavía no hay comidas registradas.'}</p>
 </div>`)}
        ${ui.coachPensando ? '<div id="coachPensando" class="chat-b coach pensando" aria-label="Tu coach está pensando"><span></span><span></span><span></span></div>' : ''}
      </div>
      ${formCoachHTML('formCoach', 'Pregúntame por tu alimentación… o dicta tu comida', 'Escribe tu pregunta nutricional')}
      ${chips.length ? `<div class="chips coach-chips">${chips.map(q => `<button class="chip" data-a="coachPreg" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : ''}
      <details class="coach-nutri-avisos">
        <summary>Avisos e insights de tus datos</summary>
        ${avisos.length ? avisos.map(a => `<div class="insight ${a.tipo === 'Estimación' ? 'estimacion' : ''}">
 <span class="ins-ic">${icoDe(a.icono)}</span>
 <div class="ins-t"><span class="ins-tipo">${esc(a.tipo)}</span><b>${esc(a.titulo)}</b><p>${esc(a.texto)}</p></div>
 </div>`).join('') : '<p class="tenue">Todavía no hay avisos disponibles.</p>'}
      </details>
      ${ui.coachChat.length ? '<button class="enlace centro bloque" data-a="coachLimpiar">' + ico('papelera') + ' Empezar una conversación nueva</button>' : ''}
      <p class="tenue">DanTal no es un servicio médico y no diagnostica ni receta. Ante cualquier duda sobre alimentación o salud, consulta con un profesional.</p>
    `,
 });
}

// Objetivos por tipo de día (fase K): ajuste de kcal que la persona elige
// para entrenamiento, descanso y día social. Desactivado por defecto.
function formObjetivosDiaHTML() {
 const o = objetivosDiaDe();
 const campo = (clave, etiqueta) => `<label class="campo">${etiqueta}
    <input type="number" data-a="objetivoDia" data-c="${clave}" inputmode="numeric" step="50" min="-1000" max="1000" value="${o[clave] || ''}" placeholder="0">
    <small class="tenue">kcal que suma o resta (ej.: 200 o −200)</small></label>`;
 return `<form id="formObjetivosDia" class="tarjeta" novalidate>
    <h2>${ico('calendario')} Objetivos según el tipo de día</h2>
    <p class="tenue">Opcional y desactivado por defecto: DanTal no impone ninguna cifra. Si lo activas, el ajuste se suma a tus kcal del día y se recalculan los hidratos, manteniendo proteína y grasa. El tipo de día sale de tu agenda y tu historial; el día social lo marcas tú en el Diario.</p>
    <label class="chip"><input type="checkbox" data-a="objetivosDiaActivo" ${o.activo ? 'checked' : ''}> Usar objetivos por tipo de día</label>
    <div class="nutri-grid">
      ${campo('entrenamiento', 'Entrenamiento')}
      ${campo('descanso', 'Descanso')}
      ${campo('social', 'Social')}
    </div>
    <p class="tenue">Hoy es <b>${TIPOS_DIA[tipoDia(hoy())].toLowerCase()}</b>${o.activo ? ` · ajuste de hoy: <b>${o[tipoDia(hoy())] > 0 ? '+' : ''}${o[tipoDia(hoy())]} kcal</b>` : ' · sin ajuste aplicado'}.</p>
    <div class="botones"><button type="button" class="btn" data-a="objetivosDiaGuardar">Guardar tipo de día</button></div>
  </form>`;
}

function nutricionObjetivos() {
 return pagina({
 titulo: 'Objetivos', padre: 'nutricion', sub: 'Nutre · Más · Gasto diario, nutrientes, fibra, agua e índice de masa corporal',
 cuerpo: `
      ${segmentosNutre('mas')}
      ${propuestaPendienteHTML()}
      ${formNutricionHTML()}
      <div id="nutriResultados"></div>
      ${formObjetivosHTML()}
      ${formObjetivosDiaHTML()}
      <div class="botones"><a class="btn sec" href="#seguimiento/medidas">${ico('bascula')} Registrar mi peso</a>
        <a class="btn sec" href="#seguimiento/calculadora">${ico('calculadora')} Ver desglose y calculadoras</a>
        <a class="btn sec" href="#nutricion/adaptacion">${ico('cerebro')} Ver adaptación inteligente</a></div>
      <p class="tenue">Es una estimación, no consejo médico. DanTal ajusta el objetivo hasta 200 kcal según tu peso y tus registros; también puedes fijar tu propio número.</p>
    `,
 });
}

// ---------------------------------------------------------------------
// FASE 9 · PARTE 4 — vista de adaptación, decisiones e histórico.
// ---------------------------------------------------------------------
const CLASIFICACION_TXT = {
 descendente: 'Descendente', ascendente: 'Ascendente', estable: 'Estable',
 insuficiente: 'Insuficiente', contradictoria: 'Contradictoria',
};
const DECISION_TXT = { pendiente: 'Pendiente', aceptada: 'Aceptada', rechazada: 'Rechazada', pospuesta: 'Pospuesta' };
const MOTIVO_RECORDATORIO_TXT = {
 peso: 'Registra tu peso para ver la tendencia real.',
 medidas: 'Actualiza tus medidas corporales para completar la evolución.',
 objetivos: 'Revisa si tus objetivos siguen encajando con tu evolución.',
 evolucion: 'Consulta tu evolución y las propuestas pendientes.',
};

function analisisAdaptacionHTML(a) {
 if (!a) return '';
 const d = a.datos || {};
 return `<div class="tarjeta">
    <h2>${ico('grafico')} Último análisis</h2>
    <p><b>Situación:</b> ${esc(CLASIFICACION_TXT[a.clasificacion] || a.clasificacion)} · <b>Tendencia:</b> ${esc(a.direccion)}
      ${a.ritmo != null ? `· ${Number(a.ritmo) > 0 ? '+' : ''}${fmtNum(a.ritmo)} kg/semana` : ''}</p>
    <p class="tenue">Periodo: ${esc(a.periodo?.desde || '—')} a ${esc(a.periodo?.hasta || '—')}
      ${a.periodo?.semanas ? ` · ${a.periodo.semanas} semanas con media` : ''}.
      Datos: ${d.pesos || 0} pesos, ${d.mediasSemanales || 0} medias semanales, ${d.camposMedidos || 0} medidas corporales,
      ${d.diasIngesta || 0} días de ingesta, ${d.diasActividad || 0} días de actividad,
      ${d.sesionesReales || 0}/${d.sesionesProgramadas || '—'} sesiones realizadas/programadas.</p>
    ${a.suficiente ? '<p class="tenue">Hay datos suficientes para valorar una propuesta. Siempre puedes aceptarla, rechazarla o posponerla.</p>'
      : '<p><b>No se genera ninguna propuesta.</b> Los datos disponibles no bastan o se contradicen; no se inventan valores.</p>'}
    ${a.limitaciones?.length ? `<details><summary class="tenue">Limitaciones de este análisis</summary><ul>${a.limitaciones.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
  </div>`;
}

function propuestaAdaptacionHTML(p, resumida = false) {
 const estado = p.estado || p.decision || 'pendiente';
 const decisiones = Array.isArray(p.decisiones) ? p.decisiones : [];
 return `<article class="tarjeta adapt-tarjeta">
    <div class="adapt-cab"><h2>${ico('cerebro')} Propuesta del ${esc(fmtCorta(p.fecha))}</h2>
      <small class="chip-origen ${esc(estado)}">${esc(DECISION_TXT[estado] || estado)}</small></div>
    <p><b>Situación:</b> ${esc(p.situacion)} · <b>Periodo:</b> ${esc(p.periodo)} · <b>Tendencia:</b> ${esc(p.tendencia)}</p>
    <p class="tenue"><b>Datos analizados:</b> ${esc(p.datosAnalizados)}</p>
    <div class="adapt-columnas">
      <div><b>Objetivos actuales</b><p class="tenue">${esc(p.objetivosActuales || '—')}</p></div>
      <div><b>Objetivos propuestos</b><p class="tenue">${esc(p.objetivosPropuestos || '—')}</p></div>
    </div>
    <p><b>Por qué:</b> ${esc(p.motivo)}</p>
    ${p.deltaKcal ? `<p class="tenue">Cambio de calorías: <b>${Number(p.deltaKcal) > 0 ? '+' : ''}${fmtNum(p.deltaKcal)} kcal</b>. Ningún cambio se aplica sin tu decisión.</p>` : ''}
    <details><summary class="tenue">Limitaciones</summary><p class="tenue">${esc(p.limitaciones || 'Sin limitaciones adicionales.')}</p></details>
    ${resumida && decisiones.length ? `<p class="tenue"><b>Historial de decisiones:</b> ${decisiones.map(e =>
      `${esc(DECISION_TXT[e.decision] || e.decision)} el ${esc(fmtCorta(e.fecha))}`).join(' · ')}</p>` : ''}
    ${!resumida && estado === 'pendiente' ? `<div class="botones">
 <button class="btn" data-a="adaptDecidir" data-id="${esc(p.id)}" data-decision="aceptada">Aceptar y aplicar</button>
 <button class="btn sec" data-a="adaptDecidir" data-id="${esc(p.id)}" data-decision="rechazada">Rechazar</button>
 <button class="btn sec" data-a="adaptDecidir" data-id="${esc(p.id)}" data-decision="pospuesta">Posponer</button>
 </div>` : ''}
    ${!resumida && estado === 'pospuesta' ? `<div class="botones">
 <button class="btn" data-a="adaptDecidir" data-id="${esc(p.id)}" data-decision="aceptada">Aceptar ahora</button>
 <button class="btn sec" data-a="adaptDecidir" data-id="${esc(p.id)}" data-decision="rechazada">Rechazar</button>
 </div>` : ''}
  </article>`;
}

function historialAdaptacionHTML() {
 const ad = adaptacionEstado();
 const h = ad.historial.slice().sort((a, b) => String(b.fecha || '').localeCompare(String(a.fecha || '')));
 if (!h.length) return '<p class="tenue">Todavía no hay propuestas ni decisiones registradas.</p>';
 return `<div class="adapt-historial">${h.map(p => propuestaAdaptacionHTML(p, true)).join('')}</div>`;
}

function nutricionAdaptacion() {
 const ad = adaptacionEstado();
 const pendientes = ad.historial.filter(p => p?.estado === 'pendiente');
 const pospuestas = ad.historial.filter(p => p?.estado === 'pospuesta');
 const m = metasNutricion();
 const manual = m?.objetivos?.origen && CAMPOS_META.some(c => m.objetivos.origen[c] === 'manual');
 return pagina({
 titulo: 'Adaptación inteligente', padre: 'nutricion/objetivos', sub: 'Nutre · Más',
 sub: 'Propuestas graduales con datos reales, nunca cambios automáticos',
 cuerpo: `
      ${segmentosNutre('mas')}
      <div class="tarjeta">
        <h2>${ico('cerebro')} Cómo funciona</h2>
        <p class="tenue">Analiza peso medido, medias y tendencias semanales, medidas corporales, ingesta registrada, actividad y sesiones programadas frente a las realizadas. Respeta los objetivos manuales, no rellena días sin datos y no toca rutinas ni cargas.</p>
        <div class="botones"><button class="btn" data-a="adaptAnalizar">Analizar mi evolución</button>
          <a class="btn sec" href="#nutricion/objetivos">${ico('objetivo')} Ver objetivos</a></div>
        ${manual ? '<p class="tenue"><b>Protección activa:</b> tienes valores manuales. La adaptación no propondrá cambios sobre ellos hasta que los edites tú.</p>' : ''}
      </div>
      ${analisisAdaptacionHTML(ad.ultimoAnalisis)}
      ${pendientes.length ? `<h3>Propuestas pendientes de tu decisión</h3>${pendientes.map(p => propuestaAdaptacionHTML(p)).join('')}`
        : '<p class="tenue">No hay propuestas pendientes. Pulsa «Analizar mi evolución» cuando quieras revisarlas.</p>'}
      ${pospuestas.length ? `<h3>Propuestas pospuestas: puedes decidirlas ahora</h3>${pospuestas.map(p => propuestaAdaptacionHTML(p)).join('')}` : ''}
      <details class="tarjeta"><summary><b>Histórico de adaptaciones y decisiones</b></summary>
        <p class="tenue">Se conservan fecha, objetivos anteriores y propuestos, motivo y cada decisión.</p>
        ${historialAdaptacionHTML()}
      </details>
      <p class="tenue">Los cambios se aplican solo cuando pulsas «Aceptar y aplicar». El objetivo aceptado sigue recalculándose con el motor existente si cambia tu perfil.</p>
    `,
 });
}

// Añade o quita entradas del diario (fecha, comida).
function guardarComidas() { guardar(); render(); }
function anadirEntrada(comida, entrada, fecha = diaNutri()) {
 const dia = (estado.comidas[fecha] = estado.comidas[fecha] || {});
 (dia[comida] = dia[comida] || []).push(entrada);
 // Guardamos una copia ligera para mostrar el gráfico de esta comida al añadirla.
 const nombre = entrada.nombre
 || (entrada.tipo === 'receta' ? (RECETAS.find(r => r.id === entrada.id)?.nombre || 'Receta')
 : (alimentoPorId(entrada.id)?.nombre || 'Alimento'));
 ui.ultimaEntrada = { fecha, comida, nombre, macros: macrosEntrada(entrada), micros: microsEntrada(entrada) };
 guardarComidas();
}
function quitarEntrada(comida, idx, fecha = diaNutri()) {
 const dia = estado.comidas[fecha];
 if (dia?.[comida]) { dia[comida].splice(idx, 1); guardarComidas(); }
}
function moverEntrada(desde, idx, hasta, fecha = diaNutri()) {
 if (!COMIDAS[desde] || !COMIDAS[hasta] || desde === hasta) return;
 const dia = estado.comidas[fecha];
 const entrada = dia?.[desde]?.[idx];
 if (!entrada) return;
 dia[desde].splice(idx, 1);
 (dia[hasta] = dia[hasta] || []).push(entrada);
 guardarComidas();
}

function datosEjercicio(id) {
 const puntos = estado.historial.map(h => {
 const e = h.ejercicios.find(x => x.id === id);
 const m = e && mejorSerie(e.series);
 return m ? { fecha: h.fecha, v: m.val, m } : null;
 }).filter(Boolean);
 return puntos;
}

function segProgreso() {
 const ids = ejerciciosEntrenados();
 return pagina({
 titulo: 'Progreso', padre: 'seguimiento', sub: 'Evoluciona · Fuerza · Toca un ejercicio para ver su gráfica',
 cuerpo: cabeceraEvoluciona('fuerza', 'seguimiento/progreso') + (ids.length ? `<div class="celdas">${ids.map(id => {
      const p = datosEjercicio(id);
      const ult = p[p.length - 1], pri = p[0];
      const dif = ult && pri ? Math.round((ult.v - pri.v) * 10) / 10 : 0;
      return celdaReal(`ejercicio/${id}`, porId[id], esc(nombreEj(id)),
        `${p.length} ${p.length === 1 ? 'sesión' : 'sesiones'}${ult?.m.kg ? ` · 1RM est. ${ult.v} kg` : ult ? ` · ${ult.v} repeticiones` : ''}`,
        dif > 0 ? `<span class="sube">▲ ${dif}</span>` : dif < 0 ? `<span class="baja">▼ ${-dif}</span>` : '');
    }).join('')}</div>`
 : vacioMsg('sube', 'Sin datos todavía', 'Completa tu primera sesión para empezar a ver tu progreso.', '<a class="btn" href="#hoy">Ir a Hoy</a>')),
 });
}

function segRecords() {
 const lista = ejerciciosEntrenados().map(id => {
 const p = datosEjercicio(id);
 if (!p.length) return null;
 const mejor = p.reduce((a, b) => b.v > a.v ? b : a);
 return { id, ...mejor };
 }).filter(Boolean).sort((a, b) => b.v - a.v);
 return pagina({
 titulo: 'Récords', padre: 'seguimiento', sub: 'Evoluciona · Fuerza · Tu mejor marca en cada ejercicio',
 cuerpo: cabeceraEvoluciona('fuerza', 'seguimiento/records') + (lista.length ? `<div class="celdas">${lista.map(r => `
 <button class="celda" data-a="recordGrafica" data-id="${r.id}" aria-label="Ver la gráfica de ${esc(nombreEj(r.id))}">
 <span class="ic amarillo">${ico('trofeo')}</span>
 <span class="celda-t"><b>${esc(nombreEj(r.id))}</b><small>${r.m.kg ? `${r.m.kg} kg × ${r.m.reps}` : `${r.m.reps} repeticiones`} · ${fmtCorta(r.fecha)} · toca para ver su gráfica</small></span>
 <span class="celda-v">${r.m.kg ? `${r.v} kg` : `${r.v}`}</span><span class="chev" aria-hidden="true">›</span>
 </button>`).join('')}</div>
      <p class="tenue">Con carga, el récord es el peso máximo estimado de tu mejor serie. Sin carga, las repeticiones.</p>`
 : vacioMsg('', 'Aún no hay récords', 'Tus mejores marcas aparecerán aquí según entrenes.')),
 });
}

function segHistorial() {
 const hist = estado.historial;
 if (!hist.length) return pagina({ titulo: 'Historial', padre: 'seguimiento', sub: 'Evoluciona · Historial', cuerpo: cabeceraEvoluciona('historial', 'seguimiento/historial') + vacioMsg('', 'Sin sesiones todavía', 'Cuando termines una sesión aparecerá aquí.') });
 // Ventana «ver más» de 30 (2.58): de la más reciente a la más antigua,
 // agrupadas por mes solo las visibles (los récords se calculan solo
 // para esas, no para todo el historial).
 const indices = hist.map((_, i) => i).reverse();
 const v = ventanaVerMas(indices, ui.historialVisibles, PASO_VER_MAS.historial);
 const porMes = {};
 v.mostradas.forEach(i => { const k = hist[i].fecha.slice(0, 7); (porMes[k] = porMes[k] || []).push(i); });
 return pagina({
 titulo: 'Historial', padre: 'seguimiento', sub: `Evoluciona · Historial · ${hist.length} sesiones`,
 cuerpo: cabeceraEvoluciona('historial', 'seguimiento/historial') + Object.keys(porMes).sort().reverse().map(k => grupo(
 new Date(k + '-01T12:00').toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }),
 porMes[k].map(i => {
 const h = hist[i];
 const prs = recordsDeSesion(hist, i).length;
 return celda(`historial/${i}`, prs ? 'trofeo' : 'pesas', esc(h.nombre), `${fmtCorta(h.fecha)} · ${Math.round(h.duracion / 60)} min${h.valoracion ? ` · ${VALORACION[h.valoracion]}` : ''}`, prs ? 'amarillo' : 'azul', `${fmtNum(volumenSesion(h))} kg`);
 }).join(''))).join('')
 + htmlVerMas({ ...v, paso: PASO_VER_MAS.historial, accion: 'historialVerMas', sustantivo: ' sesiones' }),
 });
}

// FASE 9 · PARTE 1 — Calculadoras accesibles desde Seguimiento y Nutrición.
// Reutilizan el perfil guardado (metasNutricion), los estilos y el motor puro
// de js/calculadoras.js. No crean objetivos ni sistemas de datos paralelos.
const SUBNAV_CALC = [
 ['seguimiento/calculadora', 'Energía'], ['seguimiento/calculadora/nutricion', 'Nutrición'],
 ['seguimiento/calculadora/fuerza', 'Fuerza'],
];

function filaVolumenHTML() {
 return `<div class="nutri-grid" data-fila-vol>
    <label class="campo">Series<input type="number" data-a="calcFVol" data-c="series" inputmode="numeric" min="1" max="50" placeholder="—"></label>
    <label class="campo">Repeticiones<input type="number" data-a="calcFVol" data-c="reps" inputmode="numeric" min="1" max="100" placeholder="—"></label>
    <label class="campo">Carga (kg)<input type="number" data-a="calcFVol" data-c="kg" inputmode="decimal" min="0" max="1000" step="0.5" placeholder="—"></label>
  </div>`;
}

function calcEnergiaHTML() {
 return `<div id="calcEnergia">
    ${formNutricionHTML()}
    <div class="tarjeta">
      <h2>${ico('running')} Datos de ejercicio (opcionales)</h2>
      <div class="nutri-grid">
        <label class="campo">Minutos de ejercicio / semana<input id="calcEjMin" type="number" data-a="calcE" inputmode="numeric" min="0" max="1440" step="10" placeholder="Desconocido"></label>
        <label class="campo">MET de la sesión<input id="calcEjMET" type="number" data-a="calcE" inputmode="decimal" min="1" max="12" step="0.5" value="6"></label>
      </div>
      <p class="tenue">Intensidad 6 (escala MET) ≈ fuerza moderada. Sin minutos de ejercicio, el movimiento diario y el entrenamiento se muestran juntos: no se inventa una separación.</p>
    </div>
    <div id="calcEnergiaRes"></div>
    <div class="botones"><a class="btn sec" href="#nutricion/objetivos">${ico('objetivo')} Ver objetivos guardados</a></div>
  </div>`;
}

function calcNutricionHTML() {
 const m = metasNutricion();
 return `<div id="calcNutricion">
    <div class="tarjeta">
      <h2>${ico('comida')} Reparto de proteína, hidratos y grasa</h2>
      <p class="tenue">Los valores salen de tus objetivos guardados. Cambia cualquier campo y se recalcula todo lo demás.</p>
      <div class="nutri-grid">
        <label class="campo">Calorías objetivo<input id="calcNkcal" type="number" data-a="calcN" inputmode="numeric" min="800" max="6000" step="50" value="${m ? m.kcal : ''}" placeholder="—"></label>
        <label class="campo">Proteína (g)<input id="calcNprot" type="number" data-a="calcN" inputmode="numeric" min="0" max="500" value="${m ? m.protG : ''}" placeholder="—"></label>
        <label class="campo">Grasa (% de kcal)<input id="calcNgrasa" type="number" data-a="calcN" inputmode="decimal" min="5" max="70" step="1" value="25"></label>
      </div>
      ${m ? `<button class="btn sec" data-a="calcNReset">↺ Usar mi objetivo (${fmtNum(m.kcal)} kcal · ${m.protG} g proteína)</button>`
      : '<p class="tenue">Completa tu perfil en la pestaña «Energía» para cargar tus objetivos.</p>'}
    </div>
    <div id="calcNutricionRes"></div>
  </div>`;
}

function calcFuerzaHTML() {
 return `<div id="calcFuerza">
    <div class="tarjeta">
      <h2>${ico('pesas')} Peso máximo en una repetición (1RM)</h2>
      <div class="nutri-grid">
        <label class="campo">Carga levantada (kg)<input id="calcFkg" type="number" data-a="calcF" inputmode="decimal" min="1" max="1000" step="0.5" placeholder="—"></label>
        <label class="campo">Repeticiones<input id="calcFreps" type="number" data-a="calcF" inputmode="numeric" min="1" max="40" placeholder="—"></label>
        <label class="campo">Fórmula<select id="calcFformula" data-a="calcF"><option value="epley">Epley</option><option value="brzycki">Brzycki</option></select></label>
        <label class="campo">Peso máximo medido en una repetición (opcional)<input id="calcFreal" type="number" data-a="calcF" inputmode="decimal" min="1" max="1000" step="0.5" placeholder="—"></label>
      </div>
      <p class="tenue">Si indicas tu peso máximo medido en una repetición, manda la medición real y las fórmulas quedan como comparación. Con más de 10 repeticiones la estimación pierde fiabilidad; por encima de 15 no se muestra.</p>
    </div>
    <div id="calcFuerzaRes"></div>
    <div class="tarjeta">
      <h2>${ico('repetir')} Repeticiones según la carga</h2>
      <div class="nutri-grid"><label class="campo">Carga disponible (kg)<input id="calcFcarga" type="number" data-a="calcF" inputmode="decimal" min="1" max="1000" step="0.5" placeholder="—"></label></div>
      <div id="calcInvRes"></div>
    </div>
    <div class="tarjeta">
      <h2>${ico('caja')} Volumen de entrenamiento</h2>
      <div id="calcVolFilas">${filaVolumenHTML()}</div>
      <div class="botones"><button class="btn sec" data-a="calcFAdd">+ Añadir serie</button></div>
      <div id="calcVolRes"></div>
    </div>
  </div>`;
}

function segCalculadora(seccion = 'energia') {
 const actual = ['energia', 'nutricion', 'fuerza'].includes(seccion) ? seccion : 'energia';
 const cuerpo = actual === 'energia' ? calcEnergiaHTML() : actual === 'nutricion' ? calcNutricionHTML() : calcFuerzaHTML();
 const segmentoCalc = actual === 'nutricion' ? 'cuerpo' : 'fuerza';
 return pagina({
 titulo: 'Calculadoras', padre: 'seguimiento', sub: 'Evoluciona · Energía, nutrición y fuerza · fórmulas a la vista',
 cuerpo: `${cabeceraEvoluciona(segmentoCalc, 'seguimiento/calculadora' + (actual === 'energia' ? '' : '/' + actual))}${subnav(SUBNAV_CALC, 'seguimiento/calculadora' + (actual === 'energia' ? '' : '/' + actual))}
      ${cuerpo}
      <p class="tenue">Resultados orientativos, no consejo médico. Una estimación nunca sustituye una medición real.</p>`,
 });
}

function actualizarCalculadora() {
 actualizarCalcEnergia();
 actualizarCalcNutricion();
 actualizarCalcFuerza();
}

function formulaHTML(formulas, nombres) {
 return `<div class="tarjeta"><h2>${ico('libro')} Fórmulas aplicadas</h2>
    ${Object.entries(formulas).map(([k, v]) => `<div class="nutri-linea"><span>${nombres[k] || k}</span><span>${esc(v)}</span></div>`).join('')}
  </div>`;
}

function avisosHTML(avisos = []) {
 return avisos.map(a => `<p class="tenue">${ico('aviso')} ${esc(a)}</p>`).join('');
}

function actualizarCalcEnergia() {
 const cont = $('#calcEnergiaRes');
 if (!cont) return;
 const n = leerNutricion() || estado.nutricion || {};
 const m = metasNutricion(n);
 if (!m) {
 cont.innerHTML = `<div class="tarjeta"><p class="tenue">Sin dato: falta declarar <b>${esc(datosNutricionFaltantes(n).join(', ') || 'datos del perfil')}</b>. Complétalos arriba para ver el desglose energético.</p></div>`;
 return;
 }
 const r = desgloseEnergia({
 sexo: n.sexo, edad: m.edad, alturaCm: m.cm, pesoKg: m.peso,
 factorActividad: m.act.factor, objetivoFactor: m.obj.factor, kcalObjetivo: m.kcal,
 ejercicioMinSemana: $('#calcEjMin')?.value, ejercicioMET: $('#calcEjMET')?.value || 6,
 });
 if (!r.ok) { cont.innerHTML = `<div class="tarjeta">${avisosHTML(r.avisos)}</div>`; return; }
 const signo = r.ajuste > 0 ? '+' : r.ajuste < 0 ? '−' : '';
 const tipoAjuste = r.ajuste < 0 ? 'Comer menos de lo que gastas' : r.ajuste > 0 ? 'Comer más de lo que gastas' : 'Sin ajuste';
 cont.innerHTML = `
    <div class="tiles cuatro">
      ${tile('fuego', fmtNum(r.tmb), 'TMB · kcal/día', 'violeta')}
      ${tile('rayo', fmtNum(r.tdee), 'Gasto total · kcal/día', 'naranja')}
      ${tile('comida', fmtNum(r.kcal), 'objetivo · kcal/día', 'verde')}
      ${tile('baja', `${signo}${fmtNum(Math.abs(r.ajuste))}`, 'vs. gasto · kcal', 'azul')}
    </div>
    <div class="tarjeta">
      <h2>${ico('calculadora')} Desglose del gasto diario</h2>
      <div class="nutri-linea"><span>TMB · en reposo</span><b>${fmtNum(r.tmb)} kcal</b></div>
      <div class="nutri-linea"><span>Actividad física (movimiento diario + ejercicio)</span><b>${fmtNum(r.actividad)} kcal</b></div>
      ${r.ejercicioCalculado ? `<div class="nutri-linea"><span>　↳ ejercicio declarado</span><b>${fmtNum(r.ejercicio)} kcal</b></div>
 <div class="nutri-linea"><span>　↳ Movimiento diario sin entrenar</span><b>${fmtNum(r.neat)} kcal</b></div>` : ''}
      <div class="nutri-linea"><span>TEF · efecto térmico de los alimentos</span><b>${fmtNum(r.tef)} kcal</b></div>
      <div class="nutri-linea destacada"><span>Gasto total diario</span><b>${fmtNum(r.tdee)} kcal</b></div>
      <div class="nutri-linea"><span>Mantenimiento (gasto total diario)</span><b>${fmtNum(r.mantenimiento)} kcal</b></div>
      <div class="nutri-linea"><span>Objetivo que usa DanTal (${esc(m.modo)})</span><b>${fmtNum(r.kcal)} kcal</b></div>
      <div class="nutri-linea"><span>${tipoAjuste} sobre el gasto</span><b>${signo}${fmtNum(Math.abs(r.ajuste))} kcal · ${Math.round(Math.abs(r.ajuste) / r.tdee * 100)} %</b></div>
      ${avisosHTML(r.avisos)}
    </div>
    ${formulaHTML(r.formulas, { tmb: 'Gasto en reposo', tdee: 'Gasto total diario', tef: 'Energía al digerir', neat: 'Movimiento diario sin entrenar', ejercicio: 'Ejercicio' })}`;
}

function actualizarCalcNutricion() {
 const cont = $('#calcNutricionRes');
 if (!cont) return;
 const m = metasNutricion();
 const r = repartoMacros({
 kcal: $('#calcNkcal')?.value, protG: $('#calcNprot')?.value,
 grasaPct: $('#calcNgrasa')?.value, pesoKg: m?.peso,
 });
 if (!r.ok) { cont.innerHTML = `<div class="tarjeta">${avisosHTML(r.avisos)}</div>`; return; }
 cont.innerHTML = `
    <div class="tiles cuatro">
      ${tile('fuego', fmtNum(r.kcal), 'kcal objetivo', 'naranja')}
      ${tile('proteina', `${r.protG} g`, `${r.pct.prot} % proteína`, 'verde')}
      ${tile('aguacate', `${r.grasaG} g`, `${r.pct.grasa} % grasa`, 'amarillo')}
      ${tile('arroz', `${r.carbsG} g`, `${r.pct.carbs} % hidratos`, 'azul')}
    </div>
    <div class="tarjeta">
      <h2>${ico('hecho')} Coherencia del reparto</h2>
      <div class="nutri-linea"><span>Proteína + grasa + hidratos</span><b>${fmtNum(r.totalKcal)} kcal</b></div>
      <div class="nutri-linea"><span>Objetivo</span><b>${fmtNum(r.kcal)} kcal</b></div>
      <div class="nutri-linea"><span>Fibra orientativa</span><b>${r.fibraG} g</b></div>
      <div class="nutri-linea"><span>Hidratación orientativa</span><b>${r.aguaMl != null ? `${(r.aguaMl / 1000).toFixed(2)} L` : '—'}</b></div>
      <div class="nutri-linea"><span>Proteína por kg</span><b>${r.protPorKg != null ? `${r.protPorKg} g/kg` : '—'}</b></div>
      <p class="tenue">${r.coherente
      ? 'Las calorías de los proteína, hidratos y grasa cuadran con el objetivo; los gramos se muestran redondeados.'
      : 'El reparto no cuadra: baja la proteína o el porcentaje de grasa.'}</p>
      ${avisosHTML(r.avisos)}
    </div>
    ${formulaHTML(r.formulas, { grasa: 'Grasa', carbs: 'Hidratos', fibra: 'Fibra', agua: 'Agua' })}`;
}

function actualizarCalcFuerza() {
 const cont = $('#calcFuerzaRes');
 if (!cont) return;
 const formula = $('#calcFformula')?.value || 'epley';
 const r = estimar1RM({
 kg: $('#calcFkg')?.value, reps: $('#calcFreps')?.value,
 formula, rmReal: $('#calcFreal')?.value,
 });
 if (!r.ok) {
 cont.innerHTML = `<div class="tarjeta"><p class="tenue">Introduce carga y repeticiones para estimar tu peso máximo en una repetición (1RM).</p>${avisosHTML(r.avisos)}</div>`;
 $('#calcInvRes').innerHTML = '';
 $('#rmTabla')?.remove();
 return;
 }
 const cargas = cargasPorPorcentaje(r.principal);
 const etiqueta = r.esEstimacion ? `peso máximo estimado · ${formula === 'brzycki' ? 'Brzycki' : 'Epley'}` : 'Peso máximo medido · referencia real';
 cont.innerHTML = `
    <div class="tiles cuatro">
      ${tile('pesas', `${fmtDec(r.principal)} kg`, etiqueta, 'naranja')}
      ${tile('calculadora', `${fmtDec(r.epley)} kg`, 'Epley', 'azul')}
      ${tile('escuadra', `${fmtDec(r.brzycki)} kg`, 'Brzycki', 'violeta')}
      ${tile('objetivo', r.fiabilidad, 'fiabilidad de la serie', 'verde')}
    </div>
    <div class="tarjeta">
      <h2>${ico('grafico')} Cargas según tu peso máximo (1RM)</h2>
      <div class="tabla-scroll"><table class="tabla-pct"><tr><th>%</th><th>Carga</th><th>Repeticiones aprox.</th></tr>${cargas.filas.map(f => {
    const inv = repsEstimadas(r.principal, f.kg, formula);
    return `<tr><td>${f.pct} %</td><td><b>${fmtDec(f.kg)} kg</b></td><td>${inv.ok ? inv.reps : '—'}</td></tr>`;
  }).join('')}</table></div>
      ${avisosHTML([...cargas.avisos, ...r.avisos])}
    </div>
    ${formulaHTML(r.formulas, { epley: 'Epley', brzycki: 'Brzycki' })}`;

 const inv = repsEstimadas(r.principal, $('#calcFcarga')?.value, formula);
 $('#calcInvRes').innerHTML = inv.ok
 ? `<div class="nutri-linea"><span>Repeticiones estimadas con la carga indicada</span><b>${inv.reps} reps · ${inv.formula}</b></div>${avisosHTML(inv.avisos)}`
 : `<p class="tenue">${inv.avisos.map(esc).join(' ')}</p>`;

 const filas = [...document.querySelectorAll('[data-fila-vol]')].map(n => ({
 series: n.querySelector('[data-c="series"]')?.value,
 reps: n.querySelector('[data-c="reps"]')?.value,
 kg: n.querySelector('[data-c="kg"]')?.value,
 }));
 const vol = volumenEntrenamiento(filas);
 $('#calcVolRes').innerHTML = vol.ok
 ? `<div class="nutri-linea"><span>Volumen total (series × repeticiones × kg)</span><b>${fmtNum(vol.volumen)} kg</b></div>
       <div class="nutri-linea"><span>Series contabilizadas</span><b>${vol.series}</b></div>${avisosHTML(vol.avisos)}`
 : `<p class="tenue">${vol.avisos.map(esc).join(' ')}</p>`;
}

function historialDetalle(i) {
 const h = estado.historial[i];
 if (!h) return null;
 const prs = recordsDeSesion(estado.historial, i);
 const series = h.ejercicios.reduce((t, e) => t + e.series.length, 0);
 return pagina({
 titulo: esc(h.nombre), padre: 'seguimiento/historial', sub: h.fecha && !Number.isNaN(new Date(h.fecha).getTime()) ? fmtFecha(iso(new Date(h.fecha))) : 'sin fecha',
 cuerpo: `${cabeceraEvoluciona('historial', 'seguimiento/historial')}
      <div class="tiles cuatro">
        ${tile('reloj', Math.round(h.duracion / 60), 'minutos', 'violeta')}
        ${tile('repetir', series, 'series', 'azul')}
        ${tile('caja', fmtNum(volumenSesion(h)), 'kg movidos', 'verde')}
        ${tile(VALORACION[h.valoracion] ? VALORACION[h.valoracion].split(' ')[0] : '—', VALORACION[h.valoracion] ? VALORACION[h.valoracion].split(' ')[1] : '—', 'sensación', 'naranja')}
      </div>
      ${prs.length ? `<div class="tarjeta records"><h2>${ico('trofeo')} Nuevos récords</h2>${prs.map(p => `<p><b>${esc(nombreEj(p.id))}</b>: ${p.antes} → ${p.ahora}${p.kg ? ' kg' : ' repeticiones'}</p>`).join('')}</div>` : ''}
      ${h.ejercicios.map(e => {
        const m = mejorSerie(e.series);
        return `<div class="tarjeta">
 <div class="fila">${porId[e.id] ? `<a class="enlace fuerte" href="#ejercicio/${e.id}">${esc(nombreEj(e.id))}</a>` : `<b>${esc(nombreEj(e.id) || 'Ejercicio')}</b>`}${prs.some(p => p.id === e.id) ? '<span class="chip-mini oro">récord</span>' : ''}</div>
 <div class="series-chips">${e.series.map((s, k) => `<span class="${s.drop ? 'bajada' : ''}"><small>${s.drop ? 'bajada' : k + 1}</small>${s.kg ? `${s.kg} kg × ${s.reps ?? '—'}` : `${s.reps ?? '—'}`}</span>`).join('')}</div>
 ${m?.rm ? `<p class="tenue">peso máximo estimado: <b>${m.rm} kg</b></p>` : ''}
 </div>`;
      }).join('')}
      <div class="botones"><button class="btn sec" data-a="pdfHist" data-i="${i}">${ico('documento')} Resumen PDF</button>
      <button class="btn peligro" data-a="borrarHist" data-i="${i}">Borrar</button></div>
    `,
 });
}

function calendarioMes() {
 const base = ui.mesVista ? deIso(ui.mesVista) : new Date();
 const y = base.getFullYear(), m = base.getMonth();
 const primero = new Date(y, m, 1);
 const dias = new Date(y, m + 1, 0).getDate();
 const offset = (primero.getDay() + 6) % 7;
 const porDia = {};
 estado.historial.forEach((h, i) => { const f = iso(new Date(h.fecha)); (porDia[f] = porDia[f] || []).push(i); });
 const celdas = [];
 for (let i = 0; i < offset; i++) celdas.push('<span class="hueco"></span>');
 for (let d = 1; d <= dias; d++) {
 const f = iso(new Date(y, m, d));
 const hs = porDia[f];
 const plan = agenda().find(c => c.fecha === f && esPendiente(c));
 celdas.push(hs ? `<a class="si ${f === hoy() ? 'hoy' : ''}" href="#historial/${hs[hs.length - 1]}" title="${esc(estado.historial[hs[hs.length - 1]].nombre)}">${d}</a>`
 : `<span class="${plan && f >= hoy() ? 'plan' : ''} ${f === hoy() ? 'hoy' : ''}">${d}</span>`);
 }
 return `<div class="mes">${DIAS_CORTOS.map(d => `<small>${d}</small>`).join('')}${celdas.join('')}</div>
    <p class="tenue leyenda"><i class="lg si"></i> entrenado <i class="lg plan"></i> planificado</p>`;
}

function dibujarGrafica() {
 const cont = $('#grafica');
 if (!cont) return;
 const id = ui.ejSel;
 const puntos = datosEjercicio(id);
 if (!puntos.length) { cont.innerHTML = '<p class="tenue">Sin datos.</p>'; return; }
 const unidad = puntos.some(p => p.m.kg) ? 'kg (máx. est.)' : porId[id]?.tipo === 'tiempo' ? 's' : 'repeticiones';
 cont.innerHTML = evolucionFuerza(puntos, { unidad, nombre: nombreEj(id) });
}

// =====================================================================
// Páginas: Ejercicios
// =====================================================================
function itemEjercicio(e) {
 const tg = videoEjercicio(e) ? '<span class="tg-badge" title="Con vídeo de técnica">' + ico('claqueta') + '</span>' : '';
 return `<a class="celda ${e.propio ? 'ej-propio' : ''}" href="#ejercicio/${e.id}">${iconoReal(e)}
    <span class="celda-t"><b>${esc(e.nombre)}${tg}</b><small>${e.musculos.map(m => MUSCULOS[m]).join(', ')} · ${equipoTxt(e)}${tecnicaLinea(e) ? ` · ${esc(tecnicaLinea(e))}` : ''}${e.propio ? ' · propio' : ''}${e.motivo ? `<br>⇄ ${esc(e.motivo)}` : ''}</small></span><span class="chev">›</span></a>`;
}

const sinAcentos = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Buscador de ejercicios (Daniel, 2027-01-02, 2.135: «la barra de
// búsqueda no funciona bien»). La versión tolerante anterior aceptaba
// cualquier palabra del destino contenida en lo buscado: «declinado»
// contiene «de» y «a», así que casaba con 439 de 884 ejercicios y
// «press declinado» devolvía 72 con el bueno enterrado. Ahora cada
// palabra buscada debe casar con una palabra entera del destino:
// exacta, en singular/plural, como principio de palabra al teclear o
// con una letra de diferencia si es larga. Las palabras vacías se
// quitan de los dos lados y nunca casan por estar contenidas.
const PALABRAS_VACIAS_BUSQUEDA = new Set(['de','del','la','el','los','las','un','una','unos','unas','y','en','con','a','al','por','para']);
const ALIAS_BUSQUEDA = { abdominal: 'abdomen', abdominales: 'abdomen', abs: 'abdomen', smith: 'multipower' };
const palabrasBusqueda = t => [...new Set(sinAcentos(t).split(/[^a-z0-9]+/)
 .filter(w => w && !PALABRAS_VACIAS_BUSQUEDA.has(w))
 .map(w => ALIAS_BUSQUEDA[w] || w))];
const raizBusqueda = w => {
 if (w.length >= 5 && w.endsWith('es') && !/[aeiou]/.test(w[w.length - 3])) return w.slice(0, -2);
 if (w.length >= 4 && w.endsWith('s')) return w.slice(0, -1);
 return w;
};
// Cuánto casa una palabra buscada con una del destino: 0 no casa.
function nivelPalabraBusqueda(buscada, destino) {
 const a = raizBusqueda(buscada), b = raizBusqueda(destino);
 if (a === b) return 4;
 // Al teclear: «decli» o «mancuer» ya enseñan lo suyo, y solo lo suyo.
 if (a.length >= 3 && b.startsWith(a)) return 3;
 // Solo en palabras largas: en cortas, una letra es otra palabra
 // («banca» no es «banda» ni «banco»).
 if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1) return 0;
 // Una letra de diferencia (o dos cruzadas): «sentadila», «declnado».
 let i = 0, j = 0, d = 0;
 while (i < a.length && j < b.length) {
  if (a[i] === b[j]) { i++; j++; }
  else if (a[i + 1] === b[j] && a[i] === b[j + 1]) { d++; i += 2; j += 2; }
  else { d++; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
  if (d > 1) return 0;
 }
 return d + (a.length - i) + (b.length - j) <= 1 ? 2 : 0;
}
function coincideBusqueda(nombre, consulta) {
 const palabras = palabrasBusqueda(consulta);
 if (!palabras.length) return true;
 const destino = palabrasBusqueda(nombre);
 return palabras.every(w => destino.some(d => nivelPalabraBusqueda(w, d) > 0));
}
// Orden al buscar: primero lo que casa en el nombre (la frase entera,
// después palabra a palabra) y solo después lo que casa por músculo o
// material; a igualdad, el orden del catálogo.
function puntuarBusqueda(nombre, destino, consulta) {
 const palabras = palabrasBusqueda(consulta);
 if (!palabras.length) return 0;
 const enNombre = palabrasBusqueda(nombre);
 const enDestino = palabrasBusqueda(destino);
 let puntos = 0;
 const frase = palabras.join(' ');
 if (sinAcentos(nombre).includes(frase)) puntos += 100;
 for (const w of palabras) {
  const nivelNombre = Math.max(0, ...enNombre.map(d => nivelPalabraBusqueda(w, d)));
  const nivelDestino = Math.max(0, ...enDestino.map(d => nivelPalabraBusqueda(w, d)));
  puntos += nivelNombre * 10 + nivelDestino;
 }
 // Nombre más corto = variante más directa («Press declinado con
 // barra» antes que «...con barra y agarre ancho y pausa»).
 return puntos - enNombre.length / 100;
}
function ejercicios() {
 const q = ui.q.trim();
 // El material «banco» no entra: casaría por una letra con «banca» y
 // enterraría el press de banca entre todo lo que usa un banco.
 const destinoBusqueda = e => e.nombre + ' ' + e.musculos.map(m=>MUSCULOS[m]||m).join(' ')
  + ' ' + (e.equipo || []).filter(q => q !== 'banco').map(q => EQUIPOS[q] || q).join(' ');
 const lista = EJERCICIOS.filter(e =>
 (!ui.filtro || e.musculos.includes(ui.filtro)) &&
 (!ui.soloPropios || e.propio) &&
 (!q || coincideBusqueda(destinoBusqueda(e), q)));
 if (q) lista.sort((x, y) =>
  puntuarBusqueda(y.nombre, destinoBusqueda(y), q) - puntuarBusqueda(x.nombre, destinoBusqueda(x), q));
 let cuerpo;
 if (!lista.length) cuerpo = vacioMsg('⌕', 'Sin resultados', 'Prueba con otra palabra o quita el filtro.');
 // Al buscar o filtrar se ven todos los resultados (lista plana); sin
 // filtro, cada músculo es un grupo plegable y solo el primero va
 // abierto (2.58): ya no se pintan los 228 de golpe en pantalla.
 else if (ui.filtro || q || ui.soloPropios) cuerpo = `<div class="celdas">${lista.slice(0,120).map(itemEjercicio).join('')}</div>${lista.length>120?`<p class="tenue centro">Mostrando 120 de ${lista.length}. Busca o filtra para ver el resto.</p>`:''}`;
 else {
 cuerpo = [...Object.entries(MUSCULOS), ['otros', 'Otros']].map(([m, nombre]) => {
 const deEste = m === 'otros'
   ? lista.filter(e => !(e.musculos?.[0] in MUSCULOS))
   : lista.filter(e => e.musculos[0] === m);
 if (!deEste.length) return '';
 return `<section class="grupo-ej"><h2 class="grupo-ej-t">${nombre} (${deEste.length})</h2><div class="celdas">${deEste.slice(0,40).map(itemEjercicio).join('')}</div>${deEste.length>40?`<p class="tenue centro">Mostrando 40 de ${deEste.length}. Toca ${nombre} arriba o busca para verlos todos.</p>`:''}</section>`;
 }).join('');
 }
 const nPropios = EJERCICIOS.filter(e => e.propio).length;
 const cuentaMusculo = k => EJERCICIOS.filter(e => e.musculos.includes(k)).length;
 return pagina({
 titulo: 'Entrena', sub: `Ejercicios · ${EJERCICIOS.length} con su técnica`,
 extra: '<a class="icono" href="#ejercicios/nuevo" title="Crear ejercicio propio" aria-label="Crear ejercicio propio">＋</a>',
 cuerpo: `
      ${segmentosEntrena('ejercicios')}
      <div class="buscador"><span aria-hidden="true">⌕</span><input type="search" placeholder="Buscar ejercicio" value="${esc(ui.q)}" data-a="buscar" class="buscar" aria-label="Buscar ejercicio"></div>
      <div class="chips scroll chips-ej">
        <button class="chip ${!ui.filtro && !ui.soloPropios ? 'on' : ''}" data-a="filtro" data-m="">Todos (${EJERCICIOS.length})</button>
        <button class="chip ${ui.soloPropios ? 'on' : ''}" data-a="soloPropios">Míos (${nPropios})</button>
        ${Object.entries(MUSCULOS).map(([k, v]) => `<button class="chip ${ui.filtro === k && !ui.soloPropios ? 'on' : ''}" data-a="filtro" data-m="${k}">${v} (${cuentaMusculo(k)})</button>`).join('')}
      </div>
      <div id="listaEj">${cuerpo}</div>
    `,
 });
}

// ¿Se pinta la tarjeta de máquina Technogym? Con preset de casa o peso
// corporal no (equivalencia opcional por marca), pero el vídeo de técnica
// sí debe verse: es del ejercicio, no de la máquina (tanda 1 catálogo).
function tarjetaTechnogymVisible(e) {
 const info = infoTechnogym(e);
 if (!info) return false;
 const preset = estado.perfil?.equipamiento;
 return info.personalizada || !(preset === 'casa' || preset === 'corporal');
}

function technogymHTML(e) {
 const info = infoTechnogym(e);
 if (!info || !tarjetaTechnogymVisible(e)) return '';
 const vid = info.video || '';
 const esId = /^[A-Za-z0-9_-]{11}$/.test(vid); // identificador de YouTube incrustable
 const esUrl = /^https?:/i.test(vid);
 // Postura final estática: el -mov.webp animado (ciclo de 1,32 s) ya no
 // se sirve en ninguna tarjeta (tanda 2 animación); el movimiento, con
 // su pausa, vive en la ficha. Sin medio propio queda el GIF del repo.
 const media = medioLocal(e.id, 'fin') || urlGif(e.id);
 const fallback = '';
 const ilustracion = media
 ? `<img class="tg-ilus tg-foto" src="${esc(media)}" alt="Postura final de ${esc(e.nombre)}" data-fallback="${esc(fallback)}" loading="lazy" decoding="async">`
 : '';
 return `<div class="tarjeta">
    <div class="tg-ficha">
      ${ilustracion}
      <div>
        <p class="tg-linea">En tu gimnasio · Technogym ${esc(info.linea)}${info.personalizada ? ' · propia' : ''}</p>
        <p class="tg-maquina">${esc(info.maquina)}</p>
        ${info.musculo ? `<p class="tenue">${esc(info.musculo)}</p>` : ''}
        ${info.ajuste ? `<p class="tg-ajuste">${esc(info.ajuste)}</p>` : ''}
      </div>
    </div>
    ${esId ? `<div class="tg-video"><iframe src="${urlVideoTechnogym(vid)}" title="Vídeo de técnica: ${esc(info.maquina)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe></div>
 <p class="tenue centro"><a class="enlace" href="https://www.youtube.com/watch?v=${esc(vid)}" target="_blank" rel="noopener">${ico('play')} Abrir en YouTube</a></p>`
      : esUrl ? `<p><a class="btn sec" href="${esc(enlaceSeguro(vid))}" target="_blank" rel="noopener">${ico('play')} Vídeo de la máquina</a></p>` : ''}
    <p class="tenue centro">Ajusta la máquina a tu cuerpo antes de empezar: el recorrido correcto empieza por una buena postura.</p>
  </div>`;
}

// ---- Vídeo de técnica por ejercicio (en español) reutilizable en listas y sesión ----
// Identificador de YouTube incrustable del vídeo del ejercicio, o null.
const idVideo = e => videoEjercicio(e);

// Reproductor incrustado (16:9) del vídeo del ejercicio.
function playerVideo(e, clase = '') {
 const vid = idVideo(e);
 if (!vid) return '';
 return `<div class="tg-video ${clase}"><iframe src="${urlVideoTechnogym(vid)}" title="Vídeo de técnica: ${esc(nombreEj(e.id))}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe></div>`;
}

// Cuadrado de cada ejercicio: miniatura del vídeo (representa el movimiento real)
// que abre el reproductor; si no hay vídeo, el icono de siempre.
function iconoEjercicio(e) {
 const vid = idVideo(e);
 if (!vid) return iconoReal(e);
 const abierto = ui.videoAbierto === e.id;
 return `<button class="ic-ej ic-video ${abierto ? 'on' : ''}" data-a="videoMaquina" data-id="${e.id}"
    title="${abierto ? 'Ocultar' : 'Ver'} el vídeo de técnica de ${esc(e.nombre)}" aria-label="Vídeo de técnica de ${esc(e.nombre)}" aria-expanded="${abierto}">
    <img src="https://i.ytimg.com/vi/${vid}/mqdefault.jpg" alt="" loading="lazy"><span class="play">${ico('play')}</span></button>`;
}

const videoAbierto = e => Boolean(idVideo(e)) && ui.videoAbierto === e.id;

function ejercicioDetalle(id) {
 const e = porId[id];
 if (!e) return null;
 ui.ejSel = id;
 const puntos = datosEjercicio(id);
 const alt = alternativas(id, estado.perfil).slice(0, 5);
 const enPlan = (estado.plan?.sesiones || []).filter(s => !s.oculta && s.ejercicios.some(x => x.id === id)).map(s => s.nombre); // sin programa aún, la ficha se pinta igual (2.74)
 return pagina({
 titulo: esc(e.nombre), padre: e.propio ? 'ejercicios/mios' : 'ejercicios', sub: `Entrena · Ejercicios · ${PATRONES[e.patron]}`,
 coachSugerencia: `¿Cómo se hace ${e.nombre} y cuánto peso pongo?`,
 extra: e.propio ? `<a class="icono con-texto" href="#ejercicio/${id}/editar" title="Editar ejercicio">✎ Editar</a>` : '',
 cuerpo: `
      ${segmentosEntrena('ejercicios')}
      <div class="tarjeta">
        <div class="badges centro-flex">${e.musculos.map((m, i) => `<span class="badge ${i ? '' : 'prim'}">${MUSCULOS[m]}</span>`).join('')}
          <span class="badge">${ico('caja-herramientas')} ${equipoTxt(e)}</span>${e.compuesto ? '<span class="badge">Multiarticular</span>' : '<span class="badge">Aislamiento</span>'}${e.propio ? '<span class="badge">' + ico('puzzle') + ' Propio</span>' : ''}</div>
        ${tecnicaChips(e).length ? `<div class="badges centro-flex tecnica-chips" aria-label="Técnica: ${esc(tecnicaChips(e).join(', '))}">${tecnicaChips(e).map(c => `<span class="badge tecnica-chip">${esc(c)}</span>`).join('')}</div>` : ''}
      </div>
      ${technogymHTML(e)}
      ${tecnicaHTML(e)}
      ${videoHTML(e)}
      ${fotoHTML(e)}
      ${enPlan.length ? `<p class="tenue">${ico('lista')} Está en tu programa: ${enPlan.map(esc).join(', ')}</p>` : ''}
      <h2 class="sec-tit">${ico('sube')} Tu progreso</h2>
      ${puntos.length ? '<div class="tarjeta"><div id="grafica"></div></div>' : '<div class="tarjeta"><p class="tenue">Aún no lo has registrado. Cuando lo hagas verás aquí tu evolución.</p></div>'}
      ${alt.length ? `<h2 class="sec-tit">⇄ Alternativas con tu material</h2><div class="celdas">${alt.map(itemEjercicio).join('')}</div>` : ''}
      ${e.propio ? `<div class="botones"><a class="btn sec" href="#ejercicio/${id}/editar">✎ Editar ejercicio</a>
 <button class="btn peligro" data-a="borrarEjPropio" data-id="${id}">Borrar ejercicio</button></div>` : ''}
    `,
 });
}

// =====================================================================
// Páginas: ejercicios propios (crear, editar y listar)
// =====================================================================
function formEjercicio(e = null, nuevo = true) {
 const p = e || { nombre: '', patron: 'empuje_h', musculos: [], equipo: [], compuesto: true, tipo: 'reps', desc: '', maquinaCustom: '', lineaCustom: '', musculoCustom: '', ajusteCustom: '', videoCustom: '' };
 const video = p.videoCustom && !/^https?:/.test(p.videoCustom) ? `https://www.youtube.com/watch?v=${p.videoCustom}` : (p.videoCustom || '');
  return `<form id="formEjercicio" class="tarjeta" data-id="${nuevo ? '' : esc(e.id)}" novalidate>
 <label class="campo">Nombre<input type="search" name="nombre" value="${esc(p.nombre)}" maxlength="40" required placeholder="Por ejemplo: Press inclinado en Smith"></label>
 <label class="campo">Patrón de movimiento<select name="patron">${Object.entries(PATRONES).map(([k, v]) => `<option value="${k}" ${p.patron === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
 <fieldset><legend>Músculos</legend><div class="chips">${Object.entries(MUSCULOS).map(([k, v]) => `<label class="chip"><input type="checkbox" name="musculos" value="${k}" ${(p.musculos || []).includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset>
 <fieldset><legend>Material</legend><div class="chips">${Object.entries(EQUIPOS).map(([k, v]) => `<label class="chip"><input type="checkbox" name="equipo" value="${k}" ${(p.equipo || []).includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset>
 <div class="nutri-grid">
 <label class="campo">Tipo<select name="tipo"><option value="reps" ${p.tipo !== 'tiempo' ? 'selected' : ''}>Repeticiones</option><option value="tiempo" ${p.tipo === 'tiempo' ? 'selected' : ''}>Por tiempo</option></select></label>
 <label class="campo">¿Multiarticular?<select name="compuesto"><option value="si" ${p.compuesto ? 'selected' : ''}>Sí (compuesto)</option><option value="no" ${!p.compuesto ? 'selected' : ''}>No (aislamiento)</option></select></label>
 </div>
 <fieldset><legend>Técnica (opcional)</legend>
 <div class="nutri-grid">
 <label class="campo">Implemento<select name="tecImplemento"><option value="">Sin indicar</option>${Object.entries(TECNICA_VOCAB.implemento).map(([k, v]) => `<option value="${k}" ${p.tecnica?.implemento === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
 <label class="campo">Posición<select name="tecPosicion"><option value="">Sin indicar</option>${Object.entries(TECNICA_VOCAB.posicion).map(([k, v]) => `<option value="${k}" ${p.tecnica?.posicion === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
 <label class="campo">Agarre<select name="tecAgarre"><option value="">Sin indicar</option>${Object.entries(TECNICA_VOCAB.agarre).map(([k, v]) => `<option value="${k}" ${p.tecnica?.agarre === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
 <label class="campo">Inclinación del banco (°)<input type="number" name="tecInclinacion" min="-30" max="90" step="5" value="${p.tecnica?.inclinacion ?? ''}" placeholder="0 = plano"></label>
 </div>
 </fieldset>
 <label class="campo">Descripción / técnica<textarea name="desc" rows="3" maxlength="300" placeholder="Cómo se hace, en una o dos frases.">${esc(p.desc)}</textarea></label>
 <fieldset><legend>Máquina (opcional)</legend>
 <p class="tenue">Si lo haces en una máquina concreta, guarda sus datos para verlos en la ficha con su ilustración.</p>
 <div class="nutri-grid">
 <label class="campo">Máquina<input type="search" name="maquinaCustom" value="${esc(p.maquinaCustom || '')}" placeholder="Prensa de piernas" maxlength="40"></label>
 <label class="campo">Línea<input type="search" name="lineaCustom" value="${esc(p.lineaCustom || '')}" placeholder="Selection 900" maxlength="40"></label>
 </div>
 <label class="campo">Músculo principal (texto)<input type="search" name="musculoCustom" value="${esc(p.musculoCustom || '')}" placeholder="Cuádriceps y glúteos" maxlength="60"></label>
 <label class="campo">Ajuste recomendado<textarea name="ajusteCustom" rows="2" maxlength="200" placeholder="Altura del asiento, posición de los pies…">${esc(p.ajusteCustom || '')}</textarea></label>
 <label class="campo">Vídeo de YouTube (opcional)<input type="url" name="videoCustom" value="${esc(video)}" placeholder="https://youtu.be/…"></label>
 </fieldset>
 <button class="btn" type="submit">${nuevo ? 'Crear ejercicio' : 'Guardar cambios'}</button>
 </form>`;
}

const slugEjercicio = nombre => 'propio-' + String(nombre).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32);

function ejercicioNuevo() {
  return pagina({ titulo: 'Nuevo ejercicio', padre: 'ejercicios', sub: 'Entrena · Ejercicios', cuerpo: segmentosEntrena('ejercicios') + formEjercicio(null, true) });
}

function ejercicioEditar(id) {
  const e = (estado.ejerciciosPropios || []).find(x => x.id === id);
  if (!e) return null;
  return pagina({ titulo: 'Editar ejercicio', padre: `ejercicio/${id}`, sub: esc(e.nombre), cuerpo: formEjercicio(e, false) });
}

function ejerciciosPropios() {
  const lista = estado.ejerciciosPropios || [];
  return pagina({
    titulo: 'Mis ejercicios', padre: 'ejercicios', sub: `Entrena · Ejercicios · ${lista.length} ${lista.length === 1 ? 'propio' : 'propios'}`,
    extra: '<a class="icono" href="#ejercicios/nuevo" title="Nuevo ejercicio">＋</a>',
    cuerpo: segmentosEntrena('ejercicios') + (lista.length ? `<div class="celdas">${lista.map(e => `<div class="celda ej-propio">
 ${iconoReal(e)}
 <span class="celda-t"><a class="enlace fuerte" href="#ejercicio/${e.id}">${esc(e.nombre)}</a><small>${(e.musculos || []).map(m => MUSCULOS[m]).join(', ') || 'Sin músculos'} · ${equipoTxt({ equipo: e.equipo || [] })}</small></span>
 <div class="acciones"><a class="icono peq con-texto" href="#ejercicio/${e.id}/editar" title="Editar">✎ Editar</a>
 <button class="icono peq con-texto" data-a="borrarEjPropio" data-id="${e.id}" title="Borrar">${ico('papelera')} Borrar</button></div></div>`).join('')}</div>
 <a class="btn" href="#ejercicios/nuevo">＋ Crear ejercicio</a>`
      : vacioMsg('✦', 'Aún no tienes ejercicios propios', 'Crea un ejercicio para tus máquinas o variantes concretas y aparecerá junto al resto.', '<a class="btn" href="#ejercicios/nuevo">＋ Crear ejercicio</a>')),
  });
}

async function borrarEjPropio(id) {
  const e = (estado.ejerciciosPropios || []).find(x => x.id === id);
  if (!e) return;
  const usado = estado.plan?.sesiones.some(s => s.ejercicios.some(x => x.id === id))
    || (estado.misSesiones || []).some(s => s.ejercicios.some(x => x.id === id));
  const enHistorial = estado.historial.some(h => h.ejercicios.some(x => x.id === id));
  if (!await confirmar(usado || enHistorial
    ? `«${e.nombre}» está en tu programa o historial. Se quitará de las sesiones (el historial conserva el registro).`
    : `Se borrará «${e.nombre}» de tu biblioteca.`,
    { titulo: '¿Borrar ejercicio?', ok: 'Borrar', peligro: true })) return;
  estado.ejerciciosPropios = (estado.ejerciciosPropios || []).filter(x => x.id !== id);
  if (estado.plan) estado.plan.sesiones.forEach(s => { s.ejercicios = s.ejercicios.filter(x => x.id !== id); });
  estado.misSesiones = (estado.misSesiones || []).map(s => ({ ...s, ejercicios: s.ejercicios.filter(x => x.id !== id) }));
  if (estado.enCurso) { estado.enCurso.ejercicios = estado.enCurso.ejercicios.filter(x => x.id !== id); marcarSesionCambiada(); }
  sincronizarPropios();
  guardar();
  ir('ejercicios/mios');
  toast('Ejercicio borrado');
}

// =====================================================================
// Páginas: Ajustes
// =====================================================================
// Perfil (rediseño fase 4): fuera de la navegación diaria, tras el avatar
// de Hoy. Grupos por tarea —objetivo, conexiones, recordatorios, datos y
// ayuda— y administración separada al final, solo para el dueño y con los
// mismos permisos de siempre. Ninguna función cambia de ruta.
// Cuentas del panel de administración (2.72). Daniel vio «Ejercicios
// globales 67» y «Alimentos globales 563» y creyó que faltaba catálogo:
// eran solo las filas del servidor (lo publicado/editado desde el panel),
// no el catálogo que ven las cuentas. Ahora cada cifra es el total real
// único con su desglose de serie/servidor, y lo aún no cargado se enseña
// como «…», nunca como cero ni como si fuera el total.
const fmtMiles = n => Number(n).toLocaleString('es-ES');
function cuentaEjerciciosAdmin() {
  return cuentaCatalogoGlobal(EJERCICIOS_BASE.map(e => e.id), ui.catalogos.ejercicio || []);
}
function cuentaAlimentosAdmin() {
  const base = cuentaCatalogoGlobal(idsAlimentosDeSerie(), ui.catalogos.alimento || []);
  const superM = cuentaSupermercado();
  // Buscable real al buscar en el diario: serie + nuevos del servidor +
  // supermercado (Open Food Facts), cada id una sola vez. Si el catálogo
  // de supermercado aún no se ha descargado en este dispositivo se usa el
  // total del archivo, que la herramienta contrasta con lo buscable.
  const totalBuscable = superM.cargado
    ? new Set([...idsAlimentosDeSerie(),
        ...(ui.catalogos.alimento || []).filter(f => f.activo !== false).map(f => f.id || f.datos?.id),
        ...superM.ids].filter(Boolean)).size
    : base.total + superM.totalArchivo;
  return { ...base, supermercado: superM.cargado ? superM.cargados : superM.totalArchivo,
    supermercadoCargado: superM.cargado, totalBuscable };
}
const desgloseServidor = c => c.visiblesServidor
  ? `${fmtMiles(c.visiblesServidor)} del servidor (${fmtMiles(c.nuevos)} nuevos · ${fmtMiles(c.editados)} editan los de serie)`
  : 'nada publicado desde el servidor';
const ocultosTxt = n => n ? ` · ${fmtMiles(n)} ocultos` : '';

function ajustes() {
  const p = estado.perfil;
  if (!p) return bienvenida();
  const o = OBJETIVOS[p.objetivo];
  // El panel enseña cifras reales: se piden las fuentes que faltan y se
  // repinta al llegar, sin bloquear Perfil ni inventar un cero mientras.
  if (modoNube() && soyDueno()) {
    if (ui.catalogosEstado === 'inicial') cargarCatalogos();
    if (ui.contenidosEstado === 'inicial') cargarContenidos();
    if (perfilesNubeEstado === 'inicial') cargarPerfilesNube();
    if (!catalogosAlimentosListos() && estadoCatalogosAlimentos() === 'sin-descargar') {
      cargarCatalogosAlimentos().then(() => { if (ruta() === 'ajustes') render(); });
    }
  }
  const catListo = ui.catalogosEstado === 'listo';
  const cueEj = cuentaEjerciciosAdmin();
  const cueAl = cuentaAlimentosAdmin();
  const cueRut = cuentaVisiblesOcultos(ui.catalogos.rutina || []);
  const cueCon = cuentaVisiblesOcultos(ui.contenidos || []);
  const perfilesListos = perfilesNubeEstado === 'listo';
  const betaActivas = perfilesListos
    ? (perfilesNube || []).filter(x => x.beta && (!x.beta_expira || !estaCaducada(x.beta_expira, hoy()))).length : 0;
  const porAtender = contarNuevas() + contarEscaladas();
  const alimentosListos = catalogosAlimentosListos();
  const administracion = modoNube()
    ? (soyDueno() ? grupo('Administración',
        celda('ajustes/incidencias', ICONO_LISTA, 'Ideas e incidencias', 'Lo que envían los usuarios (servidor y este dispositivo)', 'rojo', porAtender ? `${porAtender} por atender` : '0') +
        celda('ajustes/admin/ejercicios', ICONO_ENTRENA, 'Ejercicios globales', catListo ? `${fmtMiles(cueEj.serie)} de serie · ${desgloseServidor(cueEj)}${ocultosTxt(cueEj.ocultosServidor)}` : 'Contando el catálogo del servidor…', 'azul', catListo ? fmtMiles(cueEj.total) : '…') +
        celda('ajustes/admin/alimentos', ICONO_NUTRE, 'Alimentos globales', catListo && alimentosListos ? `${fmtMiles(cueAl.serie)} de serie · ${fmtMiles(cueAl.supermercado)} de supermercado · ${desgloseServidor(cueAl)}${ocultosTxt(cueAl.ocultosServidor)}` : 'Contando el catálogo completo…', 'verde', catListo && alimentosListos ? fmtMiles(cueAl.totalBuscable) : '…') +
        celda('nutricion/suplementos', ICONO_PASTILLA, 'Suplementos', `${fmtMiles(HSN_META.totalBases)} productos HSN y ${fmtMiles(semillaSuplementos().length)} ejemplos · ${fmtMiles(HSN_META.totalVariantes)} variantes HSN · los ve y registra cualquier cuenta; las fichas propias de cada usuario van en su dispositivo y no cuentan aquí`, 'verde', fmtMiles(HSN_META.totalBases + semillaSuplementos().length)) +
        celda('ajustes/admin/rutinas', ICONO_CALENDARIO, 'Rutinas globales', catListo ? `Sesiones que cualquier usuario puede copiar${ocultosTxt(cueRut.ocultos)}` : 'Contando…', 'violeta', catListo ? fmtMiles(cueRut.visibles) : '…') +
        celda('ajustes/admin/usuarios', ICONO_PERSONA, 'Usuarios en la nube', 'Edita cuentas y accesos desde el servidor', 'naranja', perfilesListos ? fmtMiles((perfilesNube || []).length) : '…') +
        celda('ajustes/beta', ICONO_OBJETIVO, 'Personas de prueba', 'Reparte y gestiona los accesos de prueba', 'violeta', perfilesListos ? `${fmtMiles(betaActivas)} activas` : '…') +
        celda('ajustes/contenidos', ICONO_ESTRELLA, 'Contenidos de la app', ui.contenidosEstado === 'listo' ? `Avisos publicados para todas las cuentas${ocultosTxt(cueCon.ocultos)}` : 'Contando…', 'verde', ui.contenidosEstado === 'listo' ? fmtMiles(cueCon.visibles) : '…'), 'grupo-admin') : '')
    : (soyDueno() || (!hayDueno() && !esBeta(usuarioActual())) ? grupo('Administración',
        soyDueno()
          ? celda('ajustes/incidencias', ICONO_LISTA, 'Ideas e incidencias', 'Lo que envían los usuarios (servidor y este dispositivo)', 'rojo', contarNuevas() ? `${contarNuevas()} sin leer` : '') +
            celda('ajustes/beta', ICONO_OBJETIVO, 'Personas de prueba', 'Reparte códigos de invitación con duración', 'violeta', usuarios.lista.filter(esBeta).length || '')
          : celda('ajustes/incidencias', ICONO_ESCUDO, 'Activar el modo dueño', 'Marca esta cuenta como administradora de la app', 'rojo'), 'grupo-admin') : '');
  return pagina({
    titulo: 'Perfil', sub: 'Tu objetivo, tus conexiones y tus datos',
    cuerpo: `
 <div class="tarjeta perfil-card">
 ${avatarHTML(usuarioActual(), 'grande')}
 <span class="celda-t"><b>${esc(usuarioActual().nombre)} · ${o.nombre}</b><small>${p.nivel ? p.nivel[0].toUpperCase() + p.nivel.slice(1) : 'Sin nivel'} · ${(p.diasSemana || []).map(d => DIAS[d].slice(0, 3)).join(', ') || 'sin días'} · ${frecTxt(p)}${p.duracion ? ` · ${p.duracion} min` : ''} · ${p.lugar === 'gimnasio' ? 'Gimnasio' : 'Casa'}</small></span>
 </div>
 ${grupo('Objetivo y programa',
        celda('ajustes/perfil', ICONO_OBJETIVO, 'Objetivo y programa', 'Objetivo, días, frecuencia, duración, material y enfoque', 'verde') +
        (modoNube()
          ? celda(`usuario/${usuarioActual().id}`, ICONO_PERSONA, 'Editar perfil', 'Nombre, icono, foto y color de tu cuenta', 'azul')
          : celda('usuarios', ICONO_PERSONA, 'Usuarios de este dispositivo', `Activo: ${esc(usuarioActual().nombre)}`, 'azul', usuarios.lista.length)))}
 ${grupo('Conexiones',
        celda('ajustes/conexiones', ICONO_CORAZON, 'Google Health', estado.saludGoogle?.conectado ? 'Conectado · pasos, sueño, peso y más desde tu reloj' : 'Conecta tu reloj: pasos, sueño, peso y más, sin apuntarlo a mano', 'rojo', estado.saludGoogle?.conectado ? 'Conectado' : '') +
        celda('ajustes/salud', ICONO_CORAZON, 'Datos de salud', 'Importar peso, medidas y actividad, o sincronizar una hoja', 'rojo') +
        celda('coach', ICONO_ESTRELLA, 'Preguntar a tu coach', 'Pregúntale lo que quieras: entrenamiento, nutrición y la app', 'violeta') +
        celda('ajustes/coach', ICONO_AYUDA, 'Configuración de tu coach con IA', (motorCoach().tipo === 'clave' ? 'IA conectada' : motorCoach().tipo === 'servidor' ? 'IA de DanTal · incluida' : 'Respuesta sin conexión siempre activa') + ' · clave y vía de respuesta, no es la conversación', 'violeta', motorCoach().tipo === 'local' ? '' : 'IA'))}
 ${grupo('Apariencia',
        `<div class="celda tema-celda"><span class="ic azul">${ICONO_TEMA}</span><span class="celda-t"><b>Tema</b><small>Claro, oscuro o el de tu móvil</small></span>
 <span class="selector-tema" role="group" aria-label="Tema de la aplicación">${[['claro', 'Claro'], ['oscuro', 'Oscuro'], ['sistema', 'Sistema']].map(([v, t]) =>
            `<button type="button" data-a="tema" data-v="${v}" aria-pressed="${temaGuardado() === v}" class="${temaGuardado() === v ? 'on' : ''}">${t}</button>`).join('')}</span></div>`)}
 ${grupo('Tu gimnasio',
        `<div class="celda tema-celda"><span class="ic verde">${ICONO_ENTRENA}</span><span class="celda-t"><b>Equipamiento</b><small>${p.equipamiento && EQUIPAMIENTO[p.equipamiento] ? esc(EQUIPAMIENTO[p.equipamiento].desc) + ' Filtra los programas nuevos y las sustituciones; tu programa actual y tus récords no cambian.' : 'Qué material tienes; filtra los programas nuevos y las sustituciones. Sin elegir, se usa el material del cuestionario.'}</small></span>
 <span class="selector-tema selector-equipo" role="group" aria-label="Equipamiento de tu gimnasio">${Object.entries(EQUIPAMIENTO).map(([v, t]) =>
            `<button type="button" data-a="equipamiento" data-v="${v}" aria-pressed="${p.equipamiento === v}" class="${p.equipamiento === v ? 'on' : ''}">${t.nombre}</button>`).join('')}</span></div>` +
        (p.equipamiento && p.equipamiento !== 'comercial' ? `<div class="celda tema-celda"><span class="ic verde">${ICONO_ENTRENA}</span><span class="celda-t"><b>Extras que sí tienes</b><small>Material suelto además de tu equipamiento, para no perder esos ejercicios</small></span>
 <span class="selector-tema selector-equipo" role="group" aria-label="Extras de equipamiento que sí tienes">${Object.entries(EQUIPAMIENTO_EXTRAS).map(([v, t]) =>
            `<button type="button" data-a="equipamientoExtra" data-v="${v}" aria-pressed="${(p.equipamientoExtras || []).includes(v)}" class="${(p.equipamientoExtras || []).includes(v) ? 'on' : ''}">${t}</button>`).join('')}</span></div>` : ''))}
 ${grupo('Recordatorios',
        celda('ajustes/recordatorios', ICONO_CAMPANA, 'Recordatorios', 'Entrenamiento, peso y medidas', 'naranja', estado.ajustes.recordatorio ? estado.ajustes.hora : 'No'))}
 ${grupo('Datos y privacidad',
        celda('ajustes/datos', ICONO_DATOS, 'Tus datos', 'Copia de seguridad, CSV y borrado', 'azul',
          (modoNube() && usuarioNube()?.id && conflictoNubeDe(usuarioNube().id)) ? 'conflicto' : '') +
        celda('ajustes/privacidad', ICONO_ESCUDO, 'Privacidad y protección de datos (RGPD)', 'Política, consentimiento y borrado de cuenta', 'verde', consentimiento(estado)?.aceptado ? 'Aceptada' : 'Pendiente') +
        (modoNube() ? '' : celda('ajustes/seguridad', ICONO_ESCUDO, 'Seguridad', estado.seguridad?.activa ? 'Bloqueo activo con contraseña' : 'Protege la app con una contraseña', 'violeta')))}
 ${tarjetaIdea()}
 ${grupo('Ayuda',
        celda('ajustes/avisos', ICONO_CAMPANA, 'Avisos', 'Respuestas a tus ideas y problemas', 'rojo', avisosSinLeer() ? `${avisosSinLeer()} sin leer` : '') +
        `<label class="celda"><span class="ic violeta">${ICONO_AYUDA}</span><span class="celda-t"><b>Iconos de ayuda ⓘ</b><small>Explicaciones en las zonas importantes</small></span>
 <span class="interruptor solo"><input type="checkbox" role="switch" data-a="ayudas" ${estado.ajustes.ayudas !== false ? 'checked' : ''} aria-label="Mostrar iconos de ayuda"></span></label>` +
        celda('ciencia', ICONO_ESTRELLA, 'Ciencia en claro', 'Noticias y datos con estudios serios detrás', 'verde', piezasCiencia().length) +
        celda('ajustes/idea', ICONO_ESTRELLA, '¿Una idea o un problema?', 'Cuéntame qué mejorar o qué no funciona', 'amarillo') +
        `<label class="celda"><span class="ic amarillo">${ico('bombilla')}</span><span class="celda-t"><b>Botón de idea o problema</b><small>El botón redondo con bombilla en las pantallas</small></span>
        <span class="interruptor solo"><input type="checkbox" role="switch" data-a="globoIdea" ${estado.ajustes.globoIdea !== false ? 'checked' : ''} aria-label="Mostrar el botón de idea o problema"></span></label>` +
        celda('ajustes/acerca', ICONO_AYUDA, 'Cómo funciona', 'Ciclos, fases y cargas sugeridas', 'violeta') +
        celda('ajustes/versiones', ICONO_LISTA, 'Información y versión', 'Versión instalada, actualizaciones y novedades', 'azul'))}
 ${modoNube() ? grupo('', `<button class="celda" data-a="cerrarSesion"><span class="ic rojo">${ICONO_SALIR}</span><span class="celda-t"><b>Cerrar sesión</b><small>Salir de tu cuenta en este dispositivo</small></span></button>`) : ''}
 ${administracion}
 `,
  });
}

function ajRecordatorios() {
  const a = estado.ajustes;
  const rc = normalizarRecordatoriosCorporales(a.recordatoriosCorporales);
  const permiso = ('Notification' in window) ? Notification.permission : 'no disponible';
  const permisoTxt = permiso === 'granted' ? 'concedido' : permiso === 'denied' ? 'denegado' : 'sin conceder';
  return pagina({
    titulo: 'Recordatorios', padre: 'ajustes',
    cuerpo: `
 <div class="tarjeta">
 <label class="interruptor"><span><b>Avisarme los días de entreno</b><br><small class="tenue">Solo los días que tienes sesión</small></span>
 <input type="checkbox" role="switch" data-a="recordatorio" ${a.recordatorio ? 'checked' : ''}></label>
 <label class="fila campo-fila"><b>Hora habitual</b><input type="time" value="${a.hora}" data-a="hora" class="hora"></label>
 </div>
 <p class="tenue">El aviso llega si la app está abierta o instalada en segundo plano a esa hora. No se usa ningún servidor externo.</p>
 <div class="tarjeta">
 <h2>Recordatorios corporales</h2>
 <p class="tenue">Puedes activar cada tipo y elegir su frecuencia. No exigen registros diarios: se emite como máximo uno por periodo configurado y nunca se repite el mismo aviso. Estado del permiso: <b>${esc(permisoTxt)}</b>.</p>
 ${TIPOS_RECORDATORIO.map(tipo => {
          const c = rc[tipo];
          return `<div class="fila campo-fila">
 <label class="interruptor"><span><b>${esc(ETIQUETAS_RECORDATORIO[tipo])}</b><br><small class="tenue">${esc(MOTIVO_RECORDATORIO_TXT[tipo])}</small></span>
 <input type="checkbox" role="switch" data-a="recordCorp" data-tipo="${tipo}" ${c.activo ? 'checked' : ''}></label>
 <label class="campo"><small>Frecuencia</small>
 <select data-a="recordFreq" data-tipo="${tipo}">
 ${Object.keys(FRECUENCIAS_RECORDATORIO).map(f =>
                  `<option value="${f}" ${c.frecuencia === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}
 </select></label>
 </div>`;
        }).join('')}
 <div class="botones"><button class="btn sec" data-a="recordCorpProbar">Comprobar avisos ahora</button></div>
 <p class="tenue">Si el navegador deniega el permiso, DanTal no insiste ni simula que avisa: puedes activar los avisos desde los ajustes del navegador. Funcionan sin conexión cuando la app está abierta o instalada.</p>
 </div>
 `,
  });
}

function ajDatos() {
  const uidNube = usuarioNube()?.id;
  const conflicto = uidNube ? conflictoNubeDe(uidNube) : null;
  const camposConflicto = conflicto ? etiquetasConflicto(conflicto.campos) : [];
  return pagina({
    titulo: 'Tus datos', padre: 'ajustes',
    sub: modoNube() ? 'Se guarda en tu dispositivo y se copia a tu cuenta' : 'Todo se guarda solo en este dispositivo',
    cuerpo: `
 ${modoNube() ? grupo('Nube', `
 ${conflicto ? `<div class="alerta">
 <b>${ico('aviso')} Conflicto entre dispositivos</b>
 <p class="tenue">Este dispositivo y tu cuenta tienen cambios distintos en: <b>${esc(camposConflicto.join(', ') || 'varios campos')}</b>. No se ha sobrescrito nada: elige qué conservar. La otra copia queda guardada como respaldo.${conflicto.servidorId ? ' El aviso queda guardado en tu cuenta: lo verás también en tus otros dispositivos.' : ''}</p>
 <div class="fila">
 <button class="btn" data-a="conflictoLocal">Quedarme con este dispositivo</button>
 <button class="btn sec" data-a="conflictoRemoto">Traer los de la nube</button>
 </div>
 </div>` : ''}
 <button class="celda" data-a="syncNube"><span class="ic azul">${ico('nube')}</span><span class="celda-t"><b>Sincronizar ahora</b><small>Sube y baja tus datos de tu cuenta cuando quieras</small></span></button>
 <p class="tenue">Tus entrenamientos se guardan en este dispositivo y se copian a tu cuenta para tenerlos en cualquier móvil. Si otro dispositivo cambió lo mismo, te avisará antes de sobrescribir nada. Las fotos de progreso se quedan en este dispositivo.</p>`) : ''}
 ${grupo('Copia de seguridad', `
 <button class="celda" data-a="exportar"><span class="ic azul">${ico('descargar')}</span><span class="celda-t"><b>Exportar copia</b><small>Archivo de copia de DanTal con todo: perfil, programa e historial</small></span></button>
 <label class="celda"><span class="ic verde">${ico('subir')}</span><span class="celda-t"><b>Importar copia</b><small>Recupera los datos desde un archivo exportado</small></span><input type="file" accept="application/json" data-a="importar" hidden></label>
 <button class="celda" data-a="csv"><span class="ic violeta">${ico('grafico')}</span><span class="celda-t"><b>Exportar historial (CSV)</b><small>Para abrirlo en Excel o Google Sheets</small></span></button>`)}
 ${grupo('Datos de salud', celda('ajustes/salud', 'corazon', 'Datos de salud', 'Importar peso, medidas y actividad, o sincronizar una hoja', 'rojo'))}
 ${grupo('Zona peligrosa', `<button class="celda peligro-c" data-a="borrarTodo"><span class="ic rojo">${ico('papelera')}</span><span class="celda-t"><b>Borrar los datos de ${esc(usuarioActual().nombre)}</b><small>Perfil, programa e historial. No se puede deshacer</small></span></button>`)}
 <p class="tenue">${estado.historial.length} sesiones · ${estado.misSesiones.length} sesiones propias · ${(JSON.stringify(estado).length / 1024).toFixed(1)} KB</p>
 `,
  });
}

// --- Gestión de betas desde el servidor (solo el dueño) ----------------
// Caché de las cuentas del servidor para gestionar sus betas a distancia.
let perfilesNube = null;
let perfilesNubeEstado = 'inicial'; // inicial | cargando | listo | error
let perfilesNubeError = '';

// Estado de registro (backend autoridad).
let estadoRegistro = { cargando: false, ok: false, abierto: false, error: '', ts: 0 };
let enviandoRegistroNube = false;
let enviandoBetaRenovar = false;

function sincronizarRegistroNubeUI() {
  const form = document.getElementById('formNubeRegistro');
  if (!form) return false;
  const conocido = estadoRegistro.ok && estadoRegistro.ts > 0;
  const errorConsulta = Boolean(estadoRegistro.error) && !estadoRegistro.cargando;
  const cargando = estadoRegistro.cargando || (!conocido && !errorConsulta);
  const cerrado = conocido && !estadoRegistro.abierto;
  const abierto = conocido && estadoRegistro.abierto;
  const bloqueoEnvio = !conocido || errorConsulta || cargando;

  const avisoEstado = document.getElementById('registroEstadoAviso');
  if (avisoEstado) {
    avisoEstado.innerHTML = errorConsulta
      ? `<p class="tenue error">No se ha podido comprobar el estado del registro. ${esc(estadoRegistro.error)} <button type="button" class="enlace" data-a="registroEstadoRecargar">Reintentar</button></p>`
      : cargando
        ? `<p class="tenue">Comprobando disponibilidad de registro…</p>`
        : cerrado
          ? `<p class="tenue">El registro normal está cerrado. Puedes crear cuenta solo con un <b>código de invitación válido</b>.</p>`
          : `<p class="tenue">El registro normal está abierto.</p>`;
  }

  const intro = document.getElementById('registroIntro');
  if (intro) intro.textContent = cerrado
    ? 'Crea tu cuenta de prueba con el código que te ha facilitado el propietario.'
    : 'Crea tu cuenta para entrar. Si tienes un código de invitación, también puedes usarlo aquí.';

  const betaLabel = document.getElementById('labelCodigoBetaRegistro');
  const betaInput = form.querySelector('[name="codigoBeta"]');
  if (betaLabel) {
    betaLabel.textContent = cerrado ? 'Código de invitación' : `Código de invitación ${abierto ? '(opcional)' : ''}`;
  }
  if (betaInput) {
    // Móvil: mantener editable durante carga/error para no cerrar teclado ni perder foco.
    // El envío sigue bloqueado por bloqueoEnvio/submit hasta estado confirmado.
    betaInput.required = cerrado;
    betaInput.disabled = false;
    betaInput.placeholder = 'DNTB-XXXX-XXXX-XXXX';
    // Chrome Android ignora autocomplete="off" y trata el campo de texto previo a
    // las contraseñas como campo de usuario, rellenándolo con datos guardados
    // (p. ej. el nombre). El token específico evita esa asociación.
    betaInput.autocomplete = 'one-time-code';
    betaInput.spellcheck = false;
    betaInput.autocapitalize = 'characters';
  }

  const submit = document.getElementById('btnRegistroNube');
  if (submit && !enviandoRegistroNube) {
    submit.disabled = bloqueoEnvio || !form.querySelector('[name="aceptaPolitica"]')?.checked || !form.querySelector('[name="declaraMayorEdad"]')?.checked;
    submit.textContent = cerrado ? 'Crear cuenta de prueba' : 'Crear cuenta';
  }
  return true;
}

async function cargarEstadoRegistroNube(forzar = false) {
  if (!modoNube() || !nubeConfigurada()) return estadoRegistro;
  if (estadoRegistro.cargando) return estadoRegistro;
  if (!forzar && estadoRegistro.ts && Date.now() - estadoRegistro.ts < 30000) return estadoRegistro;
  estadoRegistro = { ...estadoRegistro, cargando: true, error: '' };
  try {
    const r = await estadoRegistroNube();
    const abierto = r?.registro_normal_abierto === true;
    estadoRegistro = { cargando: false, ok: true, abierto, error: '', ts: Date.now() };
  } catch (e) {
    estadoRegistro = { cargando: false, ok: false, abierto: false, error: traducirErrorNube(e.message), ts: Date.now() };
  }
  // Un estado de registro nuevo invalida cualquier error de validación anterior.
  const avisoReg = document.getElementById('avisoRegistro');
  if (avisoReg) avisoReg.textContent = '';
  const r = ruta();
  if (r === 'registro') {
    if (!sincronizarRegistroNubeUI()) render();
  } else if (r === 'login' || r === 'beta' || r.startsWith('ajustes')) {
    render();
  }
  return estadoRegistro;
}
const DIAS_BETA_OPCIONES = [[7, '1 semana'], [14, '2 semanas'], [30, '1 mes'], [90, '3 meses'], [180, '6 meses'], [365, '1 año'], [0, 'Sin límite']];

async function cargarPerfilesNube(forzar = false) {
  if (perfilesNubeEstado === 'cargando') return;
  if (perfilesNubeEstado === 'listo' && !forzar) return;
  perfilesNubeEstado = 'cargando';
  perfilesNubeError = '';
  try {
    perfilesNube = await listarPerfilesNube();
    perfilesNubeEstado = 'listo';
  } catch (e) {
    perfilesNubeError = traducirErrorNube(e.message);
    perfilesNubeEstado = 'error';
  }
  // La lista tambien se usa en el panel de administracion: actualiza ambas vistas.
  if (ruta() === 'ajustes' || ruta() === 'ajustes/beta' || ruta().startsWith('ajustes/admin')) render();
}

// Texto del estado beta de una cuenta del servidor.
function estadoBetaNube(p) {
  if (!p.beta) return 'Sin acceso de prueba';
  if (!p.beta_expira) return 'Acceso de prueba activo · sin límite';
  const d = diasRestantes(p.beta_expira, hoy());
  if (d < 0) return `Acceso de prueba caducado el ${fmtDia(p.beta_expira)}`;
  if (d === 0) return 'Acceso de prueba · termina hoy';
  return `Acceso de prueba activo · hasta el ${fmtDia(p.beta_expira)}`;
}

function filaCuentaNube(p) {
  const activa = p.beta && (!p.beta_expira || !estaCaducada(p.beta_expira, hoy()));
  const color = p.admin ? 'rojo' : activa ? 'verde' : 'azul';
  const icono = p.admin ? 'corona' : activa ? 'entrada' : '🙂';
  return `<button class="celda" data-a="betaCuenta" data-id="${esc(p.id)}">
 <span class="ic ${color}">${icoDe(icono)}</span>
 <span class="celda-t"><b>${esc(p.nombre || 'Sin nombre')}${p.admin ? ' · dueño' : ''}</b><small>${esc(p.correo || '')} · ${esc(estadoBetaNube(p))}</small></span>
 <span class="chev">›</span>
 </button>`;
}

// Panel de betas con cuentas reales: se gestionan en el servidor.
function ajBetaNube() {
  if (perfilesNubeEstado === 'inicial') cargarPerfilesNube();
  if (!estadoRegistro.ts && !estadoRegistro.cargando) cargarEstadoRegistroNube();
  const cuentas = (perfilesNube || []).slice();
  const conBeta = cuentas.filter(p => p.beta);
  const activas = conBeta.filter(p => !p.beta_expira || !estaCaducada(p.beta_expira, hoy()));
  const cargando = perfilesNubeEstado === 'cargando';
  const codigoUnaVez = ui.codigoBetaUnaVez;
  return pagina({
    titulo: 'Personas de prueba', padre: 'ajustes', sub: 'Reparte códigos y gestiona los accesos desde el servidor',
    cuerpo: `
 <div class="tarjeta">
 <h2>${ico('entrada')} Crear un código</h2>
 <p class="tenue">El código se genera en el servidor. Es aleatorio, de un solo uso y con caducidad. <b>Se muestra solo una vez</b>: cópialo y envíalo al persona de prueba.</p>
 <div class="chips">
 ${DIAS_BETA_OPCIONES.map(([d, t]) => `<button class="chip" data-a="betaGenerar" data-d="${d}">${t}</button>`).join('')}
 </div>
 <label class="campo">Días personalizados
 <span class="fila"><input type="number" name="betaDiasCustom" min="1" max="3650" placeholder="Por ejemplo: 45" data-a="betaDiasCustom" class="hora"><button class="btn sec" data-a="betaGenerarCustom">Crear</button></span></label>
 </div>
 ${codigoUnaVez ? `<div class="tarjeta ok">
 <h2>${ico('hecho')} Código generado (mostrar una sola vez)</h2>
 <p class="tenue">Cópialo ahora. Por seguridad no se guardará en claro.</p>
 <p class="mono" style="font-size:1.2rem;letter-spacing:.04em;user-select:all">${esc(codigoUnaVez.codigo)}</p>
 <p class="tenue">${esc(codigoUnaVez.etiqueta || etiquetaDuracion(codigoUnaVez.dias))}${codigoUnaVez.caducaEn ? ` · caduca: ${fmtFechaHora(codigoUnaVez.caducaEn)}` : ''}</p>
 <div class="botones">
 <button class="btn" data-a="betaCopiarUnaVez">${ico('lista')} Copiar código</button>
 <button class="btn sec" data-a="betaOcultarUnaVez">Ocultar</button>
 </div>
 </div>` : ''}
 <div class="tarjeta">
 <h2>${ico('puerta')} Registro normal</h2>
 <p class="tenue">Controla si cualquier persona puede crear una cuenta normal. El backend es la autoridad; la interfaz solo refleja el estado real.</p>
 <p><b>Estado:</b> ${estadoRegistro.cargando ? 'Comprobando…' : (!estadoRegistro.ok ? `Error: ${esc(estadoRegistro.error || 'No se pudo comprobar el estado')}` : estadoRegistro.abierto ? 'Abierto' : 'Cerrado (solo con invitación)')}</p>
 <div class="botones">
 <button class="btn sec" data-a="registroEstadoRecargar">${ico('sincronizar')} Recargar estado</button>
 ${estadoRegistro.ok ? (estadoRegistro.abierto
            ? '<button class="btn rojo" data-a="registroNormalToggle" data-abierto="0">Cerrar registro normal</button>'
            : '<button class="btn" data-a="registroNormalToggle" data-abierto="1">Abrir registro normal</button>') : ''}
 </div>
 </div>
 <div class="tarjeta">
 <h2>${ico('personas')} Cuentas (${perfilesNubeEstado === 'listo' ? fmtMiles(cuentas.length) : '…'})</h2>
 <p class="tenue">${perfilesNubeEstado !== 'listo' ? 'Cargando las cuentas del servidor…' : `${activas.length} con acceso de prueba activo · ${conBeta.length - activas.length} caducadas`}</p>
 ${perfilesNubeError ? `<p class="tenue error">${esc(perfilesNubeError)}</p>` : ''}
 <div class="botones"><button class="btn sec" data-a="betaRecargar">${ico('sincronizar')} ${cargando ? 'Cargando…' : 'Recargar'}</button></div>
 </div>
 ${cuentas.length ? grupo('Todas las cuentas', cuentas.map(filaCuentaNube).join('')) : ''}
 <p class="tenue">Toca una cuenta para darle, ampliarle o quitarle el acceso de prueba. Los cambios se guardan en el servidor y llegan al persona de prueba al abrir la app.</p>
 `,
  });
}

// Ventana para gestionar la beta de una cuenta del servidor.
function modalBetaCuenta(id) {
  const p = (perfilesNube || []).find(x => x.id === id);
  if (!p) return;
  modal(`
 <h2>${ico(p.admin ? 'corona' : 'entrada')} ${esc(p.nombre || 'Sin nombre')}</h2>
 <p class="tenue">${esc(p.correo || '')}</p>
 <p><b>Estado:</b> ${esc(estadoBetaNube(p))}${p.admin ? ' · cuenta del dueño (siempre tiene acceso)' : ''}</p>
 ${p.admin ? '' : `
 <p class="tenue">Dar o ampliar el acceso (si ya tiene, se suman los días):</p>
 <div class="chips">
 ${DIAS_BETA_OPCIONES.map(([d, t]) => `<button class="chip" data-a="betaNubeDar" data-id="${esc(p.id)}" data-d="${d}">${t}</button>`).join('')}
 </div>
 <label class="campo">Días personalizados
 <span class="fila"><input type="number" name="betaNubeDias" min="1" max="3650" placeholder="Por ejemplo: 45" class="hora"><button class="btn sec" data-a="betaNubeDarCustom" data-id="${esc(p.id)}">Dar</button></span></label>
 ${p.beta ? `<div class="botones"><button class="btn rojo" data-a="betaNubeQuitar" data-id="${esc(p.id)}">Quitar acceso de prueba</button></div>` : ''}`}
 `);
}

// Da o amplía el acceso de prueba de una cuenta (en el servidor).
async function fijarBetaNube(id, dias) {
  const p = (perfilesNube || []).find(x => x.id === id) || {};
  const base = p.beta_expira && !estaCaducada(p.beta_expira, hoy()) ? p.beta_expira : hoy();
  const expira = dias > 0 ? sumarDiasIso(base, dias) : null;
  try {
    await actualizarPerfilNube(id, {
      beta: true,
      beta_inicio: p.beta_inicio || hoy(),
      beta_expira: expira,
      beta_etiqueta: dias > 0 ? etiquetaDuracion(dias) : 'Sin límite',
    });
    cerrarModal();
    toast(dias > 0 ? `Acceso de prueba hasta el ${fmtDia(expira)} ` : 'Acceso de prueba sin límite');
    await cargarPerfilesNube(true);
  } catch (e) { toast(traducirErrorNube(e.message)); }
}

// Quita el acceso de prueba de una cuenta (en el servidor).
async function quitarBetaNube(id) {
  try {
    await actualizarPerfilNube(id, { beta: false, beta_inicio: null, beta_expira: null, beta_etiqueta: null });
    cerrarModal();
    toast('Acceso de prueba retirado');
    await cargarPerfilesNube(true);
  } catch (e) { toast(traducirErrorNube(e.message)); }
}

function ajContenidos() {
  if (!soyDueno()) {
    return pagina({
      titulo: 'Contenidos de la app', padre: 'ajustes',
      cuerpo: vacioMsg('candado', 'Sección privada', 'Solo la cuenta marcada como administradora puede publicar contenidos.'),
    });
  }
  const ed = ui.contenidoEdit || {};
  const lista = ui.contenidos || [];
  const cue = cuentaVisiblesOcultos(lista);
  return pagina({
    titulo: 'Contenidos de la app', padre: 'ajustes',
    sub: ui.contenidosEstado === 'listo' ? `${fmtMiles(cue.visibles)} avisos publicados${ocultosTxt(cue.ocultos)} · solo el dueño puede escribir` : 'Avisos para todas las cuentas · solo el dueño puede escribir',
    cuerpo: `
 <div class="tarjeta">
 <h2>${ed.id ? 'Editar aviso' : 'Nuevo aviso'}</h2>
 <p class="tenue">El mensaje aparecerá en la pantalla «Hoy» de todos los usuarios. La base de datos impide que nadie más lo modifique.</p>
 <form id="formContenido">
 <label class="campo">Identificador (letras, números y guiones)
 <input type="text" name="codigo" pattern="[a-z0-9\\-]+" maxlength="40" value="${esc(ed.id || '')}" ${ed.id ? 'readonly' : ''} placeholder="ej. bienvenida" required></label>
 <label class="campo">Título<input type="text" name="titulo" maxlength="80" value="${esc(ed.titulo || '')}" placeholder="Ej. Novedades de DanTal" required></label>
 <label class="campo">Texto<textarea name="texto" rows="3" maxlength="400" placeholder="Escribe el mensaje que verán todos…" required>${esc(ed.texto || '')}</textarea></label>
 <div class="medida-grid">
 <label class="campo">Orden<input type="number" name="orden" step="1" value="${ed.orden ?? 0}"></label>
 <label class="campo">Estado<select name="activo"><option value="1" ${ed.activo !== false ? 'selected' : ''}>Publicado</option><option value="0" ${ed.activo === false ? 'selected' : ''}>Oculto</option></select></label>
 </div>
 <div class="botones"><button class="btn" type="submit">${ed.id ? 'Guardar cambios' : 'Publicar aviso'}</button>
 ${ed.id ? '<button class="btn sec" type="button" data-a="contenidoNuevo">Cancelar edición</button>' : ''}
 <button class="btn sec" type="button" data-a="contenidosRecargar">${ico('sincronizar')} Recargar</button></div>
 </form>
 </div>
 ${lista.length ? `<div class="celdas">${lista.map(c => `
 <div class="tarjeta">
 <div class="fila"><div><h2>${ico('megafono')} ${esc(c.titulo)}</h2><p class="tenue"><code>${esc(c.id)}</code> · ${c.activo === false ? 'Oculto' : 'Publicado'}</p></div>
 <span class="chip">${esc(c.activo === false ? 'oculto' : 'activo')}</span></div>
 <p style="white-space:pre-wrap">${esc(c.texto)}</p>
 <div class="botones"><button class="btn sec" data-a="contenidoEditar" data-id="${esc(c.id)}">✎ Editar</button>
 <button class="btn sec" data-a="contenidoQuitar" data-id="${esc(c.id)}">${ico('papelera')} Borrar</button></div>
 </div>`).join('')}</div>`
        : vacioMsg('buzon', ui.contenidosEstado === 'listo' ? 'Sin contenidos publicados' : 'Cargando contenidos…', ui.contenidosEstado === 'listo' ? 'Publica el primer aviso para que aparezca en la pantalla de inicio de todos.' : 'Un momento, leyendo los avisos del servidor.')}
 `,
  });
}

// =====================================================================
// Panel de administración: catálogos globales y cuentas cloud.
// Solo lo ve la cuenta marcada como administradora; la base de datos
// comprueba lo mismo antes de aceptar cualquier escritura.
// =====================================================================
const ADMIN_TABS = [
  ['ejercicios', 'pesas', 'Ejercicios'],
  ['alimentos', 'ensalada', 'Alimentos'],
  ['rutinas', 'lista', 'Rutinas'],
  ['usuarios', 'personas', 'Usuarios'],
];

function ajAdminPrivada() {
  return pagina({
    titulo: 'Administración', padre: 'ajustes',
    cuerpo: vacioMsg('candado', 'Sección privada', 'Solo la cuenta marcada como administradora puede gestionar los catálogos y las cuentas.'),
  });
}

function ajAdmin(seccion = 'ejercicios') {
  if (!soyDueno()) return ajAdminPrivada();
  if (!modoNube()) {
    return pagina({
      titulo: 'Administración', padre: 'ajustes',
      cuerpo: vacioMsg('nube', 'Necesitas una cuenta en la nube', 'El panel de administración guarda los cambios en el servidor. Entra con la cuenta del dueño para usarlo.'),
    });
  }
  const tab = ADMIN_TABS.some(t => t[0] === seccion) ? seccion : 'ejercicios';
  if (tab === 'usuarios') { if (perfilesNubeEstado === 'inicial') cargarPerfilesNube(); }
  else if (ui.catalogosEstado === 'inicial') cargarCatalogos();

  const nav = `<div class="chips">${ADMIN_TABS.map(([k, ico, nombre]) =>
    `<a class="chip ${k === tab ? 'on' : ''}" href="#ajustes/admin/${k}">${ico} ${nombre}</a>`).join('')}</div>`;
  const cuerpo = tab === 'ejercicios' ? adminEjercicios()
    : tab === 'alimentos' ? adminAlimentos()
      : tab === 'rutinas' ? adminRutinas() : adminUsuarios();
  return pagina({
    titulo: 'Administración', padre: 'ajustes',
    sub: 'Cambios globales · solo el dueño puede escribir en el servidor',
    cuerpo: nav + cuerpo,
  });
}

// Aviso cuando todavía no se ha ejecutado esquema-admin.sql en Supabase.
function avisoCatalogos() {
  if (ui.catalogosEstado !== 'error') return '';
  return `<p class="aviso-ia mal">No he podido leer el catálogo del servidor: ${esc(ui.catalogosError || '')}. Si es la primera vez, ejecuta <code>supabase/esquema-admin.sql</code> en el editor SQL de Supabase y pulsa Recargar.</p>`;
}

function adminFila(tipo, fila) {
  const d = fila.datos || {};
  const ed = ui.adminEdit?.tipo === tipo && ui.adminEdit?.id === fila.id;
  const detalle = tipo === 'ejercicio'
    ? `${(d.musculos || []).map(m => MUSCULOS[m] || m).join(', ') || 'Sin músculos'} · ${(d.equipo || []).map(x => EQUIPOS[x] || x).join(', ') || 'Sin material'}`
    : tipo === 'alimento'
      ? `${fmtNum(d.kcal)} kcal · ${d.prot || 0} g proteína por 100 g · ${CATEGORIAS_ALIMENTO[d.cat] || d.cat || ''}`
      : `${(d.ejercicios || []).length} ejercicios${d.desc ? ' · ' + esc(d.desc) : ''}`;
  return `<div class="celda ${ed ? 'activo' : ''}">
 <span class="ic ${fila.activo === false ? 'rojo' : 'verde'}">${ico(fila.activo === false ? 'ojo' : tipo === 'ejercicio' ? 'pesas' : tipo === 'alimento' ? 'ensalada' : 'lista')}</span>
 <span class="celda-t"><b>${esc(d.nombre || fila.id)}</b><small><code>${esc(fila.id)}</code> · ${detalle}</small></span>
 <div class="acciones">
 <button class="icono peq con-texto" data-a="adminEditar" data-tipo="${tipo}" data-id="${esc(fila.id)}" title="Editar">✎ Editar</button>
 <button class="icono peq con-texto" data-a="adminQuitar" data-tipo="${tipo}" data-id="${esc(fila.id)}" title="Borrar">${ico('papelera')} Borrar</button>
 </div>
 </div>`;
}

function adminCabecera(titulo, texto, recargar = true, conAviso = true) {
  return `<div class="tarjeta">
 <h2>${titulo}</h2>
 <p class="tenue">${texto}</p>
 ${conAviso ? avisoCatalogos() : ''}
 ${recargar ? '<div class="botones"><button class="btn sec" data-a="catalogosRecargar">' + ico('sincronizar') + ' Recargar del servidor</button></div>' : ''}
 </div>`;
}

function adminEjercicios() {
  const ed = ui.adminEdit?.tipo === 'ejercicio' ? (ui.catalogos.ejercicio || []).find(x => x.id === ui.adminEdit.id) : null;
  const e = ed?.datos || {};
  const lista = ui.catalogos.ejercicio || [];
  const cue = cuentaEjerciciosAdmin();
  return adminCabecera('Ejercicios globales', `Las cuentas ven ${fmtMiles(cue.total)} ejercicios: ${fmtMiles(cue.serie)} de serie y ${desgloseServidor(cue)}${ocultosTxt(cue.ocultosServidor)}. Lo que publiques aquí aparece en la biblioteca de todas las cuentas; si usas el identificador de uno de serie, lo editas. Tus ejercicios propios siguen siendo solo tuyos.`)
    + `<form id="formAdminEjercicio" class="tarjeta">
 <input type="hidden" name="codigo" value="${esc(ed?.id || '')}">
 <label class="campo">Identificador (letras, números y guiones)
 <input type="text" name="idTexto" pattern="[a-z0-9\\-]+" maxlength="40" value="${esc(ed?.id || '')}" ${ed ? 'readonly' : ''} placeholder="ej. press-inclinado-maquina" required></label>
 <label class="campo">Nombre<input type="text" name="nombre" maxlength="50" value="${esc(e.nombre || '')}" required></label>
 <label class="campo">Patrón de movimiento<select name="patron">${Object.entries(PATRONES).map(([k, v]) => `<option value="${k}" ${e.patron === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
 <fieldset><legend>Músculos</legend><div class="chips">${Object.entries(MUSCULOS).map(([k, v]) => `<label class="chip"><input type="checkbox" name="musculos" value="${k}" ${(e.musculos || []).includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset>
 <fieldset><legend>Material</legend><div class="chips">${Object.entries(EQUIPOS).map(([k, v]) => `<label class="chip"><input type="checkbox" name="equipo" value="${k}" ${(e.equipo || []).includes(k) ? 'checked' : ''}>${v}</label>`).join('')}</div></fieldset>
 <div class="medida-grid">
 <label class="campo">Tipo<select name="tipo"><option value="reps" ${e.tipo !== 'tiempo' ? 'selected' : ''}>Repeticiones</option><option value="tiempo" ${e.tipo === 'tiempo' ? 'selected' : ''}>Por tiempo</option></select></label>
 <label class="campo">¿Multiarticular?<select name="compuesto"><option value="si" ${e.compuesto !== false ? 'selected' : ''}>Sí</option><option value="no" ${e.compuesto === false ? 'selected' : ''}>No</option></select></label>
 </div>
 <label class="campo">Descripción / técnica<textarea name="desc" rows="3" maxlength="300">${esc(e.desc || '')}</textarea></label>
 <label class="campo">Vídeo de YouTube (opcional)<input type="url" name="videoCustom" value="${esc(e.videoCustom || '')}" placeholder="https://youtu.be/…"></label>
 <div class="medida-grid">
 <label class="campo">Orden<input type="number" name="orden" value="${ed?.orden ?? 0}"></label>
 <label class="campo">Estado<select name="activo"><option value="1" ${ed?.activo !== false ? 'selected' : ''}>Visible</option><option value="0" ${ed?.activo === false ? 'selected' : ''}>Oculto</option></select></label>
 </div>
 <div class="botones"><button class="btn" type="submit">${ed ? 'Guardar cambios' : 'Publicar ejercicio'}</button>
 ${ed ? '<button class="btn sec" type="button" data-a="adminNuevo">Cancelar edición</button>' : ''}</div>
 </form>`
    + (lista.length ? grupo(`En el servidor (${fmtMiles(cue.visiblesServidor)} visibles${ocultosTxt(cue.ocultosServidor)})`, lista.map(f => adminFila('ejercicio', f)).join(''))
      : vacioMsg('pesas', 'Sin ejercicios globales', 'Publica el primero y aparecerá en la biblioteca de todas las cuentas.'));
}

function adminAlimentos() {
  const ed = ui.adminEdit?.tipo === 'alimento' ? (ui.catalogos.alimento || []).find(x => x.id === ui.adminEdit.id) : null;
  const a = ed?.datos || {};
  const lista = ui.catalogos.alimento || [];
  const num = (v, d) => esc(v ?? d);
  const cue = cuentaAlimentosAdmin();
  const des = desgloseAlimentosDeSerie();
  return adminCabecera('Alimentos globales', `Al buscar, las cuentas encuentran ${fmtMiles(cue.totalBuscable)} alimentos: ${fmtMiles(cue.serie)} de serie${des.listo ? ` (${fmtMiles(des.arranque)} de arranque, ${fmtMiles(des.importados)} importados y ${fmtMiles(des.naturales)} naturales)` : ''}, ${fmtMiles(cue.supermercado)} de supermercado (Open Food Facts, se descargan al buscar) y ${desgloseServidor(cue)}${ocultosTxt(cue.ocultosServidor)}. Los suplementos van aparte y no cuentan aquí. Proteína, hidratos y grasa por cada 100 g; lo que publiques se suma al diario, al menú semanal y al informe de todas las cuentas, y si usas el identificador de uno de serie, lo editas.`)
    + `<form id="formAdminAlimento" class="tarjeta">
 <input type="hidden" name="codigo" value="${esc(ed?.id || '')}">
 <label class="campo">Identificador<input type="text" name="idTexto" pattern="[a-z0-9\\-]+" maxlength="40" value="${esc(ed?.id || '')}" ${ed ? 'readonly' : ''} required placeholder="ej. yogur-soja"></label>
 <label class="campo">Nombre<input type="text" name="nombre" maxlength="50" value="${esc(a.nombre || '')}" required></label>
 <label class="campo">Categoría<select name="cat">${Object.entries(CATEGORIAS_ALIMENTO).map(([k, v]) => `<option value="${k}" ${a.cat === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
 <div class="medida-grid">
 <label class="campo">kcal / 100 g<input type="number" name="kcal" min="0" max="1000" step="0.1" value="${num(a.kcal, 0)}" required></label>
 <label class="campo">Proteína (g)<input type="number" name="prot" min="0" max="100" step="0.1" value="${num(a.prot, 0)}" required></label>
 <label class="campo">Hidratos (g)<input type="number" name="carbs" min="0" max="100" step="0.1" value="${num(a.carbs, 0)}" required></label>
 <label class="campo">Grasa (g)<input type="number" name="grasa" min="0" max="100" step="0.1" value="${num(a.grasa, 0)}" required></label>
 <label class="campo">Fibra (g)<input type="number" name="fibra" min="0" max="100" step="0.1" value="${num(a.fibra, 0)}"></label>
 <label class="campo">Ración habitual (g)<input type="number" name="porcion" min="1" max="2000" step="1" value="${num(a.porcion, 100)}"></label>
 </div>
 <div class="medida-grid">
 <label class="campo">Orden<input type="number" name="orden" value="${ed?.orden ?? 0}"></label>
 <label class="campo">Estado<select name="activo"><option value="1" ${ed?.activo !== false ? 'selected' : ''}>Visible</option><option value="0" ${ed?.activo === false ? 'selected' : ''}>Oculto</option></select></label>
 </div>
 <div class="botones"><button class="btn" type="submit">${ed ? 'Guardar cambios' : 'Publicar alimento'}</button>
 ${ed ? '<button class="btn sec" type="button" data-a="adminNuevo">Cancelar edición</button>' : ''}</div>
 </form>`
    + (lista.length ? grupo(`En el servidor (${fmtMiles(cue.visiblesServidor)} visibles${ocultosTxt(cue.ocultosServidor)})`, lista.map(f => adminFila('alimento', f)).join(''))
      : vacioMsg('ensalada', 'Sin alimentos globales', 'Publica el primero y aparecerá en el buscador de alimentos.'));
}

function filaRutinaEj(e = {}) {
  const nombre = porId[e.id]?.nombre || e.id || 'Ejercicio';
  const repsMin = e.repsMin ?? e.reps ?? 10;
  const repsMax = e.repsMax ?? repsMin;
  return `<div class="rutina-ej fila">
 <input type="hidden" name="ejId" value="${esc(e.id || '')}">
 <input type="hidden" name="series" value="${esc(e.series || 3)}">
 <input type="hidden" name="reps" value="${esc(repsMin)}${repsMax !== repsMin ? '-' + esc(repsMax) : ''}">
 <input type="hidden" name="descanso" value="${esc(e.descanso || 90)}">
 <span><b>${esc(nombre)}</b><br><small class="tenue">${esc(e.series || 3)} series · ${esc(repsMin)}${repsMax !== repsMin ? '-' + esc(repsMax) : ''} · ${esc(e.descanso || 90)} s</small></span>
 <button class="icono peq con-texto" type="button" data-a="adminRutinaQuitar" title="Quitar">${ico('papelera')} Quitar</button>
 </div>`;
}

// Convierte "8-12" o "45" en un rango de repeticiones/segundos.
function repsRutina(texto) {
  const t = String(texto || '').trim().replace(',', '.');
  const m = t.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/);
  if (m) return { repsMin: Number(m[1]), repsMax: Number(m[2]) };
  const n = Number(t) || 10;
  return { repsMin: n, repsMax: n };
}

function adminRutinas() {
  const ed = ui.adminEdit?.tipo === 'rutina' ? (ui.catalogos.rutina || []).find(x => x.id === ui.adminEdit.id) : null;
  const r = ed?.datos || {};
  const lista = ui.catalogos.rutina || [];
  const cue = cuentaVisiblesOcultos(lista);
  return adminCabecera('Rutinas globales', `Las cuentas pueden copiar ${fmtMiles(cue.visibles)} rutinas${ocultosTxt(cue.ocultos)}. Prepara sesiones para que cualquier usuario pueda copiarlas en «Mis sesiones». No sustituyen a su programa: las elige cada uno.`)
    + `<form id="formAdminRutina" class="tarjeta">
 <input type="hidden" name="codigo" value="${esc(ed?.id || '')}">
 <label class="campo">Identificador<input type="text" name="idTexto" pattern="[a-z0-9\\-]+" maxlength="40" value="${esc(ed?.id || '')}" ${ed ? 'readonly' : ''} required placeholder="ej. cuerpo-completo-inicial"></label>
 <label class="campo">Nombre<input type="text" name="nombre" maxlength="50" value="${esc(r.nombre || '')}" required></label>
 <label class="campo">Descripción<textarea name="desc" rows="2" maxlength="200" placeholder="Para quién es y qué trabaja">${esc(r.desc || '')}</textarea></label>
 <fieldset><legend>Ejercicios de la sesión</legend>
 <div class="rutina-nuevo">
 <select name="ejId" aria-label="Ejercicio">${EJERCICIOS.map(e => `<option value="${esc(e.id)}">${esc(e.nombre)}</option>`).join('')}</select>
 <input type="number" name="series" value="3" min="1" max="10" aria-label="Series" class="hora">
 <input type="text" name="reps" value="8-12" maxlength="12" aria-label="Repeticiones o segundos" class="hora">
 <input type="number" name="descanso" value="90" min="0" max="600" aria-label="Descanso en segundos" class="hora">
 <button class="btn sec peq" type="button" data-a="adminRutinaAnadir">＋ Añadir</button>
 </div>
 <div id="rutinaEjercicios">${(r.ejercicios || []).map(filaRutinaEj).join('')}</div>
 <p class="tenue">En «Repeticiones o segundos» puedes poner un número (12) o un rango (8-12).</p>
 </fieldset>
 <div class="medida-grid">
 <label class="campo">Orden<input type="number" name="orden" value="${ed?.orden ?? 0}"></label>
 <label class="campo">Estado<select name="activo"><option value="1" ${ed?.activo !== false ? 'selected' : ''}>Visible</option><option value="0" ${ed?.activo === false ? 'selected' : ''}>Oculto</option></select></label>
 </div>
 <div class="botones"><button class="btn" type="submit">${ed ? 'Guardar cambios' : 'Publicar rutina'}</button>
 ${ed ? '<button class="btn sec" type="button" data-a="adminNuevo">Cancelar edición</button>' : ''}</div>
 </form>`
    + (lista.length ? grupo(`En el servidor (${fmtMiles(cue.visibles)} visibles${ocultosTxt(cue.ocultos)})`, lista.map(f => adminFila('rutina', f)).join(''))
      : vacioMsg('lista', 'Sin rutinas globales', 'Publica la primera y tus usuarios podrán copiarla desde «Mis sesiones».'));
}

function filaAdminUsuario(p) {
  const activa = p.beta && (!p.beta_expira || !estaCaducada(p.beta_expira, hoy()));
  return `<div class="celda">
 <span class="ic ${p.admin ? 'rojo' : activa ? 'verde' : 'azul'}">${icoDe(p.admin ? 'corona' : activa ? 'entrada' : '🙂')}</span>
 <span class="celda-t"><b>${esc(p.nombre || 'Sin nombre')}${p.admin ? ' · dueño' : ''}</b><small>${esc(p.correo || '')} · ${esc(estadoBetaNube(p))}</small></span>
 <div class="acciones">
 <button class="icono peq con-texto" data-a="adminUsuarioEditar" data-id="${esc(p.id)}" title="Editar cuenta">✎ Editar</button>
 <button class="icono peq con-texto" data-a="adminUsuarioBorrar" data-id="${esc(p.id)}" title="Borrar cuenta" ${p.admin ? 'disabled' : ''}>${ico('papelera')} Borrar</button>
 </div>
 </div>`;
}

function adminUsuarios() {
  const cuentas = perfilesNube || [];
  return adminCabecera('Usuarios en la nube', 'Edita nombre, avatar, permisos, plan y acceso de prueba de cualquier cuenta. Borrar una cuenta elimina también sus datos y su acceso.', false, false)
    + `<div class="tarjeta">
 <h2>Cuentas (${perfilesNubeEstado === 'listo' ? fmtMiles(cuentas.length) : '…'})</h2>
 <p class="tenue">${perfilesNubeEstado === 'cargando' || perfilesNubeEstado === 'inicial' ? 'Cargando las cuentas del servidor…' : perfilesNubeError ? esc(perfilesNubeError) : 'Los cambios se guardan en el servidor y llegan al usuario al abrir la app.'}</p>
 <div class="botones"><button class="btn sec" data-a="betaRecargar">${ico('sincronizar')} Recargar cuentas</button></div>
 </div>`
    + (cuentas.length ? grupo('Todas las cuentas', cuentas.map(filaAdminUsuario).join(''))
      : vacioMsg('personas', 'Sin cuentas todavía', 'Aquí aparecerán las cuentas que se registren en la app.'));
}

// Ventana de edición de una cuenta del servidor.
function modalUsuarioAdmin(id) {
  const p = (perfilesNube || []).find(x => x.id === id);
  if (!p) return;
  modal(`
 <h2>✎ ${esc(p.nombre || 'Sin nombre')}</h2>
 <p class="tenue">${esc(p.correo || '')}</p>
 <form id="formAdminUsuario" data-id="${esc(p.id)}">
 <label class="campo">Nombre<input type="text" name="nombre" maxlength="24" value="${esc(p.nombre || '')}" required></label>
 <label class="campo">Avatar (emoji o <code>ico:nombre</code>)<input type="text" name="avatar" maxlength="60" value="${/^data:image\//i.test(String(p.avatar || '')) ? '' : esc(p.avatar || '🙂')}" placeholder="${/^data:image\//i.test(String(p.avatar || '')) ? 'Foto subida por la persona: se conserva si lo dejas vacío' : ''}"></label>
 <label class="campo">Color<select name="color">${Number(p.color) >= COLOR_NUBE_BASE ? `<option value="${Number(p.color)}" selected>Color personalizado</option>` : ''}${COLORES.map((c, i) => `<option value="${i}" ${Number(p.color) === i ? 'selected' : ''}>Color ${i + 1}</option>`).join('')}</select></label>
 <label class="campo">Plan<select name="plan"><option value="gratis" ${p.plan !== 'premium' ? 'selected' : ''}>Gratis</option><option value="premium" ${p.plan === 'premium' ? 'selected' : ''}>Premium</option></select></label>
 <label class="interruptor"><span><b>Cuenta de administrador</b><br><small class="tenue">Podrá gestionar catálogos y cuentas</small></span>
 <input type="checkbox" name="admin" value="si" ${p.admin ? 'checked' : ''} ${p.admin && p.id === usuarioNube()?.id ? 'disabled' : ''}></label>
 <div class="botones"><button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
 <button class="btn" type="submit">Guardar cuenta</button></div>
 </form>
 <div class="botones">
 <button class="btn sec" data-a="betaCuenta" data-id="${esc(p.id)}">${ico('entrada')} Gestionar acceso de prueba</button>
 ${p.admin ? '' : `<button class="btn rojo" data-a="adminUsuarioBorrar" data-id="${esc(p.id)}">${ico('papelera')} Borrar cuenta</button>`}
 </div>`);
}

// Copia una rutina global a las sesiones propias del usuario.
function rutinaCopiar(id) {
  const r = (ui.catalogos.rutina || []).find(x => x.id === id);
  if (!r) return;
  const ejercicios = (r.datos?.ejercicios || []).filter(e => porId[e.id]).map(e => ({ ...e, foco: false }));
  if (!ejercicios.length) { toast('Esa rutina no tiene ejercicios disponibles.'); return; }
  estado.misSesiones.push({ nombre: r.datos.nombre, ejercicios });
  guardar();
  ir(`programa/mia/${estado.misSesiones.length - 1}`);
  toast('Rutina copiada a Mis sesiones');
}

function ajBeta() {
  if (!soyDueno()) {
    return pagina({
      titulo: 'Personas de prueba', padre: 'ajustes',
      cuerpo: vacioMsg('candado', 'Sección privada', 'Solo la cuenta marcada como administradora puede repartir códigos de invitación.'),
    });
  }
  if (modoNube()) return ajBetaNube();
  const codigos = estado.beta?.codigos || [];
  const betas = usuarios.lista.filter(esBeta);
  return pagina({
    titulo: 'Personas de prueba', padre: 'ajustes', sub: 'Códigos de invitación validados en el servidor',
    cuerpo: `
 <div class="tarjeta">
 <h2>${ico('entrada')} Códigos de invitación en la nube</h2>
 <p class="tenue">Los códigos locales ya no se generan ni se canjean en el dispositivo. Entra con tu cuenta en la nube para crear códigos que valida el servidor. Quien ya tenía la beta local activada la conserva hasta su fecha de fin.</p>
 </div>
 ${codigos.length ? grupo('Códigos creados', codigos.map(c => `
 <div class="celda beta-codigo">
 <span class="ic violeta">${ico('entrada')}</span>
 <span class="celda-t"><b class="mono">${esc(c.codigo)}</b><small>${esc(etiquetaDuracion(c.dias))} · creado el ${fmtCorta(c.creado)}</small></span>
 <button class="icono peq con-texto" data-a="betaCopiar" data-codigo="${esc(c.codigo)}" title="Copiar" aria-label="Copiar código">${ico('lista')} Copiar</button>
 <button class="icono peq con-texto" data-a="betaBorrar" data-codigo="${esc(c.codigo)}" title="Borrar" aria-label="Borrar código">${ico('papelera')} Borrar</button>
 </div>`).join('')) : ''}
 ${grupo(modoNube() ? 'Cuentas de prueba' : 'Cuentas de prueba en este dispositivo', betas.length ? betas.map(u => `
 <a class="celda" href="#usuario/${u.id}">
 ${avatarHTML(u)}
 <span class="celda-t"><b>${esc(u.nombre)}</b><small>${esc(textoBeta(u))}</small></span>
 <span class="chev">›</span>
 </a>`).join('') : `<p class="tenue centro">${modoNube() ? 'Aquí aparecerán las cuentas de prueba que hayan entrado en este dispositivo.' : 'Todavía no hay cuentas de prueba aquí. Cada persona de prueba canjea su código en su propio móvil y crea allí su cuenta.'}</p>`)}
 <p class="tenue">${modoNube()
        ? 'El acceso de prueba se guarda en la cuenta de cada persona de prueba, en el servidor. Al terminar su tiempo, la cuenta se bloquea sola y sus datos se conservan.'
        : 'Las cuentas de prueba viven en el dispositivo de cada persona: aquí solo verás las que se hayan canjeado en este. Al terminar su tiempo, la cuenta se bloquea sola y sus datos se conservan.'}</p>
 `,
  });
}

function ajAcerca() {
  const swVer = VERSIONES.swInstalada || 'desconocida';
  const hayAct = hayActualizacionDisponible();
  const verDisp = VERSIONES.disponible;
  const swDisp = VERSIONES.swDisponible;
  const obligatoria = esActualizacionObligatoria();

  return pagina({
    titulo: 'Cómo funciona', padre: 'ajustes',
    cuerpo: `
 <div class="tarjeta"><h2>${ico('calendario')} Ciclos de ${SEMANAS_CICLO} semanas</h2>
 <p>El programa se organiza en tres fases de 4 semanas: <b class="f-A-t">acumulación</b> (más volumen), <b class="f-I-t">intensificación</b> (más carga) y <b class="f-R-t">realización</b> (menos repeticiones, más descanso). La última semana de cada fase es de descarga.</p></div>
 <div class="tarjeta"><h2>${ico('robot')} Cargas sugeridas</h2>
 <p>Si completas todas las series en lo alto del rango, la próxima vez te propone subir peso. Si te quedas corto, lo mantiene o lo baja un poco. Tu valoración al terminar (fácil, bien o duro) ajusta cuánto sube.</p></div>
 <div class="tarjeta"><h2>${ico('objetivo')} Músculos prioritarios</h2>
 <p>Sus ejercicios van al principio de la sesión, cuando estás más fresco, y llevan una serie extra. El resto del cuerpo se mantiene.</p></div>
 <div class="tarjeta"><h2>${ico('corazon')} Recuperación</h2>
 <p>Se estima con las series de cada músculo y las horas desde que lo entrenaste (de 36 a 72 horas).</p></div>
 <div class="tarjeta"><h2>${ico('manzana')} Nutrición</h2>
 <p>Registra lo que comes y bebes en el diario. DanTal calcula tus objetivos con la fórmula de Mifflin-St Jeor y te avisa de lo que te falta, separando siempre los datos reales de las estimaciones.</p></div>
 <div class="tarjeta"><h2>${ico('candado')} Seguridad</h2>
 <p>Puedes proteger la app con una contraseña que se guarda cifrada (cifrada) en este dispositivo. Si la olvidas, tienes tres formas de recuperar el acceso: la pregunta de seguridad, un código por correo o el código maestro.</p></div>
 <div class="tarjeta"><h2>${ico('paleta')} Iconos</h2>
 <p>Los iconos de los avatares y de la interfaz son del set <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a> (licencia ISC).</p></div>
 <div class="tarjeta"><h2>${ico('imagen')} Ilustraciones de ejercicios</h2>
 <p>Animaciones anatómicas de ejercicios por <a href="https://github.com/JahelCuadrado/ExerciseGymGifsDB" target="_blank" rel="noopener">Exercise Gym GIFs DB</a>; las miniaturas de inicio y fin salen de esas mismas animaciones o de imágenes anatómicas propias de DanTal. Mapa muscular por <a href="https://github.com/Jsplice/MuscleMap" target="_blank" rel="noopener">MuscleMap</a> (MIT).</p></div>
 <div class="tarjeta"><h2>${ico('recibo')} Datos, recetas y créditos</h2>
 <p>Datos de alimentos de <a href="https://fdc.nal.usda.gov" target="_blank" rel="noopener">USDA FoodData Central</a> (CC0), de los colaboradores de <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a> (<a href="https://opendatacommons.org/licenses/odbl/1.0/" target="_blank" rel="noopener">ODbL 1.0</a>) y, en algunos alimentos españoles, de AESAN/BEDCA Base de Datos Española de Composición de Alimentos v1.0 (2010). Recetas adaptadas de UniTools y propuestas de BioMuscleLab (CC BY-SA 4.0), con las fotos acreditadas a sus autores en los datos de cada receta. Los valores marcados como estimados o incompletos son una orientación, no un dato exacto.</p></div>
 <div class="tarjeta"><h2>${ico('candado')} Derechos de DanTal</h2>
 <p>© 2026 DanTal. Todos los derechos reservados. DanTal es para tu uso personal; su nombre, diseño, textos y contenidos propios no se pueden copiar ni usar comercialmente sin autorización. Los datos y materiales de terceros conservan sus licencias y créditos, recogidos en esta misma pantalla.</p></div>
 <div class="tarjeta"><h2>${ico('correo')} Contacto y privacidad</h2>
 <p>Para dudas, sugerencias o para ejercer tus derechos de privacidad, escribe a <a href="mailto:dantal.admin@gmail.com">dantal.admin@gmail.com</a>. También puedes abrir la <a href="#ajustes/privacidad">política de privacidad</a> desde Perfil.</p></div>

 <div class="tarjeta">
 <h2>${ico('caja')} Versión y actualizaciones</h2>
 <div class="fila" style="gap:12px; flex-wrap:wrap; align-items:center;">
 <div><b>App instalada:</b> ${APP_VERSION}</div>
 <div><b>Versión interna:</b> ${swVer}</div>
 ${hayAct ? `
 <div style="color:var(--acento);"><b>Disponible:</b> ${verDisp} (SW ${swDisp || '?'})${obligatoria ? 'Obligatoria' : ''}</div>
 <button class="btn" data-a="actualizarApp">Actualizar ahora</button>
 ${!obligatoria ? '<button class="btn sec" data-a="actualizarMasTarde">Más tarde</button>' : ''}
 ` : `
 <div style="color:var(--exito);"><b>Al día:</b> tienes la última versión</div>
 <button class="btn sec" data-a="comprobarActualizaciones">Comprobar ahora</button>
 `}
 </div>
 <p class="tenue" style="margin-top:8px;"><a href="#ajustes/versiones" data-a="ir" data-v="ajustes/versiones">Ver historial de cambios completo</a></p>
 </div>

 <p class="tenue centro">${MARCA.nombre} · versión ${APP_VERSION} · ${modoNube() ? 'funciona sin conexión · tus entrenamientos siguen en tu dispositivo' : 'funciona sin conexión · tus datos no salen de tu dispositivo'}</p>
 `,
  });
}

// =====================================================================
// Páginas: historial de versiones
// =====================================================================
function ajVersiones() {
  const cambios = VERSIONES.changelog || [];
  const instalada = VERSIONES.instalada;

  return pagina({
    titulo: 'Historial de versiones', padre: 'ajustes', sub: `Versión actual: ${instalada}`,
    cuerpo: `
 <div class="tarjeta">
 <h2>${ico('lista')} Versión instalada</h2>
 <div class="fila" style="gap:12px; flex-wrap:wrap; align-items:center;">
 <div><b>App:</b> ${instalada}</div>
 <div><b>Versión interna:</b> ${VERSIONES.swInstalada || 'desconocida'}</div>
 <div><b>Última comprobación:</b> ${VERSIONES.ultimaComprobacion ? formatearFechaHora(VERSIONES.ultimaComprobacion) : 'nunca'}</div>
 </div>
 ${hayActualizacionDisponible() ? `
 <div style="margin-top:12px; padding:10px; background:var(--acento-bg); border-radius:8px;">
 <b>${ico('aviso')} Nueva versión disponible:</b> ${VERSIONES.disponible} (SW ${VERSIONES.swDisponible || '?'})
 ${esActualizacionObligatoria() ? ' · <b style="color:var(--error);">Actualización obligatoria</b>' : ''}
 <div class="fila" style="margin-top:8px;">
 <button class="btn" data-a="actualizarApp">Actualizar ahora</button>
 ${!esActualizacionObligatoria() ? '<button class="btn sec" data-a="actualizarMasTarde">Más tarde</button>' : ''}
 <button class="btn sec" data-a="comprobarActualizaciones">Recomprobar</button>
 </div>
 </div>
 ` : `
 <div style="margin-top:12px; padding:10px; background:var(--exito-bg); border-radius:8px;">
 <b>${ico('hecho')} Tienes la última versión</b> (${instalada})
 <button class="btn sec" style="margin-top:8px;" data-a="comprobarActualizaciones">Comprobar actualizaciones</button>
 </div>
 `}
 </div>

 <div class="tarjeta">
 <h2>${ico('nota')} Historial de cambios</h2>
 ${cambios.length === 0 ? '<p class="tenue">Cargando historial…</p>' : cambios.map(c => `
 <div style="margin-bottom:16px; padding-bottom:16px; border-bottom:1px solid var(--borde);">
 <div class="fila" style="justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
 <h3 style="margin:0;">${c.title}</h3>
 <span class="tenue">${formatearFecha(c.date)} · v${c.version} · SW ${c.swVersion}</span>
 </div>
 <ul style="margin:8px 0 0 1.2rem; padding:0;">
 ${c.changes.map(ch => `<li>${ch}</li>`).join('')}
 </ul>
 </div>
 `).join('')}
 ${cambios.length === 0 ? '' : '<p class="tenue">Las versiones anteriores a 2.26 se documentan en el historial de cambios guardados.</p>'}
 </div>

 <p class="tenue centro">${MARCA.nombre} · versión ${APP_VERSION}</p>
 `,
  });
}

// =====================================================================
// Páginas: importar datos de salud
// =====================================================================
function ajSalud() {
  return pagina({
    titulo: 'Datos de salud', padre: 'ajustes', sub: 'Peso, medidas y actividad desde otra app',
    cuerpo: `
 <div class="tarjeta">
 <h2>${ico('bandeja')} Trae tus datos desde otra app</h2>
 <p>Exporta de <b>Google Fit</b>, <b>Health Connect</b>, tu reloj o cualquier app de salud un archivo <b>CSV</b> o <b>JSON</b>, y DanTal leerá el <b>peso</b>, la <b>grasa</b>, los <b>perímetros</b> y la <b>actividad diaria</b> (pasos, distancia y calorías) que encuentre.</p>
 <p class="tenue">Los días que ya tenías se completan sin borrar nada; los días nuevos se añaden. La actividad de un día se actualiza con el valor más reciente.</p>
 <label class="btn" for="archivoSalud">${ico('documento')} Elegir archivo CSV (hoja de cálculo) o JSON (archivos de datos de otra aplicación)</label>
 <input id="archivoSalud" type="file" accept=".csv,text/csv,.json,application/json" data-a="importarSalud" hidden>
 </div>
 <div class="tarjeta">
 <h2>${ico('repetir')} Sincronizar automáticamente</h2>
 <p>Si prefieres no importar a mano, pega aquí la dirección de una <b>hoja de Google publicada como CSV</b> (o de cualquier archivo CSV (hoja de cálculo)/JSON en internet). DanTal la leerá sola y traerá los datos nuevos.</p>
 <form id="formSaludFuente">
 <label class="campo">Dirección web<input type="url" name="url" value="${esc(estado.saludUrl || '')}" placeholder="https://docs.google.com/spreadsheets/d/e/…/pub?output=csv" inputmode="url" autocomplete="off"></label>
 <div class="botones">
 <button class="btn" type="submit">Guardar dirección</button>
 ${estado.saludUrl ? '<button class="btn sec" type="button" data-a="syncSalud">' + ico('sincronizar') + ' Sincronizar ahora</button>' : ''}
 </div>
 </form>
 ${estado.saludUrl ? `<p class="tenue">Última sincronización: ${estado.saludSync ? fmtFechaHora(estado.saludSync) : 'todavía no'}. Se intenta sola al abrir la app, como mucho una vez por hora. Deja la dirección vacía para desactivarla.</p>` : ''}
 </div>
 <div class="tarjeta">
 <h2>${ico('brujula')} Qué columnas reconozco</h2>
 <p class="tenue">Fecha: <b>fecha · date · day</b>. Peso: <b>peso · weight</b>. Grasa: <b>grasa · body fat</b>. Perímetros: <b>cintura/waist</b>, <b>pecho/chest</b>, <b>cadera/hip</b>, <b>brazo/arm</b>, <b>muslo/thigh</b>.</p>
 <p class="tenue">Actividad: <b>pasos/steps</b>, <b>distancia/distance</b> (la paso a km), <b>calorías/calories</b> y <b>minutos activos/active minutes</b>.</p>
 <p class="tenue">Admite decimales con coma o punto, fechas como <b>2026-11-17</b> o <b>17/11/2026</b>, y pesos en libras (los convierto a kilos).</p>
 </div>
 <p class="tenue">${ico('candado')} El archivo se lee aquí mismo, en tu dispositivo. No se sube a ningún sitio.</p>
 `,
  });
}

async function importarSalud(file) {
  try {
    const r = interpretarSalud(await file.text(), file.name);
    if (!r.ok) { toast(r.error, { ms: 7000 }); return; }
    const hayM = (r.filas || []).length, hayA = (r.actividad || []).length;
    const partes = [];
    if (hayM) partes.push(`${hayM} ${hayM === 1 ? 'día' : 'días'} de peso y medidas (${r.campos.map(k => MEDIDAS_CAMPOS[k].nombre).join(', ')})`);
    if (hayA) partes.push(`${hayA} ${hayA === 1 ? 'día' : 'días'} de actividad (${r.camposAct.map(k => ACTIVIDAD_CAMPOS[k].nombre).join(', ')})`);
    const copiaM = (estado.medidas || []).map(m => ({ ...m }));
    const copiaA = (estado.actividad || []).map(a => ({ ...a }));
    const prevM = hayM ? fusionarMedidas(copiaM, r.filas) : { nuevas: 0, completadas: 0 };
    const prevA = hayA ? fusionarActividad(copiaA, r.actividad) : { nuevas: 0, actualizadas: 0 };
    const detalle = [];
    if (hayM) detalle.push(`${prevM.nuevas} ${prevM.nuevas === 1 ? 'día nuevo' : 'días nuevos'} y ${prevM.completadas} completados de peso y medidas`);
    if (hayA) detalle.push(`${prevA.nuevas} ${prevA.nuevas === 1 ? 'día nuevo' : 'días nuevos'} y ${prevA.actualizadas} actualizados de actividad`);
    if (!await confirmar(`He leído ${partes.join(' y ')}. Se añadirán: ${detalle.join('; ')}. Tus datos no se borran.`,
      { titulo: '¿Importar estos datos?', ok: 'Importar' })) return;
    conDeshacer('Datos de salud importados', () => {
      if (hayM) fusionarMedidas(estado.medidas || (estado.medidas = []), r.filas);
      if (hayA) fusionarActividad(estado.actividad || (estado.actividad = []), r.actividad);
    });
    ir(hayM ? 'seguimiento/medidas' : 'seguimiento/pasos');
  } catch {
    toast('No he podido leer ese archivo.');
  }
}

// =====================================================================
// Perfil → Conexiones · Google Health (paso 4, 2.62)
// ---------------------------------------------------------------------
// La conexión vive en el servidor (Edge Function `google-health`): el
// acceso a Google nunca llega a este dispositivo. Aquí solo se guarda
// el estado visible (conectado, última sincronización) y los datos ya
// traídos, fusionados con js/salud.js sin pisar lo apuntado a mano.
// =====================================================================
let googleHealthEnCurso = false;
// Prueba de vinculación: la devuelve «conectar» y vive SOLO en
// sessionStorage de esta pestaña hasta confirmar al volver de Google.
// Ojo PWA: si al volver se abre otro contexto (navegador externo en
// vez de la app instalada, o pestaña nueva), sessionStorage estará
// vacío y la confirmación fallará cerrada: habrá que conectar de
// nuevo desde la app. No se guarda en localStorage a propósito: la
// prueba no debe sobrevivir a la pestaña que empezó la conexión.
const CLAVE_GH_VINCULACION = 'dantal:google-health-vinculacion';
let ghConfirmando = false;

function guardarEstadoGoogleHealth(datos) {
  estado.saludGoogle = { ...vacio().saludGoogle, ...(estado.saludGoogle || {}), ...datos };
  guardar();
}

async function refrescarEstadoGoogleHealth() {
  if (!modoNube() || !haySesionNube() || googleHealthEnCurso) return;
  googleHealthEnCurso = true;
  try {
    const r = await googleHealthNube('estado');
    guardarEstadoGoogleHealth({
      conectado: Boolean(r.conectado),
      estado: r.estado || '',
      conectadoEn: r.conectadoEn || '',
      ultimaSincronizacion: r.ultimaSincronizacion || '',
      ultimoError: r.ultimoError || '',
    });
    if (ruta() === 'ajustes/conexiones' || ruta() === 'ajustes') render();
  } catch { /* sin conexión: se muestra el último estado conocido */ }
  finally { googleHealthEnCurso = false; }
}

// Al volver de Google, la dirección trae ?google-health=…: se limpia y
// se avisa. Si antes toca aceptar la política nueva, el aviso espera.
function capturarRetornoGoogleHealth() {
  const params = new URLSearchParams(location.search || '');
  const resultado = params.get('google-health');
  if (resultado) {
    ui.avisoGoogleHealth = resultado;
    // Confirmación de un solo uso del callback: se retira de la
    // dirección al momento y queda solo en memoria hasta confirmar.
    ui.ghConfirmacion = params.get('gh-confirmacion') || '';
    params.delete('google-health');
    params.delete('gh-confirmacion');
    const resto = params.toString();
    history.replaceState(null, '', location.pathname + (resto ? `?${resto}` : '') + location.hash);
  }
  if (ui.avisoGoogleHealth && !debeReaceptar() && desbloqueado) {
    const r = ui.avisoGoogleHealth;
    ui.avisoGoogleHealth = '';
    if (r === 'confirmar') {
      confirmarGoogleHealth(ui.ghConfirmacion || '');
      ui.ghConfirmacion = '';
    } else if (r === 'conectado') {
      toast('Google Health conectado. Traigo tus últimos 30 días…', { ms: 6000 });
      refrescarEstadoGoogleHealth().then(() => sincronizarGoogleHealth());
    } else if (r === 'cancelado') {
      toast('Conexión cancelada: no se ha conectado nada.', { ms: 6000 });
    } else {
      toast('No se pudo conectar Google Health. Inténtalo de nuevo.', { ms: 7000 });
    }
  }
}

async function confirmarGoogleHealth(confirmacion) {
  if (ghConfirmando) return;
  let vinculacion = '';
  try { vinculacion = sessionStorage.getItem(CLAVE_GH_VINCULACION) || ''; } catch { vinculacion = ''; }
  if (!vinculacion || !confirmacion) {
    try { sessionStorage.removeItem(CLAVE_GH_VINCULACION); } catch { /* da igual */ }
    toast('No se ha podido confirmar Google Health: la conexión se empezó en otro navegador o pestaña. Conéctalo de nuevo desde esta app.', { ms: 9000 });
    return;
  }
  ghConfirmando = true;
  try {
    await googleHealthNube('confirmar', { vinculacion, confirmacion });
    try { sessionStorage.removeItem(CLAVE_GH_VINCULACION); } catch { /* da igual */ }
    toast('Google Health conectado. Traigo tus últimos 30 días…', { ms: 6000 });
    refrescarEstadoGoogleHealth().then(() => sincronizarGoogleHealth());
  } catch (e) {
    toast(e?.message || 'No se pudo confirmar Google Health. Vuelve a conectar.', { ms: 9000 });
  } finally { ghConfirmando = false; }
}

async function conectarGoogleHealth() {
  if (!document.getElementById('ghConsentimiento')?.checked) {
    toast('Marca primero la casilla: sin tu consentimiento no se conecta nada.', { ms: 7000 });
    return;
  }
  // Consentimiento explícito de la finalidad, registrado antes de salir
  // hacia Google. Las demás finalidades elegidas se conservan.
  const c = consentimiento(estado);
  const finalidades = [...new Set([...(c?.finalidades || []), 'google_health'])];
  estado.rgpd = registrarConsentimiento(true, { finalidades });
  guardar();
  try {
    const r = await googleHealthNube('conectar', { retorno: location.origin + location.pathname });
    if (!r?.url || !r?.vinculacion) throw new Error('sin url');
    // Sin poder guardar la prueba en esta pestaña no se sale a
    // Google: al volver no se podría confirmar y quedaría pendiente.
    try { sessionStorage.setItem(CLAVE_GH_VINCULACION, r.vinculacion); }
    catch { throw new Error('Este navegador no deja guardar la prueba de conexión en esta pestaña. Prueba desde la app instalada o sin modo privado.'); }
    location.href = r.url;
  } catch (e) {
    toast(e?.message && e.message !== 'sin url' ? e.message
      : 'No se pudo empezar la conexión. Revisa tu conexión e inténtalo de nuevo.', { ms: 7000 });
  }
}

async function sincronizarGoogleHealth() {
  if (googleHealthEnCurso) return;
  if (!finalidadAutorizada(estado, 'google_health')) {
    toast('La finalidad Google Health está apagada en Privacidad: no se lee nada de Google. Vuelve a autorizarla en Conexiones o desconecta.', { ms: 8000 });
    render();
    return;
  }
  googleHealthEnCurso = true;
  try {
    const hoyF = hoy();
    const ultima = estado.saludGoogle?.ultimaSincronizacion;
    // Primera vez: 30 días. Después: desde 2 días antes de la última
    // sincronización (solape para días que el reloj completa tarde),
    // sin pasar de 31 días por petición.
    let desde = ultima ? sumarDias(ultima.slice(0, 10), -2) : sumarDias(hoyF, -29);
    const minimo = sumarDias(hoyF, -30);
    if (desde < minimo) desde = minimo;
    const r = await googleHealthNube('sincronizar', { desde, hasta: sumarDias(hoyF, 1) });
    const rm = fusionarMedidasGoogle(estado.medidas || (estado.medidas = []), r.medidas || []);
    const ra = fusionarActividadGoogle(estado.actividad || (estado.actividad = []), r.actividad || []);
    estado.medidas.sort((a, b) => a.fecha.localeCompare(b.fecha));
    estado.actividad.sort((a, b) => a.fecha.localeCompare(b.fecha));
    guardarEstadoGoogleHealth({
      conectado: true, estado: 'conectada',
      ultimaSincronizacion: r.ultimaSincronizacion || new Date().toISOString(),
      ultimoError: (r.avisos || []).join(' '),
    });
    const dias = rm.nuevas + rm.actualizadas + ra.nuevas + ra.actualizadas;
    const respetados = rm.respetadas + ra.respetadas;
    toast(dias
      ? `Google Health sincronizado: ${dias} ${dias === 1 ? 'día' : 'días'} con datos nuevos o actualizados${respetados ? `; ${respetados} valores tuyos se han respetado` : ''}.`
      : 'Google Health sincronizado: sin datos nuevos.', { ms: 7000 });
    if (r.avisos?.length) setTimeout(() => toast(r.avisos.join(' '), { ms: 9000 }), 600);
    render();
  } catch (e) {
    if (e?.message?.includes('caducado')) {
      guardarEstadoGoogleHealth({ estado: 'caducada', ultimoError: e.message });
    }
    toast(e?.message || 'No se pudo sincronizar Google Health.', { ms: 8000 });
    render();
  } finally { googleHealthEnCurso = false; }
}

function autorizarGoogleHealth() {
  if (!document.getElementById('ghConsentimiento')?.checked) {
    toast('Marca primero la casilla: sin tu consentimiento no se lee nada de Google.', { ms: 7000 });
    return;
  }
  const c = consentimiento(estado);
  const finalidades = [...new Set([...(c?.finalidades || []), 'google_health'])];
  estado.rgpd = registrarConsentimiento(true, { finalidades });
  guardar();
  sincronizarGoogleHealth();
}

async function desconectarGoogleHealth() {
  if (!await confirmar('Se cortará el acceso de DanTal a tu Google Health y se borrará la conexión del servidor. Los datos ya traídos se quedan en DanTal hasta que los borres tú.',
    { titulo: '¿Desconectar Google Health?', ok: 'Desconectar' })) return;
  try {
    const r = await googleHealthNube('desconectar');
    guardarEstadoGoogleHealth({ conectado: false, estado: '', conectadoEn: '', ultimoError: '' });
    toast(r?.aviso || 'Google Health desconectado.', { ms: 7000 });
  } catch (e) {
    toast(e?.message || 'No se pudo desconectar. Inténtalo de nuevo.', { ms: 7000 });
  }
  render();
}

async function borrarImportadoGoogleHealth() {
  if (!await confirmar('Se borrarán solo los valores traídos de Google Health (pasos, sueño, peso…). Lo que apuntaste a mano o importaste de un archivo no se toca.',
    { titulo: '¿Borrar lo traído de Google Health?', ok: 'Borrar', peligro: true })) return;
  const r = borrarGoogleHealth(estado.medidas || [], estado.actividad || []);
  guardar();
  toast(r.campos
    ? `Borrados ${r.campos} valores de Google Health${r.dias ? ` (${r.dias} días que solo tenían esos datos)` : ''}.`
    : 'No había datos de Google Health que borrar.', { ms: 7000 });
  render();
}

function ajConexiones() {
  if (modoNube() && haySesionNube()
    && Date.now() - (ui.ghEstadoPedido || 0) > 30000) {
    ui.ghEstadoPedido = Date.now();
    refrescarEstadoGoogleHealth();
  }
  const g = estado.saludGoogle || vacio().saludGoogle;
  const autorizado = finalidadAutorizada(estado, 'google_health');
  const hayImportado = hayGoogleHealth(estado.medidas, estado.actividad);
  let cuerpo;
  if (!modoNube() || !haySesionNube()) {
    cuerpo = `<div class="tarjeta">
 <h2>${ico('corazon')} Google Health</h2>
 <p>Para conectar tu reloj hace falta tu <b>cuenta de DanTal en la nube</b>: la conexión con Google se guarda en el servidor, nunca en este dispositivo, y así tus datos llegan a cualquier móvil donde entres.</p>
 <p class="tenue">Sin cuenta también puedes traer datos importando un archivo en «Datos de salud».</p>
 <div class="botones"><a class="btn" href="#login">Entrar con mi cuenta</a>
 <a class="btn sec" href="#ajustes/salud">Datos de salud</a></div>
 </div>`;
  } else if (g.conectado) {
    cuerpo = `<div class="tarjeta">
 <div class="fila"><div><h2>${ico('corazon')} Google Health</h2>
 <p class="tenue">${g.estado === 'caducada'
    ? 'El acceso ha caducado: vuelve a conectarlo para seguir trayendo datos.'
    : 'Conectado. DanTal solo lee: nunca escribe en tu Google Health.'}</p></div>
 <span class="chip">${g.estado === 'caducada' ? 'Caducado' : 'Conectado'}</span></div>
 <p class="tenue">Última sincronización: ${g.ultimaSincronizacion ? fmtFechaHora(g.ultimaSincronizacion) : 'todavía no'}.</p>
 ${g.ultimoError ? `<p class="aviso" role="status">${esc(g.ultimoError)}</p>` : ''}
 <div class="botones">
 ${g.estado !== 'caducada' && !autorizado
    ? `<p class="aviso" role="status">La finalidad Google Health está apagada en Privacidad, así que no se lee nada de Google. Puedes volver a autorizarla aquí o desconectar.</p>
 <label class="interruptor"><span><b>Consiento leer mis datos de Google Health</b><br><small class="tenue">Pasos, distancia, calorías, minutos activos, peso, grasa, sueño y pulso en reposo, solo en lectura.</small></span>
 <input type="checkbox" id="ghConsentimiento"></label>
 <button class="btn" data-a="ghAutorizar">${ico('sincronizar')} Autorizar y sincronizar</button>`
    : g.estado === 'caducada'
    ? `<label class="interruptor"><span><b>Consiento conectar Google Health</b><br><small class="tenue">Leer pasos, distancia, calorías, minutos activos, peso, grasa, sueño y pulso en reposo.</small></span>
 <input type="checkbox" id="ghConsentimiento" ${autorizado ? 'checked' : ''}></label>
 <button class="btn" data-a="ghConectar">${ico('repetir')} Volver a conectar</button>`
    : `<button class="btn" data-a="ghSincronizar">${ico('sincronizar')} Sincronizar ahora</button>`}
 <button class="btn sec" data-a="ghDesconectar">Desconectar</button>
 ${hayImportado ? '<button class="btn sec" data-a="ghBorrarImportado">Borrar lo traído de Google Health</button>' : ''}
 </div>
 </div>
 <div class="tarjeta">
 <h2>${ico('brujula')} Qué se trae</h2>
 <p class="tenue">Pasos, distancia, calorías totales del día (incluyen el gasto en reposo que estima Google), minutos activos (actividad moderada e intensa), peso, grasa corporal, sueño de la noche y pulso en reposo. La primera vez se traen 30 días; después, lo nuevo con dos días de solape. Lo que apuntes a mano manda: la sincronización no lo pisa. Las sesiones de ejercicio del reloj no se traen, para no duplicar tus entrenamientos.</p>
 <p class="tenue">Mientras la conexión esté en modo prueba en Google, el acceso puede caducar a los 7 días: si pasa, aquí podrás volver a conectar en un toque.</p>
 </div>`;
  } else {
    cuerpo = `<div class="tarjeta">
 <h2>${ico('corazon')} Conecta Google Health</h2>
 <p>Si usas un reloj con Google Health, DanTal puede traer solo tus <b>pasos, distancia, calorías, minutos activos, peso, grasa, sueño y pulso en reposo</b>, sin apuntarlos a mano. Solo lectura: DanTal nunca escribe en tu Google Health.</p>
 <p class="tenue">La primera sincronización trae 30 días. Lo que apuntes a mano manda y no se pisa. Podrás desconectar y borrar lo traído cuando quieras, desde esta misma pantalla.</p>
 <p class="tenue">Mientras la conexión esté en modo prueba en Google, el acceso puede caducar a los 7 días y habrá que volver a conectar.</p>
 <label class="interruptor"><span><b>Consiento conectar Google Health</b><br><small class="tenue">Autorizo a DanTal a leer esos datos de mi cuenta de Google para mostrarlos en la app, como explica la <a href="#ajustes/privacidad">política de privacidad</a>. Puedo retirar este consentimiento desconectando aquí o en Privacidad.</small></span>
 <input type="checkbox" id="ghConsentimiento" ${autorizado ? 'checked' : ''}></label>
 <div class="botones"><button class="btn" data-a="ghConectar">${ico('repetir')} Conectar con Google</button>
 ${hayImportado ? '<button class="btn sec" data-a="ghBorrarImportado">Borrar lo traído de Google Health</button>' : ''}</div>
 <p class="tenue">${ico('candado')} Google te pedirá permiso en su pantalla. El acceso queda guardado cifrado en el servidor de DanTal; nunca llega a este dispositivo.</p>
 </div>`;
  }
  return pagina({
    titulo: 'Conexiones', padre: 'ajustes', sub: 'Google Health y tus datos de salud',
    cuerpo: `${cuerpo}
 <div class="tarjeta">
 <h2>${ico('bandeja')} Otras formas de traer datos</h2>
 <p class="tenue">Importar un archivo CSV o JSON, o sincronizar una hoja publicada, sigue en «Datos de salud».</p>
 <div class="botones"><a class="btn sec" href="#ajustes/salud">Datos de salud</a></div>
 </div>`,
  });
}

// =====================================================================
// Páginas: ideas e incidencias («¿Una idea o un problema?»)
// =====================================================================
function cambiarEstadoInc(id, estado) {
  const inc = cargarIncidencias();
  const item = inc.items.find(i => i.id === id);
  if (item) item.estado = estado;
  guardarIncidencias(inc);
  if (item?.servidorId && haySesionNube()) actualizarIncidenciaAdminNube(item.servidorId, estado, item.respuesta || '').catch(() => {});
}

async function borrarIncidencia(id) {
  const item = cargarIncidencias().items.find(i => i.id === id);
  if (!item) return;
  if (!await confirmar(`Se borrará «${item.titulo}». No se puede deshacer.`, { titulo: '¿Borrar el mensaje?', ok: 'Borrar', peligro: true })) return;
  conDeshacerInc('Mensaje borrado', () => { const inc = cargarIncidencias(); inc.items = inc.items.filter(i => i.id !== id); guardarIncidencias(inc); });
}

function incCard(i) {
  const nuevo = i.estado === 'nueva';
  const escalada = i.estado === 'escalada';
  const resuelta = i.estado === 'resuelta';
  const est = ESTADOS_INCIDENCIA[i.estado] || { nombre: i.estado, icono: 'nota' };
  return `<div class="tarjeta ${nuevo || escalada ? 'activo' : ''}">
 <div class="fila"><b>${icoDe(TIPOS_INCIDENCIA[i.tipo]?.icono || 'nota')} ${esc(i.titulo)}</b><span class="badge ${nuevo || escalada ? 'prim' : ''}">${icoDe(est.icono)} ${esc(est.nombre)}</span></div>
 <div class="badges"><span class="badge">${esc(nombreCategoria(i.categoria))}</span><span class="badge">${esc(i.autorNombre)}</span><span class="badge">${fmtCorta(i.fecha)}</span></div>
 <p style="white-space:pre-wrap">${esc(i.texto)}</p>
 ${escalada ? `<p class="tenue">${ico('mano')} Pide tu permiso${i.triage?.motivo ? ` · ${esc(i.triage.motivo)}` : ''}${i.triage?.porIA ? ' · IA' : ''}</p>` : ''}
 ${resuelta && i.respuesta ? `<p class="respuesta-inc">${ico('chat')} ${esc(i.respuesta)}</p>` : ''}
 <div class="botones">
 ${escalada ? `<button class="btn" data-a="incAprobar" data-id="${i.id}">${ico('hecho')} Aprobar y resolver</button>
 <button class="btn sec" data-a="incRechazar" data-id="${i.id}">${ico('mano')} No por ahora</button>` : ''}
 ${nuevo ? `<button class="btn sec" data-a="incLeida" data-id="${i.id}">${ico('ojo')} Leída</button>` : ''}
 ${!['resuelta','hecha'].includes(i.estado) && !escalada ? `<button class="btn sec" data-a="incSolucionado" data-id="${i.id}">${ico('hecho')} Marcar solucionado</button>` : ''}
 ${i.estado !== 'archivada' ? `<button class="btn sec" data-a="incArchivar" data-id="${i.id}">${ico('caja')} Archivar</button>` : ''}
 <button class="btn sec" data-a="incCopiar" data-id="${i.id}">${ico('lista')} Copiar</button>
 <button class="btn peligro" data-a="incBorrar" data-id="${i.id}">${ico('papelera')} Borrar</button>
 </div>
 </div>`;
}

// Bloque 3 (A+C): globo redondo con bombilla, desactivable en Perfil →
// Ayuda. No sale en el propio formulario ni sin sesión con plan.
function globoIdea() {
  if (!coachFijoVisible() || estado.ajustes.globoIdea === false || ruta() === 'ajustes/idea') return '';
  return `<a class="globo-idea" href="#ajustes/idea" aria-label="¿Una idea o un problema?" title="¿Una idea o un problema?">${ico('bombilla')}</a>`;
}
const tarjetaIdea = () => `<a class="tarjeta enlace-tarjeta tarjeta-idea" href="#ajustes/idea">
  <span class="ic amarillo">${ico('bombilla')}</span>
  <span class="celda-t"><b>¿Una idea o un problema?</b><small>Cuéntame qué mejorar o qué no funciona; te aviso aquí cuando esté resuelto.</small></span>
  <span class="chev" aria-hidden="true">›</span></a>`;
// Envío a Supabase con cola local: sin sesión, sin red o sin SQL aún
// ejecutado, el mensaje queda «pendiente» en este dispositivo y se
// reintenta al abrir el formulario/bandeja. Nunca se pierde ni se
// da por enviado sin respuesta del servidor.
async function sincronizarIncidencias() {
  if (!haySesionNube()) return false;
  try {
    const datos = cargarIncidencias();
    for (const item of datos.items.filter(i => i.envio !== 'enviada')) {
      const fila = await enviarIncidenciaNube(item);
      actualizarIncidencia(item.id, { envio: 'enviada', servidorId: fila?.id || null });
    }
    const filas = soyDueno() ? await listarIncidenciasAdminNube() : await listarMisIncidenciasNube();
    fusionarIncidenciasServidor(filas);
    return true;
  } catch { return false; }
}
let sincronizandoInc = false;
function sincronizarIncidenciasYRepintar() {
  if (sincronizandoInc || !haySesionNube()) return;
  sincronizandoInc = true;
  // Solo repintar si la sincronización cambió algo: repintar siempre
  // relanzaba la sincronización al pintar (ajIdea la llama) y cerraba
  // el plegable «Tus mensajes» nada más tocarlo (captura 2026-12-30).
  const antes = JSON.stringify(cargarIncidencias().items);
  sincronizarIncidencias().then(ok => {
    sincronizandoInc = false;
    if (ok && JSON.stringify(cargarIncidencias().items) !== antes
      && ['ajustes/idea','ajustes/incidencias'].includes(ruta())) render();
  });
}
// El estado abierto de «Tus mensajes» se recuerda al tocarlo: cualquier
// repintado posterior (sincronización, filtros) lo respeta en vez de
// volver a plegarlo. toggle no burbujea en todos los navegadores: captura.
document.addEventListener('toggle', ev => {
  if (ev.target?.classList?.contains('tus-mensajes')) ui.incMensajesAbierto = ev.target.open;
}, true);

// Aviso para el dueño en la pantalla de inicio: mensajes sin leer.
function avisoIncidencias() {
  if (!soyDueno()) return '';
  const n = contarNuevas();
  const esc = contarEscaladas();
  if (!n && !esc) return '';
  const partes = [];
  if (n) partes.push(n === 1 ? '1 mensaje nuevo' : `${n} mensajes nuevos`);
  if (esc) partes.push(esc === 1 ? '1 pide tu permiso' : `${esc} piden tu permiso`);
  return `<a class="tarjeta enlace-tarjeta aviso-inc" href="#ajustes/incidencias">
 <div class="fila"><b>${ico('bandeja')} Tienes ${partes.join(' y ')}</b><span class="chev">›</span></div>
 <p class="tenue">Ideas y problemas enviados por los usuarios de este dispositivo.</p>
 </a>`;
}


// «Tus mensajes» plegado por defecto (captura de Daniel, 2026-12-30
// 18:13): con muchos mensajes la pantalla se hacía interminable.
// Contador y resumen en la pestaña, filtros por estado, tandas de 10,
// «Solucionado» identificado con fecha y respuesta, y eliminar con
// confirmación. El formulario queda siempre primero y visible.
const estadoVisibleInc = i => ['resuelta','hecha'].includes(i.estado)
  ? { nombre: 'Solucionado', icono: 'hecho', clase: 'ok' }
  : i.estado === 'archivada' ? { nombre: 'Archivado', icono: 'caja', clase: '' }
  : i.estado === 'nueva' ? { nombre: 'Nueva', icono: 'nuevo', clase: 'prim' }
  : { nombre: 'En revisión', icono: 'ojo', clase: '' };
const esSolucionadoInc = i => ['resuelta','hecha'].includes(i.estado);
function htmlTusMensajes(mios) {
  const ordenados = [...mios].sort((x, y) => String(y.fecha).localeCompare(String(x.fecha)));
  const pendientes = ordenados.filter(i => !esSolucionadoInc(i) && i.estado !== 'archivada').length;
  const solucionados = ordenados.filter(esSolucionadoInc).length;
  const filtro = ui.incFiltroMios || 'pendientes';
  const lista = ordenados.filter(i => filtro === 'todos' ? true
    : filtro === 'solucionados' ? esSolucionadoInc(i)
    : !esSolucionadoInc(i) && i.estado !== 'archivada');
  const ver = ui.incVerMios || 10;
  const chip = (f, txt) => `<button type="button" class="chip ${filtro === f ? 'on' : ''}" data-a="incFiltroMios" data-f="${f}">${txt}</button>`;
  return `<details class="tarjeta plegable tus-mensajes" ${ui.incMensajesAbierto ? 'open' : ''}>
 <summary>Tus mensajes (${ordenados.length}) · ${pendientes} pendiente${pendientes === 1 ? '' : 's'} · ${solucionados} solucionado${solucionados === 1 ? '' : 's'}</summary>
 <div class="chips">${chip('pendientes', `Pendientes (${pendientes})`)}${chip('solucionados', `Solucionados (${solucionados})`)}${chip('todos', `Todos (${ordenados.length})`)}</div>
 ${lista.length ? lista.slice(0, ver).map(i => { const est = estadoVisibleInc(i); return `<div class="tarjeta ${esSolucionadoInc(i) ? 'activo' : ''}">
  <div class="fila"><b>${icoDe(TIPOS_INCIDENCIA[i.tipo]?.icono || 'nota')} ${esc(i.titulo)}</b><span class="badge ${est.clase}">${icoDe(est.icono)} ${est.nombre}</span></div>
  <div class="badges"><span class="badge">${esc(nombreCategoria(i.categoria))}</span><span class="badge">${fmtCorta(i.fecha)}</span></div>
  ${esSolucionadoInc(i) ? `<p class="respuesta-inc">${ico('hecho')} <b>Solucionado</b>${i.resueltoEn ? ` el ${fmtCorta(i.resueltoEn)}` : ''} por servicio técnico.${i.respuesta ? ` ${esc(i.respuesta)}` : ''}</p>` : ''}
  <p class="tenue">${i.envio === 'enviada' ? 'Enviado al servidor' : 'Pendiente de enviar desde este dispositivo'}</p>
  ${i.estado === 'resuelta' && !i.confirmacion ? `<p><b>¿Quedó resuelto?</b></p><div class="botones"><button class="btn" data-a="incConfirmar" data-id="${i.id}" data-v="si">Sí, resuelto</button><button class="btn sec" data-a="incConfirmar" data-id="${i.id}" data-v="no">No, sigue pasando</button></div>` : ''}
  ${i.confirmacion ? `<p class="tenue">${i.confirmacion === 'confirmada' ? 'Confirmaste que quedó resuelto.' : 'Avisaste de que sigue pasando; vuelve a revisión.'}</p>` : ''}
  <div class="botones"><button class="btn peligro" data-a="incBorrarMio" data-id="${i.id}">${ico('papelera')} Eliminar</button></div>
 </div>`; }).join('') : '<p class="tenue">No tienes mensajes en este apartado.</p>'}
 ${lista.length > ver ? `<button class="btn sec bloque" data-a="incVerMasMios">Ver más (${lista.length - ver} más)</button>` : ''}
 </details>`;
}
async function borrarMiMensaje(id) {
  const item = cargarIncidencias().items.find(i => i.id === id);
  if (!item) return;
  if (!await confirmar(`Se eliminará «${item.titulo}» de tus mensajes${item.servidorId ? ' y del servidor' : ''}. No se puede deshacer.`,
    { titulo: '¿Eliminar este mensaje?', ok: 'Eliminar', peligro: true })) return;
  if (item.servidorId && haySesionNube()) {
    try { await borrarMiIncidenciaNube(item.servidorId); }
    catch { toast('No se ha podido eliminar del servidor. El mensaje sigue en tu lista; inténtalo de nuevo cuando haya conexión.', { ms: 8000 }); return; }
  }
  const inc = cargarIncidencias(); inc.items = inc.items.filter(i => i.id !== id); guardarIncidencias(inc);
  render(); toast('Mensaje eliminado');
}

// Formulario para que cualquier usuario cuente una idea o un problema.
function ajIdea() {
  sincronizarIncidenciasYRepintar();
  const yo = usuarioActual();
  const d = cargarIncidencias();
  const mios = d.items.filter(i => i.autorId === yo.id);
  return pagina({
    titulo: '¿Una idea o un problema?',
    padre: 'ajustes',
    sub: 'Cuéntame qué mejorarías o qué no funciona',
    cuerpo: `
 <form id="formIncidencia" class="tarjeta">
 <fieldset><legend>¿Qué quieres contarme?</legend>
 <div class="chips">
 <label class="chip grande"><input type="radio" name="tipo" value="idea" checked>${ico('bombilla')}<span>Una idea</span></label>
 <label class="chip grande"><input type="radio" name="tipo" value="problema">${ico('aviso')}<span>Un problema</span></label>
 </div>
 </fieldset>
 <label class="campo">Sobre qué es
 <select name="categoria">${Object.entries(CATEGORIAS_INCIDENCIA).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select>
 </label>
 <label class="campo">Título<input type="search" name="titulo" maxlength="70" required autocomplete="off" placeholder="Resúmelo en una frase"></label>
 <label class="campo">Cuéntame más<textarea name="texto" rows="5" maxlength="1500" required placeholder="¿Qué te gustaría que hiciera la app? ¿Qué pasó exactamente?"></textarea></label>
 <button class="btn" type="submit">Enviar a servicio técnico</button>
 </form>
 <p class="tenue">Con tu cuenta, tu mensaje se envía al servidor de DanTal y solo lo ve la cuenta de administrador. Sin conexión o sin cuenta queda guardado en este dispositivo como pendiente y se envía cuando se pueda. Si es algo sencillo y seguro, intentaré resolverlo al momento; si no, se lo paso para que lo revise.</p>
 ${mios.length ? htmlTusMensajes(mios) : ''}
`,
  });
}

// Bandeja privada del dueño: solo la ve la cuenta administradora.
function ajIncidencias() {
  sincronizarIncidenciasYRepintar();
  if (!soyDueno()) {
    return pagina({
      titulo: 'Ideas e incidencias', padre: 'ajustes',
      cuerpo: vacioMsg('candado', 'Sección privada', 'Solo la cuenta marcada como administradora puede ver las ideas y los problemas que envían los usuarios.',
        !hayDueno() && !esBeta(usuarioActual()) ? '<button class="btn" data-a="incSerDueno">' + ico('corona') + ' Marcar mi cuenta como dueño</button>' : ''),
    });
  }
  const d = cargarIncidencias();
  const filtro = ui.incFiltro || 'nuevas';
  const leidas = d.items.filter(i => i.estado === 'leida').length;
  const cuenta = {
    nuevas: d.items.filter(i => i.estado === 'nueva').length,
    escaladas: d.items.filter(i => i.estado === 'escalada').length,
    resueltas: d.items.filter(i => i.estado === 'resuelta').length,
    hechas: d.items.filter(i => i.estado === 'hecha').length,
    archivadas: d.items.filter(i => i.estado === 'archivada').length,
    todas: d.items.length,
  };
  const pendientes = cuenta.nuevas + leidas + cuenta.escaladas;
  const lista = d.items.filter(i => filtro === 'todas' ? true
    : filtro === 'nuevas' ? (i.estado === 'nueva' || i.estado === 'leida' || i.estado === 'escalada') : i.estado === filtro);
  const chipFiltro = (f, txt) => `<button class="chip ${filtro === f ? 'on' : ''}" data-a="incFiltro" data-f="${f}">${txt}</button>`;
  return pagina({
    titulo: 'Ideas e incidencias', padre: 'ajustes',
    sub: `${cuenta.todas} ${cuenta.todas === 1 ? 'mensaje' : 'mensajes'} · ${cuenta.nuevas + cuenta.escaladas} por atender`,
    cuerpo: `
 <div class="chips">
 ${chipFiltro('nuevas', `Pendientes (${pendientes})`)}
 ${cuenta.escaladas ? chipFiltro('escalada', ` Piden permiso (${cuenta.escaladas})`) : ''}
 ${cuenta.resueltas ? chipFiltro('resuelta', ` Resueltas (${cuenta.resueltas})`) : ''}
 ${chipFiltro('todas', `Todas (${cuenta.todas})`)}
 ${chipFiltro('hecha', `Hechas (${cuenta.hechas})`)}
 ${chipFiltro('archivada', `Archivadas (${cuenta.archivadas})`)}
 </div>
 ${lista.length ? lista.map(incCard).join('') : vacioMsg('buzon', 'Nada por aquí', filtro === 'todas' ? 'Todavía no te han enviado ideas ni problemas.' : 'No hay mensajes en este apartado.')}
 <h3 class="sub-leg">Datos de contacto (opcional)</h3>
 <div class="tarjeta">
 <p class="tenue">Si los rellenas, quien envíe una idea o un problema podrá mandártela también con un botón de correo o WhatsApp.</p>
 <label class="campo">Correo<input type="email" name="correo" data-a="incContacto" data-c="correo" value="${esc(d.correo)}" placeholder="tucorreo@ejemplo.com" autocomplete="off"></label>
 <label class="campo">WhatsApp<input type="tel" name="whatsapp" data-a="incContacto" data-c="whatsapp" value="${esc(d.whatsapp)}" placeholder="+34 600 000 000" autocomplete="off"></label>
 </div>
 ${grupo('Acciones', `
 ${cuenta.nuevas ? `<button class="celda" data-a="incTodasLeidas"><span class="ic verde">${ico('ojo')}</span><span class="celda-t"><b>Marcar todo como leído</b><small>${cuenta.nuevas} sin leer</small></span></button>` : ''}
 <button class="celda" data-a="incExportar"><span class="ic azul">${ico('descargar')}</span><span class="celda-t"><b>Exportar todo</b><small>Archivo de copia de DanTal con las ideas y los problemas</small></span></button>
 ${cuenta.archivadas ? `<button class="celda peligro-c" data-a="incBorrarArchivadas"><span class="ic rojo">${ico('papelera')}</span><span class="celda-t"><b>Borrar las archivadas</b><small>${cuenta.archivadas} archivadas</small></span></button>` : ''}`)}
 `,
  });
}

// =====================================================================
// Avisos al usuario (campana): respuestas a sus ideas y problemas
// =====================================================================
const avisosSinLeer = () => (estado.avisos || []).filter(a => !a.leido).length;

// Guarda un aviso en la bandeja del usuario indicado (aunque no sea el activo).
async function avisarA(usuarioId, { tipo = 'info', icono = 'campana', titulo = '', texto = '', enlace = '' } = {}) {
  const aviso = {
    tipo, icono, titulo, texto, enlace, fecha: new Date().toISOString(), leido: false,
  };
  if (usuarioId === usuarios.activo) {
    estado.avisos = [aviso, ...(estado.avisos || [])].slice(0, 50);
    await prepararIdentidades(usuarioId, estado);
    return estado.avisos[0] || aviso;
  }
  // Usuario no activo: también se materializa y persiste antes de darlo
  // por guardado; si no se puede, no se escribe nada a medias.
  const d = cargar(usuarioId);
  d.avisos = [aviso, ...(d.avisos || [])].slice(0, 50);
  if (!await prepararIdentidades(usuarioId, d)) return null;
  return d.avisos[0] || aviso;
}
const avisarAlUsuario = aviso => avisarA(usuarios.activo, aviso);

function marcarAvisosLeidos() {
  let cambio = false;
  (estado.avisos || []).forEach(a => { if (!a.leido) { a.leido = true; cambio = true; } });
  if (cambio) { guardar(); pintarBadges(); }
}

// Avisos que el dueño publica para todas las cuentas (tabla `avisos` de Supabase).
function avisoContenidoGlobal() {
  return (ui.contenidos || []).filter(c => c.activo !== false).slice(0, 2).map(c => `
 <div class="tarjeta aviso-global">
 <b>${ico('megafono')} ${esc(c.titulo || 'Aviso')}</b>
 <p class="tenue">${esc(c.texto || '')}</p>
 </div>`).join('');
}

function avisoAvisos() {
  const n = avisosSinLeer();
  if (!n) return '';
  const ultimo = (estado.avisos || []).find(a => !a.leido);
  return `<a class="tarjeta enlace-tarjeta aviso-nuevo" href="#ajustes/avisos">
 <div class="fila"><b>${ico('megafono')} ${n === 1 ? 'Tienes un aviso nuevo' : `Tienes ${n} avisos nuevos`}</b><span class="chev">›</span></div>
 <p class="tenue">${esc(ultimo?.titulo || 'Respuestas a tus ideas y problemas.')}</p>
 </a>`;
}

const avisoCard = a => `<div class="tarjeta ${a.leido ? '' : 'activo'}">
 <div class="fila"><b>${icoDe(a.icono || 'campana')} ${esc(a.titulo)}</b><span class="badge">${fmtCorta(a.fecha)}</span></div>
 ${a.texto ? `<p style="white-space:pre-wrap">${esc(a.texto)}</p>` : ''}
 ${a.enlace ? `<div class="botones"><a class="btn sec" href="${esc(enlaceSeguro(a.enlace))}" data-a="cerrar">Ver ahora</a></div>` : ''}
 </div>`;

function ajAvisos() {
  const lista = estado.avisos || [];
  if (lista.some(a => !a.leido)) setTimeout(marcarAvisosLeidos, 700);
  const cuerpo = lista.length
    ? lista.map(avisoCard).join('') + grupo('Acciones', `<button class="celda peligro-c" data-a="avisosBorrar"><span class="ic rojo">${ico('papelera')}</span><span class="celda-t"><b>Borrar todos los avisos</b><small>${lista.length} ${lista.length === 1 ? 'aviso' : 'avisos'}</small></span></button>`)
    : vacioMsg('buzon', 'Sin avisos', 'Cuando responda a una idea o a un problema que hayas enviado, aparecerá aquí.');
  return pagina({
    titulo: 'Avisos', padre: 'ajustes',
    sub: lista.length ? `${lista.length} ${lista.length === 1 ? 'aviso' : 'avisos'}` : 'Aquí te responderé',
    cuerpo,
  });
}

// =====================================================================
// Asistente: decide si un mensaje se resuelve solo o se escala
// =====================================================================
// Si tu entrenador tiene IA conectada, le pregunto en qué caso encaja el mensaje.
// Es opcional: sin IA (o si falla) mandan las reglas locales.
async function clasificarConIA(item) {
  // Las incidencias solo salen a la IA con la finalidad autorizada.
  if (motorCoach().tipo === 'local' || !finalidadAutorizada(estado, 'analitica_ia')) return null;
  try {
    const res = await chatear({ mensajes: [{ rol: 'usuario', texto: promptClasificar(item) }] });
    if (!res.ok) return null;
    return interpretarIA(res.texto);
  } catch { return null; }
}

// Vacía SOLO la copia guardada de DanTal para forzar la última versión.
// Nunca desregistra service workers de otros ámbitos ni borra cachés ajenas.
async function limpiarCopiaGuardada() {
  try {
    const alcance = new URL('./', location.href).pathname;
    const regs = await (navigator.serviceWorker?.getRegistrations?.() || Promise.resolve([]));
    await Promise.all(regs.filter(r => new URL(r.scope).pathname.startsWith(alcance)).map(r => r.unregister()));
    const claves = await caches.keys();
    await Promise.all(claves.filter(k => k.startsWith('dantal-')).map(k => caches.delete(k)));
  } catch { /* si el navegador no lo permite, se sigue igual */ }
}

async function recargarApp() {
  await limpiarCopiaGuardada();
  location.reload();
}

// Aplica una acción segura. Devuelve { ok, recargar, motivo }.
async function aplicarAccionIncidencia(accion) {
  switch (accion) {
    case 'actualizar_app':
    case 'limpiar_cache':
      await limpiarCopiaGuardada();
      return { ok: true, recargar: true };
    case 'activar_avisos': {
      if ('Notification' in window && Notification.permission !== 'granted') {
        const p = await Notification.requestPermission();
        if (p !== 'granted') return { ok: false, motivo: 'El navegador no ha dado permiso para los avisos.' };
      }
      estado.ajustes.recordatorio = true;
      guardar();
      return { ok: true };
    }
    default:
      return { ok: true };
  }
}

// ¿Tiene sentido aplicar la acción en este momento?
function accionAplicable(accion) {
  if (accion === 'activar_avisos') {
    if (!('Notification' in window)) return false;
    if (estado.ajustes.recordatorio && Notification.permission === 'granted') return false;
  }
  return true;
}

// Enlaces de contacto del dueño (correo y WhatsApp), si los dejó.
function enlacesContacto(item) {
  const d = cargarIncidencias();
  const cuerpo = textoIncidencia(item);
  const num = String(d.whatsapp || '').replace(/[^\d]/g, '');
  const enlaces = [];
  if (d.correo) enlaces.push(`<a class="btn sec" href="mailto:${encodeURIComponent(d.correo)}?subject=${encodeURIComponent('[DanTal] ' + item.titulo)}&body=${encodeURIComponent(cuerpo)}">${ico('correo')} Enviar por correo</a>`);
  if (num) enlaces.push(`<a class="btn sec" href="https://wa.me/${num}?text=${encodeURIComponent(cuerpo)}" target="_blank" rel="noopener">${ico('chat')} Enviar por WhatsApp</a>`);
  return enlaces.join('');
}

function modalResuelta(r, recargar) {
  modal(`<h2>¡Resuelto! ${ico('brillo')}</h2>
 <p>${esc(r.respuesta)}</p>
 ${r.enlace ? `<a class="btn sec" href="${esc(enlaceSeguro(r.enlace))}" data-a="cerrar">Ir a la pantalla</a>` : ''}
 ${recargar ? `<button class="btn" data-a="incRecargar">${ico('sincronizar')} Recargar la app</button>` : ''}
 <div class="botones"><button class="btn sec" data-a="cerrar">Cerrar</button></div>`);
}

function modalEscalada(item) {
  const enlaces = enlacesContacto(item);
  modal(`<h2>Gracias por avisar ${ico('mano')}</h2>
 <p>He guardado tu mensaje. Como no es algo que pueda arreglar sola con seguridad, se lo paso a <b>${esc(destino)}</b> para que lo revise.</p>
 <p class="tenue">Te avisaré aquí dentro en cuanto esté resuelto.</p>
 ${enlaces ? `<p class="tenue">Si quieres, mándamelo también con un toque:</p>${enlaces}` : ''}
 <div class="botones"><button class="btn" data-a="cerrar">Vale</button></div>`);
}

// Triage de un mensaje recién enviado: resuelve o escala.
async function tramitarIncidencia(item) {
  let r = analizar(item);
  if (!r.caso || !r.segura) {
    const pista = await clasificarConIA(item);
    if (pista) r = analizar(item, { pista });
  }
  const porIA = Boolean(r.motivo && r.motivo.startsWith('Lo ha reconocido la IA'));
  if (r.segura && r.accion && accionAplicable(r.accion)) {
    const res = await aplicarAccionIncidencia(r.accion);
    if (res.ok) {
      resolverIncidencia(item.id, { respuesta: r.respuesta, accion: r.accion, porIA });
      avisarAlUsuario({ tipo: 'resuelta', icono: 'brillo', titulo: 'Tu mensaje ya está resuelto', texto: r.respuesta, enlace: r.enlace || '' });
      render();
      modalResuelta(r, res.recargar);
      return;
    }
  }
  escalarIncidencia(item.id, { motivo: r.motivo, accion: r.accion, caso: r.caso, confianza: r.puntos, porIA });
  render();
  modalEscalada(item);
}

// El dueño aprueba: se resuelve y se avisa al autor.
function aprobarIncidencia(id) {
  const item = cargarIncidencias().items.find(i => i.id === id);
  if (!item) return;
  modal(`<h2>Resolver y avisar</h2>
 <p class="tenue">Se marcará como resuelta y ${esc(item.autorNombre)} recibirá un aviso dentro de la app.</p>
 <form id="formIncAprobar" data-id="${id}">
 <label class="campo">Respuesta para ${esc(item.autorNombre)}
 <textarea name="respuesta" rows="4" maxlength="500" required>${esc('He revisado tu mensaje y ya está solucionado. ¡Gracias por avisar')}</textarea>
 </label>
 <button class="btn" type="submit">${ico('hecho')} Aprobar y resolver</button>
 </form>
 <div class="botones"><button class="btn sec" data-a="cerrar">Cancelar</button></div>`);
  setTimeout(() => $('#formIncAprobar textarea')?.focus(), 60);
}

async function rechazarIncidencia(id) {
  const item = cargarIncidencias().items.find(i => i.id === id);
  if (!item) return;
  if (!await confirmar(`El mensaje volverá a la bandeja como leído y ${item.autorNombre} no recibirá ningún aviso.`, { titulo: '¿No aplicarlo por ahora?', ok: 'No por ahora' })) return;
  decidirPermiso(id, false, { nota: 'No aplicado por ahora' });
  render();
  toast('El mensaje se queda como leído');
}

// =====================================================================
// Páginas: acceso (login) y recuperación de contraseña
// =====================================================================
const SEG_PREG = i => PREGUNTAS_SEG[Number(i)] || PREGUNTAS_SEG[0];
const normalizarResp = t => String(t ?? '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const normalizarNombre = t => String(t ?? '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
const normalizarCorreo = t => String(t ?? '').trim().toLowerCase();
// Busca un usuario por su nombre (coincidencia exacta o por principio único), sin distinguir mayúsculas ni tildes.
function usuarioPorNombre(nombre) {
  const n = normalizarNombre(nombre);
  if (!n) return null;
  const lista = usuarios.lista;
  const exacto = lista.find(u => normalizarNombre(u.nombre) === n);
  if (exacto) return exacto;
  const prefijo = lista.filter(u => normalizarNombre(u.nombre).startsWith(n));
  return prefijo.length === 1 ? prefijo[0] : null;
}
// Busca un usuario por el correo con el que recupera su contraseña.
function usuarioPorCorreo(correo) {
  const c = normalizarCorreo(correo);
  if (!c) return null;
  return usuarios.lista.find(u => normalizarCorreo(datosUsuario(u.id)?.seguridad?.correo) === c) || null;
}
// Datos de seguridad del usuario que está recuperando la contraseña (o del usuario activo).
const seguridadRecuperacion = () => {
  const id = recuperacionProc.usuario;
  return (id ? datosUsuario(id) : estado)?.seguridad || null;
};

async function verificarClaveDe(d, clave) {
  const s = d?.seguridad;
  if (!s?.hash) return false;
  return await hashClave(String(clave ?? ''), s.salt) === s.hash;
}
async function verificarClave(clave) {
  return verificarClaveDe(estado, clave);
}
async function verificarRespuesta(txt) {
  const s = seguridadRecuperacion();
  if (!s?.respuesta) return false;
  return await hashClave(normalizarResp(txt), s.salt) === s.respuesta;
}

// Construye el objeto de seguridad (contraseña con SHA-256 + salt).
async function construirSeguridad({ clave, pregunta = 0, respuesta = '', correo = '' }) {
  const salt = nuevoSalt();
  return {
    activa: true, salt,
    hash: await hashClave(clave, salt),
    pregunta: Number(pregunta) || 0,
    respuesta: respuesta ? await hashClave(normalizarResp(respuesta), salt) : '',
    correo: String(correo || '').trim(),
    maestro: generarMaestro(),
    creado: new Date().toISOString(),
  };
}

// Activa el bloqueo del usuario activo.
async function crearSeguridad(datos) {
  estado.seguridad = await construirSeguridad(datos);
}

// --- Acceso con cuentas reales (Supabase) ---------------------------
// Traduce los errores más habituales del servidor a un mensaje claro.
function traducirErrorNube(msg) {
  if (navigator.onLine === false) return 'Sin conexión. Tus datos locales siguen guardados en este dispositivo; vuelve a intentarlo cuando haya red.';
  const m = String(msg || '').toLowerCase();
  // Errores del registro controlado (Edge Function `registro` / `beta-canjear`).
  if (m.includes('código de invitación') || m.includes('codigo beta')) {
    if (m.includes('caducado')) return 'El código de invitación ha caducado. Pide uno nuevo al propietario.';
    if (m.includes('utilizado')) return 'Ese código de invitación ya se ha utilizado. Pide uno nuevo al propietario.';
    return 'El código de invitación no es válido. Revísalo o pide uno nuevo al propietario.';
  }
  if (m.includes('registro normal no está disponible') || m.includes('registro normal no esta disponible')) {
    return 'El registro normal está cerrado. Para crear la cuenta necesitas un código de invitación válido.';
  }
  if (m.includes('invalid login')) return 'Correo o contraseña incorrectos.';
  if (m.includes('email not confirmed')) return 'Todavía no has confirmado tu correo. Revisa tu bandeja de entrada.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Ya hay una cuenta con ese correo. Prueba a entrar.';
  if (m.includes('password') && m.includes('at least')) return 'La contraseña es demasiado corta (mínimo 6 caracteres).';
  if (m.includes('unable to validate email')) return 'Ese correo no parece válido.';
  if (m.includes('rate limit') || m.includes('too many')) return 'Demasiados intentos seguidos. Espera un momento y vuelve a probar.';
  if (m.includes('failed to fetch') || m.includes('networkerror') || m.includes('load failed')) return 'No se ha podido conectar con el servidor de DanTal. Tus datos locales siguen en este dispositivo; inténtalo de nuevo en un momento.';
  if (m.includes('user already registered')) return 'Ya hay una cuenta con ese correo. Prueba a entrar.';
  return msg ? `No he podido completar la operación: ${msg}` : 'No he podido completar la operación. Inténtalo de nuevo.';
}

// Normaliza un código de invitación igual que la Edge Function `registro`: mayúsculas
// y solo A-Z0-9. Así un campo con espacios o caracteres invisibles (zero-width)
// se trata como vacío y nunca se envía como si fuera un código introducido.
function normalizarCodigoBeta(valor) {
  return String(valor ?? '').toUpperCase().replace(/[^A-Z0-9]+/g, '');
}

// Crea o actualiza el usuario local a partir del perfil de la nube.
async function adoptarPerfilNube(uid, perfil, authUser) {
  const p = perfil || {};
  const meta = authUser?.user_metadata || {};
  const correo = authUser?.email || p.correo || '';
  const nombre = p.nombre || meta.nombre || String(correo).split('@')[0] || 'Usuario';
  let u = usuarios.lista.find(x => x.id === uid);
  if (!u) {
    // Primera vez: si había un único usuario local con datos (el dueño antes de
    // tener cuenta), se adoptan para no perder su programa ni su historial.
    const previos = usuarios.lista.filter(x => !x.nube);
    const hereda = previos.length === 1 ? previos[0] : null;
    if (hereda) {
      // Solo se retira el perfil heredado si la copia quedó escrita y
      // verificada: si falta espacio, se conserva tal cual para no perder
      // su programa ni su historial (se puede reintentar al liberar sitio).
      let copiado = false;
      try {
        const texto = JSON.stringify(cargar(hereda.id));
        localStorage.setItem(claveDe(uid), texto);
        copiado = localStorage.getItem(claveDe(uid)) === texto;
      } catch { copiado = false; }
      if (copiado) {
        usuarios.lista = usuarios.lista.filter(x => x.id !== hereda.id);
        try { localStorage.removeItem(claveDe(hereda.id)); } catch { /* da igual */ }
      } else {
        try { toast('No he podido copiar tus datos de este dispositivo a tu cuenta por falta de espacio. Se conservan en tu perfil anterior: libera espacio y vuelve a entrar.', { ms: 12000 }); } catch { /* interfaz aún no lista */ }
      }
    }
    u = { id: uid, nombre, avatar: p.avatar || hereda?.avatar || '🙂', color: colorDesdeNube(p.color ?? hereda?.color ?? 0), creado: p.creado || new Date().toISOString(), nube: true };
    usuarios.lista.push(u);
  } else {
    u.nube = true;
    if (p.nombre) u.nombre = p.nombre;
    if (p.avatar) u.avatar = p.avatar;
    if (p.color !== undefined && p.color !== null) u.color = colorDesdeNube(p.color);
  }
  u.admin = Boolean(p.admin);
  u.beta = p.beta
    ? { etiqueta: p.beta_etiqueta || '', inicio: p.beta_inicio || null, expira: p.beta_expira || null }
    : null;
  usuarios.activo = uid;
  usuarioLogin = uid;
  guardarUsuarios();
  estado = cargar(uid);
  const identidadesOk = await cerrarPuertaIdentidades(uid, estado);
  restaurarChatCoach();
  // La lista de cuentas del servidor se vuelve a pedir para la nueva sesión.
  perfilesNube = null;
  perfilesNubeEstado = 'inicial';
  perfilesNubeError = '';
  return identidadesOk;
}

// --- Sincronización de los datos con el servidor (Fase 2) ---------------
// El dispositivo sigue siendo la fuente principal (funciona sin conexión);
// la nube es una copia para poder continuar en otro móvil. Gana el cambio
// más reciente según la marca de tiempo `actualizado`.
//
// Lo que se sube: todo menos lo que no conviene enviar. La contraseña local
// (seguridad) no se usa con cuentas reales, y las fotos ocupan mucho y se
// quedan en el dispositivo.
const datosLocales = e => {
  const c = { ...e };
  delete c.seguridad;
  delete c.fotos;          // fotos de técnica: privadas del dispositivo
  delete c.progresoFotos;  // fotos corporales: nunca salen del dispositivo
  return c;
};

function cancelarTimerNube(uid) {
  const t = uid ? nubeTimers.get(uid) : null;
  if (t) { clearTimeout(t); nubeTimers.delete(uid); }
}

// Cierra la sesión de la nube en este dispositivo SIN tocar datos ni marcas:
// cada cuenta conserva los suyos para reanudar al volver a entrar. No se espera
// ni se cancela una subida ya lanzada: terminará (o se abortará sola al ver que
// su cuenta ya no está activa) y nunca tocará los datos de otra cuenta.
async function cerrarNubeDelDispositivo() {
  const uid = usuarioNube()?.id;
  cancelarTimerNube(uid);
  if (uid) nubeLecturaOk.delete(uid);
  try { await salirNube(); } catch { /* la sesión local se cierra igual */ }
}

// --- Fusión de tres vías para varios dispositivos ------------------------
// Ancestro (base), lo de este dispositivo (local) y lo de la nube (remoto).
// Reglas: lo que solo cambió un lado se adopta; si ambos cambiaron lo mismo de
// forma distinta se marca el campo en conflicto y se conserva lo local. Nunca
// se descarta un cambio ajeno: los campos en conflicto quedan en el aviso y la
// copia remota completa se guarda aparte hasta que el usuario decida.
const copiaDatos = e => clonarJSON(datosLocales(e));

// SEGURO (2027-01-01): aceptar la política NO es tener datos. Un
// navegador nuevo que solo aceptó la política 1.5 contaba como «con
// datos» por d.rgpd y su estado casi vacío sobrescribió la nube.
// El consentimiento solo nunca convierte un estado vacío en lleno.
function estadoVacio(d) {
  if (!esObjetoPlano(d)) return true;
  return !d.perfil && !d.plan && !(d.historial?.length) && !d.enCurso
    && !(d.misSesiones?.length) && !Object.keys(d.videos || {}).length && !(d.medidas?.length)
    && !(d.actividad?.length) && !d.saludUrl && !d.saludSync
    && !(d.comidas && Object.keys(d.comidas).length) && !(d.agua && Object.keys(d.agua).length)
    && !(d.ejerciciosPropios?.length) && !(d.avisos?.length) && !d.carrera && !d.carreraEnCurso
    && !(d.beta?.codigos?.length) && !d.metaCorporal && !d.menu
    && !(d.planComidas && Object.keys(d.planComidas).length) && !(d.recetasPropias?.length)
    && !(d.recetasFavoritas?.length) && !(d.logrosVistos?.length)
    && !(d.coachChat?.length) && !(d.compraMarcados && Object.keys(d.compraMarcados).length)
    && !(d.menuPreferencias?.favoritas?.length || d.menuPreferencias?.excluidas?.length);
}

// Casi vacío: solo configuración (perfil, plan, nutrición, ajustes,
// consentimiento, menú generado) y ningún registro de la persona
// (historial, comidas, medidas, actividad, recetas propias…). Es el
// estado de un navegador nuevo tras el cuestionario: sin base común
// nunca puede imponerse a una nube con registros por el atajo de la
// marca pendiente; toca bajar o fusionar.
function estadoCasiVacio(d) {
  if (!esObjetoPlano(d)) return true;
  return !(d.historial?.length) && !d.enCurso && !(d.misSesiones?.length)
    && !Object.keys(d.videos || {}).length && !(d.medidas?.length)
    && !(d.actividad?.length) && !d.saludUrl
    && !(d.comidas && Object.keys(d.comidas).length) && !(d.agua && Object.keys(d.agua).length)
    && !(d.ejerciciosPropios?.length) && !d.carrera && !d.carreraEnCurso
    && !(d.beta?.codigos?.length) && !d.metaCorporal
    && !(d.planComidas && Object.keys(d.planComidas).length) && !(d.recetasPropias?.length)
    && !(d.recetasFavoritas?.length) && !(d.coachChat?.length)
    && !(d.compraMarcados && Object.keys(d.compraMarcados).length)
    && !(d.menuPreferencias?.favoritas?.length || d.menuPreferencias?.excluidas?.length);
}

// Clave estable para fusionar listas de objetos (historial, medidas, agenda,
// planificador…). Se prefieren identificadores propios antes que la fecha.
function claveDeArray(base, local, remoto) {
  const listas = [base, local, remoto].filter(Array.isArray);
  const todos = listas.flat();
  if (!todos.length) return null;
  for (const clave of ['id', 'entradaId', 'clave', 'fecha']) {
    if (!todos.every(e => esObjetoPlano(e)
      && (typeof e[clave] === 'string' || typeof e[clave] === 'number') && e[clave] !== '')) continue;
    if (listas.every(a => new Set(a.map(e => String(e[clave]))).size === a.length)) return clave;
  }
  return null;
}

// ¿`base` es prefijo de `lista` elemento a elemento? Sirve para listas que solo
// crecen (p. ej. el chat de tu entrenador) cuando no hay clave estable.
const esPrefijo = (base, lista) => Array.isArray(lista) && lista.length >= base.length
  && base.every((v, i) => mismoJSON(v, lista[i]));

// Unión sin pérdida por contenido exacto: nunca se descarta un elemento ajeno.
function unionJSON(local, remoto) {
  const salida = [...local];
  for (const v of remoto) if (!salida.some(x => mismoJSON(x, v))) salida.push(v);
  return salida;
}

function fusionarConjunto(base, local, remoto) {
  const b = new Set(base.map(v => JSON.stringify(v)));
  const l = new Set(local.map(v => JSON.stringify(v)));
  const r = new Set(remoto.map(v => JSON.stringify(v)));
  const salida = [];
  const meter = v => {
    const k = JSON.stringify(v);
    if (!salida.some(x => JSON.stringify(x) === k)) salida.push(v);
  };
  for (const v of base) {
    const k = JSON.stringify(v);
    if (l.has(k) && r.has(k)) meter(v);
  }
  for (const v of local) {
    const k = JSON.stringify(v);
    if (!b.has(k)) meter(v);
  }
  for (const v of remoto) {
    const k = JSON.stringify(v);
    if (!b.has(k) && !l.has(k)) meter(v);
  }
  return salida;
}

function fusionarArray(base, local, remoto, clave, ruta, conflictos) {
  const mapa = arr => {
    const m = new Map();
    for (const e of (Array.isArray(arr) ? arr : [])) m.set(String(e?.[clave]), e);
    return m;
  };
  const b = mapa(base), l = mapa(local), r = mapa(remoto);
  const salida = [];
  for (const [k, el] of l) {
    const v = fusionarValor(b.get(k), el, r.get(k), `${ruta}[${clave}=${k}]`, conflictos);
    if (v !== OMITIR) salida.push(v);
  }
  for (const [k, el] of r) {
    if (l.has(k)) continue;
    const v = fusionarValor(b.get(k), undefined, el, `${ruta}[${clave}=${k}]`, conflictos);
    if (v !== OMITIR) salida.push(v);
  }
  // El historial se recorre en orden cronológico (stats.js, récords): al
  // fusionar por identificador se reordena por fecha igual que antes.
  const orden = ruta === 'historial' ? 'fecha' : clave;
  if (orden === 'fecha') {
    salida.sort((x, y) => String(x?.[orden] || '').localeCompare(String(y?.[orden] || '')));
  }
  return salida;
}

// ¿La aceptación local manda sobre la remota? Versión mayor, o misma
// versión con fecha posterior. Sirve para no perder la reaceptación
// hecha en un navegador vacío al bajar los datos de la nube.
function rgpdLocalManda(local, remoto) {
  const l = local?.rgpd, r = remoto?.rgpd;
  if (!esObjetoPlano(l) || !l.aceptado) return false;
  if (!esObjetoPlano(r) || !r.aceptado) return true;
  const partes = v => String(v || '').split('.').map(n => Number(n) || 0);
  const pl = partes(l.version), pr = partes(r.version);
  for (let i = 0; i < Math.max(pl.length, pr.length); i++) {
    if ((pl[i] || 0) !== (pr[i] || 0)) return (pl[i] || 0) > (pr[i] || 0);
  }
  return String(l.fecha || '') > String(r.fecha || '');
}

// Bajar la nube conservando una aceptación local más nueva: el plan
// aplica la fusión (datos remotos + rgpd local), guarda la copia
// remota tal cual como base común y continúa el ciclo para subir la
// fusión completa. Nunca se sube el estado vacío local.
function bajarRemotoConRgpdLocal(local, remoto) {
  if (!rgpdLocalManda(local, remoto)) return { accion: 'bajar', contenido: remoto };
  const contenido = { ...remoto, rgpd: local.rgpd, actualizado: local.actualizado || remoto.actualizado };
  return { accion: 'bajar', contenido, baseRemota: remoto, continuar: true };
}

function fusionarObjeto(base, local, remoto, ruta, conflictos) {
  const baseO = esObjetoPlano(base) ? base : {};
  const claves = new Set([...Object.keys(local), ...Object.keys(remoto)]);
  const salida = {};
  for (const k of claves) {
    const tieneLocal = Object.prototype.hasOwnProperty.call(local, k);
    const tieneRemoto = Object.prototype.hasOwnProperty.call(remoto, k);
    if (!tieneLocal && !tieneRemoto) continue;
    // La marca `actualizado` es técnica: si ambos lados la tienen se conserva
    // la más reciente en vez de declarar un conflicto por ella.
    if (k === 'actualizado' && tieneLocal && tieneRemoto
      && typeof local[k] === 'string' && typeof remoto[k] === 'string') {
      salida[k] = local[k] > remoto[k] ? local[k] : remoto[k];
      continue;
    }
    // Marcas técnicas de sincronización de salud: cada dispositivo las
    // actualiza al sincronizar; no son datos del usuario y no deben
    // declarar conflicto (captura de Daniel 2026-12-30: «salud»).
    if (((k === 'saludSync' && !ruta) || (k === 'ultimaSincronizacion' && ruta === 'saludGoogle'))
      && tieneLocal && tieneRemoto
      && typeof local[k] === 'string' && typeof remoto[k] === 'string') {
      salida[k] = local[k] > remoto[k] ? local[k] : remoto[k];
      continue;
    }
    // Sin base común (navegador nuevo) y consentimiento de otra
    // versión en cada lado: manda la aceptación más nueva entera, sin
    // declarar conflicto por haber aceptado la política vigente en un
    // dispositivo vacío. Con base, el conflicto de abajo sigue igual.
    if (k === 'rgpd' && !ruta && tieneLocal && tieneRemoto
      && esObjetoPlano(local[k]) && esObjetoPlano(remoto[k])
      && !esObjetoPlano(baseO[k])
      && (local[k].version !== remoto[k].version
        || Boolean(local[k].aceptado) !== Boolean(remoto[k].aceptado))) {
      salida[k] = rgpdLocalManda({ rgpd: local[k] }, { rgpd: remoto[k] }) ? local[k] : remoto[k];
      continue;
    }
    // Consentimiento de otra versión o aceptación en cada lado,
    // habiendo cambiado ambos desde la base: conflicto entero, sin
    // mezclar versión de un lado con fecha/finalidades del otro.
    if (k === 'rgpd' && !ruta && tieneLocal && tieneRemoto
      && esObjetoPlano(local[k]) && esObjetoPlano(remoto[k])
      && (local[k].version !== remoto[k].version
        || Boolean(local[k].aceptado) !== Boolean(remoto[k].aceptado))
      && !mismoJSON(local[k], baseO[k]) && !mismoJSON(remoto[k], baseO[k])) {
      conflictos.push('rgpd');
      salida[k] = local[k];
      continue;
    }
    // Consentimiento de la misma versión y aceptación con distinta
    // fecha: manda la aceptación más reciente entera (incluidas sus
    // finalidades), sin conflicto. Otra versión o aceptación sí choca.
    if (k === 'rgpd' && !ruta && tieneLocal && tieneRemoto
      && esObjetoPlano(local[k]) && esObjetoPlano(remoto[k])
      && local[k].version === remoto[k].version
      && Boolean(local[k].aceptado) === Boolean(remoto[k].aceptado)) {
      salida[k] = String(local[k].fecha || '') >= String(remoto[k].fecha || '') ? local[k] : remoto[k];
      continue;
    }
    const v = fusionarValor(
      baseO[k],
      tieneLocal ? local[k] : undefined,
      tieneRemoto ? remoto[k] : undefined,
      ruta ? `${ruta}.${k}` : k,
      conflictos,
    );
    if (v !== OMITIR) salida[k] = v;
  }
  return salida;
}

const OMITIR = Symbol('omitir');

function fusionarValor(base, local, remoto, ruta, conflictos) {
  if (local === undefined && remoto === undefined) return OMITIR;
  if (mismoJSON(local, remoto)) return local;
  if (mismoJSON(local, base)) return remoto === undefined ? OMITIR : remoto;
  if (mismoJSON(remoto, base)) return local === undefined ? OMITIR : local;

  if (esObjetoPlano(local) && esObjetoPlano(remoto)) {
    return fusionarObjeto(esObjetoPlano(base) ? base : {}, local, remoto, ruta, conflictos);
  }
  if (Array.isArray(local) && Array.isArray(remoto)) {
    if (Array.isArray(base)) {
      const clave = claveDeArray(base, local, remoto);
      if (clave) return fusionarArray(base, local, remoto, clave, ruta, conflictos);
      if (base.every(esPrimitivo) && local.every(esPrimitivo) && remoto.every(esPrimitivo)) {
        return fusionarConjunto(base, local, remoto);
      }
      // Lista que solo crece y el ancestro sigue al principio de ambos lados:
      // se conservan los elementos añadidos por cada dispositivo.
      if (esPrefijo(base, local) && esPrefijo(base, remoto)) return unionJSON(local, remoto);
    } else {
      const clave = claveDeArray(undefined, local, remoto);
      if (clave) return fusionarArray(undefined, local, remoto, clave, ruta, conflictos);
      // Sin ancestro se hace unión por contenido: se conserva todo lo de ambos lados.
      return unionJSON(local, remoto);
    }
  }
  // Sin ancestro, un lado vacío no debe borrar los datos del otro.
  if (base === undefined || base === null) {
    const localVacio = vacioJSON(local), remotoVacio = vacioJSON(remoto);
    if (localVacio !== remotoVacio) return localVacio ? remoto : local;
  }
  conflictos.push(ruta || 'datos');
  return local === undefined ? OMITIR : local;
}

function fusionarDatos(base, local, remoto) {
  const conflictos = [];
  const resultado = fusionarValor(
    sinActualizado(base), sinActualizado(local), sinActualizado(remoto), '', conflictos,
  );
  const valor = esObjetoPlano(resultado) ? resultado : clonarJSON(sinActualizado(local));
  // El agua es un contador: si ambos lados lo cambiaron, se suman los cambios.
  if (esObjetoPlano(base?.agua)) {
    for (let i = conflictos.length - 1; i >= 0; i--) {
      const f = /^agua\.(\d{4}-\d{2}-\d{2})$/.exec(conflictos[i])?.[1];
      const l = local.agua?.[f], r = remoto.agua?.[f];
      if (!f || typeof l !== 'number' || typeof r !== 'number') continue;
      valor.agua[f] = Math.max(0, l + r - (Number(base.agua[f]) || 0));
      conflictos.splice(i, 1);
    }
  }
  valor.actualizado = new Date().toISOString();
  return { valor, conflictos };
}

// Aplica en el dispositivo un contenido de la nube (o una fusión), conservando
// lo que nunca se sube: contraseña local, fotos de técnica y fotos corporales.
// Solo se da por aplicada (y solo se abre la puerta) si la escritura se ha
// persistido y verificado en localStorage; un fallo de setItem devuelve false.
async function aplicarContenidoNube(uid, contenido, { actualizado } = {}) {
  if (!uid || !esObjetoPlano(contenido)) return false;
  const privado = {
    seguridad: estado?.seguridad || null,
    fotos: estado?.fotos || {},
    progresoFotos: estado?.progresoFotos || {},
  };
  nubeSilencio = true;
  let guardado = false;
  try {
    estado = sanearMediosDeCopia(normalizarSesiones({ ...vacio(), ...contenido }));
    estado.seguridad = privado.seguridad;
    estado.fotos = privado.fotos;
    estado.progresoFotos = privado.progresoFotos;
    estado.actualizado = actualizado || contenido.actualizado || new Date().toISOString();
    const clave = claveDe(uid);
    const texto = JSON.stringify(estado);
    localStorage.setItem(clave, texto);
    guardado = localStorage.getItem(clave) === texto;
    if (guardado) ultimoGuardado = { clave: null, texto: null, guardado: null };
  } catch { guardado = false; }
  finally { nubeSilencio = false; }
  sincronizarPropios();
  if (!guardado) return false;
  // Siempre se espera la puerta, también si todo venía materializado: solo
  // se da por aplicada si las identidades quedaron preparadas y persistidas.
  const identidadesOk = uid === usuarios.activo
    ? await cerrarPuertaIdentidades(uid, estado, { forzar: true })
    : await prepararIdentidades(uid, estado, { forzar: true });
  return identidadesOk;
}

// Decide qué hacer con una lectura remota. No escribe nada: solo devuelve el
// plan que `subirDatosNube` aplicará con las mismas protecciones de cuenta.
function planificarSincronizacion(uid, local, lectura, base) {
  const plan = planificarSincronizacionSinSeguro(uid, local, lectura, base);
  // GUARDA DURA: ningún plan sube un estado vacío sobre una nube con
  // datos, venga de la rama que venga (base común, fusión o atajo).
  // En su lugar se baja la nube, conservando la aceptación local si
  // es más nueva. Sin excepciones automáticas.
  if (plan.accion === 'subir' && lectura.estado === 'ok'
    && estadoVacio(plan.contenido) && !estadoVacio(lectura.contenido)) {
    return bajarRemotoConRgpdLocal(local, lectura.contenido);
  }
  return plan;
}

function planificarSincronizacionSinSeguro(uid, local, lectura, base) {
  const pendiente = nubePendienteDe(uid);

  if (lectura.estado === 'vacio') {
    // Nube vacía y local vacío (p. ej. solo el consentimiento): no se
    // sube el vacío aunque quede una marca pendiente de la aceptación.
    if (!estadoVacio(local)) return { accion: 'subir', contenido: local };
    return { accion: 'igual', contenido: null };
  }

  const remoto = lectura.contenido;
  if (mismoJSON(local, remoto)) return { accion: 'igual', contenido: remoto };

  // Local vacío (solo consentimiento/configuración por defecto) y
  // nube con datos: siempre bajar/fusionar, nunca subir, haya o no
  // base común y aunque la marca pendiente sea reciente.
  if (estadoVacio(local) && !estadoVacio(remoto)) {
    return bajarRemotoConRgpdLocal(local, remoto);
  }

  if (base && esObjetoPlano(base.contenido)) {
    if (mismoJSON(remoto, base.contenido)) return { accion: 'subir', contenido: local };
    if (mismoJSON(local, base.contenido)) return { accion: 'bajar', contenido: remoto };
    const fusion = fusionarDatos(base.contenido, local, remoto);
    if (!fusion.conflictos.length) {
      if (mismoContenido(fusion.valor, remoto)) return { accion: 'bajar', contenido: remoto };
      return { accion: 'subir', contenido: fusion.valor, aplicar: !mismoContenido(fusion.valor, local) };
    }
    return { accion: 'conflicto', contenido: fusion.valor, remoto, conflictos: fusion.conflictos };
  }

  // Primera sincronización sin ancestro común conocido.
  if (estadoVacio(local) && estadoVacio(remoto)) return { accion: 'igual', contenido: remoto };
  if (estadoVacio(local)) return { accion: 'bajar', contenido: remoto };
  if (estadoVacio(remoto)) return { accion: 'subir', contenido: local };
  const marca = nubeMarcaDe(uid);
  const tRemoto = Date.parse(remoto.actualizado || '') || 0;
  const tLocal = Date.parse(local.actualizado || '') || 0;
  const tMarca = Date.parse(marca?.ts || '') || 0;
  // Si la marca es posterior a la última escritura remota, la nube no cambió
  // desde el cambio local: se puede subir sin pisar nada ajeno. SEGURO:
  // el atajo no vale para un estado vacío o casi vacío (navegador nuevo
  // con solo consentimiento/configuración): su marca reciente no prueba
  // que derive de la nube, así que cae a bajar/fusionar de abajo.
  if (pendiente && tRemoto && tMarca && tRemoto <= tMarca
    && !estadoVacio(local) && !estadoCasiVacio(local)) return { accion: 'subir', contenido: local };
  // Sin cambios locales pendientes, una nube más reciente se adopta.
  if (!pendiente && tRemoto > tLocal) return { accion: 'bajar', contenido: remoto };
  const fusion = fusionarDatos(null, local, remoto);
  if (!fusion.conflictos.length) {
    if (mismoContenido(fusion.valor, remoto)) return { accion: 'bajar', contenido: remoto };
    return { accion: 'subir', contenido: fusion.valor, aplicar: !mismoContenido(fusion.valor, local) };
  }
  return { accion: 'conflicto', contenido: fusion.valor, remoto, conflictos: fusion.conflictos };
}

function programarGuardadoNube() {
  if (!modoNube() || nubeSilencio || !haySesionNube() || !usuarioActual()?.nube) return;
  // Sin aceptación vigente de la sincronización no se sube nada: ni al
  // abrir la app ni por reintentos. Al re-aceptar se sincroniza entonces.
  if (!finalidadAutorizada(estado, 'sincronizacion')) return;
  // SEGURO: un estado vacío (solo consentimiento) no marca pendiente
  // ni programa subida: aceptar la política en un navegador nuevo no
  // puede disparar la subida del vacío sobre la nube con datos. La
  // sincronización explícita sí lee primero y baja/fusiona.
  if (estadoVacio(estado)) return;
  const uid = usuarioNube()?.id;
  if (!cuentaNubeActiva(uid)) return;
  const conflicto = conflictoNubeDe(uid);
  // La marca se escribe en el acto: si se cierra la app antes de terminar la
  // subida, se reintentará al volver a abrirla o al recuperar conexión.
  marcarNubePendiente(uid, conflicto ? 'conflicto' : 'cambio-local');
  cancelarTimerNube(uid);
  // Con un conflicto sin resolver no se sube nada automáticamente: se conserva
  // la marca y se espera a que el usuario elija o a una lectura manual.
  if (conflicto) return;
  nubeTimers.set(uid, setTimeout(() => {
    nubeTimers.delete(uid);
    if (cuentaNubeActiva(uid)) subirDatosNube();
  }, 1500));
}

// Envío protegido de UNA copia concreta a la nube: marca, escribe exigiendo
// la revisión leída (2.81: si otro dispositivo escribió entre la lectura y
// esta escritura, el servidor no pisa nada), guarda la copia confirmada como
// base común y comprueba que lo local no cambió durante el envío.
// Devuelve 'subido' | 'cambio' | 'conflicto-revision' | 'error' | 'otra-cuenta'.
async function enviarContenidoNube(uid, contenido, revisionEsperada) {
  const datos = clonarJSON(contenido);
  const marca = datos.actualizado || null;
  marcarNubePendiente(uid, 'subiendo');
  let resultado;
  try {
    resultado = await guardarDatosNubeRevision(datos, revisionEsperada);
  } catch (e) {
    ultimoErrorConflicto = traducirErrorNube(e?.message);
    // Se conserva la marca para reintentar sin bucles: al recuperar conexión,
    // al volver a abrir la app o con la sincronización manual.
    marcarNubePendiente(uid, 'error-subida');
    return 'error';
  }
  if (resultado.estado === 'conflicto') {
    // Otro dispositivo escribió en el mismo instante: no se ha pisado nada.
    // El llamador relee, fusiona con lo nuevo y reintenta (con límite).
    marcarNubePendiente(uid, 'cambio-local');
    return 'conflicto-revision';
  }
  // La nube tiene ya esta copia de ESTA cuenta: pasa a ser la base común de
  // este dispositivo para detectar cambios hechos desde otros dispositivos.
  guardarBaseNube(uid, datos);
  if (!cuentaNubeActiva(uid)) { marcarNubePendiente(uid, 'cambio-cuenta'); return 'otra-cuenta'; }
  // Se comprueba sobre los datos guardados del uid, no sobre quien esté activo.
  if ((datosUsuario(uid)?.actualizado || null) === marca) {
    limpiarNubePendiente(uid);
    return 'subido';
  }
  // Cambió algo local durante el envío: el llamador reintenta con lo último.
  return 'cambio';
}

// Sincroniza el estado local con la nube. Lee SIEMPRE antes de escribir y
// compara con la última copia confirmada (base común) para decidir: subir lo
// local, bajar lo remoto, fusionar los cambios de ambos, o dejar constancia de
// un conflicto sin sobrescribir nada. Una sola operación a la vez por cuenta.
// Devuelve 'sin-sesion' | 'otra-cuenta' | 'error' | 'subido' | 'bajado' |
// 'igual' | 'conflicto'.
// La base de fusión se normaliza en memoria antes de fusionar, igual que
// la copia remota: si trae ids duplicados o sin materializar, la fusión
// trabaja ya con identidades estables y no colapsa duplicados exactos.
async function leerBaseNubeNormalizada(uid) {
  const base = leerBaseNube(uid);
  if (!base) return null;
  return { ...base, contenido: await normalizarIdsEstables(clonarJSON(base.contenido)) };
}

async function subirDatosNube() {
  if (!modoNube() || !haySesionNube() || !usuarioActual()?.nube) return 'sin-sesion';
  if (!finalidadAutorizada(estado, 'sincronizacion')) return 'sin-consentimiento';
  const uid = usuarioNube()?.id;
  if (!uid) return 'sin-sesion';
  // Solo se sincroniza la cuenta que está activa en el dispositivo y con su
  // sesión: si se ha cambiado de cuenta, la operación no se atribuye a la nueva.
  if (!cuentaNubeActiva(uid)) return 'otra-cuenta';
  if (nubeSubiendo.has(uid)) return nubeSubiendo.get(uid);
  // Pestaña antigua: si otra pestaña ya guardó (y quizá subió) una copia
  // más nueva, se adopta antes de preparar/subir nada con la vieja.
  adoptarCopiaOtraPestana();
  // Sin identidades materializadas y persistidas no se fusiona ni se sube.
  if (!await prepararIdentidades(uid, estado)) return 'error';
  const promesa = (async () => {
    for (let intento = 0; intento < 3; intento++) {
      if (!cuentaNubeActiva(uid)) { marcarNubePendiente(uid, 'cambio-cuenta'); return 'otra-cuenta'; }
      const lectura = await leerDatosNubeSeguro();
      if (!cuentaNubeActiva(uid)) { marcarNubePendiente(uid, 'cambio-cuenta'); return 'otra-cuenta'; }
      if (lectura.estado === 'error') {
        // No se sabe qué hay en el servidor: ni se sobrescribe lo local ni se
        // sube como si estuviera vacío. La marca pendiente se conserva.
        nubeLecturaOk.delete(uid);
        marcarNubePendiente(uid, 'error-lectura');
        return 'error';
      }
      // Lectura correcta de ESTA cuenta: ya se puede actuar con garantías.
      nubeLecturaOk.add(uid);

      // Fase 3: antes de decidir, recuperar un conflicto guardado en
      // la cuenta que este dispositivo no conoce (o subir el aviso
      // local que aún no tiene copia en el servidor).
      await recuperarConflictoServidor(uid);

      // Un conflicto declarado solo se cierra desde resolverConflictoNube():
      // ni una sincronización automática ni un reintento lo resuelven
      // sobrescribiendo.
      if (conflictoNubeDe(uid)) { marcarNubePendiente(uid, 'conflicto'); return 'conflicto'; }

      // Otra pestaña pudo guardar mientras se leía la nube: con la copia
      // de disco adoptada se relee y se planifica sobre lo nuevo, nunca
      // se sube el estado viejo de esta pestaña sobre la nube.
      if (adoptarCopiaOtraPestana()) continue;
      const local = datosLocales(estado);
      let base;
      try { base = await leerBaseNubeNormalizada(uid); }
      catch { marcarNubePendiente(uid, 'error-lectura'); return 'error'; }
      let plan = planificarSincronizacion(uid, local, lectura, base);
      // Guarda dura también al aplicar el plan, por si alguna vía
      // futura construyera un plan sin pasar por el seguro.
      if (plan.accion === 'subir' && lectura.estado === 'ok'
        && estadoVacio(plan.contenido) && !estadoVacio(lectura.contenido)) {
        plan = bajarRemotoConRgpdLocal(local, lectura.contenido);
      }

      if (plan.accion === 'igual') {
        limpiarNubePendiente(uid);
        if (lectura.estado === 'ok') guardarBaseNube(uid, lectura.contenido);
        else limpiarBaseNube(uid);
        return 'igual';
      }
      if (plan.accion === 'bajar') {
        if (!await aplicarContenidoNube(uid, plan.contenido)) return 'error';
        // Si se bajó fusionando una aceptación local más nueva, la
        // base común es la copia remota tal cual y se continúa el
        // ciclo: la siguiente vuelta sube la fusión completa (datos
        // de la nube + aceptación nueva), nunca el vacío local.
        guardarBaseNube(uid, plan.baseRemota || plan.contenido);
        if (plan.continuar) { marcarNubePendiente(uid, 'cambio-local'); continue; }
        limpiarNubePendiente(uid);
        return 'bajado';
      }
      if (plan.accion === 'conflicto') {
        // Se conservan ambos lados: lo local queda con los cambios remotos que
        // no chocan y la copia remota completa se guarda aparte como constancia.
        // Fase 3: el conflicto también se persiste en la cuenta, con las
        // dos copias y la revisión remota, para recuperarlo en cualquier
        // dispositivo. Si el servidor aún no tiene la Fase 3, queda
        // solo local como en la 2.86.
        const registroConflicto = guardarConflictoNube(uid, plan.remoto, plan.conflictos, {
          local, revisionRemota: lectura.revision,
        });
        await persistirConflictoServidor(uid, registroConflicto);
        if (esObjetoPlano(plan.contenido) && !await aplicarContenidoNube(uid, plan.contenido)) return 'error';
        marcarNubePendiente(uid, 'conflicto');
        return 'conflicto';
      }
      // plan.accion === 'subir'
      if (plan.aplicar && !await aplicarContenidoNube(uid, plan.contenido)) return 'error';
      const r = await enviarContenidoNube(uid, plan.contenido, lectura.revision);
      if (r === 'subido') return 'subido';
      if (r === 'error' || r === 'otra-cuenta') return r;
      // r === 'cambio': cambió lo local durante el envío.
      // r === 'conflicto-revision': otro dispositivo escribió en el mismo
      // instante y el servidor no pisó nada. En ambos casos se relee,
      // se fusiona con lo nuevo y se reintenta, con el límite del bucle.
      if (!cuentaNubeActiva(uid)) { marcarNubePendiente(uid, 'cambio-cuenta'); return 'otra-cuenta'; }
    }
    // Reintentos agotados: no se ha perdido nada en ningún lado; queda la
    // marca pendiente y se reintentará al recuperar conexión, al abrir la
    // app o con la sincronización manual.
    marcarNubePendiente(uid, 'cambio-local');
    return 'error';
  })();
  nubeSubiendo.set(uid, promesa);
  try { return await promesa; } finally {
    if (nubeSubiendo.get(uid) === promesa) nubeSubiendo.delete(uid);
  }
}

// Compatibilidad con las llamadas existentes que solo esperan un booleano.
async function guardarEnNube() {
  return (await subirDatosNube()) === 'subido';
}

// Lectura remota con tres resultados posibles, sin confundir "vacío" con "error":
// { estado: 'ok', contenido, revision } → lectura correcta con datos
// { estado: 'vacio', revision } → sin registro útil (revision null si no
//   hay fila; si la fila existe vacía, su revisión manda al escribir)
// { estado: 'error', error } → no se ha podido leer
async function leerDatosNubeSeguro() {
  try {
    const fila = await leerDatosNube();
    if (!fila) return { estado: 'vacio', revision: null };
    const contenido = fila.contenido;
    const revision = Number.isFinite(fila.revision) ? fila.revision : null;
    if (!contenido || typeof contenido !== 'object' || Array.isArray(contenido)
      || !Object.keys(contenido).length) return { estado: 'vacio', revision };
    // La copia remota se normaliza antes de cualquier fusión o aplicación.
    await normalizarIdsEstables(contenido);
    return { estado: 'ok', contenido, revision };
  } catch (error) {
    return { estado: 'error', error };
  }
}

// Reintento al recuperar conexión: solo si hay una subida pendiente marcada.
// Primero se lee el servidor y después se decide; nunca se sube a ciegas.
// No programa reintentos encadenados (sin bucles).
async function reintentarNubePendiente() {
  if (!modoNube() || !haySesionNube() || !usuarioActual()?.nube) return;
  const uid = usuarioNube()?.id;
  if (!uid || !cuentaNubeActiva(uid) || !nubePendienteDe(uid)) return;
  await sincronizarDatosNube();
}

// Sincronización manual, de arranque o de reintento: delega en subirDatosNube(),
// que lee antes de escribir y decide subir, bajar, fusionar o dejar constancia
// de un conflicto. Devuelve null sin sesión; con sesión, el resultado de
// subirDatosNube() ('subido' | 'bajado' | 'igual' | 'conflicto' | 'error' |
// 'otra-cuenta').
async function sincronizarDatosNube() {
  if (!modoNube() || !haySesionNube() || !usuarioActual()?.nube) return null;
  registrarAceptacionPoliticaServidor().catch(() => {}); // reintento si quedó pendiente
  const uid = usuarioNube()?.id;
  if (!uid) return null;
  if (!cuentaNubeActiva(uid)) return 'otra-cuenta';
  const r = await subirDatosNube();
  return r === 'sin-sesion' ? null : r;
}

// Resolución explícita de un conflicto por el usuario.
// - 'local': se conserva lo de este dispositivo y se sube, pero SOLO si la
// nube no cambió desde el aviso; si cambió, se renueva el aviso y no se
// descarta ningún lado.
// - 'remoto': se aplican los datos de la nube en este dispositivo.
// Antes de descartar un lado se guarda una copia en
// `mientrenamiento:nube-respaldo-conflicto:<uid>`: una elección explícita nunca
// destruye la otra versión sin dejar rastro.
// Devuelve 'subido' | 'bajado' | 'cambio-remoto' | 'sin-conflicto' | 'error' |
// 'otra-cuenta' | 'sin-sesion'.
async function resolverConflictoNube(modo) {
  ultimoErrorConflicto = '';
  if (!modoNube() || !haySesionNube() || !usuarioActual()?.nube) return 'sin-sesion';
  const uid = usuarioNube()?.id;
  if (!uid) return 'sin-sesion';
  if (!cuentaNubeActiva(uid)) return 'otra-cuenta';
  let conflicto = conflictoNubeDe(uid);
  if (!conflicto) return 'sin-conflicto';
  if (modo !== 'local' && modo !== 'remoto') return 'error';
  // Subir la copia de este dispositivo exige consentimiento de
  // sincronización vigente en esa copia; sin él no se sube nada.
  if (modo === 'local' && !conflicto.recuperado
    && !finalidadAutorizada(estado, 'sincronizacion')) return 'sin-consentimiento';
  if (nubeSubiendo.has(uid)) { try { await nubeSubiendo.get(uid); } catch { /* da igual */ } }
  // Se relee para no resolver contra una nube que cambió después del aviso.
  const lectura = await leerDatosNubeSeguro();
  if (!cuentaNubeActiva(uid)) return 'otra-cuenta';
  if (lectura.estado === 'error') {
    nubeLecturaOk.delete(uid);
    ultimoErrorConflicto = traducirErrorNube(lectura.error?.message);
    return 'error';
  }
  nubeLecturaOk.add(uid);
  const remotoAhora = lectura.estado === 'ok' ? lectura.contenido : null;

  // Si la nube ya no es la misma del aviso, el aviso queda obsoleto: se renueva
  // con la copia actual y NO se descarta ningún lado todavía.
  if (!mismoContenido(remotoAhora, conflicto.remoto)) {
    if (remotoAhora) {
      let base = null;
      try { base = await leerBaseNubeNormalizada(uid); }
      catch (e) { ultimoErrorConflicto = traducirErrorNube(e?.message); return 'error'; }
      const fusion = fusionarDatos(base?.contenido || null, datosLocales(estado), remotoAhora);
      // Fase 3: el aviso renovado también se persiste en la cuenta y
      // la fila anterior del servidor se retira para no dejar un
      // conflicto obsoleto recuperable en otro dispositivo.
      const registroRenovado = guardarConflictoNube(
        uid, remotoAhora, fusion.conflictos.length ? fusion.conflictos : conflicto.campos,
        {
          local: conflicto.recuperado && conflicto.local ? conflicto.local : datosLocales(estado),
          revisionRemota: lectura.revision,
          recuperado: Boolean(conflicto.recuperado),
        },
      );
      const filaNueva = await persistirConflictoServidor(uid, registroRenovado);
      if (conflicto.servidorId && filaNueva?.id && filaNueva.id !== conflicto.servidorId) {
        try { await borrarConflictoNubeServidor(conflicto.servidorId); } catch { /* limpieza */ }
      }
    }
    marcarNubePendiente(uid, 'conflicto');
    return 'cambio-remoto';
  }

  // Fase 3: si el conflicto está persistido en el servidor, la
  // resolución es atómica allí (solo escribe si la revisión sigue
  // siendo la del aviso y borra la fila al resolver). Sin SQL de la
  // Fase 3, la RPC devuelve null y se sigue por el camino de siempre.
  if (conflicto.servidorId) {
    // La revisión pudo moverse sin cambiar el contenido (otro
    // dispositivo reescribió la misma copia): el contenido ya se ha
    // comprobado igual arriba, así que se actualiza la revisión de
    // la fila guardada y se resuelve; antes esto devolvía
    // «cambio-remoto» en bucle al reintentar (2026-12-30).
    if (Number.isFinite(lectura.revision)
      && conflicto.revisionRemota !== lectura.revision) {
      const registroActualizado = guardarConflictoNube(
        uid, conflicto.remoto, conflicto.campos,
        {
          local: conflicto.local || datosLocales(estado),
          revisionRemota: lectura.revision,
          servidorId: conflicto.servidorId, clave: conflicto.clave,
          recuperado: Boolean(conflicto.recuperado),
        },
      );
      await persistirConflictoServidor(uid, registroActualizado);
      conflicto = conflictoNubeDe(uid) || registroActualizado;
    }
    const nuevaMarca = new Date().toISOString();
    // Qué copia elige el usuario y qué copia se descarta (respaldo).
    let elegido; let descartado; let modoServidor; let contenidoServidor = null;
    if (modo === 'local' && !conflicto.recuperado) {
      elegido = { ...datosLocales(estado), actualizado: nuevaMarca };
      descartado = remotoAhora || conflicto.remoto;
      modoServidor = 'local'; contenidoServidor = elegido;
    } else if (modo === 'local' && conflicto.recuperado) {
      // Este dispositivo ya es la copia del servidor: conservarla es
      // resolver a favor del lado remoto guardado.
      elegido = remotoAhora || conflicto.remoto;
      descartado = conflicto.local;
      modoServidor = 'remoto';
    } else if (modo === 'remoto' && !conflicto.recuperado) {
      elegido = remotoAhora || conflicto.remoto;
      descartado = datosLocales(estado);
      modoServidor = 'remoto';
    } else {
      // Traer la copia del otro dispositivo guardada en el servidor.
      elegido = { ...clonarJSON(conflicto.local), actualizado: nuevaMarca };
      descartado = datosLocales(estado);
      modoServidor = 'local'; contenidoServidor = elegido;
    }
    if (!esObjetoPlano(elegido)) { marcarNubePendiente(uid, 'conflicto'); return 'cambio-remoto'; }
    let resultadoServidor = null;
    try {
      resultadoServidor = await resolverConflictoNubeServidor(
        conflicto.servidorId, modoServidor, contenidoServidor);
    } catch (e) {
      // El aviso queda intacto para reintentar y el detalle se enseña.
      ultimoErrorConflicto = traducirErrorNube(e?.message);
      marcarNubePendiente(uid, 'conflicto');
      return 'error';
    }
    if (resultadoServidor?.estado === 'cambio-remoto') {
      marcarNubePendiente(uid, 'conflicto');
      return 'cambio-remoto';
    }
    if (resultadoServidor?.estado === 'ok') {
      guardarRespaldoConflicto(uid, modo === 'local' ? 'remoto' : 'local', descartado);
      conflictosServidorRevisados.delete(uid);
      const aplicado = resultadoServidor.contenido || elegido;
      if (!await aplicarContenidoNube(uid, aplicado)) {
        // El servidor ya resolvió y borró la fila: no se dice «nada
        // se ha sobrescrito». Queda aviso local (sin id de servidor)
        // con la copia elegida como lado remoto para reintentar
        // traerla con «Traer los de la nube» tras liberar espacio.
        guardarConflictoNube(uid, aplicado, conflicto.campos, {
          local: descartado, revisionRemota: resultadoServidor.revision,
        });
        ultimoErrorConflicto = identidadMotivo
          || 'No se ha podido guardar en este dispositivo. Revisa el espacio disponible.';
        marcarNubePendiente(uid, 'conflicto');
        return 'error-aplicar';
      }
      limpiarConflictoNube(uid);
      guardarBaseNube(uid, aplicado);
      limpiarNubePendiente(uid);
      return modo === 'local' ? 'subido' : 'bajado';
    }
    // 'sin-conflicto' o null: el servidor ya no lo tiene (otro
    // dispositivo lo resolvió) o aún no tiene la Fase 3. Se sigue
    // por el camino local de abajo sin perder el aviso de aquí.
    if (resultadoServidor?.estado === 'sin-conflicto' && conflicto.recuperado) {
      // Otro dispositivo ya eligió: se sincroniza para traer el
      // resultado en vez de imponer la elección de aquí.
      limpiarConflictoNube(uid);
      conflictosServidorRevisados.delete(uid);
      const r = await subirDatosNube();
      return r === 'bajado' || r === 'igual' ? 'bajado' : r;
    }
  }

  if (modo === 'remoto') {
    if (!remotoAhora) { marcarNubePendiente(uid, 'conflicto'); return 'cambio-remoto'; }
    // Respaldo del lado local antes de descartarlo. El aviso solo se
    // limpia cuando la copia elegida quedó aplicada en el dispositivo.
    guardarRespaldoConflicto(uid, 'local', datosLocales(estado));
    if (!await aplicarContenidoNube(uid, remotoAhora)) {
      ultimoErrorConflicto = identidadMotivo
        || 'No se ha podido guardar en este dispositivo. Revisa el espacio disponible.';
      marcarNubePendiente(uid, 'conflicto');
      return 'error-aplicar';
    }
    limpiarConflictoNube(uid);
    guardarBaseNube(uid, remotoAhora);
    limpiarNubePendiente(uid);
    return 'bajado';
  }

  // modo === 'local': se conserva lo de este dispositivo y se sube a la
  // nube. El aviso solo se limpia con la subida confirmada: si el
  // servidor rechaza o la revisión se movió, queda para reintentar y
  // no se sobrescribe nada por la vía automática.
  guardarRespaldoConflicto(uid, 'remoto', remotoAhora || conflicto.remoto);
  let revision = lectura.revision;
  for (let intento = 0; intento < 3; intento++) {
    const nuevaMarca = new Date().toISOString();
    const local = datosLocales(estado);
    if (!await aplicarContenidoNube(uid, local, { actualizado: nuevaMarca })) {
      ultimoErrorConflicto = identidadMotivo
        || 'No se ha podido guardar en este dispositivo. Revisa el espacio disponible.';
      marcarNubePendiente(uid, 'conflicto');
      return 'error-aplicar';
    }
    const datos = clonarJSON(local);
    datos.actualizado = nuevaMarca;
    const r = await enviarContenidoNube(uid, datos, revision);
    if (r === 'subido') { limpiarConflictoNube(uid); return 'subido'; }
    if (r === 'error' || r === 'otra-cuenta') {
      marcarNubePendiente(uid, 'conflicto');
      return r;
    }
    // 'cambio' (lo local cambió durante la subida) o
    // 'conflicto-revision' (otro dispositivo escribió en el mismo
    // instante): se relee; si el contenido remoto sigue siendo el
    // del aviso se reintenta con la revisión nueva y la copia
    // local más reciente, sin volver a declarar el conflicto.
    const relectura = await leerDatosNubeSeguro();
    if (relectura.estado === 'error') {
      ultimoErrorConflicto = traducirErrorNube(relectura.error?.message);
      marcarNubePendiente(uid, 'conflicto');
      return 'error';
    }
    const remotoReleido = relectura.estado === 'ok' ? relectura.contenido : null;
    if (!mismoContenido(remotoReleido, conflicto.remoto)) {
      marcarNubePendiente(uid, 'conflicto');
      return 'cambio-remoto';
    }
    revision = relectura.revision;
  }
  marcarNubePendiente(uid, 'conflicto');
  return 'error';
}

// Entra con una sesión de la nube ya iniciada.
async function entrarConNube(sesion) {
  const uid = sesion?.user?.id;
  if (!uid) return;
  let perfil = null;
  try { perfil = await miPerfilNube(); } catch { perfil = null; }
  if (!perfil) { await new Promise(r => setTimeout(r, 900)); try { perfil = await miPerfilNube(); } catch { /* sigue sin perfil */ } }
  if (!await adoptarPerfilNube(uid, perfil, sesion.user)) {
    desbloqueado = false;
    toast(identidadMotivo, { ms: 9000 });
    ir('login');
    return;
  }
  aplicarAceptacionRegistro();
  desbloqueado = true;
  recuperacionProc.ok = false; recuperacionProc.codigo = null; recuperacionProc.usuario = null; ui.recMetodo = null;
  limpiarRecuperacionNube();
  await sincronizarDatosNube();
  restaurarChatCoach();
  cargarContenidos();
  cargarCatalogos();
  ir(estado.plan ? 'hoy' : 'bienvenida');
}

// Fallo de red o del servidor al validar la sesión: la petición no
// obtuvo respuesta útil (sin status, 5xx o timeout). No es lo mismo
// que una sesión rechazada (401/403): eso sí debe pedir acceso.
function esFalloRedNube(e) {
  const m = String(e?.message || e || '').toLowerCase();
  return !e?.status || e.status >= 500
    || m.includes('failed to fetch') || m.includes('networkerror')
    || m.includes('load failed') || m.includes('tardado demasiado');
}

// Al abrir la app: si hay una sesión de la nube guardada, se recupera sola
// (y se refresca el token si hacía falta), para no pedir el acceso cada vez.
async function restaurarSesionNube() {
  const uid = usuarioNube()?.id;
  let perfil = null;
  let falloRed = false;
  if (uid) {
    try { perfil = await miPerfilNube(); }
    catch (e) {
      falloRed = esFalloRedNube(e);
      try { await refrescarNube(); perfil = await miPerfilNube(); falloRed = false; }
      catch (e2) { perfil = null; falloRed = falloRed || esFalloRedNube(e2); }
    }
    if (perfil) {
      if (!await adoptarPerfilNube(uid, perfil, usuarioNube())) {
        desbloqueado = false;
        toast(identidadMotivo, { ms: 9000 });
      } else {
        aplicarAceptacionRegistro();
        desbloqueado = true;
        await sincronizarDatosNube();
      }
      restaurarChatCoach();
    } else if (uid && (navigator.onLine === false || falloRed)) {
      // No se puede validar la sesión: sin red, o con red pero el
      // servidor inalcanzable desde esta app (captura de Daniel
      // 2026-12-31: 4G funcionando, en Chrome entraba y la instalada
      // caía a login). Los datos de este dispositivo son los del
      // último acceso: se abre la app en local y se reintenta la nube
      // después (temporizador, vuelta a primer plano y evento online).
      // Se conservan tal cual el perfil local, sus permisos y su beta.
      if (usuarios.lista.some(u => u.id === uid)) {
        usuarios.activo = uid;
        usuarioLogin = uid;
        guardarUsuarios();
        estado = cargar(uid);
        // Materializar y persistir identidades antes de abrir la puerta
        if (!await prepararIdentidades(usuarios.activo, estado)) {
          desbloqueado = false;
          arrancandoNube = false;
          return;
        }
      } else if (!await adoptarPerfilNube(uid, null, usuarioNube())) {
        desbloqueado = false;
        arrancandoNube = false;
        render();
        return;
      }
      desbloqueado = true;
      restaurarChatCoach();
      toast('No se ha podido comprobar tu sesión con el servidor. Entras con tus datos de este dispositivo y lo reintento en un momento.', { ms: 7000 });
      // Reintento de la nube sin cerrar la puerta local: si el
      // servidor vuelve, sincroniza; si no, se sigue en local.
      setTimeout(() => { if (desbloqueado) sincronizarDatosNube().then(() => render()).catch(() => {}); }, 30000);
    }
  }
  arrancandoNube = false;
  render();
  cargarContenidos();
  cargarCatalogos();
}

// Contenidos globales que publica el dueño. Se leen con la clave pública y la
// seguridad la pone la base de datos: los usuarios normales solo pueden leer.
const CLAVE_CACHE_GLOBALES = 'mientrenamiento:globales';
function leerCacheGlobales() {
  try { return JSON.parse(localStorage.getItem(CLAVE_CACHE_GLOBALES)) || null; } catch { return null; }
}
function guardarCacheGlobales(parche) {
  try {
    localStorage.setItem(CLAVE_CACHE_GLOBALES, JSON.stringify({ ...(leerCacheGlobales() || {}), ...parche }));
  } catch { /* sin espacio: se sigue sin caché */ }
}
function aplicarCacheGlobales() {
  const cache = leerCacheGlobales();
  if (!cache) return;
  if (Array.isArray(cache.contenidos) && !ui.contenidos.length) ui.contenidos = cache.contenidos;
  if (cache.catalogos && ui.catalogosEstado === 'inicial') {
    ui.catalogos = {
      ejercicio: cache.catalogos.ejercicio || [],
      alimento: cache.catalogos.alimento || [],
      rutina: cache.catalogos.rutina || [],
    };
    sincronizarEjerciciosGlobales(ui.catalogos.ejercicio.filter(x => x.activo !== false).map(x => x.datos));
    sincronizarAlimentosGlobales(ui.catalogos.alimento.filter(x => x.activo !== false).map(x => x.datos));
  }
}

async function cargarContenidos() {
  if (ui.contenidosEstado === 'inicial') ui.contenidosEstado = 'cargando';
  try {
    const lista = await listarContenidosNube();
    const todos = Array.isArray(lista) ? lista : [];
    const cambio = JSON.stringify(todos) !== JSON.stringify(ui.contenidos);
    ui.contenidos = todos;
    ui.contenidosEstado = 'listo';
    guardarCacheGlobales({ contenidos: todos.filter(a => a.activo !== false) });
    const r = ruta();
    if (cambio && (r === '' || r === 'hoy' || r === 'inicio' || r === 'ajustes' || r === 'ajustes/contenidos')) render();
    else if (r === 'ajustes') render();
  } catch {
    if (ui.contenidosEstado !== 'listo') ui.contenidosEstado = 'error';
    /* sin conexión: se conservan los contenidos ya cargados */
  }
}

// Catálogos globales del dueño: ejercicios, alimentos y rutinas.
// Se leen con la clave pública; la base de datos solo entrega los activos a
// las cuentas normales. Si no están creadas las tablas, la app sigue funcionando
// con su catálogo de serie y el panel avisa de qué falta.
async function cargarCatalogos() {
  ui.catalogosEstado = 'cargando';
  try {
    const [ejercicios, alimentos, rutinas] = await Promise.all([
      listarCatalogoNube('ejercicio'),
      listarCatalogoNube('alimento'),
      listarCatalogoNube('rutina'),
    ]);
    ui.catalogos = {
      ejercicio: Array.isArray(ejercicios) ? ejercicios : [],
      alimento: Array.isArray(alimentos) ? alimentos : [],
      rutina: Array.isArray(rutinas) ? rutinas : [],
    };
    ui.catalogosEstado = 'listo';
    ui.catalogosError = '';
    guardarCacheGlobales({ catalogos: {
      ejercicio: ui.catalogos.ejercicio.filter(x => x.activo !== false),
      alimento: ui.catalogos.alimento.filter(x => x.activo !== false),
      rutina: ui.catalogos.rutina.filter(x => x.activo !== false),
    } });
    sincronizarEjerciciosGlobales(ui.catalogos.ejercicio.filter(x => x.activo !== false).map(x => x.datos));
    sincronizarAlimentosGlobales(ui.catalogos.alimento.filter(x => x.activo !== false).map(x => x.datos));
  } catch (e) {
    ui.catalogosEstado = 'error';
    ui.catalogosError = traducirErrorNube(e.message);
  }
  const r = ruta();
  if (/^ajustes\/admin|^programa\/mias$/.test(r)) render();
}

// Aceptación obligatoria de la política al crear una cuenta (nube o local).
// Casilla sin premarcar; la política se lee en una hoja sin perder el formulario.
// La asistencia con IA es una finalidad opcional separada: no va en esta casilla.
function aceptaPoliticaHTML(nube) {
  return `<div class="acepta-politica">
 <label><input type="checkbox" name="declaraMayorEdad" value="si" required>
 <span>Declaro que tengo <b>18 años o más</b>. DanTal es solo para personas adultas.</span></label>
 <label><input type="checkbox" name="aceptaPolitica" value="si" required>
 <span>He leído y acepto la <b>política de privacidad</b> (versión ${esc(POLITICA.version)})${nube
        ? ', incluida la <b>sincronización en la nube</b> de mis datos de salud. Sin aceptarla no se puede crear la cuenta.'
        : '. Mis datos se guardan solo en este dispositivo; la sincronización en la nube y la asistencia con IA son opcionales y se deciden aparte.'}</span></label>
 <button type="button" class="enlace" data-a="verPolitica">Leer la política de privacidad</button>
 </div>`;
}
const CLAVE_RGPD_PENDIENTE = 'dantal:rgpd-pendiente';
// Registra en estado.rgpd la aceptación hecha al crear la cuenta nube, sin
// pisar un consentimiento ya registrado de la misma versión.
function aplicarAceptacionRegistro() {
  let pendiente = null;
  try { pendiente = JSON.parse(localStorage.getItem(CLAVE_RGPD_PENDIENTE) || 'null'); } catch { pendiente = null; }
  if (!pendiente || pendiente.version !== POLITICA.version) return;
  const actual = consentimiento(estado);
  if (!actual || actual.version !== POLITICA.version || !actual.aceptado) {
    estado.rgpd = { version: pendiente.version, fecha: pendiente.fecha, aceptado: true, finalidades: ['esencial', 'sincronizacion'] };
    guardar();
  }
  try { localStorage.removeItem(CLAVE_RGPD_PENDIENTE); } catch { /* da igual */ }
}

// Constancia de la reaceptación junto a la cuenta (RPC
// aceptar_mi_politica). La aceptación local en estado.rgpd manda para
// usar la app; si el registro en servidor falla (sin red o SQL aún
// sin aplicar), queda pendiente y se reintenta al sincronizar, sin
// bloquear a la persona en la pantalla de aceptación.
const CLAVE_RGPD_SERVIDOR_PENDIENTE = 'dantal:rgpd-servidor-pendiente';
async function registrarAceptacionPoliticaServidor(forzar = false) {
  if (!modoNube() || !haySesionNube()) return true;
  const uid = usuarioNube()?.id;
  if (!uid || usuarioActual()?.id !== uid) return true;
  let pendiente = null;
  try { pendiente = JSON.parse(localStorage.getItem(CLAVE_RGPD_SERVIDOR_PENDIENTE) || 'null'); } catch { pendiente = null; }
  // Solo se llama al servidor tras reaceptar (forzar) o si quedó un
  // registro pendiente: llamarlo en cada sincronización movería la
  // fecha de aceptación guardada en el perfil.
  const version = forzar && consentimiento(estado)?.aceptado
    ? consentimiento(estado).version
    : (pendiente?.uid === uid && pendiente?.version ? pendiente.version : null);
  if (!version) return true;
  try {
    await aceptarMiPoliticaNube(version);
    try { localStorage.removeItem(CLAVE_RGPD_SERVIDOR_PENDIENTE); } catch { /* da igual */ }
    return true;
  } catch {
    try {
      localStorage.setItem(CLAVE_RGPD_SERVIDOR_PENDIENTE,
        JSON.stringify({ uid, version }));
    } catch { /* sin espacio: se reintentará desde estado.rgpd */ }
    return false;
  }
}

// Pantalla de acceso con cuentas reales. 2.78: lo primero que ve quien
// llega sin cuenta es la identidad de DanTal y el camino a crear su
// plan (el registro de siempre, con su política y su edad); entrar con
// una cuenta que ya existe queda justo debajo, visible. Sin cuestionario
// ni datos de salud antes de crear la cuenta.
function loginNube() {
  return `<div class="login">
 ${isotipoCuadrado({ tam: 72, clase: 'login-logo' })}
 <h1>${MARCA.nombre}</h1>
 <p class="login-eslogan">${MARCA.eslogan}</p>
 <p class="tenue">${MARCA.frase}</p>
 <a class="btn" href="#registro">Crear mi plan personalizado</a>
 <p class="tenue centro" style="margin:18px 0 0">¿Ya tienes cuenta? Entra:</p>
 <form id="formNubeLogin" class="tarjeta" novalidate>
 <label class="campo">Correo
 <input type="email" name="correo" autocomplete="email" required autofocus spellcheck="false" autocapitalize="off" placeholder="tucorreo@ejemplo.com"></label>
 <label class="campo">Contraseña
 <span class="clave-fila"><input type="password" name="clave" autocomplete="current-password" required>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 <p class="tenue error" id="avisoLogin"></p>
 <button class="btn" type="submit">${ico('candado-abierto')} Entrar</button>
 <p class="centro" style="margin:8px 0 0"><a class="enlace" href="#recuperar-clave">¿Has olvidado tu contraseña?</a></p>
 </form>
 <p class="tenue centro">Tu cuenta se guarda en la nube. Tus datos de entrenamiento siguen en este dispositivo.</p>
 </div>`;
}

function recuperarClaveNube() {
  if (!modoNube()) return login();
  return `<div class="login">
 ${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
 <h1>Recuperar contraseña</h1>
 <p class="tenue">Escribe el correo de tu cuenta y te enviaremos un enlace para crear una contraseña nueva.</p>
 <form id="formRecuperarClaveNube" class="tarjeta" novalidate>
 <label class="campo">Correo
 <input type="email" name="correo" autocomplete="email" required autofocus spellcheck="false" autocapitalize="off" placeholder="tucorreo@ejemplo.com"></label>
 <p class="tenue" id="avisoRecuperarClaveNube" aria-live="polite"></p>
 <button class="btn" type="submit" id="btnRecuperarClaveNube">Enviar enlace</button>
 </form>
 <a class="btn sec" href="#login">Volver al acceso</a>
 </div>`;
}

function nuevaClaveNube() {
  if (!modoNube()) return login();
  const tieneToken = Boolean(recuperacionNube.token && recuperacionNube.tipo === 'recovery');
  if (!tieneToken) {
    return `<div class="login">
 ${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
 <h1>Enlace no válido</h1>
 <p class="tenue">El enlace de recuperación no es válido, ha caducado o ya se ha usado. Solicita uno nuevo.</p>
 <a class="btn" href="#recuperar-clave">Solicitar nuevo enlace</a>
 <a class="btn sec" href="#login">Volver al acceso</a>
 </div>`;
  }
  return `<div class="login">
 ${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
 <h1>Nueva contraseña</h1>
 <p class="tenue">Escribe tu nueva contraseña para tu cuenta.</p>
 <form id="formNuevaClaveNube" class="tarjeta" novalidate>
 <label class="campo">Nueva contraseña
 <span class="clave-fila"><input type="password" name="clave" minlength="8" autocomplete="new-password" required autofocus placeholder="Al menos 8 caracteres">
 <button type="button" class="icono peq" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 <label class="campo">Repite la contraseña
 <span class="clave-fila"><input type="password" name="clave2" minlength="8" autocomplete="new-password" required>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave2" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 <p class="tenue error" id="avisoNuevaClaveNube" aria-live="polite"></p>
 <button class="btn" type="submit" id="btnNuevaClaveNube">Guardar contraseña</button>
 </form>
 <a class="btn sec" href="#login">Volver al acceso</a>
 </div>`;
}

// Pantalla para crear una cuenta nueva.
function registroNube() {
  if (!modoNube()) return login(); // el registro con cuenta real solo existe con servidor
  if (!estadoRegistro.ts && !estadoRegistro.cargando) cargarEstadoRegistroNube();
  const conocido = estadoRegistro.ok && estadoRegistro.ts > 0;
  const errorConsulta = Boolean(estadoRegistro.error) && !estadoRegistro.cargando;
  const cargando = estadoRegistro.cargando || (!conocido && !errorConsulta);
  const cerrado = conocido && !estadoRegistro.abierto;
  const abierto = conocido && estadoRegistro.abierto;
  const avisoEstado = errorConsulta
    ? `<p class="tenue error">No se ha podido comprobar el estado del registro. ${esc(estadoRegistro.error)} <button type="button" class="enlace" data-a="registroEstadoRecargar">Reintentar</button></p>`
    : cargando
      ? `<p class="tenue">Comprobando disponibilidad de registro…</p>`
      : cerrado
        ? `<p class="tenue">El registro normal está cerrado. Puedes crear cuenta solo con un <b>código de invitación válido</b>.</p>`
        : `<p class="tenue">El registro normal está abierto.</p>`;
  const bloqueoEnvio = !conocido || errorConsulta || cargando;
  return `<div class="login">
 ${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
 <h1>Crear cuenta</h1>
 <p class="tenue" id="registroIntro">${cerrado ? 'Crea tu cuenta de prueba con el código que te ha facilitado el propietario.' : 'Crea tu cuenta para entrar. Si tienes un código de invitación, también puedes usarlo aquí.'}</p>
 <div id="registroEstadoAviso">${avisoEstado}</div>
 <form id="formNubeRegistro" class="tarjeta" novalidate>
 <label class="campo">Tu nombre<input type="text" name="nombre" maxlength="24" required autofocus autocomplete="name" placeholder="Por ejemplo: Ana"></label>
 <label class="campo">Correo
 <input type="email" name="correo" autocomplete="email" required spellcheck="false" autocapitalize="off" placeholder="tucorreo@ejemplo.com"></label>
 <label class="campo" id="campoCodigoBetaRegistro"><span id="labelCodigoBetaRegistro">${cerrado ? 'Código de invitación' : `Código de invitación ${abierto ? '(opcional)' : ''}`}</span>
 <input type="text" name="codigoBeta" autocomplete="one-time-code" spellcheck="false" autocapitalize="characters" ${cerrado ? 'required' : ''} placeholder="DNTB-XXXX-XXXX-XXXX"></label>
 <label class="campo">Contraseña
 <span class="clave-fila"><input type="password" name="clave" minlength="8" autocomplete="new-password" required placeholder="Al menos 8 caracteres">
 <button type="button" class="icono peq" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 <label class="campo">Repite la contraseña
 <span class="clave-fila"><input type="password" name="clave2" minlength="8" autocomplete="new-password" required>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave2" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 ${aceptaPoliticaHTML(true)}
 <p class="tenue error" id="avisoRegistro"></p>
 <button class="btn" type="submit" id="btnRegistroNube" disabled>${cerrado ? 'Crear cuenta de prueba' : 'Crear cuenta'}</button>
 </form>
 <a class="btn sec" href="#login">Volver al acceso</a>
 </div>`;
}

function login() {
  if (modoNube()) return loginNube();
  const lista = usuarios.lista;
  const sel = lista.some(u => u.id === usuarioLogin) ? usuarioLogin : usuarios.activo;
  const u = lista.find(x => x.id === sel) || lista[0];
  const tieneClave = Boolean(datosUsuario(u.id).seguridad?.activa);
  const correo = datosUsuario(u.id).seguridad?.correo || '';
  const campoUsuario = `<label class="campo">Usuario
 <input type="text" name="usuarioNombre" data-a="loginUsuarioNombre" list="listaUsuarios" value="${esc(u.nombre)}" autocomplete="username" spellcheck="false" autocapitalize="off" required ${lista.length > 1 ? 'autofocus' : ''}>
 <datalist id="listaUsuarios">${lista.map(x => `<option value="${esc(x.nombre)}"></option>`).join('')}</datalist>
 </label>`;
  const campoCorreo = `<label class="campo">Correo
 <input type="email" name="correo" autocomplete="email" value="${esc(correo)}" placeholder="tucorreo@ejemplo.com" spellcheck="false">
 </label>`;
  const formulario = tieneClave
    ? `<form id="formLogin" class="tarjeta" novalidate>
 ${campoUsuario}
 ${campoCorreo}
 <label class="campo">Contraseña
 <span class="clave-fila">
 <input type="password" name="clave" autocomplete="current-password" required ${lista.length > 1 ? '' : 'autofocus'}>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button>
 </span>
 </label>
 <p class="tenue error" id="avisoLogin"></p>
 <button class="btn" type="submit">${ico('candado-abierto')} Entrar</button>
 </form>
 <a class="btn sec" href="#recuperar">He olvidado la contraseña</a>`
    : `<form id="formLoginClave" class="tarjeta" novalidate>
 ${campoUsuario}
 <p class="tenue"><b>${esc(u.nombre)}</b> todavía no tiene contraseña. Crea una para entrar.</p>
 <label class="campo">Correo
 <input type="email" name="correo" autocomplete="email" placeholder="tucorreo@ejemplo.com" spellcheck="false">
 </label>
 <label class="campo">Contraseña
 <span class="clave-fila">
 <input type="password" name="clave" minlength="4" autocomplete="new-password" required placeholder="Al menos 4 caracteres" ${lista.length > 1 ? '' : 'autofocus'}>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button>
 </span>
 </label>
 <label class="campo">Repite la contraseña
 <span class="clave-fila">
 <input type="password" name="clave2" minlength="4" autocomplete="new-password" required>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave2" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button>
 </span>
 </label>
 <p class="tenue error" id="avisoLogin"></p>
 <button class="btn" type="submit">${ico('candado')} Crear contraseña y entrar</button>
 </form>`;
  return `<div class="login">
 ${isotipoCuadrado({ tam: 72, clase: 'login-logo' })}
 <h1>${MARCA.nombre}</h1>
 <p class="login-eslogan">${MARCA.eslogan}</p>
 <p class="tenue">${MARCA.frase}</p>
 <a class="btn" href="#usuarios/nuevo">Crear mi plan personalizado</a>
 <p class="tenue centro" style="margin:18px 0 0">${lista.length > 1 ? '¿Ya tienes cuenta? Escribe tu usuario y tu contraseña:' : (tieneClave ? '¿Ya tienes cuenta? Entra con tu contraseña:' : '¿Ya tienes cuenta? Crea tu contraseña de acceso:')}</p>
 ${formulario}
 <a class="btn sec" href="#beta">${ico('entrada')} Tengo un código de invitación</a>
 <p class="tenue centro">Tus datos se guardan solo en este dispositivo.</p>
 </div>`;
}

// =====================================================================
// Personas de prueba: canjear un código de invitación y pantalla de fin de beta
// =====================================================================
function betaCodigo() {
  // Fase G: ningún código se canjea en el cliente; el registro beta
  // se hace siempre contra el servidor (beta nube).
  return registroNube();
  return `<div class="login">
 ${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
 <h1>Acceso de prueba</h1>
 <p class="tenue">Pega el código de invitación que te han dado. Si es válido, crearás tu cuenta y podrás probar ${esc(MARCA.nombre)} durante el tiempo de la invitación.</p>
 <form id="formBeta" class="tarjeta" novalidate>
 <label class="campo">Código de invitación
 <input type="text" name="codigo" placeholder="DTB-030-XXXXXXXX-XXXX" autocomplete="off" spellcheck="false" autocapitalize="characters" required autofocus></label>
 <label class="campo">Tu nombre<input type="search" name="nombre" maxlength="24" placeholder="Por ejemplo: Ana" autocomplete="off" required></label>
 <label class="campo">Correo (para recuperar la contraseña)<input type="email" name="correo" autocomplete="email" placeholder="tucorreo@ejemplo.com" spellcheck="false" required></label>
 <label class="campo">Contraseña
 <span class="clave-fila"><input type="password" name="clave" minlength="4" autocomplete="new-password" required placeholder="Al menos 4 caracteres">
 <button type="button" class="icono peq" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 <label class="campo">Repite la contraseña
 <span class="clave-fila"><input type="password" name="clave2" minlength="4" autocomplete="new-password" required>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave2" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 <p class="tenue error" id="avisoBeta"></p>
 <button class="btn" type="submit">${ico('entrada')} Canjear código y entrar</button>
 </form>
 <a class="btn sec" href="#login">Volver al acceso</a>
 </div>`;
}

// Pantalla que ve una cuenta de prueba cuando su tiempo ha terminado (o cuando
// todavía no ha canjeado ningún código).
function betaFin() {
  const u = usuarioActual();
  const b = betaDeUsuario(u) || {};
  const sinCodigo = !b.expira && !b.inicio; // cuenta nueva: aún no ha canjeado nada
  const titulo = sinCodigo ? 'Necesitas un código' : 'Tu acceso de prueba ha terminado';
  const texto = sinCodigo
    ? `Tu cuenta <b>${esc(u.nombre)}</b> ya está creada. Para empezar, canjea el código de invitación que te hayan dado.`
    : `El acceso de prueba de <b>${esc(u.nombre)}</b>${b.expira ? ` terminó el ${fmtDia(b.expira)}` : ''}. Tus datos siguen guardados en este dispositivo, no se ha borrado nada.`;
  return `<div class="login">
 ${isotipoCuadrado({ tam: 72, clase: 'login-logo' })}
 <h1>${titulo}</h1>
 <p class="tenue">${texto}</p>
 <form id="formBetaRenovar" class="tarjeta" novalidate>
 <p>${sinCodigo ? 'Pega aquí tu código de invitación para activar el acceso.' : '¿Tienes un código nuevo? Canjéalo aquí y tu cuenta se reactiva conservando todo tu progreso.'}</p>
 <label class="campo">Código de invitación
 <input type="text" name="codigo" placeholder="DNTB-XXXX-XXXX-XXXX" autocomplete="off" spellcheck="false" autocapitalize="characters" required></label>
 <p class="tenue error" id="avisoBeta"></p>
 <button class="btn" type="submit">${ico('entrada')} ${sinCodigo ? 'Activar con este código' : 'Reactivar con este código'}</button>
 </form>
 <div class="tarjeta">
 <p class="tenue">¿Prefieres guardar tus datos aparte? Descarga una copia: podrás importarla más adelante y no perderás nada.</p>
 <button class="btn sec" data-a="exportar">${ico('descargar')} Descargar mi copia de seguridad</button>
 </div>
 <button class="btn sec" data-a="betaSalir">${modoNube() ? 'Cerrar sesión' : 'Cambiar de usuario'}</button>
 <p class="tenue centro">${esc(MARCA.nombre)} · ${esc(MARCA.eslogan || '')}</p>
 </div>`;
}

function recIdentificar() {
  return `<form id="formRecIdent" class="tarjeta" novalidate>
 <p class="tenue">Escribe el correo con el que creaste tu cuenta (y tu usuario, si lo recuerdas) para encontrar tu acceso.</p>
 <label class="campo">Correo<input type="email" name="correo" autocomplete="email" placeholder="tucorreo@ejemplo.com" spellcheck="false" required autofocus></label>
 <label class="campo">Usuario (opcional)<input type="text" name="usuarioNombre" list="listaUsuariosRec" autocomplete="username" spellcheck="false" autocapitalize="off" placeholder="Tu nombre de usuario"></label>
 <datalist id="listaUsuariosRec">${usuarios.lista.map(x => `<option value="${esc(x.nombre)}"></option>`).join('')}</datalist>
 <p class="tenue error" id="avisoRec"></p>
 <button class="btn" type="submit">Buscar mi cuenta</button>
 </form>`;
}

function recElegir(s) {
  return `
 <p class="tenue">Elige cómo quieres demostrar que eres tú y poner una contraseña nueva.</p>
 <div class="celdas">
 <button class="celda" data-a="recMetodo" data-m="pregunta"><span class="ic azul">${ico('ayuda')}</span>
 <span class="celda-t"><b>Pregunta de seguridad</b><small>${esc(SEG_PREG(s.pregunta))}</small></span><span class="chev">›</span></button>
 <button class="celda" data-a="recMetodo" data-m="correo"><span class="ic verde">${ico('correo')}</span>
 <span class="celda-t"><b>Código por correo</b><small>${s.correo ? esc(s.correo) : 'No hay correo configurado'}</small></span><span class="chev">›</span></button>
 <button class="celda" data-a="recMetodo" data-m="maestro"><span class="ic violeta">${ico('sos')}</span>
 <span class="celda-t"><b>Código maestro</b><small>El código que guardaste al activar el bloqueo</small></span><span class="chev">›</span></button>
 </div>`;
}

function recPregunta(s) {
  return `<form id="formPregunta" class="tarjeta" novalidate>
 <h2>${ico('ayuda')} ${esc(SEG_PREG(s.pregunta))}</h2>
 <label class="campo">Tu respuesta<input type="search" name="respuesta" autocomplete="off" required autofocus></label>
 <p class="tenue error" id="avisoRec"></p>
 <button class="btn" type="submit">Comprobar respuesta</button>
 </form>`;
}

function recCorreo(s) {
  if (!s.correo) return `<div class="tarjeta"><p class="tenue">No configuraste un correo de recuperación. Usa la pregunta de seguridad o el código maestro.</p></div>`;
  return `<form id="formCodigo" class="tarjeta" novalidate>
 <p>Generaré un código de 6 dígitos y abriré tu correo para enviártelo a <b>${esc(s.correo)}</b>.</p>
 ${recuperacionProc.codigo ? `<div class="codigo-maestro">${recuperacionProc.codigo}</div>
 <p class="tenue centro">Si el correo no llega, usa este código. Caduca en 10 minutos.</p>` : ''}
 <button class="btn sec" type="button" data-a="enviarCodigo">${ico('correo')} ${recuperacionProc.codigo ? 'Generar otro código' : 'Enviar código'}</button>
 <label class="campo">Código recibido<input type="search" name="codigo" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required></label>
 <p class="tenue error" id="avisoRec"></p>
 <button class="btn" type="submit">Comprobar código</button>
 </form>`;
}

function recMaestro() {
  return `<form id="formMaestro" class="tarjeta" novalidate>
 <p class="tenue">Escribe el código maestro que guardaste al activar el bloqueo (con el formato DNT-XXXX-XXXX).</p>
 <label class="campo">Código maestro<input type="search" name="maestro" autocomplete="off" required autofocus></label>
 <p class="tenue error" id="avisoRec"></p>
 <button class="btn" type="submit">Comprobar código</button>
 </form>`;
}

function recNueva() {
  return `<form id="formNuevaClave" class="tarjeta" novalidate>
 <h2>Nueva contraseña</h2>
 <p class="tenue">Has verificado tu identidad. Elige una contraseña nueva para volver a entrar.</p>
 <label class="campo">Nueva contraseña<input type="password" name="clave" minlength="4" autocomplete="new-password" required autofocus></label>
 <label class="campo">Repite la contraseña<input type="password" name="clave2" minlength="4" autocomplete="new-password" required></label>
 <p class="tenue error" id="avisoRec"></p>
 <button class="btn" type="submit">Guardar y entrar</button>
 </form>`;
}

function recuperar() {
  const hayBloqueo = usuarios.lista.some(x => datosUsuario(x.id).seguridad?.activa);
  if (!hayBloqueo) {
    return `<div class="login">${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
 <h1>Sin bloqueo</h1><p class="tenue">Todavía no hay ninguna cuenta con contraseña. Créala en el acceso.</p>
 <a class="btn" href="#login">Volver al acceso</a></div>`;
  }
  const id = recuperacionProc.usuario;
  const s = id ? seguridadRecuperacion() : null;
  const u = id ? usuarios.lista.find(x => x.id === id) : null;
  const paso = recuperacionProc.ok ? 'nueva' : (!s?.activa ? 'identificar' : (ui.recMetodo || 'elegir'));
  const cuerpo = paso === 'pregunta' ? recPregunta(s)
    : paso === 'correo' ? recCorreo(s)
      : paso === 'maestro' ? recMaestro(s)
        : paso === 'nueva' ? recNueva()
          : paso === 'identificar' ? recIdentificar()
            : recElegir(s);
  const enMetodo = paso === 'pregunta' || paso === 'correo' || paso === 'maestro';
  return `<div class="login">
 ${isotipoCuadrado({ tam: 64, clase: 'login-logo' })}
 <h1>Recuperar acceso</h1>
 ${u ? `<p class="tenue">Cuenta: <b>${esc(u.nombre)}</b>${s?.correo ? ` · ${esc(s.correo)}` : ''}</p>` : ''}
 ${enMetodo ? '<button class="enlace centro" data-a="recVolver">‹ Elegir otro método</button>' : ''}
 ${cuerpo}
 <a class="btn sec" href="#login">Volver al acceso</a>
 </div>`;
}

// Genera un código de 6 dígitos y abre el correo del usuario (sin servidor).
function enviarCodigo() {
  const s = seguridadRecuperacion();
  if (!s?.correo) { toast('No hay correo configurado'); return; }
  const codigo = String(Math.floor(100000 + Math.random() * 900000));
  recuperacionProc.codigo = codigo;
  recuperacionProc.expira = Date.now() + 10 * 60 * 1000;
  const asunto = encodeURIComponent(`${MARCA.nombre}: código de recuperación`);
  const cuerpo = encodeURIComponent(`Tu código para recuperar el acceso a ${MARCA.nombre} es:\n\n${codigo}\n\nCaduca en 10 minutos.`);
  window.location.href = `mailto:${s.correo}?subject=${asunto}&body=${cuerpo}`;
  render();
  toast('Código generado. Revisa tu correo (o usa el que se muestra).', { ms: 6000 });
}

// =====================================================================
// Páginas: Seguridad (activar, cambiar y desactivar el bloqueo)
// =====================================================================
function segInactivaHTML() {
  return `
 <div class="seg-aviso">${ico('candado')} Al activar la contraseña, la app pedirá desbloquearla cada vez que la abras en este dispositivo. Tus datos siguen guardados solo aquí.</div>
 <form id="formSeguridad" class="tarjeta" novalidate>
 <label class="campo">Contraseña
 <div class="clave-fila"><input type="password" name="clave" minlength="4" autocomplete="new-password" required>
 <button class="icono peq" type="button" data-a="verClave" data-f="clave" title="Mostrar u ocultar">${ICO_OJO}</button></div></label>
 <label class="campo">Repite la contraseña
 <div class="clave-fila"><input type="password" name="clave2" minlength="4" autocomplete="new-password" required>
 <button class="icono peq" type="button" data-a="verClave" data-f="clave2" title="Mostrar u ocultar">${ICO_OJO}</button></div></label>
 <label class="campo">Pregunta de seguridad<select name="pregunta">
 ${PREGUNTAS_SEG.map((p, i) => `<option value="${i}">${esc(p)}</option>`).join('')}
 </select></label>
 <label class="campo">Tu respuesta<input type="search" name="respuesta" autocomplete="off" required placeholder="No distingue mayúsculas ni tildes"></label>
 <label class="campo">Correo (para recuperar)<input type="email" name="correo" autocomplete="email" required placeholder="tucorreo@ejemplo.com" spellcheck="false"></label>
 <p class="tenue error" id="avisoSeg"></p>
 <p class="tenue">Guarda bien la contraseña. Si la olvidas, podrás recuperarla con tu correo y tu pregunta de seguridad, o con el código maestro.</p>
 <button class="btn" type="submit">${ico('candado')} Activar contraseña</button>
 </form>`;
}

function segActivaHTML(s) {
  return `
 <div class="tarjeta">
 <div class="fila"><h2>${ico('candado')} Bloqueo activo</h2><span class="badge">Activado</span></div>
 <p class="tenue">La app pide la contraseña al abrirse en este dispositivo.</p>
 <div class="botones">
 <button class="btn sec" data-a="bloquearAhora">${ico('candado')} Bloquear ahora</button>
 <button class="btn sec" data-a="cambiarClaveBtn">Cambiar contraseña</button>
 </div>
 </div>
 <div class="tarjeta"><h2>${ico('llave')} Recuperación</h2>
 <p><b>Pregunta:</b> ${esc(SEG_PREG(s.pregunta))}</p>
 <p><b>Correo:</b> ${s.correo ? esc(s.correo) : '<span class="tenue">no indicado</span>'}</p>
 <button class="btn sec" data-a="cambiarPreguntaBtn">Cambiar pregunta o correo</button>
 </div>
 <div class="tarjeta"><h2>${ico('sos')} Código maestro</h2>
 <p class="tenue">Guárdalo en un lugar seguro. Es la última forma de entrar si olvidas todo lo demás.</p>
 <div class="codigo-maestro">${ui.verMaestro ? esc(s.maestro) : '•••• ••••'}</div>
 <div class="botones">
 <button class="btn sec" data-a="verMaestro">${ui.verMaestro ? `${ICO_OJO_OFF} Ocultar` : `${ICO_OJO} Mostrar código`}</button>
 ${ui.verMaestro ? '<button class="btn sec" data-a="copiarMaestro">' + ico('lista') + ' Copiar</button>' : ''}
 </div>
 </div>
 <div class="tarjeta"><h2>${ico('aviso')} Desactivar</h2>
 <p class="tenue">Quita la contraseña. La app se abrirá sin pedir nada.</p>
 <button class="btn peligro" data-a="desactivarSeg">Desactivar bloqueo</button>
 </div>`;
}

function ajSeguridad() {
  const s = estado.seguridad;
  return pagina({
    titulo: 'Seguridad', padre: 'ajustes', sub: s?.activa ? 'Bloqueo con contraseña activo' : 'Protege la app con una contraseña',
    cuerpo: s?.activa ? segActivaHTML(s) : segInactivaHTML(),
  });
}

function modalCambiarClave() {
  modal(`<h2>Cambiar contraseña</h2>
 <form id="formCambiarClave" novalidate>
 <label class="campo">Contraseña actual<input type="password" name="actual" autocomplete="current-password" required></label>
 <label class="campo">Nueva contraseña<input type="password" name="clave" minlength="4" autocomplete="new-password" required></label>
 <label class="campo">Repite la nueva<input type="password" name="clave2" minlength="4" autocomplete="new-password" required></label>
 <button class="btn" type="submit">Guardar contraseña</button>
 </form>`);
  setTimeout(() => $('#formCambiarClave input')?.focus(), 50);
}

function modalCambiarPregunta() {
  const s = estado.seguridad;
  modal(`<h2>Pregunta y correo</h2>
 <form id="formCambiarPregunta" novalidate>
 <label class="campo">Pregunta de seguridad<select name="pregunta">
 ${PREGUNTAS_SEG.map((p, i) => `<option value="${i}" ${Number(s?.pregunta) === i ? 'selected' : ''}>${esc(p)}</option>`).join('')}
 </select></label>
 <label class="campo">Respuesta nueva<input type="search" name="respuesta" autocomplete="off" required></label>
 <label class="campo">Correo (para recuperar)<input type="email" name="correo" autocomplete="email" value="${esc(s?.correo || '')}" placeholder="tucorreo@ejemplo.com" required></label>
 <button class="btn" type="submit">Guardar cambios</button>
 </form>`);
  setTimeout(() => $('#formCambiarPregunta input')?.focus(), 50);
}

// =====================================================================
// Páginas: Gestor de usuarios
// =====================================================================
// Resumen de un usuario leyendo sus datos guardados (o los actuales si es el activo).
function resumenUsuario(u) {
  const d = u.id === usuarios.activo ? estado : cargar(u.id);
  const h = d.historial;
  const ult = h[h.length - 1];
  const estaSemana = h.filter(x => lunes(iso(new Date(x.fecha))) === lunes(hoy())).length;
  const objetivo = d.perfil ? OBJETIVOS[d.perfil.objetivo] : null;
  return {
    sesiones: h.length, estaSemana, racha: racha(h), objetivo,
    ultima: ult ? fmtCorta(ult.fecha) : null, plan: !!d.plan, enCurso: !!d.enCurso,
    porSemana: d.perfil?.diasSemana?.length || 0,
  };
}

function gestorUsuarios() {
  const lista = usuarios.lista;
  return pagina({
    titulo: 'Usuarios', padre: estado.plan ? 'ajustes' : 'bienvenida', sub: `${lista.length} ${lista.length === 1 ? 'usuario' : 'usuarios'} en este dispositivo`,
    extra: '<a class="icono" href="#usuarios/nuevo" title="Nuevo usuario">＋</a>',
    cuerpo: `
 ${lista.map(u => {
        const r = resumenUsuario(u);
        const activo = u.id === usuarios.activo;
        return `<div class="tarjeta usuario-card ${activo ? 'activo' : ''}">
 <div class="usuario-cab">
 ${avatarHTML(u, 'grande')}
 <div class="celda-t"><b>${esc(u.nombre)} ${activo ? '<span class="chip-mini">activo</span>' : ''}${r.enCurso ? '<span class="chip-mini alt">entrenando</span>' : ''}${chipBeta(u)}</b>
 <small>${esBeta(u) ? `${esc(textoBeta(u))} · ` : ''}${r.objetivo ? `${icoDe(r.objetivo.icono)} ${r.objetivo.nombre} · ${r.porSemana} días/sem` : 'Sin programa todavía'}</small></div>
 <a class="icono con-texto" href="#usuario/${u.id}" title="Editar usuario">✎ Editar</a>
 </div>
 <div class="mini-stats">
 <div><b>${r.sesiones}</b><small>sesiones</small></div>
 <div><b>${r.estaSemana}${r.porSemana ? `/${r.porSemana}` : ''}</b><small>esta semana</small></div>
 <div><b>${ico('fuego')} ${r.racha}</b><small>racha</small></div>
 <div><b>${r.ultima || '—'}</b><small>última sesión</small></div>
 </div>
 ${activo ? '' : `<button class="btn" data-a="usarUsuario" data-id="${u.id}">Cambiar a ${esc(u.nombre)}</button>`}
 </div>`;
      }).join('')}
 <a class="btn sec" href="#usuarios/nuevo">＋ Nuevo usuario</a>
 ${grupo('Copia de seguridad de todos', `
 <button class="celda" data-a="exportarTodos"><span class="ic azul">${ico('descargar')}</span><span class="celda-t"><b>Exportar todos los usuarios</b><small>Un archivo con los datos de cada uno</small></span></button>
 <label class="celda"><span class="ic verde">${ico('subir')}</span><span class="celda-t"><b>Importar copia</b><small>De todos los usuarios o de uno solo</small></span><input type="file" accept="application/json" data-a="importarTodos" hidden></label>`)}
 <p class="tenue">Los usuarios y sus datos se guardan solo en este dispositivo. Para pasarlos a otro, exporta la copia e impórtala allí.</p>
 `,
  });
}

function formUsuario(u, nuevo, { nube = false } = {}) {
  return `<form id="formUsuario" class="tarjeta" data-id="${nuevo ? '' : u.id}">
 <div class="usuario-prev">${avatarHTML(u, 'enorme')}</div>
 <label class="campo">Nombre<input type="search" name="nombre" value="${esc(nuevo ? '' : u.nombre)}" maxlength="24" placeholder="Por ejemplo: Ana" required autocomplete="off"></label>
 ${nuevo ? `
 <label class="campo">Correo (para recuperar la contraseña)<input type="email" name="correo" autocomplete="email" required placeholder="tucorreo@ejemplo.com" spellcheck="false"></label>
 <label class="campo">Contraseña
 <span class="clave-fila"><input type="password" name="clave" minlength="4" autocomplete="new-password" required placeholder="Al menos 4 caracteres">
 <button type="button" class="icono peq" data-a="verClave" data-f="clave" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>
 <label class="campo">Repite la contraseña
 <span class="clave-fila"><input type="password" name="clave2" minlength="4" autocomplete="new-password" required>
 <button type="button" class="icono peq" data-a="verClave" data-f="clave2" aria-label="Mostrar u ocultar la contraseña" title="Mostrar u ocultar">${ICO_OJO}</button></span></label>` : ''}
 <fieldset><legend>Avatar</legend>
 <input type="hidden" name="avatar" value="${esc(u.avatar)}">
 <div class="chips avatares-ico">${LISTA_ICONOS.map(id => `<label class="chip avatar-ico" title="${id}"><input type="radio" name="avatarIco" value="ico:${id}" ${u.avatar === 'ico:' + id ? 'checked' : ''}>${svgAvatar(ICONOS_AVATAR[id])}</label>`).join('')}</div>
 <details class="avatar-mas" ${!esIconoAvatar(u.avatar) && !esImagenAvatar(u.avatar) ? 'open' : ''}>
 <summary>Más opciones: emoji, foto o enlace</summary>
 <div class="chips avatares scroll">${AVATARES.map(a => `<label class="chip"><input type="radio" name="avatarEmoji" value="${a}" ${a === u.avatar ? 'checked' : ''}>${a}</label>`).join('')}</div>
 <div class="avatar-extra">
 <label class="btn sec peq">${ico('camara')} Subir una foto<input type="file" accept="image/*" data-a="avatarArchivo" hidden></label>
 <input type="url" name="avatarUrl" data-a="avatarUrl" placeholder="https://… pega la dirección de una foto" spellcheck="false" autocomplete="off" value="${esImagenAvatar(u.avatar) && /^https?:/i.test(String(u.avatar)) ? esc(u.avatar) : ''}">
 </div>
 </details>
 </fieldset>
 <fieldset><legend>Color</legend>
 <div class="chips colores">
 ${COLORES.map((c, i) => `<label class="chip color" style="background:${c}"><input type="radio" name="color" value="${i}" ${String(u.color) === String(i) ? 'checked' : ''} aria-label="Color ${i + 1}"></label>`).join('')}
 <label class="chip color" style="background:${esColorHex(u.color) ? u.color : 'conic-gradient(from 90deg,#ef4444,#f59e0b,#84cc16,#06b6d4,#6366f1,#ec4899,#ef4444)'}" title="Color personalizado">
 <input type="radio" name="color" value="custom" ${esColorHex(u.color) ? 'checked' : ''} aria-label="Color personalizado">
 <span class="color-custom-ico">${ico('paleta')}</span>
 </label>
 </div>
 <label class="campo">Tu color personalizado<input type="color" name="colorCustom" data-a="colorCustom" value="${esColorHex(u.color) ? u.color : '#2563eb'}"></label>
 </fieldset>
 ${nuevo ? formMedidasHTML() : ''}
 ${nuevo ? aceptaPoliticaHTML(false) : ''}
 ${nube ? '<p class="tenue">Al guardar, tu nombre, tu icono o foto y tu color se guardan en tu cuenta y los verás en tus otros dispositivos.</p>' : ''}
 ${!nuevo && !nube && (soyDueno() || !hayDueno()) ? `<label class="interruptor"><span><b>Cuenta de administrador</b><br><small class="tenue">Podrá ver la bandeja de ideas e incidencias de la app</small></span>
 <input type="checkbox" name="admin" value="si" ${esDueno(u) ? 'checked' : ''}></label>` : ''}
 ${!nuevo && !nube && soyDueno() ? formBetaUsuarioHTML(u) : ''}
 <button class="btn" type="submit" ${nuevo ? 'id="btnCrearUsuario" disabled' : ''}>${nuevo ? 'Crear cuenta y continuar' : 'Guardar cambios'}</button>
 </form>`;
}

// Controles de acceso de prueba dentro del editor de un usuario (solo para el dueño).
function formBetaUsuarioHTML(u) {
  const b = betaDeUsuario(u);
  const dias = b?.expira ? Math.max(1, diasRestantes(b.expira, hoy())) : 30;
  return `<fieldset><legend>Persona de prueba</legend>
 <label class="interruptor"><span><b>Cuenta de prueba</b><br><small class="tenue">Se bloqueará sola cuando termine el tiempo</small></span>
 <input type="checkbox" name="esBeta" value="si" data-a="betaToggle" ${b ? 'checked' : ''}></label>
 <div id="betaCampos" ${b ? '' : 'hidden'}>
 ${b?.expira
        ? `<p class="tenue">Ahora termina el <b>${fmtDia(b.expira)}</b>${diasRestantes(b.expira, hoy()) < 0 ? ' (ya caducada)' : ''}. Si guardas, la duración vuelve a contar desde hoy.</p>`
        : b ? '<p class="tenue">Ahora mismo no tiene límite.</p>'
          : '<p class="tenue">Elige cuántos días dura el acceso. Pon 0 para que no caduque nunca.</p>'}
 <label class="campo">Duración en días desde hoy<input type="number" name="betaDias" min="0" max="3650" value="${dias}" placeholder="30"></label>
 </div>
 </fieldset>`;
}

// Medidas iniciales al crear la cuenta: alimentan la nutrición y el programa.
function formMedidasHTML() {
  return `
 <h3 class="sub-leg">Tus medidas</h3>
 <p class="tenue">Con estos datos calculo tus calorías, tu proteína y ajusto tus sesiones desde el primer día.</p>
 <div class="nutri-grid">
 <label class="campo">Sexo<select name="sexo" required>
 <option value="">Elige…</option>
 <option value="hombre">Hombre</option><option value="mujer">Mujer</option>
 </select></label>
 <label class="campo">Edad (solo mayores de 18)<input type="number" name="edad" inputmode="numeric" min="18" max="100" placeholder="—" required></label>
 <label class="campo">Altura (cm)<input type="number" name="altura" inputmode="numeric" min="120" max="230" placeholder="—" required></label>
 <label class="campo">Peso (kg)<input type="number" name="peso" inputmode="decimal" step="0.1" min="30" max="400" placeholder="—" required></label>
 </div>
 <p class="tenue">La actividad y el objetivo los eliges en el siguiente paso, junto a tu nivel y tus días.</p>`;
}

function usuarioNuevo() {
  const u = { avatar: 'ico:' + LISTA_ICONOS[usuarios.lista.length % LISTA_ICONOS.length], color: usuarios.lista.length % COLORES.length };
  const primeraVez = esCuentaNueva();
  return pagina({
    titulo: primeraVez ? 'Crear cuenta' : 'Nuevo usuario',
    padre: primeraVez ? null : (estaBloqueado() ? 'login' : 'usuarios'),
    sub: 'Con tus medidas calculo tus calorías y ajusto tu programa',
    cuerpo: formUsuario(u, true),
  });
}

function usuarioEditar(id) {
  const u = usuarios.lista.find(x => x.id === id);
  if (!u) return null;
  // Cuenta en la nube: el mismo editor de siempre, pero solo para tu propio
  // perfil y sin los controles de este dispositivo (administrador, prueba,
  // exportar o borrar usuario), que en la nube no aplican o van por su sitio.
  if (modoNube() && u.nube && id === usuarioActual().id) {
    return pagina({
      titulo: 'Editar perfil', padre: 'ajustes',
      sub: 'Nombre, icono, foto y color de tu cuenta',
      cuerpo: formUsuario(u, false, { nube: true }),
    });
  }
  const r = resumenUsuario(u);
  return pagina({
    titulo: esc(u.nombre), padre: 'usuarios', sub: `Creado el ${fmtCorta(u.creado)} · ${r.sesiones} sesiones`,
    cuerpo: `${formUsuario(u, false)}
 ${grupo('Datos', `
 <button class="celda" data-a="exportarUsuario" data-id="${u.id}"><span class="ic azul">${ico('descargar')}</span><span class="celda-t"><b>Exportar sus datos</b><small>Archivo de copia de DanTal solo de ${esc(u.nombre)}</small></span></button>
 <button class="celda peligro-c" data-a="borrarUsuario" data-id="${u.id}" ${usuarios.lista.length === 1 ? 'disabled' : ''}><span class="ic rojo">${ico('papelera')}</span>
 <span class="celda-t"><b>Borrar usuario</b><small>${usuarios.lista.length === 1 ? 'No se puede borrar el único usuario' : 'Se borran su programa y su historial'}</small></span></button>`)}`,
  });
}

function menuUsuarios() {
  modal(`<h2>¿Quién va a entrenar?</h2>
 <div class="celdas">${usuarios.lista.map(u => `<button class="celda" data-a="usarUsuario" data-id="${u.id}">${avatarHTML(u)}
 <span class="celda-t"><b>${esc(u.nombre)} ${chipBeta(u)}</b><small>${u.id === usuarios.activo ? 'Usuario activo' : (esBeta(u) ? esc(textoBeta(u)) : `${resumenUsuario(u).sesiones} sesiones`)}</small></span>
 ${u.id === usuarios.activo ? '<span class="celda-v">✓</span>' : ''}</button>`).join('')}</div>
 <div class="botones"><a class="btn sec" href="#usuarios/nuevo" data-a="cerrar">＋ Nuevo</a><a class="btn sec" href="#usuarios" data-a="cerrar">Gestionar</a></div>`);
}

function crearUsuario({ nombre, avatar, color, nutricion, medidas, seguridad, admin = false, beta = null, rgpd = null }) {
  const id = nuevoId();
  usuarios.lista.push({ id, nombre, avatar, color, creado: new Date().toISOString(), ...(admin ? { admin: true } : {}), ...(beta ? { beta } : {}) });
  const datos = vacio();
  if (nutricion) datos.nutricion = { ...NUTRICION_DEF, ...nutricion };
  if (Array.isArray(medidas) && medidas.length) datos.medidas = medidas;
  if (seguridad) datos.seguridad = seguridad;
  if (rgpd) datos.rgpd = rgpd;
  localStorage.setItem(claveDe(id), JSON.stringify(datos));
  guardarUsuarios();
  return id;
}

async function borrarUsuario(id) {
  const u = usuarios.lista.find(x => x.id === id);
  if (!u || usuarios.lista.length === 1) return;
  const r = resumenUsuario(u);
  if (!await confirmar(`Se borrarán el programa y las ${r.sesiones} sesiones de ${u.nombre}. No se puede deshacer; si quieres conservarlos, exporta antes sus datos.`,
    { titulo: `¿Borrar a ${u.nombre}?`, ok: 'Borrar usuario', peligro: true })) return;
  usuarios.lista = usuarios.lista.filter(x => x.id !== id);
  localStorage.removeItem(claveDe(id));
  borrarDanadoDe(id);
  if (usuarios.activo === id) {
    usuarios.activo = usuarios.lista[0].id;
    estado = cargar();
    if (!await cerrarPuertaIdentidades(usuarios.activo, estado)) { desbloqueado = false; guardarUsuarios(); toast(identidadMotivo, { ms: 9000 }); return; }
  }
  try { guardarUsuarios(); } catch { /* sin espacio: se mantiene la puerta cerrada */ }
  ir('usuarios');
  toast(`${u.nombre} borrado`);
}

function exportarTodos() {
  guardar();
  const datos = Object.fromEntries(usuarios.lista.map(u => [u.id, cargar(u.id)]));
  descargar(JSON.stringify({ app: 'MiEntrenamiento', version: 3, usuarios, datos }, null, 2), 'application/json', 'json');
  toast('Copia de todos los usuarios descargada');
}

// =====================================================================
// Perfil: asistente por pasos (primera vez) y formulario completo (editar)
// =====================================================================
const PASOS = ['objetivo', 'nivel', 'dias', 'frecuencia', 'duracion', 'lugar', 'enfoque', 'inicio'];

function formPerfil(asistente) {
  const p = { frecuencia: 'auto', ...(estado.perfil || { objetivo: 'musculo', nivel: 'principiante', diasSemana: [0, 2, 4], duracion: 60, lugar: 'gimnasio', equipo: [], enfoque: [], inicio: hoy() }) };
  const radio = (name, val, txt, extra = '') => `<label class="chip ${extra}"><input type="radio" name="${name}" value="${val}" ${String(p[name]) === String(val) ? 'checked' : ''} required>${txt}</label>`;
  const check = (name, val, txt) => `<label class="chip"><input type="checkbox" name="${name}" value="${val}" ${(Array.isArray(p[name]) ? p[name] : (p[name] == null ? [] : [p[name]])).map(String).includes(String(val)) ? 'checked' : ''}>${txt}</label>`;
  const paso = (n, titulo, ayuda, html) => `<fieldset data-paso="${n}" class="${asistente && n === 0 ? 'on' : ''}">
 <legend>${asistente ? '' : `${n + 1}. `}${titulo}</legend>${ayuda ? `<p class="tenue ayuda">${ayuda}</p>` : ''}${html}</fieldset>`;
  return `<form id="formPerfil" class="${asistente ? 'asistente' : ''}" novalidate>
 ${paso(0, '¿Cuál es tu objetivo?', 'Define el rango de repeticiones y los descansos.', `<div class="opciones">${Object.entries(OBJETIVOS).map(([k, o]) => radio('objetivo', k, `<span class="op-ic">${icoDe(o.icono)}</span>${o.nombre}<small>${o.desc}</small>`, 'grande')).join('')}</div>`)}
 ${paso(1, '¿Qué experiencia tienes?', 'Ajusta el número de series y los ejercicios.', `<div class="opciones col">
 ${radio('nivel', 'principiante', '<span class="op-ic">' + ico('brote') + '</span><span><b>Principiante</b><small>Menos de 6 meses entrenando</small></span>', 'grande fila-op')}
 ${radio('nivel', 'intermedio', '<span class="op-ic">' + ico('hoja') + '</span><span><b>Intermedio</b><small>Entre 6 meses y 2 años</small></span>', 'grande fila-op')}
 ${radio('nivel', 'avanzado', '<span class="op-ic">' + ico('arbol') + '</span><span><b>Avanzado</b><small>Más de 2 años de forma constante</small></span>', 'grande fila-op')}</div>`)}
 ${paso(2, '¿Qué días puedes entrenar?', 'Elige entre 1 y 6 días. Repartiré las sesiones en esos días.', `<div class="chips dias-sel">${DIAS.map((d, i) => check('diasSemana', i, d.slice(0, 3))).join('')}</div><p class="tenue" id="avisoDias"></p>`)}
 ${paso(3, '¿Cuántas veces por semana quieres trabajar cada músculo?', 'Es la frecuencia de entrenamiento. No puede ser mayor que los días que entrenas.', `<div class="opciones col">
 ${Object.entries(FRECUENCIAS).map(([k, f]) => radio('frecuencia', k, `<span class="op-ic">${k === 'auto' ? ico('robot') : `${k}×`}</span><span><b>${f.nombre}</b><small>${f.desc}</small></span>`, 'grande fila-op')).join('')}</div>
 <p class="tenue" id="avisoFrec"></p>`)}
 ${paso(4, '¿Cuánto tiempo tienes por sesión?', 'Incluye unos 5 minutos de calentamiento.', `<div class="opciones cinco">${[30, 45, 60, 75, 90].map(d => radio('duracion', d, `<b class="op-num">${d}</b><small>min</small>`, 'grande')).join('')}</div>`)}
 ${paso(5, '¿Dónde entrenas?', '', `<div class="opciones">${radio('lugar', 'gimnasio', '<span class="op-ic">' + ico('edificio') + '</span>Gimnasio', 'grande')}${radio('lugar', 'casa', '<span class="op-ic">' + ico('casa') + '</span>Casa', 'grande')}</div>
 <div id="fsEquipo" ${p.lugar === 'gimnasio' ? 'hidden' : ''}><p class="sub-leg">¿Qué material tienes?</p><p class="tenue">Si no marcas nada, el programa será solo con peso corporal.</p>
 <div class="chips">${Object.entries(EQUIPOS).map(([k, v]) => check('equipo', k, v)).join('')}</div></div>`)}
 ${paso(6, '¿Quieres priorizar algún músculo?', 'Opcional. Sus ejercicios irán al principio con una serie extra.', `<div class="chips">${Object.entries(MUSCULOS).map(([k, v]) => check('enfoque', k, v)).join('')}</div>`)}
 ${paso(7, '¿Cuándo empiezas?', 'Puedes empezar hoy o en los próximos 30 días.', `<input type="date" name="inicio" value="${p.inicio && p.inicio >= hoy() ? p.inicio : hoy()}" min="${hoy()}" max="${sumarDias(hoy(), 30)}" required>`)}
 ${asistente ? `<div class="asistente-nav">
 <button type="button" class="btn sec" data-a="pasoAnt" hidden>Atrás</button>
 <button type="button" class="btn" data-a="pasoSig">Siguiente</button>
 <button type="submit" class="btn" hidden>Crear mi programa ${ico('brillo')}</button>
 </div>`
      : `<button class="btn grande" type="submit">Guardar y regenerar programa</button>`}
 </form>`;
}

function vistaPerfil() {
  return pagina({ titulo: 'Perfil y programa', padre: 'ajustes', sub: 'Al guardar se crea un programa nuevo; tu historial se conserva', cuerpo: formPerfil(false) });
}

function bienvenida() {
  const primerUsuario = usuarios.lista.length === 1 && usuarioActual().nombre === 'Usuario 1';
  return `
 <div class="bienvenida">
 ${usuarios.lista.length > 1 ? '<a class="usuarios-link" href="#usuarios" aria-label="Usuarios">‹</a>' : ''}
 ${logoDantal({ variante: 'color', conEslogan: true })}
 ${primerUsuario ? '' : `<div class="usuario-prev">${avatarHTML(usuarioActual(), 'enorme')}</div>`}
 <h1>${primerUsuario ? 'Entrenamiento y nutrición' : `Programa de ${esc(usuarioActual().nombre)}`}</h1>
 <p class="tenue">${estado.perfil ? 'Revisa tus respuestas para crear tu programa.' : '8 preguntas y tendrás tu programa personalizado.'}</p>
 <div class="pasos-barra"><i style="width:${100 / PASOS.length}%"></i></div>
 <p class="tenue centro" id="pasoTxt">Paso 1 de ${PASOS.length}</p>
 </div>
 ${formPerfil(true)}
 `;
}

function textoFrecImposible(fr, dias) {
  return Number(fr) > dias ? `Con ${dias} ${dias === 1 ? 'día' : 'días'} no puedes trabajar cada músculo ${fr} veces. Añade días o elige otra frecuencia.`
    : `Con ${dias} días y 1 vez por semana necesitarías más días; elige otra frecuencia.`;
}
const frecTxt = p => !p.frecuencia || p.frecuencia === 'auto' ? 'frecuencia automática' : `cada músculo ${p.frecuencia}×/sem`;

// Cuántos días por semana se trabaja cada músculo (como principal) en el programa.
function frecuenciaReal() {
  const veces = Object.fromEntries(Object.keys(MUSCULOS).map(m => [m, 0]));
  estado.plan.sesiones.filter(s => !s.oculta).forEach(s => new Set(s.ejercicios.map(e => porId[e.id]?.musculos[0]).filter(Boolean)).forEach(m => veces[m]++));
  return veces;
}

// Avanza o retrocede un paso del asistente, validando el paso actual.
function moverPaso(d) {
  const form = $('#formPerfil');
  const pasos = [...form.querySelectorAll('fieldset')];
  const n = pasos.findIndex(f => f.classList.contains('on'));
  if (d > 0) {
    const f = pasos[n];
    if (f.querySelector('[type=radio]') && !f.querySelector('[type=radio]:checked')) { toast('Elige una opción para continuar'); return; }
    if (f.dataset.paso === '2') {
      const k = f.querySelectorAll('[name=diasSemana]:checked').length;
      if (!k) { avisoCampo('#avisoDias', 'Elige al menos un día de entrenamiento.'); return; }
      if (k > 6) { avisoCampo('#avisoDias', 'Deja al menos un día de descanso a la semana.'); return; }
    }
    if (f.dataset.paso === '3') {
      const fr = form.querySelector('[name=frecuencia]:checked').value;
      const k = form.querySelectorAll('[name=diasSemana]:checked').length;
      if (!frecuenciaPosible(fr === 'auto' ? fr : Number(fr), k)) { avisoCampo('#avisoFrec', textoFrecImposible(fr, k)); return; }
    }
  }
  const m = Math.max(0, Math.min(pasos.length - 1, n + d));
  pasos[n].classList.remove('on');
  pasos[m].classList.add('on');
  form.querySelector('[data-a=pasoAnt]').hidden = m === 0;
  form.querySelector('[data-a=pasoSig]').hidden = m === pasos.length - 1;
  form.querySelector('[type=submit]').hidden = m !== pasos.length - 1;
  $('.pasos-barra i').style.width = `${(m + 1) / pasos.length * 100}%`;
  $('#pasoTxt').textContent = `Paso ${m + 1} de ${pasos.length}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =====================================================================
// Modal
// =====================================================================
let focoPrevioModal = null;
function modal(html, { cerrar = true, clase = '' } = {}) {
  const d = $('#modal');
  if (!d.open) focoPrevioModal = document.activeElement;
  d.className = clase;
  if (clase === 'coach-hoja-dialog') escucharTecladoHojaCoach();
  else { d.style.removeProperty('--coach-vv-h'); d.style.transform = ''; }
  // Cierre claro y distinto de volver (2.76): píldora «✕ Cerrar», no
  // una flecha; la hoja es transitoria y no entra en la cadena
  // atrás/adelante de pantallas.
  d.innerHTML = `<div class="modal-cont">${cerrar ? '<button class="cerrar-x" data-a="cerrar" aria-label="Cerrar"><span aria-hidden="true">✕</span> Cerrar</button>' : ''}${html}</div>`;
  if (cerrar) delete d.dataset.fija; else d.dataset.fija = '1';
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  // Foco dentro de la hoja: primer control útil (no el botón de cerrar).
  const primero = d.querySelector('.modal-cont button:not(.cerrar-x), .modal-cont a[href], .modal-cont input, .modal-cont select, .modal-cont textarea');
  (primero || d.querySelector('.cerrar-x'))?.focus();
}
$('#modal').addEventListener('close', () => {
  if (focoPrevioModal?.isConnected) focoPrevioModal.focus();
  focoPrevioModal = null;
  ui.coachHoja = null; // la hoja de tu entrenador en contexto se cierra con el diálogo
  const d = $('#modal');
  d.className = '';
  d.style.removeProperty('--coach-vv-h');
  d.style.transform = '';
  revisarAvisoActualizacion(); // 2.78: al cerrar la ventana, el aviso en espera reaparece
});
const cerrarModal = () => $('#modal').open && $('#modal').close();

// Pulsar fuera de la ventana la cierra.
$('#modal').addEventListener('click', e => { if (e.target === e.currentTarget && !e.currentTarget.dataset.fija) cerrarModal(); });
$('#modal').addEventListener('cancel', e => { if (e.currentTarget.dataset.fija) e.preventDefault(); });

// Si una imagen remota no carga, probamos su respaldo (GIF o WebP) y, si
// tampoco, dejamos el emoji. Nunca mostramos dibujos de palos.
document.addEventListener('error', ev => {
  const img = ev.target;
  if (!(img instanceof HTMLImageElement)) return;
  if (img.classList.contains('visor-img') || img.classList.contains('visor-gif')) img.remove();
  if (img.classList.contains('ic-foto-img')) {
    const cont = img.parentElement;
    const fb = cont?.dataset.fallback;
    if (fb && img.src !== fb) { img.src = fb; delete cont.dataset.fallback; return; }
    cont.className = 'ic azul';
    cont.innerHTML = icoDe(cont.dataset.icono || 'pesas'); cont.classList.add('ic','azul');
  }
  if (img.classList.contains('tg-foto')) {
    const fb = img.dataset.fallback;
    if (fb && img.src !== fb) { img.src = fb; delete img.dataset.fallback; }
    else img.remove();
  }
}, true);

// Confirmación propia (sustituye a confirm() del navegador). Devuelve una promesa con true/false.
function confirmar(texto, { titulo = '¿Seguro?', ok = 'Aceptar', peligro = false } = {}) {
  const d = $('#confirmar');
  d.innerHTML = `<div class="modal-cont"><h2>${esc(titulo)}</h2><p>${esc(texto)}</p>
 <div class="botones"><button class="btn sec" value="no">Cancelar</button><button class="btn ${peligro ? 'rojo' : ''}" value="si">${esc(ok)}</button></div></div>`;
  const focoPrevio = document.activeElement;
  d.showModal();
  d.querySelector('[value=no]').focus();
  return new Promise(res => {
    d.onclick = e => {
      const b = e.target.closest('button');
      if (b || e.target === d) { d.close(); if (focoPrevio?.isConnected) focoPrevio.focus(); res(b?.value === 'si'); revisarAvisoActualizacion(); }
    };
    d.oncancel = () => { if (focoPrevio?.isConnected) focoPrevio.focus(); res(false); revisarAvisoActualizacion(); };
  });
}

// Aviso breve en la parte inferior, con acción opcional (p. ej. «Deshacer»).
function toast(texto, { accion, alPulsar, ms = 4000 } = {}) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(texto)}</span>${accion ? `<button>${esc(accion)}</button>` : ''}`;
  t.hidden = false;
  t.classList.remove('sale'); void t.offsetWidth; t.classList.add('entra');
  clearTimeout(toast.id);
  toast.id = setTimeout(() => { t.hidden = true; }, ms);
  const b = t.querySelector('button');
  if (b) b.onclick = () => { t.hidden = true; alPulsar?.(); };
}

// ---------- Estado de conexión y actualizaciones seguras ----------
// El indicador es informativo: la app sigue usable sin red porque todos los
// datos que se muestran son los guardados en este dispositivo.
const CONEXION = { enLinea: navigator.onLine !== false, actualizando: false, timer: null };
let regSW = null;

// ---------- Sistema de versiones y actualizaciones ----------
const VERSIONES = {
  instalada: APP_VERSION,
  swInstalada: null,          // se rellena al detectar SW active
  disponible: null,           // versión del manifest remoto
  swDisponible: null,
  fechaDisponible: null,
  obligatoria: false,
  changelog: null,            // lista del manifest
  ultimaComprobacion: 0,
  _diferidaHasta: 0,          // timestamp hasta el que no volver a avisar (opcional)
  _diferidaVersion: null,     // «Más tarde» aplaza solo esa versión, no las siguientes
  _manifiestoCache: null,
  _ultimoIntento: 0,          // último intento, saliera bien o mal (freno)
  _comprobando: null,         // comprobación en curso, para no duplicarla
};

const MANIFEST_URL = './version-manifest.json';
const COMPROBACION_INTERVALO = 6 * 60 * 60 * 1000; // 6 horas (temporizador)
// Freno entre comprobaciones automáticas (volver a primer plano): sin
// él, cambiar de app diez veces seguidas pediría diez manifiestos. El
// botón manual no tiene freno: busca siempre de verdad (2.82).
const COMPROBACION_MINIMA = 60 * 1000; // 1 minuto: una versión recién publicada se ve al volver a la app

function versionMayorIgual(a, b) {
  // Compara versiones tipo "2.30" >= "2.29"
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const na = pa[i] || 0, nb = pb[i] || 0;
    if (na !== nb) return na > nb;
  }
  return true; // iguales
}

async function obtenerManifiestoVersiones(fresco = false) {
  // Con fresco se ignora lo guardado al abrir: es lo que hacía que el
  // botón manual y la vuelta a primer plano nunca vieran una versión
  // publicada después de abrir la app (Daniel, 2026-12-27). La marca
  // de tiempo en la dirección evita también la caché del navegador;
  // el service worker ya deja pasar el manifiesto siempre a red.
  if (!fresco && VERSIONES._manifiestoCache) return VERSIONES._manifiestoCache;
  try {
    const url = fresco ? `${MANIFEST_URL}?t=${Date.now()}` : MANIFEST_URL;
    const res = await fetch(url, { cache: 'no-store', credentials: 'same-origin' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    VERSIONES._manifiestoCache = data;
    return data;
  } catch (e) {
    console.warn('[Versiones] No se pudo obtener manifiesto:', e.message);
    return null;
  }
}

function actualizarEstadoVersiones(manifiesto) {
  if (!manifiesto) return;
  VERSIONES.disponible = manifiesto.appVersion;
  VERSIONES.swDisponible = manifiesto.swVersion;
  VERSIONES.fechaDisponible = manifiesto.releaseDate;
  VERSIONES.obligatoria = !!manifiesto.mandatoryFrom && versionMayorIgual(VERSIONES.instalada, manifiesto.mandatoryFrom) === false;
  VERSIONES.changelog = manifiesto.changelog || [];
  VERSIONES.ultimaComprobacion = Date.now();
}

function hayActualizacionDisponible() {
  return VERSIONES.disponible && versionMayorIgual(VERSIONES.disponible, VERSIONES.instalada) && VERSIONES.disponible !== VERSIONES.instalada;
}

function esActualizacionObligatoria() {
  return VERSIONES.obligatoria && hayActualizacionDisponible();
}

function avisoActualizacionDiferido() {
  // «Más tarde» aplaza solo la versión que se vio: si después se
  // publica otra (p. ej. el arreglo que la persona espera), avisa.
  return Boolean(VERSIONES._diferidaHasta && Date.now() < VERSIONES._diferidaHasta
    && (!VERSIONES._diferidaVersion || VERSIONES._diferidaVersion === VERSIONES.disponible));
}

function puedeAvisarActualizacion() {
  if (!hayActualizacionDisponible()) return false;
  if (avisoActualizacionDiferido()) return false;
  return true;
}

// 2.78: el aviso de actualización no compite con el entrenamiento. Con
// sesión en curso, descanso activo (en grande o minimizado), running en
// curso o una ventana abierta, el aviso espera en silencio y reaparece
// al terminar o cerrar, respetando el «Más tarde» de 24 h. La puerta es
// única: todas las vías (service worker, recuperar conexión, arranque,
// comprobación manual) pasan por avisarActualizacion().
function avisoActualizacionEnEspera() {
  if (estado?.enCurso || estado?.carreraEnCurso) return true;
  if (temporizador.id && temporizador.fin > Date.now()) return true;
  return Boolean($('#modal')?.open || $('#confirmar')?.open || $('#descanso')?.open);
}
function revisarAvisoActualizacion() {
  if (!VERSIONES._avisoPendiente) return;
  if (avisoActualizacionEnEspera()) return;
  if (avisoActualizacionDiferido() && !esActualizacionObligatoria()) return;
  const version = VERSIONES._avisoPendiente === true ? undefined : VERSIONES._avisoPendiente;
  VERSIONES._avisoPendiente = null;
  avisarActualizacion(version);
}

function diferirAvisoActualizacion(horas = 24) {
  VERSIONES._diferidaHasta = Date.now() + horas * 60 * 60 * 1000;
  VERSIONES._diferidaVersion = VERSIONES.disponible || null;
}

function limpiarDiferimientoAviso() {
  VERSIONES._diferidaHasta = 0;
  VERSIONES._diferidaVersion = null;
}

function formatearFecha(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
  } catch { return iso; }
}

function formatearFechaHora(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    return `${d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })} · ${d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`;
  } catch { return iso; }
}

function cambiosNovedades(desdeVersion) {
  if (!VERSIONES.changelog || !desdeVersion) return [];
  return VERSIONES.changelog.filter(c => versionMayorIgual(c.version, desdeVersion) && c.version !== desdeVersion);
}

function textoNovedades(entradas, max = 5) {
  if (!entradas.length) return '';
  return entradas.slice(0, max).map(c => `• ${c.title}: ${c.changes.join('; ')}`).join('\n');
}

// ---------- Aviso de actualización mejorado ----------
function avisarActualizacion(version) {
  // Entrenando o con una ventana abierta: no se pinta; queda pendiente y
  // revisarAvisoActualizacion() lo enseña al terminar (2.78). El
  // «Más tarde» de 24 h también manda aquí, venga por la vía que venga.
  if (avisoActualizacionEnEspera()) {
    VERSIONES._avisoPendiente = version || true;
    const bEspera = document.getElementById('avisoActualizacion');
    if (bEspera) bEspera.hidden = true;
    return;
  }
  if (avisoActualizacionDiferido() && !esActualizacionObligatoria()) {
    VERSIONES._avisoPendiente = version || true;
    return;
  }
  VERSIONES._avisoPendiente = null;
  const b = document.getElementById('avisoActualizacion');
  if (!b) return;

  // Si ya hay una versión disponible conocida, usarla; si no, la que llega por evento
  const ver = VERSIONES.disponible || version;
  const swVer = VERSIONES.swDisponible;
  const obligatoria = esActualizacionObligatoria();
  const novedades = cambiosNovedades(VERSIONES.instalada);

  const texto = b.querySelector('span');
  if (texto) {
    let msg = ` Hay una nueva versión de DanTal lista`;
    if (ver) msg += ` (${ver}${swVer ? ` · SW ${swVer}` : ''})`;
    msg += '.';
    if (obligatoria) msg += 'Actualización obligatoria.';
    texto.textContent = msg;
  }

  // Botones: Actualizar ahora / Más tarde (solo si opcional)
  const contenedorBotones = b.querySelector('.aviso-botones') || b;
  const btnActualizar = contenedorBotones.querySelector('[data-a="actualizarApp"]');
  if (btnActualizar) btnActualizar.textContent = obligatoria ? 'Actualizar ahora' : 'Actualizar ahora';

  let btnMasTarde = contenedorBotones.querySelector('[data-a="actualizarMasTarde"]');
  if (!obligatoria) {
    if (!btnMasTarde) {
      btnMasTarde = document.createElement('button');
      btnMasTarde.className = 'btn sec';
      btnMasTarde.dataset.a = 'actualizarMasTarde';
      btnMasTarde.textContent = 'Más tarde';
      btnMasTarde.onclick = () => { diferirAvisoActualizacion(24); b.hidden = true; actualizarIndicadorConexion(); };
      contenedorBotones.appendChild(btnMasTarde);
    }
    btnMasTarde.hidden = false;
  } else if (btnMasTarde) {
    btnMasTarde.hidden = true;
  }

  b.hidden = false;
  actualizarIndicadorConexion();
}

// ---------- Comprobación de actualizaciones ----------
// Vías: arranque, recuperar conexión y botón manual (forzar: buscan
// manifiesto fresco, sin freno), vuelta a primer plano y temporizador
// de 6 horas (automáticas: manifiesto fresco con freno de 5 minutos
// entre intentos). Antes solo se buscaba al abrir del todo y el botón
// manual reutilizaba el manifiesto guardado al abrir, así que una
// versión publicada con la app en segundo plano no aparecía nunca
// (Daniel, 2026-12-27). El aviso sigue pasando por la puerta única de
// avisarActualizacion(): silencioso entrenando y con «Más tarde» 24 h.
function comprobarActualizaciones(forzar = false) {
  if (VERSIONES._comprobando) return VERSIONES._comprobando;
  if (!forzar) {
    if (!navegadorConRed()) return Promise.resolve();
    const ultimo = Math.max(VERSIONES.ultimaComprobacion, VERSIONES._ultimoIntento);
    if (Date.now() - ultimo < COMPROBACION_MINIMA) return Promise.resolve();
  }
  VERSIONES._ultimoIntento = Date.now();
  VERSIONES._comprobando = (async () => {
    // Que el navegador busque también un service worker nuevo: si lo
    // hay, entra en espera y avisa por la vía de siempre.
    try { await regSW?.update(); } catch { /* sin red o sin SW: el manifiesto manda */ }
    const manifiesto = await obtenerManifiestoVersiones(true);
    actualizarEstadoVersiones(manifiesto);
    if (hayActualizacionDisponible() && puedeAvisarActualizacion()) {
      avisarActualizacion();
    }
  })().finally(() => { VERSIONES._comprobando = null; });
  return VERSIONES._comprobando;
}

function navegadorConRed() {
  return navigator.onLine !== false;
}

// La nueva versión ya está preparada en su propia caché; solo se activa aquí.
async function aplicarActualizacion() {
  const b = document.getElementById('avisoActualizacion');
  if (b) b.hidden = true;
  CONEXION.actualizando = true;
  actualizarIndicadorConexion();
  clearTimeout(CONEXION.timer);
  if (regSW?.waiting) {
    regSW.waiting.postMessage({ type: 'dantal:actualizar' });
    CONEXION.timer = setTimeout(() => { if (CONEXION.actualizando) location.reload(); }, 5000);
  } else {
    // Sin worker en espera: recarga limpia, borrando solo las cachés de DanTal.
    await limpiarCopiaGuardada();
    location.reload();
  }
}

function textoIndicadorConexion() {
  if (CONEXION.actualizando) return '↻ Actualizando…';
  return navigator.onLine === false ? 'Sin conexión · datos locales' : '● En línea';
}

function actualizarIndicadorConexion() {
  const el = document.getElementById('estadoConexion');
  if (!el) return;
  el.textContent = textoIndicadorConexion();
  el.className = `estado-conexion ${CONEXION.actualizando ? 'actualizando' : (navigator.onLine === false ? 'offline' : 'online')}`;
}

function iniciarConexion() {
  actualizarIndicadorConexion();
  // Comprobación de actualizaciones al arranque (no bloqueante)
  comprobarActualizaciones(true).catch(() => {});

  window.addEventListener('online', () => {
    actualizarIndicadorConexion();
    if (/coach|nutricion\/ia/.test(render.ultima || '')) render();
    // Si había cambios sin confirmar, se reintenta la subida ahora que hay red.
    reintentarNubePendiente();
    toast('Conexión recuperada. Lo anotado sin conexión se ha conservado.');
    // Al recuperar conexión, comprobar actualizaciones
    comprobarActualizaciones(true).catch(() => {});
  });
  window.addEventListener('offline', () => {
    actualizarIndicadorConexion();
    if (/coach|nutricion\/ia/.test(render.ultima || '')) render();
    toast('Sin conexión. Puedes seguir usando la app; todo se guarda en este dispositivo.', { ms: 6000 });
  });
  // Volcar antes de cerrar o cambiar de pestaña para no perder lo anotado.
  window.addEventListener('pagehide', () => guardar());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { guardar(); return; }
    // De vuelta a primer plano: si salió una versión mientras DanTal
    // estaba en segundo plano, se detecta ahora (con freno de 5 min
    // entre comprobaciones automáticas). Y si un aviso quedó en
    // espera y ya no se está entrenando, reaparece.
    revisarAvisoActualizacion();
    comprobarActualizaciones().catch(() => {});
  });
  // Temporizador periódico con el intervalo ya definido: cubre la
  // app abierta de continuo sin pasar por segundo plano.
  const temporizadorVersiones = setInterval(() => {
    if (!document.hidden) comprobarActualizaciones().catch(() => {});
  }, COMPROBACION_INTERVALO);
  temporizadorVersiones?.unref?.();
  // Canal de pruebas/incidencias: mismo aviso que envía el service worker.
  window.addEventListener('dantal:update-disponible', e => {
    const v = e.detail?.version;
    if (v) { VERSIONES.swDisponible = v; avisarActualizacion(v); }
  });

  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.addEventListener('message', e => {
    const d = e.data || {};
    if (d.type === 'dantal:update-disponible') {
      VERSIONES.swDisponible = d.version;
      avisarActualizacion(d.version);
    }
    if (d.type === 'dantal:actualizado') {
      const b = document.getElementById('avisoActualizacion');
      if (b) b.hidden = true;
      CONEXION.actualizando = false;
      // Capturar versión del SW que toma el control
      if (d.version) VERSIONES.swInstalada = d.version;
      actualizarIndicadorConexion();
    }
  });
  navigator.serviceWorker.register('./sw.js').then(reg => {
    regSW = reg;
    // Capturar versión del SW activo
    if (reg.active?.scriptURL) {
      try {
        const url = new URL(reg.active.scriptURL);
        const match = url.pathname.match(/dantal-v([\d.]+)/);
        if (match) VERSIONES.swInstalada = `dantal-v${match[1]}`;
      } catch {}
    }
    if (reg.waiting) avisarActualizacion('nueva versión');
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      if (!w) return;
      w.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) avisarActualizacion('nueva versión');
      });
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (CONEXION.actualizando) { clearTimeout(CONEXION.timer); location.reload(); }
    });
  }).catch(() => { /* sin service worker la app sigue funcionando con red */ });
}

// Guarda una foto del estado para poder deshacer la última acción.
function conDeshacer(texto, accion) {
  const antes = JSON.stringify(estado);
  accion();
  guardar(); render();
  toast(texto, { accion: 'Deshacer', alPulsar: () => { estado = JSON.parse(antes); guardar(); render(); } });
}

// Igual que conDeshacer, pero para las incidencias: se guardan aparte y no
// pertenecen a ningún usuario, así que se copia la clave entera.
function conDeshacerInc(texto, accion) {
  const antes = localStorage.getItem(CLAVE_INCIDENCIAS);
  accion();
  render();
  toast(texto, { accion: 'Deshacer', alPulsar: () => { antes == null ? localStorage.removeItem(CLAVE_INCIDENCIAS) : localStorage.setItem(CLAVE_INCIDENCIAS, antes); render(); } });
}

function detalle(id) {
  const e = porId[id];
  const ult = ultimoRegistro(id);
  const rec = recordAntes(estado.historial, id);
  modal(`
 <p class="eyebrow">${PATRONES[e.patron]}</p>
 <h2>${esc(e.nombre)}</h2>
 <div class="badges">${e.musculos.map((m, i) => `<span class="badge ${i ? '' : 'prim'}">${MUSCULOS[m]}</span>`).join('')}</div>
 <p class="tenue">Material: ${equipoTxt(e)}</p>
 ${ult ? `<p>Última vez: <b>${ult.series.map(s => s.kg ? `${s.kg}×${s.reps}` : s.reps).join(' · ')}</b>${rec ? ` · récord ${rec}` : ''}</p>` : ''}
 ${technogymHTML(e)}
 ${tecnicaHTML(e, { compacta: true })}
 ${idVideo(e) ? '' : ((estado.videos || {})[e.id] ? videoHTML(e) : `<a class="btn sec" href="${urlBusqueda(e, 'videos')}" target="_blank" rel="noopener">${ico('play')} Ver vídeos de técnica de ${esc(e.nombre)}</a>`)}
 `);
}

// ---------- Técnica: dibujos, paso a paso, vídeo y foto ----------
const urlBusqueda = (e, tipo) => tipo === 'videos'
  ? `https://www.youtube.com/results?search_query=${encodeURIComponent(e.nombre + ' técnica correcta')}`
  : `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(e.nombre + ' ejercicio técnica')}`;

// Nombres legibles de los identificadores musculares que trae RepDB.
const MUSCULOS_REP = {
  gluteus_maximus: 'Glúteo mayor', gluteus_medius: 'Glúteo medio',
  hamstrings: 'Femorales', quadriceps: 'Cuádriceps',
  triceps_brachii: 'Tríceps', biceps_brachii: 'Bíceps', brachialis: 'Braquial',
  brachioradialis: 'Braquiorradial', forearm_flexors: 'Flexores del antebrazo',
  anterior_deltoid: 'Deltoides anterior', lateral_deltoid: 'Deltoides lateral',
  posterior_deltoid: 'Deltoides posterior',
  pectoralis_major: 'Pectoral mayor', serratus_anterior: 'Serrato anterior',
  latissimus_dorsi: 'Dorsal ancho', trapezius: 'Trapecio', rhomboids: 'Romboides',
  erector_spinae: 'Erector de la columna', rectus_abdominis: 'Recto abdominal',
  transverse_abdominis: 'Transverso abdominal', obliques: 'Oblicuos',
  gastrocnemius: 'Gemelos', soleus: 'Sóleo',
  hip_flexors: 'Flexores de cadera', abductors: 'Abductores', adductors: 'Aductores',
};
const nombreMusculoRep = id => MUSCULOS_REP[id]
  || String(id).replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

// Cada músculo de RepDB se pinta en su zona del mapa corporal. Si una zona
// sale como principal y como secundaria, gana el color principal.
const ZONA_REP = {
  anterior_deltoid: 'hombros', lateral_deltoid: 'hombros', posterior_deltoid: 'hombros',
  pectoralis_major: 'pecho', serratus_anterior: 'pecho',
  biceps_brachii: 'biceps', brachialis: 'biceps', brachioradialis: 'biceps', forearm_flexors: 'biceps',
  triceps_brachii: 'triceps',
  latissimus_dorsi: 'espalda', trapezius: 'espalda', rhomboids: 'espalda', erector_spinae: 'espalda',
  rectus_abdominis: 'abdomen', transverse_abdominis: 'abdomen', obliques: 'abdomen', hip_flexors: 'abdomen',
  quadriceps: 'cuadriceps', hamstrings: 'femorales',
  gluteus_maximus: 'gluteos', gluteus_medius: 'gluteos', abductors: 'gluteos', adductors: 'gluteos',
  gastrocnemius: 'gemelos', soleus: 'gemelos',
};
function mapaZonasRep(e) {
  const colores = {};
  const nombres = {};
  const aplicar = (lista, color) => (lista || []).forEach(id => {
    const zona = ZONA_REP[id];
    if (!zona) return;
    if (!colores[zona] || color === 'var(--acento)') colores[zona] = color;
    (nombres[zona] ||= []).push(nombreMusculoRep(id));
  });
  aplicar(e.secondary_muscles, 'var(--acento2)');
  aplicar(e.primary_muscles, 'var(--acento)');
  Object.entries(nombres).forEach(([zona, lista]) => { nombres[zona] = [...new Set(lista)]; });
  return { colores, nombres };
}

// Visor de imagen real (GIF o WebP). No lleva dibujo SVG debajo.
function capaVisor(url, alt, clase = 'visor-img') {
  return url ? `<div class="visor-capas"><img class="${clase}" src="${esc(url)}" alt="${esc(alt)}" loading="lazy" decoding="async"></div>` : '';
}

function tecnicaHTML(e, { compacta = false } = {}) {
  // Estructura única de ficha (fase A): en los 228 ejercicios, mismo orden y
  // bloques — movimiento, inicio/fin, zonas, vídeo — con el medio correcto.
  // Animación principal: GIF anatómico verificado de Exercise Gym GIFs DB;
  // inicio/fin (2.45): fotogramas extremos anatómicos de ese mismo GIF o
  // imagen anatómica local (js/medios-locales.js). Sin fondo azul ni
  // dibujos esquemáticos.
  const g = guiaEjercicio(e);
  const [ini, fin] = pasosDibujo(e);
  const lista = (cls, items) => `<ul class="${cls}">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  const datosMusculos = !medioOculto(e.id, 'repdb') && Boolean(e.primary_muscles?.length);
  const gif = urlGif(e.id);
  // Paso 1 y paso 2: siempre dos imágenes fijas anatómicas distintas, en
  // orden y acordes con su texto; nunca el GIF animado ni fondo azul.
  const mediaIni = medioLocal(e.id, 'ini');
  const mediaFin = medioLocal(e.id, 'fin');
  const pasos = g.pasos;
  const principales = datosMusculos ? (e.primary_muscles || []) : [];
  const secundarios = datosMusculos ? (e.secondary_muscles || []) : [];
  const mapa = datosMusculos ? mapaZonasRep(e) : { colores: {}, nombres: {} };
  const coloresZonas = Object.keys(mapa.colores).length ? mapa.colores
    : Object.fromEntries((e.musculos || []).map((m, i) => [m, i ? 'var(--acento2)' : 'var(--acento)']));
  const etiquetas = principales.length || secundarios.length
    ? [...principales.map(m => [nombreMusculoRep(m), true]), ...secundarios.map(m => [nombreMusculoRep(m), false])]
    : (e.musculos || []).map((m, i) => [MUSCULOS[m], i === 0]);
  const zonas = etiquetas.length ? `
 <div class="zonas-rep">
 ${cuerpoSVG(coloresZonas, { mini: true, nombres: mapa.nombres })}
 <div class="zonas-texto">
 <p class="tenue">Zonas trabajadas · <i class="lg" style="background:var(--acento)"></i>principal <i class="lg" style="background:var(--acento2)"></i>secundario</p>
 <div class="badges centro-flex">${etiquetas.map(([nombre, principal]) => `<span class="badge ${principal ? 'prim' : ''}">${esc(nombre)}</span>`).join('')}</div>
 </div>
 </div>` : '';
  const figura = (media, postura, pie, n) => `
 <figure>
 ${media ? capaVisor(media, `${n === 1 ? 'Postura inicial' : 'Postura final'} de ${e.nombre}`)
              : `<div class="visor-capas visor-sin-foto" aria-hidden="true">${ico(ICONO_PATRON[e.patron] || 'pesas')}</div>`}
 <figcaption><b>${n}</b>${esc(pie)}</figcaption>
 </figure>`;
  const posturas = `
 <div class="posturas">
 ${figura(mediaIni, 'A', ini, 1)}
 ${figura(mediaFin, 'B', fin, 2)}
 </div>`;
  // Animación principal (tanda 2 animación, 2.129 provisional): fundido
  // inicio/fin en CSS a 3,8 s con pausa en los extremos, gobernado por
  // la app. El -mov.webp propio era ese fundido incrustado a 1,32 s por
  // ciclo y un <img> animado no admite gobernar su velocidad; ya no se
  // sirve. Si inicio/fin no comparten escena/encuadre (los 7 de
  // SIN_FUNDIDO_ESCENA_DISTINTA), corte seco sin mezclar posturas.
  // Desde la tanda 5 dudosos ya no se sirve ningún GIF del repositorio:
  // bicicleta-estatica, el último sin medio propio, tiene inicio/fin
  // propios y entra en el mismo fundido gobernado (ver js/gifs.js).
  const sinFundido = Boolean(SIN_FUNDIDO_ESCENA_DISTINTA[e.id]);
  const movimiento = (mediaIni && mediaFin && !esGifDelRepositorio(e.id))
    ? `<div class="visor-capas visor-fundido${sinFundido ? ' visor-corte' : ''}" role="img" aria-label="${sinFundido ? 'Inicio y fin' : 'Animación del movimiento'} de ${esc(e.nombre)}"><img class="visor-img fundido-a" src="${esc(mediaIni)}" alt="" loading="lazy" decoding="async"><img class="visor-img fundido-b" src="${esc(mediaFin)}" alt="" loading="lazy" decoding="async"></div>`
    : gif
      ? capaVisor(gif, `Animación del movimiento de ${e.nombre}`, 'visor-gif')
      : `<div class="visor-capas visor-sin-foto" role="img" aria-label="Animación del movimiento de ${esc(e.nombre)}">${ico(ICONO_PATRON[e.patron] || 'pesas')}</div>`;
  return `
 <div class="tarjeta tecnica">
 <h2>${ico('claqueta')} Cómo se hace</h2>
 <div class="dibujo-zona">
 <div class="dibujo-grande">
 ${movimiento}
 <span class="badge en-vivo">● En movimiento</span>
 </div>
 ${posturas}
 </div>
 <p class="tenue centro nota-dibujo">Movimiento en animación e inicio/fin del mismo ejercicio.</p>
 ${zonas}
 ${tarjetaTechnogymVisible(e) ? '' : playerVideo(e)}
 </div>
 <div class="tarjeta guia">
 <h2>${ico('nota')} Paso a paso</h2>
 ${pasos.length ? `<ol class="pasos">${pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>`
   : '<p class="tenue">Paso a paso en revisión técnica: de momento guíate por la animación, el inicio/fin y las claves de esta ficha.</p>'}
 ${g.claves.length ? `<h2>${ico('hecho')} Claves</h2>${lista('claves', g.claves)}` : ''}
 ${g.errores.length ? `<h2>${ico('aviso')} Errores comunes</h2>${lista('errores', g.errores)}` : ''}
 ${compacta ? '' : `<h2>${ico('viento')} Respiración</h2><p>${esc(g.resp)}</p>
 <h2>${ico('escudo')} Seguridad</h2><p class="tenue">Calienta con 1-2 series ligeras. Controla el movimiento en todo el recorrido y para si notas dolor articular.</p>`}
 </div>`;
}

function idYouTube(url) {
  const m = String(url).trim().match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function videoHTML(e) {
  const vidCrudo = (estado.videos || {})[e.id];
  const vid = esIdVideoSeguro(vidCrudo) ? vidCrudo : null;
  return `<div class="tarjeta">
 <h2>${ico('play')} Vídeo de la técnica</h2>
 ${vid ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(vid)}?rel=0" title="Vídeo de ${esc(e.nombre)}" loading="lazy"
 allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
 <div class="botones"><button class="btn sec" data-a="videoAdd" data-id="${e.id}">Cambiar vídeo</button><button class="btn sec" data-a="videoQuitar" data-id="${e.id}">Quitar</button></div>`
      : `<p class="tenue">Busca un vídeo de la técnica y guarda el que más te guste: lo verás aquí siempre que abras este ejercicio.</p>
 <div class="botones"><a class="btn sec" href="${urlBusqueda(e, 'videos')}" target="_blank" rel="noopener">${ico('buscar')} Buscar en YouTube</a>
 <button class="btn" data-a="videoAdd" data-id="${e.id}">＋ Guardar un vídeo</button></div>`}
 </div>`;
}

function fotoHTML(e) {
  const foto = (estado.fotos || {})[e.id];
  return `<div class="tarjeta">
 <h2>${ico('camara')} Fotos</h2>
 ${foto ? `<img class="foto-ej" src="${esc(foto)}" alt="Tu foto de ${esc(e.nombre)}">` : '<p class="tenue">Mira fotos de referencia o guarda una tuya (por ejemplo, para revisar tu postura).</p>'}
 <div class="botones">
 <a class="btn sec" href="${urlBusqueda(e, 'fotos')}" target="_blank" rel="noopener">${ico('buscar')} Ver fotos de referencia</a>
 <label class="btn ${foto ? 'sec' : ''}">${foto ? 'Cambiar mi foto' : '＋ Añadir mi foto'}<input type="file" accept="image/*" data-a="foto" data-id="${e.id}" hidden></label>
 ${foto ? `<button class="btn sec" data-a="fotoQuitar" data-id="${e.id}">Quitar</button>` : ''}
 </div>
 </div>`;
}

// Reduce la foto (máx. 720 px, JPEG) para que quepa en el almacenamiento del navegador.
async function guardarFoto(id, file) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 720 / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  estado.fotos = { ...(estado.fotos || {}), [id]: c.toDataURL('image/jpeg', 0.72) };
  try { guardar(); render(); toast('Foto guardada'); }
  catch { delete estado.fotos[id]; toast('No queda espacio para más fotos. Quita alguna antes.', { ms: 6000 }); }
}

// Convierte una foto en un avatar cuadrado (256 px, JPEG) para guardarlo en el usuario.
async function imagenAAvatar(file) {
  const img = await createImageBitmap(file);
  const lado = 256;
  const c = document.createElement('canvas');
  c.width = lado; c.height = lado;
  const k = Math.max(lado / img.width, lado / img.height);
  const w = Math.round(img.width * k), h = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, Math.round((lado - w) / 2), Math.round((lado - h) / 2), w, h);
  return c.toDataURL('image/jpeg', 0.82);
}

// Refresca la vista previa del avatar en el formulario de usuario (emoji, foto o URL).
function pintarPreviewUsuario(form) {
  const prev = $('.usuario-prev .avatar-u');
  if (!prev || !form) return;
  const fd = new FormData(form);
  const avatar = String(fd.get('avatar') || '🙂');
  const colorSel = String(fd.get('color') || '0');
  const fondo = colorSel === 'custom' ? String(fd.get('colorCustom') || '#2563eb') : colorAvatar(colorSel);
  const ico = svgIconoAvatar(avatar);
  prev.classList.toggle('foto', esImagenAvatar(avatar));
  prev.classList.toggle('ico', Boolean(ico));
  if (esImagenAvatar(avatar)) {
    prev.style.background = 'var(--tarjeta2)';
    prev.innerHTML = `<img src="${esc(avatar)}" alt="">`;
  } else if (ico) {
    prev.style.background = fondo;
    prev.innerHTML = svgAvatar(ico);
  } else {
    prev.style.background = fondo;
    prev.textContent = avatar;
  }
}

// =====================================================================
// Acciones de sesión
// =====================================================================
// Renueva la marca temporal de la sesión en curso cuando su contenido cambia.
const marcarSesionCambiada = (s = estado.enCurso) => {
  if (s) s.actualizado = new Date().toISOString();
  return s;
};

function iniciarSesion({ nombre, ejercicios, semana, citaId = null, faseSes = null }) {
  const pres = semana ? ejercicios.map(e => prescribir(e, semana)) : ejercicios.map(e => ({ ...e }));
  estado.enCurso = {
    id: `ses-${nuevoId()}`,
    citaId, nombre, semana, fase: faseSes || (semana ? fase(semana) : null),
    inicio: Date.now(), acumulado: 0, reanudado: Date.now(), pausado: false,
    actualizado: new Date().toISOString(),
    ejercicios: pres.map(e => ({ ...e, series: seriesObjetivo(e) })),
  };
  ui.listaSesion = false;
  guardar();
  cerrarModal();
  ir('sesion');
}

function empezarCita(citaId, minutos, modoFuturo = null) {
  let c = agenda().find(x => x.id === citaId);
  if (!c) return;
  // 2.71: empezar una sesión de otro día la trae a hoy. Antes quedaba
  // marcada «hecha» en su fecha futura, ese día quedaba consumido y la
  // próxima saltaba el día que tocaba (el lunes de Daniel).
  if (c.fecha > hoy() && esPendiente(c)) {
    const deHoy = agenda().find(x => x.fecha === hoy() && esPendiente(x));
    if (deHoy && !modoFuturo) {
      modal(`<h2>Hoy ya tienes ${esc(estado.plan.sesiones[deHoy.sesion].nombre)}</h2>
 <p class="tenue">¿Qué quieres hacer con ${esc(estado.plan.sesiones[c.sesion].nombre)} del ${fmtFecha(c.fecha)}?</p>
 <button class="tarjeta item" data-a="empezarIntercambiando" data-cita="${c.id}" data-m="${minutos || ''}"><b>Intercambiarlas</b><br><span class="tenue">Hoy haces esta y la de hoy pasa al ${DIAS[diaSemana(c.fecha)].toLowerCase()}.</span></button>
 <button class="tarjeta item" data-a="empezarExtra" data-cita="${c.id}" data-m="${minutos || ''}"><b>Hacerla hoy como extra</b><br><span class="tenue">La de hoy sigue en su sitio y esta se repite el ${DIAS[diaSemana(c.fecha)].toLowerCase()}.</span></button>
 <button class="btn sec" data-a="cerrar">Cancelar</button>`);
      return;
    }
    if (deHoy && modoFuturo === 'intercambiar') {
      const r = intercambiarCitas(estado, c.id, deHoy.id, { fecha: hoy() });
      if (r.ok) { estado.plan.agenda = r.agenda; c = agenda().find(x => x.id === citaId); }
    } else if (modoFuturo === 'extra') {
      const extra = { id: 'x' + Date.now(), fecha: hoy(), semana: semanaDe(hoy()), sesion: c.sesion, estado: 'pendiente', extra: true };
      estado.plan.agenda.push(extra); c = extra; citaId = extra.id;
    } else {
      const r = moverCitaAgenda(estado, c.id, hoy(), { fecha: hoy() });
      if (r.ok) { estado.plan.agenda = r.agenda; c = agenda().find(x => x.id === citaId); toast(`Movida a hoy; el ${DIAS[diaSemana(r.desde)]} queda de descanso.`); }
    }
    guardar();
  }
  const s = estado.plan.sesiones[c.sesion];
  let ejs = s.ejercicios.map(e => prescribir(e, c.semana));
  if (minutos) ejs = ajustarDuracion(ejs, minutos);
  // Disponibilidad real: filtra por el material y el lugar marcados en el perfil.
  const ajustada = ajustarSesion({ ejercicios: ejs }, {
    minutos: minutos || 999,
    equipo: estado.perfil?.equipo || [],
    lugar: estado.perfil?.lugar || 'gimnasio',
  });
  ejs = ajustada.ejercicios;
  if (ajustada.ajuste && (minutos || estado.perfil?.lugar === 'casa')) toast(ajustada.ajuste, { ms: 6000 });
  iniciarSesion({ nombre: s.nombre, ejercicios: ejs, semana: null, citaId, faseSes: fase(c.semana) });
}

// Rangos seguros de una serie: kilos 0–500, repeticiones 0–200 y
// segundos 0–3600 en ejercicios por tiempo. Vacío = sin dato (válido,
// se rellena con el objetivo al marcar). Fuera de rango no se guarda.
const LIMITES_SERIE = { kg: [0, 500], reps: [0, 200], tiempo: [0, 3600] };
function validarDatoSerie(ejercicio, campo, crudo) {
  if (crudo === '' || crudo == null) return { ok: true, valor: null };
  const valor = Number(crudo);
  const clave = campo === 'reps' && ejercicio?.tipo === 'tiempo' ? 'tiempo' : campo;
  const [min, max] = LIMITES_SERIE[clave] || [0, Infinity];
  if (!Number.isFinite(valor) || valor < min || valor > max) {
    const que = clave === 'kg' ? 'Los kilos' : clave === 'tiempo' ? 'Los segundos' : 'Las repeticiones';
    return { ok: false, valor: null, mensaje: `${que} deben estar entre ${min} y ${max}. No se ha guardado ese valor.` };
  }
  return { ok: true, valor };
}
function validarSerieCompleta(ejercicio, serie) {
  for (const campo of ['kg', 'reps']) {
    if (campo === 'kg' && ejercicio?.tipo === 'tiempo') continue;
    const v = validarDatoSerie(ejercicio, campo, serie?.[campo]);
    if (!v.ok) return v;
  }
  return { ok: true };
}

function marcarSerie(i, k) {
  const s = estado.enCurso;
  const e = s.ejercicios[i], r = e.series[k];
  const antes = JSON.stringify(estado.enCurso);
  const scrollAntes = window.scrollY; // el re-render no debe mover a Daniel de donde está
  if (!r.hecho) {
    // Validar lo que quedaría guardado (incluidos los rellenos por
    // defecto) antes de marcar: un valor imposible no se guarda.
    const candidata = { ...r };
    if (candidata.reps == null) candidata.reps = typeof r.objetivo === 'number' ? r.objetivo : e.repsMin;
    if (candidata.kg == null && e.tipo !== 'tiempo') candidata.kg = r.kgSug || 0;
    const v = validarSerieCompleta(e, candidata);
    if (!v.ok) { toast(v.mensaje, { ms: 7000 }); return; }
  }
  r.hecho = !r.hecho;
  if (r.hecho) {
    navigator.vibrate?.(30);
    if (r.reps == null) r.reps = typeof r.objetivo === 'number' ? r.objetivo : e.repsMin;
    if (r.kg == null && e.tipo !== 'tiempo') r.kg = r.kgSug || 0;
    // Las series siguientes proponen la carga que acabas de usar (salvo pirámide, que la calcula).
    // El calentamiento no propaga su carga a las series de trabajo.
    if (r.kg && e.metodo !== 'piramide' && tipoSerie(r) !== 'calentamiento') e.series.slice(k + 1).forEach(x => { if (!x.hecho && tipoSerie(x) !== 'calentamiento') x.kgSug = tipoSerie(x) === 'descendente' ? Math.round(r.kg * 0.75 * 2) / 2 : r.kg; });
    const sig = e.series[k + 1];
    const pos = actual();
    if (pos && !(sig && tipoSerie(sig) === 'descendente' && !sig.hecho)) {
      const proximo = pos.i !== i ? nombreEj(s.ejercicios[pos.i].id) : `Serie ${pos.k + 1} de ${nombreEj(e.id)}`;
      empezarDescanso(e.descanso, proximo, 'Descanso', () => { estado.enCurso = JSON.parse(antes); guardar(); render(); });
    } else if (!pos) {
      toast('¡Última serie hecha!', { accion: 'Deshacer', alPulsar: () => { estado.enCurso = JSON.parse(antes); guardar(); render(); } });
    }
  }
  marcarSesionCambiada();
  guardar(); render();
  if (window.scrollY !== scrollAntes) window.scrollTo({ top: scrollAntes, behavior: 'instant' });
}

async function terminar() {
  const s = estado.enCurso;
  const ejercicios = s.ejercicios.map(e => ({
    id: e.id,
    series: e.series.filter(r => r.hecho).map(r => ({ kg: Number(r.kg) || 0, reps: Number(r.reps) || 0, ...(tipoSerie(r) !== 'normal' ? { tipo: tipoSerie(r) } : {}), ...(tipoSerie(r) === 'descendente' ? { drop: true } : {}) })),
  })).filter(e => e.series.length);
  if (!ejercicios.length) {
    if (await confirmar('No has marcado ninguna serie, así que no hay nada que guardar.', { titulo: '¿Salir de la sesión?', ok: 'Salir sin guardar', peligro: true })) {
      estado.enCurso = null; pararDescanso(); guardar(); ir('inicio');
    }
    return;
  }
  const pendientes = s.ejercicios.reduce((t, e) => t + e.series.filter(r => !r.hecho).length, 0);
  if (pendientes && !await confirmar(`Te quedan ${pendientes} ${pendientes === 1 ? 'serie' : 'series'} sin hacer. Se guardará solo lo que has completado.`, { titulo: '¿Terminar ya?', ok: 'Terminar' })) return;
  pararDescanso();
  terminar.ejercicios = ejercicios;
  modal(`<h2>¿Cómo te ha ido?</h2><p class="tenue">Lo uso para ajustar las cargas de las próximas sesiones.</p>
 <div class="opciones">
 <button class="chip grande" data-a="valorar" data-v="facil"><span class="op-ic">😌</span>Fácil</button>
 <button class="chip grande" data-a="valorar" data-v="bien"><span class="op-ic">🙂</span>Bien</button>
 <button class="chip grande" data-a="valorar" data-v="duro"><span class="op-ic">🥵</span>Duro</button>
 </div>
 <button class="btn sec" data-a="cerrar">Volver a la sesión</button>`, { cerrar: false });
}

function guardarSesion(valoracion) {
  const s = estado.enCurso;
  const ahora = new Date().toISOString();
  const h = {
    id: s.id || `ses-${nuevoId()}`,
    fecha: ahora,
    nombre: s.nombre, duracion: tiempoSesion(), valoracion, actualizado: ahora,
    ejercicios: terminar.ejercicios,
  };
  estado.historial.push(h);
  const idx = estado.historial.length - 1;
  if (s.citaId) {
    const c = agenda().find(x => x.id === s.citaId);
    if (c) { c.estado = 'hecha'; c.hist = idx; if (c.fecha > hoy()) { c.fechaOriginal = c.fechaOriginal || c.fecha; c.fecha = hoy(); c.semana = semanaDe(hoy()); c.movida = true; } }
  }
  estado.enCurso = null;
  pararDescanso();
  guardar();
  ir('inicio');
  const prs = recordsDeSesion(estado.historial, idx);
  modal(`
 <div class="centro"><div class="logo">${ico(prs.length ? 'trofeo' : 'musculo')}</div><h2>¡Sesión completada!</h2></div>
 <div class="stats mini">
 <div><b>${Math.round(h.duracion / 60)}</b><span>minutos</span></div>
 <div><b>${h.ejercicios.reduce((t, e) => t + seriesEfectivas(e.series).length, 0)}</b><span>series efectivas</span></div>
 <div><b>${volumenSesion(h).toLocaleString('es-ES')}</b><span>kg movidos</span></div>
 </div>
 ${h.ejercicios.some(e => e.series.some(x => tipoSerie(x) === 'calentamiento')) ? `<p class="tenue centro">Más ${h.ejercicios.reduce((t, e) => t + e.series.filter(x => tipoSerie(x) === 'calentamiento').length, 0)} de calentamiento (no cuentan como efectivas).</p>` : ''}
 ${prs.length ? `<h3>Nuevos récords</h3>${prs.map(p => `<p>${ico('trofeo')} <b>${esc(nombreEj(p.id))}</b>: ${p.antes} → ${p.ahora}${p.kg ? ' kg (peso máximo estimado)' : ' repeticiones'}</p>`).join('')}` : ''}
 <button class="btn sec" data-a="pdfHist" data-i="${idx}">${ico('documento')} Resumen PDF</button>
 `);
  if (prs.length) confeti();
}

function confeti() {
  const c = document.createElement('div');
  c.className = 'confeti';
  c.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * .5}s;background:hsl(${i * 37 % 360} 80% 60%)"></i>`).join('');
  document.body.append(c);
  setTimeout(() => c.remove(), 2500);
}

// =====================================================================
// PDF (vía impresión del navegador)
// =====================================================================
function imprimir(titulo, subtitulo, filas) {
  const w = window.open('', '_blank');
  if (!w) { toast('Permite las ventanas emergentes para generar el PDF.', { ms: 6000 }); return; }
  w.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${esc(titulo)}</title>
 <style>body{font:14px system-ui,sans-serif;margin:32px;color:#111}h1{margin:0}p.s{color:#555;margin:4px 0 20px}
 table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left;vertical-align:top}
 th{background:#f3f4f6}small{color:#666}footer{margin-top:24px;color:#888;font-size:12px}</style></head><body>
 <h1>${esc(titulo)}</h1><p class="s">${esc(subtitulo)}</p>
 <table><thead><tr><th>#</th><th>Ejercicio</th><th>Series</th><th>Descanso</th><th>Notas</th></tr></thead><tbody>
 ${filas.map((f, i) => `<tr><td>${i + 1}</td><td><b>${esc(f.nombre)}</b><br><small>${esc(f.musculos)}</small></td><td>${f.series}</td><td>${esc(f.descanso)}</td><td><small>${esc(f.notas)}</small></td></tr>`).join('')}
 </tbody></table><footer>Generado con MiEntrenamiento · ${new Date().toLocaleDateString('es-ES')}</footer>
 <script>onload=()=>{print()}<\/script></body></html>`);
  w.document.close();
}

const filasPlan = ejs => ejs.map(e => {
  const base = porId[e.id];
  return {
    nombre: nombreEj(e.id),
    musculos: base ? base.musculos.map(m => MUSCULOS[m]).join(', ') : '',
    series: e.metodo === 'tabata' ? '8 × 20 s / 10 s' : `${e.series} × ${objetivoTxt(e)}${e.metodo && e.metodo !== 'normal' ? ` (${METODOS[e.metodo]?.nombre || e.metodo})` : ''}`,
    descanso: e.metodo === 'tabata' ? '—' : `${e.descanso} s`,
    notas: base?.desc || '',
  };
});

function pdfHist(i) {
  const h = estado.historial[i];
  imprimir(h.nombre, `${fmtCorta(h.fecha)} · ${Math.round(h.duracion / 60)} min · ${volumenSesion(h)} kg movidos`,
    h.ejercicios.map(e => ({
      nombre: nombreEj(e.id), musculos: porId[e.id]?.musculos.map(m => MUSCULOS[m]).join(', ') || '',
      series: e.series.map(s => `${s.drop ? 'bajada ' : ''}${s.kg ? `${s.kg} kg × ${s.reps}` : `${s.reps}`}`).join('<br>'),
      descanso: '', notas: (() => { const m = mejorSerie(e.series); return m?.rm ? `peso máximo estimado: ${m.rm} kg` : ''; })(),
    })));
}

// =====================================================================
// Programa: mover, añadir, regenerar
// =====================================================================
function moverCita(citaId) {
  const c = agenda().find(x => x.id === citaId);
  if (!c) return;
  const nombre = estado.plan.sesiones[c.sesion].nombre;
  // 21 días desde hoy: descansos y otra semana incluidos. Día libre =
  // mover (el origen queda descanso); día ocupado = intercambiar.
  const dias = Array.from({ length: 21 }, (_, i) => sumarDias(hoy(), i));
  const fila = f => {
    const otra = agenda().find(x => x.fecha === f && x.id !== c.id && esPendiente(x));
    const etiqueta = `${DIAS[diaSemana(f)]} ${deIso(f).getDate()}${f === hoy() ? ' · hoy' : ''}`;
    if (f === c.fecha) return `<div class="fila"><span><b>${etiqueta}</b> <span class="tenue">· ${esc(nombre)} (su día)</span></span></div>`;
    if (otra) return `<div class="fila"><span>${etiqueta} <span class="tenue">· ${esc(estado.plan.sesiones[otra.sesion].nombre)}</span></span><button class="btn sec peq" data-a="intercambiarA" data-cita="${c.id}" data-otra="${otra.id}">Intercambiar</button></div>`;
    return `<div class="fila"><span>${etiqueta} <span class="tenue">· descanso</span></span><button class="btn sec peq" data-a="moverA" data-cita="${c.id}" data-f="${f}">Mover aquí</button></div>`;
  };
  modal(`<h2>Mover ${esc(nombre)}</h2>
 <p class="tenue">Está el ${fmtFecha(c.fecha)}. Elige otro día: si está libre se mueve y su día queda de descanso; si tiene otra sesión, se intercambian. Puedes deshacerlo.</p>
 ${dias.map(fila).join('')}
 <div class="botones"><button class="btn sec" data-a="saltarCita" data-cita="${c.id}">Saltar esta sesión</button><button class="btn sec" data-a="cerrar">Cancelar</button></div>`);
}

function anadirDia(fecha) {
  const opciones = estado.plan.sesiones.map((s, i) => s.oculta ? '' : `<button class="tarjeta item" data-a="anadirSes" data-f="${fecha}" data-i="${i}"><b>${esc(s.nombre)}</b></button>`).join('');
  const mias = estado.misSesiones.map((s, i) => `<button class="tarjeta item" data-a="anadirMia" data-f="${fecha}" data-i="${i}"><b>${esc(s.nombre)}</b> <span class="chip-mini alt">mía</span></button>`).join('');
  modal(`<h2>Entrenar el ${fmtFecha(fecha)}</h2><p class="tenue">Convierte este día de descanso en un día de entrenamiento extra.</p>${opciones}${mias}`);
}

function regenerar(perfil) {
  // Se conservan las sesiones ya hechas de la agenda anterior para el calendario.
  const hechas = agenda().filter(c => c.estado === 'hecha');
  estado.perfil = perfil;
  // Fase K: el generador de siempre, con la frescura real por músculo como
  // filtro suave (puntúa, nunca excluye; sin historial no mueve nada).
  estado.plan = generarPrograma(perfil, { frescura: frescuraMuscular(estado.historial || []) });
  const desde = perfil.inicio;
  estado.plan.agenda = [...hechas.filter(c => c.fecha < desde).map(c => ({ ...c, id: 'h' + c.id, sesion: Math.min(c.sesion, estado.plan.sesiones.length - 1) })), ...estado.plan.agenda];
  guardar();
}


// =====================================================================
// Running: plan de carrera a pie
// =====================================================================
// Se apoya en js/carrera.js (motor puro). Los datos viven en estado.carrera,
// independientes del programa de gimnasio (estado.plan).
const SENSACIONES = { facil: ['😌', 'Fácil'], bien: ['🙂', 'Bien'], duro: ['🥵', 'Duro'] };
const sensTxt = s => SENSACIONES[s] ? `${SENSACIONES[s][0]} ${SENSACIONES[s][1]}` : '';
const carPlan = () => (estado.carrera && estado.carrera.plan) || null;
const carHechas = () => (estado.carrera && Array.isArray(estado.carrera.hechas)) ? estado.carrera.hechas : [];

// Tiempo del entrenamiento de running en curso (segundos).
function tiempoCarrera() {
  const c = estado.carreraEnCurso;
  return c ? (c.acumulado + (c.pausado ? 0 : Date.now() - c.reanudado)) / 1000 : 0;
}
function actualizarCronoCarrera() {
  const el = $('#cronoCar');
  if (el && estado.carreraEnCurso) el.textContent = fmtSeg(tiempoCarrera()) + (estado.carreraEnCurso.pausado ? ' · en pausa' : '');
}

// Resumen de un bloque: tiempo, distancia, repeticiones, ritmo y recuperación.
function metaBloque(b) {
  const p = [];
  if (b.min) p.push(` ${b.min} min`);
  if (b.km) p.push(` ${fmtKm(b.km)}`);
  if (b.reps) p.push(` ${b.reps}${b.dist ? ` × ${b.dist} m` : ''}`);
  if (b.ritmo) p.push(` ${fmtRitmo(b.ritmo)}`);
  if (b.rec) p.push(` ${b.rec}`);
  return p.join(' · ');
}

function bloquesHTML(bloques, { editable = false, pos = -1 } = {}) {
  return `<ul class="bloques">${(bloques || []).map((b, k) => `
 <li class="${b.hecho ? 'hecho' : ''} ${k === pos ? 'activo' : ''}">
 ${editable ? `<button class="check" data-a="carBloque" data-k="${k}" aria-label="Bloque hecho">${b.hecho ? '✓' : ''}</button>` : ''}
 <div>
 <div class="blo-etq">${esc(b.etiqueta || '')}</div>
 <div class="blo-txt">${esc(b.texto || '')}</div>
 ${metaBloque(b) ? `<div class="blo-meta">${metaBloque(b)}</div>` : ''}
 </div>
 </li>`).join('')}</ul>`;
}

function filaSesionCarrera(s) {
  const est = s.estado === 'hecha' ? 'hecha' : (s.fecha < hoy() ? 'perdida' : 'pendiente');
  const etq = { hecha: '✓ Hecha', perdida: '! Perdida', pendiente: s.fecha === hoy() ? 'Hoy' : 'Pendiente' }[est];
  return `<div class="dia-fila ${est} ${s.fecha === hoy() ? 'hoy' : ''}">
 <div class="dia-fecha"><small>${DIAS[s.dia].slice(0, 3)}</small><b>${deIso(s.fecha).getDate()}</b></div>
 <div class="dia-cont">
 <a class="enlace fuerte" href="#carrera/sesion/${s.id}">${icoDe(s.icono)} ${esc(s.nombre)}</a><br>
 <span class="tenue">${s.min} min${s.km ? ` · ${fmtKm(s.km)}` : ''} · ${esc(s.foco)}</span><br>
 <span class="estado-${est}">${etq}</span>
 </div>
 <div class="acciones">
 ${est !== 'hecha' ? `<button class="icono" title="Empezar" data-a="carEmpezar" data-id="${s.id}">${ico('play')}</button>` : ''}
 </div>
 </div>`;
}

function barraSemanasCarrera(plan, sem) {
  return `<div class="ciclo" style="grid-template-columns:repeat(${plan.semanas},1fr)">${Array.from({ length: plan.semanas }, (_, i) => {
    const w = i + 1, p = progresoCarrera(w, plan.semanas);
    return `<span class="f-A ${w === sem ? 'act' : ''} ${w < sem ? 'pasada' : ''} ${p.descarga ? 'desc' : ''} ${p.test ? 'f-R' : ''}" title="Semana ${w}: ${p.nombre}"></span>`;
  }).join('')}</div>`;
}

function tarjetaProxCarrera(s) {
  return `<div class="hero">
 <p class="eyebrow">Próximo entrenamiento · ${fmtFecha(s.fecha)}</p>
 <h2>${icoDe(s.icono)} ${esc(s.nombre)}</h2>
 <p>${esc(s.desc)}</p>
 <div class="badges"><span class="badge">${ico('reloj')} ${s.min} min</span>${s.km ? `<span class="badge">${ico('ubicacion')} ${fmtKm(s.km)}</span>` : ''}<span class="badge">${esc(s.foco)}</span><span class="badge">Semana ${s.semana}</span></div>
 <div class="botones">
 <button class="btn" data-a="carEmpezar" data-id="${s.id}">${ico('play')} Empezar</button>
 <a class="btn sec" href="#carrera/sesion/${s.id}">Ver sesión</a>
 </div>
 </div>`;
}

// Tarjeta de acceso a Running desde la pantalla de Hoy.
function tarjetaCarreraInicio() {
  const plan = carPlan();
  const rh = resumenHechas(carHechas());
  if (!plan) return `<a class="tarjeta enlace-tarjeta" href="#carrera">
 <div class="fila"><h2>${ico('running')} Running</h2><span class="chev">›</span></div>
 <p class="tenue">Empieza a correr con un plan a tu medida: resistencia, velocidad, 5K, 10K o media maratón.</p></a>`;
  const prox = proximaCarrera(plan);
  return `<a class="tarjeta enlace-tarjeta" href="#carrera">
 <div class="fila"><h2>${ico('running')} Running</h2><span class="chev">›</span></div>
 ${prox ? `<p><b>${icoDe(prox.icono)} ${esc(prox.nombre)}</b> · ${fmtFecha(prox.fecha)}<br><span class="tenue">${prox.min} min${prox.km ? ` · ${fmtKm(prox.km)}` : ''}</span></p>`
      : '<p class="tenue">¡Plan completado! Crea uno nuevo para seguir mejorando.</p>'}
 <div class="tiles">
 ${tile('running', rh.veces, 'carreras', 'verde')}
 ${tile('ubicacion', `${fmtDec(rh.km)} km`, 'recorridos', 'azul')}
 ${tile('reloj', rh.ritmo ? fmtRitmo(rh.ritmo) : '–', 'ritmo medio', 'violeta')}
 </div></a>`;
}

function carrera() {
  const plan = carPlan();
  if (!plan) return carreraVacia();
  const objetivo = OBJETIVOS_CARRERA[plan.objetivo] || {};
  const nivel = NIVELES_CARRERA[plan.nivel] || {};
  const sem = semanaCarrera(plan);
  const prox = proximaCarrera(plan);
  const rh = resumenHechas(carHechas());
  const res = resumenPlan(plan);
  const ses = sesionesSemana(plan, sem);
  const hechasSem = ses.filter(s => s.estado === 'hecha').length;
  const c = estado.carreraEnCurso;
  const p = progresoCarrera(sem, plan.semanas);
  return pagina({
    titulo: 'Entrena',
    coachSugerencia: '¿Cómo va mi plan de running y qué toca esta semana?',
    sub: `Running · ${objetivo.nombre || ''} · ${nivel.nombre || ''} · ${plan.dias.length} días/semana · ${plan.semanas} semanas`,
    extra: '<a class="icono con-texto" href="#carrera/nueva" title="Cambiar el plan" aria-label="Cambiar el plan de running">✎ Cambiar</a>',
    cuerpo: `
 ${segmentosEntrena('semana')}
 ${c ? `<div class="hero"><p class="eyebrow">Entrenamiento en curso</p><h2>${icoDe(c.icono)} ${esc(c.nombre)}</h2>
 <p>${c.bloques.filter(b => b.hecho).length} de ${c.bloques.length} bloques hechos</p>
 <button class="btn" data-a="ir" data-v="carrera/entreno">Continuar entrenamiento</button></div>` : ''}
 ${prox ? tarjetaProxCarrera(prox) : `<div class="hero"><p class="eyebrow">Plan terminado</p><h2>Has completado tu plan</h2><p>Crea uno nuevo para seguir mejorando.</p><a class="btn" href="#carrera/nueva">Nuevo plan</a></div>`}
 <div class="tiles">
 ${tile(ICONO_CALENDARIO, `${hechasSem}/${ses.length || '—'}`, 'esta semana', 'azul')}
 ${tile(ICONO_RUNNING, rh.veces, 'carreras', 'azul')}
 ${tile(ICONO_OBJETIVO, rh.veces ? `${fmtDec(rh.km)} km` : '—', 'recorridos', 'azul')}
 </div>
 <div class="tarjeta">
 <div class="fila"><div><p class="eyebrow">Semana ${sem} de ${plan.semanas}</p><h2>${p.nombre}</h2></div>
 <div class="anillo-mini" style="--p:${sem / plan.semanas}"><b>${sem}/${plan.semanas}</b></div></div>
 ${barraSemanasCarrera(plan, sem)}
 <p class="tenue">${p.descarga ? 'Semana de descarga: menos kilómetros para asimilar el trabajo.' : p.test ? 'Semana de la prueba: toca comprobar tu progreso.' : 'Entrena a tus ritmos y descansa lo que necesites.'}</p>
 </div>
 <div class="semana-lista">${ses.map(filaSesionCarrera).join('')}</div>
 ${grupo('Tu running',
        celda('carrera/plan', ICONO_CALENDARIO, 'Plan completo', `${res.sesiones} sesiones · ${res.km} km · ~${res.horas} h`, 'azul') +
        celda('carrera/historial', ICONO_LISTA, 'Historial de carreras', carHechas().length ? `${rh.veces} carreras · ${fmtDec(rh.km)} km` : 'Registra tus carreras', 'azul') +
        celda('carrera/calculadora', ICONO_RELOJ, 'Calculadora de ritmos y marcas', 'Predice tus tiempos y calcula tus ritmos', 'azul') +
        celda('carrera/nueva', ICONO_OBJETIVO, 'Cambiar objetivo o regenerar', 'Elige otro objetivo, nivel o días', 'naranja'))}
 `,
  });
}

function carreraVacia() {
  const hechas = carHechas();
  return pagina({
    titulo: 'Entrena',
    coachSugerencia: '¿Cómo empiezo a correr sin lesionarme?',
    sub: 'Running · Tu plan de running',
    cuerpo: `
 ${segmentosEntrena('semana')}
 ${vacioMsg('✦', 'Empieza a correr', 'Crea un plan adaptado a tu objetivo: empezar desde cero, ganar resistencia o velocidad, preparar un 5K, un 10K o una media maratón.', '<a class="btn" href="#carrera/nueva">Crear mi plan de running</a>')}
 ${grupo('Herramientas',
        celda('carrera/calculadora', ICONO_RELOJ, 'Calculadora de ritmos y marcas', 'Calcula tus tiempos y tus ritmos de entrenamiento', 'violeta') +
        celda('carrera/historial', ICONO_LISTA, 'Historial de carreras', hechas.length ? `${hechas.length} registradas` : 'Aún no has registrado ninguna', 'azul'))}
 `,
  });
}

function carreraPlan() {
  const plan = carPlan();
  if (!plan) return null;
  const objetivo = OBJETIVOS_CARRERA[plan.objetivo] || {};
  return pagina({
    titulo: 'Plan de running', padre: 'carrera',
    sub: `Entrena · Running · ${objetivo.nombre || ''} · ${plan.semanas} semanas`,
    cuerpo: segmentosEntrena('semana') + Array.from({ length: plan.semanas }, (_, i) => {
      const w = i + 1, p = progresoCarrera(w, plan.semanas);
      return `<h2 class="sec-tit">Semana ${w} · ${p.nombre}${p.descarga ? ' · descarga' : ''}${p.test ? ' · prueba' : ''}</h2>
 <div class="semana-lista">${sesionesSemana(plan, w).map(filaSesionCarrera).join('')}</div>`;
    }).join(''),
  });
}

function carreraSesion(id) {
  const s = carPlan()?.sesiones.find(x => x.id === id);
  if (!s) return null;
  const hecha = s.estado === 'hecha';
  return pagina({
    titulo: esc(s.nombre), padre: 'carrera/plan',
    coachSugerencia: `¿A qué ritmo debo hacer «${s.nombre}»?`,
    sub: `Entrena · Running · ${fmtFecha(s.fecha)} · Semana ${s.semana} · ${esc(s.foco)}`,
    cuerpo: `
 ${segmentosEntrena('semana')}
 <div class="hero compacto">
 <div class="badges"><span class="badge">${ico('reloj')} ${s.min} min</span>${s.km ? `<span class="badge">${ico('ubicacion')} ${fmtKm(s.km)}</span>` : ''}${hecha ? '<span class="badge">✓ Hecha</span>' : ''}</div>
 <p>${esc(s.desc)}</p>
 <div class="botones">
 <button class="btn" data-a="carEmpezar" data-id="${s.id}">${ico('play')} ${hecha ? 'Repetir' : 'Empezar'}</button>
 ${hecha ? '' : `<button class="btn sec" data-a="carHechaYa" data-id="${s.id}">✓ Ya la he hecho</button>`}
 </div>
 </div>
 <div class="tarjeta">${bloquesHTML(s.bloques)}</div>
 `,
  });
}

function carreraEntreno() {
  const c = estado.carreraEnCurso;
  if (!c || !Array.isArray(c.bloques) || !c.bloques.length) return null;
  const total = c.bloques.length;
  const hechos = c.bloques.filter(b => b.hecho).length;
  const pos = c.bloques.findIndex(b => !b.hecho);
  return `
 <div class="cab-fija">
 <header class="cab-sesion">
 <button class="icono" data-a="carSalir" title="Salir (el entrenamiento queda abierto)">‹ Salir</button>
 <div class="centro"><b>${icoDe(c.icono)} ${esc(c.nombre)}</b><br><span id="cronoCar" class="crono"></span></div>
 <button class="icono" data-a="carPausa" title="${c.pausado ? 'Reanudar' : 'Pausar'}">${ico(c.pausado ? 'play' : 'pausa')}</button>
 </header>
 ${botonCoachFijo('¿A qué ritmo debo hacer este bloque de carrera?')}
 </div>
 <div class="progreso-ses"><i style="width:${total ? (hechos / total) * 100 : 0}%"></i></div>
 <p class="tenue centro">${hechos} de ${total} bloques</p>
 ${c.pausado ? '<div class="alerta centro"><b>Entrenamiento en pausa</b><br><button class="btn" data-a="carPausa">Reanudar</button></div>' : ''}
 ${pos === -1 ? `<div class="hero ok"><h2>¡Entrenamiento completado! ${ico('fiesta')}</h2><p>Guarda tu carrera para el historial.</p><button class="btn" data-a="carTerminar">Guardar y terminar</button></div>`
      : `<div class="guiado">
 <p class="eyebrow">${esc(c.bloques[pos].etiqueta || '')} · bloque ${pos + 1} de ${total}</p>
 <h2>${esc(c.bloques[pos].texto || '')}</h2>
 ${metaBloque(c.bloques[pos]) ? `<p class="tenue">${metaBloque(c.bloques[pos])}</p>` : ''}
 <button class="btn" data-a="carBloque" data-k="${pos}">✓ Bloque hecho</button>
 </div>`}
 <h2 class="sec-tit">Bloques del entrenamiento</h2>
 <div class="tarjeta">${bloquesHTML(c.bloques, { editable: true, pos })}</div>
 <button class="btn" data-a="carTerminar">Guardar y terminar</button>
 <button class="btn peligro" data-a="carDescartar">Descartar entrenamiento</button>
 `;
}

function carreraHistorial() {
  const todas = carHechas();
  const lista = todas.slice().reverse();
  const rh = resumenHechas(todas);
  return pagina({
    titulo: 'Historial de running', padre: 'carrera',
    extra: '<button class="icono" data-a="carAdd" title="Registrar una carrera">＋</button>',
    sub: `Entrena · Running${todas.length ? ` · ${rh.veces} carreras · ${fmtDec(rh.km)} km` : ''}`,
    cuerpo: segmentosEntrena('semana') + (lista.length ? `
 <div class="tiles">
 ${tile(ICONO_RUNNING, rh.veces, 'carreras', 'azul')}
 ${tile(ICONO_OBJETIVO, `${fmtDec(rh.km)} km`, 'recorridos', 'azul')}
 ${tile(ICONO_RELOJ, rh.ritmo ? fmtRitmo(rh.ritmo) : '–', 'ritmo medio', 'azul')}
 </div>
 <div class="semana-lista">${lista.map((h, ri) => {
        const i = todas.length - 1 - ri;
        return `<div class="dia-fila">
 <div class="dia-fecha"><small>${fmtDia(h.fecha)}</small><b class="car-dia-km">${h.km ? fmtDec(h.km) : '—'}</b></div>
 <div class="dia-cont"><b>${esc(h.nombre || 'Carrera')}</b><br>
 <span class="tenue">${h.seg ? fmtTiempo(h.seg) : (h.min ? `${h.min} min` : '')}${h.ritmo ? ` · ${fmtRitmo(h.ritmo)}` : ''}${h.sensacion ? ` · ${sensTxt(h.sensacion)}` : ''}</span></div>
 <div class="acciones"><button class="icono con-texto" data-a="carBorrar" data-i="${i}" title="Borrar">${ico('papelera')} Borrar</button></div>
 </div>`;
      }).join('')}</div>
 ` : vacioMsg('✦', 'Aún no has registrado carreras', 'Cuando termines un entrenamiento o corras por tu cuenta, anótalo aquí.', '<button class="btn" data-a="carAdd">Registrar una carrera</button>')),
  });
}

const RITMOS_TXT = [
  ['recuperacion', 'Recuperación'], ['suave', 'Carrera suave'], ['largo', 'Carrera larga'], ['progresivo', 'Progresivo'],
  ['fartlek', 'Cambios de ritmo'], ['tempo', 'Ritmo fuerte controlado'], ['umbral', 'Series a ritmo fuerte controlado'], ['series_largas', 'Series largas'],
  ['series_cortas', 'Series cortas'], ['cuestas', 'Cuestas'],
];

function carreraCalculadora() {
  return pagina({
    titulo: 'Calculadora de ritmos', padre: 'carrera', sub: 'Entrena · Running · A partir de una marca real',
    cuerpo: `
 ${segmentosEntrena('semana')}
 <div class="tarjeta">
 <p class="tenue">Escribe una distancia y un tiempo que hayas hecho (una carrera, una prueba, un entrenamiento fuerte). Te diré qué ritmos entrenar y qué tiempos podrías lograr.</p>
 <form id="formCalcCarrera" novalidate>
 <label class="campo">Distancia
 <select name="dist" data-a="calcCar">${DISTANCIAS.map(d => `<option value="${d.id}">${d.nombre}</option>`).join('')}</select>
 </label>
 <label class="campo">Tiempo (mm:ss o hh:mm:ss)
 <input type="text" name="tiempo" data-a="calcCar" inputmode="numeric" placeholder="50:00" autocomplete="off">
 </label>
 </form>
 </div>
 <div id="calcCarRes"></div>
 `,
  });
}

function actualizarCalcCarrera() {
  const cont = $('#calcCarRes');
  const form = $('#formCalcCarrera');
  if (!cont || !form) return;
  const dist = DISTANCIAS.find(d => d.id === form.querySelector('[name=dist]')?.value) || DISTANCIAS[2];
  const seg = leerTiempo(form.querySelector('[name=tiempo]')?.value);
  if (!seg) { cont.innerHTML = '<p class="tenue centro">Escribe un tiempo para ver el resultado.</p>'; return; }
  const ritmo = Math.round(seg / dist.km);
  const facil = facilDesdeMarca(dist.km, seg);
  const ritmos = ritmosDe(facil);
  cont.innerHTML = `
 <div class="tarjeta">
 <div class="fila"><h2>Tu marca</h2><span class="badge prim">${dist.nombre}</span></div>
 <div class="nutri-linea"><span>Tiempo</span><b>${fmtTiempo(seg)}</b></div>
 <div class="nutri-linea"><span>Ritmo medio</span><b>${fmtRitmo(ritmo)}</b></div>
 <div class="nutri-linea destacada"><span>Ritmo fácil recomendado</span><b>${fmtRitmo(facil)}</b></div>
 </div>
 <h2 class="sec-tit">${ico('meta')} Tiempos que podrías lograr</h2>
 <div class="tarjeta">${marcasDesde(dist.km, seg).map(m => `<div class="nutri-linea"><span>${m.nombre}</span><b>${fmtTiempo(m.seg)} <small class="tenue">(${fmtRitmo(m.ritmo)})</small></b></div>`).join('')}</div>
 ${ritmos ? `<h2 class="sec-tit">${ico('objetivo')} Tus ritmos de entrenamiento</h2>
 <div class="tarjeta">${RITMOS_TXT.map(([k, t]) => `<div class="nutri-linea"><span>${t}</span><b>${fmtRitmo(ritmos[k])}</b></div>`).join('')}</div>
 <p class="tenue centro">Los ritmos son una referencia: ajústalos a cómo te sientes cada día.</p>` : ''}
 `;
}

function carreraNueva() {
  const p = estado.carrera?.perfil || {};
  const objetivo = p.objetivo || 'resistencia';
  const nivel = p.nivel || 'principiante';
  const dias = (p.dias && p.dias.length ? p.dias : [0, 2, 4]).map(Number);
  const semanas = p.semanas || OBJETIVOS_CARRERA[objetivo]?.semanas || 8;
  const inicio = p.inicio && p.inicio >= hoy() ? p.inicio : hoy();
  const marcaDist = p.marca?.dist || '';
  const marcaTiempo = p.marca?.seg ? fmtTiempo(p.marca.seg) : '';
  const chk = (a, b) => String(a) === String(b) ? 'checked' : '';
  return pagina({
    titulo: estado.carrera?.plan ? 'Cambiar el plan' : 'Nuevo plan de running',
    // Vuelta siempre visible (2.76): también sin plan todavía.
    padre: 'carrera',
    sub: 'Entrena · Running · Responde y te preparo el plan',
    cuerpo: `${segmentosEntrena('semana')}<form id="formCarrera" novalidate>
 <fieldset>
 <legend>¿Cuál es tu objetivo?</legend>
 <p class="tenue ayuda">Adapta los tipos de sesión y la progresión del plan.</p>
 <div class="opciones">${Object.entries(OBJETIVOS_CARRERA).map(([k, o]) => `<label class="chip grande"><input type="radio" name="objetivo" value="${k}" ${chk(objetivo, k)} required><span class="op-ic">${icoDe(o.icono)}</span>${o.nombre}<small>${o.desc}</small></label>`).join('')}</div>
 </fieldset>
 <fieldset>
 <legend>¿Qué experiencia tienes corriendo?</legend>
 <div class="opciones col">${Object.entries(NIVELES_CARRERA).map(([k, n]) => `<label class="chip grande fila-op"><input type="radio" name="nivel" value="${k}" ${chk(nivel, k)} required><span class="op-ic">${icoDe(n.icono)}</span><span><b>${n.nombre}</b><small>${n.desc}</small></span></label>`).join('')}</div>
 </fieldset>
 <fieldset>
 <legend>¿Qué días puedes correr?</legend>
 <p class="tenue ayuda">Elige entre 1 y 6 días. Repartiré las sesiones en esos días.</p>
 <div class="chips dias-sel">${DIAS.map((d, i) => `<label class="chip"><input type="checkbox" name="dias" value="${i}" ${dias.includes(i) ? 'checked' : ''}>${d.slice(0, 3)}</label>`).join('')}</div>
 </fieldset>
 <fieldset>
 <legend>¿Cuántas semanas quieres entrenar?</legend>
 <div class="opciones cinco">${DURACIONES.map(n => `<label class="chip grande"><input type="radio" name="semanas" value="${n}" ${chk(semanas, n)} required><b class="op-num">${n}</b><small>semanas</small></label>`).join('')}</div>
 <label class="campo" style="margin-top:14px">¿Cuándo empiezas?<input type="date" name="inicio" value="${inicio}" min="${hoy()}" max="${sumarDias(hoy(), 30)}" required></label>
 </fieldset>
 <fieldset>
 <legend>¿Tienes una marca reciente?</legend>
 <p class="tenue ayuda">Opcional. Si la pones, calculo tus ritmos de entrenamiento. Si no, entrena por sensaciones.</p>
 <label class="campo">Distancia
 <select name="marcaDist"><option value="">Sin marca (por sensaciones)</option>${DISTANCIAS.map(d => `<option value="${d.id}" ${chk(marcaDist, d.id)}>${d.nombre}</option>`).join('')}</select>
 </label>
 <label class="campo">Tiempo (mm:ss o hh:mm:ss)<input type="text" name="marcaTiempo" value="${marcaTiempo}" inputmode="numeric" placeholder="50:00" autocomplete="off"></label>
 </fieldset>
 <button class="btn grande" type="submit">${estado.carrera?.plan ? 'Guardar y regenerar plan' : 'Crear mi plan'}</button>
 </form>`,
  });
}

function empezarCarrera(id) {
  const s = carPlan()?.sesiones.find(x => x.id === id);
  if (!s) return;
  estado.carreraEnCurso = {
    sesionId: s.id, nombre: s.nombre, tipo: s.tipo, icono: s.icono, foco: s.foco,
    inicio: Date.now(), acumulado: 0, reanudado: Date.now(), pausado: false, km: s.km || null,
    bloques: (s.bloques || []).map(b => ({ ...b, hecho: false })),
  };
  guardar(); ir('carrera/entreno');
}

function modalRegistrarCarrera({ sesionId = null, km = '', seg = null, fecha = hoy(), sensacion = 'bien' } = {}) {
  modal(`<h2>${sesionId ? 'Guardar el entrenamiento' : 'Registrar una carrera'}</h2>
 <p class="tenue">Anota la distancia y el tiempo para llevar tu historial.</p>
 <form id="formCarreraReg" data-id="${sesionId || ''}">
 <label class="campo">Fecha<input type="date" name="fecha" value="${fecha}" min="${sumarDias(hoy(), -365)}" max="${hoy()}"></label>
 <label class="campo">Distancia (km)<input type="number" name="km" inputmode="decimal" step="0.1" min="0" value="${km === null || km === undefined ? '' : km}" placeholder="5,0"></label>
 <label class="campo">Tiempo (mm:ss o hh:mm:ss)<input type="text" name="tiempo" inputmode="numeric" value="${seg ? fmtTiempo(seg) : ''}" placeholder="25:30" autocomplete="off"></label>
 <p class="sub-leg">¿Cómo te has sentido?</p>
 <div class="chips">${Object.entries(SENSACIONES).map(([k, v]) => `<label class="chip"><input type="radio" name="sensacion" value="${k}" ${sensacion === k ? 'checked' : ''}>${v[0]} ${v[1]}</label>`).join('')}</div>
 <button class="btn" type="submit">Guardar</button>
 </form>`);
}

function guardarCarreraHecha({ sesionId = null, fecha = hoy(), km = 0, seg = null, sensacion = 'bien' }) {
  const plan = carPlan();
  const ses = sesionId && plan ? plan.sesiones.find(s => s.id === sesionId) : null;
  const enCurso = estado.carreraEnCurso;
  const min = seg ? Math.round(seg / 60) : (enCurso ? Math.round(tiempoCarrera() / 60) : 0);
  const item = {
    fecha, nombre: ses?.nombre || enCurso?.nombre || 'Carrera', tipo: ses?.tipo || enCurso?.tipo || 'suave',
    km: Number(km) || 0, seg: seg || null, min, sensacion,
    ritmo: seg && km ? Math.round(seg / km) : null,
  };
  if (!estado.carrera) estado.carrera = { perfil: null, plan: null, hechas: [] };
  estado.carrera.hechas = [...(estado.carrera.hechas || []), item];
  if (ses) { ses.estado = 'hecha'; ses.hist = estado.carrera.hechas.length - 1; }
  estado.carreraEnCurso = null;
  cerrarModal();
  guardar();
  ir(ses ? `carrera/sesion/${ses.id}` : 'carrera/historial');
  toast('Carrera guardada');
}

// =====================================================================
// Nuevas pantallas: motivación, informes, menú, escáner y privacidad
// =====================================================================
const copiarTexto = texto => {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(texto)
      .then(() => toast('Copiado al portapapeles'), () => toast('No he podido copiarlo. Selecciónalo a mano.'));
  } else toast('Tu navegador no permite copiar automáticamente.');
};
const descargarTexto = (nombre, texto) => {
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = nombre; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

function segLogros() {
  const reto = retoDelMes();
  const prog = progresoReto(estado, reto);
  const logros = calcularLogros(estado);
  const conseguidos = logros.filter(l => l.conseguido).length;
  const pct = Math.min(100, Math.max(0, Math.round(prog.porcentaje || 0)));
  return pagina({
    titulo: 'Logros y retos', padre: 'seguimiento',
    sub: 'Evoluciona · Historial · Constancia que se ve',
    cuerpo: `${cabeceraEvoluciona('historial', 'seguimiento/logros')}
 <div class="tarjeta reto-mes">
 <p class="eyebrow">Reto de ${new Date().toLocaleDateString('es-ES', { month: 'long' })}</p>
 <div class="fila">
 <div><h2>${icoDe(reto.icono)} ${esc(reto.titulo)}</h2><p class="tenue">${esc(reto.desc)}</p></div>
 <div class="anillo-mini" style="--p:${pct / 100}"><b>${pct}%</b></div>
 </div>
 <div class="barra-m"><span>${fmtNum(prog.actual)} / ${fmtNum(prog.meta)} ${esc(reto.unidad)}</span>
 <div><i style="width:${pct}%;background:var(--acento)"></i></div><b>${prog.diasRestantes} ${prog.diasRestantes === 1 ? 'día' : 'días'}</b></div>
 ${prog.completado ? '<div class="hero ok"><h2>¡Reto completado! ' + ico('fiesta') + '</h2><p>Mes redondo. El próximo reto te espera.</p></div>' : ''}
 </div>
 <div class="tiles">
 ${tile('medalla', `${conseguidos}/${logros.length}`, 'insignias', 'amarillo')}
 ${tile('calendario', racha(estado.historial), 'semanas de racha', 'violeta')}
 ${tile('fuego', prog.actual, reto.unidad, 'naranja')}
 </div>
 <div class="celdas">${logros.map(l => {
        const p = Math.min(100, Math.max(0, Math.round(l.progreso || 0)));
        return `<div class="celda ${l.conseguido ? 'logro-on' : 'logro-off'}">
 <span class="ic ${l.conseguido ? 'amarillo' : ''}">${icoDe(l.icono)}</span>
 <span class="celda-t"><b>${esc(l.nombre)}</b><small>${esc(l.desc)} · ${fmtNum(l.actual)}/${fmtNum(l.meta)} ${esc(l.unidad || '')}</small>
 <span class="barra-logro"><i style="width:${p}%"></i></span></span>
 <span class="estado-${l.conseguido ? 'hecha' : 'pendiente'}">${l.conseguido ? '✓' : `${p}%`}</span>
 </div>`;
      }).join('')}</div>
 <p class="tenue centro">Los logros se calculan con tus registros reales. No son consejos médicos.</p>
 `,
  });
}

function fechaInforme() {
  const d = new Date();
  d.setDate(d.getDate() + (ui.informeOffset || 0) * 7);
  return d;
}

function segInforme() {
  const inf = informeSemanal(estado, { fecha: fechaInforme() });
  const lista = (titulo, icono, items) => items.length ? `
 <div class="tarjeta"><h2>${icoDe(icono)} ${titulo}</h2>
 ${items.map(x => `<div class="fila informe-linea"><span>${icoDe(x.icono || 'info')} ${esc(x.texto)}</span></div>`).join('')}
 </div>` : '';
  return pagina({
    titulo: 'Informe semanal', padre: 'seguimiento',
    sub: `Evoluciona · Historial · ${fmtCorta(inf.periodo.desde)} – ${fmtCorta(inf.periodo.hasta)}`,
    cuerpo: `${cabeceraEvoluciona('historial', 'seguimiento/informe')}
 <div class="fila nav-semana">
 <button class="icono" data-a="informeSemana" data-d="-1" aria-label="Semana anterior">‹</button>
 <b>${ui.informeOffset ? `Semana del ${fmtCorta(inf.periodo.desde)}` : 'Esta semana'}</b>
 <button class="icono" data-a="informeSemana" data-d="1" aria-label="Semana siguiente">›</button>
 </div>
 <div class="tiles">
 ${tile('pesas', inf.numeros.sesiones, `de ${inf.numeros.planificadas || '—'} previstas`, 'azul')}
 ${tile('reloj', inf.numeros.sesiones ? fmtNum(inf.numeros.minutos) : '—', 'minutos', 'violeta')}
 ${tile('caja', inf.numeros.sesiones ? fmtNum(inf.numeros.volumen) : '—', 'kg movidos', 'verde')}
 ${tile('trofeo', inf.numeros.racha, 'semanas de racha', 'amarillo')}
 ${tile('bascula', inf.numeros.deltaPeso == null ? '—' : fmtDeltaMedida(inf.numeros.deltaPeso, 'peso'), 'peso', 'naranja')}
 ${tile('gota', inf.numeros.vasosPromedio ? fmtDec(inf.numeros.vasosPromedio) : '—', 'vasos/día', 'azul')}
 </div>
 ${lista('Avances', 'sube', inf.avances)}
 ${lista('Dificultades', 'escalar', inf.dificultades)}
 ${lista('Recomendaciones', 'bombilla', inf.recomendaciones)}
 ${!inf.avances.length && !inf.dificultades.length ? vacioMsg('grafico', 'Aún sin datos', 'Registra una sesión esta semana para ver tu informe.') : ''}
 <div class="botones">
 <button class="btn sec" data-a="copiarInforme">${ico('lista')} Copiar informe</button>
 <button class="btn sec" data-a="descargarInforme">${ico('descargar')} Descargar</button>
 </div>
 <p class="tenue centro">El informe se genera con tus datos reales y se queda en tu dispositivo.</p>
 `,
  });
}

async function fotoADataURL(file, max = 900) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.75);
}

function segFotos() {
  const fotos = Object.entries(estado.progresoFotos || {})
    .map(([id, f]) => ({ id, ...f }))
    .sort((a, b) => String(b.fecha || '').localeCompare(String(a.fecha || '')));
  return pagina({
    titulo: 'Fotos de progreso', padre: 'seguimiento',
    sub: 'Evoluciona · Cuerpo · Galería privada · solo en este dispositivo',
    cuerpo: `${cabeceraEvoluciona('cuerpo', 'seguimiento/fotos')}
 <div class="alerta"><b>Tu privacidad primero</b>
 <p class="tenue">Estas fotos no se suben a la nube ni salen de este dispositivo. Si borras los datos del sitio, se pierden. Puedes exportarlas desde Perfil → Tus datos.</p>
 </div>
 <form id="formFotoProgreso" class="tarjeta">
 <h2>${ico('mas')} Nueva foto</h2>
 <div class="medida-grid">
 <label class="campo">Fecha<input type="date" name="fecha" value="${hoy()}" max="${hoy()}" required></label>
 <label class="campo">Ángulo<select name="angulo">
 <option>Frente</option><option>Perfil</option><option>Espalda</option><option>Otro</option>
 </select></label>
 </div>
 <label class="campo">Nota (opcional)<input type="text" name="nota" maxlength="90" placeholder="Empiezo de cero, mismo horario…"></label>
 <label class="campo">Foto<input type="file" name="foto" accept="image/*" required></label>
 <button class="btn" type="submit">Guardar foto</button>
 </form>
 ${fotos.length ? (() => {
        const v = ventanaVerMas(fotos, ui.fotosVisibles, PASO_VER_MAS.fotos);
        return `<div class="fotos-progreso">${v.mostradas.map(f => `
 <div class="tarjeta foto-progreso">
 <img class="foto-mini" src="${esc(f.datos)}" alt="Foto de progreso del ${fmtCorta(f.fecha)}" loading="lazy" decoding="async">
 <div class="fila"><b>${fmtCorta(f.fecha)} · ${esc(f.angulo || 'Frente')}</b>
 <button class="icono peq con-texto" data-a="fotoProgresoQuitar" data-id="${esc(f.id)}" title="Borrar foto" aria-label="Borrar foto">${ico('papelera')} Borrar</button></div>
 ${f.nota ? `<p class="tenue">${esc(f.nota)}</p>` : ''}
 </div>`).join('')}</div>`
        + htmlVerMas({ ...v, paso: PASO_VER_MAS.fotos, accion: 'fotosVerMas', sustantivo: ' fotos' });
      })()
        : vacioMsg('camara', 'Todavía no hay fotos', 'Guarda una foto cada 2-4 semanas, siempre con la misma luz y ángulo.')}
 `,
  });
}

function segObjetivo() {
  const m = estado.metaCorporal || {};
  const peso = ultimoPeso();
  const grasa = ultimaMedida('grasa');
  const delta = m.peso && peso ? Number(peso.v) - Number(m.peso) : null;
  return pagina({
    titulo: 'Meta corporal', padre: 'seguimiento',
    sub: 'Evoluciona · Cuerpo · Un objetivo medible y con fecha',
    cuerpo: `${cabeceraEvoluciona('cuerpo', 'seguimiento/objetivo')}
 <div class="tiles">
 ${tile('bascula', peso ? fmtMedida(peso.v, 'peso') : '—', `actual · ${peso ? fmtCorta(peso.fecha) : 'sin registrar'}`, 'verde')}
 ${tile('objetivo', m.peso ? fmtMedida(Number(m.peso), 'peso') : '—', m.fecha ? `meta · ${fmtCorta(m.fecha)}` : 'sin meta', 'naranja')}
 ${tile('baja', grasa ? fmtMedida(grasa.v, 'grasa') : '—', 'grasa actual', 'violeta')}
 </div>
 ${delta != null ? `<div class="tarjeta"><p class="tenue">Te faltan <b>${fmtDec(Math.abs(delta))} kg</b> ${delta > 0 ? 'por perder' : 'por ganar'} para alcanzar tu meta.</p></div>` : ''}
 <form id="formMetaCorporal" class="tarjeta">
 <h2>${ico('objetivo')} Mi objetivo</h2>
 <p class="tenue">Es una referencia personal, no un diagnóstico. Si tienes alguna condición médica, consulta con un profesional.</p>
 <div class="medida-grid">
 <label class="campo">Peso objetivo (kg)<input type="number" name="peso" inputmode="decimal" step="0.1" min="20" max="400" value="${m.peso ?? ''}" placeholder="Ej. 75"></label>
 <label class="campo">Grasa objetivo (%)<input type="number" name="grasa" inputmode="decimal" step="0.1" min="3" max="70" value="${m.grasa ?? ''}" placeholder="Ej. 18"></label>
 </div>
 <label class="campo">Fecha objetivo<input type="date" name="fecha" value="${m.fecha || ''}" min="${hoy()}"></label>
 <div class="botones"><button class="btn" type="submit">Guardar meta</button>
 ${m.peso || m.grasa || m.fecha ? '<button class="btn sec" type="button" data-a="metaQuitar">Quitar meta</button>' : ''}</div>
 </form>
 <div class="botones"><a class="btn sec" href="#seguimiento/medidas">${ico('bascula')} Registrar mi peso</a></div>
 `,
  });
}

const preferenciasMenu = () => estado.menuPreferencias || { favoritas: [], excluidas: [] };

// Menú guardado o, si todavía no se ha generado, uno nuevo con las preferencias.
function menuActual() {
  if (estado.menu) return estado.menu;
  const metas = metasNutricion();
  if (!metas) return null; // sin datos del perfil no se genera a 2000 kcal
  const pref = preferenciasMenu();
  return generarMenu({
    kcal: Math.round(metas.kcal),
    objetivo: estado.nutricion?.objetivo || 'mantener',
    semilla: ui.menuSemilla, favoritas: pref.favoritas, excluidas: pref.excluidas,
  });
}

// Objetivo de calorías de una comida: el del menú si existe, o el reparto de
// las metas del usuario si esa comida estaba libre.
function objetivoKcalComida(dia, comida) {
  const actual = estado.menu?.[dia]?.comidas?.[comida];
  if (actual?.macros?.kcal > 0) return Math.round(actual.macros.kcal);
  const metas = metasNutricion();
  if (!metas) return null;
  const parte = planAlimentacion({ kcal: Math.round(metas.kcal), objetivo: estado.nutricion?.objetivo || 'mantener' })[comida];
  return parte?.kcal ? Math.round(parte.kcal) : null;
}

function nutricionMenu() {
  const metas = metasNutricion();
  const objetivo = estado.nutricion?.objetivo || 'mantener';
  const pref = preferenciasMenu();
  if (!metas && !estado.menu) {
    return pagina({
      titulo: 'Menú semanal', padre: 'nutricion', sub: 'Nutre · Plan · Sin objetivo calculado',
      cuerpo: `${segmentosNutre('plan')}${accesosPlanNutre('nutricion/menu')}
 ${vacioMsg('comida', 'Faltan datos de tu perfil', `Para generar tu menú necesito declarar ${datosNutricionFaltantes().join(', ') || 'tus datos'}. Sin eso no invento unas calorías.`, '<a class="btn" href="#nutricion/objetivos">Completar mi perfil</a>')}`,
    });
  }
  const kcal = metas ? Math.round(metas.kcal) : null;
  const menu = estado.menu || generarMenu({ kcal, objetivo, semilla: ui.menuSemilla, favoritas: pref.favoritas, excluidas: pref.excluidas });
  const compra = listaCompra(menu);
  const diaHoy = menu[Math.min(menu.length - 1, Math.max(0, (new Date().getDay() + 6) % 7))];
  const personalizadas = menu.reduce((n, d) => n + Object.values(d?.comidas || {}).filter(c => c?.personalizada).length, 0);
  return pagina({
    titulo: 'Menú semanal', padre: 'nutricion',
    sub: metas ? `${kcal} kcal/día${metas.ajuste ? ` · ${metas.ajuste > 0 ? '+' : '−'}${Math.abs(metas.ajuste)} kcal adaptadas` : ''} · objetivo ${OBJETIVOS_NUTRI[objetivo]?.nombre || objetivo}` : 'Menú guardado · sin objetivo calculado (faltan datos del perfil)',
    cuerpo: `
 ${segmentosNutre('plan')}${accesosPlanNutre('nutricion/menu')}
 <div class="tarjeta">
 <div class="fila"><div><h2>${ico('calendario')} Tu semana</h2><p class="tenue">Recetas ajustadas a tus calorías. Cambia la receta, las cantidades o quita una comida: el menú y la compra se adaptan a ti.</p></div>
 <span class="acciones"><button class="btn sec" data-a="menuGenerar">${ico('sincronizar')} Otras recetas</button>
 <button class="btn" data-a="menuGuardar">${ico('guardar')} Guardar este menú</button></span></div>
 <div class="fila"><span class="tenue">${ico('estrella')} ${pref.favoritas.length} favoritas · ${ico('prohibido')} ${pref.excluidas.length} descartadas${personalizadas ? ` · ${ico('lapiz')} ${personalizadas} personalizadas` : ''}</span>
 <button class="enlace" data-a="menuPreferencias">Elegir mis recetas ›</button></div>
 </div>
 <div class="celdas">${menu.map((dia, i) => `
 <div class="tarjeta ${diaHoy === dia ? 'menu-hoy' : ''}">
 <div class="fila"><h2>${DIAS[i]}</h2><span class="tenue">${Object.values(dia.comidas || {}).some(c => c) ? `${fmtNum(dia.macros.kcal)} kcal · ${Math.round(dia.macros.prot)} g P` : '—'}</span></div>
 ${Object.entries(COMIDAS).map(([clave, info]) => {
            const c = dia.comidas[clave];
            if (!c) return `<div class="fila info-comida"><span class="tenue">${icoDe(info.icono)} ${info.nombre} libre</span>
 <button class="enlace" data-a="menuCambiar" data-dia="${i}" data-comida="${clave}">＋ Elegir receta</button></div>`;
            return `<div class="fila info-comida"><span>${icoDe(c.receta?.icono || info.icono)} <b>${esc(c.receta?.nombre || info.nombre)}</b>${c.personalizada ? ' <small title="Personalizada">' + ico('lapiz') + '</small>' : ''}
 <small class="tenue"> · ${fmtNum(c.macros?.kcal || 0)} kcal</small></span>
 <span class="acciones">
 <button class="icono peq con-texto" data-a="menuCambiar" data-dia="${i}" data-comida="${clave}" title="Cambiar receta">${ico('sincronizar')} Cambiar</button>
 <button class="icono peq con-texto" data-a="menuEditar" data-dia="${i}" data-comida="${clave}" title="Editar cantidades">${ico('bascula')} Editar</button>
 <button class="icono peq con-texto" data-a="menuQuitar" data-dia="${i}" data-comida="${clave}" title="Quitar esta comida">${ico('prohibido')} Quitar</button>
 <button class="enlace" data-a="menuAnadir" data-dia="${i}" data-comida="${clave}" title="Añadir a mi diario">＋</button>
 </span></div>`;
          }).join('')}
 </div>`).join('')}</div>
 <div class="tarjeta">
 <div class="fila"><div><h2>${ico('carrito')} Tu lista de la compra</h2>
 <p class="tenue">Hay una sola lista: la de tu planificador${estado.menu ? ', con los ingredientes de este menú guardado plegados dentro' : ''}. ${compra.length ? `Este menú usa ${compra.length} alimentos.` : ''}${estado.menu ? '' : ' Guarda el menú y sus ingredientes aparecerán también en tu lista.'}</p></div>
 <a class="btn sec" href="#nutricion/compra">Ir a mi lista</a></div>
 </div>
 <p class="tenue centro">El menú es una orientación, no un plan rígido. Ajusta las cantidades a tu hambre y a tu entrenamiento. Comprueba la etiqueta.</p>
 `,
  });
}

function listaPreferenciasHTML() {
  const pref = preferenciasMenu();
  const v = ventanaVerMas(RECETAS, ui.prefVisibles, PASO_VER_MAS.recetas);
  return `<div class="celdas">${v.mostradas.map(r => {
      const fav = pref.favoritas.includes(r.id), exc = pref.excluidas.includes(r.id);
      return `<div class="celda"><span class="ic ${fav ? 'amarillo' : exc ? 'rojo' : 'verde'}">${icoDe(r.icono || 'comida')}</span>
 <span class="celda-t"><b>${esc(r.nombre)}</b><small>${(r.comidas || []).map(c => COMIDAS[c]?.nombre).filter(Boolean).join(' · ')}</small></span>
 <span class="chips">
 <button class="chip ${fav ? 'on' : ''}" data-a="prefReceta" data-id="${r.id}" data-tipo="favorita">${ico('estrella')}</button>
 <button class="chip ${exc ? 'on' : ''}" data-a="prefReceta" data-id="${r.id}" data-tipo="excluida">${ico('prohibido')}</button>
 </span></div>`;
    }).join('')}</div>`
    + htmlVerMas({ ...v, paso: PASO_VER_MAS.recetas, accion: 'prefVerMas', sustantivo: ' recetas' });
}
function menuPreferencias() {
  modal(`<h2>${ico('estrella')} Mis preferencias de recetas</h2>
 <p class="tenue">Marca las que te gustan para que aparezcan más a menudo, o descarta las que no quieres ver. Nunca dejamos una comida vacía: si descartas todas las de una comida, se usarán igualmente.</p>
 <div id="listaPreferencias">${listaPreferenciasHTML()}</div>
 <div class="botones"><button class="btn" data-a="prefCerrar">Listo</button></div>`);
}

function listaMenuCambiarHTML(dia, comida) {
  const pref = preferenciasMenu();
  const candidatas = candidatasReceta(comida, pref.favoritas, pref.excluidas);
  const v = ventanaVerMas(candidatas, ui.menuCambiarVisibles, PASO_VER_MAS.recetas);
  return `<div class="celdas">${v.mostradas.map(r => `<button class="celda" data-a="menuElegirReceta" data-dia="${dia}" data-comida="${comida}" data-id="${r.id}">
 <span class="ic naranja">${icoDe(r.icono || 'comida')}</span>
 <span class="celda-t"><b>${esc(r.nombre)}</b><small>${pref.favoritas.includes(r.id) ? 'Favorita ·' : ''}${fmtNum(resumenReceta(r).total.kcal)} kcal de base</small></span>
 <span class="chev">＋</span></button>`).join('')}</div>`
    + htmlVerMas({ ...v, paso: PASO_VER_MAS.recetas, accion: 'menuCambiarVerMas', sustantivo: ' recetas' });
}
function menuCambiar(dia, comida) {
  const kcal = objetivoKcalComida(dia, comida);
  ui.menuCambiarVisibles = PASO_VER_MAS.recetas;
  ui.menuCambiarCtx = { dia, comida };
  modal(`<h2>${ico('sincronizar')} Cambiar ${COMIDAS[comida].nombre.toLowerCase()}</h2>
 <p class="tenue">${kcal ? `Elige otra receta y la ajustaremos a ${fmtNum(kcal)} kcal para no romper tu objetivo del día.` : 'Elige otra receta: sin objetivo calculado se pondrá en su ración base, sin inventar calorías.'}</p>
 <div id="listaMenuCambiar">${listaMenuCambiarHTML(dia, comida)}</div>`);
}

function menuEditar(dia, comida) {
  const c = estado.menu?.[dia]?.comidas?.[comida];
  if (!c) return;
  modal(`<h2>${ico('bascula')} Ajustar ${esc(c.receta?.nombre || COMIDAS[comida].nombre)}</h2>
 <p class="tenue">Cambia los gramos de cada ingrediente. Las calorías del día y la lista de la compra se recalculan solas.</p>
 <form id="formMenuGramos" data-dia="${dia}" data-comida="${comida}">
 ${c.ingredientes.map((i, idx) => `<label class="campo">${esc(i.nombre || alimentoPorId(i.id)?.nombre || i.id)}
 <input type="number" name="g${idx}" min="1" max="3000" step="1" value="${Number(i.gramos) || 0}" required></label>`).join('')}
 <div class="botones">
 <button class="btn sec" type="button" data-a="menuEscalar" data-factor="0.75" data-dia="${dia}" data-comida="${comida}">−25 %</button>
 <button class="btn sec" type="button" data-a="menuEscalar" data-factor="1" data-dia="${dia}" data-comida="${comida}">Actual</button>
 <button class="btn sec" type="button" data-a="menuEscalar" data-factor="1.25" data-dia="${dia}" data-comida="${comida}">+25 %</button>
 </div>
 <div class="botones"><button class="btn sec" type="button" data-a="prefCerrar">Cancelar</button><button class="btn" type="submit">Guardar cantidades</button></div>
 </form>`);
}

function nutricionEscaner() {
  const r = ui.escanerResultado;
  const ident = ui.escanerIdentidad;
  const candidatos = ui.escanerCandidatos || [];
  const sup = ui.escanerSuplemento;
  const historial = historialEscaner();
  const borrador = ui.escanerManual || {};
  const v = (k, d = '') => esc(String(borrador[k] ?? d));
  const mv = k => esc(String(borrador.micros100?.[k] ?? borrador[`m_${k}`] ?? ''));
  const mostrarManual = Boolean(ui.escanerNuevo);
  const alergenos = [r?.alergenos, r?.trazas].filter(Boolean).join(' · ');
  const avisoCodigo = ident?.codigo && ident.validacion && !ident.validacion.valido
    ? `${ico('aviso')} <b>Código no estándar:</b> ${esc(ident.validacion.motivo)}. Se busca tal cual en el catálogo; DanTal no corrige ni inventa identificadores.`
    : '';
  const desconocido = Boolean(ui.escanerCodigo) && !r && !sup && !candidatos.length
    && ident?.estado === 'no_encontrado';

  return pagina({
    titulo: 'Escáner de alimentos', padre: 'nutricion',
    sub: 'Código de barras con confirmación',
    cuerpo: `
 ${segmentosNutre('mas')}
 <div class="alerta"><b>Solo leemos el código</b>
 <p class="tenue">Se envía únicamente el número de barras a Open Food Facts para consultar el producto. No se envían tus datos de salud ni tu historial. Lo encontrado se guarda en este dispositivo para que funcione sin conexión y siempre podrás corregirlo antes de añadirlo.</p>
 </div>
 <div class="tarjeta">
 <h2>${ico('camara')} Escanear</h2>
 <label class="campo">Añadir a la comida
 <select data-a="escanerComida">${Object.entries(COMIDAS).map(([k, c]) => `<option value="${k}" ${ui.escanerComida === k ? 'selected' : ''}>${c.nombre}</option>`).join('')}</select>
 </label>
 <div class="botones">
 <button class="btn" data-a="escanear" ${soportaCodigos() ? '' : 'disabled'}>${soportaCodigos() ? 'Abrir cámara' : 'Cámara no disponible'}</button>
 <button class="btn sec" data-a="productoManualNuevo">＋ Añadir a mano</button>
 </div>
 ${soportaCodigos() ? '' : '<p class="tenue">Este navegador no reconoce códigos de barras. Escribe el número a continuación: suele estar debajo del código.</p>'}
 <form id="formCodigo" class="campo">
 <input type="text" name="codigo" inputmode="numeric" maxlength="20" placeholder="Ej. 8480017224491" value="${esc(ui.escanerCodigo || '')}" required>
 <button class="btn" type="submit">Buscar código</button>
 </form>
 </div>
 ${avisoCodigo ? `<div class="aviso">${avisoCodigo}</div>` : ''}
 ${candidatos.length > 1 ? `<div class="tarjeta escaneado">
 <p class="eyebrow">${ico('aviso')} Código con varias coincidencias · ${esc(ident?.codigo || '')}</p>
 <h2>Este código aparece en ${candidatos.length} fichas</h2>
 <p class="tenue">DanTal no elige una ficha al azar ni fusiona productos. Selecciona la correcta antes de registrar.</p>
 ${candidatos.map((c, i) => `<div class="fila">
 <div><b>${ico(c.tipo === 'suplemento' ? 'pastilla' : 'ensalada')} ${esc(c.nombre)}</b><br>
 <small class="tenue">${esc(c.marca || '')} · ${esc(c.coincidencia === 'declaracion-base' ? 'declarada en la base' : c.coincidencia)} · ${esc(c.fuente || '')}</small></div>
 <button class="btn sec" data-a="elegirCandidatoEscaneo" data-i="${i}">Elegir</button>
 </div>`).join('')}
 <div class="botones"><button class="btn sec" data-a="limpiarEscaneo">Cancelar</button></div>
 </div>` : ''}
 ${sup ? `<div class="tarjeta escaneado">
 <p class="eyebrow">${ico('pastilla')} Suplemento identificado · ${esc(ident?.codigo || sup.ean || sup.gtin || '')}</p>
 <div class="fila"><div>
 <h2>${esc(sup.nombreComercial || sup.nombre)}</h2>
 <p class="tenue">${esc(sup.marca || '')}${sup.cantidadProducto ? ` · ${esc(sup.cantidadProducto)}` : ''}</p>
 <p>${esVarianteProducto(sup)
    ? `<span class="chip">Variante</span> <span class="tenue">Producto base: ${esc(sup.nombreBase || '')}</span>`
    : '<span class="chip">Producto base</span>'}</p>
 </div></div>
 <p class="tenue">Composición disponible: ${Object.keys(sup.macros100 || {}).length} nutrientes principales · ${Object.keys(sup.micros100 || {}).length} vitaminas y minerales · ${Object.keys(sup.componentes || {}).length} componentes declarados${sup.dosisDeclarada?.texto ? ` · dosis ${esc(sup.dosisDeclarada.texto)}` : ''}.</p>
 <p class="tenue">${identificadoresProducto(sup).map(i => `<span class="chip">${esc(i.clase)} ${esc(i.valor)}${i.valido === true ? ' ✓' : i.valido === false ? 'aviso' : ''}</span>`).join(' ') || 'Sin códigos declarados'}</p>
 <p><button class="enlace" data-a="verFichaSuplementoEscaneo">Ver ficha completa del producto y su variante</button></p>
 <form id="formTomaEscaneo" data-id="${esc(sup.id)}">
 <div class="fila">
 <label class="campo">Cantidad<input type="number" name="cantidad" data-a="cantidadEscaneo" step="any" min="0" value="${esc(sup.tamanoRacion?.gramos || 1)}" required></label>
 <label class="campo">Unidad<select name="unidad" data-a="cantidadEscaneo">${UNIDADES_CONVERSION.map(u => `<option value="${esc(u)}" ${u === (sup.tamanoRacion ? 'g' : 'cápsula') ? 'selected' : ''}>${esc(u)}</option>`).join('')}</select></label>
 </div>
 <p class="tenue">Se registrará como suplemento en ${esc(COMIDAS[ui.escanerComida]?.nombre || 'tu diario')}.</p>
 <div id="vistaTomaEscaneo" class="tarjeta"></div>
 <div class="botones">
 <button class="btn" type="submit">＋ Confirmar y añadir al diario</button>
 <button class="btn sec" type="button" data-a="limpiarEscaneo">Cancelar</button>
 </div>
 </form>
 </div>` : ''}
 ${desconocido ? `<div class="tarjeta">
 <h2>Producto no registrado</h2>
 <p class="tenue">El código <b>${esc(ui.escanerCodigo)}</b> no coincide con ningún suplemento ni alimento del catálogo. No se ha guardado nada automáticamente.</p>
 <p class="tenue">Puedes dar de alta solo lo que conozcas: se registrarán únicamente los campos que rellenes.</p>
 <div class="botones">
 <button class="btn" data-a="suplementoManualDesdeEscaneo">${ico('pastilla')} Registrar suplemento</button>
 <button class="btn sec" data-a="productoManualNuevo">${ico('ensalada')} Registrar alimento</button>
 <button class="btn sec" data-a="limpiarEscaneo">Cancelar</button>
 </div>
 </div>` : ''}
 ${r ? `<div class="tarjeta escaneado">
 <p class="eyebrow">${ico('ensalada')} Alimento · ${esc(r.codigo)}</p>
 <div class="fila"><div><h2>${r.imagen ? `<img class="mini-producto" src="${esc(r.imagen)}" alt=""> ` : ''}${esc(r.nombre || 'Producto sin nombre')}</h2>
 <p class="tenue">${esc(r.marca || '')}${r.cantidad ? ` · envase ${esc(r.cantidad)}` : ''} · ración ${fmtNum(r.porcion || 100)} g</p></div></div>
 <div class="tiles">
 ${tile('fuego', fmtNum(r.kcal), 'kcal/100 g', 'naranja')}
 ${tile('proteina', fmtDec(r.prot), 'g proteína', 'verde')}
 ${tile('arroz', fmtDec(r.carbs), 'g hidratos', 'azul')}
 ${tile('mantequilla', fmtDec(r.grasa), 'g grasa', 'amarillo')}
 ${tile('trigo', fmtDec(r.fibra), 'g fibra', 'verde')}
 </div>
 ${hayMicros(r.micros100) ? `<details class="micros-detalle">
 <summary class="tenue">Vitaminas y minerales declarados (${Object.keys(r.micros100).length})</summary>
 <div class="micro-lista">${MICROS_REF.filter(m => m.k in r.micros100)
            .map(m => `<span>${m.nombre}: <b>${fmtDec(r.micros100[m.k])} ${m.uni}</b></span>`).join('')}</div>
 <p class="tenue">Solo aparecen los que figuran en la ficha. DanTal no inventa los que faltan.</p>
 </details>` : ''}
 ${r.sinDatos ? '<p class="tenue"><b>Sin tabla nutricional declarada.</b> Añade los valores a mano antes de guardarlo.</p>' : ''}
 ${alergenos ? `<p class="tenue"><b>${ico('aviso')} Alérgenos:</b> ${esc(alergenos)}</p>` : ''}
 ${r.ingredientes ? `<details><summary class="tenue">Ver ingredientes</summary><p class="tenue">${esc(r.ingredientes)}</p></details>` : ''}
 <p class="tenue"><b>Confirma antes de guardar.</b> Los datos son colaborativos y pueden estar desactualizados o corresponder a otro formato. Comprueba la etiqueta.</p>
 <label class="campo">Gramos que vas a tomar<input type="number" name="gramos" id="scanGramos" inputmode="numeric" min="1" step="1" value="${fmtNum(r.porcion || 100)}"></label>
 <div class="botones">
 <button class="btn" data-a="aniadirEscaneado">Añadir a ${COMIDAS[ui.escanerComida]?.nombre || 'mi diario'}</button>
 <button class="btn sec" data-a="editarEscaneado">${ico('lapiz')} Corregir datos</button>
 ${r.url ? `<a class="btn sec" href="${esc(enlaceSeguro(r.url))}" target="_blank" rel="noopener">${ico('buscar')} Ver ficha</a>` : ''}
 </div>
 </div>` : ''}
 ${mostrarManual ? `<div class="tarjeta">
 <h2>${ico('lapiz')} ${r ? 'Corregir producto' : 'Producto a mano'}</h2>
 <p class="tenue">Útil si el código no está en la base de datos o si la ficha está incompleta. Se guarda solo en tu dispositivo.</p>
 <form id="formProductoManual" class="form-producto">
 <input type="hidden" name="codigo" value="${v('codigo')}">
 <label class="campo">Nombre<input type="text" name="nombre" maxlength="80" value="${v('nombre')}" required></label>
 <label class="campo">Marca<input type="text" name="marca" maxlength="60" value="${v('marca')}"></label>
 <div class="nutri-grid">
 <label class="campo">kcal / 100 g<input type="number" name="kcal" min="0" step="0.1" value="${v('kcal', '0')}"></label>
 <label class="campo">Proteína (g)<input type="number" name="prot" min="0" step="0.1" value="${v('prot', '0')}"></label>
 <label class="campo">Hidratos (g)<input type="number" name="carbs" min="0" step="0.1" value="${v('carbs', '0')}"></label>
 <label class="campo">Grasa (g)<input type="number" name="grasa" min="0" step="0.1" value="${v('grasa', '0')}"></label>
 <label class="campo">Fibra (g)<input type="number" name="fibra" min="0" step="0.1" value="${v('fibra', '0')}"></label>
 <label class="campo">Ración habitual (g)<input type="number" name="porcion" min="1" step="1" value="${v('porcion', '100')}"></label>
 </div>
 <details class="micros-detalle">
 <summary class="tenue">Vitaminas y minerales (opcional, solo si están en la etiqueta)</summary>
 <div class="nutri-grid">
 ${CLAVES_MICROS.map(k => {
                const def = MICROS_REF.find(m => m.k === k);
                return `<label class="campo">${def.nombre} (${def.uni})<input type="number" name="m_${k}" min="0" step="0.01" placeholder="—" value="${mv(k)}"></label>`;
              }).join('')}
 </div>
 <p class="tenue">Déjalos vacíos si el envase no los declara. Nunca se estiman.</p>
 </details>
 <label class="campo">Ingredientes<input type="text" name="ingredientes" maxlength="300" value="${v('ingredientes')}"></label>
 <label class="campo">Alérgenos / trazas<input type="text" name="alergenos" maxlength="160" value="${v('alergenos')}"></label>
 <div class="botones">
 <button class="btn" type="submit">Guardar producto</button>
 <button class="btn sec" type="button" data-a="cancelarProductoManual">Cancelar</button>
 </div>
 </form>
 </div>` : ''}
 ${historial.length ? `<div class="tarjeta">
 <div class="fila"><h2>${ico('reloj')} Escaneos recientes</h2><button class="enlace" data-a="limpiarHistorialEscaner">Borrar historial</button></div>
 ${historial.slice(0, 12).map(h => `<div class="fila">
 <div><b>${esc(h.nombre || 'Producto sin nombre')}</b><br>
 <small class="tenue">${esc(h.marca || h.fuente || '')} · ${esc(h.codigo)} · ${fmtCorta(h.fecha)}</small></div>
 <button class="enlace" data-a="usarHistorial" data-codigo="${esc(h.codigo)}">Repetir</button>
 </div>`).join('')}
 </div>` : ''}
 <p class="tenue centro">Comprueba siempre la etiqueta, sobre todo si tienes alergias o intolerancias.</p>
 `,
  });
}

function nutricionFotoComida() {
  // Esta ruta solo abre el modal de Cámara Mágica; la UI completa vive en el modal.
  // Redirigimos al diario y abrimos el modal automáticamente.
  setTimeout(() => abrirFotoComida({ comida: '', fecha: diaNutri() }), 0);
  return nutricion();
}

function ajPrivacidad() {
  const c = consentimiento(estado);
  return pagina({
    titulo: 'Privacidad y protección de datos (RGPD)', padre: 'ajustes',
    sub: `Política v${POLITICA.version}`,
    cuerpo: `
 <div class="tarjeta">
 <div class="fila"><div><h2>${ico('escudo')} Tus datos son tuyos</h2>
 <p class="tenue">${c ? `Consentimiento registrado el ${fmtCorta(c.fecha)} · versión ${esc(c.version)}` : 'Aún no has registrado tu consentimiento.'}</p></div>
 <span class="chip">${c?.aceptado ? 'Aceptado' : c ? 'Rechazado' : 'Pendiente'}</span></div>
 <p class="tenue">Lo esencial funciona siempre. La sincronización, la asistencia con IA y Google Health son finalidades opcionales y se deciden por separado:</p>
 <label class="interruptor"><span><b>Sincronización en la nube</b><br><small class="tenue">Tus datos de salud en tu cuenta de Supabase</small></span>
 <input type="checkbox" id="rgpdSync" ${c?.finalidades?.includes('sincronizacion') ? 'checked' : ''}></label>
 <label class="interruptor"><span><b>Asistencia con IA</b><br><small class="tenue">Coach con IA y foto de comida, solo cuando los usas</small></span>
 <input type="checkbox" id="rgpdIA" ${c?.finalidades?.includes('analitica_ia') ? 'checked' : ''}></label>
 <label class="interruptor"><span><b>Google Health</b><br><small class="tenue">Leer pasos, sueño, peso y más de tu cuenta de Google, solo si conectas</small></span>
 <input type="checkbox" id="rgpdGoogleHealth" ${c?.finalidades?.includes('google_health') ? 'checked' : ''}></label>
 <div class="botones">
 <button class="btn" data-a="consentirGuardar">Guardar mi elección</button>
 </div>
 ${c?.finalidades?.length ? `<p class="tenue">Finalidades aceptadas: ${c.finalidades.map(f => esc(POLITICA.finalidades.find(x => x.id === f)?.titulo || f)).join(', ')}</p>` : ''}
 </div>
 <details class="tarjeta politica">
 <summary><h2 style="display:inline">${ico('documento')} Política de privacidad</h2></summary>
 ${politicaHTML()}
 </details>
 <div class="tarjeta">
 <h2>${ico('enviar')} Copia de seguridad</h2>
 <p class="tenue">Puedes descargar todos tus datos antes de borrar la cuenta.</p>
 <div class="botones"><a class="btn sec" href="#ajustes/datos">Ir a Tus datos</a></div>
 </div>
 <div class="tarjeta peligro">
 <h2>${ico('papelera')} Borrar mi cuenta</h2>
 <p class="tenue">Borra tu acceso y todos tus datos guardados en la nube. En este dispositivo también se eliminarán tus registros. Esta acción no se puede deshacer.</p>
 <button class="btn rojo" data-a="borrarCuenta">Borrar mi cuenta y mis datos</button>
 </div>
 `,
  });
}

// =====================================================================
// Eventos
// =====================================================================
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-a]');
  if (!b || b.tagName === 'INPUT' || b.tagName === 'SELECT') return;
  const d = b.dataset;
  const i = Number(d.i), k = Number(d.k);
  switch (d.a) {
    case 'ir': cerrarModal(); ir(d.v); break;
    // Atrás/adelante de la cabecera: recorren el historial real, igual
    // que los botones del móvil y del navegador (2.76).
    case 'navAtras': history.back(); break;
    case 'navAdelante': history.forward(); break;
    case 'reaceptarPolitica': {
      const finalidades = [];
      if (document.getElementById('reaceptaSync')?.checked) finalidades.push('sincronizacion');
      if (document.getElementById('reaceptaIA')?.checked) finalidades.push('analitica_ia');
      if (document.getElementById('reaceptaGoogleHealth')?.checked) finalidades.push('google_health');
      estado.rgpd = registrarConsentimiento(true, { finalidades });
      guardar();
      await registrarAceptacionPoliticaServidor(true);
      render();
      toast('Gracias. Política aceptada.');
      // SEGURO: sincronizar lee primero la nube y el plan baja/fusiona
      // antes de subir nada; si este navegador estaba vacío, guardar()
      // no marcó pendiente ni programó subida del vacío.
      if (finalidades.includes('sincronizacion')) sincronizarDatosNube().then(() => render());
      break;
    }
    case 'verPolitica': modal(`<div class="politica">${politicaHTML()}</div><div class="botones"><button class="btn" data-a="cerrar">Cerrar</button></div>`); break;
    case 'registroRapido': registroRapido(); break;
    case 'recordGrafica': ui.fuerzaSel = d.id; ir('seguimiento/rendimiento'); break;
    case 'nutreMas': nutreMas(); break;
    case 'cienciaCat': ui.cienciaCat = d.v || ''; render(); break;
    case 'cienciaGuardar': {
      const g = cienciaGuardadas();
      if (g.has(d.id)) g.delete(d.id); else g.add(d.id);
      try { localStorage.setItem(CLAVE_CIENCIA_GUARDADAS, JSON.stringify([...g])); } catch { /* sin espacio */ }
      render(); break;
    }
    case 'nutriMacrosVista': ui.nutriVistaMacros = d.v === 'consumido' ? 'consumido' : 'restante'; render(); break;
    case 'equipamiento': {
      if (!estado.perfil) break;
      if (d.v in EQUIPAMIENTO) {
        estado.perfil.equipamiento = d.v; guardar(); render();
        toast('Equipamiento guardado: se aplica a programas nuevos y sustituciones');
      }
      break;
    }
    case 'equipamientoExtra': {
      if (!estado.perfil || !(d.v in EQUIPAMIENTO_EXTRAS)) break;
      const extras = new Set(estado.perfil.equipamientoExtras || []);
      if (extras.has(d.v)) extras.delete(d.v); else extras.add(d.v);
      estado.perfil.equipamientoExtras = [...extras];
      guardar(); render();
      break;
    }
    case 'tema': {
      const t = temaValido(d.v);
      try { localStorage.setItem(CLAVE_TEMA, t); } catch { /* sin almacenamiento: vale para esta sesión */ }
      aplicarTema(t); render();
      break;
    }
    case 'calcNReset': {
      const m = metasNutricion();
      if (m) {
        const k = document.getElementById('calcNkcal'), p = document.getElementById('calcNprot'), g = document.getElementById('calcNgrasa');
        if (k) k.value = m.kcal;
        if (p) p.value = m.protG;
        if (g) g.value = 25;
        actualizarCalcNutricion();
      }
      break;
    }
    case 'objetivosGuardar': guardarObjetivos(); break;
    case 'objetivosDiaGuardar': {
      estado.nutricion = estado.nutricion || { ...NUTRICION_DEF };
      const leer = c => {
        const v = Number(document.querySelector(`#formObjetivosDia [data-c="${c}"]`)?.value);
        return Number.isFinite(v) ? Math.max(-1000, Math.min(1000, Math.round(v))) : 0;
      };
      estado.nutricion.objetivosDia = {
        activo: !!document.querySelector('#formObjetivosDia [data-a="objetivosDiaActivo"]')?.checked,
        entrenamiento: leer('entrenamiento'), descanso: leer('descanso'), social: leer('social'),
      };
      guardar(); render();
      toast(estado.nutricion.objetivosDia.activo ? 'Objetivos por tipo de día guardados' : 'Objetivos por tipo de día desactivados');
      break;
    }
    case 'diaSocial': {
      estado.nutricion = estado.nutricion || { ...NUTRICION_DEF };
      const lista = new Set(estado.nutricion.diasSociales || []);
      const fecha = d.f || diaNutri();
      if (lista.has(fecha)) lista.delete(fecha); else lista.add(fecha);
      estado.nutricion.diasSociales = [...lista].sort();
      guardar(); render();
      break;
    }
    case 'objetivosCancelar': render(); toast('Cambios cancelados'); break;
    case 'objetivosAuto': {
      estado.nutricion = estado.nutricion || { ...NUTRICION_DEF };
      estado.nutricion.objetivos = null;
      estado.nutricion.kcalManual = null;
      ui.propuestaPendiente = null;
      guardar(); render();
      toast('Objetivos automáticos restaurados');
      break;
    }
    case 'propuestaAceptar': aceptarPropuestaInicial(); break;
    case 'propuestaDescartar': {
      ui.propuestaPendiente = null;
      cerrarModal(); render();
      toast('Propuesta descartada. Puedes editar tus objetivos abajo.');
      break;
    }
    case 'propuestaRecalcular': {
      ui.propuestaPendiente = propuestaDesdeEstado();
      render();
      toast(ui.propuestaPendiente.ok ? 'Propuesta recalculada' : 'Todavía faltan datos para calcularla');
      break;
    }
    case 'adaptAnalizar': {
      const r = generarPropuestaAdaptacion();
      render();
      toast(r.ok ? 'Propuesta lista para revisar' : (r.motivo || 'No se puede proponer una adaptación con estos datos.'), { ms: 6000 });
      break;
    }
    case 'adaptDecidir': decidirAdaptacion(d.id, d.decision); break;
    case 'recordCorpProbar': comprobarRecordatoriosCorporales(); toast('Revisión de avisos completada'); break;
    case 'calcFAdd': {
      const cont = document.getElementById('calcVolFilas');
      if (cont && cont.children.length < 10) { cont.insertAdjacentHTML('beforeend', filaVolumenHTML()); actualizarCalcFuerza(); }
      break;
    }
    case 'planSemana': {
      const base = ui.planSemana || lunes(ui.planFecha || diaNutri());
      ui.planSemana = sumarDias(base, Number(d.d) || 0);
      ui.planFecha = ui.planSemana;
      render(); break;
    }
    case 'planHoy': ui.planSemana = lunes(hoy()); ui.planFecha = hoy(); render(); break;
    case 'planDia': ui.planFecha = d.f; render(); break;
    case 'planAddAlimento': planAddAlimento(d.f, d.c); break;
    case 'planAddReceta': planAddReceta(d.f, d.c); break;
    case 'planPonerAlimento': {
      const e = crearEntradaAlimento(d.id, alimentoPorId(d.id)?.porcion || 100);
      if (e) {
        estado.planComidas = anadirEntradaPlan(estado.planComidas, d.f, d.c, e);
        guardar(); cerrarModal(); render(); toast('Añadido al plan. Toca para ajustar los gramos.');
      }
      break;
    }
    case 'planPonerReceta': {
      const r = recetaPorId(d.id);
      const e = r ? crearEntradaReceta(r) : null;
      if (e) {
        estado.planComidas = anadirEntradaPlan(estado.planComidas, d.f, d.c, e);
        guardar(); cerrarModal(); render(); toast('Receta añadida al plan');
      }
      break;
    }
    case 'planEditar': planEditar(d.f, d.c, d.e); break;
    case 'planEscalar': {
      const factor = Number(d.factor) || 1;
      // En recetas se escalan las raciones; los gramos son los de la receta.
      const inputs = document.querySelectorAll('#formPlanEditar input[name="racion"]');
      const objetivo = inputs.length ? inputs : document.querySelectorAll('#formPlanEditar input[type=number]');
      objetivo.forEach(inp => {
        const min = Number(inp.min) || 0.25;
        const valor = (Number(inp.value) || min) * factor;
        inp.value = String(inp.step === '1' ? Math.max(1, Math.round(valor)) : Math.max(min, Math.round(valor * 4) / 4));
      });
      break;
    }
    case 'planQuitar':
      estado.planComidas = quitarEntradaPlan(estado.planComidas, d.f, d.c, d.e);
      guardar(); render(); toast('Entrada quitada del plan');
      break;
    case 'planCopiarComida': planCopiarModal(d.f, d.c, 'comida'); break;
    case 'planCopiarDia': planCopiarModal(d.f, null, 'dia'); break;
    case 'planPasarDiario': planConfirmarDiario(d.f, d.c); break;
    case 'planPasarConfirm': {
      const res = pasarComidaAlDiario(estado.planComidas, estado.comidas, d.f, d.c);
      estado.planComidas = res.plan; estado.comidas = res.comidas;
      guardar(); cerrarModal(); render();
      toast(res.n ? `${res.n} entradas añadidas al diario ` : 'No había nada pendiente');
      break;
    }
    case 'planCoach': planPedirCoach(); break;
    case 'planRecetaAnadir': {
      if (d.raciones) ui.recetaRaciones = { ...(ui.recetaRaciones || {}), [d.id]: Math.max(0.25, Number(d.raciones) || 1) };
      planElegirDestino(d.id, 'receta'); break;
    }
    case 'recetaRacion': {
      const r = recetaPorId(d.id);
      if (!r) break;
      const actual = racionesElegidas(r);
      const nuevo = Math.min(24, Math.max(0.25, Math.round((actual + Number(d.d)) * 4) / 4));
      ui.recetaRaciones = { ...(ui.recetaRaciones || {}), [r.id]: nuevo };
      render(); break;
    }
    case 'recetaCategoriaIr':
      ui.recetaCategoriaActual = String(d.v || '');
      ui.recetaBusca = '';
      ui.recetasVisibles = PASO_VER_MAS.recetas;
      render(); break;
    case 'recetaPanelAbrir': {
      const panel = $('.receta-filtros-panel');
      if (panel) { panel.classList.add('abierto'); panel.setAttribute('aria-hidden', 'false'); }
      $('.receta-filtros-fondo')?.classList.add('on');
      break;
    }
    case 'recetaPanelCerrar': {
      const panel = $('.receta-filtros-panel');
      if (panel) { panel.classList.remove('abierto'); panel.setAttribute('aria-hidden', 'true'); }
      $('.receta-filtros-fondo')?.classList.remove('on');
      break;
    }
    case 'recetaLimpiarFiltros':
      Object.assign(ui, {
        recetaBusca: '', recetaCategoria: '', recetaTipo: '', recetaIng: '',
        recetaKcalMax: '', recetaProtMin: '', recetaTiempoMax: '', recetaFiltro: '',
        recetaSoloFavoritas: false, recetaSoloPropias: false, recetaDietas: [],
        recetaCategoriaActual: '', recetasVisibles: PASO_VER_MAS.recetas,
      });
      render(); break;
    case 'recetaDieta': {
      const clave = String(d.v || '');
      if (!FILTROS_DIETA.some(f => f.clave === clave)) break;
      const activas = new Set(Array.isArray(ui.recetaDietas) ? ui.recetaDietas : []);
      if (activas.has(clave)) activas.delete(clave); else activas.add(clave);
      ui.recetaDietas = [...activas];
      actualizarResultadosRecetas(true); break;
    }
    case 'recetaFiltro': ui.recetaFiltro = d.v || ''; actualizarResultadosRecetas(true); break;
    case 'recetaFavFiltro': ui.recetaSoloFavoritas = !ui.recetaSoloFavoritas; actualizarResultadosRecetas(true); break;
    case 'recetaPropiasFiltro': ui.recetaSoloPropias = !ui.recetaSoloPropias; actualizarResultadosRecetas(true); break;
    case 'recetasVerMas': ui.recetasVisibles += PASO_VER_MAS.recetas; actualizarResultadosRecetas(); break;
    case 'recetaFav': {
      estado.recetasFavoritas = estado.recetasFavoritas || [];
      const idx = estado.recetasFavoritas.indexOf(d.id);
      if (idx >= 0) estado.recetasFavoritas.splice(idx, 1);
      else estado.recetasFavoritas.push(d.id);
      guardar(); render();
      break;
    }
    case 'recetaDuplicar': {
      const r = recetaPorId(d.id);
      if (!r) break;
      const copia = {
        ...JSON.parse(JSON.stringify(r)),
        id: `propia-${nuevoId()}`,
        nombre: `${r.nombre} (copia)`,
        propio: true, creado: new Date().toISOString(),
        fuente: { nombre: `Copia de ${r.fuente?.nombre || 'receta compartida'}` },
      };
      estado.recetasPropias = estado.recetasPropias || [];
      estado.recetasPropias.push(copia);
      guardar(); render(); toast('Copia guardada en tus recetas');
      break;
    }
    case 'recetaEliminar': {
      const r = recetaPorId(d.id);
      if (!r || !recetaEsPropia(r.id)) break;
      conDeshacer('Receta eliminada', () => {
        estado.recetasPropias = (estado.recetasPropias || []).filter(x => x.id !== r.id);
        estado.recetasFavoritas = (estado.recetasFavoritas || []).filter(x => x !== r.id);
      });
      break;
    }

    case 'cerrar': cerrarModal(); break;
    case 'detalle': detalle(d.id); break;
    case 'semana': ui.semanaVista = sumarDias(ui.semanaVista || (estado.plan.base > lunes(hoy()) ? estado.plan.base : lunes(hoy())), Number(d.d)); render(); break;
    case 'mes': { const base = ui.mesVista ? deIso(ui.mesVista) : new Date(); ui.mesVista = iso(new Date(base.getFullYear(), base.getMonth() + Number(d.d), 1)); render(); break; }
    case 'editarMedida': ui.medidaEdit = d.f; render(); $('#formMedida')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'cancelarMedida': ui.medidaEdit = null; render(); break;
    case 'borrarMedida': conDeshacer('Medición borrada', () => {
      estado.medidas = (estado.medidas || []).filter(m => m.fecha !== d.f);
      if (ui.medidaEdit === d.f) ui.medidaEdit = null;
    }); break;
    case 'cienciaIr': document.getElementById(d.sec)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'editarPaso': ui.pasoEdit = d.f; render(); $('#formPasos')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'cancelarPaso': ui.pasoEdit = null; render(); break;
    case 'borrarPaso': conDeshacer('Día borrado', () => {
      estado.actividad = (estado.actividad || []).filter(a => a.fecha !== d.f);
      if (ui.pasoEdit === d.f) ui.pasoEdit = null;
    }); break;
    case 'syncSalud': sincronizarSalud({}); break;
    case 'ghConectar': conectarGoogleHealth(); break;
    case 'ghSincronizar': sincronizarGoogleHealth(); break;
    case 'ghAutorizar': autorizarGoogleHealth(); break;
    case 'ghDesconectar': desconectarGoogleHealth(); break;
    case 'ghBorrarImportado': borrarImportadoGoogleHealth(); break;
    case 'usarUltimoPeso': estado.nutricion.peso = null; guardar(); render(); toast('Usando tu último peso registrado'); break;
    case 'verDia': {
      const c = agenda().find(x => x.fecha === d.f);
      ui.semanaVista = lunes(d.f);
      if (c?.hist != null) ir(`historial/${c.hist}`);
      else if (c) ir(`programa/sesion/${c.sesion}`);
      else ir('programa');
      break;
    }
    case 'verSesion': ir(`programa/sesion/${i}`); break;
    case 'pasoSig': moverPaso(1); break;
    case 'pasoAnt': moverPaso(-1); break;
    case 'empezar': if (!estado.enCurso) empezarCita(d.cita); else ir('sesion'); break;
    case 'acortar': {
      const c = agenda().find(x => x.id === d.cita);
      const ejs = estado.plan.sesiones[c.sesion].ejercicios.map(e => prescribir(e, c.semana));
      const dur = duracionEstimada(ejs);
      const ops = [20, 30, 45, 60].filter(m => m < dur);
      modal(`<h2>Acortar sesión</h2><p class="tenue">Duración completa: ~${dur} min. Elige cuánto tiempo tienes y quito accesorios y series, manteniendo lo principal.</p>
 <div class="chips">${ops.map(m => `<button class="chip" data-a="empezarCorta" data-cita="${c.id}" data-m="${m}">${m} min · ${ajustarDuracion(ejs, m).length} ejercicios</button>`).join('') || '<p>Ya es una sesión corta.</p>'}</div>`);
      break;
    }
    case 'empezarCorta': empezarCita(d.cita, Number(d.m)); break;
    case 'hacerHoy': {
      // Perdida que se hace hoy: si hoy tiene otra, se intercambian los
      // días para que el calendario siga contando lo mismo que Hoy.
      const c = agenda().find(x => x.id === d.cita);
      const deHoy = agenda().find(x => x.fecha === hoy() && esPendiente(x) && x.id !== c.id);
      const r = deHoy ? intercambiarCitas(estado, c.id, deHoy.id, { fecha: hoy() })
        : moverCitaAgenda(estado, c.id, hoy(), { fecha: hoy() });
      if (r.ok) estado.plan.agenda = r.agenda;
      guardar(); empezarCita(c.id); break;
    }
    case 'empezarIntercambiando': cerrarModal(); empezarCita(d.cita, Number(d.m) || undefined, 'intercambiar'); break;
    case 'empezarExtra': cerrarModal(); empezarCita(d.cita, Number(d.m) || undefined, 'extra'); break;
    case 'mover': moverCita(d.cita); break;
    case 'moverA': {
      cerrarModal();
      const r = moverCitaAgenda(estado, d.cita, d.f, { fecha: hoy() });
      if (!r.ok) { toast(r.mensaje); break; }
      conDeshacer(r.mensaje, () => { estado.plan.agenda = r.agenda; });
      break;
    }
    case 'intercambiarA': {
      cerrarModal();
      const r = intercambiarCitas(estado, d.cita, d.otra, { fecha: hoy() });
      if (!r.ok) { toast(r.mensaje); break; }
      conDeshacer(r.mensaje, () => { estado.plan.agenda = r.agenda; });
      break;
    }
    case 'saltarCita': {
      cerrarModal();
      const r = saltarCitaAgenda(estado, d.cita);
      if (!r.ok) { toast(r.mensaje); break; }
      conDeshacer(r.mensaje, () => { estado.plan.agenda = r.agenda; });
      break;
    }
    case 'descartarPerdida': {
      // Descartar una perdida que ya no se va a hacer (captura de
      // Daniel, 2027-01-01): visible en Hoy y en Semana, no solo
      // escondido dentro de Mover. Reutiliza saltarCitaAgenda: la
      // cita queda marcada «saltada», no se borra ni toca el
      // historial, y conDeshacer permite volver atrás; también se
      // puede reactivar en Semana.
      cerrarModal();
      const r = saltarCitaAgenda(estado, d.cita);
      if (!r.ok) { toast(r.mensaje); break; }
      conDeshacer('Sesión descartada. No contará como perdida; puedes reactivarla en Semana.', () => { estado.plan.agenda = r.agenda; });
      break;
    }
    case 'reactivarCita': {
      const r = reactivarCitaAgenda(estado, d.cita);
      if (!r.ok) { toast(r.mensaje); break; }
      conDeshacer(r.mensaje, () => { estado.plan.agenda = r.agenda; });
      break;
    }
    case 'anadirDia': anadirDia(d.f); break;
    case 'anadirSes': case 'anadirMia': {
      cerrarModal();
      conDeshacer('Sesión añadida al calendario', () => {
        const extra = { id: 'x' + Date.now(), fecha: d.f, semana: semanaDe(d.f), sesion: i, estado: 'pendiente', extra: true };
        if (d.a === 'anadirMia') {
          estado.plan.sesiones.push({ ...estado.misSesiones[i], oculta: true });
          extra.sesion = estado.plan.sesiones.length - 1;
        }
        estado.plan.agenda.push(extra);
      });
      break;
    }
    case 'adelantar': {
      // La siguiente cita pendiente de esa sesión, traída a hoy al empezar
      // (nunca queda «hecha» en el futuro consumiendo su día).
      if (estado.enCurso) { ir('sesion'); break; }
      const c = agenda().filter(x => x.sesion === i && esPendiente(x) && x.fecha >= hoy()).sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
      if (c) empezarCita(c.id);
      else iniciarSesion({ nombre: estado.plan.sesiones[i].nombre, ejercicios: estado.plan.sesiones[i].ejercicios, semana: semanaDe() });
      break;
    }
    case 'metodo': {
      const item = estado.plan.sesiones[i].ejercicios[Number(d.j)];
      modal(`<h2>Método de intensificación</h2><p class="tenue">${esc(nombreEj(item.id))}</p>
 ${Object.entries(METODOS).map(([key, m]) => `<button class="tarjeta item ${item.metodo === key ? 'activo' : ''}" data-a="ponerMetodo" data-i="${i}" data-j="${d.j}" data-m="${key}"><b>${m.nombre}</b><br><span class="tenue">${m.desc}</span></button>`).join('')}`);
      break;
    }
    case 'ponerMetodo': cerrarModal(); conDeshacer(`Método: ${METODOS[d.m].nombre}`, () => { estado.plan.sesiones[i].ejercicios[Number(d.j)].metodo = d.m; }); break;
    case 'cambiar': case 'cambiarSes': {
      const id = d.a === 'cambiar' ? estado.plan.sesiones[i].ejercicios[Number(d.j)].id : estado.enCurso.ejercicios[i].id;
      const alt = alternativas(id, estado.perfil);
      modal(`<h2>Cambiar ${esc(nombreEj(id))}</h2><p class="tenue">Ejercicios equivalentes que trabajan los mismos músculos con tu material.</p>
 ${alt.length ? `<div class="celdas">${alt.map(e => `<button class="celda" data-a="${d.a === 'cambiar' ? 'sustituir' : 'sustituirSes'}" data-i="${i}" data-j="${d.j ?? ''}" data-id="${e.id}">${iconoReal(e)}<span class="celda-t"><b>${esc(e.nombre)}</b><small>${equipoTxt(e)}${e.motivo ? ` · ⇄ ${esc(e.motivo)}` : ''}</small></span><span class="chev" aria-hidden="true">›</span></button>`).join('')}</div>`
          : '<p class="tenue">No hay alternativas con tu material.</p>'}`);
      break;
    }
    case 'sustituir': case 'sustituirSes': {
      const nuevo = porId[d.id];
      const conv = item => {
        const tipo = nuevo.tipo === 'tiempo' ? 'tiempo' : 'reps';
        if (tipo === item.tipo) return { ...item, id: d.id };
        const seg = { principiante: 30, intermedio: 45, avanzado: 60 }[estado.perfil.nivel];
        return { ...item, id: d.id, tipo, ...(tipo === 'tiempo' ? { repsMin: seg, repsMax: seg } : { repsMin: 10, repsMax: 15 }) };
      };
      cerrarModal();
      conDeshacer(`Cambiado por ${nuevo.nombre}`, () => {
        if (d.a === 'sustituir') {
          const lista = estado.plan.sesiones[i].ejercicios; lista[Number(d.j)] = conv(lista[Number(d.j)]);
        } else {
          const e = conv(estado.enCurso.ejercicios[i]);
          e.series = seriesObjetivo({ ...e, series: e.series.filter(r => !r.drop).length });
          estado.enCurso.ejercicios[i] = e;
          marcarSesionCambiada();
        }
      });
      break;
    }
    case 'hecho': marcarSerie(i, k); break;
    case 'saltarEj': {
      const nombre = nombreEj(estado.enCurso.ejercicios[i].id);
      conDeshacer(`${nombre} pasa al final`, () => {
        estado.enCurso.ejercicios.push(...estado.enCurso.ejercicios.splice(i, 1));
        marcarSesionCambiada();
      });
      break;
    }
    case 'paso': {
      // Botones − / + junto a kg y repeticiones.
      const inp = b.parentElement.querySelector('input');
      const v = Math.max(0, Math.round(((Number(inp.value) || 0) + Number(d.d)) * 2) / 2);
      inp.value = v;
      estado.enCurso.ejercicios[i].series[k][d.c] = v;
      marcarSesionCambiada();
      guardar(); break;
    }
    case 'irEj': {
      // Pone el ejercicio elegido justo antes del actual (p. ej. si la máquina está ocupada).
      const ejs = estado.enCurso.ejercicios, pos = actual();
      const [e] = ejs.splice(i, 1);
      ejs.splice(i < pos.i ? pos.i - 1 : pos.i, 0, e);
      marcarSesionCambiada();
      guardar(); render(); window.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    }
    case 'salirSesion': ir('inicio'); toast('La sesión sigue abierta. Vuelve cuando quieras desde Hoy.'); break;
    case 'verLista': ui.listaSesion = !ui.listaSesion; render(); break;
    case 'serie': {
      const e = estado.enCurso.ejercicios[i];
      if (Number(d.d) > 0) { const u = e.series.filter(r => ['normal', 'fallo'].includes(tipoSerie(r))).pop(); const pos = e.series.findIndex(r => tipoSerie(r) === 'descendente'); const fila = { objetivo: u?.objetivo ?? e.repsMax, kgSug: u?.kgSug || 0, kg: u?.kg ?? null, reps: null, hecho: false, tipo: 'normal' }; pos === -1 ? e.series.push(fila) : e.series.splice(pos, 0, fila); }
      else e.series.pop();
      marcarSesionCambiada();
      guardar(); render(); break;
    }
    case 'tipoSerie': {
      // Fase K: tocar el tipo lo rota Normal → Calentamiento → Descendente
      // → Al fallo. La descendente conserva la marca antigua `drop`.
      const e = estado.enCurso.ejercicios[i];
      const r = e?.series[Number(d.k)];
      if (r && !r.tabata) {
        const orden = ['normal', 'calentamiento', 'descendente', 'fallo'];
        r.tipo = orden[(orden.indexOf(tipoSerie(r)) + 1) % orden.length];
        if (r.tipo === 'descendente') { r.drop = true; if (r.objetivo !== 'fallo') r.objetivo = 'fallo'; }
        else { delete r.drop; if (r.objetivo === 'fallo') r.objetivo = e.repsMax; }
        marcarSesionCambiada();
        guardar(); render();
      }
      break;
    }
    case 'calentamiento': {
      // Inserta una serie de calentamiento al principio, con la mitad de la
      // carga sugerida de trabajo (sin historial, sin cifra inventada).
      const e = estado.enCurso.ejercicios[i];
      const trabajo = e.series.find(r => ['normal', 'fallo'].includes(tipoSerie(r)));
      const base = trabajo?.kgSug || 0;
      e.series.unshift({
        objetivo: e.repsMin || 8, kgSug: base ? Math.round(base * 0.5 * 2) / 2 : 0,
        kg: null, reps: null, hecho: false, tipo: 'calentamiento',
      });
      marcarSesionCambiada();
      guardar(); render(); break;
    }
    case 'pausa': {
      const s = estado.enCurso;
      if (s.pausado) { s.pausado = false; s.reanudado = Date.now(); }
      else { s.acumulado += Date.now() - s.reanudado; s.pausado = true; pararDescanso(); }
      marcarSesionCambiada();
      guardar(); render(); break;
    }
    case 'cronoSerie': empezarDescanso(Number(d.s), null, 'Serie'); break;
    case 'tabata': tabata(i, k); break;
    case 'terminar': terminar(); break;
    case 'valorar': guardarSesion(d.v); break;
    case 'descartar':
      confirmar('Se perderán las series que has registrado en esta sesión.', { titulo: '¿Descartar la sesión?', ok: 'Descartar', peligro: true })
        .then(ok => { if (ok) { estado.enCurso = null; pararDescanso(); guardar(); ir('inicio'); } });
      break;
    case 'nuevoCiclo': regenerar({ ...estado.perfil, inicio: hoy() }); render(); toast('Nuevo ciclo de 12 semanas creado'); break;
    case 'aLaCarta': ir('programa/carta'); break;
    case 'guardarCarta': {
      const { musculos, ...s } = ui.cartaPrev;
      estado.misSesiones.push(s); ui.cartaPrev = null; guardar();
      ir(`programa/mia/${estado.misSesiones.length - 1}`); toast('Guardada en Mis sesiones'); break;
    }
    case 'empezarCarta': iniciarSesion({ nombre: ui.cartaPrev.nombre, ejercicios: ui.cartaPrev.ejercicios }); ui.cartaPrev = null; break;
    case 'empezarMia': iniciarSesion({ nombre: estado.misSesiones[i].nombre, ejercicios: estado.misSesiones[i].ejercicios }); break;
    case 'borrarMia': ir('programa/mias'); conDeshacer('Sesión borrada', () => estado.misSesiones.splice(i, 1)); break;
    case 'pdfPlan': { const s = estado.plan.sesiones[i]; const sem = semanaDe(); const ejs = s.ejercicios.map(e => prescribir(e, sem)); imprimir(s.nombre, `Semana ${sem} · ${fase(sem).nombre} · ~${duracionEstimada(ejs)} min`, filasPlan(ejs)); break; }
    case 'pdfMia': { const s = estado.misSesiones[i]; imprimir(s.nombre, `Sesión a la carta · ~${duracionEstimada(s.ejercicios)} min`, filasPlan(s.ejercicios)); break; }
    case 'pdfCurso': { const s = estado.enCurso; imprimir(s.nombre, 'Sesión en curso', filasPlan(s.ejercicios.map(e => ({ ...e, series: e.series.length })))); break; }
    case 'pdfHist': pdfHist(i); break;
    case 'filtro': ui.filtro = d.m; ui.soloPropios = false; ui.soloTG = false; render(); break;
    case 'soloPropios': ui.soloPropios = !ui.soloPropios; ui.filtro = ''; ui.soloTG = false; render(); break;
    case 'soloTG': ui.soloTG = !ui.soloTG; ui.filtro = ''; ui.soloPropios = false; render(); break;
    case 'videoMaquina': ui.videoAbierto = ui.videoAbierto === d.id ? null : d.id; render(); break;
    case 'borrarEjPropio': borrarEjPropio(d.id); break;
    case 'restRec': {
      const s = estado.plan?.sesiones[Number(d.i)];
      if (s?.ejercicios[Number(d.j)]) { s.ejercicios[Number(d.j)].descanso = Number(d.d); guardar(); render(); }
      break;
    }
    // ---- Novedades: logros, informe, fotos, menú, escáner y RGPD ----
    case 'informeSemana':
      ui.informeOffset = Math.max(-52, Math.min(52, (ui.informeOffset || 0) + Number(d.d)));
      render();
      break;
    case 'copiarInforme': copiarTexto(textoInforme(informeSemanal(estado, { fecha: fechaInforme() }))); break;
    case 'descargarInforme':
      descargarTexto(`dantal-informe-${hoy()}.txt`, textoInforme(informeSemanal(estado, { fecha: fechaInforme() })));
      break;
    case 'informeNutriMover':
    case 'informeNutriSemana': {
      if (d.m === undefined) {
        const lim = ui.informeNutriPeriodo === 'mensual' ? 24 : 365;
        ui.informeNutriOffset = Math.max(-lim, Math.min(lim, (ui.informeNutriOffset || 0) + Number(d.d)));
      }
      render();
      break;
    }
    case 'informeNutriPeriodo':
      ui.informeNutriPeriodo = PERIODOS_INFORME_NUTRI.some(([k]) => k === d.m) ? d.m : 'semanal';
      ui.informeNutriOffset = 0;
      if (ui.informeNutriPeriodo === 'personalizado' && !ui.informeNutriDesde) {
        ui.informeNutriDesde = hoy(); ui.informeNutriHasta = hoy();
      }
      render();
      break;
    case 'copiarInformeNutri': copiarTexto(textoInformeNutricional(informeNutriActual(), metasNutricion() || {})); break;
    case 'descargarInformeNutri':
      descargarTexto(`dantal-informe-nutricion-${hoy()}.txt`, textoInformeNutricional(informeNutriActual(), metasNutricion() || {}));
      break;
    case 'fotoProgresoQuitar': {
      const f = estado.progresoFotos || {};
      if (f[d.id]) { delete f[d.id]; guardar(); render(); toast('Foto borrada de este dispositivo'); }
      break;
    }
    case 'historialVerMas': ui.historialVisibles += PASO_VER_MAS.historial; render(); break;
    case 'fotosVerMas': ui.fotosVisibles += PASO_VER_MAS.fotos; render(); break;
    case 'metaQuitar': estado.metaCorporal = null; guardar(); render(); toast('Meta corporal eliminada'); break;
    case 'menuGenerar': {
      const metasMenu = metasNutricion();
      if (!metasMenu) { toast(`Completa tu perfil para generar el menú: falta ${datosNutricionFaltantes().join(', ') || 'datos del perfil'}.`); break; }
      const pref = preferenciasMenu();
      ui.menuSemilla = (ui.menuSemilla || 0) + 1;
      estado.menu = generarMenu({
        kcal: Math.round(metasMenu.kcal),
        objetivo: estado.nutricion?.objetivo || 'mantener',
        semilla: ui.menuSemilla, favoritas: pref.favoritas, excluidas: pref.excluidas,
      });
      guardar(); render(); toast('Menú y lista de la compra actualizados');
      break;
    }
    case 'menuGuardar': {
      const menuGuardado = menuActual();
      if (!menuGuardado) { toast('Completa tu perfil antes de guardar un menú.'); break; }
      estado.menu = menuGuardado;
      guardar(); toast('Menú guardado en tu dispositivo');
      break;
    }
    case 'menuPreferencias': ui.prefVisibles = PASO_VER_MAS.recetas; menuPreferencias(); break;
    case 'prefVerMas': {
      ui.prefVisibles += PASO_VER_MAS.recetas;
      const cont = $('#listaPreferencias');
      if (cont) cont.innerHTML = listaPreferenciasHTML();
      break;
    }
    case 'menuCambiarVerMas': {
      ui.menuCambiarVisibles += PASO_VER_MAS.recetas;
      const cont = $('#listaMenuCambiar');
      const ctx = ui.menuCambiarCtx || {};
      if (cont && ctx.comida) cont.innerHTML = listaMenuCambiarHTML(ctx.dia, ctx.comida);
      break;
    }
    case 'prefReceta': {
      const pref = estado.menuPreferencias || (estado.menuPreferencias = { favoritas: [], excluidas: [] });
      const clave = d.tipo === 'favorita' ? 'favoritas' : 'excluidas';
      const otra = d.tipo === 'favorita' ? 'excluidas' : 'favoritas';
      const lista = pref[clave] || (pref[clave] = []);
      const i = lista.indexOf(d.id);
      if (i >= 0) lista.splice(i, 1);
      else {
        lista.push(d.id);
        const listaOtra = pref[otra] || (pref[otra] = []);
        const j = listaOtra.indexOf(d.id);
        if (j >= 0) listaOtra.splice(j, 1);
      }
      guardar(); menuPreferencias(); break;
    }
    case 'prefCerrar': cerrarModal(); render(); break;
    case 'menuCambiar': menuCambiar(Number(d.dia), d.comida); break;
    case 'menuElegirReceta': {
      const receta = RECETAS.find(r => r.id === d.id);
      const dia = estado.menu?.[Number(d.dia)];
      if (!receta || !dia) break;
      const kcal = objetivoKcalComida(Number(d.dia), d.comida) ?? resumenReceta(receta).total.kcal;
      dia.comidas[d.comida] = { ...comidaConReceta(receta, kcal), personalizada: true };
      estado.menu[Number(d.dia)] = recalcularDia(dia);
      cerrarModal(); guardar(); render(); toast(`${receta.nombre} puesta en tu menú`);
      break;
    }
    case 'menuEditar': menuEditar(Number(d.dia), d.comida); break;
    case 'menuEscalar': {
      const form = $('#formMenuGramos');
      if (!form) break;
      const base = estado.menu?.[Number(d.dia)]?.comidas?.[d.comida]?.ingredientes || [];
      const factor = Number(d.factor) || 1;
      base.forEach((ing, i) => {
        const inp = form.querySelector(`[name="g${i}"]`);
        if (inp) inp.value = Math.max(1, Math.round((Number(ing.gramos) || 0) * factor));
      });
      break;
    }
    case 'menuQuitar': {
      const dia = estado.menu?.[Number(d.dia)];
      if (!dia?.comidas?.[d.comida]) break;
      const si = await confirmar(`¿Quitar ${COMIDAS[d.comida].nombre.toLowerCase()} de ${DIAS[Number(d.dia)]}? Podrás elegir otra receta cuando quieras.`,
        { titulo: '¿Quitar esta comida?', ok: 'Quitar' });
      if (!si) break;
      dia.comidas[d.comida] = null;
      estado.menu[Number(d.dia)] = recalcularDia(dia);
      guardar(); render(); toast('Comida quitada del menú');
      break;
    }
    case 'menuAnadir': {
      const comida = menuActual()?.[Number(d.dia)]?.comidas?.[d.comida];
      const receta = comida?.receta;
      if (!receta) { toast('No hay receta para ese día.'); break; }
      anadirEntrada(d.comida, {
        tipo: 'receta', id: receta.id, nombre: receta.nombre, racion: 1,
        ingredientes: (comida.ingredientes || []).map(i => ({ id: i.id, gramos: Number(i.gramos) || 0 })),
      });
      toast(`${receta.nombre} añadida a tu diario`);
      break;
    }
    case 'copiarCompra': {
      const menuCompra = menuActual();
      if (!menuCompra) { toast('Sin menú todavía: completa tu perfil para generarlo.'); break; }
      copiarTexto(textoListaCompra(listaCompra(menuCompra))); break;
    }
    case 'descargarCompra': {
      const menuCompra = menuActual();
      if (!menuCompra) { toast('Sin menú todavía: completa tu perfil para generarlo.'); break; }
      descargarTexto(`dantal-compra-${hoy()}.txt`, textoListaCompra(listaCompra(menuCompra)));
      break;
    }
    case 'copiarCompraPlan': copiarTexto(ui.compraTexto || ''); break;
    case 'descargarCompraPlan':
      descargarTexto(`dantal-compra-plan-${hoy()}.txt`, ui.compraTexto || '');
      break;
    case 'compraReiniciar':
      estado.compraMarcados = {};
      guardar(); render(); toast('Marcas de la compra quitadas');
      break;
    case 'escanear': {
      const codigo = await escanearCodigo();
      if (!codigo) { toast('No se ha leído ningún código. Puedes escribirlo abajo a mano.', { ms: 6000 }); break; }
      toast('Código leído. Buscando el producto…');
      avisarEscaneo(await buscarCodigoEscaneado(codigo));
      render();
      break;
    }
    case 'usarHistorial': {
      const codigo = String(d.codigo || '').trim();
      if (!codigo) break;
      avisarEscaneo(await buscarCodigoEscaneado(codigo, { soloCache: true }));
      render();
      break;
    }
    case 'elegirCandidatoEscaneo': {
      const candidato = ui.escanerCandidatos[Number(d.i)];
      if (!candidato) break;
      seleccionarCandidatoEscaneo(candidato);
      render();
      toast(candidato.tipo === 'suplemento' ? 'Suplemento seleccionado. Confirma la toma.'
        : 'Alimento seleccionado. Confirma la cantidad.');
      break;
    }
    case 'verFichaSuplementoEscaneo':
      if (ui.escanerSuplemento) abrirFichaSuplemento(ui.escanerSuplemento.id);
      break;
    case 'suplementoManualDesdeEscaneo':
      abrirFormSuplemento(null, 'normal', { ean: ui.escanerCodigo || null });
      break;
    case 'limpiarEscaneo':
      ui.escanerCodigo = null;
      ui.escanerIdentidad = null;
      ui.escanerCandidatos = [];
      ui.escanerSuplemento = null;
      ui.escanerResultado = null;
      ui.escanerNuevo = false;
      ui.escanerManual = null;
      render();
      break;
    case 'limpiarHistorialEscaner':
      limpiarHistorialEscaner();
      render();
      toast('Historial borrado. Tus productos a mano se han conservado.');
      break;
    case 'productoManualNuevo':
      ui.escanerNuevo = true;
      ui.escanerManual = ui.escanerResultado
        ? { ...ui.escanerResultado, codigo: ui.escanerResultado.codigo || ui.escanerResultado.ean || ui.escanerCodigo || '' }
        : { porcion: 100, codigo: ui.escanerCodigo || '' };
      render();
      break;
    case 'editarEscaneado':
      ui.escanerNuevo = true;
      ui.escanerManual = { ...(ui.escanerResultado || {}),
        codigo: ui.escanerResultado?.codigo || ui.escanerResultado?.ean || ui.escanerCodigo || '',
        porcion: ui.escanerResultado?.porcion || 100 };
      render();
      break;
    case 'cancelarProductoManual':
      ui.escanerNuevo = false;
      ui.escanerManual = null;
      render();
      break;
    case 'aniadirEscaneado': {
      const r = ui.escanerResultado;
      // Un código de suplemento nunca debe llegar aquí: se registra con su
      // propia entrada y snapshot desde #formTomaEscaneo.
      if (!r || ui.escanerSuplemento || ui.escanerCandidatos?.length) break;
      const gramos = Math.max(1, Math.round(Number($('#scanGramos')?.value) || r.porcion || 100));
      anadirEntrada(ui.escanerComida || 'comida', {
        tipoEntrada: 'alimento',
        id: `scan-${r.codigo}`, nombre: r.nombre, gramos,
        ean: r.codigo || '', marca: r.marca || '', origen: r.fuente || '',
        macros100: macros100De(r),
        micros100: { ...(r.micros100 || {}) },
      });
      ui.escanerResultado = null;
      ui.escanerSuplemento = null;
      ui.escanerCandidatos = [];
      ui.escanerIdentidad = null;
      ui.escanerCodigo = null;
      ir('nutricion');
      toast('Alimento añadido a tu diario. Revisa las cantidades.');
      break;
    }
    case 'consentirGuardar': {
      const finalidades = [];
      if (document.getElementById('rgpdSync')?.checked) finalidades.push('sincronizacion');
      if (document.getElementById('rgpdIA')?.checked) finalidades.push('analitica_ia');
      if (document.getElementById('rgpdGoogleHealth')?.checked) finalidades.push('google_health');
      estado.rgpd = registrarConsentimiento(true, { finalidades });
      guardar(); render();
      toast(finalidades.length ? 'Gracias. Consentimiento registrado.' : 'Solo se usarán los datos esenciales.');
      break;
    }
    case 'borrarCuenta':
      modal(`<h2>Borrar mi cuenta</h2>
 <p class="tenue">Esto borrará tu cuenta y todos tus datos en la nube. Escribe <b>BORRAR</b> para confirmar.</p>
 <form id="formBorrarCuenta"><label class="campo">Confirmación<input type="text" name="conf" autocomplete="off" required></label>
 <div class="botones"><button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
 <button class="btn rojo" type="submit">Borrar definitivamente</button></div></form>`);
      setTimeout(() => $('#formBorrarCuenta input')?.focus(), 50);
      break;
    case 'reorganizar': {
      if (!estado.plan?.agenda) break;
      const r = reorganizarSemana(estado);
      if (!r.cambios?.length) { toast(r.mensaje || 'No hay sesiones que reorganizar esta semana.'); break; }
      const si = await confirmar(`${r.mensaje} ¿Aplico los cambios?`, { titulo: 'Reorganizar la semana', ok: 'Reorganizar' });
      if (si) conDeshacer('Semana reorganizada', () => { estado.plan.agenda = r.agenda; });
      break;
    }
    case 'contenidoNuevo': ui.contenidoEdit = null; render(); break;
    case 'contenidoEditar':
      ui.contenidoEdit = (ui.contenidos || []).find(c => c.id === d.id) || null;
      render();
      break;
    case 'contenidosRecargar':
      await cargarContenidos(); render(); toast('Contenidos actualizados');
      break;
    case 'contenidoQuitar': {
      const si = await confirmar('¿Borrar este aviso para todas las cuentas?', { titulo: 'Borrar contenido', ok: 'Borrar', peligro: true });
      if (!si) break;
      try {
        await borrarContenidoNube(d.id);
        await cargarContenidos();
        if (ui.contenidoEdit?.id === d.id) ui.contenidoEdit = null;
        render(); toast('Contenido borrado');
      } catch (e) { toast(`No he podido borrarlo: ${e.message}`); }
      break;
    }
    // ---- Panel de administración ----
    case 'adminNuevo': ui.adminEdit = null; render(); break;
    case 'adminEditar': ui.adminEdit = { tipo: d.tipo, id: d.id }; render(); break;
    case 'catalogosRecargar':
      await cargarCatalogos(); render(); toast('Catálogos actualizados');
      break;
    case 'adminQuitar': {
      const si = await confirmar('¿Borrar este elemento del catálogo para todas las cuentas?', { titulo: 'Borrar del catálogo', ok: 'Borrar', peligro: true });
      if (!si) break;
      try {
        await borrarCatalogoNube(d.tipo, d.id);
        if (ui.adminEdit?.tipo === d.tipo && ui.adminEdit?.id === d.id) ui.adminEdit = null;
        await cargarCatalogos(); render(); toast('Elemento borrado');
      } catch (e) { toast(`No he podido borrarlo: ${e.message}`, { ms: 7000 }); }
      break;
    }
    case 'adminRutinaAnadir': {
      const form = $('#formAdminRutina');
      if (!form) break;
      const q = n => form.querySelector(`[name="${n}"]`)?.value;
      const id = String(q('ejId') || '');
      if (!id || !porId[id]) { toast('Elige un ejercicio de la lista.'); break; }
      const fila = document.createElement('div');
      fila.innerHTML = filaRutinaEj({ id, series: Number(q('series')) || 3, reps: String(q('reps') || '10'), descanso: Number(q('descanso')) || 90 });
      $('#rutinaEjercicios')?.appendChild(fila.firstElementChild);
      break;
    }
    case 'adminRutinaQuitar': b.closest('.rutina-ej')?.remove(); break;
    case 'rutinaCopiar': rutinaCopiar(d.id); break;
    case 'adminUsuarioEditar': modalUsuarioAdmin(d.id); break;
    case 'adminUsuarioBorrar': {
      const p = (perfilesNube || []).find(x => x.id === d.id);
      if (!p || p.admin) break;
      cerrarModal();
      const si = await confirmar(`Se borrará la cuenta de «${p.nombre}» y todos sus datos en la nube. No se puede deshacer.`, { titulo: 'Borrar cuenta', ok: 'Borrar definitivamente', peligro: true });
      if (!si) break;
      try {
        await borrarUsuarioAdminNube(d.id);
        toast('Cuenta borrada');
        await cargarPerfilesNube(true); render();
      } catch (e) { toast(`No he podido borrarla: ${e.message}`, { ms: 7000 }); }
      break;
    }
    // ---- Nutrición: diario, alimentos, recetas y agua ----
    case 'cerrarUltimaEntrada': ui.ultimaEntrada = null; render(); break;
    case 'nutriDia': ui.diaNutri = sumarDias(diaNutri(), Number(d.d)); render(); break;
    case 'anadirComida': anadirComidaHoja(d.comida); break;
    case 'registroComidaDirecto': {
      ui.diaNutri = hoy();
      if (ruta() !== 'nutricion') ir('nutricion');
      anadirComidaHoja(comidaSugerida());
      break;
    }
    case 'habitual': {
      const h = (ui.habituales?.[d.comida] || [])[Number(d.i)];
      if (!h) break;
      cerrarModal();
      anadirEntrada(h.comida, JSON.parse(JSON.stringify(h.plantilla)));
      toast(`${h.nombre} añadido a ${COMIDAS[h.comida].nombre.toLowerCase()}`);
      break;
    }
    case 'copiarAyerComida': case 'copiarAyerDia': {
      const fecha = diaNutri();
      const ayer = sumarDias(fecha, -1);
      const copia = d.a === 'copiarAyerComida'
        ? entradasParaCopiar(estado.comidas, ayer, d.comida)
        : entradasParaCopiar(estado.comidas, ayer);
      const n = Object.values(copia).reduce((t, l) => t + l.length, 0);
      if (!n) { toast('Ayer no hay nada que copiar'); break; }
      const yaHay = Object.values(comidasDia(fecha)).some(l => Array.isArray(l) && l.length);
      const aplicar = () => {
        cerrarModal();
        for (const [c, lista] of Object.entries(copia)) {
          const dia = (estado.comidas[fecha] = estado.comidas[fecha] || {});
          dia[c] = [...(dia[c] || []), ...lista];
        }
        guardarComidas();
        toast(d.a === 'copiarAyerComida' ? `${COMIDAS[d.comida].nombre} de ayer copiado` : 'Día de ayer copiado');
      };
      if (yaHay) confirmar(`Se añadirán ${n} registros de ayer a lo que ya tienes en este día. No se borra nada.`,
        { titulo: '¿Copiar de ayer?', ok: 'Copiar' }).then(ok => { if (ok) aplicar(); });
      else aplicar();
      break;
    }
    case 'addAlimento': elegirAlimento(d.comida); break;
    case 'addReceta': elegirReceta(d.comida); break;
    case 'recetaModalVerMas': {
      ui.recetaModalVisibles += PASO_VER_MAS.recetas;
      const cont = $('#listaElegirReceta');
      if (cont) cont.innerHTML = listaElegirRecetaHTML();
      break;
    }
    case 'fotoComidaAbrir': abrirFotoComida({ comida: d.comida || '', fecha: diaNutri() }); break;
    case 'ponerAlimento': cantidadAlimento(d.id); break;
    case 'recetaAnadirIngrediente': volcarBorradorReceta(); elegirAlimento(null, 'receta'); break;
    case 'ponerIngredienteReceta': ponerIngredienteReceta(d.id); break;
    case 'recetaQuitarIngrediente': {
      const borrador = volcarBorradorReceta();
      if (borrador) {
        borrador.ingredientes = (borrador.ingredientes || [])
          .filter((_, idx) => idx !== Number(d.i));
        ui.recetaBorrador = borrador;
      }
      render();
      break;
    }
    case 'recetaCancelar': ui.recetaBorrador = null; break;
    case 'chipCantidad': { const inp = $('#formAlimento input[name="gramos"]'); if (inp) { inp.value = d.g; inp.dispatchEvent(new Event('input', { bubbles: true })); } break; }
    case 'ponerReceta': {
      const r = recetaPorId(d.id);
      if (!r) break;
      cerrarModal();
      const entrada = crearEntradaReceta(r, { racion: Math.max(0.25, Number(d.raciones) || racionesElegidas(r)) });
      if (!entrada) break;
      anadirEntrada(ui.comidaSel, entrada);
      toast(`${r.nombre} añadida`);
      break;
    }
    case 'recetaA': {
      const r = recetaPorId(d.receta);
      if (!r) break;
      const entrada = crearEntradaReceta(r, { racion: Math.max(0.25, Number(d.raciones) || racionesElegidas(r)) });
      if (!entrada) break;
      anadirEntrada(d.comida, entrada);
      toast(`${r.nombre} añadida a ${COMIDAS[d.comida].nombre}`);
      break;
    }
    case 'quitarComida': quitarEntrada(d.comida, Number(d.i)); break;
    case 'moverComida': {
      const entrada = (estado.comidas[diaNutri()]?.[d.comida] || [])[Number(d.i)];
      if (!entrada) break;
      modal(`<h2>Mover a otra comida</h2>
 <form id="formMoverComida" data-comida="${d.comida}" data-i="${d.i}">
 <label class="campo">Comida
 <select name="comida" aria-label="Nueva comida">
 ${Object.entries(COMIDAS).map(([k, c]) => `<option value="${k}" ${k === d.comida ? 'selected' : ''}>${c.nombre}</option>`).join('')}
 </select>
 </label>
 <div class="botones">
 <button class="btn sec" type="button" data-a="cerrar">Cancelar</button>
 <button class="btn" type="submit">Mover alimento</button>
 </div>
 </form>`);
      setTimeout(() => $('#formMoverComida select')?.focus(), 50);
      break;
    }
    case 'editCantidad': {
      const entrada = (estado.comidas[diaNutri()]?.[d.comida] || [])[Number(d.i)];
      if (!entrada) break;
      if (esSuplemento(entrada)) {
        modal(`<h2>Cambiar toma de suplemento</h2><p class="tenue">${esc(entrada.nombre || entrada.suplementoId)} · snapshot de la toma guardada</p>
 <form id="formCantidadSuplemento" data-comida="${d.comida}" data-i="${d.i}">
 <label class="campo">Cantidad consumida<input type="number" name="cantidad" step="any" min="0" value="${entrada.cantidadConsumida ?? ''}" required></label>
 <label class="campo">Unidad<select name="unidad">
 ${['g', 'mg', 'µg', 'kg', 'ml', 'cápsula', 'comprimido', 'cucharada', 'ración'].map(u => `<option value="${u}" ${u === entrada.unidad ? 'selected' : ''}>${u}</option>`).join('')}
 </select></label>
 <button class="btn" type="submit">Guardar</button>
 </form>`);
        break;
      }
      const esReceta = entrada.tipo === 'receta';
      const rec = esReceta ? RECETAS.find(r => r.id === entrada.id) : null;
      const al = esReceta ? null : alimentoPorId(entrada.id);
      modal(`<h2>Cambiar cantidad</h2><p class="tenue">${esc((esReceta ? rec?.nombre : al?.nombre) || entrada.id)}</p>
 <form id="formCantidad" data-comida="${d.comida}" data-i="${d.i}">
 ${esReceta
            ? `<label class="campo">Raciones<input type="number" name="racion" inputmode="decimal" step="0.25" min="0.25" value="${entrada.racion || 1}" required></label>`
            : `<label class="campo">Gramos<input type="number" name="gramos" inputmode="numeric" step="1" min="1" value="${entrada.gramos}" required></label>`}
 <button class="btn" type="submit">Guardar</button>
 </form>`);
      setTimeout(() => $('#formCantidad input')?.focus(), 50);
      break;
    }
    case 'nutriFiltro': ui.nutriFiltro = d.m; ui.alimentosVisibles = PASO_VER_MAS.alimentos; refrescarListaAlimentos(); document.querySelectorAll('#modal .chip[data-a="nutriFiltro"]').forEach(c => c.classList.toggle('on', (c.dataset.m || '') === (ui.nutriFiltro || ''))); break;
    case 'nutriCat': ui.nutriCat = d.m; ui.alimentosVisibles = PASO_VER_MAS.alimentos; refrescarListaAlimentos(); break;
    case 'alimentosVerMas': ui.alimentosVisibles += PASO_VER_MAS.alimentos; refrescarListaAlimentos(); break;
    case 'vaso': estado.agua[diaNutri()] = Number(d.n); guardar(); render(); break;
    case 'aguaMas': estado.agua[diaNutri()] = vasosDia() + 1; guardar(); render(); break;
    case 'aguaMenos': estado.agua[diaNutri()] = Math.max(0, vasosDia() - 1); guardar(); render(); break;
    // ---- Acceso y seguridad ----
    case 'bloquearUsuario': ir('usuarios'); break;
    case 'recMetodo': ui.recMetodo = d.m; render(); break;
    case 'recVolver': ui.recMetodo = null; recuperacionProc.ok = false; recuperacionProc.codigo = null; render(); break;
    case 'enviarCodigo': enviarCodigo(); break;
    case 'verClave': {
      const inp = document.querySelector(`#${b.closest('form')?.id || 'vista'} input[name="${d.f}"]`) || b.parentElement.querySelector('input');
      if (inp) { inp.type = inp.type === 'password' ? 'text' : 'password'; b.innerHTML = inp.type === 'password' ? ICO_OJO : ICO_OJO_OFF; }
      break;
    }
    case 'bloquearAhora': await cerrarNubeDelDispositivo(); desbloqueado = false; ui.recMetodo = null; recuperacionProc.ok = false; recuperacionProc.usuario = null; ir('login'); toast('App bloqueada'); break;
    case 'cambiarClaveBtn': modalCambiarClave(); break;
    case 'cambiarPreguntaBtn': modalCambiarPregunta(); break;
    case 'verMaestro': ui.verMaestro = !ui.verMaestro; render(); break;
    case 'copiarMaestro':
      navigator.clipboard?.writeText(estado.seguridad?.maestro || '')
        .then(() => toast('Código copiado'), () => toast('No he podido copiarlo. Anótalo a mano.'));
      break;
    case 'desactivarSeg':
      confirmar('La app se abrirá sin pedir contraseña. Podrás volver a activarla cuando quieras.', { titulo: '¿Desactivar el bloqueo?', ok: 'Desactivar', peligro: true })
        .then(ok => { if (ok) { estado.seguridad = null; desbloqueado = true; ui.verMaestro = false; guardar(); render(); toast('Bloqueo desactivado'); } });
      break;
    case 'borrarHist':
      if (ruta().startsWith('historial/')) ir('seguimiento/historial');
      conDeshacer('Sesión borrada del historial', () => {
        estado.historial.splice(i, 1);
        agenda().forEach(c => { if (c.hist === i) { c.estado = 'pendiente'; delete c.hist; } else if (c.hist > i) c.hist--; });
      });
      break;
    case 'exportar': descargar(JSON.stringify(estado, null, 2), 'application/json', 'json'); toast('Copia descargada'); break;
    case 'csv': toast('Historial descargado en CSV'); descargar('﻿' + historialCSV(estado.historial), 'text/csv', 'csv'); break;
    case 'borrarTodo':
      confirmar(`Se borrarán el perfil, el programa y todo el historial de ${usuarioActual().nombre}. Los demás usuarios no se tocan. No se puede deshacer.`, { titulo: '¿Borrar sus datos?', ok: 'Borrar', peligro: true })
        .then(ok => {
          if (!ok) return;
          // Se limpian también las claves técnicas de sincronización de esta
          // cuenta (base común, conflicto y respaldo) junto con sus datos.
          const uidBorrar = usuarioNube()?.id;
          if (uidBorrar) {
            limpiarBaseNube(uidBorrar);
            limpiarConflictoNube(uidBorrar);
            try { localStorage.removeItem(CLAVE_NUBE_RESPALDO(uidBorrar)); } catch { /* da igual */ }
          }
          borrarDanadoDe(usuarios.activo);
          estado = vacio(); guardar(estado, usuarios.activo, { forzar: true }); ir('bienvenida');
        });
      break;
    case 'descMas': temporizador.fin += 15000; temporizador.total += 15; tic(); break;
    case 'descMenos': temporizador.fin -= 15000; tic(); break;
    case 'descSaltar': pararDescanso(); break;
    case 'descMinimizar': minimizarDescanso(); break;
    case 'descAmpliar': ampliarDescanso(); break;
    case 'menuUsuarios': menuUsuarios(); break;
    case 'usarUsuario': cambiarUsuario(d.id); break;
    case 'borrarUsuario': borrarUsuario(d.id); break;
    case 'exportarTodos': exportarTodos(); break;
    case 'exportarUsuario': {
      if (d.id === usuarios.activo) guardar();
      const u = usuarios.lista.find(x => x.id === d.id);
      descargar(JSON.stringify(cargar(d.id), null, 2), 'application/json', `${u.nombre.replace(/[^\wáéíóúñ-]+/gi, '_')}.json`);
      toast(`Datos de ${u.nombre} descargados`); break;
    }
    // ---- Personas de prueba ----
    case 'betaGenerar': case 'betaGenerarCustom': {
      const dias = d.a === 'betaGenerarCustom' ? Math.floor(Number($('[data-a=betaDiasCustom]')?.value) || 0) : Number(d.d);
      if (d.a === 'betaGenerarCustom' && dias < 1) { toast('Escribe cuántos días quieres'); break; }
      if (modoNube()) {
        try {
          const r = await generarCodigoBetaNube({ dias: Math.max(0, dias), caducaDias: 30 });
          const codigo = String(r?.codigo || '');
          if (!codigo) { toast('No se ha podido generar el código.'); break; }
          ui.codigoBetaUnaVez = { codigo, dias: Math.max(0, dias), etiqueta: r?.etiqueta || etiquetaDuracion(dias), caducaEn: r?.caducaEn || '' };
          render();
          navigator.clipboard?.writeText(codigo).catch(() => {});
          toast('Código generado. Cópialo ahora: solo se muestra una vez.', { ms: 7000 });
        } catch (e) { toast(traducirErrorNube(e.message)); }
        break;
      }
      toast('Genera el código desde tu cuenta en la nube: los códigos locales están retirados.');
      break;
    }
    case 'betaCopiar':
      navigator.clipboard?.writeText(d.codigo)
        .then(() => toast('Código copiado'), () => toast('No he podido copiarlo. Cópialo a mano.'));
      break;
    case 'betaCopiarUnaVez':
      if (ui.codigoBetaUnaVez?.codigo) {
        navigator.clipboard?.writeText(ui.codigoBetaUnaVez.codigo)
          .then(() => toast('Código copiado'), () => toast('No he podido copiarlo. Cópialo a mano.'));
      }
      break;
    case 'betaOcultarUnaVez':
      ui.codigoBetaUnaVez = null;
      render();
      break;
    case 'betaBorrar':
      estado.beta = estado.beta || { codigos: [] };
      estado.beta.codigos = estado.beta.codigos.filter(c => c.codigo !== d.codigo);
      guardar(); render(); toast('Código borrado');
      break;
    case 'betaRecargar': cargarPerfilesNube(true); break;
    case 'registroEstadoRecargar': cargarEstadoRegistroNube(true); break;
    case 'registroNormalToggle': {
      if (!soyDueno()) { toast('Solo el propietario puede cambiar esto.'); break; }
      const abierto = d.abierto === '1' || d.abierto === 'true';
      try {
        await actualizarConfigRegistroNube(abierto);
        await cargarEstadoRegistroNube(true);
        toast(abierto ? 'Registro normal abierto' : 'Registro normal cerrado');
      } catch (e) { toast(traducirErrorNube(e.message)); }
      break;
    }
    case 'betaCuenta': modalBetaCuenta(d.id); break;
    case 'betaNubeDar': fijarBetaNube(d.id, Number(d.d)); break;
    case 'betaNubeDarCustom': {
      const inp = $('#modal [name=betaNubeDias]');
      const dias = Math.floor(Number(inp?.value) || 0);
      if (dias < 1) { toast('Escribe cuántos días quieres'); break; }
      fijarBetaNube(d.id, dias);
      break;
    }
    case 'betaNubeQuitar': quitarBetaNube(d.id); break;
    case 'syncNube': {
      toast('Sincronizando…');
      sincronizarDatosNube().then(r => {
        restaurarChatCoach();
        if (r === 'bajado') { render(); toast('Datos actualizados desde la nube'); }
        else if (r === 'subido') toast('Copia subida a la nube');
        else if (r === 'igual') toast('Todo al día');
        else if (r === 'conflicto') { render(); toast('Conflicto entre este dispositivo y la nube: elige qué conservar en «Tus datos». Nada se ha sobrescrito.', { ms: 9000 }); }
        else if (r === 'otra-cuenta') toast('La sesión de la nube no coincide con esta cuenta. Vuelve a entrar.');
        else toast(navigator.onLine === false
          ? 'Sin conexión. Los datos siguen guardados en este dispositivo.'
          : 'No he podido sincronizar. Revisa tu conexión.');
      });
      break;
    }
    case 'conflictoLocal':
    case 'conflictoRemoto': {
      const modoConf = d.a === 'conflictoLocal' ? 'local' : 'remoto';
      const si = await confirmar(
        modoConf === 'local'
          ? 'Se subirán los datos de ESTE dispositivo a tu cuenta. Antes se guarda una copia de la versión de la nube como respaldo. ¿Continuar?'
          : 'Se reemplazarán los datos de este dispositivo por los de la nube. Antes se guarda una copia de estos datos como respaldo. ¿Continuar?',
        { titulo: 'Resolver conflicto', ok: modoConf === 'local' ? 'Quedarme con este dispositivo' : 'Traer los de la nube', peligro: true });
      if (!si) break;
      toast('Resolviendo el conflicto…');
      resolverConflictoNube(modoConf).then(r => {
        restaurarChatCoach();
        render();
        if (r === 'subido') toast('Conflicto resuelto: se conserva este dispositivo');
        else if (r === 'bajado') toast('Conflicto resuelto: aplicados los datos de la nube');
        else if (r === 'cambio-remoto') toast('La nube cambió después del aviso: el conflicto se ha actualizado. Revísalo de nuevo; no se ha descartado nada.', { ms: 9000 });
        else if (r === 'sin-conflicto') toast('Ya no hay ningún conflicto pendiente');
        else if (r === 'sin-consentimiento') toast('Para subir la copia de este dispositivo hace falta aceptar la sincronización en Perfil. El conflicto sigue pendiente; nada se ha sobrescrito.', { ms: 9000 });
        else if (r === 'error-aplicar') toast(`La copia elegida no se ha podido guardar en este dispositivo. ${ultimoErrorConflicto} El aviso sigue en «Tus datos» para reintentarlo.`, { ms: 9000 });
        else toast(`No se ha podido resolver el conflicto. ${ultimoErrorConflicto || 'Revisa tu conexión e inténtalo de nuevo.'} Nada se ha sobrescrito y el aviso sigue en «Tus datos».`, { ms: 9000 });
      }).catch(e => {
        render();
        toast(`No se ha podido resolver el conflicto. ${traducirErrorNube(e?.message)} Nada se ha sobrescrito y el aviso sigue en «Tus datos».`, { ms: 9000 });
      });
      break;
    }
    case 'betaSalir': await cerrarNubeDelDispositivo(); desbloqueado = false; ir('login'); break;
    case 'cerrarSesion':
      confirmar('Se cerrará tu sesión en este dispositivo. Tus datos de entrenamiento se quedan guardados aquí.', { titulo: '¿Cerrar sesión?', ok: 'Cerrar sesión', peligro: true })
        .then(async ok => { if (!ok) return; await cerrarNubeDelDispositivo(); desbloqueado = false; ir('login'); toast('Sesión cerrada'); });
      break;
    // ---- Ideas e incidencias ----
    case 'incFiltro': ui.incFiltro = d.f; render(); break;
    case 'incFiltroMios': ui.incFiltroMios = d.f; ui.incVerMios = 10; ui.incMensajesAbierto = true; render(); break;
    case 'incVerMasMios': ui.incVerMios = (ui.incVerMios || 10) + 10; ui.incMensajesAbierto = true; render(); break;
    case 'incBorrarMio': borrarMiMensaje(d.id); break;
    case 'incLeida': conDeshacerInc('Marcada como leída', () => cambiarEstadoInc(d.id, 'leida')); break;
    case 'incSolucionado': conDeshacerInc('Marcado como solucionado', () => cambiarEstadoInc(d.id, 'resuelta')); break;
    case 'incArchivar': conDeshacerInc('Archivada', () => cambiarEstadoInc(d.id, 'archivada')); break;
    case 'incTodasLeidas':
      conDeshacerInc('Todo marcado como leído', () => { const inc = cargarIncidencias(); inc.items.forEach(i => { if (i.estado === 'nueva') i.estado = 'leida'; }); guardarIncidencias(inc); });
      break;
    case 'incBorrar': borrarIncidencia(d.id); break;
    case 'incBorrarArchivadas':
      confirmar('Se borrarán las ideas y los problemas que hayas archivado. No se puede deshacer.', { titulo: '¿Borrar las archivadas?', ok: 'Borrar', peligro: true })
        .then(ok => { if (ok) conDeshacerInc('Archivadas borradas', () => { const inc = cargarIncidencias(); inc.items = inc.items.filter(i => i.estado !== 'archivada'); guardarIncidencias(inc); }); });
      break;
    case 'incExportar': {
      const inc = cargarIncidencias();
      descargar(JSON.stringify({ app: 'DanTal', tipo: 'incidencias', exportado: new Date().toISOString(), ...inc }, null, 2), 'application/json', 'incidencias');
      toast('Ideas e incidencias descargadas'); break;
    }
    case 'incCopiar': {
      const item = cargarIncidencias().items.find(i => i.id === d.id);
      navigator.clipboard?.writeText(textoIncidencia(item || {})).then(() => toast('Copiado'), () => toast('No he podido copiarlo'));
      break;
    }
    case 'incSerDueno':
      if (esBeta(usuarioActual())) { toast('Una cuenta de prueba no puede ser administradora'); break; }
      usuarios.lista.forEach(u => delete u.admin);
      usuarioActual().admin = true;
      guardarUsuarios(); render();
      toast(`Ahora ${usuarioActual().nombre} es el dueño de la app `);
      break;
    case 'incAprobar': aprobarIncidencia(d.id); break;
    case 'incRechazar': rechazarIncidencia(d.id); break;
    case 'incRecargar': recargarApp(); break;
    case 'incConfirmar': {
      const item = cargarIncidencias().items.find(i => i.id === d.id);
      const ok = d.v === 'si';
      actualizarIncidencia(d.id, ok ? { confirmacion: 'confirmada', estado: 'hecha' } : { confirmacion: 'sigue', estado: 'escalada' });
      if (item?.servidorId && haySesionNube()) confirmarIncidenciaNube(item.servidorId, ok).catch(() => {});
      render(); toast(ok ? 'Gracias por confirmarlo' : 'Vuelve a revisión; gracias por avisar'); break;
    }
    case 'actualizarApp': aplicarActualizacion(); break;
    case 'actualizarMasTarde': diferirAvisoActualizacion(24); const bMasTarde = document.getElementById('avisoActualizacion'); if (bMasTarde) bMasTarde.hidden = true; actualizarIndicadorConexion(); break;
    case 'comprobarActualizaciones': comprobarActualizaciones(true).then(() => { if (hayActualizacionDisponible()) avisarActualizacion(); else toast('No hay actualizaciones disponibles', { ms: 3000 }); }); break;
    case 'avisosLeidos': marcarAvisosLeidos(); render(); break;
    case 'avisosBorrar':
      confirmar('Se borrarán todos los avisos de tu bandeja.', { titulo: '¿Borrar los avisos?', ok: 'Borrar', peligro: true })
        .then(ok => { if (ok) conDeshacer('Avisos borrados', () => { estado.avisos = []; }); });
      break;
    case 'videoAdd':
      modal(`<h2>Guardar un vídeo</h2>
 <p class="tenue">Abre el vídeo en YouTube, copia su enlace (Compartir → Copiar enlace) y pégalo aquí.</p>
 <form id="formVideo" data-id="${d.id}">
 <input type="url" name="url" placeholder="https://youtu.be/…" required autocomplete="off" inputmode="url">
 <button class="btn" type="submit">Guardar vídeo</button>
 </form>
 <a class="btn sec" href="${urlBusqueda(porId[d.id], 'videos')}" target="_blank" rel="noopener">${ico('buscar')} Buscar en YouTube</a>`);
      setTimeout(() => $('#formVideo input')?.focus(), 50);
      break;
    case 'videoQuitar': conDeshacer('Vídeo quitado', () => { delete estado.videos[d.id]; }); break;
    case 'fotoQuitar': conDeshacer('Foto quitada', () => { delete estado.fotos[d.id]; }); break;
    case 'descDeshacer': { const f = temporizador.deshacer; pararDescanso(); f?.(); break; }
    // ---- Tu entrenador ----
    case 'coachHoja': abrirCoachHoja(d.q || ''); break;
    case 'coachEnlace': cerrarModal(); ir(d.v); break;
    case 'coachAccion': coachAplicar(d); break;
    case 'coachIgnorar': coachIgnorar(d.sug); break;
    case 'coachPreg': coachEnviar(d.q); break;
    case 'coachDictar': dictarAlCoach(d.f || 'formCoach'); break;
    case 'coachCorregirRegistro': {
      // La frase vuelve al campo para corregirla; no se ha guardado nada.
      guardarBorradorCoach(d.q || '');
      const campo = document.querySelector('#formCoachHoja input[name=q], #formCoach input[name=q]');
      if (campo) {
        campo.value = d.q || '';
        campo.focus();
        campo.setSelectionRange(campo.value.length, campo.value.length);
      } else render();
      toast('No se ha añadido nada. Corrige la frase y vuelve a enviarla.');
      break;
    }
    case 'coachLimpiar':
      ui.coachChat = []; estado.coachChat = []; guardar(); ui.coachIgnorados = [];
      guardarBorradorCoach('');
      // 2.68: en la hoja se repinta la hoja, no la pantalla de debajo.
      if (ui.coachHoja && $('#modal')?.open) pintarCoachHoja(); else render();
      break;
    case 'coachIAProbar': {
      ui.coachIAOk = null; render();
      toast('Probando la conexión…');
      const r = await probar();
      ui.coachIAOk = r; render();
      toast(r.ok ? 'El modelo responde' : 'No ha funcionado. Revisa la clave.');
      break;
    }
    case 'coachIABorrar':
      confirmar('Tu coach seguirá funcionando con la respuesta sin conexión, sin IA externa.', { titulo: '¿Quitar la clave de IA?', ok: 'Quitar', peligro: true })
        .then(ok => { if (ok) { borrarConfig(); ui.coachIAOk = null; render(); toast('Clave eliminada'); } });
      break;
    // ---- Running ----
    case 'carEmpezar': empezarCarrera(d.id); break;
    case 'carPausa': {
      const c = estado.carreraEnCurso;
      if (!c) break;
      if (c.pausado) { c.reanudado = Date.now(); c.pausado = false; }
      else { c.acumulado += Date.now() - c.reanudado; c.pausado = true; }
      guardar(); render();
      break;
    }
    case 'carBloque': {
      const c = estado.carreraEnCurso;
      if (!c || !c.bloques[k]) break;
      c.bloques[k].hecho = !c.bloques[k].hecho;
      guardar(); render();
      break;
    }
    case 'carSalir': ir('carrera'); break;
    case 'carTerminar': {
      const c = estado.carreraEnCurso;
      if (!c) break;
      const seg = Math.round(tiempoCarrera());
      modalRegistrarCarrera({ sesionId: c.sesionId, km: c.km || '', seg: seg || null, sensacion: 'bien' });
      break;
    }
    case 'carDescartar':
      confirmar('Se perderá el entrenamiento en curso. El plan no cambia.', { titulo: '¿Descartar el entrenamiento?', ok: 'Descartar', peligro: true })
        .then(ok => { if (ok) { estado.carreraEnCurso = null; guardar(); ir('carrera'); toast('Entrenamiento descartado'); } });
      break;
    case 'carHechaYa': modalRegistrarCarrera({ sesionId: d.id }); break;
    case 'carAdd': modalRegistrarCarrera(); break;
    case 'carBorrar':
      conDeshacer('Carrera borrada', () => {
        const hechas = carHechas().filter((_, idx) => idx !== i);
        estado.carrera = { ...estado.carrera, hechas };
        (carPlan()?.sesiones || []).forEach(s => {
          if (s.hist == null) return;
          if (s.hist === i) { s.estado = 'pendiente'; s.hist = null; }
          else if (s.hist > i) s.hist -= 1;
        });
      });
      break;
  }
});


function descargar(texto, tipo, ext) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([texto], { type: tipo }));
  a.download = ext.includes('.') ? `mientrenamiento-${ext.replace(/\.json$/, '')}-${hoy()}.json` : `mientrenamiento-${hoy()}.${ext}`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importar(file) {
  try {
    const datos = JSON.parse(await file.text());
    if (datos?.usuarios?.lista && datos.datos) {
      // Identidad saneada antes de enseñarla o guardarla: id seguro y
      // único, nombre acotado, avatar pintable y color índice/hex.
      const saneados = sanearUsuariosImportados(datos.usuarios);
      if (!saneados.usuarios.lista.length) throw new Error('formato');
      const n = saneados.usuarios.lista.length;
      if (!await confirmar(`La copia tiene ${n} ${n === 1 ? 'usuario' : 'usuarios'} (${saneados.usuarios.lista.map(u => u.nombre).join(', ')}). Sustituirá a todos los usuarios actuales de este dispositivo.`, { titulo: '¿Importar todos los usuarios?', ok: 'Importar' })) return;
      // Normaliza las identidades de TODOS los usuarios antes de escribir nada:
      // así no queda en disco ningún usuario con ids sin materializar o
      // duplicados (antes solo se normalizaba el activo al entrar).
      const normalizados = {};
      const originales = datos.usuarios.lista.filter(u => u && typeof u === 'object' && !Array.isArray(u));
      for (let i = 0; i < saneados.usuarios.lista.length; i++) {
        const u = saneados.usuarios.lista[i];
        const d = sanearMediosDeCopia(normalizarSesiones({ ...vacio(), ...(datos.datos[originales[i]?.id] || vacio()) }));
        await normalizarIdsEstables(d);
        normalizados[u.id] = d;
      }
      // Foto de lo actual (disco y memoria) para deshacer si algo falla a
      // mitad: nunca se borra lo anterior antes de garantizar lo nuevo.
      const usuariosAntes = usuarios;
      const estadoAntes = estado;
      const foto = new Map();
      const clavesFoto = new Set([CLAVE_USUARIOS,
        ...usuariosAntes.lista.map(u => claveDe(u.id)),
        ...saneados.usuarios.lista.map(u => claveDe(u.id))]);
      for (const k of clavesFoto) foto.set(k, localStorage.getItem(k));
      try {
        usuarios = saneados.usuarios;
        for (const u of usuarios.lista) {
          const texto = JSON.stringify(normalizados[u.id] || vacio());
          localStorage.setItem(claveDe(u.id), texto);
          if (localStorage.getItem(claveDe(u.id)) !== texto) throw new Error('sin-espacio');
        }
        if (!usuarios.lista.some(u => u.id === usuarios.activo)) usuarios.activo = usuarios.lista[0].id;
        guardarUsuarios();
        if (localStorage.getItem(CLAVE_USUARIOS) !== JSON.stringify(usuarios)) throw new Error('sin-espacio');
        // Ya está lo nuevo garantizado: ahora sí se retiran los que sobran.
        for (const u of usuariosAntes.lista) {
          if (!usuarios.lista.some(x => x.id === u.id)) {
            localStorage.removeItem(claveDe(u.id));
            borrarDanadoDe(u.id);
          }
        }
      } catch (e) {
        for (const [k, v] of foto) {
          try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* se intenta todo */ }
        }
        usuarios = usuariosAntes;
        estado = estadoAntes;
        const sinEspacio = e?.name === 'QuotaExceededError' || e?.message === 'sin-espacio';
        toast(sinEspacio
          ? 'No hay espacio suficiente en este dispositivo para importar la copia. No se ha cambiado nada: libera espacio y vuelve a intentarlo.'
          : 'No he podido importar la copia. No se ha cambiado nada.', { ms: 10000 });
        return;
      }
      estado = cargar();
      if (!await cerrarPuertaIdentidades(usuarios.activo, estado, { forzar: true })) { toast(identidadMotivo, { ms: 9000 }); return; }
      restaurarChatCoach();
      ir('usuarios'); toast('Usuarios importados');
      return;
    }
    if (!datos || !Array.isArray(datos.historial)) throw new Error('formato');
    if (!await confirmar(`El archivo tiene ${datos.historial.length} sesiones. Sustituirá los datos de ${usuarioActual().nombre}.`, { titulo: '¿Importar la copia?', ok: 'Importar' })) return;
    const estadoAntes = estado;
    estado = sanearMediosDeCopia(normalizarSesiones({ ...vacio(), ...datos }));
    if (!await cerrarPuertaIdentidades(usuarios.activo, estado, { forzar: true })) {
      estado = estadoAntes;
      toast(identidadMotivo, { ms: 9000 });
      return;
    }
    restaurarChatCoach();
    ir('inicio'); toast('Copia importada');
  } catch {
    toast('Ese archivo no es una copia válida de MiEntrenamiento.');
  }
}

document.addEventListener('input', ev => {
  const t = ev.target, d = t.dataset;
  if (t.name === 'q' && t.closest?.('#formCoach, #formCoachHoja')) {
    guardarBorradorCoach(t.value);
  } else if (d.a === 'recetaBuscar') {
    ui.recetaBusca = t.value;
    actualizarResultadosRecetas(true);
  } else if (d.a === 'recetaCampo') {
    actualizarCampoReceta(t);
  } else if (d.a === 'dato') {
    const ejercicio = estado.enCurso?.ejercicios[Number(d.i)];
    const serie = ejercicio?.series[Number(d.k)];
    if (!serie) return;
    const v = validarDatoSerie(ejercicio, d.c, t.value);
    if (!v.ok) {
      // No se guarda ni se pisa el valor anterior; el texto queda en
      // el campo para corregirlo y se avisa una vez por valor.
      t.setAttribute('aria-invalid', 'true');
      if (t.dataset.avisoSerie !== t.value) {
        t.dataset.avisoSerie = t.value;
        toast(v.mensaje, { ms: 7000 });
      }
      return;
    }
    t.removeAttribute('aria-invalid');
    delete t.dataset.avisoSerie;
    serie[d.c] = v.valor;
    marcarSesionCambiada();
    guardar();
  } else if (['calcE', 'calcN', 'calcF', 'calcFVol'].includes(d.a)) {
    actualizarCalculadora();
  } else if (d.a === 'objetivo') {
    actualizarObjetivos(); // vista previa; NO guarda hasta pulsar «Guardar»
  } else if (d.a === 'cienciaBuscar') {
    ui.cienciaQ = t.value;
    const pos = t.selectionStart;
    render();
    const inp = $('.buscar-ciencia'); inp.focus(); inp.setSelectionRange(pos, pos);
  } else if (d.a === 'buscar') {
    ui.q = t.value;
    const pos = t.selectionStart;
    render();
    const inp = $('.buscar'); inp.focus(); inp.setSelectionRange(pos, pos);
  } else if (d.a === 'nutricion') {
    guardarNutricion();
    actualizarNutricion();
    actualizarCalculadora();
  } else if (d.a === 'nutriBuscar') {
    ui.nutriQ = t.value;
    ui.alimentosVisibles = PASO_VER_MAS.alimentos;
    refrescarListaAlimentos();
  } else if (d.a === 'cantidadAlimento') {
    const id = $('#formAlimento')?.dataset.id;
    const a = alimentoPorId(id);
    const vista = $('#vistaCantidadAlimento');
    if (a && vista) {
      const gramos = Math.max(0, Number(t.value) || 0);
      const m = macrosDe(a, gramos);
      t.dataset.tocado = '1'; vista.innerHTML = `<div class="ai-t"><b>${fmtNum(m.kcal)} kcal</b><small>para ${gramos} ${t.dataset.unidad || 'g'}</small>${miniMacros(m)}</div>`;
    }
  } else if (d.a === 'cantidadEscaneo') {
    actualizarVistaTomaEscaneo();
  } else if (d.a === 'rest') {
    const s = estado.plan?.sesiones[Number(d.i)];
    const item = s?.ejercicios[Number(d.j)];
    if (item) { item.descanso = Math.max(0, Math.min(600, Math.round((Number(t.value) || 0) / 5) * 5)); guardar(); }
  } else if (d.a === 'incContacto') {
    const inc = cargarIncidencias();
    inc[d.c] = t.value.trim();
    guardarIncidencias(inc);
  } else if (d.a === 'calcCar') {
    actualizarCalcCarrera();
  } else if (t.name === 'codigoBeta' && t.closest?.('#formNubeRegistro')) {
    // Al editar el código, cualquier error beta anterior deja de ser válido.
    const el = document.getElementById('avisoRegistro');
    if (el) el.textContent = '';
  } else if (t.name === 'diasSemana') {
    const n = document.querySelectorAll('[name=diasSemana]:checked').length;
    $('#avisoDias').classList.remove('error');
    $('#avisoFrec')?.classList.remove('error'); if ($('#avisoFrec')) $('#avisoFrec').textContent = '';
    $('#avisoDias').textContent = n ? `${n} ${n === 1 ? 'sesión' : 'sesiones'} por semana` : '';
  }
});

document.addEventListener('change', async ev => {
  const t = ev.target;
  if (t.dataset.a === 'recetaCampo' && t.tagName === 'SELECT') {
    actualizarCampoReceta(t);
    return;
  }
  if (t.dataset.a === 'loginUsuarioNombre') {
    const u = usuarioPorNombre(t.value);
    if (!u) return;
    const antes = Boolean(usuarioLogin && datosUsuario(usuarioLogin)?.seguridad?.activa);
    const ahora = Boolean(datosUsuario(u.id)?.seguridad?.activa);
    usuarioLogin = u.id;
    if (antes !== ahora) render();
    return;
  }
  if (t.dataset.a === 'selEj') { ui.ejSel = t.value; dibujarGrafica(); }
  if (t.dataset.a === 'selFuerza') { ui.fuerzaSel = t.value; dibujarGraficaFuerza(); }
  if (t.dataset.a === 'metrica') {
    ui.metricaMedida = MEDIDAS_CAMPOS[t.value] ? t.value : 'peso';
    if ($('#graficaEvolucion')) render(); else dibujarGraficaMedidas();
  }
  if (t.dataset.a === 'periodoMedida') {
    ui.periodoMedida = ['semanal', 'mensual'].includes(t.value) ? t.value : 'todo';
    if ($('#graficaEvolucion')) render(); else dibujarGraficaMedidas();
  }
  if (t.dataset.a === 'escanerComida') { ui.escanerComida = t.value; }
  if (t.dataset.a === 'nutriFecha' && /^\d{4}-\d{2}-\d{2}$/.test(t.value)) {
    ui.diaNutri = t.value; ui.ultimaEntrada = null; render(); return;
  }
  if (t.dataset.a === 'informeNutriDesde' && /^\d{4}-\d{2}-\d{2}$/.test(t.value)) {
    ui.informeNutriDesde = t.value; render(); return;
  }
  if (t.dataset.a === 'informeNutriHasta' && /^\d{4}-\d{2}-\d{2}$/.test(t.value)) {
    ui.informeNutriHasta = t.value; render(); return;
  }
  if (t.dataset.a === 'nutricion') {
    guardarNutricion(); actualizarNutricion(); actualizarCalculadora();
    if (t.name === 'modoKcal' && t.value === 'manual') document.querySelector('#formNutricion [name="kcalManual"]')?.focus();
  }
  if (t.dataset.a === 'objetivo') actualizarObjetivos();
  if (['calcE', 'calcN', 'calcF', 'calcFVol'].includes(t.dataset.a)) actualizarCalculadora();
  if ((t.dataset.a === 'importar' || t.dataset.a === 'importarTodos') && t.files[0]) { importar(t.files[0]); t.value = ''; }
  if (t.dataset.a === 'importarSalud' && t.files[0]) { importarSalud(t.files[0]); t.value = ''; }
  if (t.dataset.a === 'foto' && t.files[0]) guardarFoto(t.dataset.id, t.files[0]).catch(() => toast('No he podido leer esa imagen.'));
  if (t.name === 'lugar' && $('#fsEquipo')) $('#fsEquipo').hidden = t.value === 'gimnasio';
  if (t.dataset.a === 'avatarArchivo' && t.files[0]) {
    try {
      const data = await imagenAAvatar(t.files[0]);
      const hidden = t.form?.querySelector('input[name=avatar]');
      if (hidden) hidden.value = data;
      t.form?.querySelectorAll('input[name=avatarEmoji], input[name=avatarIco]').forEach(r => { r.checked = false; });
      const url = t.form?.querySelector('input[name=avatarUrl]'); if (url) url.value = '';
      pintarPreviewUsuario(t.form);
      toast('Foto lista. Guarda los cambios para aplicarla.');
    } catch { toast('No he podido leer esa imagen.'); }
    t.value = '';
  }
  if (t.form?.id === 'formUsuario') {
    if (t.name === 'avatarIco' || t.name === 'avatarEmoji') {
      const hidden = t.form.querySelector('input[name=avatar]');
      if (hidden) hidden.value = t.value;
      const otro = t.name === 'avatarIco' ? 'avatarEmoji' : 'avatarIco';
      t.form.querySelectorAll(`input[name=${otro}]`).forEach(r => { r.checked = false; });
      const url = t.form.querySelector('input[name=avatarUrl]'); if (url) url.value = '';
      pintarPreviewUsuario(t.form);
    } else if (t.dataset.a === 'colorCustom') {
      const r = t.form.querySelector('input[name=color][value=custom]'); if (r) r.checked = true;
      pintarPreviewUsuario(t.form);
    } else if (t.name === 'color') {
      pintarPreviewUsuario(t.form);
    } else if (t.dataset.a === 'avatarUrl') {
      const url = t.value.trim();
      if (url) {
        const hidden = t.form.querySelector('input[name=avatar]');
        if (hidden) hidden.value = url;
        t.form.querySelectorAll('input[name=avatarEmoji], input[name=avatarIco]').forEach(r => { r.checked = false; });
        pintarPreviewUsuario(t.form);
      }
    }
  }
  if (t.dataset.a === 'hora') { estado.ajustes.hora = t.value; guardar(); }
  if (t.dataset.a === 'betaToggle') { const c = $('#betaCampos'); if (c) c.hidden = !t.checked; }
  if (t.dataset.a === 'calcCar') { actualizarCalcCarrera(); }
  if (t.dataset.a === 'globoIdea') {
    estado.ajustes.globoIdea = t.checked; guardar(); render();
    toast(t.checked ? 'Botón de idea activado' : 'Botón de idea oculto. Sigue en Perfil y en Hoy');
    return;
  }
  if (t.dataset.a === 'ayudas') {
    estado.ajustes.ayudas = t.checked; guardar(); render();
    toast(t.checked ? 'Iconos de ayuda activados' : 'Iconos de ayuda ocultos. Las ayudas de los botones siguen disponibles');
  }
  if (t.dataset.a === 'recordatorio') {
    if (t.checked && 'Notification' in window && Notification.permission !== 'granted') {
      const p = await Notification.requestPermission();
      if (p !== 'granted') { t.checked = false; toast('Sin permiso de notificaciones no puedo avisarte. Actívalo en los ajustes del navegador.', { ms: 6000 }); return; }
    }
    estado.ajustes.recordatorio = t.checked; guardar();
    toast(t.checked ? `Te avisaré a las ${estado.ajustes.hora} los días de entreno` : 'Recordatorios desactivados');
  }
  if (t.dataset.a === 'recordCorp') {
    const tipo = t.dataset.tipo;
    if (!TIPOS_RECORDATORIO.includes(tipo)) return;
    if (t.checked && 'Notification' in window && Notification.permission !== 'granted') {
      const p = await Notification.requestPermission();
      if (p !== 'granted') {
        t.checked = false;
        toast('El navegador no ha dado permiso: el recordatorio queda desactivado.', { ms: 6000 });
        return;
      }
    }
    estado.ajustes.recordatoriosCorporales = normalizarRecordatoriosCorporales(estado.ajustes.recordatoriosCorporales);
    estado.ajustes.recordatoriosCorporales[tipo].activo = t.checked;
    guardar();
    toast(`${ETIQUETAS_RECORDATORIO[tipo]}: ${t.checked ? 'activado' : 'desactivado'}`);
  }
  if (t.dataset.a === 'recordFreq') {
    const tipo = t.dataset.tipo;
    if (!TIPOS_RECORDATORIO.includes(tipo) || !FRECUENCIAS_RECORDATORIO[t.value]) return;
    estado.ajustes.recordatoriosCorporales = normalizarRecordatoriosCorporales(estado.ajustes.recordatoriosCorporales);
    estado.ajustes.recordatoriosCorporales[tipo].frecuencia = t.value;
    delete estado.ajustes.avisadoAdaptacion?.[tipo];
    guardar();
    toast(`Frecuencia de ${ETIQUETAS_RECORDATORIO[tipo]} cambiada a ${t.value}`);
  }
});

// Marcar la compra se guarda al cambiar el checkbox (el clic superficial no basta).
document.addEventListener('change', ev => {
  if (ev.target.name === 'aceptaPolitica' || ev.target.name === 'declaraMayorEdad') {
    if (ev.target.form?.id === 'formNubeRegistro') sincronizarRegistroNubeUI();
    if (ev.target.form?.id === 'formUsuario') {
      const btn = document.getElementById('btnCrearUsuario');
      const form = ev.target.form;
      if (btn) btn.disabled = !form.querySelector('[name="aceptaPolitica"]')?.checked || !form.querySelector('[name="declaraMayorEdad"]')?.checked;
    }
    return;
  }
  const cb = ev.target.closest?.('[data-a="compraMarcar"]');
  if (!cb) return;
  estado.compraMarcados = estado.compraMarcados || {};
  if (cb.checked) estado.compraMarcados[cb.dataset.id] = true;
  else delete estado.compraMarcados[cb.dataset.id];
  guardar();
  cb.closest('li')?.classList.toggle('comprado', cb.checked);
  const casillas = [...document.querySelectorAll('[data-a="compraMarcar"]')];
  const contador = document.querySelector('#compraContador');
  if (contador) contador.textContent = `${casillas.filter(x => x.checked).length} de ${casillas.length} marcados`;
});

document.addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = new FormData(ev.target);

  // ---- Planificador y recetas ----
  if (ev.target.id === 'formPlanBuscar') {
    ui.planBusca = String(f.get('q') || '');
    const { f: fecha, c: comida } = ev.target.dataset;
    if (ev.target.closest('#modal')?.textContent.includes('Añadir receta')) planAddReceta(fecha, comida);
    else planAddAlimento(fecha, comida);
    return;
  }
  if (ev.target.id === 'formPlanEditar') {
    const { f: fecha, c: comida, e: entradaId, tipo } = ev.target.dataset;
    const cambios = {};
    if (tipo === 'alimento') {
      cambios.gramos = Math.max(1, Math.round(Number(f.get('gramos')) || 0));
    } else {
      cambios.racion = Math.max(0.25, Number(f.get('racion')) || 1);
      const entrada = diaDelPlan(estado.planComidas, fecha).comidas[comida]
        .find(x => x.entradaId === entradaId);
      cambios.ingredientes = (entrada?.ingredientes || []).map((ing, idx) => ({
        ...ing, gramos: Math.max(1, Math.round(Number(f.get(`g${idx}`)) || ing.gramos || 1)),
      }));
    }
    estado.planComidas = actualizarEntradaPlan(estado.planComidas, fecha, comida, entradaId, cambios);
    guardar(); cerrarModal(); render(); toast('Cantidades actualizadas');
    return;
  }
  if (ev.target.id === 'formPlanDestino') {
    const r = recetaPorId(ev.target.dataset.id);
    const raciones = Math.min(24, Math.max(0.25, Number(f.get('raciones')) || 1));
    const e = r ? crearEntradaReceta(r, { racion: raciones }) : null;
    const fecha = String(f.get('fecha') || '');
    const comida = String(f.get('comida') || '');
    if (e && /^\d{4}-\d{2}-\d{2}$/.test(fecha) && COMIDAS[comida]) {
      estado.planComidas = anadirEntradaPlan(estado.planComidas, fecha, comida, e);
      ui.planFecha = fecha;
      guardar(); cerrarModal(); render(); toast('Receta añadida al plan');
    }
    return;
  }
  if (ev.target.id === 'formPlanCopiar') {
    const fecha = String(f.get('fecha') || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) { toast('Elige una fecha válida.'); return; }
    if (ev.target.dataset.tipo === 'dia') {
      estado.planComidas = copiarDiaPlan(estado.planComidas, ev.target.dataset.f, fecha);
    } else {
      const comida = String(f.get('comida') || ev.target.dataset.c);
      estado.planComidas = copiarComidaPlan(estado.planComidas, ev.target.dataset.f, ev.target.dataset.c, fecha, comida);
    }
    ui.planFecha = fecha; ui.planSemana = lunes(fecha);
    guardar(); cerrarModal(); render(); toast('Copiado al plan');
    return;
  }
  if (ev.target.id === 'formRecetaRaciones') {
    const id = ev.target.dataset.id;
    const r = recetaPorId(id);
    if (!r) return;
    const n = Math.min(24, Math.max(0.25, Number(f.get('raciones')) || racionesFicha(r)));
    ui.recetaRaciones = { ...(ui.recetaRaciones || {}), [id]: n };
    render(); return;
  }
  if (ev.target.id === 'formReceta') {
    const nombre = String(f.get('nombre') || '').trim();
    if (!nombre) { toast('Escribe el nombre de la receta.'); return; }
    // Todas las filas presentes, sin tope: el de 12 perdía el resto
    // al editar una receta duplicada con más ingredientes. El nombre
    // guardado conserva el ingrediente aunque su catálogo (super-
    // mercado) aún no esté descargado y no resuelva en alimentoPorId.
    const idsIng = f.getAll('ingId');
    const nombresIng = f.getAll('ingNombre');
    const gramosIng = f.getAll('ingGramos');
    const ings = idsIng.map((idCrudo, i) => {
      const id = String(idCrudo || '').trim();
      const g = gramosReceta(gramosIng[i]);
      const nombreIng = String(nombresIng[i] || '').trim()
        || alimentoPorId(id)?.nombre || id;
      return id && g > 0 ? { id, nombre: nombreIng, gramos: g } : null;
    }).filter(Boolean);
    if (!ings.length) { toast('Añade al menos un ingrediente con sus gramos.'); return; }
    const comidas = f.getAll('comida').filter(c => COMIDAS[c]);
    const pasos = String(f.get('pasos') || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    // El id de la receta que se edita viaja en data-id del formulario (no como
    // campo visible): sin él se generaría una receta nueva en lugar de editar.
    const idOriginal = String(f.get('id') || ev.target.dataset.id || '').trim();
    const propia = (estado.recetasPropias || []).find(r => r.id === idOriginal);
    const receta = {
      id: propia ? propia.id : `propia-${nuevoId()}`,
      nombre, descripcion: String(f.get('descripcion') || '').trim(),
      comidas: comidas.length ? comidas : ['comida'],
      icono: propia?.icono || 'comida',
      ingredientes: ings, pasos,
      raciones: Math.max(1, Number(f.get('raciones')) || 1),
      tiempoPrep: Math.max(0, Number(f.get('tiempoPrep')) || 0),
      tiempoCoccion: Math.max(0, Number(f.get('tiempoCoccion')) || 0),
      categorias: propia?.categorias || ['propias'],
      alergenos: propia?.alergenos || [], alergenosEstado: propia?.alergenosEstado || 'desconocido',
      estado: 'calculado', fuente: { nombre: 'Creada por ti' }, propio: true,
      creado: propia?.creado || new Date().toISOString(), actualizado: new Date().toISOString(),
    };
    estado.recetasPropias = (estado.recetasPropias || []).filter(r => r.id !== receta.id);
    estado.recetasPropias.push(receta);
    ui.recetaBorrador = null;
    guardar(); toast('Receta guardada');
    ir(`nutricion/receta/${encodeURIComponent(receta.id)}`);
    return;
  }

  // ---- Novedades ----
  if (ev.target.getAttribute('id') === 'formContenido') {
    if (!soyDueno()) { toast('Solo el dueño puede publicar contenidos.'); return; }
    const id = String(f.get('codigo') || '').trim().toLowerCase();
    const titulo = String(f.get('titulo') || '').trim();
    const texto = String(f.get('texto') || '').trim();
    if (!/^[a-z0-9-]{1,40}$/.test(id)) { toast('El identificador solo admite letras minúsculas, números y guiones.'); return; }
    if (!titulo || !texto) { toast('Escribe el título y el texto.'); return; }
    try {
      await guardarContenidoNube({
        id, titulo, texto,
        activo: String(f.get('activo') || '1') === '1',
        orden: Number(f.get('orden')) || 0,
      });
      ui.contenidoEdit = null;
      await cargarContenidos();
      render(); toast('Contenido publicado');
    } catch (e) { toast(`No he podido publicarlo: ${e.message}`, { ms: 7000 }); }
    return;
  }
  // ---- Panel de administración ----
  const adminForm = ['formAdminEjercicio', 'formAdminAlimento', 'formAdminRutina'].includes(ev.target.id);
  if (adminForm) {
    if (!soyDueno()) { toast('Solo el dueño puede publicar en el catálogo.'); return; }
    const id = String(f.get('codigo') || f.get('idTexto') || '').trim().toLowerCase();
    if (!/^[a-z0-9-]{1,40}$/.test(id)) { toast('El identificador solo admite letras minúsculas, números y guiones.'); return; }
    const activo = String(f.get('activo') || '1') === '1';
    const orden = Number(f.get('orden')) || 0;
    let tipo = '', datos = {};
    if (ev.target.id === 'formAdminEjercicio') {
      tipo = 'ejercicio';
      const videoCustom = String(f.get('videoCustom') || '').trim();
      // Partir de los datos existentes: guardar desde el panel no debe
      // borrar la media RepDB ni campos que el formulario no muestra.
      const previos = (ui.catalogos?.ejercicio || []).find(x => x.id === id)?.datos || {};
      datos = {
        ...previos,
        id, nombre: String(f.get('nombre') || '').trim(), patron: String(f.get('patron') || ''),
        musculos: f.getAll('musculos'), equipo: f.getAll('equipo'),
        compuesto: String(f.get('compuesto')) === 'si',
        tipo: String(f.get('tipo')) === 'tiempo' ? 'tiempo' : 'reps',
        desc: String(f.get('desc') || '').trim(),
      };
      if (videoCustom) datos.videoCustom = videoCustom; else delete datos.videoCustom;
      if (!datos.nombre) { toast('Escribe el nombre del ejercicio.'); return; }
      if (!datos.musculos.length) { toast('Marca al menos un músculo: sin él no sale en la biblioteca.'); return; }
    } else if (ev.target.id === 'formAdminAlimento') {
      tipo = 'alimento';
      datos = {
        id, nombre: String(f.get('nombre') || '').trim(), cat: String(f.get('cat') || 'bebidas'),
        kcal: Number(f.get('kcal')) || 0, prot: Number(f.get('prot')) || 0,
        carbs: Number(f.get('carbs')) || 0, grasa: Number(f.get('grasa')) || 0,
        fibra: Number(f.get('fibra')) || 0, porcion: Number(f.get('porcion')) || 100,
      };
      if (!datos.nombre) { toast('Escribe el nombre del alimento.'); return; }
    } else {
      tipo = 'rutina';
      const ejercicios = [...document.querySelectorAll('#rutinaEjercicios .rutina-ej')].map(row => {
        const q = n => row.querySelector(`[name="${n}"]`)?.value;
        return {
          id: String(q('ejId') || ''), series: Number(q('series')) || 3,
          descanso: Number(q('descanso')) || 90, ...repsRutina(q('reps')),
        };
      }).filter(e => e.id && porId[e.id]);
      datos = {
        id, nombre: String(f.get('nombre') || '').trim(),
        desc: String(f.get('desc') || '').trim(), ejercicios,
      };
      if (!datos.nombre || !ejercicios.length) { toast('Escribe el nombre y añade al menos un ejercicio.'); return; }
    }
    try {
      await guardarCatalogoNube({ tipo, id, datos, activo, orden });
      ui.adminEdit = null;
      await cargarCatalogos(); render(); toast('Publicado en el catálogo');
    } catch (e) { toast(`No he podido guardarlo: ${e.message}`, { ms: 7000 }); }
    return;
  }
  if (ev.target.id === 'formAdminUsuario') {
    if (!soyDueno()) { toast('Solo el dueño puede editar cuentas.'); return; }
    const uid = ev.target.getAttribute('data-id');
    const p = (perfilesNube || []).find(x => x.id === uid);
    if (!p) return;
    const nombre = String(f.get('nombre') || '').trim();
    if (!nombre) { toast('Escribe el nombre.'); return; }
    const campos = {
      nombre, avatar: String(f.get('avatar') || '').trim() || p.avatar || '🙂',
      color: Number(f.get('color')) || 0,
      plan: String(f.get('plan') || 'gratis') === 'premium' ? 'premium' : 'gratis',
    };
    if (!(p.admin && uid === usuarioNube()?.id)) campos.admin = String(f.get('admin')) === 'si';
    try {
      await actualizarPerfilNube(uid, campos);
      cerrarModal(); toast('Cuenta actualizada');
      await cargarPerfilesNube(true); render();
    } catch (e) { toast(`No he podido guardarla: ${e.message}`, { ms: 7000 }); }
    return;
  }
  if (ev.target.id === 'formFotoProgreso') {
    const archivo = f.get('foto');
    if (!archivo || !archivo.size) { toast('Selecciona una foto.'); return; }
    try {
      const datos = await fotoADataURL(archivo);
      estado.progresoFotos = { ...(estado.progresoFotos || {}), [nuevoId()]: {
        fecha: String(f.get('fecha') || hoy()), angulo: String(f.get('angulo') || 'Frente'),
        nota: String(f.get('nota') || '').trim(), datos,
      } };
      guardar(); render(); toast('Foto guardada en este dispositivo');
    } catch { toast('No he podido leer esa imagen.'); }
    return;
  }
  if (ev.target.id === 'formMetaCorporal') {
    const peso = f.get('peso') === '' ? null : Number(f.get('peso'));
    const grasa = f.get('grasa') === '' ? null : Number(f.get('grasa'));
    const fecha = String(f.get('fecha') || '');
    if (peso == null && grasa == null && !fecha) { toast('Escribe al menos un objetivo.'); return; }
    estado.metaCorporal = { peso, grasa, fecha: fecha || null };
    guardar(); render(); toast('Meta corporal guardada');
    return;
  }
  if (ev.target.id === 'formCodigo') {
    const codigo = String(f.get('codigo') || '').trim();
    if (!codigo) return;
    toast('Buscando el producto…');
    avisarEscaneo(await buscarCodigoEscaneado(codigo));
    render();
    return;
  }
  if (ev.target.id === 'formTomaEscaneo') {
    const s = ui.escanerSuplemento;
    if (!s) return;
    const comida = COMIDAS[ui.escanerComida] ? ui.escanerComida : 'comida';
    const cantidad = f.get('cantidad');
    const unidad = String(f.get('unidad') || 'g');
    const calculo = calcularToma(s, cantidad, unidad);
    const registrada = entradaSuplemento(s, {
      cantidad, unidad, comida, fecha: hoy(),
      hora: new Date().toTimeString().slice(0, 5), calculo,
    });
    anadirSuplementoAlDiario(registrada.comida, registrada.entrada);
    ui.escanerSuplemento = null;
    ui.escanerResultado = null;
    ui.escanerCandidatos = [];
    ui.escanerIdentidad = null;
    ui.escanerCodigo = null;
    ui.escanerNuevo = false;
    ui.escanerManual = null;
    ir('nutricion');
    toast('Suplemento añadido al diario con su variante y composición declarada.');
    return;
  }
  if (ev.target.id === 'formProductoManual') {
    const datos = Object.fromEntries(f);
    datos.micros100 = {};
    for (const k of CLAVES_MICROS) {
      const valor = datos[`m_${k}`];
      delete datos[`m_${k}`];
      if (valor !== '' && valor != null) datos.micros100[k] = valor;
    }
    const producto = guardarProductoLocal(productoManual(datos));
    ui.escanerResultado = producto;
    ui.escanerCodigo = producto.codigo;
    ui.escanerNuevo = false;
    ui.escanerManual = null;
    render();
    toast('Producto guardado en este dispositivo. Revisa las cantidades.');
    return;
  }
  if (ev.target.id === 'formMenuGramos') {
    const dia = Number(ev.target.getAttribute('data-dia'));
    const comida = ev.target.getAttribute('data-comida');
    const actual = estado.menu?.[dia]?.comidas?.[comida];
    if (!actual) return;
    const ingredientes = (actual.ingredientes || []).map((i, idx) => ({
      id: i.id, gramos: Number(f.get(`g${idx}`)) || 0,
    }));
    estado.menu[dia].comidas[comida] = recalcularComida(actual, ingredientes);
    estado.menu[dia] = recalcularDia(estado.menu[dia]);
    cerrarModal(); guardar(); render(); toast('Cantidades actualizadas en tu menú');
    return;
  }
  if (ev.target.id === 'formBorrarCuenta') {
    if (String(f.get('conf') || '').trim().toUpperCase() !== 'BORRAR') {
      toast('Escribe BORRAR para confirmar.');
      return;
    }
    cerrarModal();
    const si = await confirmar('Se borrarán tu cuenta y todos tus datos. No se puede deshacer.',
      { titulo: 'Última confirmación', ok: 'Borrar para siempre', peligro: true });
    if (!si) return;
    try {
      if (modoNube() && haySesionNube()) await borrarCuentaNube();
      const id = usuarios.activo;
      localStorage.removeItem(claveDe(id));
      borrarDanadoDe(id);
      // Al borrar la cuenta se limpian también sus claves técnicas de sync.
      limpiarBaseNube(id);
      limpiarConflictoNube(id);
      limpiarNubePendiente(id);
      try { localStorage.removeItem(CLAVE_NUBE_RESPALDO(id)); } catch { /* da igual */ }
      usuarios.lista = usuarios.lista.filter(u => u.id !== id);
      usuarios.activo = usuarios.lista[0]?.id || null;
      if (usuarios.activo) { guardarUsuarios(); estado = cargar(usuarios.activo); cerrarPuertaIdentidades(usuarios.activo, estado); ir('login'); }
      else {
        localStorage.removeItem(CLAVE_USUARIOS);
        try { localStorage.removeItem(claveDanadaDe(CLAVE_USUARIOS)); } catch { /* da igual */ }
        location.hash = 'login'; location.reload();
      }
      toast('Tu cuenta y tus datos se han borrado.');
    } catch (e) {
      toast(`No he podido borrar la cuenta en la nube: ${e.message}. Inténtalo de nuevo.`, { ms: 8000 });
    }
    return;
  }
  // ---- Acceso y recuperación ----
  if (ev.target.id === 'formNubeLogin') {
    const aviso = t => { const el = $('#avisoLogin'); if (el) el.textContent = t; };
    const correo = String(f.get('correo') || '').trim();
    const clave = String(f.get('clave') || '');
    if (!correo || !clave) { aviso('Escribe tu correo y tu contraseña.'); return; }
    try {
      const d = await entrarNube(correo, clave);
      await entrarConNube(d);
      toast(`Hola de nuevo, ${usuarioActual().nombre} `);
    } catch (e) { aviso(traducirErrorNube(e.message)); }
    return;
  }
  if (ev.target.id === 'formNubeRegistro') {
    if (enviandoRegistroNube) return;
    const aviso = t => { const el = $('#avisoRegistro'); if (el) el.textContent = t; };
    const nombre = String(f.get('nombre') || '').trim();
    const correo = String(f.get('correo') || '').trim();
    // Mismo criterio que el servidor: un campo con espacios o caracteres
    // invisibles cuenta como vacío y no se envía como código de invitación.
    const codigoBeta = normalizarCodigoBeta(f.get('codigoBeta'));
    const clave = String(f.get('clave') || ''), clave2 = String(f.get('clave2') || '');
    if (!nombre) { aviso('Escribe tu nombre.'); return; }
    if (!correo) { aviso('Escribe tu correo.'); return; }
    if (modoNube()) {
      if (estadoRegistro.cargando || !estadoRegistro.ok || !estadoRegistro.ts) {
        aviso(estadoRegistro.error
          ? `No se puede enviar el registro hasta comprobar el estado: ${estadoRegistro.error}`
          : 'Espera a que se compruebe el estado del registro.');
        return;
      }
      if (!estadoRegistro.abierto && !codigoBeta) {
        aviso('El registro normal está cerrado. Necesitas un código de invitación válido.');
        return;
      }
    }
    if (clave.length < 8) { aviso('Usa al menos 8 caracteres en la contraseña.'); return; }
    if (clave !== clave2) { aviso('Las dos contraseñas no coinciden.'); return; }
    if (f.get('declaraMayorEdad') !== 'si') { aviso('DanTal es solo para mayores de 18 años.'); return; }
    if (f.get('aceptaPolitica') !== 'si') { aviso('Para crear la cuenta tienes que aceptar la política de privacidad.'); return; }
    aviso(''); // limpia cualquier error beta anterior antes de un envío válido
    enviandoRegistroNube = true;
    const btnRegistro = $('#btnRegistroNube') || ev.submitter;
    if (btnRegistro) { btnRegistro.disabled = true; btnRegistro.textContent = 'Creando cuenta…'; }
    try {
      const d = await registrarNube(correo, clave, nombre, codigoBeta, {
        version: POLITICA.version, aceptada: true, fecha: new Date().toISOString(),
      });
      // Aceptación registrada con versión y fecha; se aplica a estado.rgpd
      // al entrar (también si antes hay que confirmar el correo).
      try {
        localStorage.setItem(CLAVE_RGPD_PENDIENTE, JSON.stringify({
          version: POLITICA.version, fecha: new Date().toISOString(),
        }));
      } catch { /* el registro en servidor queda como respaldo */ }
      if (d?.requiresEmailConfirmation) {
        aviso('Cuenta creada. Revisa tu correo para confirmarla y luego entra.');
        return;
      }
      // El backend no devuelve sesión: iniciamos sesión con las credenciales.
      const sesion = await entrarNube(correo, clave);
      await entrarConNube(sesion);
      toast(d?.modo === 'beta' ? '¡Cuenta de prueba creada!' : '¡Cuenta creada!');
    } catch (e) { aviso(traducirErrorNube(e.message)); }
    finally {
      enviandoRegistroNube = false;
      if (document.getElementById('formNubeRegistro')) {
        sincronizarRegistroNubeUI();
      }
    }
    return;
  }
  if (ev.target.id === 'formRecuperarClaveNube') {
    const aviso = t => { const el = $('#avisoRecuperarClaveNube'); if (el) { el.textContent = t; el.classList.toggle('error', !/recibirás un enlace/i.test(t)); } };
    const btn = $('#btnRecuperarClaveNube') || ev.submitter;
    const correo = String(f.get('correo') || '').trim();
    if (!correo) { aviso('Escribe tu correo.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) { aviso('Escribe un correo válido.'); return; }
    if (btn?.disabled) return;
    if (btn) { btn.disabled = true; btn.textContent = 'Enviando…'; }
    aviso('');
    try {
      const redirectTo = window.location.origin + window.location.pathname;
      await solicitarRecuperacionNube(correo, redirectTo);
      aviso('Si existe una cuenta con ese correo, recibirás un enlace para restablecer la contraseña. Revisa también la carpeta de spam.');
    } catch (e) {
      const msg = String(e?.message || '');
      if (/correo|email|invalid/i.test(msg) && !/red|fetch|network|conexión/i.test(msg)) {
        aviso('No se ha podido procesar el correo. Revísalo e inténtalo de nuevo.');
      } else {
        aviso(traducirErrorNube(msg));
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Enviar enlace'; }
    }
    return;
  }
  if (ev.target.id === 'formNuevaClaveNube') {
    const aviso = t => { const el = $('#avisoNuevaClaveNube'); if (el) el.textContent = t; };
    const btn = $('#btnNuevaClaveNube') || ev.submitter;
    const clave = String(f.get('clave') || '');
    const clave2 = String(f.get('clave2') || '');
    if (!recuperacionNube.token) { aviso('El enlace de recuperación no es válido o ha caducado. Solicita uno nuevo.'); return; }
    if (clave.length < 8) { aviso('Usa al menos 8 caracteres en la contraseña.'); return; }
    if (clave !== clave2) { aviso('Las dos contraseñas no coinciden.'); return; }
    if (btn?.disabled) return;
    if (btn) { btn.disabled = true; btn.textContent = 'Guardando…'; }
    aviso('');
    try {
      await actualizarClaveRecuperacionNube(recuperacionNube.token, clave);
      limpiarRecuperacionNube();
      toast('Contraseña actualizada. Ya puedes entrar con tu nueva contraseña.');
      ir(desbloqueado && estado.plan ? 'hoy' : 'login');
    } catch (e) {
      const msg = String(e?.message || '');
      if (/expired|invalid|jwt|token|caducad|no es válido/i.test(msg)) {
        limpiarRecuperacionNube();
        aviso('El enlace de recuperación no es válido o ha caducado. Solicita uno nuevo.');
      } else {
        aviso(traducirErrorNube(msg));
      }
    } finally {
      if (btn && document.getElementById('formNuevaClaveNube')) { btn.disabled = false; btn.textContent = 'Guardar contraseña'; }
    }
    return;
  }
  if (ev.target.id === 'formLogin') {
    const u = usuarioPorNombre(f.get('usuarioNombre')) || usuarioPorCorreo(f.get('correo'));
    if (!u) { $('#avisoLogin').textContent = 'No encuentro ese usuario. Revisa el nombre o el correo.'; return; }
    usuarioLogin = u.id;
    if (!datosUsuario(u.id).seguridad?.activa) { render(); return; }
    if (await verificarClaveDe(datosUsuario(u.id), f.get('clave'))) {
      if (await entrarComo(u.id)) toast(`Hola, ${usuarioActual().nombre} `);
    } else {
      $('#avisoLogin').textContent = 'Contraseña incorrecta. Inténtalo de nuevo.';
      $('#formLogin input[name=clave]')?.select();
    }
    return;
  }
  if (ev.target.id === 'formLoginClave') {
    const u = usuarioPorNombre(f.get('usuarioNombre')) || usuarioPorCorreo(f.get('correo'));
    if (!u) { $('#avisoLogin').textContent = 'No encuentro ese usuario. Revisa el nombre o el correo.'; return; }
    usuarioLogin = u.id;
    if (datosUsuario(u.id).seguridad?.activa) { render(); return; }
    const clave = String(f.get('clave') || ''), clave2 = String(f.get('clave2') || '');
    const correo = String(f.get('correo') || '').trim();
    if (!correo) { $('#avisoLogin').textContent = 'Escribe tu correo: lo usaré para recuperar la contraseña.'; return; }
    if (clave.length < 4) { $('#avisoLogin').textContent = 'Usa al menos 4 caracteres.'; return; }
    if (clave !== clave2) { $('#avisoLogin').textContent = 'Las dos contraseñas no coinciden.'; return; }
    const seguridad = await construirSeguridad({ clave, correo });
    if (u.id === usuarios.activo) { estado.seguridad = seguridad; guardar(); }
    else { const d = cargar(u.id); d.seguridad = seguridad; localStorage.setItem(claveDe(u.id), JSON.stringify(d)); }
    if (await entrarComo(u.id)) toast(`Contraseña creada. ¡Dentro, ${usuarioActual().nombre}! `);
    return;
  }
  if (ev.target.id === 'formBeta') {
    const aviso = t => { const el = $('#avisoBeta'); if (el) el.textContent = t; };
    const codigo = String(f.get('codigo') || '').trim();
    const nombre = String(f.get('nombre') || '').trim();
    const correo = String(f.get('correo') || '').trim();
    const clave = String(f.get('clave') || ''), clave2 = String(f.get('clave2') || '');
    if (!codigo) { aviso('Pega tu código de invitación.'); return; }
    if (!nombre) { aviso('Escribe tu nombre.'); return; }
    if (usuarios.lista.some(u => u.nombre.toLowerCase() === nombre.toLowerCase())) { aviso('Ya hay un usuario con ese nombre en este dispositivo.'); return; }
    if (!correo) { aviso('Escribe tu correo: lo usaré para recuperar la contraseña.'); return; }
    if (clave.length < 4) { aviso('Usa al menos 4 caracteres en la contraseña.'); return; }
    if (clave !== clave2) { aviso('Las dos contraseñas no coinciden.'); return; }
    if (usuarios.lista.some(u => normalizarCorreo(datosUsuario(u.id)?.seguridad?.correo) === normalizarCorreo(correo))) { aviso('Ya hay una cuenta con ese correo.'); return; }
    const lectura = await leerCodigo(codigo);
    if (!lectura.ok) { aviso(lectura.error); return; }
    const seguridad = await construirSeguridad({ clave, correo });
    const inicio = hoy();
    const expira = lectura.dias > 0 ? sumarDiasIso(inicio, lectura.dias) : null;
    const nuevoId = crearUsuario({
      nombre, avatar: 'ico:' + LISTA_ICONOS[usuarios.lista.length % LISTA_ICONOS.length], color: usuarios.lista.length % COLORES.length,
      seguridad, beta: { etiqueta: etiquetaDuracion(lectura.dias), codigo, inicio, expira },
    });
    if (await entrarComo(nuevoId)) toast(lectura.dias
      ? `¡Bienvenido! Tienes ${etiquetaDuracion(lectura.dias)} de acceso de prueba `
      : '¡Bienvenido! Acceso de prueba sin límite', { ms: 7000 });
    return;
  }
  if (ev.target.id === 'formBetaRenovar') {
    if (enviandoBetaRenovar) return;
    const aviso = t => { const el = $('#avisoBeta'); if (el) el.textContent = t; };
    const codigo = String(f.get('codigo') || '').trim();
    if (modoNube()) {
      if (!codigo) { aviso('Pega tu código de invitación.'); return; }
      // Un solo canje por envío: evita consumir/consultar el código dos veces.
      const btn = ev.submitter || ev.target.querySelector('button[type="submit"]');
      const textoOriginal = btn ? btn.textContent : '';
      enviandoBetaRenovar = true;
      if (btn) { btn.disabled = true; btn.textContent = 'Canjeando…'; }
      try {
        const r = await canjearBetaNube(codigo);
        let perfil = null;
        try { perfil = await miPerfilNube(); } catch { perfil = null; }
        if (!await adoptarPerfilNube(usuarios.activo, perfil, usuarioNube())) {
          aviso(identidadMotivo);
          return;
        }
        ir(estado.plan ? 'hoy' : 'bienvenida');
        const dias = Number(r?.dias ?? r?.beta?.dias ?? 0);
        toast(dias ? `¡Acceso de prueba activoda! Tienes ${etiquetaDuracion(dias)} de acceso ` : '¡Acceso de prueba activoda!', { ms: 7000 });
      } catch (e) { aviso(traducirErrorNube(e.message)); }
      finally {
        enviandoBetaRenovar = false;
        if (btn && document.body.contains(btn)) { btn.disabled = false; btn.textContent = textoOriginal; }
      }
      return;
    }
    const lectura = await leerCodigo(f.get('codigo'));
    if (!lectura.ok) { aviso(lectura.error); return; }
    const u = usuarioActual();
    const inicio = hoy();
    u.beta = {
      etiqueta: etiquetaDuracion(lectura.dias),
      codigo: String(f.get('codigo') || '').trim(),
      inicio,
      expira: lectura.dias > 0 ? sumarDiasIso(inicio, lectura.dias) : null,
    };
    guardarUsuarios();
    ir(estado.plan ? 'hoy' : 'bienvenida');
    toast(lectura.dias ? `¡Acceso de prueba reactivado! Tienes ${etiquetaDuracion(lectura.dias)} más ` : '¡Acceso de prueba reactivado sin límite!', { ms: 7000 });
    return;
  }
  if (ev.target.id === 'formRecIdent') {
    const u = usuarioPorCorreo(f.get('correo')) || usuarioPorNombre(f.get('usuarioNombre'));
    if (!u || !datosUsuario(u.id).seguridad?.activa) {
      $('#avisoRec').textContent = 'No encuentro ninguna cuenta con esos datos.';
      return;
    }
    recuperacionProc.usuario = u.id;
    ui.recMetodo = null;
    render();
    return;
  }
  if (ev.target.id === 'formPregunta') {
    if (await verificarRespuesta(f.get('respuesta'))) { recuperacionProc.ok = true; render(); }
    else $('#avisoRec').textContent = 'Esa respuesta no es correcta.';
    return;
  }
  if (ev.target.id === 'formCodigo') {
    const c = String(f.get('codigo') || '').trim();
    if (recuperacionProc.codigo && c === recuperacionProc.codigo && Date.now() < recuperacionProc.expira) { recuperacionProc.ok = true; render(); }
    else $('#avisoRec').textContent = 'Código incorrecto o caducado. Genera uno nuevo.';
    return;
  }
  if (ev.target.id === 'formMaestro') {
    const c = String(f.get('maestro') || '').trim().toUpperCase();
    if (c && c === String(seguridadRecuperacion()?.maestro || '').toUpperCase()) { recuperacionProc.ok = true; render(); }
    else $('#avisoRec').textContent = 'Ese código maestro no es correcto.';
    return;
  }
  if (ev.target.id === 'formNuevaClave') {
    const clave = String(f.get('clave') || ''), clave2 = String(f.get('clave2') || '');
    if (clave.length < 4) { $('#avisoRec').textContent = 'Usa al menos 4 caracteres.'; return; }
    if (clave !== clave2) { $('#avisoRec').textContent = 'Las dos contraseñas no coinciden.'; return; }
    const id = recuperacionProc.usuario || usuarios.activo;
    const salt = nuevoSalt();
    const nueva = { ...(seguridadRecuperacion() || {}), salt, hash: await hashClave(clave, salt), actualizado: new Date().toISOString() };
    if (id === usuarios.activo) { estado.seguridad = nueva; guardar(); }
    else { const d = cargar(id); d.seguridad = nueva; localStorage.setItem(claveDe(id), JSON.stringify(d)); }
    recuperacionProc.ok = false; recuperacionProc.codigo = null; recuperacionProc.usuario = null; ui.recMetodo = null;
    if (await entrarComo(id)) toast('Contraseña actualizada. ¡Dentro!');
    return;
  }
  if (ev.target.id === 'formSeguridad') {
    const clave = String(f.get('clave') || ''), clave2 = String(f.get('clave2') || '');
    if (clave.length < 4) { avisoCampo('#avisoSeg', 'Usa al menos 4 caracteres.'); return; }
    if (clave !== clave2) { avisoCampo('#avisoSeg', 'Las dos contraseñas no coinciden.'); return; }
    if (!String(f.get('respuesta') || '').trim()) { avisoCampo('#avisoSeg', 'Escribe una respuesta a la pregunta.'); return; }
    if (!String(f.get('correo') || '').trim()) { avisoCampo('#avisoSeg', 'Escribe tu correo para poder recuperar la contraseña.'); return; }
    await crearSeguridad({ clave, pregunta: f.get('pregunta'), respuesta: f.get('respuesta'), correo: f.get('correo') });
    desbloqueado = true; guardar(); render();
    toast('Contraseña activada');
    return;
  }
  if (ev.target.id === 'formCambiarClave') {
    if (!await verificarClave(f.get('actual'))) { toast('La contraseña actual no es correcta'); return; }
    const clave = String(f.get('clave') || ''), clave2 = String(f.get('clave2') || '');
    if (clave.length < 4) { toast('Usa al menos 4 caracteres'); return; }
    if (clave !== clave2) { toast('Las dos contraseñas no coinciden'); return; }
    const salt = nuevoSalt();
    estado.seguridad = { ...estado.seguridad, salt, hash: await hashClave(clave, salt), actualizado: new Date().toISOString() };
    guardar(); cerrarModal(); render();
    toast('Contraseña cambiada');
    return;
  }
  if (ev.target.id === 'formCambiarPregunta') {
    const respuesta = String(f.get('respuesta') || '').trim();
    if (!respuesta) { toast('Escribe una respuesta'); return; }
    const correo = String(f.get('correo') || '').trim();
    if (!correo) { toast('Escribe tu correo de recuperación'); return; }
    estado.seguridad = {
      ...estado.seguridad,
      pregunta: Number(f.get('pregunta')) || 0,
      respuesta: await hashClave(normalizarResp(respuesta), estado.seguridad.salt),
      correo,
    };
    guardar(); cerrarModal(); render();
    toast('Datos de recuperación actualizados');
    return;
  }
  // ---- Ejercicios propios ----
  if (ev.target.id === 'formEjercicio') {
    const nombre = String(f.get('nombre') || '').trim();
    if (!nombre) { toast('Ponle un nombre al ejercicio'); return; }
    const musculos = f.getAll('musculos');
    if (!musculos.length) { toast('Elige al menos un músculo'); return; }
    const equipo = f.getAll('equipo');
    const datos = {
      nombre, patron: String(f.get('patron') || 'empuje_h'), musculos,
      equipo, // lista vacía = peso corporal
      compuesto: f.get('compuesto') === 'si',
      tipo: f.get('tipo') === 'tiempo' ? 'tiempo' : 'reps',
      desc: String(f.get('desc') || '').trim().slice(0, 300),
      maquinaCustom: String(f.get('maquinaCustom') || '').trim(),
      lineaCustom: String(f.get('lineaCustom') || '').trim(),
      musculoCustom: String(f.get('musculoCustom') || '').trim(),
      ajusteCustom: String(f.get('ajusteCustom') || '').trim(),
      videoCustom: idYouTube(f.get('videoCustom')) || String(f.get('videoCustom') || '').trim(),
    };
    const tecPrevia = (estado.ejerciciosPropios || []).find(x => x.id === ev.target.dataset.id)?.tecnica || {};
    const tecnica = { ...tecPrevia };
    const tecSet = (campo, valor, vocab) => { if (valor && vocab[valor]) tecnica[campo] = valor; else delete tecnica[campo]; };
    tecSet('implemento', String(f.get('tecImplemento') || ''), TECNICA_VOCAB.implemento);
    tecSet('posicion', String(f.get('tecPosicion') || ''), TECNICA_VOCAB.posicion);
    tecSet('agarre', String(f.get('tecAgarre') || ''), TECNICA_VOCAB.agarre);
    const inc = f.get('tecInclinacion');
    if (inc !== '' && inc !== null && Number.isFinite(Number(inc))) tecnica.inclinacion = Number(inc); else delete tecnica.inclinacion;
    if (Object.keys(tecnica).length) datos.tecnica = tecnica;
    const idEdit = ev.target.dataset.id;
    if (idEdit) {
      const e = (estado.ejerciciosPropios || []).find(x => x.id === idEdit);
      if (e) Object.assign(e, datos);
    } else {
      let id = slugEjercicio(nombre) || ('propio-' + Date.now().toString(36));
      if (porId[id]) id += '-' + Math.random().toString(36).slice(2, 5);
      estado.ejerciciosPropios = estado.ejerciciosPropios || [];
      estado.ejerciciosPropios.push({ id, ...datos, propio: true });
    }
    sincronizarPropios();
    guardar();
    ir('ejercicios/mios');
    toast(idEdit ? 'Ejercicio actualizado' : 'Ejercicio creado');
    return;
  }
  // ---- Añadir alimento con la cantidad elegida en el buscador ----
  if (ev.target.id === 'formAlimento') {
    const a = alimentoPorId(ev.target.dataset.id);
    if (!a) { cerrarModal(); return; }
    const gramos = Math.max(1, Math.round(Number(f.get('gramos')) || 0));
    const comida = COMIDAS[String(f.get('comida'))] ? String(f.get('comida')) : ui.comidaSel;
    cerrarModal();
    anadirEntrada(comida, {
      id: a.id, nombre: a.nombre, gramos,
      marca: a.marca || '', ean: a.ean || '', origen: a.origen || '',
      macros100: macros100De(a),
      micros100: { ...(a.micros100 || {}) },
    });
    toast(`${a.nombre} añadido a ${COMIDAS[comida].nombre}`);
    return;
  }
  // ---- Cantidad de una toma de suplemento (recalcula con el motor común) ----
  if (ev.target.id === 'formCantidadSuplemento') {
    const entrada = (estado.comidas[diaNutri()]?.[ev.target.dataset.comida] || [])[Number(ev.target.dataset.i)];
    if (entrada) {
      // El snapshot de la toma es la única fuente: ni se consulta la ficha
      // actual ni se inventan equivalencias que la ficha no declaró.
      const actualizada = recalcularToma(entrada, f.get('cantidad'), String(f.get('unidad') || ''));
      if (actualizada) Object.assign(entrada, actualizada);
      guardar();
    }
    cerrarModal(); render();
    toast('Cantidad actualizada');
    return;
  }
  // ---- Cantidad de una entrada del diario ----
  if (ev.target.id === 'formCantidad') {
    const comida = ev.target.dataset.comida;
    const entrada = (estado.comidas[diaNutri()]?.[comida] || [])[Number(ev.target.dataset.i)];
    if (entrada) {
      if (entrada.tipo === 'receta') entrada.racion = Math.max(0.25, Number(f.get('racion')) || 1);
      else entrada.gramos = Math.max(1, Math.round(Number(f.get('gramos')) || 0));
      guardar();
    }
    cerrarModal(); render();
    toast('Cantidad actualizada');
    return;
  }
  // ---- Cambiar una entrada de comida dentro del mismo día ----
  if (ev.target.id === 'formMoverComida') {
    const origen = ev.target.dataset.comida;
    const idx = Number(ev.target.dataset.i);
    const destino = String(f.get('comida'));
    if (!COMIDAS[destino]) { cerrarModal(); return; }
    moverEntrada(origen, idx, destino);
    cerrarModal();
    toast(destino === origen ? 'La entrada ya estaba en esa comida' : `Movido a ${COMIDAS[destino].nombre}`);
    return;
  }
  if (ev.target.id === 'formUsuario') {
    const nombre = String(f.get('nombre') || '').trim();
    if (!nombre) { toast('Escribe un nombre'); return; }
    const avatar = String(f.get('avatar') || '').trim() || '🙂';
    const colorSel = String(f.get('color') || '0');
    const color = colorSel === 'custom' ? (String(f.get('colorCustom') || '').trim() || 0) : (Number(colorSel) || 0);
    const id = ev.target.dataset.id;
    if (usuarios.lista.some(u => u.id !== id && u.nombre.toLowerCase() === nombre.toLowerCase())) { toast('Ya hay un usuario con ese nombre'); return; }
    if (id) {
      const u = usuarios.lista.find(x => x.id === id);
      Object.assign(u, { nombre, avatar, color });
      if (u && ev.target.querySelector('[name=admin]')) u.admin = f.get('admin') === 'si';
      if (u && ev.target.querySelector('[name=esBeta]')) {
        if (f.get('esBeta') === 'si') {
          const dias = Math.max(0, Math.min(3650, Math.floor(Number(f.get('betaDias')) || 0)));
          u.beta = {
            etiqueta: etiquetaDuracion(dias),
            codigo: u.beta?.codigo || '',
            inicio: u.beta?.inicio || hoy(),
            expira: dias > 0 ? sumarDiasIso(hoy(), dias) : null,
          };
        } else {
          delete u.beta;
        }
      }
      guardarUsuarios();
      // Cuenta en la nube: el perfil también se guarda en el servidor
      // (perfiles), si no al volver a entrar se recuperaba el anterior y
      // el cambio de icono, foto o color se perdía.
      if (modoNube() && u.nube && u.id === usuarioNube()?.id) {
        const campos = { nombre, color: colorParaNube(color) };
        // La foto subida ya viene reducida a 256 px; aun así, si el texto
        // de la imagen es enorme no se sube y se avisa, sin perderla aquí.
        const fotoEnorme = /^data:image\//i.test(avatar) && avatar.length > 300000;
        if (!fotoEnorme) campos.avatar = avatar;
        try {
          await actualizarMiPerfilNube(campos);
          ir('ajustes');
          toast(fotoEnorme
            ? 'Perfil guardado, pero la foto es demasiado grande para tu cuenta: se queda solo en este dispositivo y al volver a entrar puede volver el icono anterior. Elige una foto más sencilla o un icono.'
            : 'Perfil guardado en tu cuenta', { ms: fotoEnorme ? 9000 : undefined });
        } catch (e) {
          ir('ajustes');
          toast(`Guardado en este dispositivo, pero no en tu cuenta: ${traducirErrorNube(e.message)} Al volver a entrar puede volver el perfil anterior; inténtalo de nuevo con conexión.`, { ms: 9000 });
        }
        return;
      }
      ir('usuarios'); toast('Usuario actualizado');
      return;
    }
    // Cuenta nueva: contraseña, correo y medidas obligatorias.
    const clave = String(f.get('clave') || ''), clave2 = String(f.get('clave2') || '');
    const correo = String(f.get('correo') || '').trim();
    if (clave.length < 4) { toast('Usa al menos 4 caracteres en la contraseña'); return; }
    if (clave !== clave2) { toast('Las dos contraseñas no coinciden'); return; }
    if (!correo) { toast('Escribe tu correo: lo usaré para recuperar tu contraseña'); return; }
    if (usuarios.lista.some(u => normalizarCorreo(datosUsuario(u.id)?.seguridad?.correo) === normalizarCorreo(correo))) { toast('Ya hay una cuenta con ese correo'); return; }
    if (f.get('declaraMayorEdad') !== 'si') { toast('DanTal es solo para mayores de 18 años'); return; }
    if (f.get('aceptaPolitica') !== 'si') { toast('Para crear la cuenta tienes que aceptar la política de privacidad'); return; }
    const nutricion = nutricionDeForm(f);
    if (!nutricion.sexo || !nutricion.peso || !nutricion.altura || !nutricion.edad) { toast('Completa tu sexo, tu peso, tu altura y tu edad'); return; }
    if (nutricion.edad < 18) { toast('DanTal es solo para mayores de 18 años'); return; }
    const seguridad = await construirSeguridad({ clave, correo });
    const nuevoId = crearUsuario({
      nombre, avatar, color, nutricion, seguridad,
      medidas: [{ fecha: hoy(), peso: nutricion.peso, nota: 'Peso inicial' }],
      rgpd: registrarConsentimiento(true),
      admin: !hayDueno(),
    });
    if (await entrarComo(nuevoId)) toast(`Cuenta de ${nombre} creada. Vamos a preparar su programa.`, { ms: 6000 });
    return;
  }
  if (ev.target.id === 'formIncidencia') {
    const titulo = String(f.get('titulo') || '').trim();
    const texto = String(f.get('texto') || '').trim();
    if (!titulo) { toast('Ponle un título'); return; }
    if (!texto) { toast('Cuéntame un poco más'); return; }
    const item = nuevaIncidencia({
      tipo: f.get('tipo') === 'problema' ? 'problema' : 'idea',
      categoria: String(f.get('categoria') || 'otro'),
      titulo, texto, autorId: usuarioActual().id, autorNombre: usuarioActual().nombre,
      pantalla: ui.incOrigen || ruta(), versionApp: APP_VERSION,
    });
    ev.target.reset();
    await tramitarIncidencia(item);
    await sincronizarIncidencias();
    return;
  }
  if (ev.target.id === 'formIncAprobar') {
    const id = ev.target.dataset.id;
    const respuesta = String(f.get('respuesta') || '').trim() || 'He revisado tu mensaje y ya está solucionado. ¡Gracias por avisar!';
    const item = decidirPermiso(id, true, { respuesta });
    cerrarModal();
    if (item?.autorId) avisarA(item.autorId, { tipo: 'resuelta', icono: 'brillo', titulo: 'Tu mensaje ya está resuelto', texto: respuesta });
    render();
    toast('Resuelto y avisado');
    return;
  }
  if (ev.target.id === 'formVideo') {
    const vid = idYouTube(f.get('url'));
    if (!vid) { toast('Ese enlace no parece de YouTube. Copia el enlace del vídeo y pégalo.'); return; }
    estado.videos = { ...(estado.videos || {}), [ev.target.dataset.id]: vid };
    guardar(); cerrarModal(); render(); toast('Vídeo guardado');
    return;
  }
  if (ev.target.id === 'formMedida') {
    guardarMedida(f);
    return;
  }
  if (ev.target.id === 'formPeso') {
    guardarMedida(f, { soloPeso: true });
    return;
  }
  if (ev.target.id === 'formPasos') {
    guardarPasos(f);
    return;
  }
  if (ev.target.id === 'formSaludFuente') {
    estado.saludUrl = String(f.get('url') || '').trim();
    guardar(); render();
    toast(estado.saludUrl ? 'Dirección guardada. Traeré los datos solo, cada vez que abras la app.' : 'Sincronización automática desactivada');
    return;
  }
  if (ev.target.id === 'formCoach' || ev.target.id === 'formCoachHoja') {
    const q = String(f.get('q') || '');
    // coachEnviar() limpia el campo al enviar y, si la IA falla, devuelve
    // la pregunta al campo para reintentarla sin perderla.
    await coachEnviar(q);
    return;
  }
  if (ev.target.id === 'formCoachIA') {
    const proveedor = String(f.get('proveedor') || '');
    if (!proveedor) { borrarConfig(); ui.coachIAOk = null; render(); toast('Coach en modo local'); return; }
    const clave = String(f.get('clave') || '').trim();
    if (!clave) { toast('Pega tu clave de la API'); return; }
    guardarConfig({ proveedor, clave, modelo: String(f.get('modelo') || '') });
    ui.coachIAOk = null; render();
    toast('Clave guardada. Prueba la conexión');
    return;
  }
  // ---- Running ----
  if (ev.target.id === 'formCarrera') {
    const objetivo = String(f.get('objetivo') || '');
    if (!OBJETIVOS_CARRERA[objetivo]) { toast('Elige un objetivo para tu plan'); return; }
    const nivel = String(f.get('nivel') || '');
    if (!NIVELES_CARRERA[nivel]) { toast('Elige tu experiencia corriendo'); return; }
    const dias = f.getAll('dias').map(Number).filter(n => n >= 0 && n <= 6);
    if (!dias.length) { toast('Elige al menos un día para correr'); return; }
    if (dias.length > 6) { toast('Deja al menos un día de descanso a la semana'); return; }
    const semanas = Number(f.get('semanas')) || OBJETIVOS_CARRERA[objetivo].semanas;
    if (!DURACIONES.includes(semanas)) { toast('Elige una duración válida'); return; }
    const inicio = String(f.get('inicio') || hoy());
    const marcaDist = String(f.get('marcaDist') || '');
    const marcaTiempo = String(f.get('marcaTiempo') || '');
    let marca = null, ritmo = null;
    if (marcaDist) {
      const dist = DISTANCIAS.find(d => d.id === marcaDist);
      const seg = leerTiempo(marcaTiempo);
      if (!dist || !seg) { toast('Revisa tu marca: elige distancia y escribe un tiempo válido'); return; }
      marca = { dist: dist.id, km: dist.km, seg };
      ritmo = facilDesdeMarca(dist.km, seg);
    }
    if (carPlan() && !await confirmar('Se creará un plan nuevo desde la fecha elegida. Las carreras que ya has registrado se conservan.', { titulo: '¿Regenerar el plan de running?', ok: 'Regenerar' })) return;
    const perfil = { objetivo, nivel, dias, semanas, inicio, ritmo, marca };
    estado.carrera = { perfil, plan: generarPlanCarrera(perfil), hechas: carHechas() };
    estado.carreraEnCurso = null;
    guardar();
    ir('carrera');
    toast('Plan de running creado');
    return;
  }
  if (ev.target.id === 'formCarreraReg') {
    const sesionId = ev.target.dataset.id || null;
    const fecha = String(f.get('fecha') || hoy());
    const km = Number(String(f.get('km') || '').replace(',', '.')) || 0;
    const seg = leerTiempo(String(f.get('tiempo') || ''));
    const sensacion = String(f.get('sensacion') || 'bien');
    if (!km && !seg) { toast('Anota al menos la distancia o el tiempo'); return; }
    guardarCarreraHecha({ sesionId, fecha, km, seg, sensacion });
    return;
  }
  if (ev.target.id === 'formPerfil') {
    const diasSemana = f.getAll('diasSemana').map(Number);
    if (!diasSemana.length) { avisoCampo('#avisoDias', 'Elige al menos un día de entrenamiento.'); return; }
    if (diasSemana.length > 6) { avisoCampo('#avisoDias', 'Deja al menos un día de descanso a la semana.'); return; }
    const frecuencia = f.get('frecuencia') === 'auto' ? 'auto' : Number(f.get('frecuencia'));
    if (!frecuenciaPosible(frecuencia, diasSemana.length)) { avisoCampo('#avisoFrec', textoFrecImposible(frecuencia, diasSemana.length)); return; }
    const perfil = {
      objetivo: f.get('objetivo'), nivel: f.get('nivel'), diasSemana, frecuencia, duracion: Number(f.get('duracion')),
      lugar: f.get('lugar'), equipo: f.getAll('equipo'), enfoque: f.getAll('enfoque'), inicio: f.get('inicio') || hoy(),
      ...(estado.perfil?.equipamiento ? { equipamiento: estado.perfil.equipamiento } : {}),
      ...(estado.perfil?.equipamientoExtras?.length ? { equipamientoExtras: estado.perfil.equipamientoExtras } : {}),
    };
    const nuevo = !estado.plan;
    if (!nuevo && !await confirmar('Se creará un programa nuevo desde la fecha elegida. Tu historial y tus récords se conservan.', { titulo: '¿Regenerar el programa?', ok: 'Regenerar' })) return;
    regenerar(perfil);
    if (nuevo) {
      estado.nutricion = {
        ...(estado.nutricion || NUTRICION_DEF),
        objetivo: NUTRI_DE_OBJETIVO[perfil.objetivo] || 'mantener',
        actividad: actividadPorDias(diasSemana.length),
      };
    }
    guardar();
    // El cuestionario ya no impone objetivos: calcula una propuesta con el
    // motor de la Parte 1 y deja que la persona la revise y acepte.
    mostrarPropuestaInicial();
    ui.semanaVista = null;
    ir('inicio');
    toast(nuevo ? '¡Tu programa está listo! Aquí verás cada día qué te toca.' : 'Programa actualizado', { ms: 5000 });
  } else if (ev.target.id === 'formCarta') {
    const musculos = f.getAll('musculos');
    if (!musculos.length) { toast('Elige al menos un músculo.'); return; }
    const lugar = f.get('lugar');
    const s = sesionALaCarta({
      musculos, nombre: f.get('nombre') || 'Mi sesión', duracion: Number(f.get('duracion')),
      lugar: lugar === 'gimnasio' ? 'gimnasio' : 'casa', equipo: lugar === 'casa' ? estado.perfil.equipo : [],
    }, estado.perfil, { frescura: frescuraMuscular(estado.historial || []) });
    ui.cartaPrev = { ...s, musculos };
    render();
    $('#cartaPrev')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// =====================================================================
// Temporizadores
// =====================================================================
const temporizador = { fin: 0, total: 0, id: null };

// Corrección 2.41: la hoja grande es un <dialog> modal (capa superior
// del navegador) y la barra mini un popover manual, también en la capa
// superior. La hoja position:fixed de la 2.40 no aparecía donde Daniel
// marcaba la serie en su PWA Android: tenía que deslizar hasta el final
// de la sesión para verla. En la capa superior es imposible que quede
// al final del documento o tras el teclado.
function mostrarMiniDescanso() {
  const m = $('#descansoMini');
  m.hidden = false;
  if (typeof m.showPopover === 'function' && !m.matches(':popover-open')) m.showPopover();
}
function ocultarMiniDescanso() {
  const m = $('#descansoMini');
  if (typeof m.hidePopover === 'function' && m.matches(':popover-open')) m.hidePopover();
  m.hidden = true;
}
function abrirDescansoGrande() {
  const d = $('#descanso');
  ocultarMiniDescanso();
  // Cierra el teclado si estaba abierto editando kilos y repeticiones: la hoja
  // debe verse entera en la zona visible, sin desplazar la página.
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  if (!d.open) d.showModal();
  $('[data-a="descAmpliar"]').setAttribute('aria-expanded', 'true');
  // Foco en la propia hoja, no en un botón: Intro no salta ni minimiza
  // por accidente y el lector de pantalla anuncia el diálogo.
  d.tabIndex = -1;
  d.focus({ preventScroll: true });
}
function minimizarDescanso() {
  const d = $('#descanso');
  if (d.open) d.close();
  mostrarMiniDescanso();
  const ampliar = $('[data-a="descAmpliar"]');
  ampliar.setAttribute('aria-expanded', 'false');
  ampliar.focus({ preventScroll: true });
}
function ampliarDescanso() { abrirDescansoGrande(); }
// Escape (o tocar el fondo atenuado) minimiza: nunca se pierde el descanso.
$('#descanso').addEventListener('cancel', e => { e.preventDefault(); minimizarDescanso(); });
$('#descanso').addEventListener('click', e => { if (e.target === e.currentTarget) minimizarDescanso(); });

function empezarDescanso(seg, siguiente, etiqueta = 'Descanso', deshacer = null) {
  temporizador.deshacer = deshacer;
  $('#descDeshacer').hidden = !deshacer;
  temporizador.fin = Date.now() + seg * 1000;
  temporizador.total = seg;
  clearInterval(temporizador.id);
  temporizador.id = setInterval(tic, 200);
  $('#descansoEtq').textContent = etiqueta;
  $('#descansoSig').textContent = siguiente ? `Después: ${siguiente}` : '';
  abrirDescansoGrande(); // siempre en grande al empezar, donde esté Daniel
  tic();
}
function pararDescanso() {
  clearInterval(temporizador.id);
  temporizador.id = null;
  const d = $('#descanso');
  if (d.open) d.close();
  ocultarMiniDescanso();
  revisarAvisoActualizacion(); // 2.78: sin descanso ni sesión, el aviso en espera reaparece
}
function tic() {
  const quedan = Math.max(0, (temporizador.fin - Date.now()) / 1000);
  const txt = fmtSeg(Math.ceil(quedan));
  $('#descansoTxt').textContent = txt;
  $('#descansoMiniTxt').textContent = txt;
  $('#descansoAnillo').style.setProperty('--p', Math.min(1, quedan / temporizador.total));
  if (quedan <= 3 && quedan > 0 && Math.ceil(quedan) !== tic.ultimo) { tic.ultimo = Math.ceil(quedan); pitido(660, 0.08); }
  if (quedan <= 0) { pararDescanso(); avisar(); }
}

let audio;
function pitido(freq = 880, dur = 0.15, retraso = 0) {
  try {
    audio = audio || new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq; o.connect(g); g.connect(audio.destination);
    g.gain.setValueAtTime(0.2, audio.currentTime + retraso);
    o.start(audio.currentTime + retraso); o.stop(audio.currentTime + retraso + dur);
  } catch { /* sin audio */ }
}
function avisar() { navigator.vibrate?.([200, 100, 200]); pitido(880, 0.15); pitido(880, 0.15, 0.25); }

// Tabata: 8 rondas de 20 s trabajo + 10 s descanso.
function tabata(i, k) {
  let ronda = 1, trabajo = true, fin = Date.now() + 20000;
  const ov = $('#tabata');
  ov.hidden = false;
  pitido(990, 0.2);
  const id = setInterval(() => {
    const q = Math.max(0, (fin - Date.now()) / 1000);
    ov.className = 'tabata ' + (trabajo ? 'trabajo' : 'pausa');
    ov.innerHTML = `<p>Ronda ${ronda} de 8</p><b>${Math.ceil(q)}</b><p>${trabajo ? '¡DALE!' : 'Descansa'}</p><button class="btn sec" id="tabataStop">Parar</button>`;
    if (q <= 0) {
      if (trabajo) { trabajo = false; fin = Date.now() + 10000; pitido(440, 0.2); }
      else if (ronda < 8) { ronda++; trabajo = true; fin = Date.now() + 20000; pitido(990, 0.2); }
      else { acabar(8); }
    }
  }, 200);
  function acabar(rondas) {
    clearInterval(id); ov.hidden = true; avisar();
    const r = estado.enCurso.ejercicios[i].series[k];
    r.reps = rondas; r.hecho = true; marcarSesionCambiada(); guardar(); render();
  }
  ov.onclick = e => { if (e.target.id === 'tabataStop') acabar(trabajo ? ronda - 1 : ronda); };
}

// Cronómetro de la sesión.
function actualizarCrono() {
  const c = $('#crono');
  if (c && estado.enCurso) c.textContent = fmtSeg(tiempoSesion()) + (estado.enCurso.pausado ? ' · en pausa' : '');
}
setInterval(() => { actualizarCrono(); actualizarCronoCarrera(); }, 1000);

// Recordatorios: comprueba cada minuto si toca entrenar hoy.
function comprobarRecordatorio() {
  const a = estado.ajustes;
  if (!a.recordatorio || !estado.plan || a.avisado === hoy()) return;
  const ahora = new Date();
  const [h, m] = a.hora.split(':').map(Number);
  if (ahora.getHours() * 60 + ahora.getMinutes() < h * 60 + m) return;
  const c = agenda().find(x => x.fecha === hoy() && x.estado !== 'hecha');
  if (!c || estado.enCurso) return;
  a.avisado = hoy(); guardar();
  const texto = `Hoy toca ${estado.plan.sesiones[c.sesion].nombre}. ¡Vamos!`;
  if ('Notification' in window && Notification.permission === 'granted') {
    navigator.serviceWorker?.ready.then(r => r.showNotification('MiEntrenamiento', { body: texto, icon: 'icons/icono-192.png', tag: 'recordatorio' }))
      .catch(() => new Notification('MiEntrenamiento', { body: texto }));
  }
}
setInterval(comprobarRecordatorio, 60000);

// Recordatorios corporales: funcionan con la PWA abierta o instalada, sin
// servidor. Se marcan como avisados solo los que se han emitido de verdad.
function comprobarRecordatoriosCorporales() {
  const cfg = normalizarRecordatoriosCorporales(estado.ajustes?.recordatoriosCorporales);
  if (!TIPOS_RECORDATORIO.some(tipo => cfg[tipo].activo)) return;
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const ad = adaptacionEstado();
  const medidas = medidasDe();
  const decisiones = ad.historial.filter(p => p?.decididaEn).map(p => p.decididaEn).sort();
  const contexto = {
    hoy: hoy(),
    ultimoPeso: ultimoPeso()?.fecha || null,
    ultimaMedida: medidas.length ? medidas[medidas.length - 1].fecha : null,
    aceptadoEn: estado.nutricion?.objetivos?.aceptadoEn || null,
    ultimaDecision: decisiones.pop() || null,
    ultimaRevision: ad.ultimoAnalisis?.generado || null,
    avisado: estado.ajustes.avisadoAdaptacion || {},
  };
  const debidos = proximosRecordatorios(cfg, contexto);
  if (!debidos.length) return;
  estado.ajustes.avisadoAdaptacion = estado.ajustes.avisadoAdaptacion || {};
  debidos.forEach(r => {
    estado.ajustes.avisadoAdaptacion[r.tipo] = r.clave;
    const opciones = { body: r.motivo, icon: 'icons/icono-192.png', tag: `recordatorio-${r.tipo}` };
    navigator.serviceWorker?.ready
      .then(reg => reg.showNotification('MiEntrenamiento', opciones))
      .catch(() => new Notification('MiEntrenamiento', opciones));
  });
  guardar();
}
setInterval(comprobarRecordatoriosCorporales, 60000);

// Mensaje de error junto a un campo del formulario.
function avisoCampo(sel, texto) {
  const el = $(sel);
  el.textContent = texto; el.classList.add('error');
  el.closest('fieldset')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Enter en los campos de una serie la marca como hecha.
document.addEventListener('keydown', ev => {
  const d = ev.target.dataset;
  if (ev.key === 'Enter' && d?.a === 'dato' && ev.target.closest('.guiado')) {
    ev.preventDefault();
    ev.target.dispatchEvent(new Event('input', { bubbles: true }));
    marcarSerie(Number(d.i), Number(d.k));
  }
});

// Mantiene la pantalla encendida durante la sesión (si el navegador lo permite).
let bloqueo = null;
async function pantallaEncendida() {
  const quiere = !!estado.enCurso && !estado.enCurso.pausado && document.visibilityState === 'visible';
  try {
    if (quiere && !bloqueo && 'wakeLock' in navigator) { bloqueo = await navigator.wakeLock.request('screen'); bloqueo.onrelease = () => { bloqueo = null; }; }
    if (!quiere && bloqueo) { await bloqueo.release(); bloqueo = null; }
  } catch { /* no disponible */ }
}
document.addEventListener('visibilitychange', () => {
  pantallaEncendida();
  if (document.visibilityState === 'hidden') {
    // Al salir, se envía lo que quede pendiente para no perder nada.
    const uid = usuarioNube()?.id;
    if (cuentaNubeActiva(uid) && (nubeTimers.has(uid) || nubePendienteDe(uid))) {
      cancelarTimerNube(uid);
      subirDatosNube();
    }
  } else if (document.visibilityState === 'visible') {
    // Al volver, se comprueba si hay cambios más nuevos en la nube.
    if (modoNube() && desbloqueado && usuarioActual()?.nube && !estado.enCurso) {
      sincronizarDatosNube().then(r => {
        restaurarChatCoach();
        if (r === 'bajado') { render(); toast('Datos actualizados desde la nube'); }
        else if (r === 'conflicto') toast('Conflicto entre este dispositivo y la nube: revísalo en Perfil → Tus datos.', { ms: 9000 });
      });
    }
    // Si la beta ha caducado mientras la app estaba abierta, se bloquea al volver.
    if (betaCaducada() && !soyDueno() && ruta() !== 'beta/fin') render();
  }
});

// La primera vez que se usa la app explica cómo ver las ayudas.
function consejoAyudas(tab) {
  if (estado.ajustes.consejoVisto || tab === 'bienvenida' || tab === 'login' || tab === 'recuperar' || !estado.plan) return;
  estado.ajustes.consejoVisto = true; guardar();
  const tactil = matchMedia('(pointer: coarse)').matches;
  setTimeout(() => toast(`Consejo: ${tactil ? 'mantén pulsado' : 'pasa el ratón por'} un botón para ver qué hace, y toca ⓘ para saber cómo funciona cada parte.`, { ms: 8000 }), 1200);
}

// La sección de suplementos usa el mismo modal, toast y confirmación que el
// resto de la app. Los listeners se registran una sola vez dentro del módulo.
configurarBuscadorSuplementos(buscarSuplementos);
// Análisis fotográfico (Cámara Mágica): mismo modal/toast/render y mismo motor nutricional.
// Se pasa `analizarImagen` desde llm.js (clave propia → servidor) para visión real.
configurarFotoComidaUI({
  esc, fmtDec, fmtNum, hoy, modal, cerrarModal, toast, render,
  COMIDAS, entradasDelDia, anadirEntrada, buscarAlimentos, alimentoPorId,
  analizarImagen,
});
configurarSuplementosUI({
  esc, fmtDec, fmtNum, hoy, modal, cerrarModal, toast, render,
  COMIDAS, entradasDelDia, anadirSuplementoAlDiario,
  confirmar: async (texto, cb) => {
    const ok = await confirmar(texto, { titulo: '¿Borrar la ficha?', ok: 'Borrar', peligro: true });
    await cb(ok);
  },
});

// =====================================================================
// Arranque
// =====================================================================
iniciarConexion();
aplicarCacheGlobales();
cargarContenidos();
cargarCatalogos();
capturarRecuperacionNubeDesdeUrl();
arrancandoNube = modoNube() && haySesionNube();
await cerrarPuertaIdentidades(usuarios.activo, estado);
render();
refrescarCiencia();
comprobarRecordatorio();
if (arrancandoNube) restaurarSesionNube();
