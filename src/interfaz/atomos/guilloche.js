// Átomo: roseta de guilloché, el trazado de líneas finas que imprimen billetes y pasaportes para que no se puedan falsificar.
// Cada módulo tiene la suya (parámetros distintos de una hipotrocoide), como un sello propio.
const hipotrocoide = (R, r, d, escala, pasos = 720) => {
  const vueltas = r / gcd(R, r);
  let p = '';
  for (let i = 0; i <= pasos; i++) {
    const t = (i / pasos) * 2 * Math.PI * vueltas;
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
    p += `${i ? 'L' : 'M'}${(x * escala).toFixed(1)} ${(y * escala).toFixed(1)}`;
  }
  return p;
};
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// Parámetros por semilla: R y r enteros para que la curva cierre
const PARAMS = [[96, 36, 52], [100, 30, 60], [90, 40, 44], [105, 35, 56], [96, 28, 50], [88, 32, 58], [110, 44, 50], [100, 36, 46], [99, 33, 62], [96, 24, 52], [104, 26, 54], [96, 40, 64]];

export function roseta(semilla = 0, { tam = 160, capas = 3, clase = 'roseta' } = {}) {
  const [R, r, d] = PARAMS[semilla % PARAMS.length];
  const maximo = R - r + d;
  const trazos = Array.from({ length: capas }, (_, i) => {
    const escala = (tam / 2 - 2) / maximo * (1 - i * 0.16);
    return `<path d="${hipotrocoide(R, r, d - i * 6, escala, 900)}" />`;
  }).join('');
  return `<svg class="${clase}" viewBox="${-tam / 2} ${-tam / 2} ${tam} ${tam}" width="${tam}" height="${tam}" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="${tam > 200 ? 0.5 : 0.6}">${trazos}</g></svg>`;
}
