// Átomo: íconos de trazo (24×24). Siempre decorativos: el texto o el aria-label del control dice qué hacen.
const P = {
  menu: 'M4 7h16M4 12h16M4 17h10',
  cerrar: 'M6 6l12 12M18 6L6 18',
  uv: 'M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  inicio: 'M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z',
  indice: 'M5 6h2M10 6h9M5 12h2M10 12h9M5 18h2M10 18h9',
  laboratorios: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7 15h10',
  parciales: 'M6 3h9l3 3v15H6zM9 11l2 2 4-4M9 17h6',
  tps: 'M5 4h10l4 4v12H5zM8 11h8M8 15h8M8 19h5',
  final: 'M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7zM9 12l2 2 4-4',
  fichas: 'M4 7h12v13H4zM8 4h12v13',
  integral: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  repasar: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4',
  apuntes: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',
  simulacro: 'M7 3h10v18H7zM10 8h4M10 12h4M10 16h2',
};
export const icono = (n, tam = 20) => `<svg viewBox="0 0 24 24" width="${tam}" height="${tam}" aria-hidden="true" focusable="false"><path d="${P[n]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
