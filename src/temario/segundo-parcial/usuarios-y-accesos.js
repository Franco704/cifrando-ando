/* Capítulo 5, primera parte: seguridad en sistemas de múltiples usuarios y sistemas biométricos. Apuntes de Daniel Escalante y TP 4 y 7. */
import { note, table, lab, flow, terms, code } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'enfoques-y-niveles',
    module: 'm7',
    title: 'Enfoques, niveles de seguridad, grupos y perfiles',
    keywords: 'enfoque restrictivo need-to-know no restrictivo niveles de seguridad 0 10 20 30 40 50 Windows 9x user-level share-level grupos de usuarios perfil de grupo perfil de usuario OS/400 AS/400 QSECOFR SECADM PGMR SYSOPR USER ALLOBJ SAVSYS JOBCTL SPLCTL SERVICE GRTOBJAUT USE CHANGE ALL dominio Windows NT grupos globales locales login password',
    tldr: 'Hay dos enfoques: el <strong>restrictivo</strong> o <em>need-to-know</em> (solo lo necesario para el trabajo, el que recomiendan los auditores) y el <strong>no restrictivo</strong> (todo abierto salvo lo crítico). El nivel de seguridad va de <mark>0 (solo seguridad física) a 50 (máxima)</mark>; el <strong>40</strong> es la mejor elección para la mayoría. Los <strong>grupos</strong> y los <strong>perfiles de grupo</strong> simplifican la administración; el <strong>perfil de usuario</strong> guarda contraseña, menú inicial y autorizaciones.',
    goals: ['Comparar el enfoque restrictivo y el no restrictivo.', 'Describir los niveles de seguridad 0 a 50 y justificar el 40.', 'Explicar las debilidades de Windows 9x y su contramedida.', 'Definir grupo, perfil de grupo y perfil de usuario, con las clases y autorizaciones del OS/400.', 'Diferenciar login y password, y los grupos globales y locales de Windows NT.'],
    body: `
      <h2>Dos enfoques</h2>
      ${table(['', 'Restrictivo (need-to-know)', 'No restrictivo'], [
        ['Regla', 'Cada usuario accede <strong>solo</strong> a la información y las funciones que necesita para su trabajo; todo lo demás queda excluido por defecto.', 'Los usuarios autorizados acceden libremente a la mayoría de los recursos; solo se restringen los críticos o confidenciales.'],
        ['Dónde', 'Lo <strong>recomiendan los auditores</strong>.', 'Un único departamento o una empresa pequeña.'],
      ])}
      <p>El enfoque elegido tiene que estar alineado con la <strong>política general de acceso a la información</strong> de la organización. Como mínimo, todo sistema debería tener contraseñas para controlar y auditar el acceso.</p>

      <h2>Niveles de seguridad</h2>
      <p>El nivel indica cuánta protección tiene el sistema. Pensalo como un edificio con controles cada vez más estrictos en sus puertas:</p>
      ${table(['Nivel', 'Nombre', 'Qué controla'], [
        ['0', 'Seguridad física', 'Puertas, llaves, rejas. Sin control de identidad.'],
        ['10', 'Seguridad en el inicio de sesión', 'Se registra quién entra, sin verificar la identidad.'],
        ['20', 'Seguridad de contraseña', 'ID más contraseña para entrar al sistema.'],
        ['30', 'Contraseña y recursos', 'Además, control de acceso a zonas y recursos específicos.'],
        ['40', 'Protección de integridad', 'Reglas estrictas: el guardia registra y deniega los accesos no autorizados.'],
        ['50', 'Máxima protección', 'Reglas más estrictas y comprobaciones adicionales, con impacto en el rendimiento.'],
      ])}
      ${note('El <strong>nivel 40</strong> es la mejor elección para la mayoría de las instalaciones: protege la integridad y permite subir la seguridad en el futuro sin grandes cambios. El 50 es para requisitos muy estrictos, a costa del rendimiento.', 'exam')}

      <h2>Windows 9x: la comodidad primero</h2>
      <p>Microsoft diseñó Windows 9x priorizando la facilidad de uso sobre la seguridad. Tiene dos niveles, <strong>user-level</strong> y <strong>share-level</strong> (el predeterminado), y <strong>no puede ser servidor de autenticación</strong> a nivel de usuario. Se lo ataca engañando al operador para que ejecute código, o con acceso físico a la consola; y remotamente, conectándose a recursos compartidos, instalando demonios de puerta trasera, explotando las aplicaciones del servidor o con denegación de servicio.</p>
      <p>La contramedida principal es <strong>desactivar la compartición de archivos e impresoras</strong>. Si hace falta compartir: contraseñas alfanuméricas de al menos 8 caracteres con metacaracteres, y agregar <code>$</code> al nombre del recurso para ocultarlo en la red.</p>

      <h2>Grupos y perfiles</h2>
      ${terms([
        ['Grupo de usuarios', 'Personas que usan las mismas aplicaciones de la misma forma, en general del mismo departamento y con responsabilidades similares.'],
        ['Perfil de grupo', 'Un perfil especial con dos propósitos: define las <strong>autorizaciones de objetos</strong> para todo el grupo y sirve de <strong>patrón</strong> para crear los perfiles individuales. Simplifica mantener un esquema coherente.'],
        ['Perfil de usuario', 'Uno de los objetos más potentes del sistema: contiene la contraseña, el menú de inicio de sesión y las restricciones y autorizaciones del usuario. La seguridad de conexión se activa desde el <strong>nivel 20</strong>.'],
      ])}
      <h3>Clases y autorizaciones del OS/400 (IBM AS/400)</h3>
      ${table(['Clase', 'Quién'], [['<code>QSECOFR</code>', 'Oficial de seguridad'], ['<code>SECADM</code>', 'Administrador de seguridad'], ['<code>PGMR</code>', 'Programador'], ['<code>SYSOPR</code>', 'Operador del sistema'], ['<code>USER</code>', 'Usuario final']])}
      ${table(['Autorización especial', 'Permite'], [['<code>ALLOBJ</code>', 'Acceso ilimitado a todo'], ['<code>SECADM</code>', 'Administrar perfiles de usuario'], ['<code>SAVSYS</code>', 'Salvar y restaurar el sistema'], ['<code>JOBCTL</code>', 'Manejar colas de trabajo y subsistemas'], ['<code>SPLCTL</code>', 'Controlar el spool'], ['<code>SERVICE</code>', 'Funciones especiales de servicio']])}
      <p>El acceso a los archivos físicos se otorga con <code>GRTOBJAUT</code>: <code>USE</code> (solo lectura), <code>CHANGE</code> (lectura y escritura) o <code>ALL</code> (además, vaciar y borrar).</p>
      <h3>Qué pueden hacer los usuarios</h3>
      ${flow('<strong>Limitarlos a pocas funciones</strong>: programas, menús o comandos concretos.', '<strong>Restringir las funciones del sistema</strong>: salvar y restaurar, impresoras, creación de usuarios.', '<strong>Controlar el uso de archivos y programas</strong>: quién ve, modifica o borra cada objeto.', '<strong>Evitar el abuso de recursos</strong>: prioridad de los trabajos, espacio en disco.')}

      <h2>Login, password y dominios</h2>
      ${terms([
        ['Login y password', 'El <strong>login</strong> (nombre de usuario) identifica: es público. El <strong>password</strong> autentica: es secreto. Juntos implementan el nivel 20.'],
        ['Dominio', 'En redes Windows, un conjunto de equipos y usuarios que comparten una base de seguridad centralizada, administrada por controladores de dominio.'],
        ['Modelos de dominio de Windows NT', 'Cuatro: <strong>dominio único</strong>, <strong>dominio maestro</strong> (uno con las cuentas, en el que confían los de recursos), <strong>múltiples maestros</strong> y <strong>confianza completa</strong> (todos confían en todos).'],
        ['Grupos globales y locales', 'Un <strong>grupo global</strong> reúne usuarios de un dominio y puede usarse en otros dominios de confianza; un <strong>grupo local</strong> se define en el equipo o dominio donde están los recursos y recibe permisos sobre ellos. La práctica: usuarios en globales, globales dentro de locales, permisos a los locales.'],
      ])}`,
    quiz: [
      { q: '¿Qué enfoque de seguridad recomiendan los auditores?', o: ['El restrictivo (need-to-know)', 'El no restrictivo', 'Ninguno: depende del usuario', 'El de Windows 9x'], a: 0, e: 'Cada usuario accede solo a lo que necesita; lo demás queda excluido por defecto.' },
      { q: '¿Qué nivel de seguridad es la mejor elección para la mayoría de las instalaciones?', o: ['40', '20', '50', '30'], a: 0, e: 'Protege la integridad y deja crecer; el 50 afecta el rendimiento.' },
      { q: 'En el nivel 20 se exige…', o: ['ID más contraseña para acceder al sistema', 'solo la llave de la sala', 'control de cada recurso', 'comprobaciones adicionales con impacto en el rendimiento'], a: 0, e: 'El 30 agrega el control de recursos; el 40, la protección de integridad.' },
      { q: '¿Cuál es la contramedida principal para Windows 9x?', o: ['Desactivar la compartición de archivos e impresoras', 'Instalar un segundo disco', 'Usar share-level', 'Subir al nivel de seguridad 50'], a: 0, e: 'Y si hay que compartir, contraseñas fuertes y $ para ocultar el recurso.' },
      { q: 'Un perfil de grupo sirve para…', o: ['definir las autorizaciones del grupo y servir de patrón para los perfiles individuales', 'guardar la contraseña de cada usuario', 'hacer backup del grupo', 'cifrar los archivos del departamento'], a: 0, e: 'Simplifica mantener un esquema de seguridad coherente.' },
      { q: 'En OS/400, ¿qué autorización especial da acceso ilimitado a todos los objetos?', o: ['ALLOBJ', 'SAVSYS', 'JOBCTL', 'SPLCTL'], a: 0, e: 'SECADM administra perfiles; SAVSYS salva y restaura.' },
      { q: 'La diferencia entre login y password es que…', o: ['el login identifica y es público; el password autentica y es secreto', 'el password identifica y el login autentica', 'son lo mismo con distinto nombre', 'el login se cifra y el password no'], a: 0, e: 'Identificar (quién digo ser) y autenticar (probarlo) son pasos distintos.' },
    ],
  },
  {
    id: 'permisos-y-kerberos',
    module: 'm7',
    title: 'Permisos de UNIX y Kerberos',
    keywords: 'permisos UNIX Linux rwx propietario grupo otros octal chmod 755 644 Kerberos MIT Athena KAS TGS billete ticket clave de sesión marca temporal 8 horas telnet ftp contraseñas sin cifrar',
    tldr: 'En UNIX, cada archivo tiene <strong>tres ternas</strong> de permisos <code>rwx</code>: propietario, grupo y otros (<code>-rwxr--r--</code> es <code>744</code>). Se aplica <mark>una sola terna</mark>, la primera que corresponde. <strong>Kerberos</strong> (MIT, proyecto Athena) resuelve que telnet y ftp mandaban contraseñas en claro: un servidor de verificación (<strong>KAS</strong>) y uno de billetes (<strong>TGS</strong>) entregan <strong>billetes cifrados</strong>, y la contraseña nunca viaja por la red.',
    goals: ['Leer y escribir permisos UNIX en forma simbólica y octal.', 'Determinar qué terna se aplica a un usuario.', 'Explicar el problema que resuelve Kerberos, sus componentes y su flujo.'],
    body: `
      <h2>Permisos de UNIX y Linux</h2>
      ${code(`-rwxr--r--   1 root  sys   2048  nov 12  backup.sh
 │││└┬┘└┬┘
 ││└─┼──┼── propietario (root): lectura, escritura, ejecución
 │└──┴──┼── grupo (sys): solo lectura
 │      └── resto de los usuarios: solo lectura
 └── tipo (- archivo, d directorio)`)}
      <p><code>r</code> = lectura (4), <code>w</code> = escritura (2), <code>x</code> = ejecución (1), <code>-</code> = sin permiso. Sumando cada terna se obtiene el octal: <code>rwx r-- r--</code> = 7 4 4 = <code>chmod 744</code>.</p>
      ${lab(0)}

      <h2>Kerberos</h2>
      <p><strong>El problema</strong>: aplicaciones como telnet y ftp enviaban las contraseñas <strong>sin cifrar</strong> por la red; cualquiera con un sniffer las leía. <strong>La solución</strong>: Kerberos, desarrollado en el <strong>MIT (proyecto Athena)</strong>, exige autenticación para cada transacción de red y hace que las contraseñas <strong>siempre viajen cifradas</strong> o, mejor, que no viajen.</p>
      ${terms([
        ['KAS', 'Servidor de verificación de Kerberos: conoce todas las contraseñas.'],
        ['TGS', 'Servidor de billetes de permiso (Ticket Granting Server): concede billetes a los clientes.'],
        ['Billete', 'Credencial cifrada con el nombre del usuario, el del servidor, la dirección IP, una marca temporal, la duración y una clave de sesión.'],
      ])}
      <p>Sus objetivos: no enviar contraseñas en claro por la red, no guardarlas en claro en las estaciones y definir la duración de una sesión verificada (en general, <strong>8 horas</strong>).</p>
      ${lab(1)}
      ${note('La clave del diseño: el KAS cifra su respuesta con una clave derivada de la contraseña del usuario. Solo quien conoce la contraseña puede descifrarla, y la contraseña nunca salió de la estación.', 'exam')}`,
    labs: [
      { type: 'permisos', title: 'Permisos de un archivo en UNIX' },
      { type: 'pasos', title: 'Kerberos paso a paso', intro: 'Recorré cómo la estación consigue acceso a un servidor de archivos sin mandar la contraseña por la red.',
        actores: ['Estación', 'KAS', 'TGS', 'Servidor'],
        pasos: [
          { de: 0, a: 1, msg: '{usuario, TGS}', d: 'El usuario escribe su nombre. La estación le pide al KAS un billete para hablar con el TGS. Este pedido viaja <strong>en claro</strong>: no contiene ningún secreto.' },
          { de: 1, a: 0, msg: 'billete sellado', d: 'El KAS responde con un billete para el TGS y una clave de sesión, todo <strong>cifrado con la contraseña del usuario</strong>.', cifrado: true },
          { de: 0, a: 0, msg: 'descifra con la contraseña', d: 'El programa de login pide la contraseña, descifra la respuesta y <strong>borra la contraseña de la memoria</strong>. Si la contraseña era incorrecta, no puede descifrar nada.' },
          { de: 0, a: 2, msg: 'billete + servicio pedido', d: 'Para usar un servicio de red, la estación le presenta al TGS el billete (y un autenticador con la marca temporal).', cifrado: true },
          { de: 2, a: 0, msg: 'billete de servicio', d: 'El TGS verifica el billete y entrega un <strong>billete de servicio</strong> para ese servidor, con una nueva clave de sesión.', cifrado: true },
          { de: 0, a: 3, msg: 'billete de servicio', d: 'La estación presenta el billete de servicio al servidor de archivos, que lo descifra con su propia clave.', cifrado: true },
          { de: 3, a: 0, msg: 'acceso concedido', d: 'El servidor confirma la identidad y da acceso durante la vigencia del billete, en general 8 horas. En ningún paso viajó la contraseña.', cifrado: true },
        ] },
    ],
    quiz: [
      { q: '¿Qué permisos expresa el octal 640?', o: ['rw- r-- ---', 'rwx r-x ---', 'rw- rw- r--', 'r-- r-- ---'], a: 0, e: '6 = 4 + 2 (rw), 4 = r, 0 = nada.' },
      { q: 'Un archivo tiene permisos 070 y su dueño también pertenece al grupo. ¿Puede leerlo el dueño?', o: ['No: se le aplica la terna del propietario, que está vacía', 'Sí, porque está en el grupo', 'Sí, porque es el dueño', 'Solo si es root'], a: 0, e: 'UNIX aplica una sola terna, la primera que corresponde.' },
      { q: '¿Qué problema resolvió Kerberos?', o: ['Que aplicaciones como telnet y ftp enviaran contraseñas sin cifrar', 'La falta de antivirus en UNIX', 'La lentitud de los servidores de archivos', 'El robo de equipos'], a: 0, e: 'Desarrollado en el MIT, proyecto Athena.' },
      { q: 'En Kerberos, el servidor que concede billetes para los servicios es el…', o: ['TGS', 'KAS', 'DNS', 'servidor de archivos'], a: 0, e: 'El KAS conoce las contraseñas y da el primer billete; el TGS da los billetes de servicio.' },
      { q: '¿Qué contiene un billete de Kerberos?', o: ['Usuario, servidor, IP, marca temporal, duración y clave de sesión, cifrados', 'La contraseña del usuario en claro', 'El certificado X.509 del servidor', 'Solo el nombre del usuario'], a: 0, e: 'Es una credencial cifrada con fecha de vencimiento.' },
      { q: '¿Cuánto dura habitualmente una sesión verificada de Kerberos?', o: ['8 horas', '5 minutos', '30 días', 'Hasta reiniciar el servidor'], a: 0, e: 'Una jornada laboral.' },
    ],
  },
  {
    id: 'biometria',
    module: 'm7',
    title: 'Sistemas biométricos',
    keywords: 'biometría voz replay attack desafío respuesta firma dinámica DSV huella digital minucias retina vasculatura infrarrojo iris iriscode 266 grados de libertad falsa aceptación falso rechazo FAR FRR umbral tasa de error igual EER',
    tldr: 'Los sistemas biométricos autentican por características <strong>físicas o de conducta</strong> únicas. La <strong>voz</strong> es bien aceptada pero vulnerable a grabaciones; la <strong>firma dinámica</strong> mide tiempo, levantadas y ángulos; la <strong>huella</strong> compara minucias y es barata; los <strong>patrones oculares</strong> (retina e iris) son los más precisos y los menos aceptados. Todo sistema elige un umbral entre <mark>falsa aceptación y falso rechazo</mark>.',
    goals: ['Describir cada método biométrico con sus ventajas y desventajas.', 'Explicar las minucias y por qué el iris tiene la menor falsa aceptación.', 'Relacionar el umbral con la falsa aceptación y el falso rechazo.'],
    body: `
      <h2>Los métodos</h2>
      ${table(['Método', 'Cómo funciona', 'A favor', 'En contra'], [
        ['<strong>Voz</strong>', 'Compara el timbre y la forma de hablar.', 'Excelente aceptación cuando funciona.', '<strong>Replay attack</strong> (reproducir una grabación del usuario). Congestión nasal, ánimo o enfermedades provocan rechazos falsos. Se mitiga con textos al azar (desafío-respuesta) o con otro factor.'],
        ['<strong>Firma dinámica (DSV)</strong>', 'No mira el dibujo, sino cómo se firma: tiempo de firma, cuántas veces se levanta el lápiz y ángulo de cada trazo. Primero aprende de varias firmas de ejemplo; después captura con un lápiz óptico o una superficie sensible.', 'Natural para el usuario.', 'Quien no firma uniforme obliga a relajar las restricciones y baja la seguridad. No es estrictamente biométrica, pero se agrupa acá.'],
        ['<strong>Huella digital</strong>', 'Imagen del dedo (sin tinta) normalizada con espejos; se extraen las <strong>minucias</strong> (arcos, bucles, remolinos) y se comparan sus posiciones relativas.', 'Relativamente barata.', 'Cortes, quemaduras o suciedad dan lecturas erróneas; se la asocia con criminales.'],
        ['<strong>Retina</strong>', 'Se mira por unos binoculares y un infrarrojo de baja intensidad escanea en espiral la <strong>vasculatura retinal</strong> (nodos y ramas de los vasos).', 'Casi nula coincidencia aun entre 200 millones de personas.', 'Incómoda; puede revelar datos médicos; muy cara; solo para alta seguridad.'],
        ['<strong>Iris</strong>', 'Foto en blanco y negro del anillo que rodea la pupila, que no cambia en la vida (hasta <strong>266 grados de libertad</strong>); se corrige la deformación de la pupila y se genera el <strong>iriscode</strong>.', '<strong>La menor falsa aceptación</strong>; el infrarrojo detecta si el iris es natural o artificial.', 'Costo y desconfianza del usuario.'],
      ])}
      ${note('Dos dedos distintos nunca comparten más de <strong>8 minucias</strong>, y cada dedo tiene al menos <strong>30 a 40</strong>: por eso alcanzan unas pocas coincidencias para decidir. Ni los gemelos ni los dedos de una misma persona tienen huellas iguales.', 'exam')}

      <h2>El umbral: aceptar o rechazar</h2>
      <p>Ningún método da coincidencias perfectas: el sistema compara un puntaje con un <strong>umbral</strong>. Si el umbral es bajo, entran impostores (<strong>falsa aceptación</strong>, FAR); si es alto, se rechaza a los legítimos (<strong>falso rechazo</strong>, FRR). El punto donde ambas tasas se igualan es la tasa de error igual (EER), que sirve para comparar métodos.</p>
      ${lab(0)}`,
    labs: [{ type: 'biometria', title: 'Falsa aceptación contra falso rechazo', intro: 'Mové el umbral y cambiá de método: cuanto más separadas las campanas, mejor discrimina el sistema.' }],
    quiz: [
      { q: '¿Qué ataque afecta especialmente al reconocimiento de voz?', o: ['El replay attack: reproducir una grabación del usuario', 'La fuerza bruta', 'El phishing', 'La esteganografía'], a: 0, e: 'Se mitiga pidiendo textos distintos cada vez.' },
      { q: '¿Qué mide la verificación de firma dinámica?', o: ['El tiempo de firma, las levantadas del lápiz y el ángulo de los trazos', 'Solo el dibujo final', 'La presión arterial', 'El largo de la firma en centímetros'], a: 0, e: 'Cómo se firma, no cómo queda.' },
      { q: '¿Qué método biométrico tiene la menor probabilidad de falsa aceptación?', o: ['El iris', 'La voz', 'La huella', 'La firma'], a: 0, e: 'Iriscode, hasta 266 grados de libertad.' },
      { q: '¿Cuántas minucias puede compartir como máximo un par de dedos distintos?', o: ['8', '30', '40', '266'], a: 0, e: 'Cada dedo tiene al menos 30 a 40.' },
      { q: 'Si se sube el umbral de aceptación de un lector de huellas…', o: ['baja la falsa aceptación y sube el falso rechazo', 'bajan las dos tasas', 'suben las dos tasas', 'no cambia nada'], a: 0, e: 'Es un compromiso: más exigente, más usuarios legítimos rechazados.' },
      { q: 'Una desventaja de la verificación de retina es que…', o: ['puede revelar características médicas privadas', 'es la más barata', 'la afectan los resfríos', 'se puede engañar con una foto'], a: 0, e: 'Además es incómoda y cara: se reserva para alta seguridad.' },
    ],
  },
];
