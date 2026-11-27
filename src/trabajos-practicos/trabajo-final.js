/* Trabajo final guiado: auditoría de seguridad de una aplicación web con las herramientas de desarrollo del navegador.
   Sigue el trabajo final de la cursada (DevTools: inspección, consola, red, respuestas HTTP, XSS, exposición de datos y sesiones),
   aplicado sobre una API de práctica propia de esta guía y una aplicación propia o con permiso escrito: nunca sobre cuentas de terceros. */
export const TRABAJO_FINAL = {
  titulo: 'Auditoría de seguridad web con DevTools',
  resumen: 'Usá las herramientas de desarrollo del navegador como lo haría un auditor: inspeccioná las respuestas HTTP de una API, encontrá los datos que se exponen de más, probá una inyección XSS en un entorno aislado, revisá cómo se guardan las sesiones y escribí el informe con el formato de la cátedra.',
  capitulos: '4, 5 y 7',
  hitos: [
    { t: 'Abrí las DevTools y ubicá cada pestaña', d: 'Ctrl + Shift + I (Cmd + Opt + I en Mac). Identificá Elements (inspección del HTML y el CSS en vivo), Console (JavaScript en tiempo real), Network (todas las solicitudes y respuestas), Application (cookies y almacenamiento) y Lighthouse (rendimiento y buenas prácticas).' },
    { t: 'Capturá el tráfico de la API de práctica', d: 'Con la pestaña Network abierta, tocá “Pedir el listado de usuarios” en el laboratorio de abajo. Seleccioná la solicitud <code>usuarios.json</code> y mirá Headers y Response.' },
    { t: 'Revisá las cabeceras', d: '¿Qué revelan sobre el servidor (tipo, versión)? ¿Hay Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options? Anotá cuáles faltan y qué riesgo implica cada ausencia.' },
    { t: 'Encontrá la exposición de datos', d: 'La pantalla muestra nombre y carrera, pero la respuesta trae más. Listá cada campo sensible que viaja sin necesidad (contraseñas, tokens, DNI, datos médicos) y clasificá el problema por la propiedad que compromete.' },
    { t: 'Probá la inyección de código (XSS)', d: 'El comentario de práctica ya trae una etiqueta <code>&lt;img&gt;</code> con un <code>onerror</code>: mirá qué hace en la versión vulnerable y en la segura, y probá tus propias variantes. Explicá por qué una ejecuta y la otra no, y qué haría una Content-Security-Policy.' },
    { t: 'Revisá la gestión de sesiones', d: 'En Application → Cookies, mirá la cookie de práctica <code>sesion_demo</code>: ¿es HttpOnly? ¿Secure? ¿SameSite? Desde la consola, probá <code>document.cookie</code>: si la ves, un XSS también la vería.' },
    { t: 'Clasificá los hallazgos con una matriz de riesgo', d: 'Para cada hallazgo, asigná probabilidad e impacto (como las matrices del Capítulo 7) y ordenalos.' },
    { t: 'Proponé las contramedidas', d: 'Para cada hallazgo, la mitigación concreta: HTTPS y HSTS; devolver solo los campos necesarios; contraseñas con hash y sal, nunca en una respuesta; sanitizar entradas y usar textContent; CSP; cookies HttpOnly, Secure y SameSite; rotación de tokens.' },
    { t: 'Repetí la auditoría sobre una aplicación tuya', d: 'Un TP de otra materia, tu portfolio o un sistema para el que tengas <strong>permiso escrito</strong>. Nunca sobre cuentas, perfiles o sistemas de terceros: eso es acceso indebido (Ley 26.388), aunque “solo mires” la pestaña Network.' },
    { t: 'Escribí el informe final', d: 'Con la metodología del auditor: alcance y objetivos (incluidas las materias omitidas), entorno, hallazgos con evidencia (capturas de Network), matriz de riesgo, recomendaciones priorizadas y seguimiento propuesto. Cerralo con la carta de presentación.' },
  ],
  entregables: ['Informe en PDF con alcance, hallazgos, evidencia, matriz de riesgo y recomendaciones.', 'Capturas de las pestañas Network y Application que respalden cada hallazgo.', 'La versión corregida del endpoint o del formulario (o pseudocódigo de la corrección).', 'Carta de presentación del informe.'],
  rubrica: [['Uso correcto de las DevTools y evidencia de cada hallazgo', 20], ['Identificación de datos expuestos, XSS y fallas de sesión', 25], ['Clasificación por propiedad afectada y matriz de riesgo', 15], ['Contramedidas concretas y priorizadas', 25], ['Informe con la metodología del auditor y alcance explícito', 15]],
};
