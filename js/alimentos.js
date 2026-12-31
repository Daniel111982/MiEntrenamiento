// Base de datos de alimentos, comidas y recetas de DanTal.
// Valores por 100 g de alimento (kcal, proteína, carbohidratos, grasa y fibra en gramos).
// «porcion» es una ración habitual orientativa en gramos.

// Los vitaminas y minerales declarados por Open Food Facts se definen en el escáner.
// Se importa la constante (no la lógica) para tener una sola lista de claves.
import { CLAVES_MICROS } from './escaner.js';
import { crearCargaDiferida } from './carga-diferida.js';
import { estadoCatalogoIDB, leerCatalogoIDB, guardarCatalogoIDB, leerLoteIDB,
  versionLoteIDB, guardarDetalleIDB } from './catalogo-idb.js';
import { clasificarReceta } from './dieta.js';

export const COMIDAS = {
  desayuno: { nombre: 'Desayuno', icono: 'amanecer', hora: '07:30' },
  comida: { nombre: 'Comida', icono: 'comida', hora: '13:30' },
  snack: { nombre: 'Snack', icono: 'manzana', hora: '17:30' },
  cena: { nombre: 'Cena', icono: 'luna', hora: '20:30' },
};

export const CATEGORIAS_ALIMENTO = {
  proteinas: 'Proteínas',
  carbohidratos: 'Cereales y tubérculos',
  legumbres: 'Legumbres',
  verduras: 'Verduras',
  frutas: 'Frutas',
  lacteos: 'Lácteos',
  grasas: 'Grasas y frutos secos',
  bebidas: 'Bebidas y otros',
};

// kcal, prot, carbs, grasa, fibra por 100 g.
export const ALIMENTOS = [
  // ---- Proteínas ----
  { id: 'pollo-pechuga', nombre: 'Pollo (pechuga)', cat: 'proteinas', kcal: 165, prot: 31, carbs: 0, grasa: 3.6, fibra: 0, porcion: 150 },
  { id: 'pavo-pechuga', nombre: 'Pavo (pechuga)', cat: 'proteinas', kcal: 135, prot: 29, carbs: 0, grasa: 1.5, fibra: 0, porcion: 150 },
  { id: 'ternera-solomillo', nombre: 'Ternera (solomillo)', cat: 'proteinas', kcal: 143, prot: 22, carbs: 0, grasa: 6, fibra: 0, porcion: 150 },
  { id: 'cerdo-lomo', nombre: 'Cerdo (lomo)', cat: 'proteinas', kcal: 143, prot: 21, carbs: 0, grasa: 6, fibra: 0, porcion: 150 },
  { id: 'huevo', nombre: 'Huevo entero', cat: 'proteinas', kcal: 143, prot: 13, carbs: 1.1, grasa: 9.5, fibra: 0, porcion: 60 },
  { id: 'clara-huevo', nombre: 'Clara de huevo', cat: 'proteinas', kcal: 52, prot: 11, carbs: 0.7, grasa: 0.2, fibra: 0, porcion: 100 },
  { id: 'atun-natural', nombre: 'Atún al natural', cat: 'proteinas', kcal: 116, prot: 26, carbs: 0, grasa: 1, fibra: 0, porcion: 100 },
  { id: 'atun-aceite', nombre: 'Atún en aceite (escurrido)', cat: 'proteinas', kcal: 190, prot: 25, carbs: 0, grasa: 10, fibra: 0, porcion: 80 },
  { id: 'salmon', nombre: 'Salmón', cat: 'proteinas', kcal: 208, prot: 20, carbs: 0, grasa: 13, fibra: 0, porcion: 150 },
  { id: 'merluza', nombre: 'Merluza', cat: 'proteinas', kcal: 86, prot: 17, carbs: 0, grasa: 1.5, fibra: 0, porcion: 150 },
  { id: 'gambas', nombre: 'Gambas', cat: 'proteinas', kcal: 99, prot: 24, carbs: 0.2, grasa: 0.3, fibra: 0, porcion: 150 },
  { id: 'tofu', nombre: 'Tofu firme', cat: 'proteinas', kcal: 144, prot: 17, carbs: 3, grasa: 9, fibra: 2, porcion: 150 },
  { id: 'tempeh', nombre: 'Tempeh', cat: 'proteinas', kcal: 192, prot: 20, carbs: 8, grasa: 11, fibra: 6, porcion: 120 },
  { id: 'seitan', nombre: 'Seitán', cat: 'proteinas', kcal: 141, prot: 25, carbs: 14, grasa: 2, fibra: 1, porcion: 120 },
  { id: 'whey', nombre: 'Proteína de suero (polvo)', cat: 'proteinas', kcal: 400, prot: 80, carbs: 8, grasa: 6, fibra: 0, porcion: 30 },
  { id: 'queso-batido', nombre: 'Queso batido 0 % grasa', cat: 'proteinas', kcal: 47, prot: 8, carbs: 3.5, grasa: 0.2, fibra: 0, porcion: 150 },
  { id: 'requeson', nombre: 'Requesón', cat: 'proteinas', kcal: 98, prot: 11, carbs: 3.4, grasa: 4.3, fibra: 0, porcion: 150 },
  { id: 'jamon-serrano', nombre: 'Jamón serrano', cat: 'proteinas', kcal: 241, prot: 31, carbs: 0.3, grasa: 13, fibra: 0, porcion: 60 },

  // ---- Cereales y tubérculos ----
  { id: 'arroz-blanco', nombre: 'Arroz blanco cocido', cat: 'carbohidratos', kcal: 130, prot: 2.7, carbs: 28, grasa: 0.3, fibra: 0.4, porcion: 200 },
  { id: 'arroz-integral', nombre: 'Arroz integral cocido', cat: 'carbohidratos', kcal: 123, prot: 2.7, carbs: 26, grasa: 1, fibra: 1.8, porcion: 200 },
  { id: 'pasta', nombre: 'Pasta cocida', cat: 'carbohidratos', kcal: 131, prot: 5, carbs: 25, grasa: 1.1, fibra: 1.8, porcion: 200 },
  { id: 'pasta-integral', nombre: 'Pasta integral cocida', cat: 'carbohidratos', kcal: 124, prot: 5, carbs: 26, grasa: 0.5, fibra: 3.9, porcion: 200 },
  { id: 'patata', nombre: 'Patata cocida', cat: 'carbohidratos', kcal: 87, prot: 2, carbs: 20, grasa: 0.1, fibra: 1.8, porcion: 250 },
  { id: 'batata', nombre: 'Batata cocida', cat: 'carbohidratos', kcal: 90, prot: 2, carbs: 21, grasa: 0.2, fibra: 3, porcion: 250 },
  { id: 'pan-integral', nombre: 'Pan integral', cat: 'carbohidratos', kcal: 247, prot: 13, carbs: 41, grasa: 3.4, fibra: 7, porcion: 60 },
  { id: 'pan-blanco', nombre: 'Pan blanco', cat: 'carbohidratos', kcal: 265, prot: 9, carbs: 49, grasa: 3.2, fibra: 2.7, porcion: 60 },
  { id: 'avena', nombre: 'Copos de avena', cat: 'carbohidratos', kcal: 389, prot: 17, carbs: 66, grasa: 7, fibra: 11, porcion: 60 },
  { id: 'quinoa', nombre: 'Quinoa cocida', cat: 'carbohidratos', kcal: 120, prot: 4.4, carbs: 21, grasa: 1.9, fibra: 2.8, porcion: 200 },
  { id: 'tortitas-arroz', nombre: 'Tortitas de arroz', cat: 'carbohidratos', kcal: 387, prot: 8, carbs: 82, grasa: 3, fibra: 4, porcion: 20 },
  { id: 'maiz', nombre: 'Maíz dulce', cat: 'carbohidratos', kcal: 86, prot: 3.2, carbs: 19, grasa: 1.2, fibra: 2.7, porcion: 150 },

  // ---- Legumbres ----
  { id: 'lentejas', nombre: 'Lentejas cocidas', cat: 'legumbres', kcal: 116, prot: 9, carbs: 20, grasa: 0.4, fibra: 8, porcion: 200 },
  { id: 'garbanzos', nombre: 'Garbanzos cocidos', cat: 'legumbres', kcal: 164, prot: 8.9, carbs: 27, grasa: 2.6, fibra: 7.6, porcion: 200 },
  { id: 'alubias', nombre: 'Alubias cocidas', cat: 'legumbres', kcal: 127, prot: 8.7, carbs: 23, grasa: 0.5, fibra: 6.4, porcion: 200 },
  { id: 'guisantes', nombre: 'Guisantes', cat: 'legumbres', kcal: 81, prot: 5.4, carbs: 14, grasa: 0.4, fibra: 5.7, porcion: 150 },

  // ---- Verduras ----
  { id: 'brocoli', nombre: 'Brócoli', cat: 'verduras', kcal: 34, prot: 2.8, carbs: 7, grasa: 0.4, fibra: 2.6, porcion: 200 },
  { id: 'espinacas', nombre: 'Espinacas', cat: 'verduras', kcal: 23, prot: 2.9, carbs: 3.6, grasa: 0.4, fibra: 2.2, porcion: 200 },
  { id: 'lechuga', nombre: 'Lechuga', cat: 'verduras', kcal: 15, prot: 1.4, carbs: 2.9, grasa: 0.2, fibra: 1.3, porcion: 100 },
  { id: 'tomate', nombre: 'Tomate', cat: 'verduras', kcal: 18, prot: 0.9, carbs: 3.9, grasa: 0.2, fibra: 1.2, porcion: 150 },
  { id: 'calabacin', nombre: 'Calabacín', cat: 'verduras', kcal: 17, prot: 1.2, carbs: 3.1, grasa: 0.3, fibra: 1, porcion: 200 },
  { id: 'pimiento', nombre: 'Pimiento', cat: 'verduras', kcal: 26, prot: 1, carbs: 6, grasa: 0.3, fibra: 2.1, porcion: 150 },
  { id: 'zanahoria', nombre: 'Zanahoria', cat: 'verduras', kcal: 41, prot: 0.9, carbs: 10, grasa: 0.2, fibra: 2.8, porcion: 150 },
  { id: 'cebolla', nombre: 'Cebolla', cat: 'verduras', kcal: 40, prot: 1.1, carbs: 9, grasa: 0.1, fibra: 1.7, porcion: 100 },
  { id: 'champinones', nombre: 'Champiñones', cat: 'verduras', kcal: 22, prot: 3.1, carbs: 3.3, grasa: 0.3, fibra: 1, porcion: 150 },
  { id: 'coliflor', nombre: 'Coliflor', cat: 'verduras', kcal: 25, prot: 1.9, carbs: 5, grasa: 0.3, fibra: 2, porcion: 200 },

  // ---- Frutas ----
  { id: 'manzana', nombre: 'Manzana', cat: 'frutas', kcal: 52, prot: 0.3, carbs: 14, grasa: 0.2, fibra: 2.4, porcion: 180 },
  { id: 'platano', nombre: 'Plátano', cat: 'frutas', kcal: 89, prot: 1.1, carbs: 23, grasa: 0.3, fibra: 2.6, porcion: 120 },
  { id: 'naranja', nombre: 'Naranja', cat: 'frutas', kcal: 47, prot: 0.9, carbs: 12, grasa: 0.1, fibra: 2.4, porcion: 200 },
  { id: 'fresas', nombre: 'Fresas', cat: 'frutas', kcal: 32, prot: 0.7, carbs: 7.7, grasa: 0.3, fibra: 2, porcion: 200 },
  { id: 'arandanos', nombre: 'Arándanos', cat: 'frutas', kcal: 57, prot: 0.7, carbs: 14, grasa: 0.3, fibra: 2.4, porcion: 100 },
  { id: 'kiwi', nombre: 'Kiwi', cat: 'frutas', kcal: 61, prot: 1.1, carbs: 15, grasa: 0.5, fibra: 3, porcion: 100 },
  { id: 'pina', nombre: 'Piña', cat: 'frutas', kcal: 50, prot: 0.5, carbs: 13, grasa: 0.1, fibra: 1.4, porcion: 200 },

  // ---- Lácteos ----
  { id: 'leche-desnatada', nombre: 'Leche desnatada', cat: 'lacteos', kcal: 35, prot: 3.4, carbs: 5, grasa: 0.1, fibra: 0, porcion: 250 },
  { id: 'leche-entera', nombre: 'Leche entera', cat: 'lacteos', kcal: 61, prot: 3.2, carbs: 4.8, grasa: 3.3, fibra: 0, porcion: 250 },
  { id: 'yogur-natural', nombre: 'Yogur natural', cat: 'lacteos', kcal: 61, prot: 3.5, carbs: 4.7, grasa: 3.3, fibra: 0, porcion: 125 },
  { id: 'yogur-griego', nombre: 'Yogur griego natural', cat: 'lacteos', kcal: 97, prot: 9, carbs: 3.6, grasa: 5, fibra: 0, porcion: 125 },
  { id: 'queso-curado', nombre: 'Queso curado', cat: 'lacteos', kcal: 402, prot: 25, carbs: 1.4, grasa: 33, fibra: 0, porcion: 40 },

  // ---- Grasas y frutos secos ----
  { id: 'aceite-oliva', nombre: 'Aceite de oliva virgen extra', cat: 'grasas', kcal: 884, prot: 0, carbs: 0, grasa: 100, fibra: 0, porcion: 10 },
  { id: 'aguacate', nombre: 'Aguacate', cat: 'grasas', kcal: 160, prot: 2, carbs: 9, grasa: 15, fibra: 7, porcion: 100 },
  { id: 'crema-cacahuete', nombre: 'Crema de cacahuete', cat: 'grasas', kcal: 588, prot: 25, carbs: 20, grasa: 50, fibra: 6, porcion: 20 },
  { id: 'almendras', nombre: 'Almendras', cat: 'grasas', kcal: 579, prot: 21, carbs: 22, grasa: 50, fibra: 12.5, porcion: 30 },
  { id: 'nueces', nombre: 'Nueces', cat: 'grasas', kcal: 654, prot: 15, carbs: 14, grasa: 65, fibra: 6.7, porcion: 30 },
  { id: 'avellanas', nombre: 'Avellanas', cat: 'grasas', kcal: 628, prot: 15, carbs: 17, grasa: 61, fibra: 9.7, porcion: 30 },
  { id: 'semillas-chia', nombre: 'Semillas de chía', cat: 'grasas', kcal: 486, prot: 17, carbs: 42, grasa: 31, fibra: 34, porcion: 15 },
  { id: 'aceitunas', nombre: 'Aceitunas', cat: 'grasas', kcal: 145, prot: 1, carbs: 6, grasa: 15, fibra: 3.2, porcion: 40 },
  { id: 'chocolate-85', nombre: 'Chocolate negro 85 %', cat: 'grasas', kcal: 592, prot: 10, carbs: 22, grasa: 46, fibra: 11, porcion: 20 },

  // ---- Bebidas y otros ----
  { id: 'bebida-almendra', nombre: 'Bebida de almendra sin azúcar', cat: 'bebidas', kcal: 13, prot: 0.5, carbs: 0.3, grasa: 1.1, fibra: 0.4, porcion: 250 },
  { id: 'miel', nombre: 'Miel', cat: 'bebidas', kcal: 304, prot: 0.3, carbs: 82, grasa: 0, fibra: 0.2, porcion: 20 },
];

// Copia de la tabla de serie: los 67 alimentos originales. Los importados,
// los globales del dueño y los del escáner se añaden después sin tocar esta base.
export const ALIMENTOS_BASE = ALIMENTOS.map(a => ({ ...a }));

// Ids del catálogo de serie completo (los 67 de arranque más los diferidos
// importados/naturales cuando se descargan). Hace falta para contar bien en
// el panel de administración: un alimento publicado desde el servidor con
// un id de serie lo edita, no suma uno nuevo (2.72).
const idsAlimentosSerie = new Set(ALIMENTOS_BASE.map(a => a.id));
export const idsAlimentosDeSerie = () => [...idsAlimentosSerie];
// Desglose de la serie por fuente, contado al cargar cada catálogo
// diferido (nada de cifras escritas a mano en el panel).
const cuentaSerieAlimentos = { arranque: ALIMENTOS_BASE.length, importados: 0, naturales: 0 };
export const desgloseAlimentosDeSerie = () => ({
  ...cuentaSerieAlimentos,
  total: idsAlimentosSerie.size,
  listo: cuentaSerieAlimentos.importados > 0 && cuentaSerieAlimentos.naturales > 0,
});

// Fase J (2.56): los catálogos grandes de alimentos (importados y
// naturales, ~0,85 MB) y de recetas (~0,94 MB) ya no se parsean antes
// de pintar Hoy. Se descargan al abrir Nutre/recetas/buscador y pueblan
// ALIMENTOS y RECETAS en el sitio, sin duplicar ni perder contenido:
// los 67 alimentos base siguen disponibles desde el arranque.

// Catálogo de supermercados españoles (Open Food Facts, ODbL).
// Se carga solo cuando el usuario abre el buscador de alimentos: así la app
// arranca rápido y el service worker lo guarda en caché para usarlo sin red.
const URL_SUPERMERCADOS = './supabase/catalogo-supermercados.json';
let productosSupermercado = [];
let promesaSupermercado = null;

// Nutrientes opcionales: solo se copian si la ficha los declara. Un campo
// ausente nunca se convierte en cero (un cero es un dato declarado).
const OPCIONALES_COMERCIAL = ['fibra', 'azucares', 'saturada', 'monoinsaturada',
  'poliinsaturada', 'sal', 'sodio', 'kJ', 'alcohol'];

// Los 14 alérgenos de declaración obligatoria en la UE, en el orden en que se
// codifican en `alergenos14` (una letra por alérgeno).
export const ALERGENOS_UE = [
  { clave: 'gluten', nombre: 'Cereales con gluten' },
  { clave: 'crustaceos', nombre: 'Crustáceos' },
  { clave: 'huevo', nombre: 'Huevos' },
  { clave: 'pescado', nombre: 'Pescado' },
  { clave: 'cacahuetes', nombre: 'Cacahuetes' },
  { clave: 'soja', nombre: 'Soja' },
  { clave: 'leche', nombre: 'Leche' },
  { clave: 'frutos_cascara', nombre: 'Frutos de cáscara' },
  { clave: 'apio', nombre: 'Apio' },
  { clave: 'mostaza', nombre: 'Mostaza' },
  { clave: 'sesamo', nombre: 'Granos de sésamo' },
  { clave: 'sulfitos', nombre: 'Dióxido de azufre y sulfitos' },
  { clave: 'altramuces', nombre: 'Altramuces' },
  { clave: 'moluscos', nombre: 'Moluscos' },
];

export const ESTADOS_ALERGENO = {
  P: { clave: 'presente', texto: 'Contiene', nivel: 2 },
  T: { clave: 'trazas', texto: 'Puede contener trazas', nivel: 1 },
  A: { clave: 'ausencia_declarada', texto: 'Ausencia declarada', nivel: 0 },
  '?': { clave: 'desconocido', texto: 'Sin datos', nivel: 0 },
};

// Devuelve los 14 alérgenos con su estado. Un estado `?` significa que la
// fuente no dice nada: no se interpreta como ausencia.
export function alergenosDe(alimento) {
  const codigo = String(alimento?.alergenos14 || '');
  return ALERGENOS_UE.map((a, i) => ({
    ...a,
    estado: ESTADOS_ALERGENO[codigo[i]] || ESTADOS_ALERGENO['?'],
  }));
}

// Normalización única: la misma para la descarga y para la caché IndexedDB.
function normalizarComercial(lista, ya) {
  return (Array.isArray(lista) ? lista : [])
    .filter(p => p?.id && p?.nombre && Number.isFinite(Number(p.kcal))
      && Number(p.kcal) >= 0 && !ya.has(p.id))
    .map(p => {
      const a = {
        id: p.id, nombre: p.nombre, cat: p.cat || 'bebidas',
        kcal: Number(p.kcal) || 0, prot: Number(p.prot) || 0,
        carbs: Number(p.carbs) || 0, grasa: Number(p.grasa) || 0,
        porcion: Number(p.porcion) || 100,
        marca: p.marca || '', ean: p.ean || '', ingredientes: p.ingredientes || '',
        alergenos: p.alergenos || '', cantidad: p.cantidad || '',
        origen: p.origen || 'Open Food Facts', supermercado: true,
      };
      for (const k of OPCIONALES_COMERCIAL) {
        if (k in p && Number.isFinite(Number(p[k]))) a[k] = Number(p[k]);
      }
      if (p.alergenos14) {
        a.alergenos14 = p.alergenos14;
        a.alergenosTexto = p.alergenosTexto || '';
        a.trazasTexto = p.trazasTexto || '';
      }
      if (p.detalle != null) a.detalle = Number(p.detalle);
      if (Array.isArray(p.noDisponible) && p.noDisponible.length) a.noDisponible = [...p.noDisponible];
      if (Array.isArray(p.revisar) && p.revisar.length) a.revisar = [...p.revisar];
      return a;
    });
}

// Carga una sola vez por sesión. Si IndexedDB tiene la misma versión del
// archivo, no se descarga nada; si no hay red, sirve la caché local.
export function cargarCatalogoSupermercados() {
  if (productosSupermercado.length) return Promise.resolve(true);
  if (promesaSupermercado) return promesaSupermercado;
  promesaSupermercado = (async () => {
    const ya = new Set(ALIMENTOS.map(a => a.id));
    const estado = await estadoCatalogoIDB().catch(() => null);
    // Sin conexión no se intenta ninguna petición: se sirve directamente IndexedDB.
    const enLinea = typeof navigator === 'undefined' || navigator.onLine !== false;
    let cabecera = null;
    if (enLinea) {
      try {
        const head = await fetch(URL_SUPERMERCADOS, { method: 'HEAD', cache: 'no-store' });
        if (head.ok) cabecera = head.headers.get('etag') || head.headers.get('last-modified') || null;
      } catch { /* sin red: se usa la caché */ }
    }

    if (estado?.total && (!cabecera || estado.archivo === cabecera)) {
      const guardados = await leerCatalogoIDB().catch(() => null);
      if (Array.isArray(guardados) && guardados.length === estado.total) {
        productosSupermercado = normalizarComercial(guardados, ya);
        if (productosSupermercado.length) return true;
      }
    }

    if (enLinea) {
      try {
        const r = await fetch(URL_SUPERMERCADOS, { cache: 'no-cache' });
        if (!r.ok) throw new Error('catalogo no disponible');
        const datos = await r.json();
        const lista = normalizarComercial(datos?.productos, ya);
        if (!lista.length) throw new Error('catalogo vacio');
        productosSupermercado = lista;
        const version = datos?.enriquecimiento?.revision
          || datos?.enriquecimiento?.fechaConsulta || String(datos?.generado || '');
        await guardarCatalogoIDB(version, lista, {
          fecha: datos?.enriquecimiento?.fechaConsulta || null,
          archivo: cabecera,
        }).catch(() => {});
        return true;
      } catch { /* se intenta la caché local */ }
    }
    const guardados = await leerCatalogoIDB().catch(() => null);
    if (Array.isArray(guardados) && guardados.length) {
      productosSupermercado = normalizarComercial(guardados, ya);
      if (productosSupermercado.length) return true;
    }
    return false;
  })().finally(() => { promesaSupermercado = null; });
  return promesaSupermercado;
}

export const catalogoSupermercadosCargado = () => productosSupermercado.length > 0;

// Productos únicos del archivo de supermercado (Open Food Facts,
// supabase/catalogo-supermercados.json, generado el 2026-11-20). No se
// descarga al arrancar: entra al abrir el buscador de alimentos y queda
// en IndexedDB. La herramienta de pruebas contrasta esta cifra con el
// archivo y con lo que queda buscable tras normalizar, para que el panel
// de administración no enseñe un total inventado (2.72).
export const TOTAL_CATALOGO_SUPERMERCADO = 26856;
export const cuentaSupermercado = () => ({
  cargado: productosSupermercado.length > 0,
  totalArchivo: TOTAL_CATALOGO_SUPERMERCADO,
  cargados: productosSupermercado.length,
  ids: productosSupermercado.map(a => a.id),
});
// Cuántos productos de una lista quedan buscables de verdad (misma
// normalización que la carga real, sin duplicar ids ya presentes).
export const contarBuscablesSupermercado = (lista = [], idsExistentes = []) =>
  normalizarComercial(lista, new Set(idsExistentes)).length;

// Ficha detallada por lotes: ingredientes, aditivos, alérgenos y ración.
// Se descarga solo el lote del producto abierto y se guarda en IndexedDB.
const URL_DETALLE = './supabase/catalogo-detalle/';
const cacheDetalle = new Map();
const promesasDetalle = new Map();

export function cargarDetalleComercial(alimento) {
  const lote = alimento?.detalle;
  if (lote == null || !Number.isFinite(Number(lote))) return Promise.resolve(null);
  const clave = Number(lote);
  if (cacheDetalle.has(clave)) return Promise.resolve(cacheDetalle.get(clave));
  if (promesasDetalle.has(clave)) return promesasDetalle.get(clave);
  const promesa = (async () => {
    // El lote ya estuvo descargado: se lee de IndexedDB, sin red.
    if (await versionLoteIDB(clave).catch(() => null)) {
      const guardado = await leerLoteIDB(clave).catch(() => null);
      if (guardado) {
        cacheDetalle.set(clave, guardado);
        return guardado;
      }
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;
    const nombre = `${String(clave).padStart(3, '0')}.json`;
    const r = await fetch(URL_DETALLE + nombre, { cache: 'no-cache' });
    if (!r.ok) throw new Error('detalle no disponible');
    const datos = await r.json();
    const mapa = datos?.productos && typeof datos.productos === 'object' ? datos.productos : {};
    cacheDetalle.set(clave, mapa);
    await guardarDetalleIDB(mapa, clave).catch(() => {});
    return mapa;
  })().catch(() => null).finally(() => { promesasDetalle.delete(clave); });
  promesasDetalle.set(clave, promesa);
  return promesa;
}

// Devuelve la ficha detallada del producto (o null si no la tiene).
export async function detalleComercial(alimento) {
  if (!alimento?.detalle && alimento?.detalle !== 0) return null;
  const mapa = await cargarDetalleComercial(alimento);
  if (!mapa) return null;
  return mapa[String(alimento.ean || '')] || null;
}

// Añade los alimentos que publica el dueño desde el panel de administración.
// Se reconstruyen en cada carga para que los cambios lleguen a todas las
// cuentas sin tocar los valores guardados por cada usuario.
export function sincronizarAlimentosGlobales(lista = []) {
  for (let i = ALIMENTOS.length - 1; i >= 0; i--) {
    if (ALIMENTOS[i].global) ALIMENTOS.splice(i, 1);
  }
  for (const a of lista) {
    if (!a?.id || !a?.nombre) continue;
    const i = ALIMENTOS.findIndex(x => x.id === a.id);
    if (i >= 0) ALIMENTOS.splice(i, 1);
    ALIMENTOS.push({
      id: a.id, nombre: a.nombre, cat: a.cat || 'bebidas',
      kcal: Number(a.kcal) || 0, prot: Number(a.prot) || 0,
      carbs: Number(a.carbs) || 0, grasa: Number(a.grasa) || 0,
      fibra: Number(a.fibra) || 0, porcion: Number(a.porcion) || 100,
      marca: a.marca || '', ean: a.ean || '', ingredientes: a.ingredientes || '',
      alergenos: a.alergenos || '', cantidad: a.cantidad || '',
      origen: a.origen || (String(a.id).startsWith('off-') ? 'Open Food Facts' : ''),
      global: true,
    });
  }
}

// Fase 3 Nutre: cantidad como se toma. Internamente sigue en gramos
// (ml≈g en bebidas); la pantalla habla en taza/ml/cazo/unidad.
export function unidadesCantidad(a, detalle = null) {
  const nombre = String(a?.nombre || '').toLowerCase();
  const formato = String(a?.cantidad || '').toLowerCase();
  const porcion = Number(a?.porcion) || 100;
  const baseRacion = String(detalle?.nutricionRacion?.base || '');
  const mRac = baseRacion.replace(',', '.').match(/([0-9]+(?:\.[0-9]+)?)\s*(ml|g)\b/i);
  const racionDeclarada = mRac ? Math.round(Number(mRac[1])) : null;
  const esProteinaPolvo = /prote[ií]na.*(polvo|suero)|whey|case[ií]na/.test(nombre);
  const esBebida = !esProteinaPolvo && (a?.cat === 'bebidas' && Number(a?.kcal) < 200
    || /leche|caf[eé]|zumo|refresco|cerveza|vino|bebida|infusi[oó]n|t[eé]\b|agua|batido|k[eé]fir/.test(nombre)
    || /\b(ml|l)\b/.test(formato)) && !/polvo|c[aá]psula|grano|molido/.test(nombre);
  let unidad = 'g', etiqueta = 'Gramos', chips;
  if (esProteinaPolvo) {
    chips = [{ texto: 'Medio cazo · 15 g', gramos: 15 }, { texto: '1 cazo · 30 g', gramos: 30 }, { texto: '2 cazos · 60 g', gramos: 60 }];
  } else if (esBebida) {
    unidad = 'ml'; etiqueta = 'Mililitros';
    chips = [{ texto: 'Taza pequeña · 120 ml', gramos: 120 }, { texto: 'Taza grande · 240 ml', gramos: 240 }, { texto: 'Vaso · 330 ml', gramos: 330 }];
  } else if (/huevo entero/.test(nombre)) {
    chips = [{ texto: '1 huevo · 60 g', gramos: 60 }, { texto: '2 huevos · 120 g', gramos: 120 }, { texto: '3 huevos · 180 g', gramos: 180 }];
  } else if (/^pan |pan integral|pan blanco/.test(nombre)) {
    chips = [{ texto: '1 rebanada · 30 g', gramos: 30 }, { texto: '2 rebanadas · 60 g', gramos: 60 }, { texto: '100 g', gramos: 100 }];
  } else {
    const vals = [...new Set([50, 100, porcion, 200])].sort((x, y) => x - y);
    chips = vals.map(g => ({ texto: `${g} g`, gramos: g }));
  }
  if (racionDeclarada > 0 && !chips.some(c => c.gramos === racionDeclarada)) {
    chips = [{ texto: `Ración del envase · ${racionDeclarada} ${unidad}`, gramos: racionDeclarada }, ...chips];
  }
  return { unidad, etiqueta, chips, racionDeclarada,
    inicial: racionDeclarada > 0 ? racionDeclarada : (esBebida ? 240 : porcion) };
}
// Última cantidad registrada de ese alimento, para proponerla de nuevo.
export function ultimaCantidadDe(comidas, id) {
  const dias = Object.keys(comidas || {}).sort().reverse();
  for (const dia of dias) {
    for (const lista of Object.values(comidas[dia] || {})) {
      const entradas = [...(lista || [])].reverse();
      const e = entradas.find(x => x?.id === id && Number(x.gramos) > 0);
      if (e) return Math.round(Number(e.gramos));
    }
  }
  return null;
}

export const alimentoPorId = id =>
  ALIMENTOS.find(a => a.id === id) || productosSupermercado.find(a => a.id === id) || null;

// Campos nutricionales que se propagan por todas las sumas. Los opcionales
// (azúcares, saturada, sal y sodio) solo aparecen cuando la fuente los declaró:
// un campo ausente no se convierte en cero.
const NUTRIENTES_MACRO = ['kcal', 'prot', 'carbs', 'grasa', 'fibra', 'azucares', 'saturada', 'sal', 'sodio'];
const BASE_MACROS = { kcal: 0, prot: 0, carbs: 0, grasa: 0, fibra: 0 };
const numeroSeguro = v => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

// La fuente puede declarar explícitamente que no aporta nutrientes:
// `noDisponible` en el catálogo natural o una nota «sin nutrientes declarados»
// en el importado. Eso es dato DESCONOCIDO: ni un cero ni una estimación.
// Se detecta aquí, una sola vez, para que ninguna receta lo dé por calculado.
const RE_SIN_MACROS = /sin nutrientes declarados/i;
export function alimentoConDatosDesconocidos(alimento) {
  if (!alimento) return false;
  if (RE_SIN_MACROS.test(String(alimento.nota || ''))) return true;
  return Array.isArray(alimento.noDisponible)
    && alimento.noDisponible.some(k => NUTRIENTES_MACRO.includes(k));
}

// Estado nutricional general de una receta, calculado siempre con los datos
// disponibles en tiempo real (el catálogo comercial puede cargarse después).
// `estimado` y `desconocido` son categorías distintas: lo estimado se etiqueta
// como tal; lo desconocido nunca se presenta como calculado ni se cuenta como
// cero, aunque el catálogo traiga un 0 en el campo.
export function estadoDatosReceta(receta, resolver = alimentoPorId) {
  if (receta?.estado === 'incompleto') return 'incompleto';
  const alimentos = (receta?.ingredientes || []).map(i => resolver(i?.id));
  if (alimentos.some(a => !a)) return 'incompleto';
  if (receta?.estado === 'estimado' || alimentos.some(a => a?.estimado)) return 'estimado';
  if (alimentos.some(alimentoConDatosDesconocidos)) return 'incompleto';
  return 'calculado';
}

// Nutrientes principales de una cantidad concreta de un alimento (o de una lista de ingredientes).
export function macrosDe(alimento, gramos = 100) {
  if (!alimento) return { ...BASE_MACROS };
  const k = numeroSeguro(gramos) / 100;
  const out = { ...BASE_MACROS };
  for (const campo of NUTRIENTES_MACRO) {
    if (campo in alimento) out[campo] = numeroSeguro(alimento[campo]) * k;
  }
  return out;
}

export function sumarMacros(lista) {
  const out = { ...BASE_MACROS };
  for (const m of lista || []) {
    for (const campo of NUTRIENTES_MACRO) {
      if (campo in (m || {})) out[campo] = (out[campo] || 0) + numeroSeguro(m[campo]);
    }
  }
  return out;
}

// Alias naturales de búsqueda y dictado (2.60): cómo lo dice un usuario
// español al registrar por voz o en el buscador («boniato», «uvas»,
// «anacardos») apuntando a la entrada que ya existe, sin duplicar
// alimentos ni cambiar ids. Los alimentos nuevos llevan su alias en su
// propia ficha (alimentos-importados.js).
const ALIAS_ALIMENTOS = {
  batata: ['boniato', 'camote'],
  'off-limon': ['limón', 'limones'],
  'usda-n-uva-europea-cruda': ['uvas', 'uva'],
  'usda-n-melon-cantalupo': ['melón'],
  'usda-pera': ['pera', 'peras'],
  'usda-n-anacardos-crudos': ['anacardos'],
  'usda-n-pistachos-crudos': ['pistachos'],
  'usda-cacahuetes': ['cacahuetes', 'maní'],
  'usda-n-macadamias-crudas': ['macadamias', 'nueces de macadamia'],
  'usda-pinones': ['piñones'],
  'usda-pepino': ['pepino'],
  'usda-n-esparrago-cocido': ['espárragos', 'espárrago'],
  'usda-n-anchoa-europea-cruda': ['boquerones', 'boquerón', 'anchoas'],
  'usda-n-mejillon-azul-cocido': ['mejillones'],
  'usda-n-bacalao-del-atlantico-cocido': ['bacalao'],
  'usda-n-leche-semidesnatada-2-con-vitaminas-a-y-d': ['leche semidesnatada'],
  'queso-batido': ['queso batido'],
  'usda-col': ['col', 'repollo'],
  'usda-n-acelga-cocida': ['acelgas'],
  'usda-berenjena': ['berenjena'],
  'usda-n-alcachofa-cruda': ['alcachofas', 'alcachofa'],
  'usda-remolacha': ['remolacha'],
  'usda-n-mango-crudo': ['mango'],
  'usda-n-papaya-cruda': ['papaya'],
  'usda-n-sandia-cruda': ['sandía'],
  'usda-n-higos-crudos': ['higos'],
  'usda-n-melocoton-amarillo-crudo': ['melocotón'],
  'usda-n-albaricoque-crudo': ['albaricoques', 'albaricoque'],
  'usda-n-mandarinas': ['mandarina'],
  'usda-n-pomelo-crudo': ['pomelo'],
  whey: ['whey','proteína whey','proteina whey','proteína genérica','proteina generica','batido de proteínas'],
  huevo: ['huevos', 'huevo'],
  'clara-huevo': ['claras', 'claras de huevo'],
  avena: ['avena'],
  'usda-n-lubina-cocida': ['lubina'],
  'usda-n-trucha-cocida': ['trucha'],
  'usda-n-pulpo-comun-crudo': ['pulpo'],
  'usda-n-calamar-crudo': ['calamares', 'calamar'],
  'usda-n-sepia-cocida': ['sepia'],
  'usda-n-caballa-espanola-cocida': ['caballa'],
  tofu: ['tofu'],
  'usda-hummus': ['hummus'],
  'usda-n-semillas-de-calabaza-tostadas-sin-sal': ['semillas de calabaza', 'pipas de calabaza'],
  'usda-n-semillas-de-girasol-tostadas-sin-sal': ['semillas de girasol', 'pipas de girasol', 'pipas'],
  'usda-n-mantequilla-de-almendra-sin-sal': ['crema de almendra', 'crema de almendras'],
  'usda-n-aceite-de-girasol-linoleico': ['aceite de girasol'],
  'usda-mostaza': ['mostaza'],
  'usda-n-polvo-de-curry': ['curry'],
  'usda-n-hoja-de-laurel': ['laurel'],
  'usda-n-clavo-molido': ['clavo'],
  'usda-n-pimienta-roja-o-cayena': ['cayena'],
  'chocolate-85': ['chocolate negro'],
  'usda-pasas': ['pasas'],
  'usda-n-altramuces-cocidos': ['altramuces'],
  'usda-n-soja-cocida': ['soja'],
  'usda-n-habas-cocidas': ['habas'],
  'usda-n-cuscus-cocido': ['cuscús'],
  'usda-n-bulgur-cocido': ['bulgur'],
  'usda-n-espelta-cocida': ['espelta'],
  'usda-n-alforfon': ['trigo sarraceno'],
  'usda-n-mijo-cocido': ['mijo'],
  'usda-n-amaranto-cocido': ['amaranto'],
  // 2.61: básicos de registro diario que se dictan por su forma habitual
  // (cocidos o de bote) o por el nombre corto de la compra.
  garbanzos: ['garbanzos cocidos', 'garbanzos en bote', 'garbanzos de bote'],
  lentejas: ['lentejas cocidas', 'lentejas en bote', 'lentejas de bote'],
  alubias: ['alubias cocidas', 'alubias en bote', 'alubias de bote', 'judías blancas cocidas'],
  tomate: ['tomate', 'tomates', 'tomate cherry', 'tomates cherry'],
  'atun-aceite': ['atún en aceite de oliva', 'atún en aceite'],
  'usda-n-salmon-chinook-ahumado': ['salmón ahumado'],
  'usda-n-pasta-de-sesamo': ['castañas', 'castaña tostada'],
};
function aplicarAlias(a) {
  const alias = a && ALIAS_ALIMENTOS[a.id];
  if (alias && !a.alias) a.alias = alias;
  return a;
}

// Raciones habituales razonables (2.61): 559 alimentos del catálogo
// traían «porcion: 100» genérica (aceites, especias, quesos, frutos
// secos…), y esa ración es la que se propone al registrar y la que
// convierte «un yogur» o «una manzana» al dictar. Solo se ajusta la
// ración genérica de 100 g, con reglas por tipo de alimento alineadas
// con las raciones de AESAN (fruta 120-200 g, verdura 150-200 g,
// legumbre 50-60 g en seco o ~170-200 g cocida, frutos secos 20-30 g,
// pescado 125-150 g). No cambia ningún valor por 100 g ni ningún id:
// los registros ya guardados conservan sus gramos.
function aplicarRacionRazonable(a) {
  if (!a || Number(a.porcion) !== 100) return a;
  const n = String(a.nombre || '').toLowerCase();
  const tiene = (...ws) => ws.some(w => n.includes(w));
  let racion = null;
  if (tiene('aceite de', 'aceite vegetal')) racion = 10;
  else if (tiene('crema de cacahuete', 'mantequilla de cacahuete', 'mantequilla de maní', 'mantequilla de almendra', 'tahini', 'pasta de sésamo')) racion = 20;
  else if (tiene('mantequilla', 'margarina', 'manteca')) racion = 10;
  else if (tiene('mayonesa')) racion = 15;
  else if (tiene('semillas de', 'semilla de')) racion = 15;
  else if (tiene('castaña')) racion = 50;
  else if (tiene('nueces', 'almendras', 'avellanas', 'anacardos', 'pistachos', 'macadamias', 'piñones', 'cacahuetes', 'pecanas')) racion = 30;
  else if (tiene('aceitunas', 'bellotas')) racion = 30;
  else if (tiene('tomate seco')) racion = 30;
  else if (tiene('en aceite', 'en conserva escurrido', 'en conserva escurrida')) racion = 80;
  else if (tiene('coco rallado', 'coco desecado')) racion = 20;
  else if (tiene('chocolate')) racion = 30;
  else if (tiene('clara de huevo desecada', 'leche en polvo', 'proteína en polvo')) racion = 15;
  else if (tiene('queso fresco', 'queso batido', 'queso cottage', 'ricotta', 'requesón')) racion = 100;
  else if (tiene('queso crema')) racion = 30;
  else if (tiene('queso')) racion = 40;
  else if (tiene('nata', 'crema de leche', 'crema agria')) racion = 30;
  else if (a.cat === 'legumbres') racion = tiene('cruda', 'crudo', 'seca', 'seco') ? 60 : 200;
  else if (a.cat === 'frutas' && tiene('kiwi')) racion = 100;
  else if (a.cat === 'frutas' && tiene('mandarina')) racion = 80;
  else if (a.cat === 'frutas' && tiene('ciruela', 'albaricoque', 'higo')) racion = 50;
  else if (a.cat === 'frutas') racion = tiene('sandía', 'melón') ? 200 : 150;
  else if (a.cat === 'verduras') racion = tiene('lechuga', 'espinacas', 'acelga', 'kale', 'rúcula', 'canónigos') ? 50 : 150;
  else if (a.cat === 'lacteos' && tiene('leche')) racion = 250;
  else if (a.cat === 'lacteos' && tiene('yogur', 'kéfir')) racion = 125;
  else if (a.cat === 'bebidas' && Number(a.kcal) >= 200) racion = 3;
  else if (a.cat === 'bebidas' && tiene('vinagre', 'alcaparras', 'rábano picante')) racion = 15;
  else if (a.cat === 'bebidas' && tiene('fresca', 'fresco')) racion = 5;
  else if (a.cat === 'bebidas' && tiene('zumo', 'bebida', 'té', 'café', 'infusión', 'agua de coco')) racion = 250;
  else if (a.cat === 'bebidas' && tiene('refresco', 'cola')) racion = 330;
  else if (a.cat === 'carbohidratos' && tiene('crudo', 'cruda', 'seco', 'seca', 'harina', 'en grano', 'grano de', 'sémola', 'almidón', 'fideos', 'trigo', 'sorgo', 'triticale', 'alforfón', 'arrurruz', 'cebada')) racion = 60;
  else if (a.cat === 'carbohidratos' && tiene('pan')) racion = 60;
  else if (a.cat === 'carbohidratos' && tiene('cocido', 'cocida', 'patata', 'boniato', 'batata', 'yuca')) racion = 200;
  else if (tiene('clara de huevo')) racion = 30;
  else if (a.cat === 'proteinas' && tiene('huevo')) racion = 60;
  else if (a.cat === 'proteinas' && tiene('jamón', 'bacon', 'salchicha', 'chorizo', 'salami', 'mortadela', 'panceta')) racion = 50;
  else if (a.cat === 'proteinas') racion = 150;
  if (racion) a.porcion = racion;
  return a;
}
for (const a of ALIMENTOS) aplicarRacionRazonable(aplicarAlias(a));

// Todos los alimentos buscables por cualquier usuario, sin distinción de
// cuenta ni plan: serie + globales del servidor ya sincronizados en
// ALIMENTOS + supermercado descargado, cada id una sola vez (2.72).
export function alimentosBuscables() {
  const vistos = new Set();
  const todos = [];
  for (const a of [...ALIMENTOS, ...productosSupermercado]) {
    if (!a?.id || vistos.has(a.id)) continue;
    vistos.add(a.id);
    todos.push(a);
  }
  return todos;
}

// Busca alimentos por nombre, marca, código o categoría. El catálogo de
// supermercado entra también navegando por categoría o sin texto (la
// lista se pinta por tandas con «ver más»): antes solo entraba con texto
// buscado y un usuario que navegaba veía 726 de 27.582 (2.72).
const sinAcentos = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function buscarAlimentos(texto = '', categoria = '', opciones = {}) {
  const q = sinAcentos(texto.trim());
  const palabras = q.split(/\s+/).filter(Boolean);
  const habituales = new Set(opciones.habituales || []);
  const filtro = opciones.filtro || '';
  const vistos = new Set(); const puntuados = [];
  for (const a of [...ALIMENTOS, ...productosSupermercado]) {
    if (categoria && a.cat !== categoria) continue;
    if (vistos.has(a.id)) continue;
    const generico = !a.supermercado && !a.marca;
    if (filtro === 'generico' && !generico) continue;
    if (filtro === 'supermercado' && generico) continue;
    if (filtro === 'habituales' && !habituales.has(a.id)) continue;
    let puntos = 0;
    if (palabras.length) {
      const nombre = sinAcentos(a.nombre);
      const textoAlimento = sinAcentos(`${a.nombre} ${(a.alias || []).join(' ')} ${a.marca || ''} ${a.ean || ''}`);
      if (!palabras.every(p => textoAlimento.includes(p))) continue;
      if (nombre === q) puntos += 100;
      else if (nombre.startsWith(q)) puntos += 60;
      else if (nombre.includes(q)) puntos += 40;
      if ((a.alias || []).some(al => sinAcentos(al) === q)) puntos += 90;
    }
    if (habituales.has(a.id)) puntos += 200;
    if (generico) puntos += 50;
    vistos.add(a.id); puntuados.push({ a, puntos });
  }
  puntuados.sort((x, y) => y.puntos - x.puntos || x.a.nombre.localeCompare(y.a.nombre, 'es'));
  const lista = puntuados.map(x => x.a);
  return palabras.length ? lista.slice(0, 80) : lista;
}

// Catálogo de recetas: se puebla al descargar los catálogos diferidos
// (213 importadas reales + 7 BioMuscleLab activas = 220), mismo contenido
// que antes de la fase J, solo que ya no se parsea al arrancar. El array
// importado trae 425 posiciones con 212 huecos undefined: se filtran en
// la carga, porque un hueco rompe cualquier .map/.find posterior y el
// contador anunciaba 432 recetas cuando las reales son 220.
export const RECETAS = [];

// Recetas verificadas importadas (UniTools, CC BY-SA 4.0). Se normalizan
// aquí para que el resto de la app siga usando `comidas`, `icono` y `pasos`.
const CLAVES_COMIDA_IMPORTADAS = ['desayuno', 'comida', 'snack', 'cena'];
// Corrige el estado declarado por la fuente sólo cuando hay evidencia
// explícita de nutrientes desconocidos en los alimentos ya resueltos. Un
// alimento aún no cargado NO se marca aquí como incompleto: se resuelve en
// tiempo real en estadoDatosReceta().
function estadoDeclaradoReceta(r) {
  const estado = r?.estado || 'incompleto';
  if (estado !== 'calculado') return estado;
  const alimentos = (r?.ingredientes || []).map(i => alimentoPorId(i?.id)).filter(Boolean);
  // Si hay datos estimados, el clasificador en tiempo real ya los etiqueta
  // como estimado: no los reclasificamos aquí como incompletos.
  if (alimentos.some(a => a?.estimado)) return estado;
  return alimentos.some(alimentoConDatosDesconocidos) ? 'incompleto' : estado;
}
function normalizarRecetaImportada(r) {
  const tipo = r.tipoComida == null ? [] : (Array.isArray(r.tipoComida) ? r.tipoComida : [r.tipoComida]);
  const comidas = tipo.map(c => String(c).toLowerCase().trim()).filter(c => CLAVES_COMIDA_IMPORTADAS.includes(c));
  const normalizada = {
    ...r,
    comidas: comidas.length ? comidas : ['comida', 'cena'],
    icono: r.icono || 'comida',
    pasos: Array.isArray(r.pasos) ? r.pasos : [],
    ingredientes: (r.ingredientes || []).filter(i => i && i.id && Number(i.gramos) > 0),
  };
  return { ...normalizada, estado: estadoDeclaradoReceta(normalizada) };
}
const cargaCatalogos = crearCargaDiferida('alimentos y recetas', async () => {
  const [importados, naturales] = await Promise.all([
    import('./alimentos-importados.js'),
    import('./alimentos-naturales.js'),
  ]);
  // Alimentos verificados (USDA FoodData Central CC0 / Open Food Facts
  // ODbL) y naturales: se añaden sin sobrescribir ningún registro
  // existente; el identificador es la única clave de deduplicación.
  const ya = new Set(ALIMENTOS.map(a => a.id));
  for (const [clave, lista] of [['importados', importados.ALIMENTOS_IMPORTADOS], ['naturales', naturales.ALIMENTOS_NATURALES]]) {
    const idsFuente = new Set();
    for (const a of lista || []) {
      if (a?.id) { idsAlimentosSerie.add(a.id); idsFuente.add(a.id); }
      if (a && a.id && !ya.has(a.id)) { ALIMENTOS.push(aplicarRacionRazonable(aplicarAlias(a))); ya.add(a.id); }
    }
    cuentaSerieAlimentos[clave] = idsFuente.size;
  }
  const [recetas, bml] = await Promise.all([
    import('./recetas-catalogo.js'),
    import('./recetas-biomusclelab.js'),
  ]);
  if (!RECETAS.length) {
    // Solo recetas reales con id: los huecos del catálogo importado no
    // entran, y cada receta se enriquece al cargar (categorías en
    // español, clasificación dietética y texto claro), como antes de la
    // fase J; sin esto los filtros dietéticos no verificaban ninguna.
    RECETAS.push(...(recetas.RECETAS_IMPORTADAS || [])
      .filter(r => r && r.id).map(normalizarRecetaImportada).map(enriquecerReceta));
    // BioMuscleLab: recetas activas ya normalizadas, mismo enriquecido.
    RECETAS.push(...(bml.RECETAS_BML || []).filter(r => r && r.id).map(enriquecerReceta));
  }
});

// Descarga (una vez) los catálogos de alimentos y recetas. Devuelve
// true si están disponibles; false si no se pudieron descargar (sin
// conexión y sin copia en caché): la pantalla lo dice con honestidad.
export const cargarCatalogosAlimentos = () => cargaCatalogos.cargar();
export const catalogosAlimentosListos = () => cargaCatalogos.listo();
export const estadoCatalogosAlimentos = () => cargaCatalogos.estado();
export const mensajeCatalogosSinDescargar = () => cargaCatalogos.mensajeError();

// Categorías en español derivadas de los datos de cada receta. Solo clasifican:
// no cambian ingredientes, cantidades ni valores nutricionales.
const CATS_INGREDIENTES = {
  carnes: ['pollo-pechuga', 'pavo-pechuga', 'ternera-solomillo', 'cerdo-lomo', 'jamon-serrano', 'usda-bacon', 'usda-cordero'],
  pescados: ['atun-natural', 'atun-aceite', 'salmon', 'merluza'],
  mariscos: ['gambas'],
  huevos: ['huevo', 'clara-huevo'],
  legumbres: ['lentejas', 'garbanzos', 'alubias', 'guisantes', 'tofu', 'tempeh', 'usda-hummus'],
  arroces: ['arroz-blanco', 'arroz-integral', 'usda-arroz-crudo'],
  pastas: ['pasta', 'pasta-integral', 'usda-pasta-cruda'],
  verduras: ['brocoli', 'espinacas', 'lechuga', 'tomate', 'calabacin', 'pimiento', 'zanahoria',
    'cebolla', 'champinones', 'coliflor', 'usda-col', 'usda-pepino', 'usda-berenjena',
    'usda-apio', 'usda-remolacha', 'usda-kale', 'usda-rabanos', 'usda-cebolleta',
    'usda-chalota', 'usda-salsa-tomate', 'usda-pure-tomate'],
};
const CATEGORIA_ES = {
  desayuno: 'desayunos', comida: 'comidas', cena: 'cenas', snack: 'snacks',
  snack_merienda: 'snacks', meriendas: 'snacks', snacks: 'snacks',
  pre_entreno: 'antes de entrenar', post_entreno: 'después de entrenar',
  preentreno: 'antes de entrenar', postentreno: 'después de entrenar',
  'antes de entrenars': 'antes de entrenar', 'después de entrenars': 'después de entrenar',
  postres_saludables: 'postres saludables', vegetarian: 'vegetarianas', vegan: 'veganas',
  soup: 'platos de cuchara', stew: 'platos de cuchara', salad: 'ensaladas',
  main: 'platos principales', 'gluten-free': 'sin gluten', meal_prep: 'preparables por adelantado',
  pescatarian: 'pescados', es: 'españolas', ES: 'españolas', sauce: 'salsas', side: 'acompañamientos',
};
export function categoriasEnEspanol(r) {
  if (!r) return [];
  // Solo etiquetas en español claro: las claves crudas del catálogo
  // (snack_merienda, vegetarian…) se traducen o se descartan, nunca se pintan.
  const out = new Set((r.categorias || []).map(c => CATEGORIA_ES[String(c).toLowerCase()] || c)
    .filter(c => typeof c === 'string' && !c.includes('_') && !/^[a-z-]+$/.test(c) || /[áéíóúñ ]/.test(c)
      || ['desayunos','comidas','cenas','snacks','ensaladas','vegetarianas','veganas','pescados','salsas','acompañamientos','carnes','huevos','legumbres','arroces','pastas','verduras','rápidas'].includes(c)));
  const comidas = r.comidas || [];
  if (comidas.includes('desayuno')) out.add('desayunos');
  if (comidas.includes('comida')) out.add('comidas');
  if (comidas.includes('snack')) out.add('snacks');
  if (comidas.includes('cena')) out.add('cenas');
  const tags = (r.categorias || []).map(c => String(c).toLowerCase());
  if (tags.includes('salad')) out.add('ensaladas');
  if (tags.includes('soup') || tags.includes('stew')) out.add('platos de cuchara');
  if (tags.includes('vegetarian') || tags.includes('vegan')) out.add('vegetarianas');
  if (tags.includes('pescatarian')) out.add('pescados');
  if (['soup', 'sauce', 'side'].some(t => tags.includes(t))) out.add('preparables por adelantado');
  const ids = new Set((r.ingredientes || []).map(i => String(i.id)));
  for (const [cat, lista] of Object.entries(CATS_INGREDIENTES)) {
    if (lista.some(id => ids.has(id))) out.add(cat);
  }
  const tiempo = (Number(r.tiempoPrep) || 0) + (Number(r.tiempoCoccion) || 0);
  if (tiempo > 0 && tiempo <= 20) out.add('rápidas');
  try {
    const porRacion = resumenRecetaPorRacion(r).total;
    // Categorías de uso real, derivadas de los datos ya presentes: no inventan
    // nutrientes ni cambian ingredientes. Requieren nutrientes principales por RACIÓN.
    // Antes de entrenar: energía disponible (carbohidratos) con grasa moderada.
    if (porRacion.carbs >= 40 && porRacion.grasa < 20
      && (comidas.includes('snack') || comidas.includes('desayuno') || (tiempo > 0 && tiempo <= 30))) {
      out.add('antes de entrenar');
    }
    // Después de entrenar: recuperación proteica con grasa moderada.
    if (porRacion.prot >= 35 && porRacion.grasa < 25) out.add('después de entrenar');
    if (porRacion.prot >= 25) out.add('altas en proteínas');
  } catch { /* receta sin ingredientes utilizables */ }
  return [...out];
}
// Clasificación dietética derivada (FASE 10 · PARTE 2). Se calcula una sola
// vez desde los ingredientes reales; activar filtros nunca modifica la receta.
// Español claro en los textos de receta que ve el usuario (nombre,
// descripción, ingredientes y pasos). No toca ids, cantidades ni valores:
// «fit», «bowl» o «whey» del catálogo importado se dicen en español.
export function textoClaroReceta(t) {
  if (typeof t !== 'string') return t;
  return t
    .replace(/\bpre[- ]?workout\b/gi, 'antes de entrenar')
    .replace(/\bpost[- ]?workout\b/gi, 'después de entrenar')
    .replace(/\bpre[- ]?entreno\b/gi, 'antes de entrenar')
    .replace(/\bpost[- ]?entreno\b/gi, 'después de entrenar')
    .replace(/\bsmoothie bowl\b/gi, 'bol de batido')
    .replace(/\bsmoothie\b/gi, 'batido').replace(/\bSmoothie\b/g, 'Batido')
    .replace(/\bbowl\b/gi, 'bol').replace(/\bBowl\b/g, 'Bol')
    .replace(/\bporridge\b/gi, 'avena cocida').replace(/\bPorridge\b/g, 'Avena cocida')
    .replace(/\bomelette\b/gi, 'tortilla francesa').replace(/\bOmelette\b/g, 'Tortilla francesa')
    .replace(/\bsandwich\b/gi, 'sándwich').replace(/\bSandwich\b/g, 'Sándwich')
    .replace(/queso cottage/gi, 'requesón').replace(/\bcottage\b/gi, 'requesón')
    .replace(/\bwhey\b/gi, 'proteína de suero de leche')
    .replace(/\blight\b/gi, 'bajo en grasa')
    .replace(/\bwaffles\b/gi, 'gofres').replace(/\bWaffles\b/g, 'Gofres')
    .replace(/\bcheesecake\b/gi, 'tarta de queso').replace(/\bCheesecake\b/g, 'Tarta de queso')
    .replace(/\bpudding\b/gi, 'pudin').replace(/\bPudding\b/g, 'Pudin')
    .replace(/\bbrownie\b/gi, 'bizcocho de chocolate').replace(/\bBrownie\b/g, 'Bizcocho de chocolate')
    .replace(/\bmuffins?\b/gi, 'magdalenas').replace(/\bMuffins?\b/g, 'Magdalenas')
    .replace(/\bchips\b/gi, 'crujientes')
    .replace(/\bproteina\b/gi, 'proteína').replace(/proteína isolada/gi, 'proteína aislada')
    .replace(/\bproteic[oa]s?\b/gi, 'con mucha proteína')
    .replace(/\s*\((Overnight Oats|Mug Cake|Corn Flakes|Zoodles|Key Lime Pie|Zucchini Chocolate Cake|Carrot Cake Muffins|Baked Cheesecake|Bircher muesli)\)/gi, '')
    .replace(/\bfit\b/gi, 'ligero').replace(/\bFit\b/g, 'Ligero')
    .replace(/\bfrijoles\b/gi, 'alubias')
    .replace(/recetas_210_revisadas\.json/gi, 'Biblioteca DanTal');
}
// Enriquecido único de cada receta al cargar el catálogo diferido:
// texto claro, categorías en español y clasificación dietética. Antes
// de la fase J esto corría sobre RECETAS ya poblado; al diferir la carga
// quedó corriendo sobre el array vacío y nunca se aplicaba.
function enriquecerReceta(r) {
  return {
    ...r,
    nombre: textoClaroReceta(r.nombre),
    descripcion: textoClaroReceta(r.descripcion),
    ingredientes: (r.ingredientes || []).map(ing => ({ ...ing, nombre: textoClaroReceta(ing.nombre) })),
    pasos: (r.pasos || []).map(textoClaroReceta),
    categorias: categoriasEnEspanol(r), dieta: clasificarReceta(r, alimentoPorId),
  };
}

// Totales y desglose de una receta.
export function resumenReceta(receta) {
  const items = (receta?.ingredientes || []).map(i => {
    const a = alimentoPorId(i.id);
    return { alimento: a, gramos: i.gramos, macros: macrosDe(a, i.gramos) };
  });
  return { items, total: sumarMacros(items.map(i => i.macros)) };
}

// Desglose y totales para un número concreto de raciones. Toda la nutrición
// sigue viniendo de resumenReceta(); aquí únicamente se escala el resultado.
// Por defecto se devuelve UNA ración real: las recetas que rinden varias
// deben dividir el total de la receta entre `raciones`.
export function resumenRecetaPorRacion(receta, raciones = 1) {
  const base = resumenReceta(receta);
  const propias = Math.max(1, Number(receta?.raciones) || 1);
  const n = Math.max(0.25, Number(raciones) || 1);
  const factor = n / propias;
  const escalar = m => Object.fromEntries(NUTRIENTES_MACRO
    .filter(k => k in (m || {})).map(k => [k, numeroSeguro(m[k]) * factor]));
  return {
    raciones: n,
    items: base.items.map(i => ({
      ...i, gramos: (Number(i.gramos) || 0) * factor, macros: escalar(i.macros),
    })),
    total: escalar(base.total),
  };
}

// =====================================================================
// Cálculo nutricional compartido (diario, informes y coach)
// ---------------------------------------------------------------------
// Una sola implementación para interpretar una entrada del diario:
// alimentos con nutrientes principales por 100 g, recetas (con ingredientes reales o de
// la biblioteca) y productos del escáner. Devuelve TODOS los nutrientes
// disponibles (nutrientes principales + vitaminas y minerales declarados) con precisión interna;
// el redondeo corresponde únicamente a la presentación.
// =====================================================================
export const hayMicros = m => Boolean(m && Object.keys(m).length);

function escalarMicros(micros = {}, factor = 1) {
  const out = {};
  for (const [k, v] of Object.entries(micros || {})) {
    if (!CLAVES_MICROS.includes(k)) continue;
    const x = Number(v);
    if (Number.isFinite(x) && x >= 0) out[k] = x * factor;
  }
  return out;
}

const microsDeAlimento = (alimento, gramos) =>
  escalarMicros(alimento?.micros100, numeroSeguro(gramos) / 100);

export function microsEntrada(entrada) {
  if (!entrada) return {};
  if (hayMicros(entrada.micros100)) {
    return escalarMicros(entrada.micros100, numeroSeguro(entrada.gramos) / 100);
  }
  if (entrada.tipo === 'receta') {
    const ings = Array.isArray(entrada.ingredientes) && entrada.ingredientes.length
      ? entrada.ingredientes
      : (RECETAS.find(x => x.id === entrada.id)?.ingredientes || []);
    if (!ings.length) return {};
    const partes = ings.map(i => microsDeAlimento(alimentoPorId(i.id), numeroSeguro(i.gramos)));
    // Solo se muestra un mineral si todos los ingredientes lo declaran.
    const completos = CLAVES_MICROS.filter(k => partes.every(p => k in p));
    // `racionesReceta` guarda de cuántas raciones es la receta original:
    // los ingredientes almacenados son los de la receta completa, así que
    // una ración es el total dividido entre ese número.
    const porReceta = Math.max(1, numeroSeguro(entrada.racionesReceta) || 1);
    const raciones = (numeroSeguro(entrada.racion) || 1) / porReceta;
    return Object.fromEntries(completos.map(k => [k, partes.reduce((s, p) => s + p[k], 0) * raciones]));
  }
  return microsDeAlimento(alimentoPorId(entrada.id), numeroSeguro(entrada.gramos));
}

// Única función de cálculo: interpreta una entrada y devuelve nutrientes principales y micros.
export function entradaNutrientes(entrada) {
  if (!entrada) return { macros: macrosDe(null, 0), micros: {} };

  let macros;
  if (entrada.macros100) {
    const factor = numeroSeguro(entrada.gramos) / 100;
    macros = Object.fromEntries(NUTRIENTES_MACRO.filter(k => k in entrada.macros100).map(k =>
      [k, numeroSeguro(entrada.macros100[k]) * factor]));
  } else if (entrada.tipo === 'receta') {
    let total;
    if (Array.isArray(entrada.ingredientes) && entrada.ingredientes.length) {
      total = sumarMacros(entrada.ingredientes.map(i =>
        macrosDe(alimentoPorId(i.id), numeroSeguro(i.gramos))));
    } else {
      const r = RECETAS.find(x => x.id === entrada.id);
      total = r ? resumenReceta(r).total : macrosDe(null, 0);
    }
    // 1 ración = 1 ración real de la receta, no la receta entera. Las entradas
    // antiguas sin `racionesReceta` siguen valiendo lo que valían (factor 1).
    const porReceta = Math.max(1, numeroSeguro(entrada.racionesReceta) || 1);
    const raciones = (numeroSeguro(entrada.racion) || 1) / porReceta;
    macros = Object.fromEntries(NUTRIENTES_MACRO.filter(k => k in total).map(k =>
      [k, numeroSeguro(total[k]) * raciones]));
  } else {
    macros = macrosDe(alimentoPorId(entrada.id), numeroSeguro(entrada.gramos));
  }

  return { macros: { ...BASE_MACROS, ...macros }, micros: microsEntrada(entrada) };
}

export const macrosEntrada = entrada => entradaNutrientes(entrada).macros;

export function sumarMicros(lista = []) {
  const out = {};
  for (const m of lista) {
    for (const [k, v] of Object.entries(m || {})) {
      if (!CLAVES_MICROS.includes(k)) continue;
      out[k] = (out[k] || 0) + numeroSeguro(v);
    }
  }
  return out;
}

// Agregado de un conjunto de entradas con la misma precisión que el diario.
export function consumoNutrientes(entradas = []) {
  const lista = Array.isArray(entradas) ? entradas : [];
  return {
    macros: sumarMacros(lista.map(macrosEntrada)),
    micros: sumarMicros(lista.map(microsEntrada)),
  };
}

// Fase I: habituales de una comida (franja) desde el diario real, para
// registrar en 1 toque. Mismo criterio que los frecuentes del coach
// (últimos 90 días), pero por franja y conservando la última entrada tal
// cual se registró (gramos o ración) como plantilla. Solo alimentos y
// recetas: una toma de suplemento no se clona (lleva su propia fecha e
// identidad). Función pura: recibe el diario, no toca estado.
const clonarEntrada = en => JSON.parse(JSON.stringify(en));
export function habitualesComida(comidas, clave, fechaRef, limite = 6) {
  const desde = (() => {
    const d = new Date(`${fechaRef}T12:00:00`);
    d.setDate(d.getDate() - 89);
    return d.toISOString().slice(0, 10);
  })();
  const conteo = new Map();
  for (const [fecha, dia] of Object.entries(comidas || {})) {
    if (fecha < desde || fecha > fechaRef) continue;
    for (const en of Array.isArray(dia?.[clave]) ? dia[clave] : []) {
      if (!en?.id || en.suplementoId || en.tipo === 'suplemento') continue;
      if (en.tipo !== 'receta' && !(Number(en.gramos) > 0)) continue;
      const k = `${en.tipo || 'alimento'}:${en.id}`;
      const x = conteo.get(k) || { id: en.id, tipo: en.tipo || 'alimento', veces: 0, ultimaFecha: '', plantilla: null };
      x.veces++;
      if (fecha >= x.ultimaFecha) { x.ultimaFecha = fecha; x.plantilla = clonarEntrada(en); }
      conteo.set(k, x);
    }
  }
  return [...conteo.values()]
    .sort((a, b) => b.veces - a.veces || b.ultimaFecha.localeCompare(a.ultimaFecha))
    .slice(0, limite);
}

// Fase I: entradas listas para copiar de un día a otro (una comida o el
// día entero). Clones sin identidad de plan: copiar nunca arrastra marcas
// de «ya pasado al diario» ni ids de entrada del planificador.
export function entradasParaCopiar(comidas, fecha, clave = null) {
  const dia = (comidas || {})[fecha] || {};
  const claves = clave ? [clave] : Object.keys(COMIDAS);
  const out = {};
  for (const c of claves) {
    const lista = (Array.isArray(dia[c]) ? dia[c] : []).map(en => {
      const copia = clonarEntrada(en);
      delete copia.entradaId;
      delete copia.pasadoAlDiario;
      return copia;
    });
    if (lista.length) out[c] = lista;
  }
  return out;
}
