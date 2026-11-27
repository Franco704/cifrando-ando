// Umbral de un sistema biométrico: las puntuaciones de impostores y de usuarios legítimos se superponen.
// Subir el umbral baja la falsa aceptación (FAR) y sube el falso rechazo (FRR). Modelo: dos normales.
const erf = (x) => { // Abramowitz y Stegun 7.1.26 (error < 1,5e-7)
  const s = Math.sign(x); x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x));
};
const acumulada = (x, media, desvio) => 0.5 * (1 + erf((x - media) / (desvio * Math.SQRT2)));

// Perfiles de cada método (puntuación de 0 a 100): cuanto más separadas las campanas, mejor discrimina
export const METODOS = {
  voz: { impostor: [42, 11], legitimo: [64, 12] },
  firma: { impostor: [40, 12], legitimo: [66, 13] },
  huella: { impostor: [30, 9], legitimo: [72, 9] },
  retina: { impostor: [22, 6], legitimo: [80, 6] },
  iris: { impostor: [20, 5], legitimo: [82, 5] },
};

export function tasas(metodo, umbral) {
  const { impostor: [mi, si], legitimo: [ml, sl] } = METODOS[metodo];
  return { far: 1 - acumulada(umbral, mi, si), frr: acumulada(umbral, ml, sl) };
}

// Umbral donde FAR = FRR (tasa de error igual, EER), por bisección
export function umbralEer(metodo) {
  let a = 0, b = 100;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; const { far, frr } = tasas(metodo, m); far > frr ? (a = m) : (b = m); }
  const u = (a + b) / 2;
  return { umbral: u, eer: tasas(metodo, u).far };
}
