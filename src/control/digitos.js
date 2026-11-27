// Dígitos de verificación (filtro 3 del embudo de validación): detectan errores de transcripción y de transposición.
const soloDigitos = (s) => String(s).replace(/\D/g, '');

// CUIT/CUIL (AFIP): pesos 5 4 3 2 7 6 5 4 3 2 sobre los 10 primeros dígitos, módulo 11.
// Devuelve el dígito, o null cuando el resultado es 10 (AFIP no lo asigna: cambia el prefijo).
export function digitoCuit(diez) {
  const d = soloDigitos(diez);
  if (d.length !== 10) return null;
  const pesos = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  const r = 11 - (pesos.reduce((s, p, i) => s + p * +d[i], 0) % 11);
  return r === 11 ? 0 : r === 10 ? null : r;
}
export const cuitValido = (cuit) => { const d = soloDigitos(cuit); return d.length === 11 && digitoCuit(d.slice(0, 10)) === +d[10]; };

// Luhn (tarjetas de crédito, IMEI): duplica uno de cada dos dígitos desde la derecha.
export function digitoLuhn(base) {
  const d = soloDigitos(base);
  let s = 0;
  for (let i = 0; i < d.length; i++) {
    let x = +d[d.length - 1 - i];
    if (i % 2 === 0) { x *= 2; if (x > 9) x -= 9; }
    s += x;
  }
  return (10 - (s % 10)) % 10;
}
export const luhnValido = (num) => { const d = soloDigitos(num); return d.length > 1 && digitoLuhn(d.slice(0, -1)) === +d.at(-1); };

// ICAO 9303 (zona de lectura mecánica de pasaportes): pesos 7 3 1; dígitos valen lo suyo, A–Z de 10 a 35, '<' vale 0.
const valorIcao = (c) => (c === '<' ? 0 : /\d/.test(c) ? +c : c.charCodeAt(0) - 55);
export const digitoIcao = (s) => [...s.toUpperCase()].reduce((t, c, i) => t + valorIcao(c) * [7, 3, 1][i % 3], 0) % 10;

// Línea 2 de un pasaporte (TD3, 44 caracteres) con sus cinco dígitos de control
export function lineaMrz({ documento, nacionalidad, nacimiento, sexo, vencimiento, opcional }) {
  const rel = (s, n) => (s + '<'.repeat(n)).slice(0, n);
  const doc = rel(documento, 9), op = rel(opcional, 14);
  const a = doc + digitoIcao(doc), b = nacimiento + digitoIcao(nacimiento), c = vencimiento + digitoIcao(vencimiento), d = op + digitoIcao(op);
  const linea = a + rel(nacionalidad, 3) + b + sexo + c + d;
  return linea + digitoIcao(a + b + c + d);
}

// Todas las transposiciones de dos dígitos vecinos distintos: ¿cuántas detecta cada algoritmo?
export function transposiciones(numero, valido) {
  const d = soloDigitos(numero), out = [];
  for (let i = 0; i < d.length - 1; i++) {
    if (d[i] === d[i + 1]) continue;
    const t = d.slice(0, i) + d[i + 1] + d[i] + d.slice(i + 2);
    out.push({ posicion: i, numero: t, detectada: !valido(t) });
  }
  return out;
}
