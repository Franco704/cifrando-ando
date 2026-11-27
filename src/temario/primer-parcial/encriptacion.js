/* Capítulo 4: proceso de encriptación. Apuntes de Daniel Escalante, resumen de Juana Vicente, controles criptográficos de la ONTI y TP 5. */
import { note, def, table, lab, flow, terms, code } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'criptosistemas',
    module: 'm6',
    title: 'Criptosistemas y cifrados clásicos',
    keywords: 'criptosistema criptografía texto claro texto cifrado algoritmo clave simétrico asimétrico clave secreta clave pública Kc=Kd Kerckhoffs fuerza bruta criptoanálisis flujo bloque A5 RC4 monoalfabético César afín polialfabético Vigenère transposición columnas frecuencias Kasiski',
    tldr: 'Un <strong>criptosistema</strong> transforma un <strong>texto claro</strong> en <strong>texto cifrado</strong> con un algoritmo y una clave, y lo vuelve atrás. En el <strong>simétrico</strong> la clave de cifrado y la de descifrado son la misma (<code>Kc = Kd</code>); en el <strong>asimétrico</strong>, son un par distinto (<code>Kc ≠ Kd</code>). Su seguridad <mark>no depende de esconder el algoritmo sino de la clave</mark>: que encontrarla por fuerza bruta lleve más que el tiempo útil de la información. Los cifrados clásicos (César, Vigenère, transposición) muestran por qué.',
    goals: ['Definir criptosistema, texto claro, texto cifrado y clave.', 'Comparar cifrado simétrico y asimétrico.', 'Explicar de qué depende la seguridad de un criptosistema.', 'Clasificar los criptosistemas modernos en flujo y bloque.', 'Cifrar y romper César, y explicar por qué Vigenère resiste el análisis de frecuencias.'],
    body: `
      <h2>El criptosistema</h2>
      ${terms([
        ['Texto claro', 'Información legible y con significado para quien accede a ella.'],
        ['Texto cifrado', 'Información transformada para que sea ilegible e ininterpretable para terceros.'],
        ['Algoritmo de cifrado y descifrado', 'Transforma el texto de un estado al otro usando claves.'],
        ['Criptosistema', 'El sistema completo: procedimientos, algoritmos y claves para cifrar y descifrar.'],
      ])}
      <p>Cifrar es imprescindible cuando la información se guarda o viaja por <strong>medios no seguros</strong>, de acceso público o compartido.</p>

      <h2>Simétrico y asimétrico</h2>
      ${table(['', 'Simétrico (clave secreta)', 'Asimétrico (clave pública)'], [
        ['Claves', '<code>Kc = Kd</code>: una sola, compartida', '<code>Kc ≠ Kd</code>: un par vinculado matemáticamente, pública y privada'],
        ['A favor', 'Muy eficiente: ideal para grandes volúmenes', 'No hace falta un canal seguro previo: la pública se publica'],
        ['En contra', 'Hay que compartir la clave por un canal seguro', 'Mucho más lento y costoso de calcular'],
        ['Ejemplos', 'DES, 3DES, AES, IDEA, RC5', 'RSA, ElGamal, curvas elípticas'],
        ['Uso típico', 'Cifrar sesiones de red o archivos locales', 'Intercambiar claves y firmar digitalmente'],
      ])}
      ${note('En la práctica se combinan: con la asimétrica se intercambia una clave simétrica de sesión, y con esa se cifran los datos. Es lo que hace SSL/TLS (Capítulo 5).', 'tip')}

      <h2>De qué depende la seguridad</h2>
      <p>La seguridad de un criptosistema <strong>no depende de la complejidad del algoritmo</strong>, sino de la baja probabilidad de obtener la clave por criptoanálisis exhaustivo (fuerza bruta) en un tiempo operativo válido.</p>
      ${note('<strong>Regla de oro:</strong> los algoritmos estándar son de dominio público; el secreto está exclusivamente en la <strong>clave</strong>. Cualquier método, por complejo que sea, pierde su robustez si las claves no se protegen. (Es el principio de Kerckhoffs.)', 'exam')}

      <h2>Clasificación de los criptosistemas modernos</h2>
      ${code(`Métodos de cifra moderna
├── Cifrado en flujo     A5, RC4: bit a bit o carácter a carácter, en tiempo real (telefonía, WLAN)
└── Cifrado en bloque    bloques de tamaño fijo, cada uno por separado
    ├── Clave pública    RSA, ElGamal, curvas elípticas: intercambio de claves y firma
    └── Clave secreta    DES, 3DES, AES, CAST, IDEA, RC5: sesiones de red y cifrado local`)}

      <h2>Cifrados clásicos</h2>
      ${table(['Familia', 'Idea', 'Ejemplos'], [
        ['<strong>Monoalfabéticos</strong>', 'Una única sustitución fija: cada letra se reemplaza siempre por la misma.', 'César (desplazar k posiciones), sustitución afín, monoalfabético general.'],
        ['<strong>Polialfabéticos</strong>', 'Varios alfabetos de sustitución, elegidos por una clave: la misma letra se cifra distinto según su posición.', 'Vigenère.'],
        ['<strong>Transposición</strong>', 'No cambia las letras, solo su <strong>posición</strong>.', 'Cifrado por columnas.'],
      ])}
      ${lab(0)}
      <p>César tiene solo 27 claves en el alfabeto castellano: se prueban todas en un instante. Y como conserva la frecuencia de las letras (la E sigue siendo la más común), el análisis de frecuencias la rompe sin probar nada. Vigenère reparte cada letra entre varios alfabetos y aplana el histograma; por eso se la consideró indescifrable durante tres siglos.</p>`,
    labs: [{ type: 'clasicos', title: 'Cifrar y atacar cifrados clásicos', intro: 'Cambiá el método, la clave y el texto. Abrí “Atacar el cifrado” para ver cómo cae César.' }],
    quiz: [
      { q: 'En un criptosistema simétrico…', o: ['la clave de cifrado es igual a la de descifrado', 'se usa un par de claves pública y privada', 'no se usa clave', 'la clave de cifrado se publica'], a: 0, e: 'Kc = Kd: por eso hace falta un canal seguro para compartirla.' },
      { q: 'La seguridad de un criptosistema depende principalmente de…', o: ['que la clave no se pueda obtener en un tiempo útil', 'que el algoritmo sea secreto', 'la velocidad del procesador', 'la longitud del texto claro'], a: 0, e: 'Los algoritmos estándar son públicos; el secreto está en la clave.' },
      { q: 'RC4 y A5 son ejemplos de cifrado…', o: ['en flujo', 'en bloque de clave pública', 'en bloque de clave secreta', 'de transposición'], a: 0, e: 'Cifran bit a bit en tiempo real; se usaron en telefonía y WLAN.' },
      { q: '¿Cuál es la principal desventaja del cifrado asimétrico?', o: ['Es computacionalmente más lento', 'Exige un canal seguro previo', 'No permite firmar', 'Se rompe por análisis de frecuencias'], a: 0, e: 'Por eso se usa para intercambiar claves y firmar, no para cifrar grandes volúmenes.' },
      { q: 'Un cifrado que solo cambia el orden de las letras, sin reemplazarlas, es…', o: ['de transposición', 'monoalfabético', 'polialfabético', 'de flujo'], a: 0, e: 'Por eso conserva exactamente las frecuencias del texto claro.' },
      { q: '¿Por qué César es trivial de romper?', o: ['Tiene muy pocas claves y conserva la frecuencia de las letras', 'Porque usa una clave pública', 'Porque cifra en bloques de 64 bits', 'Porque su clave es de 56 bits'], a: 0, e: '27 desplazamientos posibles y el histograma del castellano intacto.' },
    ],
  },
  {
    id: 'des-y-rsa',
    module: 'm6',
    title: 'DES, Triple DES, RSA y firma digital',
    keywords: 'DES data encryption standard bloques 64 bits clave 56 bits paridad 2^56 16 rondas permutación inicial Feistel cifrado del producto triple DES 3DES EDE 192 168 bits opciones AES RSA Rivest Shamir Adleman factorización clave pública privada confidencialidad autenticación integridad no repudio firma digital digest resumen verificación programas GPG VeraCrypt BitLocker OpenSSL',
    tldr: '<strong>DES</strong> cifra bloques de 64 bits con una clave de <strong>56 bits útiles</strong> (8 de paridad) en 16 rondas de permutación y sustitución; con 2⁵⁶ ≈ 7,2 × 10¹⁶ claves, hoy cae por fuerza bruta. <strong>3DES</strong> lo refuerza con cifrar, descifrar y cifrar con tres claves. <strong>RSA</strong> es asimétrico, se basa en lo difícil que es <strong>factorizar</strong> números enormes y da confidencialidad, autenticación, integridad y no repudio. La <mark>firma digital</mark> cifra el resumen del mensaje con la clave privada del emisor.',
    goals: ['Describir el algoritmo DES: bloque, clave, rondas y por qué quedó inseguro.', 'Explicar 3DES (EDE) y sus opciones de claves.', 'Generar un par de claves RSA y cifrar un número.', 'Describir la firma digital y su verificación paso a paso.', 'Nombrar programas de cifrado y su uso.'],
    body: `
      <h2>DES (Data Encryption Standard)</h2>
      ${terms([
        ['Tipo', 'Simétrico, por <strong>bloques de 64 bits</strong>.'],
        ['Clave', '64 bits, de los cuales <strong>8 son de paridad</strong>: la longitud útil es <strong>56 bits</strong>, hasta 2⁵⁶ ≈ 7,2 × 10¹⁶ claves.'],
        ['Cifrado del producto', 'La combinación de sustituciones y permutaciones.'],
      ])}
      ${flow('Se fracciona el texto en bloques de <strong>64 bits</strong> (8 bytes).', '<strong>Permutación inicial</strong> de cada bloque.', 'Partición en dos mitades, <strong>L</strong> (izquierda) y <strong>R</strong> (derecha).', '<strong>16 rondas</strong> de permutación y sustitución con las subclaves K1 a K16.', 'Se reúnen las dos mitades.', '<strong>Permutación final</strong> (la inversa de la inicial): sale el bloque cifrado de 64 bits.')}
      <p>El poder de cálculo moderno recorre 2⁵⁶ claves en horas: por eso DES quedó inseguro y fue reemplazado por AES (bloques de 128 bits y claves de 128, 192 o 256).</p>

      <h2>Triple DES</h2>
      <p>En lugar de inventar un algoritmo nuevo, se <strong>superpuso la defensa existente</strong>: <strong>cifrar → descifrar → cifrar</strong> (EDE) con tres claves de 64 bits, 192 bits en total (168 útiles).</p>
      ${table(['Opción', 'Claves'], [['1', 'K1 ≠ K2 ≠ K3: tres claves independientes'], ['2', 'K1 ≠ K2 y K3 = K1: dos claves independientes']])}
      ${note('¿Por qué descifrar en el medio? Porque si K1 = K2, el descifrado anula al primer cifrado y queda un DES simple: así 3DES es <strong>compatible con el DES original</strong>.', 'exam')}

      <h2>RSA</h2>
      <p>Rivest, Shamir y Adleman (1977). Cada parte genera su par: la <strong>pública</strong> <code>KP = (e, n)</code>, que conoce todo el mundo, y la <strong>privada</strong> <code>kp = (d, n)</code>, que nunca se revela. Su seguridad se basa en que, conociendo n = p × q, es inviable encontrar p y q si son primos enormes. Provee:</p>
      ${terms([['Confidencialidad', 'Se cifra con la pública del receptor; solo su privada descifra.'], ['Autenticación de origen', 'Lo firmado con la privada del emisor solo se verifica con su pública.'], ['Integridad', 'La firma no coincide si el mensaje cambió.'], ['No repudio', 'El emisor no puede negar haberlo enviado: solo él tiene su privada.']])}
      ${lab(0)}

      <h2>Firma digital</h2>
      <p>A quiere enviarle a B un mensaje firmado:</p>
      ${flow('A calcula un <strong>resumen (digest)</strong> del mensaje con una función hash.', 'Representa el resumen como un entero <strong>M</strong> entre 0 y n − 1.', 'Lo cifra con <strong>su clave privada</strong>: <code>S = M^dA mod nA</code>.', 'Envía la firma <strong>S</strong> junto con el mensaje.')}
      <p>B verifica:</p>
      ${flow('Usa la <strong>clave pública de A</strong>: <code>V = S^eA mod nA</code>, y obtiene el resumen r que calculó A.', 'Calcula por su cuenta el resumen <strong>r′</strong> del mensaje recibido.', 'Si <strong>r = r′</strong>, la firma es correcta: autenticidad e integridad verificadas.')}
      ${note('Para cifrar se usa la pública <strong>del receptor</strong>; para firmar, la privada <strong>del emisor</strong>. Confundirlas es el error más común del parcial.', 'warn')}

      <h2>Programas de cifrado</h2>
      ${table(['Programa', 'Para qué'], [
        ['GnuPG (GPG)', 'Implementación libre de OpenPGP: cifra y firma correos y archivos con clave pública.'],
        ['VeraCrypt', 'Volúmenes y discos cifrados con AES, Serpent o Twofish; sucesor de TrueCrypt.'],
        ['BitLocker y FileVault', 'Cifrado de disco completo integrado en Windows y macOS (AES).'],
        ['LUKS', 'Cifrado de disco estándar en Linux.'],
        ['7-Zip', 'Archivos comprimidos cifrados con AES-256.'],
        ['OpenSSL', 'Biblioteca y comando para TLS, certificados, claves RSA y hashes.'],
      ])}`,
    labs: [{ type: 'rsa', title: 'RSA paso a paso', intro: 'Probá con p = 61, q = 53 y e = 17 (el ejemplo clásico). Después cambiá el mensaje que llega a B y mirá cómo falla la verificación.' }],
    exercises: [
      { title: 'RSA a mano', level: 2, prompt: '<p>Con p = 5, q = 11 y e = 3: calculá n, φ(n) y d. Cifrá M = 9 y verificá que se descifra.</p>', hints: ['d es el inverso de e módulo φ(n): buscá d tal que 3d deja resto 1 al dividir por φ(n).'], solution: '<p>n = 5 × 11 = <strong>55</strong>; φ(n) = 4 × 10 = <strong>40</strong>. Necesitamos 3d ≡ 1 (mod 40): d = <strong>27</strong> (3 × 27 = 81 = 2 × 40 + 1).</p><p>C = 9³ mod 55 = 729 mod 55 = <strong>14</strong> (55 × 13 = 715). Descifrar: 14²⁷ mod 55 = 9 (lo podés comprobar en el laboratorio con esos valores).</p>' },
    ],
    quiz: [
      { q: '¿Cuál es la longitud útil de la clave de DES?', o: ['56 bits', '64 bits', '128 bits', '168 bits'], a: 0, e: 'De los 64 bits, 8 son de paridad.' },
      { q: '¿Cuántas rondas tiene DES?', o: ['16', '8', '10', '64'], a: 0, e: '16 rondas con las subclaves K1 a K16.' },
      { q: '¿Por qué 3DES usa cifrar, descifrar y cifrar?', o: ['Para ser compatible con DES cuando K1 = K2', 'Porque descifrar es más rápido', 'Para usar menos claves', 'Porque así lo exige RSA'], a: 0, e: 'Con K1 = K2 el descifrado anula el primer cifrado y queda un DES simple.' },
      { q: 'B quiere enviarle a A un mensaje que solo A pueda leer. ¿Con qué clave lo cifra?', o: ['Con la pública de A', 'Con la privada de A', 'Con la privada de B', 'Con la pública de B'], a: 0, e: 'Solo la privada de A lo descifra.' },
      { q: 'En una firma digital, el emisor cifra…', o: ['el resumen del mensaje con su clave privada', 'el mensaje completo con la pública del receptor', 'el resumen con la pública del receptor', 'el mensaje con una clave simétrica compartida'], a: 0, e: 'Cualquiera verifica con la pública del emisor.' },
      { q: 'La seguridad de RSA se basa en…', o: ['la dificultad de factorizar el producto de dos primos grandes', 'mantener en secreto el algoritmo', 'la cantidad de rondas', 'el análisis de frecuencias'], a: 0, e: 'Conocer n = p × q no permite obtener p y q en un tiempo útil si son enormes.' },
      { q: '¿Qué servicio NO brinda una firma digital por sí sola?', o: ['Confidencialidad', 'Autenticación de origen', 'Integridad', 'No repudio'], a: 0, e: 'El mensaje viaja en claro junto a la firma; para ocultarlo hay que cifrarlo además.' },
    ],
  },
  {
    id: 'hash-y-esteganografia',
    module: 'm6',
    title: 'Funciones hash y esteganografía',
    keywords: 'función hash resumen digest longitud fija fácil de calcular unidireccional libre de colisiones MD5 SHA-1 SHA-256 avalancha integridad esteganografía etimógrafa hidégrafa estegoclave estegosistema simétrico clave pública cuántico LSB bit menos significativo',
    tldr: 'Una <strong>función hash</strong> da un <strong>resumen de tamaño fijo</strong> de un mensaje de cualquier largo, y tiene que ser <mark>fácil de calcular, unidireccional y libre de colisiones</mark>. Sirve para verificar integridad y para firmar. MD5 y SHA-1 se consideran débiles hoy; se usa SHA-256. La <strong>esteganografía</strong> no cifra: <strong>oculta</strong> la información (etimógrafa) dentro de otro archivo (hidégrafa), para que nadie sepa que hay un secreto.',
    goals: ['Enunciar las cuatro propiedades de una función hash.', 'Explicar el efecto avalancha y para qué sirve el hash.', 'Diferenciar criptografía y esteganografía.', 'Definir etimógrafa, hidégrafa y los tipos de estegosistema.'],
    body: `
      <h2>Funciones resumen</h2>
      ${table(['Propiedad', 'Significa'], [
        ['<strong>Longitud fija</strong>', 'r(m) tiene siempre el mismo tamaño, sea m un tuit o una película.'],
        ['<strong>Fácil de calcular</strong>', 'Dado m, obtener r(m) es rápido.'],
        ['<strong>Unidireccional</strong>', 'Dado r(m), es computacionalmente intratable recuperar m.'],
        ['<strong>Libre de colisiones</strong>', 'Es inviable encontrar otro m′ con r(m′) = r(m).'],
      ])}
      ${lab(0)}
      <p>Un cambio mínimo en el mensaje cambia más o menos la mitad de los bits del resumen: es el <strong>efecto avalancha</strong>. Por eso un hash detecta cualquier alteración, y por eso se firma el resumen en lugar del mensaje entero (es corto y rápido de cifrar).</p>
      ${table(['Algoritmo', 'Resumen', 'Estado'], [['MD5', '128 bits', 'Roto: se generan colisiones en segundos. Solo para checksums no críticos.'], ['SHA-1', '160 bits', 'Débil: colisión práctica demostrada en 2017 (SHAttered). La ONTI lo listaba como digesto seguro.'], ['SHA-256', '256 bits', 'Vigente; familia SHA-2.']])}
      ${note('Los apuntes de la cursada dicen que SHA-1 es “más seguro” que MD5 y muy usado en firmas: es cierto en la comparación, pero hoy ninguno de los dos se recomienda para firmar.', 'warn')}

      <h2>Esteganografía</h2>
      <p>La criptografía hace ilegible el contenido; la esteganografía <strong>oculta su existencia</strong>.</p>
      ${terms([['Etimógrafa', 'La información verdadera que se quiere ocultar.'], ['Hidégrafa', 'El archivo señuelo (imagen, audio, video) que mimetiza y camufla la información.']])}
      ${note('<strong>Diferencia clave:</strong> en criptografía todos saben que hay un secreto pero no pueden leerlo; en esteganografía, nadie sabe siquiera que existe.', 'exam')}
      <h3>Tipos de estegosistema</h3>
      ${terms([['De clave simétrica', 'El más común: emisor y receptor comparten una clave secreta, la <strong>estegoclave</strong>, de la que depende toda la seguridad.'], ['De clave pública', 'Una clave pública para ocultar y una privada para recuperar el mensaje.'], ['Cuántico', 'Usa principios de la física cuántica para ocultar la información.']])}
      <p>La técnica más simple reemplaza el <strong>bit menos significativo</strong> de cada color de cada píxel: cambia cada valor en ±1 sobre 255, algo que el ojo no percibe.</p>
      ${lab(1)}`,
    labs: [
      { type: 'hash', title: 'Integridad y efecto avalancha', intro: 'Cambiá una sola letra del mensaje recibido.' },
      { type: 'estego', title: 'Ocultar un mensaje en una imagen', intro: 'La portadora es una roseta de guilloché. La tercera imagen marca en oscuro cada píxel que cambió.' },
    ],
    quiz: [
      { q: '¿Qué propiedad de una función hash impide recuperar el mensaje a partir del resumen?', o: ['Unidireccionalidad', 'Longitud fija', 'Libre de colisiones', 'Facilidad de cálculo'], a: 0, e: 'Dado r(m), es intratable obtener m.' },
      { q: 'Que sea inviable encontrar dos mensajes con el mismo resumen se llama…', o: ['resistencia a colisiones', 'unidireccionalidad', 'efecto avalancha', 'entropía'], a: 0, e: 'Libre de colisiones.' },
      { q: 'El resumen SHA-256 de un archivo de 4 GB mide…', o: ['256 bits, igual que el de un archivo de 1 byte', '4 GB', 'depende del contenido', '64 bits'], a: 0, e: 'Longitud fija.' },
      { q: 'En esteganografía, la hidégrafa es…', o: ['el archivo señuelo que contiene la información oculta', 'el mensaje que se quiere ocultar', 'la clave compartida', 'el algoritmo de cifrado'], a: 0, e: 'La etimógrafa es el mensaje verdadero.' },
      { q: '¿Cuál es la diferencia fundamental entre criptografía y esteganografía?', o: ['La esteganografía oculta la existencia del mensaje; la criptografía lo hace ilegible', 'La esteganografía es siempre asimétrica', 'La criptografía no usa claves', 'Son sinónimos'], a: 0, e: 'Se pueden combinar: cifrar y además ocultar.' },
      { q: '¿Por qué se firma el resumen y no el mensaje completo?', o: ['Porque el resumen es corto y cifrarlo con la clave privada es rápido', 'Porque el mensaje completo no se puede cifrar', 'Porque así se logra confidencialidad', 'Porque el resumen es secreto'], a: 0, e: 'Y cualquier cambio en el mensaje cambia el resumen.' },
    ],
  },
  {
    id: 'manejo-de-claves',
    module: 'm6',
    title: 'Manejo de claves y contraseñas',
    keywords: 'clave key contraseña password PIN entropía adivinar localizar forzar diccionario fuerza bruta claves débiles 123456 Imperva gusano Morris 400 contraseñas 40 cuentas seis minúsculas once caracteres 2FA dos factores biometría no se puede cambiar tatuajes electrónicos píldoras bóveda sello guardián',
    tldr: 'Una <strong>clave</strong> se genera al azar con alta entropía para cifrar y firmar; una <strong>contraseña</strong> la memoriza una persona y tiene menos entropía; un <strong>PIN</strong> es un código numérico corto. Se ataca un esquema de tres formas: <mark>adivinar la clave, localizarla o forzar el cifrado</mark>. La entropía mide la incertidumbre: cada bit duplica el trabajo de fuerza bruta. Seis minúsculas caen en fracciones de segundo; once caracteres mezclados, en cientos de años. “La matemática cede ante la psicología.”',
    goals: ['Diferenciar clave, contraseña y PIN.', 'Calcular la entropía de una contraseña y estimar su tiempo de fuerza bruta.', 'Enumerar las tres formas de atacar un esquema de protección y sus defensas.', 'Explicar las reglas para elegir, recordar y administrar una contraseña.', 'Evaluar 2FA y biometría.'],
    body: `
      <h2>Clave, contraseña y PIN</h2>
      ${table(['Término', 'Qué es'], [
        ['<strong>Clave</strong> (key)', 'Generada por un algoritmo, aleatoria, de alta entropía. Se usa para cifrar y firmar: prioriza la seguridad.'],
        ['<strong>Contraseña</strong> (password)', 'Pensada para que una persona la memorice; alfanumérica, de menor entropía. Se usa para autenticarse: prioriza la practicidad.'],
        ['<strong>PIN</strong>', 'Personal Identification Number: un código numérico corto.'],
      ])}
      <h2>Entropía</h2>
      <p>La <strong>entropía</strong> mide la incertidumbre de un conjunto de mensajes posibles. Para una contraseña al azar de largo L sobre un alfabeto de N símbolos, es <code>L × log₂ N</code> bits. A mayor entropía, mayor seguridad: cada bit extra duplica la cantidad de intentos de un ataque por fuerza bruta.</p>
      ${lab(0)}

      <h2>Tres formas de atacar y tres defensas</h2>
      ${table(['Ataque', 'Defensa'], [['<strong>Adivinar</strong> la clave, con diccionarios o listas de claves comunes', 'Elegir claves <strong>difíciles</strong>: largas, aleatorias, de alta entropía'], ['<strong>Localizar</strong> la clave, por filtración, descuido o ingeniería social', 'Tratar las claves con <strong>cuidado</strong>: no anotarlas a la vista ni compartirlas'], ['<strong>Forzar</strong> la técnica de cifrado, por fuerza bruta', 'Usar técnicas de cifrado <strong>probadas</strong> y estandarizadas']])}

      <h2>Claves débiles: casos reales</h2>
      ${terms([['Imperva', 'En una filtración, más de <strong>290.000 usuarios</strong> tenían la contraseña <code>123456</code>.'], ['Gusano Morris (1988)', 'Entró a miles de computadoras probando una lista de solo <strong>400 contraseñas</strong> comunes.'], ['40 cuentas', 'Un adulto de 25 a 34 años maneja unas 40 cuentas en línea: la tentación de repetir contraseñas es enorme.']])}

      <h2>Elegir, recordar y administrar una contraseña</h2>
      ${flow('Que no tenga relación con el usuario, con lo que protege ni con fechas significativas.', 'Que combine mayúsculas, minúsculas, números y símbolos, sin palabras comunes ni patrones (qwerty, 1234).', 'Que sea larga: el largo pesa más que la variedad. Una frase de cuatro o cinco palabras al azar se recuerda y es fuerte.', 'Una contraseña distinta por servicio, guardada en un gestor de contraseñas.', 'Cambiarla si hay sospecha de filtración; no anotarla junto al equipo ni enviarla por correo.', 'En el sistema: bloqueo por intentos fallidos, guardarla con un hash con sal (nunca en claro) y exigir 2FA en las cuentas críticas.')}
      ${note('“Cuanto más compleja, más segura”, dicen los apuntes, con una condición: que la complejidad no sacrifique la memorabilidad. Una contraseña imposible de recordar termina escrita en un papel pegado al monitor.', 'tip')}

      <h2>Autenticación avanzada</h2>
      ${terms([
        ['Dos factores (2FA)', 'Contraseña más un segundo factor (código al celular, app autenticadora). Dificulta mucho el ataque, aunque agrega fricción.'],
        ['Biometría', 'Rostro, voz, iris, huella. Elimina la memorización, pero tiene un <strong>riesgo crítico</strong>: si se roba, no se puede cambiar como una contraseña. Por eso se combina con datos aleatorios.'],
        ['Experimentales', 'Tatuajes electrónicos (sensores en la piel que transmiten credenciales por contacto) y píldoras que, activadas por el ácido del estómago, emiten pulsos criptográficos.'],
      ])}

      <h2>Los tres pilares del ecosistema</h2>
      ${table(['Pilar', 'Función', 'Herramientas'], [['<strong>La bóveda</strong>', 'Confidencialidad en reposo y en tránsito', 'AES, 3DES, RSA'], ['<strong>El sello</strong>', 'Integridad, origen y no repudio', 'Hash y claves asimétricas'], ['<strong>El guardián</strong>', 'Control de acceso', 'Contraseñas, 2FA, biometría']])}
      ${note('Toda la fortaleza matemática de los cifrados modernos no sirve si la persona entrega la clave o usa una contraseña débil: <strong>la matemática cede ante la psicología</strong>.', 'exam')}`,
    labs: [{ type: 'contrasena', title: '¿Cuánto tarda en caer una contraseña?', intro: 'Probá “abcdef”, “123456”, tu frase favorita de cuatro palabras o un apellido con el año de nacimiento.' }],
    exercises: [
      { title: 'Entropía de un PIN y de una frase', level: 1, prompt: '<p>Calculá la entropía de (a) un PIN de 4 dígitos y (b) una frase de 4 palabras elegidas al azar de un diccionario de 7.776 palabras. ¿Cuántos intentos necesita, como máximo, la fuerza bruta en cada caso?</p>', solution: '<p>(a) 4 × log₂ 10 ≈ <strong>13,3 bits</strong>: 10⁴ = 10.000 intentos como máximo. Por eso un PIN solo es seguro si el sistema bloquea después de 3 intentos.</p><p>(b) 4 × log₂ 7.776 ≈ 4 × 12,9 = <strong>51,7 bits</strong>: 7.776⁴ ≈ 3,7 × 10¹⁵ combinaciones. Es más fuerte que 8 minúsculas al azar (unos 38 bits) y mucho más fácil de recordar.</p>' },
    ],
    quiz: [
      { q: '¿Qué distingue a una clave de una contraseña?', o: ['La clave se genera al azar con alta entropía para cifrar; la contraseña la memoriza una persona', 'La contraseña es siempre más larga', 'La clave solo tiene números', 'Son sinónimos'], a: 0, e: 'La clave prioriza seguridad; la contraseña, practicidad.' },
      { q: '¿Cuántos bits de entropía tiene, aproximadamente, una contraseña al azar de 8 minúsculas (alfabeto de 27 letras)?', o: ['38 bits', '8 bits', '27 bits', '216 bits'], a: 0, e: '8 × log₂ 27 ≈ 8 × 4,75 = 38.' },
      { q: 'Obtener la contraseña mirando el papel pegado al monitor es un ataque de tipo…', o: ['localizar la clave', 'adivinar la clave', 'forzar el cifrado', 'fuerza bruta'], a: 0, e: 'La defensa es tratar las claves con cuidado.' },
      { q: '¿Por qué la biometría tiene un riesgo que no tienen las contraseñas?', o: ['Porque si se roba, no se puede cambiar', 'Porque es más fácil de adivinar', 'Porque no se puede combinar con otros factores', 'Porque siempre viaja en claro'], a: 0, e: 'Nadie cambia sus huellas digitales después de una filtración.' },
      { q: 'El gusano Morris accedió a miles de equipos usando…', o: ['una lista de unas 400 contraseñas comunes', 'fuerza bruta sobre claves de 56 bits', 'un ataque de esteganografía', 'certificados falsos'], a: 0, e: 'Un ataque de diccionario mínimo bastó.' },
      { q: 'En los tres pilares del ecosistema de seguridad, “el sello” representa…', o: ['integridad y origen: hash y claves asimétricas', 'confidencialidad: AES y RSA', 'control de acceso: contraseñas y 2FA', 'la política de seguridad'], a: 0, e: 'La bóveda es la confidencialidad; el guardián, el control de acceso.' },
    ],
  },
];
