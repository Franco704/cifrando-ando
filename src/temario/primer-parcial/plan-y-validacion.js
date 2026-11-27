/* Capítulo 3, primera parte: plan integral de protección, medidas de control y validación de datos. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'plan-integral-de-proteccion',
    module: 'm4',
    title: 'Plan integral de protección y medidas de control',
    keywords: 'plan integral de protección instancias prevención base análisis valoración acción implementación auditoría prueba de estrés simulacros recuperación medidas de protección seguridad control evitar fallos detectar notificar detectar corregir evaluación control de procedimientos',
    tldr: 'El <strong>plan integral de protección</strong> es el conjunto de medidas, defensas o salvaguardas para eliminar vulnerabilidades o reducir su impacto. Es cíclico y tiene <mark>tres instancias</mark>: análisis y valoración de riesgos, implementación de medidas con auditoría, y prueba de estrés (simulacros, pruebas de vulnerabilidad y plan de recuperación). Las medidas de <strong>control</strong> cuidan integridad y disponibilidad; las de <strong>seguridad</strong>, confidencialidad y autenticidad.',
    goals: ['Describir las tres instancias del plan integral y cómo se realimentan.', 'Diferenciar medidas de control y medidas de seguridad.', 'Comparar las tres estrategias de diseño de control.', 'Listar las preguntas para evaluar el control de procedimientos.'],
    body: `
      <h2>Qué es el plan</h2>
      ${def('Plan integral de protección informática', 'Serie de medidas, defensas o salvaguardas destinadas a eliminar las vulnerabilidades del sistema informático o a disminuir el impacto que puedan producir sobre él.')}
      <p>Es un <strong>proceso dinámico y cíclico</strong> de tres instancias sucesivas:</p>
      ${table(['Instancia', 'Nombre', 'Contenido'], [
        ['1', '<strong>Prevención base</strong> (análisis)', 'Puntos críticos, análisis y valoración de riesgos: detectar amenazas y vulnerabilidades y evaluar su impacto. <em>Siempre precede a cualquier implementación.</em>'],
        ['2', '<strong>Acción</strong> (implementación)', 'Implementar las medidas de protección y la auditoría informática.'],
        ['3', '<strong>Prueba de estrés</strong> (verificación y recuperación)', 'Simulacros, pruebas de vulnerabilidad y plan de recuperación de contingencias.'],
      ])}
      ${note('Si la instancia 3 encuentra <strong>fallos o debilidades</strong>, se vuelve a la 2. Si aparecen <strong>riesgos nuevos</strong>, se vuelve a la 1. Por eso es un ciclo y no una lista de tareas.', 'exam')}
      <p>Las medidas se organizan en capas concéntricas: <strong>medidas de protección ⊃ medidas de seguridad ⊃ medidas de control</strong>.</p>
      ${table(['', 'Medidas de control', 'Medidas de seguridad'], [
        ['Propiedades que cuidan', '<strong>Integridad y disponibilidad</strong>', '<strong>Confidencialidad y autenticidad</strong>'],
        ['Qué hacen', 'Detectan y notifican cuando las actividades no se realizan apropiadamente, sin interrumpir la operación.', 'Restringen los accesos no autorizados y protegen la información.'],
      ])}

      <h2>Qué es controlar</h2>
      <p><strong>Control</strong> es mantener las cosas en su sitio: el conjunto de mecanismos que aumentan la probabilidad de que las actividades se hagan bien y permiten detectar los desvíos. Hay tres estrategias para diseñarlo:</p>
      ${table(['Estrategia', 'Cómo', 'Costo'], [
        ['<strong>Evitar fallos</strong> (prevención absoluta)', 'Diseñar el sistema para que el error sea físicamente imposible.', 'Muy costoso y complejo.'],
        ['<strong>Detectar y notificar</strong> (alerta temprana)', 'Identificar las inexactitudes como excepciones y alertar al personal autorizado, sin interrumpir el resto del sistema.', 'Intermedio.'],
        ['<strong>Detectar y corregir</strong> (autonomía)', 'Algoritmos que corrigen automáticamente y registran el evento.', 'Requiere conocer bien el error.'],
      ])}

      <h2>Evaluar el control de procedimientos</h2>
      <p>El responsable de seguridad verifica la confiabilidad operativa preguntando:</p>
      ${flow('¿Se hacen todos los pasos del proceso?', '¿Se hacen en forma apropiada?', '¿Pueden hacerse pagos adicionales o no autorizados?', '¿Pueden presentarse actividades duplicadas?', '¿Se entera la gerencia de los eventos o pagos que no se hacen?', '¿Se verifica el contenido de las transacciones (datos y códigos correctos)?')}`,
    quiz: [
      { q: '¿Qué instancia del plan integral siempre precede a las demás?', o: ['La de prevención base: análisis y valoración de riesgos', 'La de acción', 'La prueba de estrés', 'La auditoría externa'], a: 0, e: 'No se implementa nada sin antes saber qué riesgos hay.' },
      { q: 'Si un simulacro detecta una debilidad en las medidas implementadas, el plan vuelve a…', o: ['la instancia 2 (acción)', 'la instancia 1 (análisis)', 'empezar desde cero', 'la auditoría externa'], a: 0, e: 'Fallos o debilidades llevan a la instancia 2; riesgos nuevos, a la 1.' },
      { q: 'Las medidas de control se relacionan con…', o: ['la integridad y la disponibilidad', 'la confidencialidad y la autenticidad', 'solo la confidencialidad', 'el costo de las medidas'], a: 0, e: 'Las de seguridad cuidan confidencialidad y autenticidad.' },
      { q: '¿Qué estrategia de control es la más costosa?', o: ['Evitar fallos (prevención absoluta)', 'Detectar y notificar', 'Detectar y corregir', 'Todas cuestan lo mismo'], a: 0, e: 'Hacer físicamente imposible el error requiere diseños complejos y caros.' },
      { q: 'Un sistema que marca una factura con importe raro como excepción y avisa al supervisor, sin frenar el resto de la facturación, aplica la estrategia de…', o: ['detectar y notificar', 'evitar fallos', 'detectar y corregir', 'disuadir'], a: 0, e: 'Alerta temprana sin interrumpir el sistema.' },
    ],
  },
  {
    id: 'validacion-de-datos',
    module: 'm4',
    title: 'Validación de datos y controles de salida',
    keywords: 'verificación validación alfa beta embudo filtros control de lote tamaño fijo conteo numeración total por lote prueba de secuencia completitud existencia límites rangos combinación procesamiento duplicado corrección automática dígito de verificación transcripción transposición autorización procesamiento IP MAC controles de salida reportes destrucción',
    tldr: 'El analista <strong>siempre debe suponer que habrá errores</strong>: corregir un dato después de guardarlo es mucho más difícil. La verificación (prueba <strong>alfa</strong>, ambiente controlado) busca errores estructurales; la validación (prueba <strong>beta</strong>, uso real), el comportamiento ante lo impredecible. Los datos pasan por un <mark>embudo de cuatro filtros</mark>: lote y transacción, datos de la transacción, modificación y corrección (con el <strong>dígito verificador</strong>) y autorización del procesamiento. A la salida, los reportes se controlan, clasifican y destruyen de forma segura.',
    goals: ['Diferenciar verificación y validación.', 'Describir los cuatro filtros del embudo de validación y las pruebas de cada uno.', 'Calcular un dígito verificador y explicar qué errores detecta.', 'Enumerar las actividades del control de salida.'],
    body: `
      <h2>Verificación y validación</h2>
      ${table(['', 'Verificación', 'Validación'], [
        ['Ambiente', 'Simulado, controlado', 'Real, sin simular'],
        ['Objetivo', 'Hallar errores estructurales', 'Evaluar el comportamiento ante variables impredecibles'],
        ['Fase', 'Prueba <strong>alfa</strong>', 'Prueba <strong>beta</strong>'],
        ['Condición', 'Se ejecuta aislado, antes de distribuir', 'Usuarios reales procesan transacciones'],
      ])}

      <h2>El embudo de validación</h2>
      <p>Las entradas se diseñan para reducir la posibilidad de errores. Cada transacción atraviesa filtros sucesivos: lo que rechaza uno ya no llega al siguiente.</p>
      <h3>Filtro 1: controles de lote y de transacción</h3>
      ${terms([
        ['Control de lote', 'En el procesamiento por lotes (las transacciones se acumulan y se procesan juntas) alguna puede perderse u olvidarse. Se controla con <strong>tamaño fijo</strong> del lote, <strong>conteo y numeración</strong> (número de serie para que no se omita un lote) y <strong>total por lote</strong>: la suma de un campo se calcula antes de enviar y se recalcula al recibir; si no coincide, se detiene el proceso.'],
        ['Prueba de secuencia', 'Códigos en los datos que verifican el orden y detectan faltantes.'],
        ['Prueba de completitud', 'Bloquea una operación hasta que se ingresa un código válido del paso anterior.'],
      ])}
      <h3>Filtro 2: verificación de los datos de la transacción</h3>
      <p>Aun una transacción válida puede traer datos absurdos.</p>
      ${terms([
        ['Prueba de existencia', 'Los campos esenciales no están vacíos. Para <em>borrar</em> un registro alcanza con la clave; para <em>crearlo</em>, se exigen todos los datos.'],
        ['Prueba de límites y rangos', 'El valor está entre el mínimo y el máximo aceptables.'],
        ['Prueba de combinación', 'El valor de un campo determina si los demás son correctos (validación cruzada).'],
        ['Procesamiento duplicado', 'Procesar los datos por dos vías lógicas distintas y comparar los resultados.'],
      ])}
      <h3>Filtro 3: modificación y corrección</h3>
      ${terms([
        ['Corrección automática', 'El programa detecta el error y lo corrige sin intervención, reduciendo rechazos y trabajo manual.'],
        ['Dígito de verificación', 'Se agrega al número un dígito calculado con un algoritmo. Si hay un error de <strong>transcripción</strong> (un dígito mal) o de <strong>transposición</strong> (dos dígitos cambiados de lugar), el dígito no coincide y la entrada se rechaza.'],
      ])}
      ${lab(1)}
      <h3>Filtro 4: autorización del procesamiento</h3>
      <p>En sistemas remotos es difícil saber quién está del otro lado. Se agregan capas: <strong>autenticación → autorización → validación → acceso al servidor seguro</strong>, con controles como la dirección IP o la dirección MAC del equipo, e identificación y distintos niveles de autorización para evitar accesos no autorizados, uso indebido o pérdida accidental de datos.</p>
      ${lab(0)}
      ${note('El pasaporte de la portada de esta guía tiene cinco dígitos de control en su zona de lectura mecánica, calculados con el algoritmo 7-3-1 de la ICAO. Es el mismo principio: un lector óptico que lee mal un carácter lo descubre solo.', 'tip')}

      <h2>Controles de salida</h2>
      <p>La salida es cómo el sistema presenta sus resultados. Hay que garantizar que esté <strong>autorizada, sea precisa y completa, llegue solo al personal autorizado, se archive bien y mantenga su confidencialidad</strong>:</p>
      ${flow('<strong>Inventario y distribución</strong> de reportes, solo al personal autorizado.', '<strong>Protección</strong> de los reportes confidenciales en áreas seguras y eliminación inmediata de los archivos temporales con información sensible.', '<strong>Control de calidad</strong>: un responsable analiza contenido, exactitud y calidad.', '<strong>Identificación y clasificación</strong>: encabezados, etiquetas y códigos de confidencialidad.', '<strong>Destrucción segura</strong> de los reportes sobrantes u obsoletos.', '<strong>Control de emisión</strong>: solo la cantidad necesaria, sin duplicaciones.')}`,
    labs: [
      { type: 'validacion', title: 'El embudo de validación con un movimiento bancario', intro: 'Probá un importe fuera de rango, una extracción grande por cajero o cambiá un dígito de la cuenta. Abajo, simulá un lote que llegó alterado.' },
      { type: 'digitos', title: 'Dígitos verificadores: CUIT y Luhn', intro: 'Calculá el dígito y después cambiá uno o invertí dos vecinos en el número recibido.' },
    ],
    exercises: [
      { title: 'Dígito verificador de un CUIT', level: 1, prompt: '<p>Calculá el dígito verificador del CUIT <code>20-34567890-?</code> con los pesos 5 4 3 2 7 6 5 4 3 2 y módulo 11.</p>', solution: '<p>Productos: 2·5 + 0·4 + 3·3 + 4·2 + 5·7 + 6·6 + 7·5 + 8·4 + 9·3 + 0·2 = 10 + 0 + 9 + 8 + 35 + 36 + 35 + 32 + 27 + 0 = <strong>192</strong>. 192 mod 11 = 5 (11 × 17 = 187). Dígito = 11 − 5 = <strong>6</strong>: el CUIT es 20-34567890-6. (Si diera 11, el dígito es 0; si diera 10, AFIP no asigna ese número y cambia el prefijo.)</p>' },
      { title: 'Diseñar las validaciones de un formulario', level: 2, prompt: '<p>Un formulario de alta de alumnos pide legajo, DNI, fecha de nacimiento, carrera y año de ingreso. Proponé al menos una prueba de existencia, una de rango, una de combinación y un dígito verificador.</p>', solution: '<ul><li><strong>Existencia</strong>: legajo, DNI, carrera y año son obligatorios para el alta (para una baja alcanza con el legajo).</li><li><strong>Límites y rangos</strong>: año de ingreso entre 1953 y el año actual; DNI de 7 u 8 dígitos.</li><li><strong>Combinación</strong>: la fecha de nacimiento tiene que dar al menos 16 años al año de ingreso; la carrera tiene que dictarse en la sede elegida.</li><li><strong>Dígito verificador</strong>: el legajo lleva un dígito de control (por ejemplo, módulo 11), que detecta transcripciones y transposiciones al tipearlo.</li></ul>' },
    ],
    quiz: [
      { q: 'La prueba beta corresponde a…', o: ['la validación: usuarios reales en un ambiente no simulado', 'la verificación en un ambiente controlado', 'la prueba de existencia', 'el control de lote'], a: 0, e: 'Alfa es verificación (simulado); beta es validación (real).' },
      { q: 'Se calcula la suma de los importes de un lote antes de enviarlo y se recalcula al recibirlo. Es…', o: ['un control de total por lote', 'una prueba de combinación', 'un procesamiento duplicado', 'un dígito verificador'], a: 0, e: 'Si no coincide, se detiene el proceso.' },
      { q: 'Rechazar una extracción por cajero de $200.000 porque el máximo por cajero es $100.000, aunque el máximo general sea $500.000, es una prueba de…', o: ['combinación', 'límites y rangos', 'existencia', 'secuencia'], a: 0, e: 'El valor de un campo (canal) determina si otro (importe) es correcto.' },
      { q: '¿Qué errores detecta un dígito de verificación?', o: ['De transcripción y de transposición', 'Solo los campos vacíos', 'Los accesos no autorizados', 'Los importes fuera de rango'], a: 0, e: 'Un dígito mal tipeado o dos dígitos invertidos hacen que no coincida.' },
      { q: 'Para borrar un registro, la prueba de existencia exige…', o: ['solo la clave', 'todos los datos del registro', 'la autorización del auditor', 'un dígito verificador'], a: 0, e: 'Para crearlo se exigen todos los datos esenciales.' },
      { q: '¿Cuál es una actividad del control de salida?', o: ['Destruir de forma segura los reportes obsoletos', 'Validar el rango de los importes', 'Calcular el dígito verificador', 'Hacer la prueba alfa'], a: 0, e: 'También inventario, distribución, calidad, clasificación y control de emisión.' },
      { q: 'Procesar los datos por dos caminos lógicos distintos y comparar resultados es…', o: ['procesamiento duplicado', 'registración doble', 'corrección automática', 'control de secuencia'], a: 0, e: 'Garantiza exactitud. La registración doble es un método de respaldo (escribir en dos bases).' },
    ],
  },
];
