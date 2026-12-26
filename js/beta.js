// =====================================================================
// Personas de prueba · solo lectura local (fase G).
//
// Antes este módulo firmaba códigos DTB en el cliente con una clave
// interna. Como la clave viajaba en el código de la app, cualquiera
// podía forjar un código local válido. Esa firma se ha retirado:
//   · Ya no se generan códigos locales (generarCodigo rechaza).
//   · Ya no se canjea ningún código en el cliente (leerCodigo rechaza
//     siempre): los códigos nuevos son los de la beta nube, que se
//     generan y se validan en el servidor (Supabase, ver nube.js:
//     generarCodigoBetaNube / canjearBetaNube y el registro con código).
//   · Quien ya tenía la beta local activada la conserva: su estado
//     guardado (u.beta: etiqueta, inicio, expira) se sigue leyendo con
//     estaCaducada / diasRestantes / estadoBetaLocal hasta su fecha de
//     fin, sin revalidar el código con el que se activó.
// =====================================================================

// Los códigos locales ya no activan nada; solo queda la lectura del
// estado beta ya guardado en el dispositivo.
export const CODIGOS_LOCALES_ACTIVOS = false;

const MAX_DIAS = 3650; // 10 años, más que de sobra
// Formato histórico DTB-XXX-XXXXXXXX-XXXX, solo para reconocerlo y
// explicar que está retirado. Ya no hay clave ni firma que comprobar.
const RE_CODIGO_LOCAL = /^DTB-([0-9A-Z]{3})-([0-9A-Z]{8})-([0-9A-Z]{4})$/;

const acotarDias = n => Math.max(0, Math.min(MAX_DIAS, Math.floor(Number(n) || 0)));

const ERROR_RETIRADO = 'Los códigos de invitación locales (DTB-…) ya no activan el acceso: ahora los códigos se validan en el servidor. Pide un código nuevo y canjéalo con tu cuenta en la nube. Si ya tenías la beta activada en este dispositivo, se conserva hasta su fecha de fin.';
const ERROR_NO_LOCAL = 'Ese código no se puede canjear en este dispositivo: los códigos de invitación se validan en el servidor. Entra con tu cuenta en la nube y canjéalo allí, o pide un código nuevo.';

// Retirado: ya no se firman códigos en el cliente. Se mantiene la
// exportación para no romper a quien la importa (app.js), pero rechaza
// siempre en lugar de entregar un código forjable.
export async function generarCodigo() {
  throw new Error('Los códigos de invitación ya no se generan en el dispositivo: genéralos desde tu cuenta en la nube, donde el servidor los valida.');
}

// Retirado como canje: ningún código activa la beta en el cliente, ni
// siquiera uno DTB con la antigua firma correcta. Devuelve siempre
// { ok: false, error } con el motivo, para que la interfaz lo muestre.
export async function leerCodigo(texto) {
  const limpio = String(texto || '')
    .toUpperCase()
    .replace(/[^0-9A-Z]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '');
  return { ok: false, error: RE_CODIGO_LOCAL.test(limpio) ? ERROR_RETIRADO : ERROR_NO_LOCAL };
}

// Fecha local en formato 'AAAA-MM-DD' a milisegundos UTC (a medianoche).
const aMs = f => {
  const [a, m, d] = String(f || '').slice(0, 10).split('-').map(Number);
  if (!a || !m || !d) return NaN;
  return Date.UTC(a, m - 1, d);
};

// Suma días a una fecha 'AAAA-MM-DD' y devuelve otra fecha 'AAAA-MM-DD'.
export function sumarDiasIso(fecha, dias) {
  const ms = aMs(fecha) + Math.round(Number(dias) || 0) * 86400000;
  const d = new Date(ms);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

// ¿Ha caducado? `expira` vacío o null significa sin límite.
export function estaCaducada(expira, hoyIso) {
  if (!expira) return false;
  return String(expira).slice(0, 10) < String(hoyIso).slice(0, 10);
}

// Días que quedan. null = sin límite; 0 = hoy es el último día; negativo = ya caducada.
export function diasRestantes(expira, hoyIso) {
  if (!expira) return null;
  const dif = aMs(expira) - aMs(hoyIso);
  return Number.isNaN(dif) ? null : Math.round(dif / 86400000);
}

// Lee el estado beta ya guardado en el dispositivo (u.beta), tal como se
// activó en su día, sin revalidar ningún código. Es la vía de
// compatibilidad para quien ya tenía la beta local activada.
export function estadoBetaLocal(beta, hoyIso) {
  if (!beta || typeof beta !== 'object') return null;
  const expira = beta.expira ? String(beta.expira).slice(0, 10) : null;
  const caducada = estaCaducada(expira, hoyIso);
  return {
    etiqueta: String(beta.etiqueta || ''),
    inicio: beta.inicio ? String(beta.inicio).slice(0, 10) : null,
    expira,
    caducada,
    activa: !caducada,
    diasRestantes: diasRestantes(expira, hoyIso),
  };
}

// Texto corto y claro para una duración en días.
export function etiquetaDuracion(dias) {
  const d = acotarDias(dias);
  if (!d) return 'Sin límite';
  if (d === 7) return '1 semana';
  if (d === 14) return '2 semanas';
  if (d === 21) return '3 semanas';
  if (d === 30) return '1 mes';
  if (d === 60) return '2 meses';
  if (d === 90) return '3 meses';
  if (d === 180) return '6 meses';
  if (d === 365) return '1 año';
  return d === 1 ? '1 día' : `${d} días`;
}
