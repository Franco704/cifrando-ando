/* Capítulo 2: seguridad informática y delitos informáticos. Apuntes de Daniel Escalante y diapositivas de la cátedra. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'politicas-de-seguridad',
    module: 'm3',
    title: 'Políticas de seguridad, normas y la ONTI',
    keywords: 'protección informática principios misión dirección legítima responsabilidades cabeza estratégica comprensivo reimponerse factores sociales políticas códigos de conducta modelo pirámide cultura estándares tecnología personas ISO 17799 BS 7799 COBIT ISACA ONTI decreto 1028/03 IRAM controles criptográficos registros de auditoría software malicioso hoax',
    tldr: 'La protección informática salvaguarda información, hardware y software, y sigue <strong>siete principios</strong> (apoya la misión, es parte de la dirección, tiene responsables explícitos…). Las <strong>políticas de seguridad</strong> son códigos de conducta para el uso de los recursos. El modelo de la cátedra es una pirámide: <mark>políticas, cultura, estándares, tecnología y personas</mark>, apoyada en ISO/IEC 17799, BS 7799 y COBIT. En Argentina, la <strong>ONTI</strong> publicó un modelo de política basado en la ISO/IRAM 17799.',
    goals: ['Enunciar los principios fundamentales de la protección informática.', 'Definir política de seguridad y sus objetivos.', 'Describir el modelo de seguridad en capas y los marcos de referencia (ISACA, COBIT, ISO).', 'Explicar qué es la ONTI y qué establece su modelo de política en controles criptográficos, auditoría y software malicioso.'],
    body: `
      <h2>Protección informática</h2>
      <p>Su objetivo es <strong>salvaguardar los recursos valiosos</strong> de la organización: información, hardware y software. Protege además recursos físicos y financieros, la reputación, la posición legal y a los empleados. Sus costos y beneficios se evalúan en términos monetarios y no monetarios.</p>
      <h3>Los siete principios</h3>
      ${flow('Debe <strong>apoyar la misión</strong> de la organización.', 'Es un <strong>elemento íntegro de la dirección</strong> legítima.', 'Debe haber <strong>responsabilidades explícitas</strong>.', 'La <strong>cabeza estratégica</strong> asume responsabilidad directa.', 'Requiere un <strong>acercamiento comprensivo e integrado</strong>.', 'Debe <strong>reimponerse periódicamente</strong>, porque el entorno cambia.', 'Está <strong>resistida por factores sociales</strong>: a la gente le molesta el control.')}

      <h2>Políticas de seguridad</h2>
      ${def('Políticas de seguridad', 'Códigos de conducta para el uso adecuado de los recursos informáticos. Definen las actividades no permitidas, los pasos a seguir ante un incidente y las responsabilidades y derechos de cada uno.')}
      <p>Sus objetivos: reducir los riesgos a un nivel aceptable; garantizar <strong>confidencialidad, integridad, disponibilidad, privacidad y autenticidad</strong>; y cumplir las leyes y reglamentaciones vigentes.</p>

      <h2>El modelo de seguridad informática</h2>
      <p>Una pirámide que se construye de abajo hacia arriba: sin políticas no hay cultura, y sin cultura la tecnología no alcanza.</p>
      ${table(['Capa', 'Componente'], [['Base', '<strong>Políticas</strong>'], ['2.ª', '<strong>Cultura</strong>'], ['3.ª', '<strong>Estándares</strong>'], ['4.ª', '<strong>Tecnología</strong>'], ['Tope', '<strong>Personas</strong> y procedimientos']])}
      <p>Se apoya en la ISO/IEC 17799:2005, la BS 7799, los estándares COBIT, el soporte gerencial y la divulgación y capacitación.</p>
      ${terms([
        ['ISACA', 'Asociación internacional de Auditoría y Control de Sistemas de Información.'],
        ['COBIT', 'Modelo genérico de procesos de TI (de ISACA). Vincula con claridad el gobierno de TI, los procesos y los controles.'],
        ['BS 7799 e ISO/IEC 17799', 'La norma británica de gestión de seguridad y su versión internacional, antecesora de la familia ISO/IEC 27000.'],
      ])}

      <h2>La ONTI</h2>
      <p>La <strong>Oficina Nacional de Tecnologías de Información</strong> recibió sus funciones por el <strong>Decreto 1028/03</strong>. Publicó un modelo de política de seguridad para los organismos públicos basado en la norma <strong>ISO/IRAM 17799</strong> (derivada de la BS 7799). Sus áreas:</p>
      ${table(['Cap.', 'Área'], [['3', 'Política de seguridad de la información'], ['4', 'Organización de la seguridad'], ['5', 'Clasificación y control de activos'], ['6', 'Seguridad del personal'], ['7', 'Seguridad física y ambiental'], ['8', 'Gestión de comunicaciones y operaciones'], ['9', 'Control de accesos'], ['10', 'Desarrollo y mantenimiento de sistemas']])}

      <h3>10.3.1: controles criptográficos</h3>
      ${table(['Uso', 'Algoritmo', 'Clave'], [['Cifrado simétrico', 'AES', '128, 192 o 256 bits'], ['Cifrado simétrico', '3DES', '168 bits'], ['Cifrado simétrico', 'IDEA', '128 bits'], ['Cifrado simétrico', 'RC4, RC2', '128 bits'], ['Firma digital y sellado de tiempo', 'RSA, DSA', '2048 bits'], ['Firma digital', 'ECDSA', '210 bits'], ['Certificados de sitio seguro y de usuario', 'RSA, DSA', '1024 bits'], ['Digesto seguro', 'SHA-1', '—']])}
      ${note('Estos valores son los del modelo de la ONTI de la época. Hoy RC4, SHA-1 y RSA de 1024 bits se consideran inseguros: si te lo preguntan, decí lo que dice la norma y aclaralo.', 'warn')}
      <h3>9.7.1: registros de auditoría</h3>
      <p>Deben incluir: (a) identificación del usuario; (b) fecha y hora de inicio y fin; (c) identidad o ubicación de la terminal; (d) intentos exitosos y fallidos de acceso al sistema; (e) intentos exitosos y fallidos de acceso a datos y recursos. Los registros se archivan en un equipo <strong>diferente</strong> al que los genera, para que un intruso no pueda borrar sus huellas.</p>
      <h3>8.3.1: controles contra software malicioso</h3>
      <p>Prohibir el software no autorizado; instalar y actualizar el antivirus; mantener los sistemas al día con los parches; revisar los archivos de origen incierto antes de ejecutarlos; y concientizar sobre los <strong>hoax</strong> (falsos virus).</p>
      ${note('Para implementar una medida de seguridad: se parte del análisis de riesgo, se define en la política, se asigna un responsable, se documenta el procedimiento, se capacita, se implementa y se verifica (vuelta al PDCA).', 'exam')}`,
    quiz: [
      { q: '¿Qué capa es la base del modelo de seguridad informática de la cátedra?', o: ['Políticas', 'Tecnología', 'Personas', 'Estándares'], a: 0, e: 'De abajo hacia arriba: políticas, cultura, estándares, tecnología, personas y procedimientos.' },
      { q: '¿En qué norma se basa el modelo de política de seguridad de la ONTI?', o: ['ISO/IRAM 17799', 'ISO 9001', 'COBIT 5', 'NIST SP 800-30'], a: 0, e: 'Derivada de la BS 7799.' },
      { q: '¿Por qué los registros de auditoría deben guardarse en un equipo distinto del que los genera?', o: ['Para que un intruso que comprometa el equipo no pueda borrar sus rastros', 'Porque ocupan mucho espacio', 'Porque así lo exige el antivirus', 'Para que los usuarios los puedan consultar'], a: 0, e: 'Si el log vive en la máquina atacada, el atacante lo edita.' },
      { q: 'Que la seguridad “está resistida por factores sociales” significa que…', o: ['las personas tienden a rechazar los controles que les complican el trabajo', 'la sociedad no considera delito el acceso indebido', 'las redes sociales son la mayor amenaza', 'solo se aplica en empresas grandes'], a: 0, e: 'Es uno de los siete principios: por eso la capa de cultura del modelo.' },
      { q: '¿Qué es COBIT?', o: ['Un modelo genérico de procesos de TI que vincula gobierno, procesos y controles', 'Un algoritmo de cifrado simétrico', 'La oficina argentina de tecnologías de información', 'Un antivirus corporativo'], a: 0, e: 'Lo publica ISACA.' },
      { q: 'Las políticas de seguridad son, según la cátedra…', o: ['códigos de conducta para el uso adecuado de los recursos informáticos', 'programas que bloquean el acceso no autorizado', 'contratos con los proveedores de software', 'leyes nacionales sobre delitos informáticos'], a: 0, e: 'Definen lo no permitido, los pasos ante incidentes y responsabilidades y derechos.' },
    ],
  },
  {
    id: 'delito-informatico',
    module: 'm3',
    title: 'Fraude y delito informático',
    keywords: 'delito informático convenio ciberdelincuencia Budapest Consejo de Europa Parker objeto entorno instrumento manipulación datos entrada programas salida caballo de troya técnica del salchichón falsificaciones sabotaje código malicioso reproducción no autorizada software propiedad intelectual hacker cracker hacking ético pen test Ley 26.388',
    tldr: 'Un delito informático ataca la <strong>confidencialidad, integridad y disponibilidad</strong> de sistemas, redes y datos (Convenio de Ciberdelincuencia del Consejo de Europa). Es difícil de demostrar, se comete en segundos y evoluciona sin parar. Según Parker, la computadora es <strong>objeto, entorno o instrumento</strong> del delito. Los fraudes típicos manipulan <mark>los datos de entrada, los programas o los datos de salida</mark>. El hacker busca conocer; el cracker, dañar; el hacking ético busca vulnerabilidades para reportarlas.',
    goals: ['Definir delito informático y sus características.', 'Explicar los tres roles de la computadora según Parker.', 'Clasificar los fraudes por manipulación, las falsificaciones, el sabotaje y la reproducción no autorizada.', 'Diferenciar hacker, cracker y hacking ético.'],
    body: `
      <h2>Definición y características</h2>
      ${def('Delito informático', 'Actos dirigidos contra la confidencialidad, la integridad y la disponibilidad de los sistemas, redes y datos informáticos, así como el abuso de ellos.', 'Convenio sobre la Ciberdelincuencia del Consejo de Europa (Budapest, 2001)')}
      <p>Características: son <strong>difíciles de demostrar</strong> (las pruebas son complejas), se cometen en <strong>segundos</strong> y sin presencia física, y <strong>proliferan y evolucionan</strong> constantemente.</p>
      ${note('En Argentina, la <strong>Ley 26.388</strong> (2008) incorporó los delitos informáticos al Código Penal (acceso indebido, daño informático, violación de correo electrónico, entre otros), y el país adhirió al Convenio de Budapest en 2017 (Ley 27.411).', 'tip')}

      <h2>Los roles de la computadora (Parker)</h2>
      ${table(['Rol', 'Ejemplo'], [['<strong>Objeto</strong> de la agresión', 'Robo de componentes, daño físico al hardware.'], ['<strong>Generador de un entorno único</strong>', 'Crea condiciones para formas delictivas que antes no existían.'], ['<strong>Instrumento</strong>', 'Se usa para intimidar, confundir o defraudar a las víctimas.']])}

      <h2>Tipos de fraude informático</h2>
      <h3>Por manipulación de computadoras</h3>
      ${terms([
        ['Manipulación de datos de entrada', 'El más <strong>común</strong> y fácil de cometer: no requiere conocimientos técnicos. También se llama <strong>sustracción de datos</strong>.'],
        ['Manipulación de programas', 'Difícil de detectar; requiere conocimientos técnicos. Su método principal es el <strong>caballo de Troya</strong>: instrucciones ocultas que hacen algo no autorizado junto con la función normal.'],
        ['Manipulación de datos de salida', 'Fraudes en cajeros automáticos con instrucciones falsas; equipos que codifican información falsa en bandas magnéticas.'],
        ['Técnica del salchichón', '“Rodajas muy finas”, casi imperceptibles, de muchas transacciones financieras que se transfieren a otra cuenta.'],
      ])}
      <h3>Falsificaciones, sabotaje y copia ilegal</h3>
      ${terms([
        ['Falsificación como objeto', 'Se alteran datos almacenados en el sistema.'],
        ['Falsificación como instrumento', 'Se usan equipos (fotocopiadoras láser computarizadas) para crear documentos falsos de alta calidad.'],
        ['Sabotaje informático', 'Borrar, suprimir o modificar sin autorización datos o funciones para obstaculizar el sistema. Incluye virus, gusanos y troyanos: el <strong>código malicioso</strong>.'],
        ['Reproducción no autorizada de software', 'Afecta la propiedad intelectual; está tipificada como delito en varias jurisdicciones y tiene un tráfico transnacional por las redes.'],
      ])}
      ${lab(0)}

      <h2>Hackers, crackers y hacking ético</h2>
      ${table(['Actor', 'Qué busca'], [
        ['<strong>Hacker</strong>', 'Conocer los sistemas. El término nace en el MIT en los años 60 para gente obsesionada con las computadoras; no es sinónimo de delincuente.'],
        ['<strong>Cracker</strong>', '<em>Crack</em> = romper. Piratea software, rompe protecciones y destruye sistemas, sin ideología. Todo cracker fue antes un buen hacker, pero no al revés.'],
        ['<strong>Hacking ético</strong>', 'Aplicar las técnicas de intrusión para <strong>encontrar vulnerabilidades y reportarlas</strong> sin causar daño, con autorización: las pruebas de penetración o <em>pen tests</em>. El objetivo es corregir antes de que alguien las explote.'],
      ])}
      ${note('La diferencia clave para el examen: <strong>el cracker busca dañar; el hacker busca conocer</strong>. El hacking ético se hace siempre con autorización escrita del dueño del sistema.', 'exam')}`,
    labs: [{
      type: 'clasificar', title: 'Clasificá cada fraude',
      categorias: ['Manipulación de datos de entrada', 'Manipulación de programas', 'Manipulación de datos de salida', 'Técnica del salchichón', 'Sabotaje informático'],
      items: [
        { t: 'Un cajero de la empresa carga facturas de un proveedor inexistente.', c: 0, e: 'No hace falta saber programar: se alteran los datos que entran.' },
        { t: 'El programador agrega al sistema de sueldos una rutina que le paga horas extra que no trabajó.', c: 1, e: 'Instrucciones ocultas junto con la función normal: caballo de Troya.' },
        { t: 'Se instala en un cajero automático un dispositivo que codifica tarjetas falsas.', c: 2, e: 'Fraude sobre la salida del sistema.' },
        { t: 'El sistema de intereses redondea siempre para abajo y acumula los décimos de centavo en una cuenta propia.', c: 3, e: 'Rodajas muy finas de miles de transacciones.' },
        { t: 'Un ex empleado deja un programa que borra la base de clientes el día que se lo da de baja.', c: 4, e: 'Bomba lógica con fines de sabotaje.' },
      ],
    }],
    quiz: [
      { q: '¿Cuál es el fraude informático más común y fácil de cometer?', o: ['La manipulación de los datos de entrada', 'La manipulación de programas', 'La técnica del salchichón', 'La falsificación con fotocopiadoras láser'], a: 0, e: 'No requiere conocimientos técnicos: se lo llama también sustracción de datos.' },
      { q: 'Según Parker, una computadora usada para intimidar o defraudar a la víctima cumple el rol de…', o: ['instrumento', 'objeto de la agresión', 'generador de un entorno único', 'evidencia'], a: 0, e: 'Si la roban o la rompen, es objeto.' },
      { q: '¿Cuál es el método principal de la manipulación de programas?', o: ['El caballo de Troya', 'El phishing', 'La fuerza bruta', 'El basureo'], a: 0, e: 'Código oculto que ejecuta funciones no autorizadas en paralelo a las normales.' },
      { q: 'Una prueba de penetración autorizada que termina en un informe de vulnerabilidades es…', o: ['hacking ético', 'cracking', 'sabotaje informático', 'reproducción no autorizada'], a: 0, e: 'Se encuentran las fallas para corregirlas antes de que se exploten.' },
      { q: '¿Qué característica hace difícil perseguir un delito informático?', o: ['Es difícil de demostrar y puede cometerse en segundos sin presencia física', 'Siempre deja huellas físicas', 'Solo lo cometen empleados internos', 'Está permitido en la mayoría de los países'], a: 0, e: 'Además prolifera y evoluciona constantemente.' },
      { q: 'El sabotaje informático engloba…', o: ['virus, gusanos y troyanos: el código malicioso', 'solo el daño físico al hardware', 'la copia ilegal de software', 'el robo de notebooks'], a: 0, e: 'Borrar, suprimir o modificar datos o funciones sin autorización para obstaculizar el sistema.' },
    ],
  },
];
