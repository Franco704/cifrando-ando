// Permisos de UNIX/Linux: la cadena rwx de tres ternas (propietario, grupo, otros) y su forma octal.
export function aOctal(sim) {
  const s = sim.length === 10 ? sim.slice(1) : sim;
  if (!/^[r-][w-][x-][r-][w-][x-][r-][w-][x-]$/.test(s)) return null;
  return [0, 3, 6].map((i) => (s[i] === 'r' ? 4 : 0) + (s[i + 1] === 'w' ? 2 : 0) + (s[i + 2] === 'x' ? 1 : 0)).join('');
}

export function aSimbolico(oct) {
  if (!/^[0-7]{3}$/.test(oct)) return null;
  return [...oct].map((d) => `${d & 4 ? 'r' : '-'}${d & 2 ? 'w' : '-'}${d & 1 ? 'x' : '-'}`).join('');
}

// ¿Puede `usuario` (con sus grupos) hacer `accion` (r, w o x) sobre el archivo? Se aplica UNA sola terna, la primera que corresponde.
export function puede(archivo, usuario, accion) {
  const s = aSimbolico(archivo.octal) || '';
  if (usuario.nombre === 'root') return { terna: 'root', ok: accion !== 'x' || s.includes('x'), motivo: 'root saltea los permisos de lectura y escritura.' };
  const terna = usuario.nombre === archivo.propietario ? 0 : usuario.grupos.includes(archivo.grupo) ? 1 : 2;
  const bits = s.slice(terna * 3, terna * 3 + 3);
  const ok = bits.includes(accion);
  return { terna: ['propietario', 'grupo', 'otros'][terna], bits, ok };
}
