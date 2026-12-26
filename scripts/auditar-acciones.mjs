// Auditoría de acciones de la interfaz y del contrato Google Health.
//
// Nació del aviso «Acción desconocida» al pulsar «Conectar con Google»
// (2026-12-26, 2.62): el botón y su handler existían; quien no reconocía
// la acción era la Edge Function desplegada, distinta de la del repo.
// Esta auditoría comprueba en local, sin red:
//   1. Toda acción data-a / data-sup-a / data-fc-a literal tiene handler
//      (switch de clic, listener de input/change o lectura del input).
//   2. Las acciones que el cliente manda a la Edge Function
//      `google-health` son exactamente las que su switch acepta.
// Uso: node scripts/auditar-acciones.mjs  (sale con 1 si algo falta)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const leer = ruta => readFileSync(join(raiz, ruta), 'utf8');
const js = readdirSync(join(raiz, 'js'))
  .filter(f => f.endsWith('.js') && !/catalogo|importados/.test(f))
  .map(f => `js/${f}`);
const fuentes = Object.fromEntries([...js, 'index.html'].map(f => [f, leer(f)]));

const literales = (atributo) => {
  const usadas = new Map();
  const re = new RegExp(`${atributo}="([A-Za-z0-9_-]+)"`, 'g');
  for (const [f, s] of Object.entries(fuentes)) {
    for (const m of s.matchAll(re)) {
      if (!usadas.has(m[1])) usadas.set(m[1], new Set());
      usadas.get(m[1]).add(f);
    }
  }
  return usadas;
};
const casos = s => new Set([...s.matchAll(/case '([A-Za-z0-9_-]+)':/g)].map(m => m[1]));
const comparaciones = (s, patron) =>
  new Set([...s.matchAll(patron)].map(m => m[1]));

// Acciones de input/select/checkbox que no van por el switch de clic:
// se leen en listeners de input/change o al guardar el formulario.
const LEIDAS = {
  betaDiasCustom: 'input leído al crear el código beta',
  objetivoDia: 'input leído al guardar objetivos por tipo de día',
  objetivosDiaActivo: 'checkbox leído al guardar objetivos por tipo de día',
  compraMarcar: 'checkbox con listener change propio',
  calcE: 'input de calculadora (listener input/change)',
  calcN: 'input de calculadora (listener input/change)',
  calcF: 'input de calculadora (listener input/change)',
  calcFVol: 'input de calculadora (listener input/change)',
  supFiltroMarca: 'select de filtro (mapa filtrosSelect)',
  supFiltroLinea: 'select de filtro (mapa filtrosSelect)',
  supFiltroCategoria: 'select de filtro (mapa filtrosSelect)',
  supFiltroFormato: 'select de filtro (mapa filtrosSelect)',
  supFiltroSabor: 'select de filtro (mapa filtrosSelect)',
  supFiltroFav: 'checkbox de filtro (listener input)',
};

let fallos = 0;
const revisar = (atributo, handlers) => {
  const usadas = literales(atributo);
  const sin = [...usadas].filter(([a]) => !handlers.has(a) && !(a in LEIDAS));
  console.log(`${atributo}: ${usadas.size} acciones, ${sin.length} sin handler`);
  for (const [a, fs] of sin) {
    console.log(`  ✗ ${a} (${[...fs].join(', ')})`);
    fallos++;
  }
  return usadas;
};

const app = fuentes['js/app.js'];
const handlersApp = new Set([
  ...casos(app),
  ...comparaciones(app, /dataset\.a === '([A-Za-z0-9_-]+)'/g),
  ...comparaciones(app, /\bd\.a === '([A-Za-z0-9_-]+)'/g),
  ...comparaciones(app, /includes\(d\.a\)|includes\(t\.dataset\.a\)/g),
]);
for (const lista of app.matchAll(/\[((?:'[A-Za-z0-9_-]+',?\s*)+)\]\.includes\((?:d\.a|t\.dataset\.a)\)/g)) {
  for (const m of lista[1].matchAll(/'([A-Za-z0-9_-]+)'/g)) handlersApp.add(m[1]);
}
revisar('data-a', handlersApp);
revisar('data-sup-a', casos(fuentes['js/suplementos-ui.js']));
revisar('data-fc-a', new Set([
  ...casos(fuentes['js/foto-comida.js']),
  ...comparaciones(fuentes['js/foto-comida.js'], /\ba === '([A-Za-z0-9_-]+)'/g),
]));

// Contrato cliente ↔ Edge Function google-health.
const cliente = new Set([...app.matchAll(/googleHealthNube\('([a-z]+)'/g)].map(m => m[1]));
const servidor = casos(leer('supabase/functions/google-health/index.ts'));
const soloCliente = [...cliente].filter(a => !servidor.has(a));
const soloServidor = [...servidor].filter(a => !cliente.has(a));
console.log(`google-health: cliente [${[...cliente].sort().join(', ')}] · servidor [${[...servidor].sort().join(', ')}]`);
if (soloCliente.length || soloServidor.length) {
  console.log(`  ✗ desalineadas: solo cliente ${soloCliente}, solo servidor ${soloServidor}`);
  fallos++;
}

if (fallos) {
  console.error(`Auditoría de acciones: ${fallos} problema(s).`);
  process.exit(1);
}
console.log('Auditoría de acciones: todo con handler y contrato alineado.');
