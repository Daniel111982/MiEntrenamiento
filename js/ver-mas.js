// Patrón único «ver más» de DanTal (2.58): los listados largos pintan una
// primera ventana y amplían con un botón, en vez de pintar cientos de
// tarjetas de golpe. Quien llama guarda cuántos elementos lleva visibles
// (en su estado de interfaz) y lo reinicia al cambiar búsqueda o filtro;
// aquí solo vive el cálculo de la ventana y el HTML del pie, para que
// todos los listados se comporten igual. Sin DOM ni estado global.

// Elementos por ventana según el listado (primera pintura y cada «ver más»).
export const PASO_VER_MAS = {
  suplementos: 24,
  alimentos: 40,
  recetas: 24,
  historial: 30,
  fotos: 12,
};

// Ventana visible de una lista: nunca menos de un paso ni más del total,
// aunque el contador guardado venga de un filtro anterior más amplio.
export function ventanaVerMas(lista, visibles, paso) {
  const total = Array.isArray(lista) ? lista.length : 0;
  const pasoSeguro = Math.max(1, Math.trunc(Number(paso)) || 1);
  const pedidos = Math.trunc(Number(visibles)) || pasoSeguro;
  const mostrando = Math.max(0, Math.min(total, Math.max(pasoSeguro, pedidos)));
  return {
    mostradas: (Array.isArray(lista) ? lista : []).slice(0, mostrando),
    mostrando,
    total,
    quedan: total - mostrando,
  };
}

// Pie del listado: «Mostrando X de Y» y, si quedan, el botón
// «Ver más (quedan Z)». Si la lista cabe en la primera ventana no se
// pinta nada. `atributo` permite el prefijo propio de suplementos
// (data-sup-a) sin duplicar el patrón.
export function htmlVerMas({ mostrando = 0, total = 0, paso = 1, accion = '',
  atributo = 'data-a', sustantivo = '' } = {}) {
  if (!total || total <= paso) return '';
  const quedan = Math.max(0, total - mostrando);
  const boton = quedan > 0 && accion
    ? `<button type="button" class="btn sec" ${atributo}="${accion}">Ver más (quedan ${quedan})</button>`
    : '';
  return `<div class="ver-mas">
    <p class="tenue centro" aria-live="polite">Mostrando ${mostrando} de ${total}${sustantivo}</p>
    ${boton}
  </div>`;
}
