/** Un brazo robótico que dibuja sobre el muro. Funciones puras: sirven igual al construir la página y en el navegador. */
const n = (v) => Math.round(v * 10) / 10;
export const BRAZO = { hombro: [1086, 560], largo1: 452, largo2: 430, lapiz: [96, -34], lienzo: { x: 520, y: 352, r: 262 } };

/** Dónde quedan el codo y la muñeca para que la punta del lápiz llegue a [x, y] */
export const postura = ([x, y]) => {
  const { hombro: [hx, hy], largo1: a, largo2: b, lapiz } = BRAZO;
  let mx = x + lapiz[0], my = y + lapiz[1];
  const lejos = Math.hypot(mx - hx, my - hy), d = Math.min(a + b - 3, Math.max(Math.abs(a - b) + 60, lejos)), hacia = Math.atan2(my - hy, mx - hx);
  mx = hx + Math.cos(hacia) * d; my = hy + Math.sin(hacia) * d;
  const abre = Math.acos((a * a + d * d - b * b) / (2 * a * d)), g = hacia + abre;
  return { codo: [hx + Math.cos(g) * a, hy + Math.sin(g) * a], muneca: [mx, my], punta: [mx - lapiz[0], my - lapiz[1]] };
};

/** Una pieza del brazo: dos círculos unidos por sus tangentes */
export const eslabon = ([x1, y1], [x2, y2], r1, r2) => {
  const d = Math.hypot(x2 - x1, y2 - y1) || 1, g = Math.atan2(y2 - y1, x2 - x1), q = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) / d)));
  const en = (x, y, r, a) => `${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}`;
  return `M${en(x1, y1, r1, g + q)}A${r1} ${r1} 0 1 1 ${en(x1, y1, r1, g - q)}L${en(x2, y2, r2, g - q)}A${r2} ${r2} 0 0 1 ${en(x2, y2, r2, g + q)}Z`;
};
/** El cable que cuelga entre las articulaciones */
export const cable = (codo, muneca) => {
  const [hx, hy] = BRAZO.hombro, m = [(codo[0] + muneca[0]) / 2, (codo[1] + muneca[1]) / 2];
  return `M${n(hx + 34)} ${n(hy - 20)}C${n(hx + 96)} ${n((hy + codo[1]) / 2)} ${n(codo[0] + 104)} ${n(codo[1] + 24)} ${n(codo[0] + 12)} ${n(codo[1] - 54)}S${n(m[0] + 20)} ${n(m[1] - 84)} ${n(muneca[0] + 6)} ${n(muneca[1] - 22)}`;
};

/* Los dibujos: cada trazo es una lista de puntos entre -1 y 1. El lápiz se levanta entre uno y otro. */
const arco = (cx, cy, rx, ry, de, a, pasos = 10) => Array.from({ length: pasos + 1 }, (_, i) => { const g = de + ((a - de) * i) / pasos; return [cx + Math.cos(g) * rx, cy + Math.sin(g) * ry]; });
const PI = Math.PI;
const punta5 = (i) => [Math.cos(-PI / 2 + i * PI * 0.8) * 0.96, Math.sin(-PI / 2 + i * PI * 0.8) * 0.96 + 0.06];
export const DIBUJOS = [
  { nombre: 'cohete', suave: true, trazos: [ /* cuando está listo, despega */
    [[-0.3, 0.5], [-0.38, 0.05], [-0.27, -0.45], [0, -0.92], [0.27, -0.45], [0.38, 0.05], [0.3, 0.5], [0, 0.55], [-0.3, 0.5]],
    arco(0, -0.18, 0.16, 0.16, -PI / 2, PI * 1.5, 14), [[-0.36, 0.12], [-0.66, 0.42], [-0.66, 0.74], [-0.3, 0.5]], [[0.36, 0.12], [0.66, 0.42], [0.66, 0.74], [0.3, 0.5]],
    [[-0.17, 0.6], [-0.2, 0.78], [-0.08, 0.76], [0, 0.98], [0.08, 0.76], [0.2, 0.78], [0.17, 0.6]],
  ] },
  { nombre: 'retrato', suave: true, trazos: [ /* el retrato de la niña que está mirando */
    [[-0.64, -0.04], [-0.64, 0.3], [-0.52, 0.62], [-0.28, 0.86], [0, 0.94], [0.28, 0.86], [0.52, 0.62], [0.64, 0.3], [0.64, -0.04]],
    [[-0.64, -0.04], [-0.7, -0.4], [-0.46, -0.78], [0, -0.94], [0.46, -0.78], [0.7, -0.4], [0.64, -0.04], [0.42, -0.4], [0.1, -0.52]],
    [[0.1, -0.52], [-0.18, -0.24], [-0.64, -0.04]],
    [[-0.56, -0.66], [-0.86, -0.86], [-1.16, -0.6], [-1.08, -0.16], [-1.2, 0.12], [-0.9, -0.02], [-0.82, -0.34], [-0.68, -0.44]],
    arco(-0.28, 0.16, 0.12, 0.1, PI * 1.05, PI * 1.95, 6), arco(0.28, 0.16, 0.12, 0.1, PI * 1.05, PI * 1.95, 6),
    [[0.02, 0.2], [-0.06, 0.38], [0.05, 0.42]], arco(0, 0.48, 0.28, 0.22, PI * 0.93, PI * 0.07, 9),
  ] },
  { nombre: 'estrella', suave: false, trazos: [[0, 1, 2, 3, 4, 5].map(punta5)] }, /* una estrella, sin levantar el lápiz */
];
/** El recorrido completo de un dibujo, en puntos seguidos: [x, y, pinta] */
export const recorrido = ({ suave, trazos }, paso = 7) => {
  const { x, y, r } = BRAZO.lienzo, sale = [], poner = (a, b, pinta) => { const k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / paso)); for (let i = 1; i <= k; i++) sale.push([a[0] + ((b[0] - a[0]) * i) / k, a[1] + ((b[1] - a[1]) * i) / k, pinta]); };
  let fin = null;
  for (const trazo of trazos) {
    const p = trazo.map(([a, b]) => [x + a * r, y + b * r]);
    if (fin) poner(fin, p[0], false); else sale.push([...p[0], false]);
    let antes = p[0];
    for (let i = 0; i < p.length - 1; i++) {
      const b = p[i], c = p[i + 1], a = suave ? p[i - 1] ?? b : b, e = suave ? p[i + 2] ?? c : c;
      const k = suave ? Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 6)) : 1;
      for (let j = 1; j <= k; j++) {
        const t = j / k, t2 = t * t, t3 = t2 * t;
        const q = suave ? [0, 1].map((z) => 0.5 * (2 * b[z] + (c[z] - a[z]) * t + (2 * a[z] - 5 * b[z] + 4 * c[z] - e[z]) * t2 + (3 * b[z] - a[z] - 3 * c[z] + e[z]) * t3)) : c;
        poner(antes, q, true); antes = q;
      }
    }
    fin = p.at(-1);
  }
  return sale;
};
/** Lo pintado hasta el punto `hasta` */
export const tinta = (puntos, hasta = puntos.length) => {
  let d = '';
  for (let i = 1; i < hasta; i++) {
    if (!puntos[i][2]) continue;
    if (!d || !puntos[i - 1][2]) d += `M${n(puntos[i - 1][0])} ${n(puntos[i - 1][1])}`;
    d += `L${n(puntos[i][0])} ${n(puntos[i][1])}`;
  }
  return d;
};
