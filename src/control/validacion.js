// El embudo de validación del Capítulo 3 aplicado a un movimiento bancario: cada filtro informa qué controló.
import { luhnValido } from './digitos.js';

export const LIMITES = { min: 1, max: 500000, cajero: 100000 };

export function validarMovimiento(m) {
  const r = [];
  const campos = ['cuenta', 'tipo', 'importe', 'canal'];
  const faltan = campos.filter((c) => m[c] === '' || m[c] == null);
  r.push({ filtro: 'Prueba de existencia', ok: !faltan.length, msg: faltan.length ? `Faltan datos esenciales: ${faltan.join(', ')}.` : 'Todos los campos esenciales tienen valor.' });
  const imp = Number(m.importe);
  const enRango = Number.isFinite(imp) && imp >= LIMITES.min && imp <= LIMITES.max;
  r.push({ filtro: 'Prueba de límites y rangos', ok: enRango, msg: enRango ? `El importe está entre $${LIMITES.min} y $${LIMITES.max.toLocaleString('es-AR')}.` : `El importe debe estar entre $${LIMITES.min} y $${LIMITES.max.toLocaleString('es-AR')}.` });
  const combina = !(m.tipo === 'extraccion' && m.canal === 'cajero' && imp > LIMITES.cajero);
  r.push({ filtro: 'Prueba de combinación', ok: combina, msg: combina ? 'Tipo, canal e importe son coherentes entre sí.' : `Una extracción por cajero no puede superar $${LIMITES.cajero.toLocaleString('es-AR')}: el valor de un campo invalida el de otro.` });
  const dv = luhnValido(m.cuenta || '');
  r.push({ filtro: 'Dígito de verificación', ok: dv, msg: dv ? 'El último dígito de la cuenta coincide con el algoritmo de Luhn.' : 'El dígito verificador no coincide: hay un error de transcripción o de transposición.' });
  return r;
}

// Control de lote: cantidad y total calculados antes del envío contra lo que llegó
export function controlLote(movimientos, declarado) {
  const cantidad = movimientos.length;
  const total = movimientos.reduce((s, m) => s + Number(m.importe || 0), 0);
  return { cantidad, total, okCantidad: cantidad === declarado.cantidad, okTotal: total === declarado.total };
}
