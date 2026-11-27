// Funciones resumen con la Web Crypto del navegador (también existe en Node 22): SHA-1, SHA-256 y SHA-512.
export async function resumen(texto, algoritmo = 'SHA-256') {
  const bytes = typeof texto === 'string' ? new TextEncoder().encode(texto) : texto;
  const h = await crypto.subtle.digest(algoritmo, bytes);
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Efecto avalancha: cuántos bits cambian entre dos resúmenes hexadecimales del mismo largo
export function bitsDistintos(a, b) {
  let n = 0;
  for (let i = 0; i < a.length; i++) { let x = parseInt(a[i], 16) ^ parseInt(b[i], 16); while (x) { n += x & 1; x >>= 1; } }
  return n;
}
