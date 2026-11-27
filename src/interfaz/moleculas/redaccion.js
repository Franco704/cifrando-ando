/* Moléculas para escribir lecciones. Cada lección:
   { id, module, title, keywords, tldr, goals?, body, labs?, exercises?, quiz? }
   - body puede incluir lab(i) para ubicar el laboratorio i dentro de la teoría (los que no se ubican van al final).
   - labs: [{ type, title, intro?, ...config }] (los tipos se registran en src/laboratorios/indice.js)
   - exercises: [{ title, tp? ('1.9' = TP 1, consigna 9), level (1-3), prompt, hints?, solution }]
   - quiz: [{ q, o: [opciones], a: índice correcto, e: explicación }] */
export { esc } from '../../nucleo/dom.js';
export const table = (head, rows, cls = '') => `<div class="tabla"><table class="${cls}"><thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// kind: '' (nota), 'tip', 'warn', 'exam' (lo que suele tomarse)
export const note = (html, kind = '') => `<div class="nota ${kind}">${html.trim().startsWith('<') ? html : `<p>${html}</p>`}</div>`;
export const lab = (i) => `<div class="lab-mount" data-lab="${i}"></div>`;
// Secuencia real (pasos de un proceso): numerada
export const flow = (...steps) => `<ol class="flujo">${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
export const def = (term, text, source) => `<figure class="def"><figcaption>${term}</figcaption><blockquote><p>${text}</p></blockquote>${source ? `<p class="def-src">${source}</p>` : ''}</figure>`;
export const fig = (inner, caption) => `<figure class="fig">${inner}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
export const code = (txt, lang = '') => `<pre class="code" data-lang="${lang}">${txt.trim().replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`;
// Lista de pares término → explicación, compacta
export const terms = (pairs) => `<dl class="terminos">${pairs.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
