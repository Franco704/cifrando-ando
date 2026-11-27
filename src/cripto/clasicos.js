// Cifrados clásicos sobre el alfabeto castellano de 27 letras (con Ñ). Lo que no es letra pasa sin cambios.
export const ALFABETO = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
const N = ALFABETO.length;
const mod = (a, n = N) => ((a % n) + n) % n;
// Saca tildes pero conserva la Ñ
export const normalizar = (t) => String(t).toUpperCase().replace(/Ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'Ñ');

export const cesar = (texto, k) => [...normalizar(texto)].map((c) => { const i = ALFABETO.indexOf(c); return i < 0 ? c : ALFABETO[mod(i + k)]; }).join('');

// Vigenère: el desplazamiento de cada letra lo da la letra de la clave que le toca (las no letras no consumen clave)
export function vigenere(texto, clave, signo = 1) {
  const k = [...normalizar(clave)].map((c) => ALFABETO.indexOf(c)).filter((i) => i >= 0);
  if (!k.length) return normalizar(texto);
  let j = 0;
  return [...normalizar(texto)].map((c) => { const i = ALFABETO.indexOf(c); return i < 0 ? c : ALFABETO[mod(i + signo * k[j++ % k.length])]; }).join('');
}

// Transposición por columnas: se escribe por filas bajo la clave y se lee por columnas en el orden alfabético de la clave
export function transposicion(texto, clave) {
  const t = normalizar(texto).replace(/\s/g, '');
  const k = normalizar(clave).replace(/\s/g, '');
  if (!k) return t;
  const orden = [...k].map((c, i) => [c, i]).sort((a, b) => ALFABETO.indexOf(a[0]) - ALFABETO.indexOf(b[0]) || a[1] - b[1]).map(([, i]) => i);
  const filas = Math.ceil(t.length / k.length);
  const rel = t.padEnd(filas * k.length, 'X');
  return orden.map((col) => Array.from({ length: filas }, (_, f) => rel[f * k.length + col]).join('')).join('');
}

// Frecuencia relativa de las letras del castellano (%), para romper César por análisis de frecuencias
export const FRECUENCIA_ES = { A: 12.5, B: 1.4, C: 4.7, D: 5.9, E: 13.7, F: 0.7, G: 1.0, H: 0.7, I: 6.3, J: 0.4, K: 0.0, L: 5.0, M: 3.2, N: 6.7, Ñ: 0.3, O: 8.7, P: 2.5, Q: 0.9, R: 6.9, S: 8.0, T: 4.6, U: 3.9, V: 0.9, W: 0.0, X: 0.2, Y: 0.9, Z: 0.5 };

export function frecuencias(texto) {
  const letras = [...normalizar(texto)].filter((c) => ALFABETO.includes(c));
  const f = Object.fromEntries([...ALFABETO].map((c) => [c, 0]));
  letras.forEach((c) => f[c]++);
  return { f, total: letras.length };
}

// Prueba los 27 desplazamientos y los ordena por parecido con el castellano (chi cuadrado: menor es mejor)
export function romperCesar(cifrado) {
  return [...Array(N).keys()].map((k) => {
    const claro = cesar(cifrado, -k);
    const { f, total } = frecuencias(claro);
    const chi = total ? [...ALFABETO].reduce((s, c) => { const e = (FRECUENCIA_ES[c] / 100) * total || 0.01; return s + (f[c] - e) ** 2 / e; }, 0) : 0;
    return { k, claro, chi };
  }).sort((a, b) => a.chi - b.chi);
}
