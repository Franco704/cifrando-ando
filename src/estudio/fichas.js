/* Fichas para memorizar: las tarjetas de la cursada (capítulos 1 a 4) y, para el segundo parcial, las listas que se piden de memoria.
   { m: módulo, n: frente, f: dorso, d?: pista } */
import { TARJETAS } from './tarjetas.js';

const ol = (...xs) => `<ol>${xs.map((x) => `<li>${x}</li>`).join('')}</ol>`;

const SEGUNDO = [
  { m: 'm7', n: 'Niveles de seguridad', f: ol('0: física', '10: inicio de sesión', '20: contraseña', '30: contraseña y recursos', '40: integridad (el recomendado)', '50: máxima'), d: 'El 50 impacta en el rendimiento.' },
  { m: 'm7', n: 'Enfoque restrictivo', f: 'Need-to-know: cada usuario accede solo a lo necesario para su trabajo; todo lo demás excluido por defecto. Lo recomiendan los auditores.' },
  { m: 'm7', n: 'Clases de usuario del OS/400', f: ol('QSECOFR: oficial de seguridad', 'SECADM: administrador de seguridad', 'PGMR: programador', 'SYSOPR: operador', 'USER: usuario final') },
  { m: 'm7', n: 'GRTOBJAUT', f: 'USE: lectura. CHANGE: lectura y escritura. ALL: además vaciar y borrar.' },
  { m: 'm7', n: 'Permisos UNIX', f: 'Tres ternas rwx: propietario, grupo, otros. r = 4, w = 2, x = 1. Se aplica una sola terna.', d: '-rwxr--r-- = 744' },
  { m: 'm7', n: 'Kerberos', f: 'MIT, proyecto Athena. KAS (conoce las contraseñas), TGS (da billetes), billete (usuario, servidor, IP, marca temporal, duración, clave de sesión). Sesión de 8 horas.', d: 'La contraseña nunca viaja por la red.' },
  { m: 'm7', n: 'Métodos biométricos', f: ol('Voz: replay attack', 'Firma dinámica: tiempo, levantadas, ángulos', 'Huella: minucias (máx. 8 comunes, 30 a 40 por dedo)', 'Retina: vasculatura, infrarrojo', 'Iris: iriscode, 266 grados de libertad, menor falsa aceptación') },
  { m: 'm8', n: 'Riesgos en Internet', f: ol('Interrupción → disponibilidad', 'Intercepción → confidencialidad', 'Modificación → integridad', 'Fabricación → autenticidad') },
  { m: 'm8', n: 'Puertos conocidos', f: '21 FTP, 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS.' },
  { m: 'm8', n: 'Pirata, hacker y cracker', f: 'Pirata: copia software sin licencia (Bill Gates, 1976). Hacker: curioso, busca conocer. Cracker: rompe protecciones con fines no autorizados.' },
  { m: 'm8', n: 'Handshake de SSL', f: ol('Client Hello', 'Server Hello + certificado X.509 v3', 'Se elige el algoritmo más fuerte', 'El cliente verifica el certificado', 'Clave maestra cifrada con la pública del servidor', 'Claves de sesión simétricas', 'Finished', 'Datos cifrados') },
  { m: 'm8', n: 'SSL Record', f: 'MAC-DATA, ACTUAL-DATA, PADDING-DATA. Fragmenta (> 2¹⁴ bytes), comprime, autentica (hash + secuencia = MAC) y cifra.' },
  { m: 'm8', n: 'Ataque típico por capa OSI', f: ol('7 Aplicación: exploit', '6 Presentación: phishing', '5 Sesión: hijacking', '4 Transporte: reconocimiento, DoS', '3 Red: man-in-the-middle', '2 Enlace: spoofing', '1 Física: sniffing') },
  { m: 'm9', n: 'La tríada del malware', f: 'Virus: huésped sí, se replica. Gusano: sin huésped, se replica. Troyano: sin huésped, no se replica.' },
  { m: 'm9', n: 'Tipos de troyano', f: 'Backdoor, keylogger, banker, downloader, botnet, proxy, password stealer, dialer.' },
  { m: 'm9', n: 'Ecosistema del cibercrimen', f: ol('Engaño: spam y phishing', 'Infiltración: troyano downloader', 'Evasión: rootkit', 'Control: botnet', 'Monetización: spyware o ransomware') },
  { m: 'm9', n: 'Variantes del phishing', f: 'Pharming (DNS), pharming local (hosts), vishing (teléfono), smishing (SMS).' },
  { m: 'm9', n: 'Técnicas del antivirus', f: 'Scanning: identifica por firma, a posteriori. Heurística: detecta por comportamiento, falsos positivos. Integridad: avisa cambios en MBR, boot, FAT.' },
  { m: 'm9', n: 'Módulos del antivirus', f: 'Control: detectar, identificar, verificar integridad, administrar recursos. Respuesta: evitar, dar alarma, remover.' },
  { m: 'm9', n: 'Síntomas de infección', f: 'Lentitud, programas que tardan en cargar, accesos inesperados al disco, menos espacio o RAM sin causa, residentes desconocidos.' },
  { m: 'm10', n: 'Pasos de una auditoría', f: ol('Evaluar riesgos globales', 'Programa de auditoría', 'Reunir evidencia', 'Evaluar fortalezas y debilidades', 'Informe para la gerencia', 'Seguimiento') },
  { m: 'm10', n: 'Criterios de la investigación preliminar', f: 'Hechos, no opiniones. Causas, no efectos. Razones, no excusas. No confiar en la memoria. Criticar objetivamente.' },
  { m: 'm10', n: 'Interna contra externa', f: 'Interna: personal propio, menos objetiva, periódica. Externa: contratada, más objetiva, puntual.' },
  { m: 'm10', n: 'Áreas específicas', f: 'Explotación, desarrollo de proyectos, sistemas, comunicaciones y seguridad.' },
  { m: 'm10', n: 'Checklists', f: 'De rango (1 a 5): más precisa, exige uniformidad. Binaria (sí o no): menos dependiente del auditor, pierde matices. Nunca se lee en voz alta.' },
  { m: 'm10', n: 'Metodología del auditor', f: ol('Alcance y objetivos', 'Estudio inicial', 'Recursos', 'Plan y programas', 'Actividades', 'Informe final', 'Carta de presentación') },
  { m: 'm11', n: 'Ramas de la forensia', f: 'Computación forense, forensia en redes y forensia digital.' },
  { m: 'm11', n: 'Principio de Locard', f: 'Cada contacto deja un rastro. Transferencia directa o indirecta.' },
  { m: 'm11', n: 'Clasificación de la evidencia digital', f: 'Generada por computador (logs), almacenada en computador (documentos de personas) e híbrida.' },
  { m: 'm11', n: 'Admisibilidad de la evidencia', f: ol('Autenticidad', 'Confiabilidad', 'Suficiencia o completitud', 'Apego a las leyes') },
  { m: 'm11', n: 'Guías de buenas prácticas', f: 'RFC 3227, IOCE, DoJ 1 y 2, Hong Kong (ISFS), Reino Unido (ACPO), Australia (Standards Australia).' },
];

export const FICHAS = [...TARJETAS, ...SEGUNDO];
