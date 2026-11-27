/* Capítulo 7, primera parte: auditoría de los sistemas de información. Apuntes de Daniel Escalante, documento de auditorías y TP 9. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'auditoria-y-planeacion',
    module: 'm10',
    title: 'Qué es auditar y cómo se planea',
    keywords: 'auditoría de sistemas de información definición objetivo planeación investigación preliminar administración sistemas hechos no opiniones causas razones estados de la información personal participante multidisciplinario pasos riesgos globales programa evidencia informe seguimiento interna externa objetividad alcance informe final control de integridad validación de errores',
    tldr: 'La <strong>auditoría de sistemas</strong> revisa y evalúa los controles, sistemas y procedimientos de informática, los equipos y la organización que procesa la información, para un uso <strong>más eficiente y seguro</strong>. Se planea con una <strong>investigación preliminar</strong> que estudia <mark>hechos y no opiniones, causas y no efectos, razones y no excusas</mark>. Sigue seis pasos, de los riesgos globales al seguimiento. La <strong>interna</strong> es periódica y menos objetiva; la <strong>externa</strong>, puntual y más objetiva. Sin un <strong>alcance</strong> definido, la auditoría fracasa.',
    goals: ['Definir auditoría de sistemas y su objetivo.', 'Describir la investigación preliminar, sus criterios y los estados de la información.', 'Enumerar los seis pasos de una auditoría.', 'Comparar auditoría interna y externa y dar razones para contratar una externa.', 'Explicar qué es el alcance y por qué debe figurar en el informe.'],
    body: `
      <h2>Definición</h2>
      ${def('Auditoría de sistemas de información', 'Revisión y evaluación de los controles, sistemas y procedimientos de informática; de los equipos de cómputo, su utilización, eficiencia y seguridad; y de la organización que participa en el procesamiento de la información.')}
      <p><strong>Objetivo:</strong> una utilización más eficiente y segura de la información, que sirva para tomar buenas decisiones. Evalúa <strong>todo</strong>: informática, organización de los centros de información, hardware y software, e incluye los procedimientos no automáticos relacionados.</p>

      <h2>La planeación</h2>
      <p>Parte de dos grandes objetivos: <strong>evaluar los sistemas y procedimientos</strong> y <strong>evaluar los equipos de cómputo</strong>. Empieza con una <strong>investigación preliminar</strong>: el estado general del área, su lugar en la organización, si existe la información pedida y cuándo se actualizó.</p>
      ${terms([['Administración', 'Por observación, entrevistas y documentos: objetivos de corto y largo plazo, recursos, contratos, configuración de los equipos, planes de expansión, políticas de operación.'], ['Sistemas', 'Los instalados y en instalación: manuales de formas y procedimientos, diagramas de entrada, salida y archivos, fechas de instalación, proyectos nuevos.']])}
      <h3>Criterios para analizar la información</h3>
      ${flow('Estudiar <strong>hechos</strong>, no opiniones.', 'Investigar las <strong>causas</strong>, no los efectos.', 'Atender <strong>razones</strong>, no excusas.', 'No confiar en la memoria: <strong>preguntar</strong> constantemente.', 'Criticar <strong>objetivamente</strong> todos los informes y datos.')}
      <h3>Estados de la información relevada</h3>
      ${table(['Situación', 'Qué hace el auditor'], [['No se tiene y no se necesita', 'Evaluar la causa'], ['No se tiene, pero se necesita', 'Recomendar que se elabore'], ['Se tiene, pero no se usa', 'Analizar por qué no se usa'], ['Se tiene, pero está incompleta o desactualizada', 'Recomendar actualizarla'], ['Se tiene, completa y actualizada', 'Situación ideal']])}
      <h3>El equipo</h3>
      <p><strong>Multidisciplinario</strong>, con apoyo de la alta dirección, personal asignado por la organización con nivel para coordinar, representantes de los usuarios y colaboradores con experiencia técnica, en operación y análisis, y conocimiento de los sistemas principales.</p>

      <h2>Los seis pasos</h2>
      ${flow('Evaluar los <strong>riesgos globales</strong>.', 'Desarrollar un <strong>programa de auditoría</strong> con objetivos de control y procedimientos.', '<strong>Reunir evidencia</strong> de campo.', 'Evaluar <strong>fortalezas y debilidades</strong> de los controles existentes.', 'Preparar un <strong>informe</strong> objetivo para la gerencia.', 'Hacer <strong>revisiones de seguimiento</strong> de las acciones correctivas.')}

      <h2>Interna y externa</h2>
      ${table(['', 'Interna', 'Externa'], [['La hace', 'Personal de la empresa', 'Personas ajenas a la empresa, contratadas'], ['Objetividad', 'Menor, por proximidad', 'Mayor, por distanciamiento'], ['Frecuencia', 'Periódica, en el plan anual', 'Puntual, ante necesidades específicas']])}
      <p>Razones para contratar una externa aunque haya interna: materias de gran especialización; contrastar los informes internos; protegerse ante futuras auditorías externas; tener una mirada de afuera. Y la auditoría debe estar <strong>exenta de contenido político</strong> ajeno a la estrategia de la empresa.</p>

      <h2>El alcance</h2>
      <p>Define con precisión el entorno y los límites de la auditoría, y figura explícitamente en el <strong>informe final</strong>: hasta dónde se llegó y qué materias se omitieron. Incluye controles como el de <strong>integridad de registros</strong> (que las aplicaciones que comparten registros los tengan integrados) y el de <strong>validación de errores</strong> (que la detección y corrección funcione).</p>
      ${note('<strong>La indefinición del alcance compromete el éxito de la auditoría.</strong>', 'exam')}`,
    quiz: [
      { q: '¿Cuál es el objetivo de la auditoría de sistemas?', o: ['Una utilización más eficiente y segura de la información para tomar decisiones', 'Encontrar culpables de los errores', 'Reemplazar al área de sistemas', 'Certificar las normas ISO'], a: 0, e: 'Evalúa controles, equipos y organización.' },
      { q: '¿Qué criterio NO corresponde al análisis de la información en la investigación preliminar?', o: ['Atender las excusas del auditado', 'Estudiar hechos, no opiniones', 'Investigar causas, no efectos', 'Preguntar constantemente'], a: 0, e: 'Se atienden razones, no excusas.' },
      { q: 'Si la información existe pero no se usa, el auditor debe…', o: ['analizar por qué no se usa', 'recomendar que se elabore', 'recomendar actualizarla', 'considerarlo una situación ideal'], a: 0, e: 'Cada estado tiene su acción.' },
      { q: '¿Cuál es el quinto de los seis pasos de una auditoría?', o: ['Preparar el informe para la gerencia', 'Reunir evidencia de campo', 'Evaluar los riesgos globales', 'Hacer el seguimiento'], a: 0, e: 'Riesgos, programa, evidencia, fortalezas y debilidades, informe, seguimiento.' },
      { q: 'La auditoría externa se caracteriza por…', o: ['mayor objetividad, por el distanciamiento', 'ser siempre gratuita', 'hacerse con personal propio', 'ser parte del plan anual'], a: 0, e: 'La interna es periódica y menos objetiva.' },
      { q: '¿Qué pasa si no se define el alcance de la auditoría?', o: ['Se compromete el éxito de la auditoría', 'Se audita todo automáticamente', 'Se reduce el costo', 'No tiene consecuencias'], a: 0, e: 'El informe final debe decir hasta dónde se llegó y qué se omitió.' },
    ],
  },
  {
    id: 'areas-de-auditoria',
    module: 'm10',
    title: 'Áreas de la auditoría informática',
    keywords: 'áreas generales interna dirección usuario seguridad áreas específicas explotación desarrollo sistemas comunicaciones operatividad controles técnicos generales específicos gestión informática planificación producción soporte batch tiempo real online desarrollo de proyectos UAT sign off tunning optimización bases de datos topología seguridad física lógica sistema integral matrices de riesgo',
    tldr: 'Hay <strong>áreas generales</strong> (interna, dirección, usuario, seguridad) y <strong>específicas</strong> (explotación, desarrollo, sistemas, comunicaciones y seguridad). El objetivo fundamental es la <mark>operatividad</mark>: se audita con los sistemas funcionando. Se audita la explotación (la producción diaria), el desarrollo (con el UAT y el sign off), los sistemas (tunning y optimización), las comunicaciones (topología actualizada) y la seguridad física y lógica, con <strong>matrices de riesgo</strong> amenaza × impacto.',
    goals: ['Enumerar las áreas generales y específicas.', 'Explicar por qué la operatividad es el objetivo fundamental y sus controles.', 'Describir qué se audita en explotación, desarrollo, sistemas y comunicaciones.', 'Diferenciar seguridad física y lógica y armar una matriz de riesgo.'],
    body: `
      <h2>Áreas</h2>
      ${table(['Área general', 'Qué mira'], [['Interna', 'Las actividades cotidianas del departamento de informática.'], ['Dirección', 'Las relaciones entre informática y sus usuarios externos.'], ['Usuario', 'La perspectiva del usuario final.'], ['Seguridad', 'La seguridad física y lógica.']])}
      <p>Las áreas específicas son <strong>explotación, desarrollo de proyectos, sistemas, comunicaciones y seguridad</strong>; cada una puede auditarse desde los cuatro criterios generales.</p>

      <h2>La operatividad</h2>
      <p>Es el objetivo fundamental: que la organización y las máquinas funcionen, al menos mínimamente. <strong>No se puede detener el sistema para auditarlo</strong>: se audita en marcha.</p>
      ${terms([['Controles técnicos generales', 'Que el sistema operativo, el software de base y el hardware funcionen juntos; críticos con equipos distribuidos geográficamente.'], ['Controles técnicos específicos', 'Parámetros concretos (espacio en disco, períodos de retención): un valor mal puesto tira una aplicación en plena operación.'], ['Controles de gestión informática', 'Las normas del área y su coherencia con la empresa, en este orden: normas generales de la instalación, procedimientos generales y procedimientos específicos.']])}

      <h2>Explotación</h2>
      <p>Produce los resultados (listados, archivos, órdenes automáticas) y se divide en planificación, producción y soporte técnico. Se audita el control de entrada de datos, la recepción de aplicaciones desde Desarrollo, el centro de control y seguimiento de trabajos, la operación de las salas (turnos, manuales, formación) y el centro de control de red.</p>
      ${terms([['Batch', 'Junta los datos durante el día y los procesa en bloque a la noche (reportes).'], ['Tiempo real (online)', 'Procesa y responde en el momento.']])}

      <h2>Desarrollo de proyectos</h2>
      <p>Toda aplicación pasa por prerrequisitos, análisis funcional, diseño, análisis orgánico (programación), pruebas y entrega a explotación. Se revisan las metodologías (modularidad, mantenimiento), el control interno de cada fase (con <strong>datos de prueba, nunca reales</strong>), la satisfacción de los usuarios (una aplicación correcta que no les sirve fracasó) y que el programa en producción sea <strong>exactamente</strong> el que se desarrolló (librerías de acceso restringido).</p>
      ${note('<strong>UAT</strong> (User Acceptance Test): el usuario final prueba como si fuera producción, se corrigen los errores y firma el <strong>sign off</strong> de aprobación. Auditoría verifica que el UAT sea correcto y completo.', 'exam')}

      <h2>Sistemas y comunicaciones</h2>
      ${terms([['Sistemas operativos y software básico', 'Actualizados, sin incompatibilidades; el software interno no agrede al sistema ni tiene alternativas más baratas.'], ['Tunning', 'Técnicas de observación y medida del comportamiento de los subsistemas, ante sospechas de deterioro o periódicamente (por ejemplo, cada 6 meses).'], ['Optimización', 'Acciones permanentes que surgen del tunning.'], ['Bases de datos', 'Integridad, consistencia, sin redundancia, y sistemas de salvaguarda.'], ['Comunicaciones y redes', 'Especialistas en comunicaciones y redes locales; la <strong>topología actualizada</strong> (desactualizada es una debilidad grave); uso de las líneas contratadas. No saber cuántas líneas hay ni dónde bordea la inoperatividad.']])}

      <h2>Seguridad</h2>
      ${table(['Física', 'Lógica'], [['Hardware, soportes de datos, edificios e instalaciones: incendios, sabotajes, robos, catástrofes.', 'Software, datos, procesos y programas; acceso autorizado de los usuarios (software de control de acceso con contraseña).']])}
      <p>Un <strong>sistema integral de seguridad</strong> comprende: elementos administrativos, política definida, organización y división de responsabilidades, seguridad física y contra catástrofes, prácticas del personal, seguridad de equipos y redes, seguridad de datos y archivos, el papel de los auditores internos y externos, y planes de desastre probados.</p>
      <h3>Matrices de riesgo</h3>
      <p>Para planificar una auditoría de seguridad global se arman matrices <strong>amenaza × impacto</strong> con la probabilidad de cada combinación: – despreciable, 1 improbable, 2 probable, 3 certeza.</p>
      ${lab(0)}`,
    labs: [{
      type: 'matriz', title: 'Matriz de riesgo amenaza × impacto', intro: 'Arranca con los valores del apunte. Cambiá las probabilidades según tu organización y mirá qué combinaciones conviene auditar primero.',
      filas: ['Destrucción del hardware', 'Borrado de información', 'Robo de información', 'Interrupción del servicio'],
      columnas: ['Error', 'Incendio', 'Sabotaje', 'Intrusión'],
      valores: [[0, 1, 1, 0], [3, 1, 1, 2], [1, 0, 1, 2], [2, 1, 1, 2]],
    }],
    quiz: [
      { q: '¿Por qué la operatividad es el objetivo fundamental de la auditoría?', o: ['Porque la organización tiene que seguir funcionando: se audita con los sistemas activos', 'Porque se detienen los sistemas para auditarlos', 'Porque solo se auditan los equipos', 'Porque lo exige la ISO 27001'], a: 0, e: 'La auditoría no puede parar la operación.' },
      { q: 'El UAT es…', o: ['la prueba en la que el usuario final acepta la aplicación y firma el sign off', 'un tipo de UPS', 'el informe final de la auditoría', 'una técnica de tunning'], a: 0, e: 'User Acceptance Test.' },
      { q: 'En la auditoría de desarrollo, los métodos de prueba deben usar…', o: ['datos de ensayo, nunca reales', 'siempre datos reales de producción', 'los datos del auditor', 'datos cifrados de clientes'], a: 0, e: 'Por confidencialidad y para no alterar producción.' },
      { q: 'El tunning es…', o: ['un conjunto de técnicas de observación y medida del comportamiento de los subsistemas', 'la instalación de parches', 'la prueba de aceptación del usuario', 'un control de lote'], a: 0, e: 'De él surgen las acciones de optimización.' },
      { q: 'Proteger el edificio contra incendios y robos es seguridad…', o: ['física', 'lógica', 'de explotación', 'de desarrollo'], a: 0, e: 'La lógica protege software, datos y accesos.' },
      { q: 'En una auditoría de comunicaciones, una debilidad grave es…', o: ['tener la topología de red desactualizada', 'usar fibra óptica', 'tener dos proveedores de Internet', 'documentar las líneas contratadas'], a: 0, e: 'Sin saber cuántas líneas hay ni dónde, se bordea la inoperatividad.' },
    ],
  },
  {
    id: 'herramientas-de-auditoria',
    module: 'm10',
    title: 'Herramientas y metodología del auditor',
    keywords: 'cuestionarios evidencia entrevistas interrogatorio checklist rango binaria trazas huellas accounting log rollback pruebas del sistema datos de prueba software de interrogación metodología alcance objetivos estudio inicial organigrama entorno operacional recursos plan informe final carta de presentación perfiles equipo auditor',
    tldr: 'El auditor reúne <strong>evidencia</strong> con cuestionarios, entrevistas y <strong>checklists</strong> (de rango, más precisas; binarias, más uniformes), que <mark>nunca se leen en voz alta ni se completan delante del auditado</mark>. Usa <strong>trazas</strong> para seguir los datos por los programas (sin modificar el sistema), analiza <strong>logs</strong>, hace pruebas con datos que nunca son reales y usa software de interrogación. Su método tiene siete etapas, del alcance a la carta de presentación del informe.',
    goals: ['Describir cuestionarios, entrevistas y checklists, y comparar checklist binaria y de rango.', 'Explicar para qué sirven las trazas y los logs.', 'Enumerar las siete etapas de la metodología del auditor.', 'Describir el estudio inicial y los perfiles del equipo auditor.'],
    body: `
      <h2>Herramientas</h2>
      ${terms([
        ['Cuestionarios', 'La auditoría se materializa recabando información y documentación: el trabajo de campo reúne <strong>evidencias</strong> (hechos demostrables). Se envían a quien el auditor considera adecuado, no necesariamente a los responsables formales; son específicos de cada instalación, y cruzarlos con lo que elabora el propio auditor es una de las bases de la auditoría.'],
        ['Entrevistas', 'Tres formas: pedir documentación concreta, entrevistas libres y entrevistas con un método preestablecido. Recogen <strong>más información y mejor matizada</strong> que cualquier otro medio. Se basan en el interrogatorio: el auditor interroga y se interroga.'],
        ['Checklist', 'Preguntas sistematizadas que el auditor usa durante las entrevistas de forma flexible y conversacional.'],
      ])}
      ${note('Las checklists <strong>no se leen en voz alta</strong>: se aplican internamente para obtener respuestas coherentes sin que el auditado perciba un formalismo excesivo. El auditor <strong>nunca</strong> la completa delante del auditado.', 'exam')}
      ${table(['Checklist', 'Cómo', 'A favor', 'En contra'], [['<strong>De rango</strong>', 'Se puntúa cada respuesta en un rango (por ejemplo, 1 a 5).', 'Más precisión.', 'Exige que todo el equipo puntúe con el mismo criterio.'], ['<strong>Binaria</strong>', 'Sí o no (1 o 0).', 'Depende menos de la formación del auditor.', 'Pierde matices.']])}
      ${lab(0)}
      ${terms([
        ['Trazas o huellas', 'Software que rastrea el camino de los datos por un programa: comprueba que las validaciones se ejecuten y que los programas hagan exactamente lo previsto; analiza los archivos de <strong>accounting</strong> y los logs. Las trazas <strong>no deben modificar</strong> el sistema auditado.'],
        ['Log', 'Historial cronológico de los cambios: permite ver qué pasó en una base de datos y asegura las transacciones atómicas (si una se interrumpe, el log permite el <strong>rollback</strong>).'],
        ['Pruebas del sistema', 'Verifican que los programas enlazados funcionen juntos: datos de prueba con todas las variantes y errores posibles, resultados esperados, varias pasadas y una final. Los datos de prueba <strong>nunca son reales</strong>.'],
        ['Software de interrogación', 'Herramientas para consultar los archivos y bases de la empresa auditada; las usan sobre todo los auditores externos.'],
      ])}

      <h2>La metodología del auditor</h2>
      ${flow('<strong>Alcance y objetivos</strong> de la auditoría.', '<strong>Estudio inicial</strong> del entorno auditable.', '<strong>Determinación de los recursos</strong>.', '<strong>Elaboración del plan</strong> y de los programas de trabajo.', '<strong>Actividades</strong> de la auditoría propiamente dichas.', '<strong>Confección del informe final</strong>.', '<strong>Carta de presentación</strong> del informe final.')}
      ${terms([
        ['Estudio inicial', '<strong>Organización</strong> (organigrama oficial y real, departamentos, relaciones, flujos de información, puestos); <strong>entorno operacional</strong> (ubicación, arquitectura, inventario de hardware y software, redes); <strong>aplicaciones, bases y archivos</strong> (volumen, antigüedad, complejidad, documentación).'],
        ['Recursos materiales', 'Software propio de auditoría y monitores; el <strong>hardware lo pone el cliente</strong>, porque los controles se ejecutan en los equipos del auditado.'],
        ['Recursos humanos', 'Según el volumen y la materia a auditar.'],
      ])}
      ${table(['Perfil del equipo', 'Conocimientos'], [['Informático generalista', 'Explotación, desarrollo, sistemas'], ['Experto en desarrollo', 'Metodologías, análisis, proyectos complejos'], ['Técnico de sistemas', 'Sistemas operativos, software básico'], ['Experto en bases de datos', 'Mantenimiento, productos compatibles'], ['Experto en comunicaciones', 'Redes, teleproceso'], ['Experto en explotación', 'Automatización, relaciones humanas'], ['Técnico de organización', 'Flujos de información, coordinación'], ['Técnico de costes', 'Economista con conocimientos de informática']])}`,
    labs: [{
      type: 'checklist', title: 'La misma entrevista, dos checklists', intro: 'Puntuá la entrevista al responsable de backups de una pyme con las dos checklists y compará.',
      preguntas: ['¿Existe un procedimiento escrito de respaldo?', '¿Se hacen simulacros de restauración?', '¿Hay una copia fuera del edificio?', '¿Los soportes los maneja solo personal autorizado?', '¿Se verifica la integridad de las copias con hash?'],
    }],
    quiz: [
      { q: '¿Qué regla se aplica a la checklist durante una entrevista?', o: ['No se lee en voz alta ni se completa delante del auditado', 'Se lee textual para no olvidar preguntas', 'La completa el auditado', 'Se envía por correo antes de la entrevista'], a: 0, e: 'Se aplica internamente, de forma conversacional.' },
      { q: 'Una ventaja de la checklist binaria es que…', o: ['depende menos de la formación del auditor', 'tiene más matices', 'es más precisa', 'no necesita entrevistas'], a: 0, e: 'La de rango es más precisa pero exige uniformidad.' },
      { q: 'Las trazas que usa el auditor deben…', o: ['no modificar el sistema auditado', 'corregir los errores que encuentran', 'reemplazar a los logs', 'ejecutarse solo con datos reales'], a: 0, e: 'Observan sin alterar.' },
      { q: '¿Qué permite el log de una base de datos ante una transacción interrumpida?', o: ['Hacer rollback', 'Cifrar los datos', 'Duplicar el servidor', 'Ignorar el error'], a: 0, e: 'Asegura la atomicidad.' },
      { q: '¿Cuál es la última etapa de la metodología del auditor?', o: ['La carta de presentación del informe final', 'El estudio inicial', 'La determinación de recursos', 'Las actividades de auditoría'], a: 0, e: 'Siete etapas, del alcance a la carta.' },
      { q: '¿Quién aporta el hardware para los procesos de control de una auditoría?', o: ['El cliente auditado', 'El auditor', 'Un proveedor externo', 'Nadie: se audita sin equipos'], a: 0, e: 'Los controles se ejecutan en los equipos del auditado.' },
    ],
  },
];
