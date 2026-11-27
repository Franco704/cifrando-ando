// Autocomprobación del contenido: lecciones, preguntas, laboratorios, exámenes, TP, fichas y trabajo final. Uso: node tests/contenido.test.js
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { LECCIONES, MODULOS, PREGUNTAS, PREGUNTAS_INTEGRAL, INTEGRAL, EXAMENES, TPS, FICHAS, LABS, leccion } from '../src/temario/indice.js';
import { MODULOS as TODOS } from '../src/temario/catalogo.js';
import { LABORATORIOS } from '../src/laboratorios/indice.js';
import { TRABAJO_FINAL } from '../src/trabajos-practicos/trabajo-final.js';
import { lineaMrz, digitoIcao } from '../src/control/digitos.js';

const ids = new Set();
const basura = /NaN|undefined|\[object Object\]/;
for (const l of LECCIONES) {
  assert(!ids.has(l.id), `id repetido ${l.id}`); ids.add(l.id);
  assert(TODOS.some((m) => m.id === l.module), `módulo inexistente en ${l.id}`);
  assert(l.title && l.tldr && l.body && l.keywords, `lección incompleta ${l.id}`);
  for (const c of l.labs || []) {
    assert(LABORATORIOS[c.type], `laboratorio ${c.type} sin registrar en ${l.id}`);
    if (c.type === 'clasificar') c.items.forEach((it) => assert(it.c >= 0 && it.c < c.categorias.length, `categoría fuera de rango en ${l.id}: ${it.t}`));
    if (c.type === 'pasos') c.pasos.forEach((p) => assert(c.actores[p.de] && c.actores[p.a], `actor inexistente en ${l.id}`));
  }
  [...l.body.matchAll(/data-lab="(\d+)"/g)].forEach((m) => assert(l.labs?.[+m[1]], `lab(${m[1]}) sin definir en ${l.id}`));
  assert((l.quiz || []).length >= 4, `pocas preguntas en ${l.id}`);
  for (const q of l.quiz) assert(q.a >= 0 && q.a < q.o.length && q.e && new Set(q.o).size === q.o.length, `pregunta mal armada en ${l.id}: ${q.q}`);
  assert(!basura.test(l.body + JSON.stringify(l.exercises || [])), `NaN/undefined en ${l.id}`);
  // Guía de estilo: sin puntos medios como separadores
  assert(!/ · /.test(l.body + l.tldr), `punto medio en ${l.id}`);
}
assert.strictEqual(MODULOS.length, TODOS.length, 'hay módulos sin lecciones');
INTEGRAL.questions.forEach((q) => { assert(leccion(q.l), `el integral apunta a una lección inexistente: ${q.l}`); assert(q.a >= 0 && q.a < q.o.length && q.e, `respuesta fuera de rango en el integral: ${q.q}`); });
for (const e of EXAMENES) for (const [k, t, s, l] of e.items) assert(k && t && s && leccion(l) && !basura.test(s), `consigna incompleta ${e.id}#${k}`);
for (const tp of TPS) for (const [k, t, s, l] of tp.items) assert(k && t && s && leccion(l) && !basura.test(s), `TP ${tp.n}.${k} incompleto o con lección inexistente (${l})`);
assert.strictEqual(TPS.length, 9, 'faltan TP');
FICHAS.forEach((f) => assert(TODOS.some((m) => m.id === f.m) && f.n && f.f, `ficha mal armada: ${f.n}`));
TODOS.forEach((m) => assert(FICHAS.some((f) => f.m === m.id), `módulo sin fichas: ${m.id}`));
assert.strictEqual(TRABAJO_FINAL.rubrica.reduce((a, [, p]) => a + p, 0), 100, 'la rúbrica del trabajo final no suma 100');
JSON.parse(readFileSync(new URL('../datos/usuarios.json', import.meta.url)));
// La zona de lectura mecánica de la portada valida con sus propios dígitos
const l2 = lineaMrz({ documento: 'SI2026UTN', nacionalidad: 'UTN', nacimiento: '260301', sexo: '<', vencimiento: '261231', opcional: 'FRT<3K3' });
assert(l2.length === 44 && digitoIcao(l2.slice(0, 9)) === +l2[9] && digitoIcao(l2.slice(13, 19)) === +l2[19]);
console.log(`contenido OK: ${MODULOS.length} módulos, ${LECCIONES.length} lecciones, ${LABS.length} laboratorios, ${PREGUNTAS.length} preguntas, ${PREGUNTAS_INTEGRAL.length} del integral, ${EXAMENES.length} parciales, ${TPS.reduce((a, t) => a + t.items.length, 0)} consignas de TP, ${FICHAS.length} fichas`);
