// Análisis de riesgo cuantitativo de la cátedra: R = P × C y la Pérdida Potencial Por Incidencia de los TP 1 y 2.
export const riesgoAnual = (probabilidadPorAnio, costo) => probabilidadPorAnio * costo;

// P.P.P.I. = (factor de riesgo × pérdida potencial) / 1.000
export const pppi = (factor, perdida) => (factor * perdida) / 1000;

// Calcula el PPPI de cada fila y ordena de mayor a menor (a igual PPPI, conserva el orden original)
export const ordenarPorPppi = (filas) => filas
  .map((f, i) => ({ ...f, pppi: pppi(f.factor, f.perdida), i }))
  .sort((a, b) => b.pppi - a.pppi || a.i - b.i)
  .map(({ i, ...f }) => f);

// Tablas de los enunciados (cartilla de trabajos prácticos 2023)
export const TP1 = [
  { riesgo: 'Inundación', factor: 1, perdida: 20000 },
  { riesgo: 'Robo común', factor: 2, perdida: 20000 },
  { riesgo: 'Errores de carga de datos', factor: 2, perdida: 25000 },
  { riesgo: 'Accesos no autorizados', factor: 3, perdida: 50000 },
  { riesgo: 'Fraude', factor: 3, perdida: 15000 },
  { riesgo: 'Virus', factor: 3, perdida: 5000 },
  { riesgo: 'Fuego', factor: 1, perdida: 20000 },
  { riesgo: 'Fallas en el sistema de alimentación eléctrica', factor: 2, perdida: 10000 },
  { riesgo: 'Fallas de sistemas de terceros instalados', factor: 4, perdida: 25000 },
];
export const TP2 = [
  { riesgo: 'Caída del sistema', factor: 1, perdida: 15000 },
  { riesgo: 'Sustracción de información', factor: 2, perdida: 30000 },
  { riesgo: 'Borrar información', factor: 1, perdida: 10000 },
  { riesgo: 'Errores de carga de datos', factor: 5, perdida: 10000 },
  { riesgo: 'Pérdida de documentación', factor: 1, perdida: 40000 },
  { riesgo: 'Mala aireación', factor: 2, perdida: 5000 },
  { riesgo: 'Falla en la conectividad de la red informática', factor: 2, perdida: 10000 },
  { riesgo: 'Fallas en los formularios y documentación administrada', factor: 2, perdida: 10000 },
  { riesgo: 'Multas por vencimiento de licencias', factor: 4, perdida: 5000 },
];
