/* Capítulo 3, segunda parte: plan de respaldo y recuperación, almacenamiento y protección eléctrica. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'respaldos',
    module: 'm5',
    title: 'Plan de respaldo y recuperación',
    keywords: 'respaldo backup copia imagen de volumen volumen soporte total completa incremental diferencial in-file delta estrategia plan pilares archivos a respaldar programar recursos método recuperación abuela madre hija registración doble sincronización una vía dos vías espejo sincrónico asincrónico 3-2-1 simulacros',
    tldr: 'El respaldo es la medida con <mark>el mayor índice de recuperación</mark> frente a cualquier contingencia. Hay copias <strong>total</strong> (todo, siempre), <strong>incremental</strong> (lo cambiado desde el último respaldo) y <strong>diferencial</strong> (lo cambiado desde el último total). El plan tiene cinco pilares: qué respaldar, cuándo, con qué recursos, con qué método y cómo recuperar. La rotación <strong>abuela, madre, hija</strong> conserva generaciones; la regla <strong>3-2-1</strong> resume una buena política.',
    goals: ['Definir copia, imagen de volumen, volumen y soporte.', 'Comparar copia total, incremental y diferencial en espacio y en restauración.', 'Enumerar los cinco pilares del plan de respaldo.', 'Explicar la rotación abuela, madre, hija y la regla 3-2-1.'],
    body: `
      <h2>Conceptos</h2>
      ${terms([
        ['Respaldo', 'Copia de la información que la organización genera, usa y actualiza, para poder recuperarla ante incidentes.'],
        ['Copia de seguridad', 'El contenido del archivo <strong>más sus atributos</strong>: nombre, tipo, tamaño, fechas de creación y modificación, autor, ubicación (path) y permisos de acceso.'],
        ['Imagen de volumen', 'Clonación física: copia la ubicación exacta de los datos en los clusters. Reconstruye el disco tal como era, sin que el sistema operativo tenga que reubicar los archivos: la recuperación es más rápida.'],
        ['Volumen', 'Espacio que el sistema operativo reconoce como una unidad de almacenamiento: un disco puede ser un volumen o dos (con dos particiones), y dos discos en RAID pueden ser un solo volumen.'],
        ['Soporte', 'Medio físico o lógico donde se guarda la copia: discos, cintas, ópticos, memorias flash.'],
      ])}

      <h2>Tipos de copia</h2>
      ${table(['Tipo', 'Qué copia', 'A favor', 'En contra'], [
        ['<strong>Total</strong> (completa)', 'Todo el área, en cada ejecución.', 'Restauración simple, con una sola copia.', 'Máximo espacio, tiempo y recursos.'],
        ['<strong>Incremental</strong>', 'Lo modificado desde el <strong>último respaldo</strong> (total o incremental).', 'Mínimo espacio y tiempo de copia.', 'Restaurar exige la total <strong>y todas</strong> las incrementales; depende de que ninguna falle.'],
        ['<strong>Diferencial</strong>', 'Lo modificado desde el <strong>último respaldo total</strong>.', 'Se restaura con la total y el <strong>último</strong> diferencial.', 'El diferencial crece cada día.'],
        ['<strong>In-file delta</strong>', 'Solo los bloques que cambiaron dentro de cada archivo.', 'Optimiza espacio y velocidad.', 'Más complejo de gestionar.'],
      ])}
      ${lab(0)}
      ${note('La confusión clásica del parcial: <strong>incremental</strong> cuenta desde el último respaldo de cualquier tipo; <strong>diferencial</strong>, siempre desde la última total.', 'exam')}
      <p>Configuraciones habituales: total diario; total semanal + diferencial diario; total semanal + incremental diario. Se elige equilibrando tiempo de copia, espacio, velocidad de recuperación y criticidad de los datos.</p>

      <h2>Los cinco pilares del plan de respaldo</h2>
      ${flow(
        '<strong>Determinar los archivos a respaldar</strong>, clasificados y priorizados: copia del sistema operativo (servidores, clientes, parches), de la configuración (hardware, controladores, comunicaciones), de seguridad (niveles, perfiles de grupo y de usuario, recursos), de aplicaciones (archivos maestros, programas) y de <strong>archivos de datos</strong>, que son los que más cambian y piden mayor frecuencia.',
        '<strong>Programar los respaldos</strong>: frecuencia de cada conjunto, método de actualización y cantidad de copias simultáneas, para dimensionar el almacenamiento.',
        '<strong>Asignar los recursos</strong>: la tecnología de soporte según la criticidad (magnético u óptico, fijo o removible, interfaz, conexión directa o en red).',
        '<strong>Elegir el método</strong>: comandos del sistema operativo (<code>copy</code>, <code>xcopy</code>, <code>tar</code>, <code>cp</code>), software integrado al sistema operativo, aplicaciones del hardware de respaldo o software específico (por ejemplo, BrightStor ARCserve, con agentes, disaster recovery y rotación de cintas). También designar al personal autorizado y acondicionar los lugares donde se guardan las copias.',
        '<strong>Preparar el programa de recuperación</strong>: alternativas ante pérdida de hardware (equipo duplicado, alquiler), prioridades de restauración y cómo convocar al personal autorizado. Con <strong>simulacros de restauración</strong> periódicos: un backup que nunca se probó restaurar no es un backup.')}

      <h2>Técnicas de respaldo</h2>
      ${terms([
        ['Abuela, madre, hija', 'Se conservan tres generaciones: la <strong>hija</strong> es la copia más reciente, la <strong>madre</strong> la intermedia y la <strong>abuela</strong> la más antigua, guardada fuera del sitio principal o enviada por FTP cifrado. Con la versión previa del archivo maestro más las transacciones se reconstruye el archivo corriente; útil en procesamiento por lotes y archivos secuenciales.'],
        ['Registración doble', 'El proceso escribe a la vez en una base principal y en una duplicada (procesador principal y secundario).'],
        ['Sincronización', 'Mantiene versiones idénticas en varias ubicaciones: <strong>de una vía</strong> (de la fuente al destino) o <strong>de dos vías</strong> (ambas se actualizan mutuamente).'],
        ['Espejo', 'Servidores idénticos con la misma capacidad. <strong>Sincrónico</strong>: casi en tiempo real, entre sitios cercanos. <strong>Asincrónico</strong>: programado, entre sitios distantes.'],
      ])}
      ${def('Regla 3-2-1', 'Tres copias de los datos, en dos tipos de soporte distintos, y una de ellas fuera del sitio físico.', 'Buena práctica que propuso el grupo de Daniel Escalante en el TP 2')}`,
    labs: [{ type: 'respaldos', title: 'Una semana de copias', intro: 'Elegí la estrategia y el día de la falla: la guía marca qué copias hay que leer para restaurar.' }],
    quiz: [
      { q: 'La copia incremental respalda lo modificado desde…', o: ['el último respaldo, sea total o incremental', 'el último respaldo total', 'el primer día del mes', 'la instalación del sistema'], a: 0, e: 'La diferencial cuenta desde el último total.' },
      { q: 'Hay una total el lunes y diferenciales diarios. El disco falla el viernes a la noche. ¿Qué copias se restauran?', o: ['La total del lunes y el diferencial del viernes', 'La total del lunes y los diferenciales de martes a viernes', 'Solo el diferencial del viernes', 'Solo la total del lunes'], a: 0, e: 'El último diferencial ya contiene todo lo cambiado desde la total.' },
      { q: '¿Qué ventaja tiene una imagen de volumen sobre una copia de archivos?', o: ['Reconstruye el disco exactamente, sin que el sistema operativo reubique los archivos', 'Ocupa menos espacio', 'Solo copia los archivos modificados', 'No necesita soporte físico'], a: 0, e: 'Copia los clusters tal como están: la recuperación es más rápida.' },
      { q: 'En la rotación abuela, madre, hija, ¿cuál se guarda fuera del sitio principal?', o: ['La abuela, la más antigua', 'La hija, la más reciente', 'La madre', 'Ninguna'], a: 0, e: 'La hija es la más reciente y la madre la intermedia.' },
      { q: '¿Qué archivos piden mayor frecuencia de respaldo?', o: ['Los archivos de datos', 'Los del sistema operativo', 'Los de configuración del hardware', 'Los programas'], a: 0, e: 'Son los que más cambian.' },
      { q: 'La regla 3-2-1 dice…', o: ['tres copias, en dos soportes distintos, una fuera del sitio', 'tres discos, dos de paridad, uno de reserva', 'tres backups por día, dos por semana, uno por mes', 'tres totales, dos incrementales y un diferencial'], a: 0, e: 'Resume redundancia, diversidad de soporte y protección ante un desastre local.' },
    ],
  },
  {
    id: 'almacenamiento',
    module: 'm5',
    title: 'Tecnologías y estrategias de almacenamiento',
    keywords: 'magnética óptica histéresis láser cinta DLT CD DVD DAS NAS SAN DS desconectado nube Fibre Channel CIFS NFS desestructurado completa incremental espejo diferencial protección continua de datos CDP sintética checksum hash compresión deduplicación cifrado cadena de confianza RAID 0 1 3 5 10 50',
    tldr: 'La tecnología <strong>magnética</strong> es barata y de gran capacidad pero sensible a temperatura, golpes y campos; la <strong>óptica</strong> es más fiable e inmune a los campos, pero más lenta. El almacenamiento remoto va de <mark>DAS (conectado al servidor) a NAS (archivos por la red) y SAN (bloques en una red dedicada)</mark>, más el almacenamiento desconectado y la nube. <strong>RAID</strong> mejora la disponibilidad, pero <strong>no reemplaza al backup</strong>.',
    goals: ['Comparar tecnología magnética y óptica.', 'Diferenciar DAS, NAS, SAN, DS y nube.', 'Describir los modelos de almacén de datos, incluida la protección continua.', 'Calcular capacidad y tolerancia de RAID 0, 1, 5 y 10.'],
    body: `
      <h2>Magnética contra óptica</h2>
      ${table(['', 'Magnética', 'Óptica (láser)'], [
        ['Cómo graba', 'La histéresis magnética orienta partículas.', 'Un láser lee y escribe huecos microscópicos en plástico.'],
        ['Fortalezas', 'Precio por MB muy bajo, alta capacidad.', 'Alta fiabilidad; inmune a campos magnéticos; resiste humedad y calor.'],
        ['Vulnerabilidades', 'Temperatura, humedad, golpes y campos magnéticos.', 'Menor velocidad; polvo y rayones.'],
      ])}
      <p>La <strong>cinta magnética</strong> fue el soporte más idóneo para respaldos por su bajo costo y gran capacidad; su límite es la velocidad, porque el acceso es secuencial.</p>

      <h2>Almacenamiento local y remoto</h2>
      ${table(['Sistema', 'Qué es', 'Cómo se accede'], [
        ['<strong>DAS</strong> (Direct Attached Storage)', 'Dispositivo conectado físicamente al servidor, como un disco convencional.', 'Local, punto a punto. Rápido y simple, pero depende del equipo.'],
        ['<strong>NAS</strong> (Network Attached Storage)', 'Un equipo con inteligencia propia que comparte <strong>archivos</strong> por la red local.', 'Protocolos de archivos <strong>CIFS/SMB o NFS</strong>. Más barato que SAN; ideal para compartir.'],
        ['<strong>SAN</strong> (Storage Area Network)', 'Una red especializada que conecta muchos servidores con muchos dispositivos; el servidor ve <strong>bloques</strong>.', '<strong>Fibre Channel</strong> o Gigabit Ethernet, separada del tráfico de usuarios. Alto rendimiento, cientos de TB, cara.'],
        ['<strong>DS</strong> (Disconnected Storage)', 'Soportes físicamente desconectados del sistema.', 'Aislados: no los alcanza una falla ni un ataque en línea.'],
        ['<strong>Nube</strong>', 'Centros de datos externos.', 'Por Internet: acceso remoto, escalable, sin depender del servidor local.'],
      ])}
      ${note('El almacenamiento desconectado es la defensa definitiva contra el ransomware: lo que no está conectado no se puede cifrar.', 'tip')}

      <h2>Modelos de almacén de datos</h2>
      ${terms([
        ['Desestructurado', 'Mínima organización (una pila de CD). Pocas garantías de recuperación.'],
        ['Completa + incremental', 'Una total inicial y después incrementales. Hay que gestionar series largas de copias.'],
        ['Espejo + diferencial', 'Un espejo con el estado actual y el historial de diferenciales; solo pide una completa inicial.'],
        ['Protección continua de datos (CDP)', 'Registra <strong>cada cambio</strong> automáticamente: minimiza la pérdida ante un desastre.'],
        ['Sintética', 'Arma una nueva imagen completa a partir de la total y las incrementales anteriores, sin cargar al servidor de origen. Útil en SAN.'],
      ])}

      <h2>Aspectos de diseño</h2>
      ${terms([
        ['Horarios', 'Ventanas de ejecución programadas.'],
        ['Autenticación', 'Que nadie use el esquema de backup para actividades no autorizadas.'],
        ['Cadena de confianza', 'Los soportes portátiles los maneja personal de confianza.'],
        ['Verificación', '<strong>Checksums y hashes</strong> para comprobar la integridad sin comparar con el original.'],
        ['Manipulación de datos', 'Compresión, redundancia, deduplicación y <strong>cifrado</strong> (mitiga el robo de soportes, pero consume CPU y empeora la compresión).'],
      ])}

      <h2>RAID</h2>
      <p>Los arreglos redundantes de discos independientes mejoran disponibilidad, tolerancia a fallos y rendimiento:</p>
      ${table(['Nivel', 'Cómo funciona', 'Tolera'], [
        ['RAID 0', 'Distribuye los datos entre discos (striping): más velocidad.', 'Nada'],
        ['RAID 1', 'Espejo: cada dato en dos discos.', 'Un disco'],
        ['RAID 3', 'Disco dedicado con información de recuperación.', 'Un disco'],
        ['RAID 5', 'Paridad distribuida entre todos los discos.', 'Un disco'],
        ['RAID 10 y 50', 'Combinaciones (espejos distribuidos, RAID 5 distribuidos).', 'Uno por grupo'],
      ])}
      ${lab(0)}
      ${note('<strong>RAID no reemplaza el backup.</strong> Extiende el tiempo entre fallas, pero un borrado, un ransomware o un incendio afectan a todos los discos a la vez.', 'exam')}`,
    labs: [{ type: 'raid', title: 'Capacidad y tolerancia de un arreglo RAID' }],
    quiz: [
      { q: '¿Qué diferencia a una SAN de una NAS?', o: ['La SAN es una red dedicada donde el servidor ve bloques; la NAS comparte archivos por la red común', 'La NAS es más cara que la SAN', 'La SAN se conecta por USB', 'La NAS solo funciona en la nube'], a: 0, e: 'SAN: Fibre Channel, bloques, cara. NAS: CIFS/NFS, archivos, más barata.' },
      { q: 'Los protocolos CIFS y NFS se asocian a…', o: ['NAS', 'SAN', 'DAS', 'RAID'], a: 0, e: 'Son protocolos de sistema de archivos en red.' },
      { q: '¿Qué modelo de almacén registra cada cambio y minimiza la pérdida de información?', o: ['La protección continua de datos', 'El desestructurado', 'La completa más incremental', 'La sintética'], a: 0, e: 'CDP: cada modificación queda registrada.' },
      { q: 'Un arreglo RAID 5 de 4 discos de 2 TB tiene una capacidad útil de…', o: ['6 TB', '8 TB', '4 TB', '2 TB'], a: 0, e: '(n − 1) × tamaño = 3 × 2 TB; un disco equivale a la paridad.' },
      { q: '¿Por qué RAID no reemplaza al backup?', o: ['Porque un borrado o un ransomware se replican en todos los discos', 'Porque RAID solo sirve para velocidad', 'Porque RAID 1 no tolera fallas', 'Porque los discos RAID no se pueden cifrar'], a: 0, e: 'Protege contra la falla de un disco, no contra errores lógicos ni desastres.' },
      { q: 'Una ventaja de la tecnología óptica sobre la magnética es…', o: ['su inmunidad a los campos magnéticos', 'su mayor velocidad', 'su menor costo por MB', 'su mayor capacidad'], a: 0, e: 'Es más fiable ante campos, humedad y calor, pero más lenta.' },
    ],
  },
  {
    id: 'energia-electrica',
    module: 'm5',
    title: 'Protección en instalaciones eléctricas',
    keywords: 'suministro eléctrico cortes bajas altas tensión picos ruido transitorios frecuencia distorsión armónica puesta a tierra IRAM disyuntor llave térmica filtro de línea estabilizador UPS stand by offline interactiva online doble conversión inversor IBM 120 problemas',
    tldr: 'Un estudio de IBM mostró que una computadora enfrenta <strong>más de 120 problemas de energía por mes</strong>, del bloqueo del teclado a la pérdida de datos y la quema de plaquetas. Las protecciones son la <strong>puesta a tierra real</strong>, el <strong>disyuntor</strong>, el <strong>filtro de línea</strong> y la <strong>UPS</strong>, que va de la <mark>offline o stand by</mark> (conmuta a batería ante un corte) a la <strong>interactiva</strong> (agrega regulación) y la <strong>on-line de doble conversión</strong> (aísla por completo de la red).',
    goals: ['Enumerar los problemas del suministro eléctrico.', 'Explicar la función de la puesta a tierra, el disyuntor y el filtro de línea.', 'Comparar UPS offline, interactiva y on-line de doble conversión.'],
    body: `
      <h2>Los problemas de la energía</h2>
      <p>Cortes, bajas y altas de tensión, picos, ruido eléctrico, transitorios, variaciones de frecuencia y distorsión armónica. Sus efectos van desde el bloqueo del teclado hasta la pérdida de datos, la corrupción de archivos y la quema de plaquetas.</p>
      <h2>Medidas de protección</h2>
      ${terms([
        ['Puesta a tierra real', 'El tercer conector del tomacorriente va a una barra de cobre enterrada (norma IRAM): las descargas se derivan a tierra y no a la persona ni al equipo.'],
        ['Disyuntor y llaves térmicas', 'Cortan ante fugas o sobrecargas: reducen el riesgo de electrocución e incendio.'],
        ['Filtro de línea', 'Amortigua las fluctuaciones de tensión y el ruido.'],
        ['UPS', 'Uninterruptible Power System: suministra energía <strong>acondicionada</strong> (filtrada, sin transitorios) e ininterrumpida.'],
      ])}
      ${note('El <strong>servicio técnico</strong> que viene a revisar la instalación también es un punto vulnerable: es una puerta clásica de ingeniería social. Se verifica su identidad y se lo acompaña.', 'warn')}
      <h2>Tipos de UPS</h2>
      ${table(['Tipo', 'Cómo funciona', 'Protege contra'], [
        ['<strong>Offline o stand by</strong>', 'La carga se alimenta de la red; ante un corte, conmuta al inversor con baterías. Onda senoidal simulada; filtro y estabilizador incorporados.', 'Cortes: evita pérdida y corrupción de datos y daño en el hardware. Es la más económica.'],
        ['<strong>Interactiva</strong>', 'Como la offline, más regulación de tensión.', 'Además, bajas y altas de tensión: evita fallas prematuras del hardware y bloqueos.'],
        ['<strong>On-line de doble conversión</strong>', 'La energía pasa siempre por rectificador → baterías → inversor (PWM, IGBT): los equipos quedan aislados de la red.', '<strong>Los nueve problemas</strong>: apagones, oscilaciones, picos, sobrevoltaje, bajo voltaje, ruido, variaciones de frecuencia, transitorios de conmutación y distorsión armónica.'],
      ])}
      ${lab(0)}`,
    labs: [{
      type: 'clasificar', title: '¿Qué protección eléctrica elegirías?',
      categorias: ['Puesta a tierra', 'Filtro de línea', 'UPS offline', 'UPS on-line de doble conversión'],
      items: [
        { t: 'Un técnico recibe una descarga al tocar el gabinete de una PC.', c: 0, e: 'La puesta a tierra deriva la descarga.' },
        { t: 'Una PC de oficina pierde el trabajo cuando se corta la luz unos segundos.', c: 2, e: 'Alcanza con conmutar a batería ante el corte: la opción más económica.' },
        { t: 'El servidor de la base de datos del hospital tiene que estar protegido contra cualquier problema de energía.', c: 3, e: 'Equipo crítico: aislarlo por completo de la red.' },
        { t: 'Un monitor parpadea cuando arranca la heladera industrial de al lado.', c: 1, e: 'Ruido y fluctuaciones: filtro de línea.' },
        { t: 'Un laboratorio con equipos de medición sensibles a la distorsión armónica.', c: 3, e: 'Solo la doble conversión entrega una onda limpia.' },
      ],
    }],
    quiz: [
      { q: '¿Qué tipo de UPS aísla por completo a los equipos de la red eléctrica?', o: ['La on-line de doble conversión', 'La offline', 'La interactiva', 'Ninguna: todas conmutan'], a: 0, e: 'La energía pasa siempre por el rectificador y el inversor.' },
      { q: '¿Qué agrega una UPS interactiva respecto de la offline?', o: ['Regulación de tensión', 'Doble conversión', 'Puesta a tierra', 'Más autonomía de batería'], a: 0, e: 'Corrige bajas y altas de tensión sin pasar a batería.' },
      { q: 'Según el estudio de IBM, una computadora promedio enfrenta por mes…', o: ['más de 120 problemas de energía', 'alrededor de 5 cortes', 'un pico de tensión', 'ningún problema si tiene filtro'], a: 0, e: 'La mayoría son invisibles para el usuario (ruido, transitorios).' },
      { q: 'La puesta a tierra sirve para…', o: ['derivar las descargas a tierra en lugar de hacia la persona o el equipo', 'mantener la energía durante un corte', 'filtrar el ruido de la línea', 'aumentar la tensión'], a: 0, e: 'Tercer conector a una barra de cobre enterrada, según la norma IRAM.' },
    ],
  },
];
