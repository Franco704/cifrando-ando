// Fortaleza de una contraseña por fuerza bruta: entropía = largo × log2(tamaño del alfabeto que usa).
export const CONJUNTOS = [
  { nombre: 'minúsculas', n: 27, re: /[a-zñ]/ },
  { nombre: 'mayúsculas', n: 27, re: /[A-ZÑ]/ },
  { nombre: 'números', n: 10, re: /\d/ },
  { nombre: 'símbolos', n: 33, re: /[^a-zA-ZñÑ\d]/ },
];

// Las más usadas en las filtraciones públicas: un ataque de diccionario las prueba primero
export const COMUNES = ['123456', '123456789', '12345678', 'password', 'qwerty', '111111', '12345', '1234567', '123123', 'abc123', '000000', 'iloveyou', 'admin', 'contraseña', 'contrasena', 'qwerty123', '1q2w3e4r', 'password1', 'boca', 'river', 'argentina', 'messi10', 'hola123', 'teamo', 'dragon', 'monkey', 'letmein', 'futbol', 'tucuman', 'utn2026'];

export function analizar(pwd) {
  const usados = CONJUNTOS.filter((c) => c.re.test(pwd));
  const alfabeto = usados.reduce((s, c) => s + c.n, 0);
  const largo = [...pwd].length;
  const bits = largo && alfabeto ? largo * Math.log2(alfabeto) : 0;
  const enDiccionario = COMUNES.includes(pwd.toLowerCase());
  return { largo, alfabeto, usados: usados.map((c) => c.nombre), bits, enDiccionario };
}

// Tiempo medio para acertar por fuerza bruta: la mitad del espacio de claves
export const segundosFuerzaBruta = (bits, intentosPorSegundo) => 2 ** (bits - 1) / intentosPorSegundo;

export function formatearTiempo(s) {
  if (!Number.isFinite(s)) return 'más que la edad del universo';
  const u = [['año', 31557600], ['día', 86400], ['hora', 3600], ['minuto', 60], ['segundo', 1]];
  if (s < 1) return 'menos de un segundo';
  if (s > 31557600 * 1e9) return 'más de mil millones de años';
  const [n, v] = u.find(([, v]) => s >= v);
  const k = Math.floor(s / v);
  return `${k.toLocaleString('es-AR')} ${n}${k === 1 ? '' : 's'}`;
}
