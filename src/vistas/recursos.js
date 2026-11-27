// Recursos: parciales modelo, TP resueltos, fichas para memorizar, catálogo de laboratorios y apuntes de compañeros.
import { $, irA, shuffle } from '../nucleo/dom.js';
import { almacen } from '../nucleo/almacen.js';
import { PARCIALES, MODULOS, EXAMENES, TPS, FICHAS, LABS, leccion, leccionesDe, modulo } from '../temario/indice.js';
import { consigna } from './leccion.js';
import { icono } from '../interfaz/atomos/icono.js';

const titulo = (u) => `<h2><span class="h2-par">${u.title}</span>${u.name}</h2>`;
const saltos = (prefijo, lista) => `<nav class="filtro" aria-label="Ir a una sección">${lista.map((u) => `<a class="btn sm" href="#${prefijo}-${u.id}" data-salto data-u="${u.id}">${u.title}</a>`).join('')}</nav>`;
const activarSaltos = (main) => main.querySelectorAll('[data-salto]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); irA($(a.getAttribute('href'), main)); }));
const teoria = (id) => { const l = leccion(id); return l ? `<p class="q-link"><a href="#/${l.id}">Ver la teoría: ${l.title}</a></p>` : ''; };
const bloque = (prefijo, items) => items.map((it) => `<div class="consigna">${consigna(prefijo, it)}${teoria(it[3])}</div>`).join('');

export function vistaParciales(main) {
  document.title = 'Parciales modelo, Cifrando Ando';
  main.innerHTML = `
    <article class="leccion pagina-examenes">
      <h1>Parciales modelo</h1>
      <p class="tldr">La cursada tiene <strong>dos parciales con su recuperatorio</strong> y un <strong>integral</strong> con el suyo. Estos ${EXAMENES.length} exámenes están armados con los TP, los apuntes y los resúmenes (no hay parciales reales en el material): cada consigna está resuelta como se espera en el examen y enlazada a su lección.</p>
      <div class="nota"><p>Escribí cada respuesta en papel, con reloj, antes de abrir la solución. Para practicar con preguntas cerradas están los simulacros de cada parcial y el <a href="#/integral">integral con reloj</a>.</p></div>
      ${saltos('px', PARCIALES)}
      ${PARCIALES.map((u) => `<section data-u="${u.id}" id="px-${u.id}">${titulo(u)}
        <p class="acciones"><a class="btn sm" href="#/simulacro/${u.id}">Simulacro del ${u.title.toLowerCase()}</a></p>
        ${EXAMENES.filter((e) => e.unit === u.id).map((e) => {
          const teo = e.items.filter(([k]) => !k.startsWith('P')), pra = e.items.filter(([k]) => k.startsWith('P'));
          return `<details class="examen"><summary><b>${e.title}</b><span>${e.sub}. ${e.items.length} consignas</span></summary>
            <div class="examen-cuerpo"><h4>Parte teórica</h4>${bloque('Consigna ', teo)}<h4>Parte práctica</h4>${bloque('Consigna ', pra)}</div></details>`;
        }).join('')}</section>`).join('')}
    </article>`;
  activarSaltos(main);
}

export function vistaTps(main) {
  document.title = 'TP resueltos, Cifrando Ando';
  const n = TPS.reduce((a, t) => a + t.items.length, 0);
  main.innerHTML = `
    <article class="leccion pagina-examenes">
      <h1>Trabajos prácticos resueltos</h1>
      <p class="tldr">Los ${TPS.length} trabajos prácticos de la cartilla general de la cátedra (Ing. Zakhour e Ing. Carriles), ${n} consignas resueltas. Los TP 1 y 2 parten de la resolución del grupo de <strong>Daniel Escalante</strong> (3K3), revisada: en el TP 1 se corrigió una PPPI mal calculada. Los TP se entregan impresos y en soporte digital.</p>
      <nav class="filtro" aria-label="Ir a un TP">${TPS.map((t) => `<a class="btn sm" href="#tp-${t.n}" data-salto>TP ${t.n}</a>`).join('')}</nav>
      ${TPS.map((t) => `<section id="tp-${t.n}"><h2><span class="h2-par">TP ${t.n}</span>${t.titulo}</h2>${bloque('Consigna ', t.items)}</section>`).join('')}
    </article>`;
  activarSaltos(main);
}

// Fichas: tarjetas que se dan vuelta, con autoevaluación (sabía / repasar) guardada en el navegador
const sabidas = new Set(almacen.leer('si-fichas', []));
export function vistaFichas(main, arg) {
  document.title = 'Fichas, Cifrando Ando';
  const m = modulo(arg) || MODULOS[0];
  const deck = FICHAS.filter((f) => f.m === m.id);
  const key = (f) => `${f.m}:${f.n}`;
  let orden = deck.filter((f) => !sabidas.has(key(f))), i = 0;
  if (!orden.length) orden = [...deck];
  main.innerHTML = `
    <article class="leccion pagina-fichas">
      <h1>Fichas</h1>
      <p class="tldr">${FICHAS.length} tarjetas para memorizar: las de la cursada (capítulos 1 a 4) y las listas que se piden de memoria del segundo parcial. Pensá la respuesta, dale vuelta y decí si la sabías: las que sabés salen del mazo.</p>
      <label class="campos"><span>Módulo</span><select data-k="m">${PARCIALES.map((u) => `<optgroup label="${u.title}">${MODULOS.filter((x) => x.unit === u.id).map((x) => `<option value="${x.id}" ${x === m ? 'selected' : ''}>Cap. ${x.cap}: ${x.title} (${FICHAS.filter((f) => f.m === x.id).length})</option>`).join('')}</optgroup>`).join('')}</select></label>
      <div class="mazo" aria-live="polite"></div>
      <details class="lab-mas"><summary>Ver todas las fichas del módulo</summary><dl class="fichas">${deck.map((f) => `<div class="ficha"><dt>${f.n}</dt><dd>${f.f}${f.d ? `<small>${f.d}</small>` : ''}</dd></div>`).join('')}</dl></details>
      <p><a href="#/${leccionesDe(m.id)[0].id}">Ir a la teoría del capítulo ${m.cap}</a></p>
    </article>`;
  $('[data-k="m"]', main).addEventListener('change', (e) => { location.hash = `#/fichas/${e.target.value}`; });
  const mazo = $('.mazo', main);
  const pintar = () => {
    const quedan = deck.filter((f) => !sabidas.has(key(f))).length;
    if (i >= orden.length) {
      mazo.innerHTML = `<div class="mazo-fin"><p><strong>${quedan ? `Te quedan ${quedan} por repasar.` : 'Sabés todo el mazo.'}</strong></p><p class="acciones"><button class="btn primario" type="button" data-act="otra">${quedan ? 'Repasar las que faltan' : 'Volver a empezar'}</button></p></div>`;
      $('[data-act="otra"]', mazo).addEventListener('click', () => { if (!quedan) deck.forEach((f) => sabidas.delete(key(f))); almacen.guardar('si-fichas', [...sabidas]); orden = shuffle(deck.filter((f) => !sabidas.has(key(f)))); i = 0; pintar(); });
      return;
    }
    const f = orden[i];
    mazo.innerHTML = `
      <p class="mazo-cuenta">Ficha ${i + 1} de ${orden.length}. Sabés ${deck.length - quedan} de ${deck.length}.</p>
      <button class="tarjeta" type="button" aria-pressed="false" aria-label="${f.n}. Tocá para ver la respuesta">
        <span class="tarjeta-cara frente"><span class="tarjeta-t">${f.n}</span>${f.d ? `<span class="tarjeta-pista">Pista: ${f.d}</span>` : ''}</span>
        <span class="tarjeta-cara dorso">${f.f}</span>
      </button>
      <p class="acciones"><button class="btn" type="button" data-act="no">Repasar</button><button class="btn primario" type="button" data-act="si">La sabía</button></p>`;
    const t = $('.tarjeta', mazo);
    t.addEventListener('click', () => { const v = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', v); });
    mazo.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
      b.dataset.act === 'si' ? sabidas.add(key(f)) : sabidas.delete(key(f));
      almacen.guardar('si-fichas', [...sabidas]);
      i++; pintar(); $('.tarjeta, [data-act="otra"]', mazo)?.focus();
    }));
  };
  pintar();
}

// Catálogo: todos los laboratorios de la guía, por capítulo
export function vistaLaboratorios(main) {
  document.title = 'Laboratorios, Cifrando Ando';
  main.innerHTML = `
    <article class="leccion pagina-labs">
      <h1>Laboratorios</h1>
      <p class="tldr">${LABS.length} laboratorios para aprender haciendo: calcular PPPI, romper un César, firmar con RSA, ocultar un mensaje en una imagen, recorrer Kerberos o escanear archivos con tres técnicas de antivirus. Cada uno vive dentro de su lección, junto a la teoría que explica.</p>
      ${PARCIALES.map((u) => `<section data-u="${u.id}">${titulo(u)}
        <ol class="labs-lista">${LABS.filter(({ l }) => modulo(l.module).unit === u.id).map(({ cfg, l }) => `<li><a href="#/${l.id}"><span class="labs-cap">Cap. ${modulo(l.module).cap}</span><strong>${cfg.title}</strong><span>${l.title}</span></a></li>`).join('')}</ol></section>`).join('')}
    </article>`;
}

const APUNTES = [
  { autor: 'Juana Vicente', pdfs: [['apuntes/juana-vicente-resumen.pdf', 'Resumen de la cursada', '22 páginas. Unidades 1 a 4: propiedades de la información, análisis de riesgo y PPPI, medidas de protección, validación, respaldo, almacenamiento, UPS y procesos de encriptación.', '540 KB']] },
];

export function vistaApuntes(main) {
  document.title = 'Apuntes, Cifrando Ando';
  main.innerHTML = `
    <article class="leccion pagina-apuntes">
      <h1>Apuntes de compañeros</h1>
      <p class="tldr">Resúmenes que armaron otros estudiantes cursando Seguridad Informática y que compartieron para esta guía. Ante cualquier diferencia, valen la cátedra y las lecciones.</p>
      ${APUNTES.map(({ autor, pdfs }) => `<section><h2>${autor}</h2>
      <ul class="herr">${pdfs.map(([h, t, d, peso]) => `<li><a href="${h}" target="_blank" rel="noopener">${icono('apuntes', 26)}<strong>${t}</strong><span>${d} PDF, ${peso}.</span></a></li>`).join('')}</ul></section>`).join('')}
      <section><h2>Daniel Escalante</h2><p>Sus apuntes de clase de los siete capítulos, las tarjetas de estudio, el resumen del modelo OSI y los TP de su grupo son la base de las lecciones, las <a href="#/fichas">fichas</a> y los <a href="#/tps">TP resueltos</a>.</p></section>
    </article>`;
}
