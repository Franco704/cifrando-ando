// Todo el temario listo para las vistas.
import { PARCIALES, MODULOS as TODOS_LOS_MODULOS } from './catalogo.js';
import { LESSONS } from './lecciones.js';
import { EXAMENES } from '../examenes/parciales.js';
import { INTEGRAL } from '../examenes/integral.js';
import { TPS } from '../trabajos-practicos/tps.js';
import { FICHAS } from '../estudio/fichas.js';

export { PARCIALES, FICHAS, INTEGRAL, EXAMENES, TPS };
export const LECCIONES = LESSONS;
export const MODULOS = TODOS_LOS_MODULOS.filter((m) => LECCIONES.some((l) => l.module === m.id));
const porId = Object.fromEntries(LECCIONES.map((l) => [l.id, l]));
export const leccion = (id) => porId[id];

// Todas las preguntas con id estable (lección:índice): el progreso guardado depende de estos ids.
export const PREGUNTAS = LECCIONES.flatMap((l) => (l.quiz || []).map((q, i) => ({ ...q, id: `${l.id}:${i}`, lesson: l, module: l.module })));
// Integral: cada pregunta apunta (l) a la lección que conviene releer si se falla
export const PREGUNTAS_INTEGRAL = INTEGRAL.questions.map((q, i) => { const l = porId[q.l] || LECCIONES[0]; return { ...q, id: `int:${i}`, lesson: l, module: l.module }; });
export const preguntaPorId = Object.fromEntries([...PREGUNTAS, ...PREGUNTAS_INTEGRAL].map((q) => [q.id, q]));
// Todos los laboratorios, con la lección donde viven (para el catálogo #/laboratorios)
export const LABS = LECCIONES.flatMap((l) => (l.labs || []).map((cfg, i) => ({ cfg, i, l })));

export const parcial = (id) => PARCIALES.find((u) => u.id === id);
export const modulo = (id) => MODULOS.find((m) => m.id === id);
export const leccionesDe = (modId) => LECCIONES.filter((l) => l.module === modId);
export const modulosDe = (u) => MODULOS.filter((m) => m.unit === u);
export const etiqueta = (m) => `Capítulo ${m.cap}${m.tp !== '—' ? `, TP ${m.tp}` : ''}`;
