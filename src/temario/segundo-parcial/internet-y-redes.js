/* Capítulo 5, segunda parte: seguridad en Internet, SSL y el modelo OSI. Apuntes de Daniel Escalante, resumen del modelo OSI y TP 7 y 8. */
import { note, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'seguridad-en-internet',
    module: 'm8',
    title: 'Seguridad en Internet y en redes',
    keywords: 'Internet intranet extranet LAN MAN WAN topología factor de canal sistema operativo de red riesgos interrupción intercepción modificación fabricación IP dinámica estática socket puerto 21 25 80 443 troyanos puertos escaneo pirata informático hacker cracker firewall proxy IDS VPN DMZ componentes de seguridad',
    tldr: 'En Internet los riesgos son los mismos cuatro de siempre: <strong>interrupción</strong> (disponibilidad), <strong>intercepción</strong> (confidencialidad), <strong>modificación</strong> (integridad) y <strong>fabricación</strong> (autenticidad). Cada conexión es un <strong>socket</strong> (IP + puerto), y la regla es <mark>abrir solo los puertos imprescindibles</mark>: los troyanos abren puertos ocultos para comunicarse con el atacante. Pirata, hacker y cracker no son sinónimos.',
    goals: ['Relacionar cada riesgo de Internet con la propiedad que afecta.', 'Explicar IP, puerto y socket, y por qué cerrar puertos.', 'Diferenciar pirata informático, hacker y cracker.', 'Definir LAN, MAN, WAN, Internet, intranet y los componentes de seguridad en redes.'],
    body: `
      <h2>Redes y sistemas operativos de red</h2>
      ${terms([
        ['Sistema operativo de red', 'El que permite compartir recursos (archivos, impresoras) y administrar usuarios en una red: Windows Server, Linux con Samba, Novell NetWare en su época.'],
        ['LAN, MAN y WAN', 'Red de área local (un edificio), metropolitana (una ciudad) y amplia (países: Internet es la WAN más grande).'],
        ['Topología', 'La forma de conectar los nodos: bus, estrella, anillo, malla. El <strong>factor de canal</strong> es el aprovechamiento del medio de transmisión (cuánto de su capacidad se usa en datos útiles).'],
        ['Internet e intranet', 'Internet es la red pública de redes; una <strong>intranet</strong> usa las mismas tecnologías (web, correo) pero solo dentro de la organización. Una extranet la abre a socios y proveedores.'],
      ])}

      <h2>Los riesgos habituales</h2>
      ${table(['Ataque', 'Qué hace', 'Propiedad afectada'], [['<strong>Interrupción</strong>', 'Destruye un recurso o lo deja no disponible (cortar una línea, DoS).', 'Disponibilidad'], ['<strong>Intercepción</strong>', 'Accede a los datos en tránsito (sniffing).', 'Confidencialidad'], ['<strong>Modificación</strong>', 'Altera datos o programas.', 'Integridad'], ['<strong>Fabricación</strong>', 'Inserta mensajes o datos falsos.', 'Autenticidad']])}

      <h2>IP, puertos y sockets</h2>
      <p>Cada equipo en Internet se identifica con una <strong>dirección IP</strong> (en IPv4, cuatro números de 0 a 255). Las conexiones domiciliarias suelen tener <strong>IP dinámica</strong>; las permanentes, <strong>IP estática</strong>. Cada conexión se identifica con el par IP + puerto: el <strong>socket</strong>.</p>
      ${table(['Puerto', 'Servicio'], [['21', 'FTP'], ['22', 'SSH'], ['25', 'SMTP (correo saliente)'], ['53', 'DNS'], ['80', 'HTTP (web)'], ['443', 'HTTPS (web con SSL/TLS)']])}
      ${note('<strong>Regla de seguridad:</strong> solo deben estar abiertos los puertos imprescindibles. Un <strong>troyano</strong> instala un módulo servidor oculto que abre un puerto en la víctima para mandarle contraseñas al atacante; un escaneo de puertos lo delata.', 'exam')}
      ${lab(0)}

      <h2>Tipos de atacantes</h2>
      ${table(['Atacante', 'Quién es'], [
        ['<strong>Pirata informático</strong>', 'Usa software de terceros con copias ilegales, sin licencia. El término lo acuñó <strong>Bill Gates en 1976</strong>.'],
        ['<strong>Hacker</strong>', 'Apasionado por las computadoras, con un saludable sentido de la curiosidad: no abandona un sistema hasta resolver sus problemas. El término viene de los estibadores infatigables. <strong>No es sinónimo de delincuente.</strong>'],
        ['<strong>Cracker</strong>', 'Con grandes conocimientos, rompe las protecciones de los sistemas con fines no autorizados, con programas propios o descargados (generadores de contraseñas, desbloqueadores). Todo cracker fue un buen hacker, pero no al revés.'],
      ])}

      <h2>Componentes de seguridad en redes</h2>
      ${terms([
        ['Firewall', 'Filtra el tráfico entre redes según reglas (IP, puerto, protocolo).'],
        ['Proxy', 'Intermediario que hace los pedidos en nombre de los clientes: oculta la red interna y permite filtrar y registrar.'],
        ['IDS / IPS', 'Detecta (o además bloquea) patrones de ataque en el tráfico.'],
        ['VPN', 'Túnel cifrado sobre una red pública para conectar sedes o usuarios remotos.'],
        ['DMZ', 'Zona intermedia donde se ponen los servidores públicos, separada de la red interna.'],
        ['Antivirus y control de acceso', 'En cada estación y servidor, con usuarios, perfiles y contraseñas.'],
      ])}
      <h3>Planificar el acceso a Internet</h3>
      ${flow('Definir la política de uso: qué servicios se permiten, a quién y en qué horario.', 'Clasificar a los usuarios por perfil (el enfoque restrictivo: solo lo necesario).', 'Elegir el nivel de seguridad y los componentes: firewall con todo cerrado salvo lo imprescindible, proxy con registro, antivirus en el correo y la web.', 'Registrar y auditar los accesos (logs en otro equipo).', 'Capacitar a los usuarios y revisar la política periódicamente.')}`,
    labs: [{
      type: 'clasificar', title: '¿Qué servicio corre en cada puerto?',
      categorias: ['FTP', 'SMTP', 'HTTP', 'HTTPS', 'No debería estar abierto'],
      items: [
        { t: 'Puerto 443 en el servidor del home banking.', c: 3, e: 'HTTPS: web cifrada con SSL/TLS.' },
        { t: 'Puerto 25 en el servidor de correo de la facultad.', c: 1, e: 'SMTP, el envío de correo.' },
        { t: 'Puerto 21 en un servidor de descargas antiguo.', c: 0, e: 'FTP, que además manda las contraseñas en claro.' },
        { t: 'Puerto 80 en el sitio institucional.', c: 2, e: 'HTTP; hoy debería redirigir al 443.' },
        { t: 'Puerto 31337 abierto en la PC de un administrativo, sin ningún servicio conocido.', c: 4, e: 'Un puerto alto sin servicio declarado en una estación es típico de un troyano (Back Orifice usaba el 31337).' },
      ],
    }],
    quiz: [
      { q: 'Un socket es…', o: ['el par dirección IP más puerto que identifica una conexión', 'un tipo de cable de red', 'un virus que abre puertos', 'el nombre de dominio de un servidor'], a: 0, e: 'Por ejemplo, 200.45.1.10:443.' },
      { q: 'HTTPS usa por defecto el puerto…', o: ['443', '80', '21', '25'], a: 0, e: '80 es HTTP; 21, FTP; 25, SMTP.' },
      { q: '¿Cómo usan los puertos los troyanos?', o: ['Instalan un módulo servidor oculto que abre un puerto para comunicarse con el atacante', 'Cierran todos los puertos para aislar el equipo', 'Cambian la IP del equipo', 'Cifran el tráfico del puerto 443'], a: 0, e: 'Un escaneo de puertos ayuda a detectarlos.' },
      { q: '¿Quién acuñó el término “pirata informático”?', o: ['Bill Gates, en 1976', 'Robert Morris, en 1988', 'Netscape, en 1994', 'El MIT, en los años 60'], a: 0, e: 'Para quienes copiaban software sin licencia.' },
      { q: 'La inserción de mensajes falsos en una red afecta principalmente…', o: ['la autenticidad', 'la disponibilidad', 'la confidencialidad', 'la integridad'], a: 0, e: 'Es una fabricación.' },
      { q: 'Una intranet es…', o: ['una red privada de la organización que usa las tecnologías de Internet', 'la red pública de redes', 'un tipo de firewall', 'una red metropolitana'], a: 0, e: 'Web, correo y demás, pero solo hacia adentro.' },
    ],
  },
  {
    id: 'ssl-tls',
    module: 'm8',
    title: 'El protocolo SSL',
    keywords: 'SSL secure socket layer TLS Netscape 1994 handshake apretón de manos client hello server hello certificado X.509 clave maestra clave de sesión finished record MAC padding fragmentación 2^14 compresión CBC stream RC4 RC2 DES puerto 443 https candado',
    tldr: '<strong>SSL</strong> (Netscape, 1994) arma un canal seguro combinando <mark>criptografía simétrica, asimétrica, certificados y firmas digitales</mark>. Se ubica entre la capa de aplicación y la de transporte, usa el puerto <strong>443</strong> y el prefijo <code>https://</code>. En el <strong>handshake</strong> se negocian los algoritmos, se verifica el certificado del servidor y se intercambia una clave maestra cifrada con su pública; el <strong>protocolo Record</strong> fragmenta, comprime, autentica con un MAC y cifra los datos.',
    goals: ['Explicar qué combina SSL y dónde se ubica.', 'Recorrer los pasos del handshake.', 'Describir las funciones del protocolo Record.', 'Diferenciar el cifrado en bloque (CBC) y en flujo dentro de SSL.'],
    body: `
      <h2>Qué es</h2>
      <p>Toda transacción segura tiene que contemplar <strong>autenticidad, integridad, confidencialidad y no repudio</strong>. SSL lo logra combinando las herramientas del Capítulo 4: lo asimétrico para autenticar y acordar la clave, lo simétrico para cifrar rápido los datos, los certificados para saber con quién se habla y los resúmenes para la integridad.</p>
      ${terms([['Dónde opera', 'Entre la capa de <strong>aplicación</strong> y la de <strong>transporte</strong>.'], ['Puerto', '<strong>443</strong>, con el prefijo <code>https://</code>.'], ['En el navegador', 'Un <strong>candado cerrado</strong> indica conexión SSL activa.']])}
      ${note('SSL fue reemplazado por <strong>TLS</strong> (su sucesor estandarizado); todas las versiones de SSL están obsoletas. Se sigue diciendo “SSL” por costumbre, como en los certificados.', 'tip')}

      <h2>El handshake</h2>
      ${lab(0)}
      ${flow('<strong>Client Hello</strong>: el cliente envía su versión de SSL y los algoritmos que soporta, y pide el certificado del servidor.', '<strong>Server Hello</strong>: el servidor responde con su certificado <strong>X.509 v3</strong> y los algoritmos que soporta.', 'Se elige el algoritmo <strong>más fuerte</strong> que soporten los dos.', 'El cliente <strong>verifica el certificado</strong>: emisor, firma, vigencia y dominio.', 'El cliente genera una <strong>clave maestra</strong> al azar y la envía cifrada con la <strong>clave pública del servidor</strong>.', 'Los dos calculan las <strong>claves de sesión simétricas</strong> a partir de la clave maestra.', '<strong>Finished</strong>: se intercambian un resumen de todo el diálogo para verificar que nadie lo alteró.', 'Empieza la transmisión de datos <strong>cifrada simétricamente</strong>.')}

      <h2>El protocolo Record</h2>
      <p>Se encarga de la seguridad del intercambio de datos. Cada mensaje lleva <strong>MAC-DATA</strong> (código de autenticación del mensaje), <strong>ACTUAL-DATA</strong> (los datos de la aplicación) y <strong>PADDING-DATA</strong> (relleno para el cifrado en bloque). Sus funciones:</p>
      ${flow('Fragmentar los mensajes de más de 2¹⁴ bytes.', 'Comprimir los bloques.', 'Autenticar e integrar con una función hash más un número de secuencia: el MAC.', 'Dar confidencialidad con cifrado simétrico.')}
      ${table(['Cifrado', 'Cómo', 'Algoritmos'], [['En bloque (CBC)', 'Bloques de 64 bits; se rellena si el mensaje no es múltiplo.', 'RC2, DES'], ['En flujo (stream)', 'O exclusivo entre los bytes y un generador pseudoaleatorio.', 'RC4']])}`,
    labs: [{
      type: 'pasos', title: 'El handshake de SSL', intro: 'Cliente y servidor acuerdan una clave sin que nadie que escuche pueda calcularla.',
      actores: ['Navegador', 'Servidor web'],
      pasos: [
        { de: 0, a: 1, msg: 'Client Hello', d: 'Versión de SSL, algoritmos que soporta el navegador y un número al azar. Pide el certificado del servidor. Va en claro.' },
        { de: 1, a: 0, msg: 'Server Hello + certificado X.509', d: 'El servidor elige el algoritmo más fuerte que tienen en común y manda su certificado X.509 v3, con su clave pública firmada por una autoridad certificante.' },
        { de: 0, a: 0, msg: 'verifica el certificado', d: 'El navegador verifica la firma de la autoridad, la vigencia y que el dominio coincida. Si algo falla, muestra la advertencia de “conexión no segura”.' },
        { de: 0, a: 1, msg: 'clave maestra cifrada', d: 'El navegador genera una clave maestra al azar y la cifra con la <strong>clave pública del servidor</strong>: solo el servidor, con su privada, puede leerla.', cifrado: true },
        { de: 1, a: 1, msg: 'claves de sesión', d: 'Ambos derivan las mismas claves de sesión simétricas a partir de la clave maestra.', cifrado: true },
        { de: 0, a: 1, msg: 'Finished', d: 'Cada lado envía un resumen de todos los mensajes anteriores, ya cifrado: si alguien alteró el diálogo, no coincide.', cifrado: true },
        { de: 1, a: 0, msg: 'Finished', d: 'El servidor hace lo mismo.', cifrado: true },
        { de: 0, a: 1, msg: 'datos HTTP cifrados', d: 'A partir de acá, todo viaja cifrado con criptografía simétrica, que es rápida. El candado del navegador queda cerrado.', cifrado: true },
      ],
    }],
    quiz: [
      { q: '¿Quién diseñó SSL y cuándo?', o: ['Netscape, en 1994', 'El MIT, en 1988', 'IBM, en 1977', 'Microsoft, en 2001'], a: 0, e: 'Hoy lo reemplazó TLS.' },
      { q: '¿Entre qué capas se ubica SSL?', o: ['Entre aplicación y transporte', 'Entre red y enlace', 'Entre física y enlace', 'Dentro de la capa de red'], a: 0, e: 'Por eso protege a cualquier aplicación que corra sobre TCP.' },
      { q: 'En el handshake, ¿con qué se cifra la clave maestra?', o: ['Con la clave pública del servidor', 'Con la clave privada del cliente', 'Con la clave de sesión', 'No se cifra'], a: 0, e: 'Solo el servidor puede descifrarla con su privada.' },
      { q: '¿Para qué sirven los mensajes Finished?', o: ['Para verificar con un resumen que nadie alteró el handshake', 'Para cerrar la conexión', 'Para enviar el certificado', 'Para pedir la contraseña del usuario'], a: 0, e: 'Integridad del propio diálogo.' },
      { q: '¿Qué agrega el protocolo Record a cada mensaje para garantizar integridad?', o: ['Un MAC calculado con hash y número de secuencia', 'Un certificado X.509', 'Una firma con la clave privada del usuario', 'Un dígito verificador'], a: 0, e: 'MAC-DATA.' },
      { q: '¿Por qué los datos se cifran con criptografía simétrica y no con la pública del servidor?', o: ['Porque la simétrica es mucho más rápida', 'Porque la asimétrica no es segura', 'Porque el servidor no tiene clave privada', 'Por compatibilidad con FTP'], a: 0, e: 'La asimétrica solo se usa para acordar la clave.' },
    ],
  },
  {
    id: 'modelo-osi',
    module: 'm8',
    title: 'Ataques y defensas por capa del modelo OSI',
    keywords: 'modelo OSI ISO 7 capas aplicación presentación sesión transporte red enlace física exploit DDoS phishing ruptura de cifrado hijacking reconnaissance DoS man in the middle MitM spoofing sniffing capa 8 factor humano firewall VLAN port security MFA rate limiting CCTV defensa en profundidad',
    tldr: 'El <strong>modelo OSI</strong> (ISO, fines de los 70) divide la comunicación en <strong>7 capas</strong>. No es una tecnología sino un marco para analizar la seguridad: <mark>cada capa tiene su superficie de ataque y su control</mark>. Exploit en aplicación, phishing en presentación, hijacking en sesión, reconocimiento y DoS en transporte, man-in-the-middle en red, spoofing en enlace y sniffing en física. Y la “capa 8”: el usuario.',
    goals: ['Nombrar las 7 capas y la función de cada una.', 'Asociar el ataque típico y la contramedida de cada capa.', 'Explicar por qué el modelo justifica la defensa en profundidad.'],
    body: `
      <h2>Para qué sirve en seguridad</h2>
      <p>El modelo OSI (<em>Open Systems Interconnection</em>) es un marco conceptual teórico: Internet funciona sobre TCP/IP (4 capas), pero OSI sigue siendo la referencia para <strong>enseñar, diagnosticar y analizar</strong> la seguridad, porque separa responsabilidades. Cada capa se comunica solo con la de arriba y la de abajo. Las capas 7 a 4 son del <strong>host</strong>; las 3 a 1, del <strong>medio</strong>.</p>
      ${note('Si solo protegés una capa (por ejemplo, con un firewall), las demás quedan expuestas a sniffing, suplantación o DoS. Saber en qué capa ocurre un ataque dice qué control aplicar: eso es la <strong>defensa en profundidad</strong>.', 'exam')}

      <h2>Las siete capas</h2>
      ${table(['Capa', 'Función', 'Ataque típico', 'Contramedida'], [
        ['7. Aplicación', 'Las aplicaciones acceden a la red; el usuario interactúa con los datos.', '<strong>Exploit</strong>; DDoS de capa 7 (miles de pedidos que parecen legítimos).', 'Parches, validación de entradas, antimalware y antiexploit, protección anti-DDoS de aplicación.'],
        ['6. Presentación', 'Traduce, formatea, comprime y cifra (capa de sintaxis).', '<strong>Phishing</strong>; ruptura de cifrado.', 'Cifrado robusto, concientización, verificar remitentes, codificación segura.'],
        ['5. Sesión', 'Abre, mantiene y cierra sesiones entre aplicaciones.', '<strong>Hijacking</strong> (secuestro de sesión).', 'Autenticación segura, MFA, tokens con vencimiento, monitoreo de sesiones.'],
        ['4. Transporte', 'Transferencia confiable extremo a extremo, flujo y orden.', '<strong>Reconnaissance</strong> (puertos y servicios) y <strong>DoS/DDoS</strong>.', 'Cerrar puertos, anti-DDoS, rate limiting.'],
        ['3. Red', 'Direccionamiento y enrutamiento de paquetes.', '<strong>Man-in-the-middle</strong>.', 'Firewalls, segmentación, ACL, enrutamiento seguro.'],
        ['2. Enlace de datos', 'Comunicación entre nodos de la misma red local; tramas y control de errores.', '<strong>Spoofing</strong> (de direcciones de dispositivo), saturación de tablas del switch.', 'VLAN, port security, control de acceso por puerto, switches gestionables.'],
        ['1. Física', 'Señales eléctricas, luz u ondas por el medio.', '<strong>Sniffing</strong> o interceptación física, sabotaje, interferencia.', 'Control de acceso físico, CCTV, cerraduras (también biométricas), blindaje del cableado.'],
      ])}
      ${lab(0)}
      ${note('La “<strong>capa 8</strong>” no oficial es el usuario: buena parte de los incidentes empiezan con un error humano (ingeniería social, contraseñas débiles, clics en enlaces maliciosos).', 'tip')}`,
    labs: [{
      type: 'clasificar', title: '¿En qué capa ocurre cada ataque?',
      categorias: ['7. Aplicación', '6. Presentación', '5. Sesión', '4. Transporte', '3. Red', '2. Enlace', '1. Física'],
      ordenFijo: false,
      items: [
        { t: 'Un atacante roba la cookie de sesión y entra al campus virtual como el alumno.', c: 2, e: 'Hijacking: se apropia de una sesión ya establecida.' },
        { t: 'Un escaneo descubre qué puertos tiene abiertos el servidor.', c: 3, e: 'Reconocimiento en la capa de transporte.' },
        { t: 'Alguien conecta un sniffer a la boca de red del pasillo.', c: 6, e: 'Acceso físico al medio.' },
        { t: 'Se explota una vulnerabilidad del CMS de la web institucional.', c: 0, e: 'Exploit sobre una aplicación.' },
        { t: 'Un equipo falsifica su dirección MAC para hacerse pasar por la impresora.', c: 5, e: 'Spoofing de la dirección de dispositivo.' },
        { t: 'Un router intermedio comprometido lee y altera los paquetes entre la sucursal y el banco.', c: 4, e: 'Man-in-the-middle a nivel de red.' },
        { t: 'Un correo con el logo del banco pide reingresar la clave.', c: 1, e: 'El apunte de la cátedra ubica el phishing en presentación.' },
      ],
    }],
    quiz: [
      { q: '¿En qué capa ubica el apunte el secuestro de sesión (hijacking)?', o: ['Sesión (5)', 'Red (3)', 'Aplicación (7)', 'Enlace (2)'], a: 0, e: 'Se apropia de una sesión establecida.' },
      { q: 'El man-in-the-middle se asocia a la capa…', o: ['de red', 'física', 'de presentación', 'de sesión'], a: 0, e: 'Se contrarresta con firewalls, segmentación y ACL.' },
      { q: '¿Qué contramedida corresponde a la capa de enlace de datos?', o: ['VLAN y port security', 'MFA', 'CCTV', 'Rate limiting'], a: 0, e: 'Controles en los switches de la red local.' },
      { q: 'La “capa 8” es…', o: ['el usuario o factor humano', 'la capa de cifrado de TLS', 'una capa nueva de IPv6', 'la nube'], a: 0, e: 'Una forma informal de decir que mucho empieza con un error humano.' },
      { q: '¿Por qué el modelo OSI sirve para la defensa en profundidad?', o: ['Porque cada capa tiene su superficie de ataque y su control propio', 'Porque basta con proteger la capa de aplicación', 'Porque Internet usa exactamente sus 7 capas', 'Porque cifra todas las capas'], a: 0, e: 'Si un atacante supera una barrera, encuentra otra en la capa siguiente.' },
    ],
  },
];
