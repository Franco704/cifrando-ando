// Portada: un documento de estudio impreso como un pasaporte (guilloché, tinta UV y zona de lectura mecánica con
// dígitos de control reales), después los módulos por parcial, las herramientas para el examen y las otras guías.
import { sinMovimiento } from '../nucleo/dom.js';
import { PARCIALES, LECCIONES, PREGUNTAS, PREGUNTAS_INTEGRAL, EXAMENES, TPS, FICHAS, LABS, leccionesDe, modulosDe, etiqueta } from '../temario/indice.js';
import { hechas, hechasDe, aciertos, paraRepasar, siguienteLeccion } from '../estudio/progreso.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';
import { lineaMrz, digitoIcao } from '../control/digitos.js';
import { roseta } from '../interfaz/atomos/guilloche.js';
import { icono } from '../interfaz/atomos/icono.js';

const REPO = 'https://github.com/Franco704/cifrando-ando';
const DATOS = { documento: 'SI2026UTN', nacionalidad: 'UTN', nacimiento: '260301', sexo: '<', vencimiento: '261231', opcional: 'FRT<3K3' };
const LINEA1 = 'P<UTNSEGURIDAD<<INFORMATICA<CIFRANDO<ANDO<<<'.padEnd(44, '<').slice(0, 44);
// Posiciones de los cinco dígitos de control en la línea 2 de un TD3
const CONTROL = [9, 19, 27, 42, 43];

function filaModulo(m) {
  const total = leccionesDe(m.id).length, h = hechasDe(m.id), a = aciertos(m.id);
  return `<li><a class="mod" href="#/${leccionesDe(m.id)[0].id}">
    <span class="mod-sello" aria-hidden="true">${roseta(+m.id.slice(1), { tam: 44, capas: 2 })}</span>
    <span class="mod-tag">${etiqueta(m)}</span>
    <span class="mod-tit">${m.title}</span>
    <span class="mod-blurb">${m.blurb[0].toUpperCase()}${m.blurb.slice(1)}.</span>
    <span class="mod-estado"><span class="medidor" aria-hidden="true"><span style="width:${(h / total) * 100}%"></span></span><small>${h === total ? 'Completo' : h ? `${h} de ${total} lecciones` : `${total} lecciones`}${a != null ? `, ${a} % de aciertos` : ''}</small></span>
  </a></li>`;
}

export function vistaInicio(main) {
  document.title = 'Cifrando Ando: guía de Seguridad Informática';
  const sig = siguienteLeccion();
  const empezado = LECCIONES.some((l) => hechas.has(l.id));
  const pendientes = paraRepasar().length;
  const linea2 = lineaMrz(DATOS);
  const mrz2 = [...linea2].map((c, i) => (CONTROL.includes(i) ? `<mark title="Dígito de control">${c}</mark>` : c === '<' ? '&lt;' : c)).join('');
  main.innerHTML = `
    <div class="inicio">
      <section class="portada" aria-labelledby="portada-t">
        <div class="portada-txt">
          <h1 id="portada-t">Cifrando Ando</h1>
          <p class="portada-lede">Guía para aprender <strong>Seguridad Informática</strong> (electiva de 3.er año, UTN-FRT) de punta a punta: de la tríada CIA y el análisis de riesgo a los respaldos, el cifrado, Kerberos, el malware, la auditoría y la informática forense. Con ${LABS.length} laboratorios para probar cada idea con las manos.</p>
          <p class="acciones"><a class="btn primario" href="#/${sig.id}">${empezado ? `Seguir: ${sig.title}` : 'Empezar por el Capítulo 1'}</a><a class="btn" href="#/laboratorios">Ver los laboratorios</a></p>
        </div>
        <figure class="documento" aria-label="Documento de estudio de la guía, impreso con técnicas de seguridad">
          <div class="doc-fondo" aria-hidden="true">${roseta(2, { tam: 520, capas: 5, clase: 'roseta doc-roseta' })}</div>
          <div class="doc-uv" aria-hidden="true"><svg viewBox="0 0 120 104"><path d="M60 4L116 100H4z"/></svg><span>Confidencialidad</span><span>Integridad</span><span>Disponibilidad</span></div>
          <header class="doc-cab"><span>Universidad Tecnológica Nacional, Facultad Regional Tucumán</span><span>Documento de estudio</span></header>
          <div class="doc-cuerpo">
            <div class="doc-foto" aria-hidden="true">${roseta(7, { tam: 112, capas: 4 })}</div>
            <dl class="doc-datos">
              <div><dt>Materia</dt><dd>Seguridad Informática</dd></div>
              <div><dt>Cátedra</dt><dd>Zakhour, Arias y Carriles</dd></div>
              <div><dt>Año</dt><dd>3.º, electiva</dd></div>
              <div><dt>Contenido</dt><dd>7 capítulos, ${LECCIONES.length} lecciones</dd></div>
              <div><dt>Evaluación</dt><dd>2 parciales e integral</dd></div>
            </dl>
          </div>
          <p class="mrz" aria-label="Zona de lectura mecánica"><span>${LINEA1.replace(/</g, '&lt;')}</span><span>${mrz2}</span></p>
          <figcaption>Los <mark>dígitos resaltados</mark> son de control: se calculan con el algoritmo 7-3-1 de la ICAO, como en un pasaporte real. Encendé la luz ultravioleta (el botón de la lámpara, arriba) para ver la tinta oculta. <a href="#/validacion-de-datos">Cómo funcionan</a>.</figcaption>
        </figure>
      </section>

      <section class="seguir" aria-label="Tu avance">
        <p><strong>${LECCIONES.filter((l) => hechas.has(l.id)).length} de ${LECCIONES.length}</strong> lecciones completas. ${pendientes ? `Tenés <a href="#/repaso">${pendientes} ${pendientes === 1 ? 'pregunta' : 'preguntas'} para repasar</a>.` : 'Las preguntas que falles van a aparecer en Repasar.'}</p>
      </section>

      ${PARCIALES.map((u) => `<section class="parcial-sec" data-u="${u.id}" aria-labelledby="t-${u.id}">
        <h2 id="t-${u.id}"><span class="h2-par">${u.title}</span>${u.name}</h2>
        <ol class="mods">${modulosDe(u.id).map(filaModulo).join('')}</ol>
        <p class="acciones"><a class="btn sm" href="#/simulacro/${u.id}">Simulacro del ${u.title.toLowerCase()}</a></p>
      </section>`).join('')}

      <section class="herr-sec" aria-labelledby="t-herr">
        <h2 id="t-herr">Para el examen</h2>
        <ul class="herr">
          <li><a href="#/laboratorios">${icono('laboratorios', 26)}<strong>Laboratorios</strong><span>${LABS.length} prácticas interactivas, del PPPI al antivirus.</span></a></li>
          <li><a href="#/parciales">${icono('parciales', 26)}<strong>Parciales modelo</strong><span>${EXAMENES.length} exámenes resueltos consigna por consigna.</span></a></li>
          <li><a href="#/tps">${icono('tps', 26)}<strong>TP resueltos</strong><span>Los ${TPS.length} trabajos prácticos de la cartilla de la cátedra.</span></a></li>
          <li><a href="#/trabajo-final">${icono('final', 26)}<strong>Trabajo final</strong><span>Auditoría web con DevTools, guiada por hitos.</span></a></li>
          <li><a href="#/integral">${icono('integral', 26)}<strong>Integral</strong><span>${PREGUNTAS_INTEGRAL.length} preguntas que cruzan capítulos, con reloj de 90 minutos.</span></a></li>
          <li><a href="#/fichas">${icono('fichas', 26)}<strong>Fichas</strong><span>${FICHAS.length} tarjetas para memorizar definiciones y listas.</span></a></li>
          <li><a href="#/repaso">${icono('repasar', 26)}<strong>Repasar</strong><span>${PREGUNTAS.length} preguntas en las lecciones; las que fallás vuelven acá.</span></a></li>
          <li><a href="#/apuntes">${icono('apuntes', 26)}<strong>Apuntes</strong><span>El resumen de Juana Vicente, en PDF.</span></a></li>
        </ul>
      </section>

      <section class="gracias" aria-labelledby="t-gracias">
        <h2 id="t-gracias">Agradecimientos</h2>
        <p>A <strong>Daniel Escalante</strong> (3K3), que compartió el material de la cursada: sus apuntes de clase de los siete capítulos, las tarjetas de estudio, el resumen del modelo OSI, las diapositivas y los trabajos prácticos de su grupo. A <strong>Juana Vicente</strong>, que compartió su resumen (en <a href="#/apuntes">Apuntes</a>). Ante cualquier diferencia, vale lo que dice la cátedra.</p>
      </section>

      <section class="otras" aria-labelledby="t-otras">
        <h2 id="t-otras">Otras guías de la UTN</h2>
        ${OTRAS_GUIAS.map((g) => `<h3>${g.anio}</h3><ul class="otras-l">${g.guias.map(([t, d, r]) => `<li><a href="https://franco704.github.io/${r}/">${t}</a><span>${d}</span></li>`).join('')}</ul>`).join('')}
        <p class="muted-s">Código en <a href="${REPO}">GitHub</a>. El progreso se guarda solo en este navegador. Todas las guías en <a href="https://utn-ando.github.io/">UTN Ando</a>.</p>
      </section>
    </div>`;

  // El único movimiento de la página: la zona de lectura mecánica se imprime de izquierda a derecha
  const mrz = main.querySelector('.mrz');
  if (sinMovimiento()) return null;
  mrz.classList.add('imprimiendo');
  const t = setTimeout(() => mrz.classList.remove('imprimiendo'), 1600);
  return () => clearTimeout(t);
}

// Para las pruebas: la línea de la portada tiene que validar con sus propios dígitos
export const mrzDePortada = () => ({ linea: lineaMrz(DATOS), digitos: CONTROL, valido: digitoIcao(lineaMrz(DATOS).slice(0, 9)) === +lineaMrz(DATOS)[9] });
