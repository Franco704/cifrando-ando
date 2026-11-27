// Laboratorios genéricos que reutilizan muchas lecciones: clasificar casos, recorrer un protocolo paso a paso y armar una matriz de riesgo.
import { $, shuffle } from '../nucleo/dom.js';

// clasificar: { categorias: [..], items: [{ t, c, e }] }. Cada caso se asigna a una categoría y se corrige todo junto.
function clasificar(el, cfg) {
  const items = cfg.ordenFijo ? cfg.items : shuffle(cfg.items);
  el.innerHTML = `
    <ol class="clasif">${items.map((it, i) => `
      <li class="clasif-item">
        <label for="${cfg.id}-${i}" class="clasif-t">${it.t}</label>
        <select id="${cfg.id}-${i}" data-i="${i}"><option value="">Elegí…</option>${cfg.categorias.map((c, k) => `<option value="${k}">${c}</option>`).join('')}</select>
        <p class="clasif-e" hidden></p>
      </li>`).join('')}</ol>
    <div class="lab-acciones"><button class="btn primario" type="button" data-act="corregir">Corregir</button><button class="btn" type="button" data-act="reiniciar">Empezar de nuevo</button></div>
    <p class="lab-salida" aria-live="polite"></p>`;
  $('[data-act="corregir"]', el).addEventListener('click', () => {
    let ok = 0;
    el.querySelectorAll('.clasif-item').forEach((li) => {
      const s = $('select', li), it = items[+s.dataset.i], bien = s.value !== '' && +s.value === it.c;
      ok += bien;
      li.classList.toggle('bien', bien); li.classList.toggle('mal', !bien);
      const p = $('.clasif-e', li);
      p.hidden = false;
      p.innerHTML = `<strong>${bien ? 'Bien.' : `Es ${cfg.categorias[it.c].toLowerCase()}.`}</strong> ${it.e || ''}`;
    });
    $('.lab-salida', el).textContent = `${ok} de ${items.length} bien clasificados.${ok === items.length ? ' Perfecto.' : ' Leé la explicación de los que fallaste.'}`;
  });
  $('[data-act="reiniciar"]', el).addEventListener('click', () => clasificar(el, cfg));
}

// pasos: diagrama de secuencia { actores: [..], pasos: [{ de, a, msg, d, cifrado? }] } que se recorre de a un mensaje
function pasos(el, cfg) {
  const A = cfg.actores, P = cfg.pasos;
  const ancho = 640, col = ancho / A.length, alto = 70 + P.length * 44;
  const x = (i) => col * i + col / 2;
  let paso = 0;
  el.innerHTML = `
    <div class="secuencia"><svg viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="Diagrama de secuencia: ${A.join(', ')}">
      ${A.map((a, i) => `<g class="actor"><rect x="${x(i) - col / 2 + 8}" y="6" width="${col - 16}" height="34" rx="2"/><text x="${x(i)}" y="28">${a}</text><line x1="${x(i)}" y1="40" x2="${x(i)}" y2="${alto - 6}"/></g>`).join('')}
      ${P.map((p, i) => { const y = 70 + i * 44, x1 = x(p.de), x2 = x(p.a), dir = x2 > x1 ? -1 : 1;
        // Un actor que procesa algo por su cuenta: rulo hacia la derecha (o la izquierda, si es el último)
        if (p.de === p.a) { const s = p.de === A.length - 1 ? -1 : 1, w = s * 26;
          return `<g class="msj${p.cifrado ? ' cifrado' : ''}" data-p="${i}"><path class="rulo" d="M${x1} ${y - 10}h${w}v16h${-w + s * 6}"/><path d="M${x1} ${y + 6}l${s * 9} -5v10z"/><text x="${x1 + s * 32}" y="${y}" style="text-anchor:${s > 0 ? 'start' : 'end'}">${i + 1}. ${p.msg}</text></g>`; }
        return `<g class="msj${p.cifrado ? ' cifrado' : ''}" data-p="${i}"><line x1="${x1}" y1="${y}" x2="${x2 + dir * 4}" y2="${y}"/><path d="M${x2} ${y}l${dir * 9} -5v10z"/><text x="${(x1 + x2) / 2}" y="${y - 8}">${i + 1}. ${p.msg}</text></g>`; }).join('')}
    </svg></div>
    <p class="secuencia-d" aria-live="polite"></p>
    <div class="lab-acciones"><button class="btn" type="button" data-act="ant">Anterior</button><button class="btn primario" type="button" data-act="sig">Siguiente paso</button><button class="btn" type="button" data-act="todo">Ver todo</button></div>
    ${P.some((p) => p.cifrado) ? '<p class="lab-ley"><span class="ley-cifrado"></span> Mensaje cifrado <span class="ley-claro"></span> Mensaje en claro</p>' : ''}`;
  const pintar = () => {
    el.querySelectorAll('.msj').forEach((g) => { const i = +g.dataset.p; g.classList.toggle('visto', i < paso); g.classList.toggle('actual', i === paso - 1); });
    const p = P[paso - 1];
    $('.secuencia-d', el).innerHTML = p ? `<strong>Paso ${paso} de ${P.length}: ${A[p.de]} → ${A[p.a]}.</strong> ${p.d}` : `${P.length} mensajes. Tocá “Siguiente paso” para recorrerlos.`;
    $('[data-act="ant"]', el).disabled = paso === 0;
    $('[data-act="sig"]', el).disabled = paso === P.length;
  };
  $('[data-act="ant"]', el).addEventListener('click', () => { paso--; pintar(); });
  $('[data-act="sig"]', el).addEventListener('click', () => { paso++; pintar(); });
  $('[data-act="todo"]', el).addEventListener('click', () => { paso = P.length; pintar(); });
  pintar();
}

// matriz: amenaza × impacto con probabilidad 0 (despreciable) a 3 (certeza), como las matrices del Capítulo 7
function matriz(el, cfg) {
  const NIV = ['–', '1', '2', '3'], NOM = ['despreciable', 'improbable', 'probable', 'certeza'];
  const v = cfg.valores.map((f) => [...f]);
  const pintar = () => {
    el.innerHTML = `
      <div class="tabla"><table class="matriz"><thead><tr><th scope="col">Impacto \\ amenaza</th>${cfg.columnas.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
      <tbody>${cfg.filas.map((f, i) => `<tr><th scope="row">${f}</th>${cfg.columnas.map((c, j) => `<td data-n="${v[i][j]}"><label class="sr-only" for="mx-${cfg.id}-${i}-${j}">${f} por ${c}</label><select id="mx-${cfg.id}-${i}-${j}" data-i="${i}" data-j="${j}">${NIV.map((n, k) => `<option value="${k}" ${k === v[i][j] ? 'selected' : ''}>${n}</option>`).join('')}</select></td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="lab-ley">– despreciable, 1 improbable, 2 probable, 3 certeza.</p>
      <h4>Por dónde empezar la auditoría</h4>
      <ol class="prioridad">${cfg.filas.flatMap((f, i) => cfg.columnas.map((c, j) => ({ f, c, n: v[i][j] }))).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 5).map((x) => `<li data-n="${x.n}"><strong>${x.f}</strong> por ${x.c.toLowerCase()}: ${NOM[x.n]}</li>`).join('') || '<li>Todas las combinaciones son despreciables.</li>'}</ol>`;
    el.querySelectorAll('select').forEach((s) => s.addEventListener('change', () => { v[+s.dataset.i][+s.dataset.j] = +s.value; pintar(); el.querySelector(`#${CSS.escape(s.id)}`).focus(); }));
  };
  pintar();
}

export const LG = { clasificar, pasos, matriz };
