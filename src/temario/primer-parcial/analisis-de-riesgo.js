/* Unidad 2 (Capítulo 1, segunda parte): análisis de riesgo. Resumen de Juana Vicente, apuntes de Daniel Escalante y TP 1 y 2. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'analisis-de-riesgo',
    module: 'm2',
    title: 'Análisis de riesgo, R = P × C y PPPI',
    keywords: 'riesgo análisis valoración qué proteger de qué grado disuadir prevenir detectar recuperar corregir R=PxC probabilidad costo pérdida anual PPPI pérdida potencial por incidencia factor crítico de éxito gestión de riesgo contramedidas valor intrínseco costos derivados evaluación de costos eslabón más débil',
    tldr: 'El análisis de riesgo responde tres preguntas: <strong>qué</strong> proteger, <strong>de qué</strong> y <strong>en qué grado</strong>. El control cumple cuatro funciones: <strong>disuadir, prevenir, detectar y recuperar y corregir</strong>. El riesgo se cuantifica con <mark>R = P × C</mark> (pérdidas por año) y, para comparar contingencias, con la <strong>PPPI</strong> = factor de riesgo × pérdida potencial / 1.000. Regla de oro: proteger un bien tiene que costar <strong>menos</strong> que su valor, y atacarlo, <strong>más</strong>.',
    goals: ['Enunciar las tres preguntas del análisis de riesgo y las cuatro funciones del control.', 'Calcular el riesgo anual y la PPPI, y ordenar una tabla de riesgos.', 'Diferenciar análisis de riesgo y valoración de riesgo.', 'Aplicar las reglas de evaluación de riesgos y de costos.'],
    body: `
      <h2>Tres preguntas</h2>
      <p>En un sistema informático los riesgos son muchos y variados. Analizarlos permite conocerlos, estimar su probabilidad y cuantificarlos para decidir con fundamento y eliminar la incertidumbre:</p>
      ${flow('<strong>¿Qué se necesita proteger?</strong> Una lista minuciosa del sistema y sus interrelaciones, con foco en los datos críticos.', '<strong>¿De qué debo protegerlo?</strong> Las amenazas y contingencias.', '<strong>¿En qué grado?</strong> Cuánto invertir según lo que vale y lo que se arriesga.')}
      <p>Un sistema informático está formado por personas, computadoras, papeles, medios de almacenamiento, el entorno y sus interacciones: todo eso entra en el análisis. El objetivo del control y la seguridad es mantener la <strong>autenticidad, integridad, operatividad y confidencialidad</strong> frente a las contingencias.</p>

      <h2>Las cuatro funciones del control</h2>
      ${table(['Función', 'En qué consiste'], [
        ['<strong>1. Disuadir</strong>', 'Impedir errores, abusos, siniestros y violaciones antes de que entren al sistema, con medidas que inspiren respeto (temor) para que el atacante desista.'],
        ['<strong>2. Prevenir</strong>', 'Actuar junto con el ingreso de los datos: rechazar los inválidos, obligar a corregirlos o avisar al administrador. Es la función más clásica.'],
        ['<strong>3. Detectar</strong>', 'Advertir los errores ocurridos e informar la falla. Se combina con la prevención.'],
        ['<strong>4. Recuperar y corregir</strong>', 'Que el sistema recupere rápido su capacidad de procesamiento, incluso en emergencias (plan de desastre).'],
      ])}
      ${note('Las cuatro funciones siguen un orden temporal: antes del intento (disuadir), en la entrada (prevenir), después del hecho (detectar) y para volver a funcionar (recuperar).', 'tip')}

      <h2>Cuantificar: R = P × C</h2>
      ${def('Riesgo', 'R = P × C, donde P es la probabilidad (veces por año que ocurre una exposición) y C es el costo o pérdida atribuido a esa exposición. R queda expresado en pérdidas por año.')}
      <p>Si un incendio tiene una probabilidad de 0,02 por año y destruiría $5.000.000 en equipos y datos, el riesgo es 0,02 × 5.000.000 = <strong>$100.000 por año</strong>: no conviene gastar más que eso por año en protección contra incendio.</p>
      <p>Para que el análisis funcione hace falta un <strong>factor crítico de éxito</strong>: el apoyo y el compromiso de la cabeza estratégica de la organización. Y hay que elegir el tipo de costo más conveniente para cada exposición: costo del material, costo de reparar el activo (daños menos el seguro), etcétera.</p>

      <h2>La Pérdida Potencial Por Incidencia</h2>
      <p>La <strong>PPPI</strong> es el índice que usan los TP: relaciona la pérdida económica estimada de una contingencia con su probabilidad de ocurrencia, para comparar contingencias distintas e identificar la más significativa.</p>
      ${def('P.P.P.I.', '(factor de riesgo × pérdida potencial) / 1.000', 'Cartilla de trabajos prácticos 2023')}
      <p>Se calcula para cada riesgo y la tabla se ordena <strong>de mayor a menor</strong>: arriba quedan los que hay que atender primero.</p>
      ${lab(0)}

      <h2>Análisis contra valoración</h2>
      ${table(['', 'Valoración de riesgo', 'Análisis de riesgo'], [
        ['Objetivo', 'Identificar las exposiciones y cuantificar su valor.', 'Lo anterior, más un <strong>ranking por prioridad</strong>.'],
        ['Para qué sirve', 'Saber cuánto se puede perder.', 'Base para el <strong>análisis de costo eficaz</strong>: decidir qué medidas convienen según su costo.'],
      ])}
      <p>Las exposiciones marcan puntos de riesgo para los datos y, con eso, los <strong>puntos de control</strong>.</p>

      <h2>Gestión de riesgo y contramedidas</h2>
      <p>El análisis es parte de un proceso más amplio, la <strong>gestión de riesgo</strong>, con tres elementos:</p>
      ${terms([['Análisis de riesgo', 'Investigar las amenazas potenciales y cuantificar su impacto.'], ['Diseño de contramedidas', 'Elaborar alternativas que satisfagan los requerimientos de seguridad.'], ['Implementación y monitorización', 'Poner en marcha el sistema de seguridad y controlar de forma continua que funcione.']])}
      <p>Las contramedidas buscan <strong>minimizar la probabilidad</strong> de una intrusión, <strong>detectarla</strong> lo antes posible e <strong>identificar</strong> la información atacada y la necesaria para recuperarse. Pueden ser costosas o incómodas: se eligen según el nivel de riesgo y el tipo de amenaza.</p>

      <h2>Evaluar riesgos y costos</h2>
      ${note('<p><strong>El costo de proteger un bien debe ser menor que su valor. El costo de atacarlo debe ser mayor que su valor.</strong></p><p>Si protegerlo cuesta más de lo que vale, conviene reemplazarlo; si atacarlo cuesta más de lo que vale, al atacante no le conviene.</p>', 'exam')}
      <p>Para eso se estima el <strong>valor intrínseco</strong> del bien (hardware, software, datos, patentes, esfuerzo invertido) y los <strong>costos derivados de su pérdida</strong> (sustitución, reproducción, impacto legal, datos personales comprometidos). La evaluación de costos sigue reglas de sentido común:</p>
      ${flow('La seguridad debe cubrir <strong>todos</strong> los métodos de ataque posibles.', 'La seguridad máxima es la del <strong>elemento más débil</strong> del sistema.', 'La solución de seguridad es un sistema complejo.', 'Se evalúan las medidas individuales y también cómo interactúan.')}
      <p>Toda medida se contrasta con el costo de intentar romperla, sin sobreestimar costos.</p>`,
    labs: [{ type: 'pppi', title: 'Tabla de PPPI de los TP 1 y 2', intro: 'Cargá la tabla de cualquiera de los dos TP, cambiá un factor o una pérdida y mirá cómo se reordena la prioridad.' }],
    exercises: [
      { title: 'Riesgo anual de un servidor', level: 1, prompt: '<p>El servidor de facturación se cae, en promedio, 4 veces por año por fallas de energía. Cada caída cuesta $35.000 entre ventas perdidas y horas extra. Una UPS on-line cuesta $90.000 y dura 5 años. ¿Conviene comprarla?</p>', solution: '<p>R = P × C = 4 × $35.000 = <strong>$140.000 por año</strong>. La UPS cuesta $90.000 / 5 = $18.000 por año. Como proteger cuesta mucho menos de lo que se pierde, <strong>conviene</strong>: se cumple la regla de que el costo de proteger sea menor que el valor protegido.</p>' },
      { title: 'Elegir entre dos riesgos', level: 2, prompt: '<p>Con la fórmula de la cátedra, compará: (a) robo de notebooks, factor 4, pérdida $12.000; (b) incendio del centro de cómputos, factor 1, pérdida $45.000. ¿Cuál se atiende primero? ¿Qué limitación tiene la PPPI para decidir sobre el incendio?</p>', solution: '<p>PPPI(a) = 4 × 12.000 / 1.000 = <strong>48</strong>; PPPI(b) = 1 × 45.000 / 1.000 = <strong>45</strong>. Por el índice, primero el robo de notebooks.</p><p>Limitación: la PPPI promedia probabilidad e impacto, y un incendio poco probable pero catastrófico puede dejar a la organización sin operar. Por eso el análisis de riesgo también considera la criticidad (puede que el incendio pida un plan de contingencia aunque su índice sea menor).</p>' },
    ],
    quiz: [
      { q: 'En R = P × C, R se expresa en…', o: ['pérdidas por año', 'cantidad de incidentes', 'porcentaje de probabilidad', 'pesos por incidente'], a: 0, e: 'P es la cantidad de veces por año; por eso R queda en pérdidas anuales.' },
      { q: 'Un riesgo tiene factor 3 y pérdida potencial $40.000. ¿Cuál es su PPPI?', o: ['120', '12', '1.200', '13,3'], a: 0, e: '3 × 40.000 / 1.000 = 120.' },
      { q: 'Un cartel de “área monitoreada por cámaras” cumple la función de…', o: ['disuadir', 'prevenir', 'detectar', 'recuperar'], a: 0, e: 'Inspira respeto para que el intruso desista antes de intentar.' },
      { q: 'Rechazar un CUIT mal escrito en el momento de la carga es una función de…', o: ['prevenir', 'disuadir', 'detectar', 'corregir'], a: 0, e: 'Actúa junto con el ingreso de datos y rechaza los inválidos.' },
      { q: '¿Qué agrega el análisis de riesgo respecto de la valoración?', o: ['Un ranking de exposiciones por prioridad y la base para el análisis de costo eficaz', 'La identificación de las exposiciones', 'La cuantificación del valor de cada activo', 'La compra de los seguros'], a: 0, e: 'La valoración identifica y cuantifica; el análisis además prioriza y permite elegir medidas por costo.' },
      { q: 'Según las reglas de evaluación de costos, la seguridad máxima de un sistema es…', o: ['la de su elemento más débil', 'la del elemento más caro', 'el promedio de todos sus componentes', 'la del firewall perimetral'], a: 0, e: 'Una cadena es tan fuerte como su eslabón más débil.' },
      { q: 'Si proteger un equipo cuesta más que el equipo, lo razonable es…', o: ['reemplazarlo en caso de pérdida en lugar de protegerlo', 'protegerlo igual, porque la seguridad no tiene precio', 'duplicar la inversión en protección', 'no hacer nada ni reemplazarlo'], a: 0, e: 'El costo de proteger debe ser menor que el valor del bien.' },
    ],
  },
  {
    id: 'metodologias-y-medidas',
    module: 'm2',
    title: 'Metodologías de análisis y medidas de protección',
    keywords: 'MAGERIT CORAS NIST SP 800-30 OCTAVE submodelos elementos eventos procesos salvaguarda medidas disuasivas preventivas detectivas correctivas contramedidas',
    tldr: 'Hay metodologías formales para analizar riesgos: <strong>MAGERIT</strong> (española, con submodelos de elementos, eventos y procesos), <strong>CORAS</strong> (basada en UML), <strong>NIST SP 800-30</strong> (norteamericana) y <strong>OCTAVE</strong> (orientada a activos y amenazas operacionales). Las medidas de protección son <mark>disuasivas, preventivas, detectivas y correctivas</mark>, igual que las funciones del control.',
    goals: ['Caracterizar MAGERIT, CORAS, NIST SP 800-30 y OCTAVE.', 'Enumerar los submodelos de MAGERIT.', 'Clasificar una medida como disuasiva, preventiva, detectiva o correctiva.', 'Proponer contramedidas para un riesgo de la tabla de PPPI.'],
    body: `
      <h2>Metodologías de análisis de riesgo</h2>
      ${table(['Metodología', 'Origen y enfoque'], [
        ['<strong>MAGERIT</strong>', 'Española (Consejo Superior de Administración Electrónica). Divide los activos en grupos. Tres volúmenes: Método, Catálogo de elementos y Guía de técnicas.'],
        ['<strong>CORAS</strong>', 'Europea, basada en <strong>UML</strong> para modelar los riesgos.'],
        ['<strong>NIST SP 800-30</strong>', 'Estándar norteamericano del National Institute of Standards and Technology.'],
        ['<strong>OCTAVE</strong>', 'Orientada a los activos y a las amenazas operacionales de la organización.'],
      ])}
      <h3>Los submodelos de MAGERIT</h3>
      ${terms([
        ['Elementos', 'Activos, amenazas, vulnerabilidades, impacto, riesgo y salvaguarda.'],
        ['Eventos', 'Dinámico físico, dinámico organizativo y estático.'],
        ['Procesos', 'Análisis de riesgo → planificación → gestión → selección de salvaguardas.'],
      ])}
      ${note('Una <strong>salvaguarda</strong> es, en MAGERIT, lo que en la cátedra llamamos contramedida o medida de protección.', 'tip')}

      <h2>Medidas de protección</h2>
      ${table(['Tipo', 'Función', 'Ejemplos'], [
        ['<strong>Disuasivas</strong>', 'Desalentar los intentos de ataque.', 'Carteles, cámaras visibles, avisos legales en el login, sanciones publicadas.'],
        ['<strong>Preventivas</strong>', 'Evitar que el ataque ocurra.', 'Control de acceso, cifrado, validación de entradas, firewall.'],
        ['<strong>Detectivas</strong>', 'Identificar ataques en curso o ya producidos.', 'Logs, IDS, antivirus, verificadores de integridad, auditorías.'],
        ['<strong>Correctivas</strong>', 'Recuperar el sistema tras un incidente.', 'Backups y restauración, plan de contingencia, parches.'],
      ])}
      ${lab(0)}

      <h2>De la tabla de PPPI a las contramedidas</h2>
      <p>En los TP, después de ordenar la tabla, se propone para cada riesgo al menos una contramedida. Una buena respuesta combina tipos: por ejemplo, para <em>accesos no autorizados</em> (PPPI 150), autenticación de dos factores y control de accesos por roles (preventivas), registro y revisión de accesos (detectiva) y contraseñas seguras con bloqueo por intentos (preventiva).</p>
      ${note('En el examen, no alcanza con nombrar la medida: decí qué riesgo baja y si baja la <strong>probabilidad</strong> (preventiva, disuasiva) o el <strong>impacto</strong> (detectiva temprana, correctiva). Así se justifica con R = P × C.', 'exam')}`,
    labs: [{
      type: 'clasificar', title: 'Clasificá cada medida de protección',
      categorias: ['Disuasiva', 'Preventiva', 'Detectiva', 'Correctiva'],
      items: [
        { t: 'Un aviso en la pantalla de login: “El acceso no autorizado es delito (Ley 26.388)”.', c: 0, e: 'Desalienta el intento; no lo impide.' },
        { t: 'Autenticación de dos factores para entrar al sistema contable.', c: 1, e: 'Impide el acceso a quien solo tiene la contraseña.' },
        { t: 'Revisar semanalmente el registro de accesos fallidos.', c: 2, e: 'Identifica intentos que ya ocurrieron.' },
        { t: 'Restaurar la base desde la copia de anoche después de un ransomware.', c: 3, e: 'Recupera el sistema tras el incidente.' },
        { t: 'Un detector de humo en la sala de servidores.', c: 2, e: 'Detecta el incendio en curso (los rociadores serían correctivos).' },
        { t: 'Campos obligatorios y controles de formato en el formulario de carga.', c: 1, e: 'Evita que entren datos erróneos.' },
        { t: 'Aplicar el parche que corrige la vulnerabilidad explotada.', c: 3, e: 'Corrige después del incidente para volver a un estado seguro.' },
        { t: 'Guardias de seguridad visibles en la entrada del edificio.', c: 0, e: 'Su presencia desalienta; también previenen si controlan el acceso.' },
      ],
    }],
    quiz: [
      { q: '¿Qué metodología de análisis de riesgo usa UML para modelar los riesgos?', o: ['CORAS', 'MAGERIT', 'OCTAVE', 'NIST SP 800-30'], a: 0, e: 'CORAS se apoya en UML.' },
      { q: 'MAGERIT es una metodología…', o: ['española, con volúmenes de Método, Catálogo y Guía de técnicas', 'norteamericana del NIST', 'basada en UML', 'orientada solo a amenazas físicas'], a: 0, e: 'Es la metodología de la administración pública española.' },
      { q: '¿Cuál de estos es un submodelo de MAGERIT?', o: ['Elementos: activos, amenazas, vulnerabilidades, impacto, riesgo y salvaguarda', 'Capas: física, enlace y red', 'Fases: alfa y beta', 'Pilares: bóveda, sello y guardián'], a: 0, e: 'Los tres submodelos son elementos, eventos y procesos.' },
      { q: 'Un sistema de detección de intrusos (IDS) es una medida…', o: ['detectiva', 'disuasiva', 'preventiva', 'correctiva'], a: 0, e: 'Identifica ataques en curso; un firewall sería preventivo.' },
      { q: 'Una medida preventiva actúa principalmente sobre…', o: ['la probabilidad de que el incidente ocurra', 'el costo de recuperación después del incidente', 'la reputación de la organización', 'la cantidad de usuarios'], a: 0, e: 'Baja P en R = P × C; las correctivas bajan el impacto C.' },
    ],
  },
];
