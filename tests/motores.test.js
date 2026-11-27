// Pruebas de los motores de los laboratorios con los datos de los TP y casos conocidos. Uso: node tests/motores.test.js
import assert from 'node:assert';
import { pppi, ordenarPorPppi, TP1, TP2, riesgoAnual } from '../src/riesgo/pppi.js';
import { digitoCuit, cuitValido, digitoLuhn, luhnValido, digitoIcao, lineaMrz, transposiciones } from '../src/control/digitos.js';
import { validarMovimiento, controlLote } from '../src/control/validacion.js';
import { simular, paraRestaurar, raid } from '../src/respaldo/estrategias.js';
import { cesar, vigenere, transposicion, romperCesar, normalizar } from '../src/cripto/clasicos.js';
import { generarClaves, cifrar, descifrar, firmar, verificar, inversoMod } from '../src/cripto/rsa.js';
import { resumen, bitsDistintos } from '../src/cripto/hash.js';
import { analizar, segundosFuerzaBruta, formatearTiempo } from '../src/cripto/claves.js';
import { ocultar, revelar, capacidad } from '../src/cripto/esteganografia.js';
import { aOctal, aSimbolico, puede } from '../src/accesos/permisos.js';
import { escanear, ARCHIVOS, huella } from '../src/malware/escaner.js';
import { tasas, umbralEer } from '../src/accesos/biometria.js';

// Riesgo: los TP 1 y 2 (en el TP 1, las fallas eléctricas dan 2 × 10.000 / 1.000 = 20, no 40)
assert.strictEqual(pppi(3, 50000), 150);
assert.deepStrictEqual(ordenarPorPppi(TP1).map((f) => f.pppi), [150, 100, 50, 45, 40, 20, 20, 20, 15]);
assert.strictEqual(ordenarPorPppi(TP1)[0].riesgo, 'Accesos no autorizados');
assert.deepStrictEqual(ordenarPorPppi(TP2).map((f) => f.pppi), [60, 50, 40, 20, 20, 20, 15, 10, 10]);
assert.strictEqual(riesgoAnual(0.5, 20000), 10000);

// Dígitos verificadores
assert.strictEqual(digitoCuit('2012345678'), 6);
assert(cuitValido('20-12345678-6') && !cuitValido('20-12345678-5'));
assert.strictEqual(digitoLuhn('7992739871'), 3);            // ejemplo clásico de Luhn
assert(luhnValido('79927398713') && !luhnValido('79927398731'));
assert.strictEqual(digitoIcao('L898902C3'), 6);             // pasaporte de muestra de la ICAO 9303
assert.strictEqual(digitoIcao('740812'), 2);
assert.strictEqual(digitoIcao('120415'), 9);
const l2 = lineaMrz({ documento: 'L898902C3', nacionalidad: 'UTO', nacimiento: '740812', sexo: 'F', vencimiento: '120415', opcional: 'ZE184226B' });
assert.strictEqual(l2, 'L898902C36UTO7408122F1204159ZE184226B<<<<<10');
assert.strictEqual(l2.length, 44);
assert(transposiciones('20123456786', cuitValido).every((t) => t.detectada), 'el módulo 11 detecta todas las transposiciones vecinas');

// Validación
const ok = { cuenta: '79927398713', tipo: 'deposito', importe: 5000, canal: 'ventanilla' };
assert(validarMovimiento(ok).every((r) => r.ok));
assert(!validarMovimiento({ ...ok, tipo: 'extraccion', canal: 'cajero', importe: 200000 })[2].ok);
assert(!validarMovimiento({ ...ok, cuenta: '79927398731' })[3].ok);
assert(!validarMovimiento({ ...ok, importe: '' })[0].ok);
assert.deepStrictEqual(controlLote([{ importe: 10 }, { importe: 20 }], { cantidad: 2, total: 30 }), { cantidad: 2, total: 30, okCantidad: true, okTotal: true });

// Respaldos
const plan = { base: 100, cambios: [0, 5, 3, 8, 2, 6, 4] };
const inc = simular('incremental', plan), dif = simular('diferencial', plan), tot = simular('total', plan);
assert.deepStrictEqual(inc.copias.map((c) => c.mb), [100, 5, 3, 8, 2, 6, 4]);
assert.deepStrictEqual(dif.copias.map((c) => c.mb), [100, 5, 8, 16, 18, 24, 28]);
assert(tot.espacio > dif.espacio && dif.espacio > inc.espacio);
assert.deepStrictEqual(paraRestaurar(inc.copias, 5).map((c) => c.dia), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(paraRestaurar(dif.copias, 5).map((c) => c.dia), [1, 5]);
assert.deepStrictEqual(paraRestaurar(tot.copias, 5).map((c) => c.dia), [5]);
assert.deepStrictEqual(raid(5, 4, 2), { util: 6, tolera: 1, minimo: 3 });
assert.strictEqual(raid(1, 2, 4).util, 4);

// Cifrados clásicos
assert.strictEqual(cesar('Hola', 3), 'KRÑD');         // con 27 letras, L + 3 = Ñ
assert.strictEqual(cesar('zaña', 1), 'ABOB');           // Z da la vuelta a A; Ñ→O
assert.strictEqual(cesar(cesar('Información', 7), -7), 'INFORMACION');
assert.strictEqual(normalizar('Año'), 'AÑO');
const v = vigenere('ATAQUE AL AMANECER', 'LIMON');
assert.strictEqual(vigenere(v, 'LIMON', -1), 'ATAQUE AL AMANECER');
assert.strictEqual(transposicion('ATAQUE', 'BA'), 'TQEAAU');
const texto = 'LA SEGURIDAD DE UN CRIPTOSISTEMA DEPENDE DEL SECRETO DE LA CLAVE Y NO DEL ALGORITMO QUE SE USA';
assert.strictEqual(romperCesar(cesar(texto, 11))[0].k, 11);

// RSA (ejemplo con p = 61, q = 53, e = 17)
const k = generarClaves(61, 53, 17);
assert.strictEqual(k.n, 3233n); assert.strictEqual(k.phi, 3120n); assert.strictEqual(k.d, 2753n);
assert.strictEqual(cifrar(65, k.e, k.n), 2790n);
assert.strictEqual(descifrar(2790, k.d, k.n), 65n);
assert(verificar(firmar(123, k.d, k.n), 123, k.e, k.n));
assert(!verificar(firmar(123, k.d, k.n), 124, k.e, k.n));
assert(generarClaves(61, 53, 26).error && generarClaves(60, 53, 17).error);
assert.strictEqual(inversoMod(3, 11), 4n);

// Hash
assert.strictEqual(await resumen('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
assert.strictEqual(await resumen('abc', 'SHA-1'), 'a9993e364706816aba3e25717850c26c9cd0d89d');
assert.strictEqual(bitsDistintos('ff', '00'), 8);

// Contraseñas: las cifras del capítulo 4
const seis = analizar('abcdef'), once = analizar('Tr0ub4dor&3');
assert(seis.bits < 30 && once.bits > 70);
assert(segundosFuerzaBruta(seis.bits, 1e10) < 1);
assert(segundosFuerzaBruta(once.bits, 1e10) > 100 * 31557600);
assert(analizar('123456').enDiccionario);
assert.strictEqual(formatearTiempo(90), '1 minuto');
assert.strictEqual(formatearTiempo(7200), '2 horas');

// Esteganografía
const px = new Uint8ClampedArray(40 * 40 * 4).map((_, i) => (i * 37) % 256);
const msg = 'Reunión: viernes 18 h ñ';
assert.strictEqual(revelar(ocultar(px, msg)), msg);
assert.throws(() => ocultar(new Uint8ClampedArray(16), 'demasiado largo'));
assert(capacidad(px) > 500);

// Permisos
assert.strictEqual(aOctal('-rwxr--r--'), '744');
assert.strictEqual(aSimbolico('750'), 'rwxr-x---');
assert.strictEqual(aOctal('rwxz--r--'), null);
const arch = { octal: '640', propietario: 'ana', grupo: 'contables' };
assert(puede(arch, { nombre: 'ana', grupos: [] }, 'w').ok);
assert(puede(arch, { nombre: 'beto', grupos: ['contables'] }, 'r').ok);
assert(!puede(arch, { nombre: 'beto', grupos: ['contables'] }, 'w').ok);
assert(!puede(arch, { nombre: 'caro', grupos: ['ventas'] }, 'r').ok);
// Se aplica una sola terna: el dueño sin permisos no hereda los del grupo
assert(!puede({ octal: '070', propietario: 'ana', grupo: 'g' }, { nombre: 'ana', grupos: ['g'] }, 'r').ok);

// Antivirus
const porNombre = Object.fromEntries(ARCHIVOS.map((a) => [a.nombre, a]));
assert.strictEqual(escanear(porNombre['planilla_sueldos.xlsx']).hallazgos.length, 0);
assert.strictEqual(escanear(porNombre['COMMAND.COM']).hallazgos[0].tipo, 'identificado');
assert(escanear(porNombre['juego_gratis.exe']).hallazgos.some((h) => h.tecnica === 'Heurística'));
assert(!escanear(porNombre['juego_gratis.exe'], { heuristica: false }).hallazgos.length, 'sin heurística, el virus nuevo pasa');
const ed = porNombre['editor.exe'];
assert(escanear({ ...ed, contenido: ed.infectado }, { base: { 'editor.exe': huella(ed.limpio) } }).hallazgos.some((h) => h.tipo === 'modificado'));

// Biometría
assert(tasas('huella', 60).far < tasas('huella', 40).far);
assert(tasas('huella', 60).frr > tasas('huella', 40).frr);
assert(umbralEer('iris').eer < umbralEer('voz').eer, 'el iris discrimina mejor que la voz');

console.log('motores OK');
