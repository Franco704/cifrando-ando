// Las lecciones de cada capítulo, en orden de cursada.
import proteccion from './primer-parcial/proteccion-de-la-informacion.js';
import riesgo from './primer-parcial/analisis-de-riesgo.js';
import politicas from './primer-parcial/politicas-y-delitos.js';
import plan from './primer-parcial/plan-y-validacion.js';
import respaldo from './primer-parcial/respaldo-y-almacenamiento.js';
import encriptacion from './primer-parcial/encriptacion.js';
import accesos from './segundo-parcial/usuarios-y-accesos.js';
import redes from './segundo-parcial/internet-y-redes.js';
import malware from './segundo-parcial/malware.js';
import auditoria from './segundo-parcial/auditoria.js';
import forensia from './segundo-parcial/forensia.js';

export const LESSONS = [proteccion, riesgo, politicas, plan, respaldo, encriptacion, accesos, redes, malware, auditoria, forensia].flat();
