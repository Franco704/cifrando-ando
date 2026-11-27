// RSA de juguete con BigInt: primos chicos para ver cada paso (en la vida real, n tiene 2048 bits o más).
export const mcd = (a, b) => { a = BigInt(a); b = BigInt(b); while (b) [a, b] = [b, a % b]; return a; };

export function potenciaMod(base, exp, m) {
  base = BigInt(base) % BigInt(m); exp = BigInt(exp); m = BigInt(m);
  let r = 1n;
  while (exp > 0n) { if (exp & 1n) r = (r * base) % m; base = (base * base) % m; exp >>= 1n; }
  return r;
}

// Inverso modular por Euclides extendido: d tal que e·d ≡ 1 (mod φ)
export function inversoMod(e, m) {
  let [r0, r1] = [BigInt(m), BigInt(e) % BigInt(m)], [t0, t1] = [0n, 1n];
  while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [t0, t1] = [t1, t0 - q * t1]; }
  if (r0 !== 1n) return null;
  return ((t0 % BigInt(m)) + BigInt(m)) % BigInt(m);
}

export const esPrimo = (n) => { n = Number(n); if (n < 2 || !Number.isInteger(n)) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

// Genera el par de claves: pública (e, n) y privada (d, n). Devuelve { error } si los datos no sirven.
export function generarClaves(p, q, e) {
  if (!esPrimo(p) || !esPrimo(q)) return { error: 'p y q tienen que ser primos.' };
  if (p === q) return { error: 'p y q tienen que ser distintos.' };
  const n = BigInt(p) * BigInt(q), phi = BigInt(p - 1) * BigInt(q - 1);
  const E = BigInt(e);
  if (E <= 1n || E >= phi || mcd(E, phi) !== 1n) return { error: `e tiene que estar entre 1 y φ(n) = ${phi} y ser coprimo con φ(n).` };
  return { n, phi, e: E, d: inversoMod(E, phi) };
}

export const cifrar = (m, e, n) => potenciaMod(m, e, n);
export const descifrar = (c, d, n) => potenciaMod(c, d, n);
// Firma: el emisor eleva el resumen a su clave privada; cualquiera verifica con la pública
export const firmar = (resumen, d, n) => potenciaMod(resumen, d, n);
export const verificar = (firma, resumen, e, n) => potenciaMod(firma, e, n) === BigInt(resumen) % BigInt(n);

// Resumen de juguete del mensaje (suma de códigos módulo n). shortcut: no es una función hash criptográfica; en el lab se aclara.
export const resumenDeJuguete = (texto, n) => [...String(texto)].reduce((s, c, i) => (s * 31n + BigInt(c.codePointAt(0)) + BigInt(i)) % BigInt(n), 7n);
