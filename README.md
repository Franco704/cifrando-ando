# Cifrando Ando

Guía de estudio de **Seguridad Informática** (electiva de 3.er año, UTN-FRT; cátedra Zakhour, Arias y Carriles): https://franco704.github.io/cifrando-ando/

- **Primer parcial** (capítulos 1 a 4): propiedades de la información, tríada CIA, SGSI y PDCA, mecanismos, vulnerabilidades y amenazas; análisis de riesgo, R = P × C y PPPI; políticas de seguridad, ONTI y delito informático; plan integral de protección, validación de datos y dígitos verificadores; respaldo, almacenamiento, RAID y UPS; criptosistemas, cifrados clásicos, DES, 3DES, RSA, firma digital, hash, esteganografía y manejo de claves.
- **Segundo parcial** (capítulos 5 a 7): enfoques y niveles de seguridad, perfiles, permisos UNIX, Kerberos y biometría; seguridad en Internet, SSL y ataques por capa OSI; virus, gusanos, troyanos, ransomware, phishing y antivirus; auditoría de sistemas; informática forense y evidencia digital.
- **30 lecciones** con **182 preguntas**, cuestionario por módulo, simulacro por parcial, repaso de las falladas e **integral** con reloj (33 preguntas y 2 casos).
- **28 laboratorios** (`#/laboratorios`): PPPI de los TP, dígitos verificadores (CUIT, Luhn), embudo de validación y control de lote, estrategias de respaldo, RAID, César, Vigenère y transposición con su ataque, hash y efecto avalancha, RSA y firma digital, fuerza bruta de contraseñas, esteganografía LSB, permisos UNIX, Kerberos y el handshake de SSL paso a paso, umbral biométrico, antivirus con tres técnicas, matriz de riesgo, checklist de auditoría y verificación forense con hash, más ejercicios de clasificación.
- **Parciales modelo** (`#/parciales`): 4 exámenes resueltos (no hay parciales reales en el material).
- **TP resueltos** (`#/tps`): los 9 trabajos prácticos de la cartilla, 60 consignas.
- **Trabajo final guiado** (`#/trabajo-final`): auditoría web con DevTools sobre una API de práctica propia (`datos/usuarios.json`, datos ficticios), un XSS en un iframe aislado y una cookie de prueba.
- **Fichas** (`#/fichas`): 234 tarjetas que se dan vuelta, con autoevaluación.

No necesita instalación ni compilación: HTML, CSS y JavaScript con módulos ES. Como los navegadores no cargan módulos desde `file://`, levantá un servidor estático en la carpeta (`python3 -m http.server`) y abrí `http://localhost:8000`. El progreso se guarda en el navegador de cada persona (claves `si-*`).

Pruebas: `npm test` (Node 22 o superior). Prueban los motores de los laboratorios con casos conocidos (las tablas de los TP, el ejemplo de RSA con p = 61 y q = 53, el pasaporte de muestra de la ICAO 9303, los vectores de SHA) y validan todo el contenido.

## Agradecimientos

A **Daniel Escalante** (3K3), que compartió el material de la cursada: sus apuntes de clase de los siete capítulos, las tarjetas de estudio (de donde salen las fichas de los capítulos 1 a 4), el resumen del modelo OSI, las diapositivas, la cartilla de TP y los TP 1 y 2 de su grupo, base de su resolución (en el TP 1 se corrigió una PPPI: las fallas eléctricas dan 20, no 40).

A **Juana Vicente**, que compartió su resumen de la cursada (página *Apuntes*, `#/apuntes`; el PDF está en `apuntes/`).

## Cómo está organizado

El código cuenta de qué trata la materia (arquitectura *screaming*) y la interfaz sigue *atomic design*:

```
index.html                armazón: barra, índice, dock inferior en móvil
src/main.js               raíz de composición: rutas por hash y vistas
src/temario/              lecciones por parcial, catálogo e índice
src/riesgo/               R = P × C y PPPI
src/control/              dígitos verificadores (CUIT, Luhn, ICAO) y embudo de validación
src/respaldo/             estrategias de copia y RAID
src/cripto/               cifrados clásicos, RSA, hash, contraseñas y esteganografía
src/accesos/              permisos UNIX y umbral biométrico
src/malware/              antivirus de laboratorio
src/laboratorios/         la interfaz de cada laboratorio
src/examenes/             parciales modelo e integral
src/trabajos-practicos/   los 9 TP resueltos y el trabajo final
src/estudio/              progreso, preguntas, fichas y otras guías
src/vistas/               páginas
src/interfaz/             atomos/ (íconos, roseta de guilloché), moleculas/ (redacción), organismos/ (armazón)
styles/                   1-tokens → 2-base → 3-atomos → 4-moleculas → 5-organismos → 6-laboratorios → 7-plantillas
```

El diseño es *mobile-first*: en el celular todo se alcanza desde el dock (Inicio, Índice, Labs, Parciales, Repasar) y el cajón; desde 1024 px el índice queda fijo y desde 1280 px aparece el riel con las secciones de la lección. La identidad toma la **impresión de seguridad** de pasaportes y billetes: rosetas de guilloché (una por módulo), microtexto, tinta intaglio y una zona de lectura mecánica con dígitos de control reales. El tema oscuro es una **luz ultravioleta**: revela la tinta fluorescente oculta en el documento de la portada.
