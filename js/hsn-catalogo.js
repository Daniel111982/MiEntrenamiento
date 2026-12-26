// Catálogo oficial de HSN, diferido y partido en piezas (fase J, 2.56).
// Antes era un solo módulo de 11,3 MB importado al arrancar y precargado
// en cada actualización; además no cabía en una publicación (la frase
// «snack proteico» quedó fuera en la 2.54 por el límite de tamaño).
// Ahora el contenido idéntico vive en js/hsn/parte-01..10.js
// (~1,15 MB cada una) y se descarga solo al abrir Suplementos; queda en
// la caché runtime del service worker para funcionar sin conexión.
// Publicación: cada parte cabe de sobra; si el snapshot total supera el
// límite del conector, se publican primero solo las partes (inofensivas
// sin este cargador) y después el resto de la versión.
// Versión 6: mismo contenido que la 5 más «snack proteico»; subir la
// versión hace que la importación a IndexedDB se repita una vez.
import { crearCargaDiferida } from './carga-diferida.js';

export const HSN_META = {"version": 6, "fechaImportacion": "2026-11-25", "fuente": "Sitemap oficial HSN + fichas públicas", "sitemap": "https://www.hsnstore.com/sitemaps/dcom/sitemap.xml", "totalBases": 966, "totalVariantes": 2546, "fechaEnriquecimiento": "2026-11-26", "enriquecimiento": {"descripcion": "Enriquecimiento nutricional real desde fuentes oficiales de HSN, sin reimportar el catálogo.", "fuentes": ["Fichas públicas oficiales de HSN (tabla nutricional y perfil de aminoácidos).", "Informes analíticos oficiales de HSN enlazados desde las fichas públicas (columna Declaración).", "Endpoint oficial HSN de información nutricional por producto hijo (/catalog/variant/information/)."], "variantesEnriquecidas": 40, "aminoacidosFichaPublica": 30, "aminoacidosInformeOficial": 10, "variantesEnriquecidasV5": 511, "variantesConMacros100V5": 481, "variantesConMacrosRacionV5": 481, "variantesConServiciosV5": 507, "variantesConAdvertenciasV5": 30, "variantesSinTablaDeclarada": 14, "discrepanciasConservadas": 13, "detalle": "Cada dato incorporado conserva valor, unidad, base, fuente, URL, fecha y tipo declarado. No se han copiado datos entre sabores, ni se han alterado los 690 aminoácidos enriquecidos previamente, las 10 trazas individuales ni los productos fuera de alcance."}};
export const HSN_PARTES = 10;

let catalogo = null;
const carga = crearCargaDiferida('suplementos HSN', async () => {
  const mods = await Promise.all(
    Array.from({ length: HSN_PARTES }, (_, i) =>
      import(`./hsn/parte-${String(i + 1).padStart(2, '0')}.js`)));
  catalogo = {
    ...HSN_META,
    bases: mods.flatMap(m => m.default?.bases || []),
    variantes: mods.flatMap(m => m.default?.variantes || []),
  };
  if (catalogo.bases.length !== HSN_META.totalBases
      || catalogo.variantes.length !== HSN_META.totalVariantes) {
    catalogo = null;
    throw new Error('Catálogo HSN incompleto');
  }
});

// Descarga el catálogo completo (una vez). true si está disponible.
export const cargarCatalogoHSN = () => carga.cargar();
export const catalogoHSNListo = () => carga.listo();
export const estadoCatalogoHSN = () => carga.estado();
export const mensajeHSNSinDescargar = () => carga.mensajeError();
// Catálogo ya descargado, o null si aún no (nunca se inventa).
export const catalogoHSN = () => catalogo;
