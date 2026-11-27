// Laboratorios de los capítulos 5 a 7: permisos, biometría, antivirus y checklist de auditoría.
import { $, esc, num } from '../nucleo/dom.js';
import { aOctal, aSimbolico, puede } from '../accesos/permisos.js';
import { tasas, umbralEer, METODOS } from '../accesos/biometria.js';
import { escanear, ARCHIVOS, huella } from '../malware/escaner.js';

// Permisos UNIX: rwx ↔ octal y quién puede hacer qué
function permisos(el) {
  const USUARIOS = [
    { nombre: 'ana', grupos: ['contables'], d: 'ana, la propietaria' },
    { nombre: 'beto', grupos: ['contables'], d: 'beto, del grupo contables' },
    { nombre: 'caro', grupos: ['ventas'], d: 'caro, de ventas' },
    { nombre: 'root', grupos: ['root'], d: 'root, el superusuario' },
  ];
  el.innerHTML = `
    <p class="lab-nota">Archivo <code>sueldos.csv</code>, propietaria <code>ana</code>, grupo <code>contables</code>. Tildá los permisos o escribí el octal.</p>
    <div class="ternas">${['Propietario', 'Grupo', 'Otros'].map((t, i) => `<fieldset><legend>${t}</legend>${['r', 'w', 'x'].map((p) => `<label><input type="checkbox" data-b="${i * 3 + 'rwx'.indexOf(p)}">${p}</label>`).join('')}</fieldset>`).join('')}</div>
    <div class="campos"><label>Octal <input data-k="oct" value="640" inputmode="numeric" maxlength="3"></label><p class="permiso-sim" aria-live="polite"></p></div>
    <div class="tabla"><table><thead><tr><th scope="col">Usuario</th><th scope="col">Terna que se aplica</th><th scope="col">Leer</th><th scope="col">Escribir</th><th scope="col">Ejecutar</th></tr></thead><tbody data-out="t"></tbody></table></div>
    <p class="lab-nota">UNIX aplica una sola terna: la del propietario si sos el dueño, si no la del grupo, si no la de otros. Por eso un dueño con <code>070</code> no puede leer su propio archivo.</p>`;
  const oct = $('[data-k="oct"]', el), cajas = [...el.querySelectorAll('[data-b]')];
  const pintar = () => {
    const sim = aSimbolico(oct.value);
    if (!sim) { $('.permiso-sim', el).textContent = 'Tres dígitos de 0 a 7.'; return; }
    cajas.forEach((c) => { c.checked = sim[+c.dataset.b] !== '-'; });
    $('.permiso-sim', el).innerHTML = `<code>-${sim}</code>`;
    const a = { octal: oct.value, propietario: 'ana', grupo: 'contables' };
    $('[data-out="t"]', el).innerHTML = USUARIOS.map((u) => `<tr><td>${u.d}</td><td>${puede(a, u, 'r').terna}</td>${['r', 'w', 'x'].map((p) => `<td class="${puede(a, u, p).ok ? 'bien' : 'mal'}">${puede(a, u, p).ok ? 'sí' : 'no'}</td>`).join('')}</tr>`).join('');
  };
  oct.addEventListener('input', pintar);
  cajas.forEach((c) => c.addEventListener('change', () => { oct.value = aOctal(cajas.map((x, i) => (x.checked ? 'rwx'[i % 3] : '-')).join('')); pintar(); }));
  pintar();
}

// Biometría: el umbral reparte el error entre falsa aceptación y falso rechazo
function biometria(el) {
  const NOMBRES = { voz: 'Reconocimiento de voz', firma: 'Firma dinámica (DSV)', huella: 'Huella digital', retina: 'Retina', iris: 'Iris' };
  el.innerHTML = `
    <div class="campos">
      <label>Método <select data-k="m">${Object.keys(METODOS).map((k) => `<option value="${k}" ${k === 'huella' ? 'selected' : ''}>${NOMBRES[k]}</option>`).join('')}</select></label>
      <label>Umbral de aceptación <input data-k="u" type="range" min="0" max="100" value="50"><output data-out="u">50</output></label>
    </div>
    <svg class="campanas" viewBox="0 0 400 140" role="img" aria-label="Distribución de puntajes de impostores y de usuarios legítimos"></svg>
    <p class="lab-salida" aria-live="polite"></p>`;
  const calc = () => {
    const m = $('[data-k="m"]', el).value, u = +$('[data-k="u"]', el).value;
    $('[data-out="u"]', el).textContent = u;
    const curva = ([mu, s]) => Array.from({ length: 101 }, (_, x) => `${x * 4},${130 - 110 * Math.exp(-((x - mu) ** 2) / (2 * s * s))}`).join(' ');
    const { impostor, legitimo } = METODOS[m];
    $('.campanas', el).innerHTML = `<polyline class="c-imp" points="${curva(impostor)}"/><polyline class="c-leg" points="${curva(legitimo)}"/><line class="c-umbral" x1="${u * 4}" x2="${u * 4}" y1="6" y2="134"/><text x="${impostor[0] * 4}" y="14" class="c-t">impostores</text><text x="${legitimo[0] * 4}" y="14" class="c-t">legítimos</text>`;
    const t = tasas(m, u), e = umbralEer(m);
    $('.lab-salida', el).innerHTML = `Falsa aceptación (un impostor entra): <strong>${num(t.far * 100, 3)} %</strong>. Falso rechazo (el legítimo no entra): <strong>${num(t.frr * 100, 3)} %</strong>. Con el umbral en ${num(e.umbral, 0)} ambas valen ${num(e.eer * 100, 3)} % (tasa de error igual). ${m === 'iris' || m === 'retina' ? 'Las campanas casi no se tocan: por eso los patrones oculares son los más precisos.' : m === 'voz' || m === 'firma' ? 'Las campanas se superponen mucho: un resfrío o una firma apurada hacen fallar al usuario legítimo.' : ''}`;
  };
  el.addEventListener('input', calc);
  calc();
}

// Antivirus: scanning, heurística e integridad sobre archivos ficticios
function antivirus(el) {
  const base = Object.fromEntries(ARCHIVOS.filter((a) => a.limpio).map((a) => [a.nombre, huella(a.limpio)]));
  el.innerHTML = `
    <fieldset class="tecnicas"><legend>Técnicas activas</legend>
      <label><input type="checkbox" data-t="scanning" checked> Scanning (firmas)</label>
      <label><input type="checkbox" data-t="heuristica" checked> Análisis heurístico</label>
      <label><input type="checkbox" data-t="integridad" checked> Verificación de integridad</label>
    </fieldset>
    <p class="lab-nota">La base de integridad se tomó cuando el sistema estaba limpio. Después, <code>editor.exe</code> cambió.</p>
    <ol class="escaneo" aria-live="polite"></ol>`;
  const calc = () => {
    const op = Object.fromEntries([...el.querySelectorAll('[data-t]')].map((c) => [c.dataset.t, c.checked]));
    $('.escaneo', el).innerHTML = ARCHIVOS.map((a) => {
      const r = escanear({ ...a, contenido: a.infectado || a.contenido }, { ...op, base });
      const estado = r.hallazgos.length ? r.hallazgos[0].tipo : 'limpio';
      return `<li class="${estado}"><code>${esc(a.nombre)}</code><span>${r.hallazgos.length ? r.hallazgos.map((h) => `${h.tecnica}: ${h.detalle}`).join('. ') : 'Sin hallazgos'}</span><small>En realidad: ${a.esperado}</small></li>`;
    }).join('');
  };
  el.addEventListener('change', calc);
  calc();
}

// Checklist de auditoría: la misma entrevista puntuada como binaria y como de rango
function checklist(el, cfg) {
  el.innerHTML = `
    <ol class="check">${cfg.preguntas.map((p, i) => `<li><p>${p}</p>
      <div class="check-r"><label>Binaria <select data-b="${i}"><option value="1">Sí</option><option value="0">No</option></select></label>
      <label>De rango <input type="range" min="1" max="5" value="3" data-r="${i}"><output>3</output></label></div></li>`).join('')}</ol>
    <p class="lab-salida" aria-live="polite"></p>`;
  const calc = () => {
    const b = [...el.querySelectorAll('[data-b]')].map((s) => +s.value), r = [...el.querySelectorAll('[data-r]')].map((s) => { s.nextElementSibling.textContent = s.value; return +s.value; });
    const pb = (b.reduce((a, x) => a + x, 0) / b.length) * 100, pr = ((r.reduce((a, x) => a + x, 0) - r.length) / (4 * r.length)) * 100;
    $('.lab-salida', el).innerHTML = `Checklist binaria: <strong>${num(pb, 0)} %</strong> de respuestas afirmativas. Checklist de rango: <strong>${num(pr, 0)} %</strong> del puntaje posible. La binaria trata igual un “sí, a medias” que un “sí, siempre”; la de rango los distingue, pero exige que todo el equipo auditor puntúe con el mismo criterio.`;
  };
  el.addEventListener('input', calc);
  calc();
}

export const L2 = { permisos, biometria, antivirus, checklist };
