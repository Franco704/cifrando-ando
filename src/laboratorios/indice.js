// Registro de laboratorios: cada lección pide uno por su tipo (labs: [{ type, title, ... }]).
import { $, esc } from '../nucleo/dom.js';
import { LG } from './genericos.js';
import { L1 } from './primer-parcial.js';
import { L2 } from './segundo-parcial.js';

export const LABORATORIOS = { ...LG, ...L1, ...L2, evidencia: (el, cfg) => L1.hash(el, { ...cfg, modo: 'evidencia' }) };

let n = 0;
export function montarLaboratorio(el, cfg) {
  const fn = LABORATORIOS[cfg.type];
  const id = `lab${++n}`;
  if (!fn) { el.innerHTML = `<p class="nota warn">Laboratorio desconocido: ${esc(cfg.type)}</p>`; return; }
  el.innerHTML = `<section class="lab" aria-labelledby="${id}">
    <header class="lab-head"><p class="lab-tipo">Laboratorio</p><h3 class="lab-title" id="${id}">${cfg.title}</h3></header>
    ${cfg.intro ? `<p class="lab-intro">${cfg.intro}</p>` : ''}
    <div class="lab-body"></div></section>`;
  try { fn($('.lab-body', el), { ...cfg, id }); }
  catch (err) { $('.lab-body', el).innerHTML = `<p class="nota warn">No se pudo iniciar el laboratorio: ${esc(err.message)}</p>`; console.error(err); }
}
