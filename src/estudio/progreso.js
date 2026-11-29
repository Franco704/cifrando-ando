// Progreso del alumno, guardado en el navegador (claves si-*).
import { almacen } from '../nucleo/almacen.js';
import { LECCIONES, PREGUNTAS, preguntaPorId, leccionesDe } from '../temario/indice.js';

export const hechas = new Set(almacen.leer('si-hechas', []));
// Resultado por pregunta: { [id]: { ok, tries } }. id = lección:índice
export const respuestas = almacen.leer('si-respuestas', {});
export const mejores = almacen.leer('si-mejores', {});

const oyentes = new Set();
export const alCambiarProgreso = (fn) => oyentes.add(fn);
const avisar = () => oyentes.forEach((fn) => fn());

export function alternarHecha(id) {
  if (!hechas.has(id)) globalThis.gcEvento?.('leccion', id);
  hechas.has(id) ? hechas.delete(id) : hechas.add(id);
  almacen.guardar('si-hechas', [...hechas]);
  avisar();
  return hechas.has(id);
}

export function registrar(q, ok) {
  respuestas[q.id] = { ok, tries: (respuestas[q.id]?.tries || 0) + 1 };
  almacen.guardar('si-respuestas', respuestas);
  avisar();
}

export function guardarMejor(modId, pct) {
  mejores[modId] = Math.max(mejores[modId] ?? 0, pct);
  almacen.guardar('si-mejores', mejores);
  avisar();
}

export const paraRepasar = () => Object.keys(respuestas).filter((id) => preguntaPorId[id] && !respuestas[id].ok);
export const hechasDe = (modId) => leccionesDe(modId).filter((l) => hechas.has(l.id)).length;
export const siguienteLeccion = () => LECCIONES.find((l) => !hechas.has(l.id)) || LECCIONES[0];

// Porcentaje de aciertos del módulo; null hasta tener al menos 3 respuestas
export function aciertos(modId) {
  const qs = PREGUNTAS.filter((q) => q.module === modId && respuestas[q.id]);
  return qs.length < 3 ? null : Math.round((qs.filter((q) => respuestas[q.id].ok).length / qs.length) * 100);
}
