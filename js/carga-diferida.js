// Carga diferida de catálogos pesados (fase J, 2.56).
// El núcleo pinta primero; cada catálogo grande (suplementos HSN,
// alimentos naturales, recetas, imágenes anatómicas) se descarga solo
// cuando se abre la pantalla que lo necesita y queda en la caché
// runtime del service worker para funcionar después sin conexión.
// Si no está descargado y no hay conexión, se dice con honestidad:
// nunca se inventa el contenido ni se deja la pantalla en blanco.

export const MENSAJE_SIN_DESCARGAR = nombre =>
  `El catálogo de ${nombre} aún no está descargado en este dispositivo y ahora no hay conexión. Conéctate una vez para descargarlo; después funcionará sin conexión.`;

// Cargador único por catálogo: una sola promesa en curso, reintento
// posible tras un fallo y estado consultable por la pantalla.
// `cargar` hace el trabajo real (import dinámico + poblar los datos);
// en pruebas se le pasa un doble.
export function crearCargaDiferida(nombre, cargar) {
  let estado = 'sin-descargar'; // sin-descargar | cargando | listo | error
  let promesa = null;
  let ultimoError = null;
  return {
    nombre,
    estado: () => estado,
    listo: () => estado === 'listo',
    error: () => ultimoError,
    mensajeError: () => MENSAJE_SIN_DESCARGAR(nombre),
    cargar() {
      if (estado === 'listo') return Promise.resolve(true);
      if (promesa) return promesa;
      estado = 'cargando';
      promesa = Promise.resolve()
        .then(cargar)
        .then(() => { estado = 'listo'; ultimoError = null; return true; })
        .catch(err => {
          estado = 'error';
          ultimoError = err instanceof Error ? err : new Error(String(err));
          return false;
        })
        .finally(() => { promesa = null; });
      return promesa;
    },
  };
}
