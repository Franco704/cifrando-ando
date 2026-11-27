/* Temario: los dos parciales y sus 11 módulos, siguiendo los 7 capítulos de la cátedra (Zakhour, Arias, Carriles; UTN-FRT).
   El reparto entre parciales sigue a los resúmenes de la cursada: capítulos 1 a 4 en el primero; 5 a 7 en el segundo.
   cap = capítulo de la cátedra; tp = trabajos prácticos de la cartilla 2023 que lo ejercitan. */
export const PARCIALES = [
  { id: 'p1', title: 'Primer parcial', name: 'Protección, riesgo, políticas, respaldos y cifrado' },
  { id: 'p2', title: 'Segundo parcial', name: 'Accesos, Internet, malware, auditoría y forensia' },
];

export const MODULOS = [
  { id: 'm1', unit: 'p1', cap: '1', tp: '1', title: 'Protección de la información', blurb: 'propiedades, contingencias, tríada CIA, SGSI y PDCA, mecanismos, vulnerabilidades y amenazas' },
  { id: 'm2', unit: 'p1', cap: '1', tp: '1 y 2', title: 'Análisis de riesgo', blurb: 'R = P × C, PPPI, funciones de control, valoración, metodologías y medidas de protección' },
  { id: 'm3', unit: 'p1', cap: '2', tp: '3 y 4', title: 'Políticas de seguridad y delito informático', blurb: 'principios, modelo de seguridad, ISO, COBIT, ONTI, fraude, sabotaje, hackers y crackers' },
  { id: 'm4', unit: 'p1', cap: '3', tp: '3', title: 'Plan de protección y validación', blurb: 'las tres instancias, medidas de control, el embudo de validación, dígitos verificadores y controles de salida' },
  { id: 'm5', unit: 'p1', cap: '3', tp: '6', title: 'Respaldo, almacenamiento y energía', blurb: 'copias total, incremental y diferencial, plan de respaldo, RAID, DAS, NAS, SAN y UPS' },
  { id: 'm6', unit: 'p1', cap: '4', tp: '5', title: 'Encriptación', blurb: 'criptosistemas, cifrados clásicos, DES, 3DES, RSA, firma digital, hash, esteganografía y claves' },
  { id: 'm7', unit: 'p2', cap: '5', tp: '4 y 7', title: 'Usuarios, accesos y biometría', blurb: 'enfoques y niveles de seguridad, grupos y perfiles, permisos UNIX, Kerberos y sistemas biométricos' },
  { id: 'm8', unit: 'p2', cap: '5', tp: '7 y 8', title: 'Seguridad en Internet y redes', blurb: 'riesgos, IP y puertos, atacantes, componentes de red, SSL/TLS y ataques por capa del modelo OSI' },
  { id: 'm9', unit: 'p2', cap: '6', tp: '—', title: 'Virus y códigos maliciosos', blurb: 'virus, gusanos, troyanos, rootkits, ransomware, phishing, hoax, antivirus y defensa en profundidad' },
  { id: 'm10', unit: 'p2', cap: '7', tp: '9', title: 'Auditoría de sistemas', blurb: 'planeación, interna y externa, alcance, áreas, matrices de riesgo, checklists, trazas y metodología' },
  { id: 'm11', unit: 'p2', cap: '7', tp: '9', title: 'Informática forense', blurb: 'ramas, principio de Locard, evidencia digital, admisibilidad, cadena de custodia y guías de buenas prácticas' },
];
