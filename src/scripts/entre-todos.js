/** La tela que un grupo sostiene entre todos: se infla, baja y hace saltar las figuras del logo. Funciones puras, sirven al construir y en el navegador. */
const n = (v) => Math.round(v * 10) / 10;
export const TELA = { cx: 720, borde: 322, ancho: 1230, gajos: 9 };
/* cuánto está inflada, de 0 a 1 */
export const aire = (t) => 0.5 - 0.5 * Math.cos(t * 1.55);
/** Un punto de la tela: u la recorre de lado a lado; v, del borde a la cima */
export const punto = (u, v, t) => {
  const { cx, borde, ancho } = TELA, alto = 112 + aire(t) * 92, a = (v * Math.PI) / 2, s = (u - 0.5) * 2;
  const x = cx + Math.sin((s * Math.PI) / 2) * (ancho / 2) * Math.cos(a) ** 0.82;
  const cuelga = Math.abs(Math.sin(u * Math.PI * 5)) * 13 * (1 - v), ola = Math.sin(u * 9 - t * 2.4) * 7 * Math.sin(v * Math.PI) + Math.sin(u * 5 + t * 1.7) * 4 * (1 - Math.abs(s));
  return [x, borde + cuelga - alto * Math.sin(a) + ola * (v > 0 ? 1 : 0.35)];
};
/** Un gajo de la tela, con una rendija a cada lado */
export const gajo = (i, t) => {
  const g = TELA.gajos, r = 0.0042, a = i / g + (i ? r : 0), b = (i + 1) / g - (i < g - 1 ? r : 0), p = [];
  for (let k = 0; k <= 6; k++) p.push(punto(a + ((b - a) * k) / 6, 0, t));
  for (let k = 1; k <= 8; k++) p.push(punto(b, (k / 8) * 0.93, t));
  for (let k = 8; k >= 1; k--) p.push(punto(a, (k / 8) * 0.93, t));
  return `M${p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`;
};
/* figura, lugar, tamaño, altura del salto, retraso */
export const SALTAN = [['c', 0.33, 25, 96, 0.35], ['t', 0.47, 30, 128, 0.1], ['r', 0.6, 22, 84, 0.5], ['c', 0.71, 15, 118, 0.2], ['r', 0.4, 13, 150, 0.62], ['t', 0.55, 15, 158, 0.42]];
/** Dónde va cada figura que salta: x, y y giro */
export const salto = ([, u, r, h, d], t) => {
  /* la altura de la tela justo debajo */
  const x = TELA.cx + (u - 0.5) * TELA.ancho * 0.9, lejos = (x - TELA.cx) / (TELA.ancho / 2), cima = TELA.borde - (112 + aire(t) * 92) * Math.sqrt(Math.max(0, 1 - lejos ** 2)) ** 1.1;
  const s = Math.max(0, Math.sin(t * 1.55 - 1.25 - d)) ** 1.15;
  return [n(x + Math.sin(t * 0.8 + d * 9) * 9), n(cima - r * 0.9 - s * h * 0.72), n(Math.sin(t * 0.9 + d * 7) * 24 + s * 40)];
};
