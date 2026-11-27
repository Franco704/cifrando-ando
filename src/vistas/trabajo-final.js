// #/trabajo-final: el trabajo final guiado por hitos, con la API de práctica, un XSS aislado y una cookie de sesión de prueba.
import { $, esc } from '../nucleo/dom.js';
import { almacen } from '../nucleo/almacen.js';
import { TRABAJO_FINAL as T } from '../trabajos-practicos/trabajo-final.js';

const VISIBLES = ['nombre', 'carrera'];

export function vistaTrabajoFinal(main) {
  document.title = 'Trabajo final, Cifrando Ando';
  const marcados = new Set(almacen.leer('si-tf', []));
  // Cookie de práctica, a propósito sin HttpOnly (desde JavaScript no se puede crear una que lo sea)
  try { document.cookie = 'sesion_demo=token-de-practica-no-sirve-para-nada; path=/; SameSite=Lax; max-age=3600'; } catch {}
  main.innerHTML = `
    <article class="leccion pagina-tf">
      <h1>Trabajo final: ${T.titulo}</h1>
      <p class="leccion-pos">Capítulos ${T.capitulos}.</p>
      <p class="tldr">${T.resumen}</p>
      <div class="nota warn"><p><strong>Solo sobre lo que es tuyo.</strong> Todo lo de esta página es de práctica y vive en esta guía. Para el hito final, usá una aplicación propia o una con permiso escrito del dueño: mirar las respuestas de la cuenta de otra persona no es una auditoría, es acceso indebido.</p></div>

      <section><h2>La aplicación de práctica</h2>
        <h3>1. Una API que devuelve de más</h3>
        <p>Abrí la pestaña <strong>Network</strong> y tocá el botón. La tabla muestra solo nombre y carrera; la respuesta trae mucho más.</p>
        <p class="acciones"><button class="btn primario" type="button" data-act="api">Pedir el listado de usuarios</button></p>
        <div class="tabla" data-out="api" aria-live="polite"></div>

        <h3>2. Un comentario que se ejecuta</h3>
        <p>Cada versión se dibuja en un marco aislado (<code>sandbox</code>), sin acceso a esta página.</p>
        <label class="bloque">Comentario <input data-k="xss" value='&lt;img src=x onerror="this.replaceWith(&apos;Se ejecutó un script inyectado&apos;)"&gt;' autocomplete="off" spellcheck="false"></label>
        <div class="xss">
          <figure><figcaption>Vulnerable: <code>innerHTML</code></figcaption><iframe title="Versión vulnerable" sandbox="allow-scripts" data-f="mal"></iframe></figure>
          <figure><figcaption>Segura: <code>textContent</code></figcaption><iframe title="Versión segura" sandbox="allow-scripts" data-f="bien"></iframe></figure>
        </div>

        <h3>3. Una cookie de sesión al alcance de cualquier script</h3>
        <p class="acciones"><button class="btn" type="button" data-act="cookie">Leer document.cookie</button></p>
        <p class="lab-salida" data-out="cookie" aria-live="polite"></p>
      </section>

      <section><h2>Hitos</h2><p class="sec-lede">Tildá cada uno cuando lo termines. El avance queda en este navegador.</p>
        <ol class="hitos">${T.hitos.map((h, i) => `<li><label><input type="checkbox" data-h="${i}" ${marcados.has(i) ? 'checked' : ''}><span><strong>${h.t}</strong>${h.d}</span></label></li>`).join('')}</ol>
        <p class="hitos-av" aria-live="polite"></p></section>
      <section><h2>Entregables</h2><ul>${T.entregables.map((e) => `<li>${e}</li>`).join('')}</ul></section>
      <section><h2>Cómo se evalúa</h2><div class="tabla"><table><thead><tr><th scope="col">Criterio</th><th scope="col">Peso</th></tr></thead><tbody>${T.rubrica.map(([c, p]) => `<tr><td>${c}</td><td>${p} %</td></tr>`).join('')}</tbody></table></div></section>
    </article>`;

  $('[data-act="api"]', main).addEventListener('click', async () => {
    const out = $('[data-out="api"]', main);
    try {
      const r = await fetch(`datos/usuarios.json?t=${Date.now()}`);
      const { usuarios } = await r.json();
      out.innerHTML = `<table><thead><tr>${VISIBLES.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${usuarios.map((u) => `<tr>${VISIBLES.map((c) => `<td>${esc(u[c])}</td>`).join('')}</tr>`).join('')}</tbody></table>
        <p class="lab-nota">La pantalla usa 2 campos; la respuesta trae ${Object.keys(usuarios[0]).length}. Buscalos en Network, Response.</p>`;
    } catch (e) { out.innerHTML = `<p class="nota warn">No se pudo pedir la API: ${esc(e.message)}. Abrí la guía desde un servidor (no desde file://).</p>`; }
  });

  const xss = $('[data-k="xss"]', main);
  const pintarXss = () => {
    const v = JSON.stringify(xss.value).replace(/</g, '\\u003c');
    const doc = (modo) => `<!doctype html><meta charset="utf-8"><style>body{font:15px system-ui;margin:10px;color:#18263d}</style><p>Último comentario:</p><div id="c"></div><script>document.getElementById('c').${modo} = ${v};<\/script>`;
    $('[data-f="mal"]', main).srcdoc = doc('innerHTML');
    $('[data-f="bien"]', main).srcdoc = doc('textContent');
  };
  xss.addEventListener('input', pintarXss);
  pintarXss();

  $('[data-act="cookie"]', main).addEventListener('click', () => {
    $('[data-out="cookie"]', main).innerHTML = document.cookie.includes('sesion_demo')
      ? `<code>${esc(document.cookie)}</code>. Si un atacante logra un XSS en esta página, lee lo mismo y puede secuestrar la sesión. Con <code>HttpOnly</code> (que solo puede poner el servidor), JavaScript no la vería.`
      : 'El navegador no guardó la cookie de práctica (puede pasar si las cookies están bloqueadas).';
  });

  const contar = () => { $('.hitos-av', main).textContent = `${marcados.size} de ${T.hitos.length} hitos completos.`; };
  $('.hitos', main).addEventListener('change', (e) => {
    const i = +e.target.dataset.h;
    e.target.checked ? marcados.add(i) : marcados.delete(i);
    almacen.guardar('si-tf', [...marcados]);
    contar();
  });
  contar();
}
