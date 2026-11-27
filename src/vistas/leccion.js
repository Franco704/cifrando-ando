// Una lección: teoría con sus laboratorios, preguntas, ejercicios, las consignas de los TP y de los parciales modelo que la usan, y navegación.
import { $ } from '../nucleo/dom.js';
import { LECCIONES, PREGUNTAS, TPS, EXAMENES, modulo, parcial, leccionesDe } from '../temario/indice.js';
import { montarLaboratorio } from '../laboratorios/indice.js';
import { montarCuestionario } from '../estudio/opcion-multiple.js';
import { hechas, alternarHecha } from '../estudio/progreso.js';
import { roseta } from '../interfaz/atomos/guilloche.js';
import { pintarRiel } from '../interfaz/organismos/armazon.js';

const NIVEL = { 1: 'Básico', 2: 'Intermedio', 3: 'Desafío' };

// Molécula: un ejercicio con pistas y solución plegadas
export const ejercicio = ({ tag, level, title, prompt, hints, solution }) => `
  <article class="ejercicio">
    <header class="ej-cab"><span class="ej-tag">${tag}</span>${level ? `<span class="ej-nivel" data-nivel="${level}">${NIVEL[level]}</span>` : ''}</header>
    ${title ? `<h3>${title}</h3>` : ''}
    <div class="ej-consigna">${prompt}</div>
    ${hints ? `<details class="pista"><summary>Ver pistas</summary><ul>${hints.map((h) => `<li>${h}</li>`).join('')}</ul></details>` : ''}
    <details class="solucion"><summary>Ver solución</summary><div class="sol-cuerpo">${solution}</div></details>
  </article>`;

// Consigna de un TP o de un examen: [número, enunciado, solución, lección]
export const consigna = (prefijo, [num, texto, sol]) => ejercicio({ tag: `${prefijo}${num.replace(/^P/, 'práctica ')}`, prompt: `<p>${texto}</p>`, solution: sol });

export function vistaLeccion(main, idx) {
  const l = LECCIONES[idx];
  const m = modulo(l.module), u = parcial(m.unit);
  const prev = LECCIONES[idx - 1], next = LECCIONES[idx + 1];
  const labs = l.labs || [];
  document.body.dataset.unit = m.unit;
  document.title = `${l.title}, Cifrando Ando`;

  // Laboratorios que el cuerpo no ubica van al final de la teoría
  const ubicados = new Set([...l.body.matchAll(/data-lab="(\d+)"/g)].map((x) => +x[1]));
  const resto = labs.map((_, i) => i).filter((i) => !ubicados.has(i)).map((i) => `<div class="lab-mount" data-lab="${i}"></div>`).join('');
  const propios = (l.exercises || []).map((ex, i) => ejercicio({ ...ex, tag: `Práctica ${i + 1}` })).join('');
  const deTps = TPS.flatMap((tp) => tp.items.filter((it) => it[3] === l.id).map((it) => consigna(`TP ${tp.n}, consigna `, it))).join('');
  const enExamenes = [...new Set(EXAMENES.filter((e) => e.items.some((it) => it[3] === l.id)).map((e) => e.short))];
  const quiz = PREGUNTAS.filter((q) => q.lesson === l);
  const delModulo = leccionesDe(m.id);

  main.innerHTML = `
    <article class="leccion">
      <header class="leccion-cab">
        <p class="miga"><span class="miga-par">${u.title}</span><a href="#/${delModulo[0].id}">Capítulo ${m.cap}: ${m.title}</a></p>
        <div class="leccion-sello" aria-hidden="true">${roseta(+m.id.slice(1), { tam: 96, capas: 2 })}</div>
        <h1>${l.title}</h1>
        <p class="leccion-pos">Lección ${delModulo.indexOf(l) + 1} de ${delModulo.length} del módulo${enExamenes.length ? `. Tomada en: ${enExamenes.map((s) => `<a href="#/parciales">${s}</a>`).join(', ')}` : ''}</p>
      </header>
      <p class="tldr">${l.tldr}</p>
      ${l.goals ? `<div class="metas"><p>Al terminar vas a poder:</p><ul>${l.goals.map((g) => `<li>${g}</li>`).join('')}</ul></div>` : ''}
      <div class="cuerpo">${l.body}${resto}</div>
      ${quiz.length ? '<section class="sec-quiz" id="comprobar"><h2>Comprobá lo que entendiste</h2><p class="sec-lede">La corrección es inmediata. Lo que falles queda guardado para repasar.</p><div class="quiz-mount"></div></section>' : ''}
      ${propios ? `<section class="practica" id="ejercicios"><h2>Ejercicios</h2><p class="sec-lede">Resolvelos en papel antes de abrir la solución.</p>${propios}</section>` : ''}
      ${deTps ? `<section class="practica" id="tps"><h2>En los trabajos prácticos</h2><p class="sec-lede">Las consignas de la cartilla que se resuelven con esta lección. Están todas en <a href="#/tps">TP resueltos</a>.</p>${deTps}</section>` : ''}
      <div class="hecha-fila">
        <button class="btn hecha-btn" type="button" aria-pressed="${hechas.has(l.id)}">${hechas.has(l.id) ? 'Lección completada' : 'Marcar como completada'}</button>
      </div>
      <nav class="paginador" aria-label="Lecciones">
        ${prev ? `<a class="ant" href="#/${prev.id}"><small>Anterior</small><strong>${prev.title}</strong></a>` : '<span></span>'}
        ${next && next.module === l.module ? `<a class="sig" href="#/${next.id}"><small>Siguiente</small><strong>${next.title}</strong></a>` : `<a class="sig" href="#/quiz/${m.id}"><small>Para cerrar el módulo</small><strong>Cuestionario: ${m.title}</strong></a>`}
      </nav>
    </article>`;

  main.querySelectorAll('.lab-mount').forEach((el) => { const cfg = labs[+el.dataset.lab]; if (cfg) montarLaboratorio(el, cfg); });
  if (quiz.length) montarCuestionario($('.quiz-mount', main), quiz, { mode: 'inline' });
  $('.hecha-btn', main).addEventListener('click', (e) => {
    const on = alternarHecha(l.id);
    e.currentTarget.setAttribute('aria-pressed', on);
    e.currentTarget.textContent = on ? 'Lección completada' : 'Marcar como completada';
  });
  pintarRiel(main, [...main.querySelectorAll('.cuerpo > h2, .leccion > section > h2')]);
}
