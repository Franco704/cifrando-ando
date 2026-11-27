// Esteganografía por el bit menos significativo (LSB) de los canales R, G y B de una imagen RGBA.
// Cabecera de 16 bits con el largo del mensaje en bytes (UTF-8), después los bytes.
const canales = (pixeles) => { const out = []; for (let i = 0; i < pixeles.length; i++) if (i % 4 !== 3) out.push(i); return out; };

export const capacidad = (pixeles) => Math.floor(canales(pixeles).length / 8) - 2;

export function ocultar(pixeles, texto) {
  const bytes = new TextEncoder().encode(texto);
  if (bytes.length > Math.min(capacidad(pixeles), 65535)) throw new Error(`El mensaje no entra: la imagen admite ${capacidad(pixeles)} bytes.`);
  const datos = [bytes.length >> 8, bytes.length & 255, ...bytes];
  const out = new Uint8ClampedArray(pixeles);
  const idx = canales(out);
  let k = 0;
  for (const b of datos) for (let bit = 7; bit >= 0; bit--) { const i = idx[k++]; out[i] = (out[i] & 254) | ((b >> bit) & 1); }
  return out;
}

export function revelar(pixeles) {
  const idx = canales(pixeles);
  const byte = (j) => { let b = 0; for (let bit = 0; bit < 8; bit++) b = (b << 1) | (pixeles[idx[j * 8 + bit]] & 1); return b; };
  const largo = (byte(0) << 8) | byte(1);
  if (largo > capacidad(pixeles)) return '';
  return new TextDecoder('utf-8', { fatal: false }).decode(Uint8Array.from({ length: largo }, (_, j) => byte(j + 2)));
}

// Cuántos valores cambiaron (para mostrar que el ojo no lo nota: cada cambio es de ±1 sobre 255)
export const cambios = (a, b) => a.reduce((n, v, i) => n + (v !== b[i]), 0);
