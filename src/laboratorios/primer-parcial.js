// Laboratorios de los capítulos 1 a 4: riesgo, validación, respaldos y cifrado.
import { $, esc, num } from '../nucleo/dom.js';
import { ordenarPorPppi, TP1, TP2 } from '../riesgo/pppi.js';
import { digitoCuit, cuitValido, digitoLuhn, luhnValido, transposiciones } from '../control/digitos.js';
import { validarMovimiento, controlLote } from '../control/validacion.js';
import { simular, paraRestaurar, raid as calcularRaid } from '../respaldo/estrategias.js';
import { cesar, vigenere, transposicion, frecuencias, romperCesar, ALFABETO, FRECUENCIA_ES } from '../cripto/clasicos.js';
import { generarClaves, cifrar, descifrar, firmar, verificar, resumenDeJuguete } from '../cripto/rsa.js';
import { resumen, bitsDistintos } from '../cripto/hash.js';
import { analizar, segundosFuerzaBruta, formatearTiempo } from '../cripto/claves.js';
import { ocultar, revelar, capacidad, cambios } from '../cripto/esteganografia.js';
import { roseta } from '../interfaz/atomos/guilloche.js';

const pesos = (v) => `$${num(v, 0)}`;

// PPPI: tabla editable con los datos de los TP 1 y 2, ordenada de mayor a menor
function pppi(el) {
  let filas = TP1.map((f) => ({ ...f }));
  const pintar = () => {
    const orden = ordenarPorPppi(filas), max = orden[0]?.pppi || 1;
    el.innerHTML = `
      <div class="lab-acciones"><button class="btn sm" type="button" data-tp="1">Datos del TP 1</button><button class="btn sm" type="button" data-tp="2">Datos del TP 2</button><button class="btn sm" type="button" data-act="fila">Agregar un riesgo</button></div>
      <div class="tabla"><table class="pppi-tabla"><thead><tr><th scope="col">Riesgo</th><th scope="col">Factor</th><th scope="col">Pérdida potencial</th></tr></thead>
        <tbody>${filas.map((f, i) => `<tr><td><input aria-label="Riesgo ${i + 1}" data-i="${i}" data-k="riesgo" value="${esc(f.riesgo)}"></td><td><input aria-label="Factor de ${esc(f.riesgo)}" data-i="${i}" data-k="factor" type="number" min="0" max="10" value="${f.factor}"></td><td><input aria-label="Pérdida de ${esc(f.riesgo)}" data-i="${i}" data-k="perdida" type="number" min="0" step="1000" value="${f.perdida}"></td></tr>`).join('')}</tbody></table></div>
      <h4>Ordenada por PPPI = factor × pérdida / 1.000</h4>
      <ol class="barras">${orden.map((f) => `<li><span class="barras-t">${esc(f.riesgo)}</span><span class="barras-b" style="--p:${f.pppi / max}"></span><span class="barras-v">${num(f.pppi)}</span></li>`).join('')}</ol>
      <p class="lab-nota">El primero de la lista es el que más pérdida espera por incidencia: ahí va primero el presupuesto de contramedidas.</p>`;
    el.querySelectorAll('input').forEach((inp) => inp.addEventListener('change', () => { const f = filas[+inp.dataset.i]; f[inp.dataset.k] = inp.dataset.k === 'riesgo' ? inp.value : Math.max(0, +inp.value || 0); pintar(); }));
    el.querySelectorAll('[data-tp]').forEach((b) => b.addEventListener('click', () => { filas = (b.dataset.tp === '1' ? TP1 : TP2).map((f) => ({ ...f })); pintar(); }));
    $('[data-act="fila"]', el).addEventListener('click', () => { filas.push({ riesgo: 'Nuevo riesgo', factor: 1, perdida: 10000 }); pintar(); el.querySelector(`input[data-i="${filas.length - 1}"]`).select(); });
  };
  pintar();
}

// Dígitos verificadores: CUIT (módulo 11) y Luhn, con la prueba de transposiciones
function digitos(el) {
  el.innerHTML = `
    <div class="campos">
      <label>Algoritmo <select data-k="alg"><option value="cuit">CUIT / CUIL (módulo 11)</option><option value="luhn">Luhn (tarjetas)</option></select></label>
      <label>Número sin el dígito verificador <input data-k="base" inputmode="numeric" value="2012345678" autocomplete="off"></label>
    </div>
    <p class="lab-salida grande" aria-live="polite"></p>
    <h4>Probá un error de tipeo</h4>
    <div class="campos"><label>Número completo recibido <input data-k="recibido" inputmode="numeric" autocomplete="off"></label></div>
    <p class="lab-salida" data-out="rec" aria-live="polite"></p>
    <details class="lab-mas"><summary>¿Detecta todas las transposiciones vecinas?</summary><div data-out="trans"></div></details>`;
  const alg = $('[data-k="alg"]', el), base = $('[data-k="base"]', el), rec = $('[data-k="recibido"]', el);
  const calc = () => {
    const b = base.value.replace(/\D/g, '');
    const d = alg.value === 'cuit' ? digitoCuit(b) : digitoLuhn(b);
    const valido = alg.value === 'cuit' ? cuitValido : luhnValido;
    if (alg.value === 'cuit' && b.length !== 10) { $('.lab-salida', el).textContent = 'El CUIT lleva 10 dígitos antes del verificador (2 de tipo y 8 de documento).'; return; }
    if (d === null) { $('.lab-salida', el).textContent = 'Da 10: ese número no se asigna. AFIP cambia el prefijo (por ejemplo, de 20 a 23) y recalcula.'; return; }
    const completo = b + d;
    $('.lab-salida', el).innerHTML = `Dígito verificador: <strong>${d}</strong>. Número completo: <code>${completo}</code>`;
    if (!rec.value || rec.dataset.para !== completo) { rec.value = completo; rec.dataset.para = completo; }
    const r = rec.value.replace(/\D/g, '');
    $('[data-out="rec"]', el).innerHTML = valido(r) ? (r === completo ? 'Válido: coincide con el original.' : '<strong>Válido, pero distinto del original</strong>: este error no lo detecta el dígito.') : '<strong>Rechazado</strong>: el dígito no coincide con el algoritmo. El sistema pide corregirlo antes de guardarlo.';
    const t = transposiciones(completo, valido);
    $('[data-out="trans"]', el).innerHTML = `<p>${t.filter((x) => x.detectada).length} de ${t.length} transposiciones de dígitos vecinos detectadas.</p><ul class="mono-lista">${t.map((x) => `<li class="${x.detectada ? 'bien' : 'mal'}"><code>${x.numero}</code> ${x.detectada ? 'rechazado' : 'pasa sin ser detectado'}</li>`).join('')}</ul>${alg.value === 'luhn' ? '<p class="lab-nota">Luhn no detecta el cambio 09 ↔ 90: los dos suman lo mismo después de duplicar.</p>' : ''}`;
  };
  [alg, base, rec].forEach((x) => x.addEventListener('input', calc));
  alg.addEventListener('change', () => { base.value = alg.value === 'cuit' ? '2012345678' : '7992739871'; rec.value = ''; calc(); });
  calc();
}

// Embudo de validación: un movimiento bancario pasa (o no) por cada filtro, y el control de lote
function validacion(el) {
  el.innerHTML = `
    <form class="campos" data-form>
      <label>Cuenta (con dígito Luhn) <input name="cuenta" inputmode="numeric" value="79927398713" autocomplete="off"></label>
      <label>Tipo <select name="tipo"><option value="deposito">Depósito</option><option value="extraccion">Extracción</option></select></label>
      <label>Importe ($) <input name="importe" type="number" value="5000"></label>
      <label>Canal <select name="canal"><option value="ventanilla">Ventanilla</option><option value="cajero">Cajero automático</option></select></label>
    </form>
    <ol class="embudo" aria-live="polite"></ol>
    <h4>Control de lote</h4>
    <p class="lab-nota">El lote salió de la sucursal con <strong>5 movimientos por $47.300</strong>. Editá los importes recibidos para simular uno alterado o perdido en el camino.</p>
    <div class="lote">${[12000, 8500, 15000, 4800, 7000].map((v, i) => `<label>Mov. ${i + 1} <input type="number" data-lote value="${v}"></label>`).join('')}</div>
    <p class="lab-salida" data-out="lote" aria-live="polite"></p>`;
  const form = $('[data-form]', el);
  const calc = () => {
    const m = Object.fromEntries(new FormData(form));
    $('.embudo', el).innerHTML = validarMovimiento(m).map((r, i, a) => {
      const antes = a.slice(0, i).every((x) => x.ok);
      return `<li class="${!antes ? 'sin' : r.ok ? 'bien' : 'mal'}"><strong>${r.filtro}</strong> ${antes ? r.msg : 'No llega: ya lo rechazó un filtro anterior.'}</li>`;
    }).join('');
    const lote = [...el.querySelectorAll('[data-lote]')].filter((i) => i.value !== '').map((i) => ({ importe: +i.value }));
    const c = controlLote(lote, { cantidad: 5, total: 47300 });
    $('[data-out="lote"]', el).innerHTML = c.okCantidad && c.okTotal ? `Recalculado: ${c.cantidad} movimientos por ${pesos(c.total)}. Coincide: el lote se procesa.` : `<strong>Se detiene el proceso.</strong> Llegaron ${c.cantidad} movimientos por ${pesos(c.total)}; ${!c.okCantidad ? 'falta o sobra un movimiento' : `hay una diferencia de ${pesos(c.total - 47300)}`}.`;
  };
  el.addEventListener('input', calc);
  calc();
}

// Respaldos: total, incremental y diferencial a lo largo de una semana, y qué hace falta para restaurar
function respaldos(el) {
  const plan = { base: 100, cambios: [0, 5, 3, 8, 2, 6, 4] };
  const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  el.innerHTML = `
    <div class="campos">
      <label>Estrategia <select data-k="e"><option value="incremental">Total el lunes + incremental diario</option><option value="diferencial">Total el lunes + diferencial diario</option><option value="total">Total todos los días</option></select></label>
      <label>El disco falla el <select data-k="f">${DIAS.map((d, i) => `<option value="${i + 1}" ${i === 4 ? 'selected' : ''}>${d} a la noche</option>`).join('')}</select></label>
    </div>
    <p class="lab-nota">Base de 100 MB; cada día se modifican ${plan.cambios.slice(1).join(', ')} MB (martes a domingo).</p>
    <ol class="semana"></ol>
    <p class="lab-salida" aria-live="polite"></p>`;
  const calc = () => {
    const e = $('[data-k="e"]', el).value, f = +$('[data-k="f"]', el).value;
    const { copias, espacio } = simular(e, plan);
    const usar = new Set(paraRestaurar(copias, f).map((c) => c.dia));
    $('.semana', el).innerHTML = copias.map((c) => `<li class="${c.tipo}${usar.has(c.dia) ? ' usar' : ''}${c.dia > f ? ' futuro' : ''}"><span class="dia">${DIAS[c.dia - 1]}</span><span class="cinta" style="--mb:${Math.min(1, c.mb / 128)}"></span><span class="mb">${c.tipo}, ${c.mb} MB</span></li>`).join('');
    const n = usar.size;
    $('.lab-salida', el).innerHTML = `Para restaurar hay que leer <strong>${n} ${n === 1 ? 'copia' : 'copias'}</strong> (${[...usar].map((d) => DIAS[d - 1]).join(', ')}). La semana ocupa <strong>${espacio} MB</strong> de soporte. ${e === 'incremental' ? 'Ocupa lo mínimo, pero si se pierde una sola cinta intermedia, no se puede reconstruir lo posterior.' : e === 'diferencial' ? 'Siempre alcanza con la total y el último diferencial, pero el diferencial crece cada día.' : 'Restaura con una sola copia, a costa del mayor espacio y tiempo de copia.'}`;
  };
  el.addEventListener('change', calc);
  calc();
}

// RAID: capacidad útil y tolerancia a fallas
function raid(el) {
  el.innerHTML = `
    <div class="campos">
      <label>Nivel <select data-k="n"><option value="0">RAID 0 (distribución)</option><option value="1">RAID 1 (espejo)</option><option value="5" selected>RAID 5 (paridad distribuida)</option><option value="10">RAID 10 (espejo + distribución)</option></select></label>
      <label>Discos <input data-k="d" type="number" min="2" max="12" value="4"></label>
      <label>Tamaño de cada disco (TB) <input data-k="t" type="number" min="1" max="30" value="2"></label>
    </div>
    <div class="discos" aria-hidden="true"></div>
    <p class="lab-salida" aria-live="polite"></p>`;
  const calc = () => {
    const n = $('[data-k="n"]', el).value, d = Math.max(2, Math.min(12, +$('[data-k="d"]', el).value || 2)), t = +$('[data-k="t"]', el).value || 1;
    const r = calcularRaid(n, d, t);
    if (d < r.minimo || (n === '10' && d % 2)) { $('.lab-salida', el).textContent = `RAID ${n} necesita ${n === '10' ? 'una cantidad par de discos, desde 4' : `al menos ${r.minimo} discos`}.`; $('.discos', el).innerHTML = ''; return; }
    $('.discos', el).innerHTML = Array.from({ length: d }, (_, i) => `<span class="disco ${n === '1' && i ? 'espejo' : n === '5' ? 'paridad' : n === '10' && i % 2 ? 'espejo' : ''}"></span>`).join('');
    $('.lab-salida', el).innerHTML = `Capacidad útil: <strong>${r.util} TB</strong> de ${d * t} TB (${Math.round((r.util / (d * t)) * 100)} %). Puede fallar ${r.tolera === 0 ? '<strong>ningún disco</strong>: si uno se rompe, se pierde todo el arreglo' : `<strong>${r.tolera} ${r.tolera === 1 ? 'disco' : 'discos'}</strong> sin perder datos`}. ${r.nota || ''} Recordá: RAID no reemplaza al backup; un borrado o un ransomware se replican en todos los discos.`;
  };
  el.addEventListener('input', calc);
  calc();
}

// Cifrados clásicos: César, Vigenère y transposición, y el ataque a César por frecuencias
function clasicos(el) {
  el.innerHTML = `
    <div class="campos">
      <label>Método <select data-k="m"><option value="cesar">César (desplazamiento)</option><option value="vigenere">Vigenère (polialfabético)</option><option value="trans">Transposición por columnas</option></select></label>
      <label data-solo="cesar">Desplazamiento <input data-k="k" type="number" min="0" max="26" value="3"></label>
      <label data-solo="vigenere trans" hidden>Clave <input data-k="c" value="UTN" autocomplete="off"></label>
    </div>
    <label class="bloque">Texto claro <textarea data-k="t" rows="2">La seguridad está en la clave, no en el algoritmo</textarea></label>
    <p class="lab-label">Texto cifrado</p><p class="cifrado" aria-live="polite"></p>
    <details class="lab-mas"><summary>Atacar el cifrado sin la clave</summary><div data-out="ataque"></div></details>`;
  const v = (k) => $(`[data-k="${k}"]`, el).value;
  const calc = () => {
    const m = v('m');
    el.querySelectorAll('[data-solo]').forEach((x) => { x.hidden = !x.dataset.solo.split(' ').includes(m); });
    const c = m === 'cesar' ? cesar(v('t'), +v('k') || 0) : m === 'vigenere' ? vigenere(v('t'), v('c')) : transposicion(v('t'), v('c'));
    $('.cifrado', el).textContent = c;
    const atq = $('[data-out="ataque"]', el);
    if (m === 'cesar') {
      const top = romperCesar(c).slice(0, 3);
      atq.innerHTML = `<p>Solo hay 27 claves posibles: se prueban todas y se elige la que más se parece al castellano por la frecuencia de las letras.</p><ol class="mono-lista">${top.map((r) => `<li>k = ${r.k}: <code>${esc(r.claro.slice(0, 48))}</code></li>`).join('')}</ol>`;
    } else if (m === 'vigenere') {
      const { f, total } = frecuencias(c);
      atq.innerHTML = `<p>Vigenère aplana las frecuencias: la E deja de sobresalir, por eso resiste el análisis simple (se rompe buscando el largo de la clave, método de Kasiski).</p><div class="histo" aria-label="Frecuencia de letras del cifrado">${[...ALFABETO].map((l) => `<span style="--h:${total ? f[l] / total / 0.14 : 0}" title="${l}"><i>${l}</i></span>`).join('')}</div><p class="lab-nota">Compará con el castellano: E ${FRECUENCIA_ES.E} %, A ${FRECUENCIA_ES.A} %, O ${FRECUENCIA_ES.O} %.</p>`;
    } else atq.innerHTML = '<p>La transposición no cambia las letras, solo su orden: las frecuencias del cifrado son las mismas del texto claro. Eso delata el método, y se ataca probando anagramas por columnas.</p>';
  };
  el.addEventListener('input', calc);
  calc();
}

// Hash: resumen de tamaño fijo, efecto avalancha y verificación de integridad
function hash(el, cfg) {
  const forense = cfg.modo === 'evidencia';
  el.innerHTML = `
    <div class="campos"><label>Algoritmo <select data-k="a"><option>SHA-256</option><option>SHA-1</option><option>SHA-512</option></select></label></div>
    <label class="bloque">${forense ? 'Evidencia original (contenido del disco incautado)' : 'Mensaje original'} <textarea data-k="o" rows="2">${forense ? 'Log del servidor 03/11 22:14 acceso root desde 10.0.0.23' : 'Transferir $1.000 a la cuenta 4421'}</textarea></label>
    <p class="hash" data-out="ho"></p>
    <label class="bloque">${forense ? 'Copia de trabajo del perito' : 'Mensaje recibido (cambiale una sola letra)'} <textarea data-k="r" rows="2">${forense ? 'Log del servidor 03/11 22:14 acceso root desde 10.0.0.23' : 'Transferir $1.000 a la cuenta 4421'}</textarea></label>
    <p class="hash" data-out="hr"></p>
    <p class="lab-salida" aria-live="polite"></p>`;
  let turno = 0;
  const calc = async () => {
    const yo = ++turno, a = $('[data-k="a"]', el).value;
    const [ho, hr] = await Promise.all([resumen($('[data-k="o"]', el).value, a), resumen($('[data-k="r"]', el).value, a)]);
    if (yo !== turno) return;
    $('[data-out="ho"]', el).textContent = ho; $('[data-out="hr"]', el).textContent = hr;
    const dif = bitsDistintos(ho, hr), bits = ho.length * 4;
    $('.lab-salida', el).innerHTML = ho === hr
      ? (forense ? '<strong>Los resúmenes coinciden</strong>: la copia es idéntica al original. Se deja constancia del hash en el acta de la cadena de custodia.' : '<strong>Íntegro</strong>: el resumen coincide, el mensaje no se alteró.')
      : `<strong>${forense ? 'La copia no es idéntica: la evidencia perdió autenticidad.' : 'Alterado.'}</strong> Cambiaron ${dif} de ${bits} bits (${Math.round((dif / bits) * 100)} %): con un cambio mínimo, cambia más o menos la mitad del resumen (efecto avalancha). El largo sigue siendo ${bits} bits, sin importar el tamaño del mensaje.`;
  };
  el.addEventListener('input', calc);
  calc();
}

// RSA de juguete: claves, cifrado y firma digital
function rsa(el) {
  el.innerHTML = `
    <div class="campos">
      <label>Primo p <input data-k="p" type="number" value="61"></label>
      <label>Primo q <input data-k="q" type="number" value="53"></label>
      <label>Exponente público e <input data-k="e" type="number" value="17"></label>
    </div>
    <p class="lab-salida" data-out="claves" aria-live="polite"></p>
    <h4>Confidencialidad: B cifra con la pública de A</h4>
    <div class="campos"><label>Mensaje M (número menor que n) <input data-k="m" type="number" value="65"></label></div>
    <p class="lab-salida" data-out="cif"></p>
    <h4>Firma digital: A firma con su privada</h4>
    <label class="bloque">Mensaje <input data-k="t" value="Pagar $500 a Beto"></label>
    <label class="bloque">Mensaje que llega a B <input data-k="t2" value="Pagar $500 a Beto"></label>
    <p class="lab-salida" data-out="firma" aria-live="polite"></p>
    <p class="lab-nota">Con primos de dos cifras, n se factoriza al instante y se obtiene d. La seguridad real viene de usar primos de cientos de dígitos: factorizar su producto es computacionalmente inviable.</p>`;
  const v = (k) => $(`[data-k="${k}"]`, el).value;
  const calc = () => {
    const k = generarClaves(+v('p'), +v('q'), +v('e'));
    if (k.error) { $('[data-out="claves"]', el).textContent = k.error; ['cif', 'firma'].forEach((o) => { $(`[data-out="${o}"]`, el).textContent = ''; }); return; }
    $('[data-out="claves"]', el).innerHTML = `n = p × q = <strong>${k.n}</strong>, φ(n) = (p − 1)(q − 1) = ${k.phi}. Pública (e, n) = <strong>(${k.e}, ${k.n})</strong>. Privada (d, n) = <strong>(${k.d}, ${k.n})</strong>, con e × d ≡ 1 (mod φ).`;
    const M = BigInt(Math.max(0, Math.floor(+v('m') || 0)));
    if (M >= k.n) $('[data-out="cif"]', el).textContent = `M tiene que ser menor que n = ${k.n}.`;
    else { const C = cifrar(M, k.e, k.n); $('[data-out="cif"]', el).innerHTML = `C = M<sup>e</sup> mod n = <strong>${C}</strong>. Solo quien tiene d lo descifra: C<sup>d</sup> mod n = ${descifrar(C, k.d, k.n)}.`; }
    const r = resumenDeJuguete(v('t'), k.n), r2 = resumenDeJuguete(v('t2'), k.n), S = firmar(r, k.d, k.n);
    const ok = verificar(S, r2, k.e, k.n);
    $('[data-out="firma"]', el).innerHTML = `Resumen r = ${r}. Firma S = r<sup>d</sup> mod n = <strong>${S}</strong>. B calcula S<sup>e</sup> mod n = ${firmar(S, k.e, k.n)} y el resumen de lo recibido, r′ = ${r2}: ${ok ? '<strong>coinciden, firma válida</strong> (autenticidad, integridad y no repudio).' : '<strong>no coinciden: el mensaje fue alterado o no lo firmó A</strong>.'}`;
  };
  el.addEventListener('input', calc);
  calc();
}

// Contraseñas: entropía y tiempo de fuerza bruta
function contrasena(el) {
  el.innerHTML = `
    <div class="campos">
      <label>Contraseña de prueba (no uses una real) <input data-k="p" value="Tr0ub4dor&3" autocomplete="off" spellcheck="false"></label>
      <label>Atacante <select data-k="v"><option value="1000">En línea, con bloqueo (1.000 por segundo)</option><option value="1e10" selected>Una GPU contra un hash robado (10.000 millones por segundo)</option><option value="1e13">Una granja de GPU (10 billones por segundo)</option></select></label>
    </div>
    <div class="medidor" aria-hidden="true"><span></span></div>
    <p class="lab-salida grande" aria-live="polite"></p>
    <p class="lab-nota">Para comparar: 6 minúsculas son 6 × log₂ 27 ≈ 28,5 bits; 11 caracteres mezclados, ≈ 72 bits. Cada bit duplica el trabajo del atacante.</p>`;
  const calc = () => {
    const p = $('[data-k="p"]', el).value, r = analizar(p), seg = segundosFuerzaBruta(r.bits, +$('[data-k="v"]', el).value);
    $('.medidor span', el).style.setProperty('--p', Math.min(1, r.bits / 100));
    $('.lab-salida', el).innerHTML = !p ? 'Escribí una contraseña.' : r.enDiccionario
      ? '<strong>Está en las listas de contraseñas más usadas.</strong> Un ataque de diccionario la prueba entre los primeros intentos: no importa su entropía teórica.'
      : `${r.largo} caracteres de un alfabeto de ${r.alfabeto} (${r.usados.join(', ')}): <strong>${num(r.bits, 1)} bits</strong> de entropía. Fuerza bruta: en promedio, <strong>${formatearTiempo(seg)}</strong>.`;
  };
  el.addEventListener('input', calc);
  calc();
}

// Esteganografía: ocultar un mensaje en los bits menos significativos de una imagen
function estego(el) {
  el.innerHTML = `
    <div class="estego">
      <figure><canvas width="160" height="160" data-c="o" aria-label="Imagen hidégrafa original"></canvas><figcaption>Hidégrafa (portadora)</figcaption></figure>
      <figure><canvas width="160" height="160" data-c="s" aria-label="Imagen con el mensaje oculto"></canvas><figcaption>Con el mensaje</figcaption></figure>
      <figure><canvas width="160" height="160" data-c="d" aria-label="Diferencias amplificadas"></canvas><figcaption>Diferencias ×128</figcaption></figure>
    </div>
    <label class="bloque">Etimógrafa (el mensaje a ocultar) <input data-k="m" value="El parcial es el jueves a las 18" autocomplete="off"></label>
    <p class="lab-salida" aria-live="polite"></p>`;
  const [co, cs, cd] = ['o', 's', 'd'].map((k) => $(`[data-c="${k}"]`, el).getContext('2d', { willReadFrequently: true }));
  // La portadora es una roseta de guilloché dibujada en el canvas
  const img = new Image();
  const svg = roseta(5, { tam: 160, capas: 4 }).replace('currentColor', '#1f5e73');
  img.onload = () => {
    co.fillStyle = '#eef1ee'; co.fillRect(0, 0, 160, 160); co.drawImage(img, 0, 0);
    const base = co.getImageData(0, 0, 160, 160);
    const calc = () => {
      const msg = $('[data-k="m"]', el).value;
      try {
        const px = ocultar(base.data, msg);
        cs.putImageData(new ImageData(px, 160, 160), 0, 0);
        const dif = new Uint8ClampedArray(px.length);
        for (let i = 0; i < px.length; i += 4) { const d = (px[i] !== base.data[i]) + (px[i + 1] !== base.data[i + 1]) + (px[i + 2] !== base.data[i + 2]); dif[i] = dif[i + 1] = dif[i + 2] = 255 - d * 85; dif[i + 3] = 255; }
        cd.putImageData(new ImageData(dif, 160, 160), 0, 0);
        const leido = revelar(cs.getImageData(0, 0, 160, 160).data);
        $('.lab-salida', el).innerHTML = `Se modificaron ${cambios(base.data, px)} valores de ${base.data.length}, cada uno en ±1 sobre 255: invisible a simple vista. Capacidad: ${capacidad(base.data)} bytes. El receptor que conoce el método lee: <strong>“${esc(leido)}”</strong>.`;
      } catch (e) { $('.lab-salida', el).textContent = e.message; }
    };
    el.addEventListener('input', calc);
    calc();
  };
  img.src = `data:image/svg+xml,${encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}`;
}

export const L1 = { pppi, digitos, validacion, respaldos, raid, clasicos, hash, rsa, contrasena, estego };
