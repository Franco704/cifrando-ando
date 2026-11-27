/* Capítulo 1: protección de la información. Apuntes de clase de Daniel Escalante, resumen de Juana Vicente, TP 1 y tarjetas de la cursada. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'propiedades-y-cia',
    module: 'm1',
    title: 'La información, sus propiedades y la tríada CIA',
    keywords: 'información activo valor integridad operatividad disponibilidad confidencialidad privacidad autenticidad contingencias naturales técnicas humanas seguridad operatividad inversa ISO 27001 CIA fiabilidad no repudio SGSI PDCA Spafford',
    tldr: 'La información es un <mark>activo de valor económico no tangible</mark> y vale mientras conserve cuatro propiedades: <strong>integridad</strong>, <strong>operatividad</strong> (disponibilidad), <strong>confidencialidad</strong> y <strong>autenticidad</strong>. Las amenazan contingencias <strong>naturales, técnicas y humanas</strong>. La ISO/IEC 27001 resume la seguridad en la tríada <strong>CIA</strong>. Dos leyes de la cátedra: la protección nunca llega al 100 % y <strong>a mayor seguridad, menor operatividad</strong>. La seguridad se gestiona en un ciclo que no termina: el SGSI con <strong>PDCA</strong>.',
    goals: ['Definir las cuatro propiedades de la información y dar un ejemplo de qué afecta a cada una.', 'Clasificar contingencias por su origen.', 'Explicar la relación inversa entre seguridad y operatividad.', 'Enunciar la definición de la ISO/IEC 27001 y la tríada CIA.', 'Describir las cuatro fases del ciclo PDCA del SGSI.'],
    body: `
      <h2>La información como activo</h2>
      <p>Para la cátedra, la información es hoy <strong>un bien activo de la organización, de importante valor económico no tangible</strong>: por eso hace falta instalar controles para protegerla. No es un montón de datos: sin ella la organización no puede operar, decidir ni sostenerse. Y la digitalización trajo un costo: lo que es más fácil de transportar y consultar también es más fácil de robar y de modificar sin permiso.</p>
      ${note('La seguridad es <strong>transversal a todo</strong>: no es un área más de sistemas, atraviesa a las personas, los procesos y la tecnología (Ing. Arias, primera clase).', 'tip')}

      <h2>Las cuatro propiedades</h2>
      ${table(['Propiedad', 'Qué garantiza', 'La comprometen'], [
        ['<strong>Integridad</strong>', 'El contenido permanece invariable, salvo que lo modifiquen personas o procesos autorizados. No difiere del documento original ni fue alterado o destruido.', 'Sabotaje, virus informáticos'],
        ['<strong>Operatividad</strong> o disponibilidad', 'La información está accesible para ser procesada o consultada cuando se necesita. Requiere que esté bien almacenada y que el hardware funcione.', 'Catástrofes climáticas, incendio, hurto, sabotaje, intrusión, virus'],
        ['<strong>Confidencialidad</strong> o privacidad', 'Solo la conocen las personas o procesos autorizados.', 'Hurto, intrusión'],
        ['<strong>Autenticidad</strong>', 'Se puede reconocer y certificar el origen y el destino de la información, y la documentación que la sustenta.', 'Suplantación, mensajes falsos'],
      ])}

      <h2>Contingencias</h2>
      <p>Una <strong>contingencia</strong> es algo que puede suceder o no. Por su origen se clasifican en:</p>
      ${terms([
        ['Naturales', 'Fenómenos climáticos, geológicos o tectónicos: incendios forestales, inundaciones, tormentas eléctricas, terremotos. Afectan sobre todo la operatividad.'],
        ['Técnicas vinculadas al sistema', 'Fallas de hardware (disco rígido, fuente, monitor) o de software (incompatibilidad de librerías, conflictos por recursos, errores de programación).'],
        ['Técnicas no vinculadas al sistema', 'Cortes de energía, fallas de climatización, campos electromagnéticos de motores o ascensores, humedad, explosiones.'],
        ['Humanas', 'La interacción entre la persona y el sistema, fortuita o intencional: datos erróneos, alteración de programas, destrucción de periféricos, virus, negación de servicios.'],
      ])}
      ${lab(0)}

      <h2>Las dos leyes de la protección</h2>
      ${note('<p><strong>La protección de un sistema informático nunca alcanza el 100 %.</strong> Lo que se busca es el menor grado de inseguridad posible.</p><p><strong>A mayor seguridad, menor operatividad.</strong> Cada control agrega pasos, restricciones o demoras: la relación es inversamente proporcional y el desafío es encontrar el equilibrio.</p>', 'exam')}
      <p>Eugene Spafford lo dijo en una frase: <em>“el único sistema seguro es aquel que está apagado…”</em>. Un sistema desenchufado es inexpugnable y también inútil.</p>

      <h2>Qué pasa cuando falla</h2>
      <p>Las infracciones de seguridad repercuten en pérdida de beneficios, daño a la reputación, pérdida o compromiso de datos, interrupción de procesos, pérdida de confianza de clientes e inversores y consecuencias legales. Según la encuesta CSI/FBI de 2003, los <strong>ataques de denegación de servicio y el robo de información</strong> son los que más pérdidas generan; la respuesta más efectiva es la <strong>defensa en profundidad</strong>: capas de protección, no una sola barrera.</p>

      <h2>Seguridad informática según la ISO/IEC 27001</h2>
      ${def('Seguridad informática', 'Conjunto de medidas técnicas destinadas a preservar la confidencialidad, la integridad y la disponibilidad de la información, pudiendo abarcar también la autenticidad, la responsabilidad, la fiabilidad y el no repudio.', 'ISO/IEC 27001')}
      ${table(['Pilar CIA', 'Definición'], [
        ['<strong>C</strong>onfidencialidad', 'Acceso solo mediante autorización controlada.'],
        ['<strong>I</strong>ntegridad', 'Modificación solo mediante autorización, incluida la integridad del origen.'],
        ['<strong>A</strong> (availability): disponibilidad', 'Información accesible para los elementos autorizados.'],
      ])}
      <p>La <strong>fiabilidad</strong> es la probabilidad de que un sistema se comporte tal y como se espera. Y el peso de cada pilar depende del entorno:</p>
      ${terms([['Entorno militar', 'Confidencialidad antes que disponibilidad: que el enemigo no lea los planes importa más que tenerlos siempre a mano.'], ['Entorno bancario', 'Integridad antes que confidencialidad y disponibilidad: un saldo alterado es peor que un cajero fuera de servicio.']])}

      <h2>El SGSI y el ciclo PDCA</h2>
      <p>El <strong>Sistema de Gestión de la Seguridad de la Información</strong> identifica qué activos proteger y en qué grado, y mejora de forma continua con el ciclo de Deming:</p>
      ${flow('<strong>Plan</strong> (planificar): contexto, políticas de seguridad, análisis de riesgos, selección de controles y declaración de aplicabilidad.', '<strong>Do</strong> (hacer): implementar el SGSI, el plan de riesgos y los controles.', '<strong>Check</strong> (verificar): monitorear y hacer auditorías internas.', '<strong>Act</strong> (actuar): mantenimiento, mejoras, acciones preventivas y correctivas. Y se vuelve a planificar.')}
      ${note('La seguridad es un <strong>proceso que nunca termina</strong>: los riesgos se gestionan, no se eliminan.', 'tip')}`,
    labs: [{
      type: 'clasificar', title: 'Clasificá cada contingencia por su origen',
      categorias: ['Natural', 'Técnica vinculada al sistema', 'Técnica no vinculada al sistema', 'Humana'],
      items: [
        { t: 'Una tormenta eléctrica quema la fuente del servidor.', c: 0, e: 'El origen es el fenómeno climático, aunque el daño sea en el hardware.' },
        { t: 'El disco rígido del servidor de base de datos tiene sectores dañados.', c: 1, e: 'Falla de hardware del propio sistema.' },
        { t: 'Una actualización deja dos librerías incompatibles y el sistema no arranca.', c: 1, e: 'Falla de software del sistema.' },
        { t: 'El aire acondicionado de la sala de servidores se rompe en enero.', c: 2, e: 'La climatización no es parte del sistema informático, pero lo afecta.' },
        { t: 'El motor del ascensor genera interferencias en el cableado de la red.', c: 2, e: 'Campo electromagnético externo al sistema.' },
        { t: 'Un empleado carga mal el CUIT de 300 proveedores.', c: 3, e: 'Ingreso de datos erróneos: interacción humana.' },
        { t: 'Un ex empleado borra los programas de facturación antes de irse.', c: 3, e: 'Alteración de programas, intencional.' },
        { t: 'La napa freática sube e inunda el subsuelo donde está el centro de cómputos.', c: 0, e: 'Fenómeno natural; es típico de ciertas zonas, por eso entra en el análisis de riesgo.' },
      ],
    }],
    quiz: [
      { q: '¿Cuál de estas afirmaciones resume la relación entre seguridad y operatividad según la cátedra?', o: ['A mayor seguridad, menor operatividad', 'A mayor seguridad, mayor operatividad', 'Son independientes entre sí', 'La operatividad es parte de la seguridad, por lo que crecen juntas'], a: 0, e: 'Es inversamente proporcional: cada control agrega restricciones que hacen más lenta o difícil la operación.' },
      { q: 'Un banco descubre que alguien modificó los saldos de varias cuentas. ¿Qué propiedad se vio comprometida?', o: ['Integridad', 'Confidencialidad', 'Operatividad', 'Autenticidad'], a: 0, e: 'El contenido cambió sin autorización: falla la integridad, la prioridad en un entorno bancario.' },
      { q: '¿Qué agrega la autenticidad respecto de las otras propiedades?', o: ['Poder reconocer y certificar el origen y el destino de la información', 'Que la información esté disponible cuando se la necesita', 'Que el contenido no cambie', 'Que solo la lean los autorizados'], a: 0, e: 'La autenticidad corrobora que la entidad de origen o de destino es la que dice ser, con la documentación que lo sustenta.' },
      { q: 'Un corte de luz por una falla de la distribuidora eléctrica es una contingencia…', o: ['técnica no vinculada directamente al sistema informático', 'técnica vinculada al sistema informático', 'natural', 'humana'], a: 0, e: 'La energía es un servicio externo al sistema: técnica, pero no vinculada a él.' },
      { q: 'La ISO/IEC 27001 define la seguridad como medidas para preservar…', o: ['la confidencialidad, la integridad y la disponibilidad, pudiendo abarcar autenticidad, responsabilidad, fiabilidad y no repudio', 'solo la confidencialidad de los datos personales', 'la disponibilidad de los servidores las 24 horas', 'la integridad física del hardware'], a: 0, e: 'Es la tríada CIA más las propiedades que puede abarcar.' },
      { q: '¿En qué fase del PDCA se hacen las auditorías internas?', o: ['Check (verificar)', 'Plan (planificar)', 'Do (hacer)', 'Act (actuar)'], a: 0, e: 'Verificar es monitorear y auditar; actuar es corregir y mejorar a partir de lo verificado.' },
      { q: 'En un entorno militar, ¿qué pilar se prioriza?', o: ['Confidencialidad', 'Disponibilidad', 'Integridad', 'Fiabilidad'], a: 0, e: 'Confidencialidad por encima de disponibilidad. En la banca, integridad.' },
    ],
  },
  {
    id: 'mecanismos-y-vulnerabilidades',
    module: 'm1',
    title: 'Mecanismos de seguridad y vulnerabilidades',
    keywords: 'autenticación autorización administración auditoría registro mantenimiento integridad lo que sabe tiene es activos hardware software datos vulnerabilidad diseño implementación uso día cero backdoor política Villalón prevención detección recuperación Tripwire separación SSH Kerberos',
    tldr: 'Los mecanismos básicos son <strong>autenticación</strong> (lo que uno sabe, tiene o es), <strong>autorización</strong>, <strong>administración</strong>, <strong>auditoría y registro</strong> y <strong>mantenimiento de la integridad</strong>. Se protegen <strong>hardware, software y datos</strong> (el activo más crítico). Las vulnerabilidades son <strong>de diseño, de implementación o de uso</strong>, más las de <strong>día cero</strong>. Una política de seguridad combina mecanismos de <mark>prevención, detección y recuperación</mark>.',
    goals: ['Explicar los cinco mecanismos básicos y los tres factores de autenticación.', 'Identificar los activos que se protegen y por qué los datos son el más crítico.', 'Clasificar vulnerabilidades por diseño, implementación y uso.', 'Distinguir mecanismos de prevención, detección y recuperación.'],
    body: `
      <h2>Los cinco mecanismos básicos</h2>
      ${terms([
        ['Autenticación', 'Verifica la identidad del usuario. Tres formas: <strong>lo que uno sabe</strong> (contraseña), <strong>lo que uno tiene</strong> (tarjeta magnética, token) y <strong>lo que uno es</strong> (biometría). Combinar dos es autenticación de dos factores.'],
        ['Autorización', 'Determina <strong>qué, cómo y cuándo</strong> un usuario autenticado puede usar los recursos. Se otorga el acceso mínimo necesario.'],
        ['Administración', 'Establece, mantiene y elimina las autorizaciones de usuarios y recursos.'],
        ['Auditoría y registro', 'La auditoría vigila de forma continua los servicios en producción; el registro guarda los intentos de violar las reglas para analizarlos después.'],
        ['Mantenimiento de la integridad', 'Procedimientos para evitar cambios no autorizados: antivirus, encriptación, funciones hash.'],
      ])}
      ${note('Autenticar responde “¿quién sos?”; autorizar responde “¿qué podés hacer?”. Se autentica una vez por sesión y se autoriza en cada acceso.', 'tip')}

      <h2>Qué se protege</h2>
      <p>Los activos de un sistema son el <strong>hardware</strong> (procesadores, almacenamiento, redes), el <strong>software</strong> (sistema operativo y aplicaciones), los <strong>datos</strong> y otros (fungibles, personas, infraestructuras). Los datos son el <strong>activo más crítico</strong>: el hardware se compra y el software se reinstala, pero los datos perdidos son los más difíciles de reponer.</p>
      <p>Un <strong>dispositivo físico</strong> es un componente tangible (servidor, router, disco) que se protege con cerraduras, cámaras o control de acceso; un <strong>dispositivo lógico</strong> es su abstracción de software (máquina virtual, VLAN, partición, puerto), que se protege con configuración: contraseñas, cifrado, permisos.</p>

      <h2>Vulnerabilidades</h2>
      <p>Una vulnerabilidad es una debilidad que una amenaza puede aprovechar. Se clasifican así:</p>
      ${table(['Tipo', 'Ejemplos'], [
        ['<strong>De diseño</strong>', 'Debilidades en los protocolos de red; políticas de seguridad deficientes o inexistentes.'],
        ['<strong>De implementación</strong>', 'Errores de programación; puertas traseras (backdoors); descuido de los fabricantes.'],
        ['<strong>De uso</strong>', 'Mala configuración; falta de capacitación de los usuarios; disponibilidad de herramientas de ataque; limitaciones gubernamentales sobre tecnologías de seguridad.'],
        ['<strong>De día cero</strong>', 'No tiene solución conocida, pero sí un método de explotación conocido.'],
      ])}
      ${lab(0)}

      <h2>Políticas y mecanismos de seguridad</h2>
      ${def('Política de seguridad', 'Documento sencillo que define las directrices organizativas en materia de seguridad.', 'José Manuel Villalón')}
      <p>La política se implementa con mecanismos de tres grupos:</p>
      ${table(['Grupo', 'Función', 'Ejemplo'], [
        ['<strong>Prevención</strong>', 'Evitar desviaciones de la política.', 'Cifrar las transmisiones'],
        ['<strong>Detección</strong>', 'Detectar las violaciones que ocurren.', 'Tripwire, que controla si cambiaron los archivos del sistema'],
        ['<strong>Recuperación</strong>', 'Restaurar el funcionamiento después de una violación.', 'Copias de seguridad'],
      ])}
      <p>Los mecanismos de prevención incluyen identificación y autenticación, control de acceso, <strong>separación</strong> (física, temporal, lógica, criptográfica y por fragmentación) y seguridad en las comunicaciones (SSH, Kerberos).</p>
      <p>Una política de seguridad debe contener: definición de seguridad y objetivos, compromiso de la dirección, filosofía de acceso a los datos, responsabilidades y las bases para la organización, la clasificación de datos, la seguridad de las personas, la seguridad física, el plan de contingencia, el control de virus y la administración de equipos.</p>`,
    labs: [{
      type: 'clasificar', title: 'Clasificá cada vulnerabilidad',
      categorias: ['De diseño', 'De implementación', 'De uso', 'De día cero'],
      items: [
        { t: 'Telnet transmite las contraseñas sin cifrar por la red.', c: 0, e: 'Es una debilidad del protocolo, no un error de quien lo programó.' },
        { t: 'Un programador deja un usuario oculto “soporte/soporte” para entrar sin pasar por el login.', c: 1, e: 'Puerta trasera (backdoor) introducida al implementar.' },
        { t: 'El formulario de login no valida el largo y permite un desbordamiento de buffer.', c: 1, e: 'Error de programación.' },
        { t: 'El administrador deja la contraseña por defecto del router.', c: 2, e: 'Mala configuración: el equipo es seguro si se configura bien.' },
        { t: 'Los empleados abren adjuntos de cualquier remitente porque nadie les explicó el riesgo.', c: 2, e: 'Falta de capacitación de los usuarios.' },
        { t: 'Se publica un exploit para una falla del navegador que el fabricante todavía no corrigió.', c: 3, e: 'Hay método de explotación conocido y no hay parche.' },
        { t: 'La empresa no tiene ninguna política de seguridad escrita.', c: 0, e: 'Políticas deficientes o inexistentes son una vulnerabilidad de diseño.' },
      ],
    }],
    quiz: [
      { q: 'Una tarjeta de coordenadas del banco es un factor de autenticación del tipo…', o: ['lo que uno tiene', 'lo que uno sabe', 'lo que uno es', 'lo que uno hace'], a: 0, e: 'Es un objeto en poder del usuario. La contraseña es lo que sabe; la huella, lo que es.' },
      { q: '¿Qué mecanismo determina qué, cómo y cuándo puede usar los recursos un usuario ya identificado?', o: ['Autorización', 'Autenticación', 'Administración', 'Registro'], a: 0, e: 'La autenticación verifica la identidad; la autorización otorga el acceso mínimo necesario.' },
      { q: '¿Por qué los datos son el activo más crítico?', o: ['Porque son los más difíciles de reponer', 'Porque son los más caros de comprar', 'Porque son los únicos que se pueden robar', 'Porque los protege la ley'], a: 0, e: 'El hardware se compra y el software se reinstala; los datos perdidos pueden no recuperarse nunca.' },
      { q: 'Tripwire, que avisa cuando cambian los archivos del sistema, es un mecanismo de…', o: ['detección', 'prevención', 'recuperación', 'autenticación'], a: 0, e: 'No impide el cambio: lo detecta. Cifrar es prevención; las copias, recuperación.' },
      { q: 'Una vulnerabilidad de día cero es la que…', o: ['tiene un método de explotación conocido pero ninguna solución', 'se descubre el primer día de uso del sistema', 'ya fue corregida por el fabricante', 'solo afecta a sistemas recién instalados'], a: 0, e: 'El fabricante tiene “cero días” para corregirla: ya se puede explotar y no hay parche.' },
      { q: 'La falta de capacitación de los usuarios es una vulnerabilidad…', o: ['de uso', 'de diseño', 'de implementación', 'de día cero'], a: 0, e: 'Junto con la mala configuración y la disponibilidad de herramientas de ataque.' },
    ],
  },
  {
    id: 'amenazas',
    module: 'm1',
    title: 'Amenazas y tipos de ataque',
    keywords: 'amenazas origen naturales externos internos intencionalidad accidentes errores malintencionadas interceptación modificación interrupción fabricación amenazas lógicas exploits bombas lógicas virus gusanos troyanos spyware adware spoofing phishing spam conejo salami ingeniería social shoulder surfing masquerading basureo ataque pasivo activo asociación espuria',
    tldr: 'Las amenazas se clasifican por <strong>origen</strong> (naturales, agentes externos, agentes internos), por <strong>intencionalidad</strong> (accidentes, errores, actuaciones malintencionadas) y por <strong>naturaleza</strong>: <mark>interceptación, modificación, interrupción y fabricación</mark>, cada una contra una propiedad distinta. Un ataque <strong>pasivo</strong> obtiene información sin alterarla y es difícil de detectar; uno <strong>activo</strong> modifica mensajes, niega el servicio o inicia asociaciones espurias.',
    goals: ['Clasificar amenazas por origen, intencionalidad y naturaleza.', 'Relacionar cada amenaza por naturaleza con la propiedad que afecta.', 'Describir las amenazas lógicas y los ataques humanos.', 'Diferenciar ataques pasivos y activos, y las tres categorías de ataque activo.'],
    body: `
      <h2>Tres formas de clasificar una amenaza</h2>
      ${table(['Criterio', 'Clases'], [
        ['Por origen', '<strong>Naturales</strong> (inundación, incendio, tormenta, fallo eléctrico); <strong>agentes externos</strong> (virus, ataques criminales, sabotaje, intrusos); <strong>agentes internos</strong> (empleados descuidados o descontentos).'],
        ['Por intencionalidad', '<strong>Accidentes</strong> (averías de hardware o software); <strong>errores</strong> (de uso, de explotación, de procedimiento); <strong>actuaciones malintencionadas</strong> (robos, fraudes, sabotajes).'],
        ['Por naturaleza (efecto)', '<strong>Interceptación, modificación, interrupción y fabricación</strong>.'],
      ])}

      <h2>Por su naturaleza: qué propiedad rompe cada una</h2>
      ${table(['Amenaza', 'Qué hace', 'Rompe', 'Mantiene'], [
        ['<strong>Interceptación</strong>', 'Alguien no autorizado accede a la información (sniffing, escuchas).', 'Confidencialidad', 'Integridad y disponibilidad'],
        ['<strong>Modificación</strong>', 'Además de acceder, la altera.', 'Integridad y confidencialidad', 'Disponibilidad'],
        ['<strong>Interrupción</strong>', 'El recurso se destruye o deja de estar disponible (cortar una línea, DoS).', 'Disponibilidad', 'Confidencialidad e integridad'],
        ['<strong>Fabricación</strong>', 'Se insertan objetos falsos (mensajes, registros) en el sistema.', 'Autenticidad', 'Las otras tres: es la más difícil de detectar'],
      ])}
      ${note('Truco: la interceptación solo <em>mira</em>, la modificación <em>mira y toca</em>, la interrupción <em>corta</em> y la fabricación <em>inventa</em>.', 'tip')}
      ${lab(0)}

      <h2>Amenazas lógicas</h2>
      ${table(['Amenaza', 'Qué es'], [
        ['Software incorrecto', 'Bugs del software, y los exploits que los aprovechan.'],
        ['Exploits', 'Programas que explotan una vulnerabilidad específica.'],
        ['Herramientas de seguridad', 'Las mismas que usa el administrador (Nessus, Satan) sirven para atacar.'],
        ['Puertas traseras', 'Accesos ocultos que dejan los desarrolladores.'],
        ['Bombas lógicas', 'Código que se activa al cumplirse una condición (una fecha, el despido de alguien).'],
        ['Virus, gusanos y troyanos', 'Se replica en ejecutables; se propaga solo por la red; simula ser legítimo. Se ven a fondo en el Capítulo 6.'],
        ['Spyware y adware', 'Recopila información sin conocimiento del usuario; muestra publicidad.'],
        ['Spoofing', 'Suplantación de identidad (de una IP, un remitente, una web).'],
        ['Phishing', 'Engaño para que la persona entregue información sensible; suele usar spoofing.'],
        ['Spam', 'Mensajes masivos no solicitados.'],
        ['Programas conejo', 'Se reproducen hasta agotar los recursos del sistema.'],
        ['Técnicas salami', 'Robo automatizado de cantidades muy pequeñas (los centavos del redondeo) en sistemas bancarios.'],
      ])}

      <h2>Ataques humanos</h2>
      ${terms([
        ['Ingeniería social', 'Manipular a una persona para que dé acceso o información.'],
        ['Shoulder surfing', 'Espiar por encima del hombro para ver una contraseña.'],
        ['Masquerading', 'Hacerse pasar por un usuario autorizado.'],
        ['Basureo', 'Revisar lo que se descarta cerca del sistema: papeles, discos, anotaciones.'],
      ])}

      <h2>Ataques pasivos y activos</h2>
      <p>Un <strong>ataque pasivo</strong> obtiene información sin autorización y es difícil de detectar porque no cambia nada. Aunque los datos estén cifrados, los encabezados revelan quiénes se comunican y desde dónde, y la longitud y frecuencia de los mensajes delatan su naturaleza: son <strong>violaciones de la seguridad de la transmisión</strong> que preparan intrusiones más sofisticadas.</p>
      <p>Un <strong>ataque activo</strong> modifica sin autorización o niega el servicio, en cualquier punto del enlace. Se divide en tres categorías:</p>
      ${terms([
        ['Modificación de mensajes', 'Contra la <strong>autenticidad</strong> (desviar el mensaje a otro destino o insertar mensajes ficticios), la <strong>integridad</strong> (cambiar los datos) y la <strong>ordenación</strong> (borrar mensajes o alterar la secuencia).'],
        ['Negación del servicio', 'El intruso descarta o retrasa los mensajes.'],
        ['Iniciación de asociación espuria', 'Reenviar mensajes grabados antes (repetición) o intentar el acceso con una identidad falsa.'],
      ])}`,
    labs: [{
      type: 'clasificar', title: '¿Qué amenaza es, por su naturaleza?',
      categorias: ['Interceptación', 'Modificación', 'Interrupción', 'Fabricación'],
      items: [
        { t: 'Un sniffer captura las contraseñas que viajan por la red del laboratorio.', c: 0, e: 'Solo lee: se pierde la confidencialidad.' },
        { t: 'Un atacante cambia el CBU de destino en una transferencia mientras viaja.', c: 1, e: 'Lee y altera: se pierden integridad y confidencialidad.' },
        { t: 'Una retroexcavadora corta la fibra que une la sucursal con la casa central.', c: 2, e: 'El recurso deja de estar disponible.' },
        { t: 'Alguien inserta en la base de datos una factura que nunca existió.', c: 3, e: 'Inventa un objeto falso: ataca la autenticidad.' },
        { t: 'Una botnet satura el servidor de la facultad con pedidos falsos.', c: 2, e: 'Denegación de servicio: interrupción.' },
        { t: 'Se envía un correo que parece del rector pidiendo datos a los docentes.', c: 3, e: 'Fabrica un mensaje con un origen falso.' },
        { t: 'Un empleado copia la base de clientes a un pendrive.', c: 0, e: 'Acceso no autorizado a la información, sin alterarla.' },
      ],
    }],
    quiz: [
      { q: '¿Qué propiedad se pierde en una interceptación?', o: ['Confidencialidad', 'Integridad', 'Disponibilidad', 'Autenticidad'], a: 0, e: 'Se accede a la información sin alterarla; integridad y disponibilidad se mantienen.' },
      { q: '¿Cuál es la amenaza más difícil de detectar, porque mantiene confidencialidad, integridad y disponibilidad?', o: ['Fabricación', 'Interrupción', 'Modificación', 'Interceptación'], a: 0, e: 'El objeto falso convive con los verdaderos y no rompe nada visible.' },
      { q: 'Robar automáticamente los centavos de redondeo de miles de cuentas es…', o: ['una técnica salami', 'un programa conejo', 'una bomba lógica', 'shoulder surfing'], a: 0, e: 'Rodajas muy finas de muchas transacciones: técnica salami o del salchichón.' },
      { q: '¿Por qué un ataque pasivo es valioso para el atacante aunque los datos estén cifrados?', o: ['Porque los encabezados, la longitud y la frecuencia de los mensajes revelan quiénes se comunican y cómo', 'Porque el cifrado se rompe solo con el tiempo', 'Porque permite modificar los mensajes sin que se note', 'Porque niega el servicio a los usuarios legítimos'], a: 0, e: 'Son violaciones de la seguridad de la transmisión, usadas como parte de intrusiones más complejas.' },
      { q: 'Reenviar un mensaje de autenticación grabado previamente es un ataque activo de tipo…', o: ['iniciación de asociación espuria', 'modificación de la ordenación', 'negación del servicio', 'interceptación'], a: 0, e: 'Emitir mensajes grabados o acceder con identidad falsa es asociación espuria.' },
      { q: 'Un empleado descontento que sabotea el sistema es, por su origen, una amenaza de…', o: ['agentes internos', 'agentes externos', 'origen natural', 'accidentes'], a: 0, e: 'Por intencionalidad sería una actuación malintencionada; por origen, interna.' },
      { q: 'Revisar los papeles tirados en la basura de la oficina de sistemas para conseguir contraseñas se llama…', o: ['basureo', 'masquerading', 'spoofing', 'phishing'], a: 0, e: 'Obtener información descartada cerca del sistema.' },
    ],
  },
];
