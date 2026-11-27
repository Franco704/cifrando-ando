/* Capítulo 7, segunda parte: informática forense y evidencia digital. Apuntes de Daniel Escalante. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'forensia-y-locard',
    module: 'm11',
    title: 'Informática forense y el principio de Locard',
    keywords: 'informática forense computación forense FBI método científico computer forensics network forensics digital forensics objetivos compensación persecución prevención usos prosecución criminal litigación civil seguros corporativos Locard intercambio cada contacto deja un rastro transferencia directa indirecta evidencia transitoria patrón condicional transferida',
    tldr: 'La <strong>informática forense</strong> es, según el FBI, la ciencia de <mark>adquirir, preservar, obtener y presentar</mark> datos procesados electrónicamente. Tiene tres ramas (computación, redes y digital) y tres objetivos: compensar los daños, perseguir a los criminales y prevenir casos similares. Su fundamento es el <strong>principio de Locard</strong>: <em>cada contacto deja un rastro</em>.',
    goals: ['Definir informática forense y sus ramas.', 'Enumerar sus objetivos y usos.', 'Enunciar el principio de Locard y los tipos de transferencia y de evidencia.'],
    body: `
      <h2>Definición</h2>
      ${def('Informática forense', 'La ciencia de adquirir, preservar, obtener y presentar datos que han sido procesados electrónicamente y guardados en un medio computacional.', 'FBI')}
      <p>Es una disciplina auxiliar de la justicia que aplica el <strong>método científico</strong> a la recolección, análisis y validación de la evidencia digital. Se apoya en la física, la electricidad y el magnetismo: los fenómenos que permiten guardar, leer y recuperar información aun cuando se la creía borrada.</p>
      ${table(['Rama', 'Qué hace'], [['<strong>Computación forense</strong>', 'Descubre e interpreta la información de los medios informáticos para establecer hechos y formular hipótesis del caso.'], ['<strong>Forensia en redes</strong>', 'Captura, guarda y analiza los eventos de una red para encontrar el origen de un ataque; exige entender protocolos e infraestructura.'], ['<strong>Forensia digital</strong>', 'Aplica la criminalística tradicional a los medios informáticos para apoyar a la justicia.']])}

      <h2>Objetivos y usos</h2>
      ${flow('<strong>Compensar</strong> los daños causados por criminales o intrusos.', '<strong>Perseguir y procesar</strong> judicialmente a los criminales.', '<strong>Crear y aplicar medidas</strong> para prevenir casos similares.')}
      ${terms([['Prosecución criminal', 'Homicidios, fraude financiero, narcotráfico, evasión, pornografía infantil.'], ['Litigación civil', 'Fraude, discriminación, acoso, divorcios.'], ['Seguros', 'Evidencia para evaluar reclamos.'], ['Temas corporativos', 'Acoso, robo, espionaje industrial, apropiación de información confidencial.'], ['Mantenimiento de la ley', 'Búsquedas iniciales para órdenes judiciales.']])}

      <h2>El principio de intercambio de Locard</h2>
      ${note('<strong>“Cada contacto deja un rastro.”</strong> Todo intruso que entra a un sistema deja rastros y se lleva información. Esto permite relacionar la escena (el sistema), la víctima, la evidencia y el sospechoso.', 'exam')}
      ${terms([['Transferencia directa', 'De la fuente directamente a otra persona u objeto.'], ['Transferencia indirecta', 'A un lugar intermedio y de ahí a otro.']])}
      ${table(['Tipo de evidencia', 'Qué es', 'En un sistema'], [['Transitoria', 'Temporal por naturaleza.', 'Procesos en memoria, conexiones abiertas.'], ['De curso o patrón', 'Producida por contacto.', 'Secuencias de comandos, patrones de acceso.'], ['Condicional', 'Causada por una acción o evento.', 'Un archivo creado al ejecutar algo.'], ['Transferida', 'Producida por contacto entre personas, objetos o sistemas.', 'Un registro en el log del servidor de la víctima con la IP del atacante.']])}`,
    quiz: [
      { q: 'Según el FBI, la informática forense es la ciencia de…', o: ['adquirir, preservar, obtener y presentar datos procesados electrónicamente', 'hackear sistemas con autorización', 'cifrar la evidencia', 'auditar los controles internos'], a: 0, e: 'Aplica el método científico a la evidencia digital.' },
      { q: '¿Qué rama analiza los eventos de una red para encontrar el origen de un ataque?', o: ['La forensia en redes', 'La computación forense', 'La forensia digital', 'La auditoría de comunicaciones'], a: 0, e: 'Network forensics.' },
      { q: 'El principio de Locard dice que…', o: ['cada contacto deja un rastro', 'toda evidencia digital es inalterable', 'el sospechoso siempre es interno', 'la evidencia se destruye al copiarla'], a: 0, e: 'El intruso deja rastros y se lleva información.' },
      { q: 'Los procesos que están en memoria en el momento del incidente son evidencia…', o: ['transitoria', 'condicional', 'transferida', 'de patrón'], a: 0, e: 'Desaparecen al apagar el equipo: hay que capturarlos primero.' },
      { q: '¿Cuál NO es un objetivo de la informática forense?', o: ['Reemplazar al sistema judicial', 'Compensar los daños', 'Perseguir a los criminales', 'Prevenir casos similares'], a: 0, e: 'Es una disciplina auxiliar de la justicia.' },
    ],
  },
  {
    id: 'evidencia-digital',
    module: 'm11',
    title: 'Evidencia digital y buenas prácticas',
    keywords: 'evidencia digital duplicada exacta fácil de comparar difícil de eliminar copias frágil checksum MD5 SHA1 generada por computador almacenada híbrida admisibilidad autenticidad confiabilidad suficiencia completitud apego a las leyes manipulación medios estériles original cadena de custodia RFC 3227 orden de volatilidad IOCE DoJ ISFS Hong Kong ACPO Reino Unido Australia ciclo de administración',
    tldr: 'La <strong>evidencia digital</strong> es todo dato que prueba que se cometió un delito o lo vincula con su víctima y su autor. Se puede <strong>duplicar exactamente</strong> (se trabaja sobre copias), es difícil de eliminar pero <strong>frágil</strong>: las copias se verifican con <mark>hash</mark>. Para que el juez la admita tiene que ser <strong>auténtica, confiable, suficiente y conforme a la ley</strong>. Se manipula con medios estériles y sin alterar nunca el original. Las guías (RFC 3227, IOCE, DoJ, ACPO, Australia) ordenan el proceso.',
    goals: ['Definir evidencia digital y sus características.', 'Clasificar la evidencia en generada, almacenada e híbrida.', 'Enunciar los cuatro criterios de admisibilidad.', 'Describir la manipulación correcta de la evidencia y el uso del hash.', 'Nombrar las guías de buenas prácticas y el ciclo de la guía australiana.'],
    body: `
      <h2>Qué es y cómo se comporta</h2>
      ${def('Evidencia digital', 'Todo dato que puede establecer que se cometió un crimen o proporcionar un vínculo entre un crimen, su víctima y su autor.')}
      ${terms([['Se duplica exactamente', 'Se trabaja sobre copias, para no dañar el original.'], ['Es fácil de comparar', 'Con el original, para detectar alteraciones.'], ['Es muy difícil de eliminar', 'Archivos borrados y discos formateados se pueden recuperar.'], ['Hay copias en otros sitios', 'Cuando el criminal intenta destruirla, suele quedar en logs, backups y registros de red.'], ['Es frágil y alterable', 'Por eso las copias se verifican con <strong>checksums o hash</strong> (MD5, SHA-1; hoy, SHA-256).']])}
      ${lab(0)}

      <h2>Clasificación</h2>
      ${table(['Categoría', 'Qué es', 'Qué hay que probar'], [['<strong>Generada por computador</strong>', 'Logs y registros de eventos que las personas no pueden alterar.', 'Que el sistema funcionaba correctamente.'], ['<strong>Almacenada en computador</strong>', 'Generada por personas (un documento de texto).', 'La identidad de quien la generó.'], ['<strong>Híbrida</strong>', 'Combina las dos.', 'Ambos requisitos.']])}

      <h2>Admisibilidad</h2>
      ${flow('<strong>Autenticidad</strong>: se generó en el lugar de los hechos y los medios originales no se modificaron.', '<strong>Confiabilidad</strong>: viene de fuentes creíbles y verificables; el sistema que la generó funcionaba bien.', '<strong>Suficiencia o completitud</strong>: está completa, gracias a mecanismos de integridad, sincronización y centralización.', '<strong>Apego a las leyes</strong>: cumple los códigos de procedimiento del país.')}

      <h2>Manipulación</h2>
      ${flow('Usar <strong>medios forenses estériles</strong> para las copias.', '<strong>Nunca alterar el medio original</strong> durante la recolección.', 'Que solo accedan profesionales forenses.', 'Marcar, controlar y preservar las copias.', 'Quien tiene la evidencia en su poder responde por todo lo que se haga con ella: es la <strong>cadena de custodia</strong>.')}
      ${note('En la práctica: se calcula el hash del original al incautarlo, se hace la copia bit a bit, se calcula el hash de la copia y se deja constancia de ambos en el acta. Si coinciden, la copia es idéntica; si alguien la toca, deja de coincidir.', 'exam')}

      <h2>Guías de buenas prácticas</h2>
      ${table(['Guía', 'Organismo', 'Enfoque'], [['<strong>RFC 3227</strong>', 'Network Working Group (IETF)', 'Recolección y archivo de evidencia ante intrusiones'], ['<strong>IOCE</strong>', 'International Organization on Computer Evidence', 'Estándares y principios de calidad de todo el proceso'], ['<strong>DoJ 1</strong>', 'Departamento de Justicia de EE. UU.', 'Identificación y recolección en la escena electrónica'], ['<strong>DoJ 2</strong>', 'Departamento de Justicia de EE. UU.', 'Examen forense de la evidencia digital'], ['<strong>Hong Kong</strong>', 'ISFS', 'De la escena a la corte'], ['<strong>Reino Unido</strong>', 'ACPO (policía)', 'Evidencia basada en computadoras para la policía'], ['<strong>Australia</strong>', 'Standards Australia', 'Ciclo completo de administración de la evidencia']])}
      <p>La RFC 3227 pide recolectar <strong>de lo más volátil a lo menos volátil</strong>: registros y caché; tabla de ruteo, caché ARP, procesos y memoria; archivos temporales; disco; registros remotos; configuración física y topología; y medios de archivo.</p>
      ${flow('Diseño de la evidencia', 'Producción', 'Recolección', 'Análisis', 'Reporte y presentación', 'Determinación de la relevancia')}
      <p class="muted-s">El ciclo de administración de la evidencia de la guía australiana.</p>`,
    labs: [{ type: 'evidencia', title: 'Verificar la copia de una evidencia', intro: 'El perito calcula el hash del original y el de su copia de trabajo. Cambiá un carácter de la copia, como si alguien la hubiera tocado.' }],
    quiz: [
      { q: '¿Por qué se trabaja siempre sobre copias de la evidencia digital?', o: ['Porque se puede duplicar exactamente y así no se daña el original', 'Porque el original es ilegible', 'Porque la ley prohíbe ver el original', 'Porque las copias pesan menos'], a: 0, e: 'Y se comprueba con hash que la copia sea idéntica.' },
      { q: 'Un log del servidor que ninguna persona puede alterar es evidencia…', o: ['generada por computador', 'almacenada en computador', 'híbrida', 'transitoria'], a: 0, e: 'Hay que probar que el sistema funcionaba bien.' },
      { q: '¿Qué criterio de admisibilidad exige que los medios originales no hayan sido modificados?', o: ['Autenticidad', 'Confiabilidad', 'Suficiencia', 'Apego a las leyes'], a: 0, e: 'Que se generó en los hechos y no se tocó.' },
      { q: 'Para verificar que la copia de un disco es idéntica al original se usa…', o: ['un hash del original y otro de la copia', 'un antivirus', 'la firma del juez', 'una UPS'], a: 0, e: 'Si los resúmenes coinciden, la copia es idéntica.' },
      { q: 'Según la RFC 3227, ¿qué se recolecta primero?', o: ['Lo más volátil: registros, caché y memoria', 'El disco rígido', 'Los backups en cinta', 'La topología de la red'], a: 0, e: 'Lo volátil se pierde al apagar el equipo.' },
      { q: '¿Qué guía describe el ciclo completo de administración de la evidencia, del diseño a la relevancia?', o: ['La de Australia', 'La RFC 3227', 'La ACPO', 'La DoJ 1'], a: 0, e: 'Diseño, producción, recolección, análisis, reporte y relevancia.' },
    ],
  },
];
