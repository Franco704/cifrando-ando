// Estrategias de respaldo (total, incremental, diferencial): qué copia cada día y qué hace falta para restaurar.
// shortcut: supone que cada día se modifican archivos distintos (los cambios no se pisan); alcanza para comparar estrategias.
export function simular(estrategia, { base, cambios }) {
  const copias = [];
  let desdeTotal = 0;   // MB modificados desde la última copia total
  cambios.forEach((mb, i) => {
    const dia = i + 1;
    const total = estrategia === 'total' || dia === 1;
    if (total) { copias.push({ dia, tipo: 'total', mb: base + cambios.slice(0, i + 1).reduce((a, b) => a + b, 0) }); desdeTotal = 0; return; }
    desdeTotal += mb;
    copias.push(estrategia === 'incremental' ? { dia, tipo: 'incremental', mb } : { dia, tipo: 'diferencial', mb: desdeTotal });
  });
  return { copias, espacio: copias.reduce((a, c) => a + c.mb, 0) };
}

// Copias necesarias para restaurar el estado del final del día `dia`
export function paraRestaurar(copias, dia) {
  const hasta = copias.filter((c) => c.dia <= dia);
  const ultimaTotal = hasta.findLastIndex((c) => c.tipo === 'total');
  if (ultimaTotal < 0) return [];
  const resto = hasta.slice(ultimaTotal + 1);
  const dif = resto.findLast((c) => c.tipo === 'diferencial');
  return [hasta[ultimaTotal], ...(dif ? [dif] : resto.filter((c) => c.tipo === 'incremental'))];
}

// RAID: capacidad útil y discos que puede perder sin perder datos
export function raid(nivel, discos, tam) {
  const n = discos;
  switch (String(nivel)) {
    case '0': return { util: n * tam, tolera: 0, minimo: 2 };
    case '1': return { util: tam, tolera: n - 1, minimo: 2 };
    case '5': return { util: (n - 1) * tam, tolera: 1, minimo: 3 };
    case '10': return { util: (Math.floor(n / 2)) * tam, tolera: 1, minimo: 4, nota: 'Tolera uno por cada espejo, pero no los dos discos del mismo par.' };
    default: throw new Error(`RAID ${nivel} no está en el laboratorio`);
  }
}
