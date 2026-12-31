/** Lo que se mueve en la página de agencias. Con menos movimiento, o sin JavaScript, cada pieza queda completa. */
import { BRAZO, DIBUJOS, cable, eslabon, postura, recorrido, tinta } from './brazo.js';
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (t) => { t = entre(t); return t * t * (3 - 2 * t); };

/** Corre mientras el elemento se ve en pantalla */
const correr = (el, paso) => {
  let visible = false, cuadro = 0, antes = 0;
  const vuelta = (ahora) => { cuadro = 0; paso(antes ? Math.min(0.05, (ahora - antes) / 1000) : 0); antes = ahora; if (visible && !document.hidden) cuadro = requestAnimationFrame(vuelta); else antes = 0; };
  const seguir = () => { if (visible && !cuadro) cuadro = requestAnimationFrame(vuelta); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(el);
  document.addEventListener('visibilitychange', seguir);
};

/* El brazo: dibuja solo, y si alguien acerca el cursor o el dedo, lo sigue */
if (!quieto) document.querySelectorAll('[data-brazo]').forEach((svg) => {
  const pieza = (n) => svg.querySelector(`[data-pieza="${n}"]`), piezas = [1, 2, 3, 4].map(pieza), giros = [...svg.querySelectorAll('[data-giro]')];
  const hilo = svg.querySelector('[data-cable]'), viva = svg.querySelector('[data-tinta]'), seca = svg.querySelector('[data-seca]');
  const dibujos = DIBUJOS.map((d) => recorrido(d));
  let cual = 0, va = dibujos[0].length, espera = 2.6, mano = dibujos[0].at(-1).slice(0, 2), meta = null, sinMano = 9, rastro = [];
  const poner = ([x, y]) => {
    const { codo, muneca, punta } = postura([x, y]);
    piezas[0].setAttribute('d', eslabon(BRAZO.hombro, codo, 62, 44)); piezas[1].setAttribute('d', eslabon(codo, muneca, 46, 24));
    piezas[2].setAttribute('d', eslabon(muneca, [punta[0] + 30, punta[1] - 11], 20, 10)); piezas[3].setAttribute('d', eslabon([punta[0] + 34, punta[1] - 12], punta, 11, 3));
    hilo.setAttribute('d', cable(codo, muneca));
    giros[1].setAttribute('transform', `translate(${codo[0]} ${codo[1]})`); giros[2].setAttribute('transform', `translate(${muneca[0]} ${muneca[1]})`);
    return punta;
  };
  /* lo dibujado se borra despacio mientras empieza lo siguiente */
  const guardar = (despega) => {
    seca.setAttribute('d', viva.getAttribute('d')); viva.setAttribute('d', ''); seca.classList.remove('despega'); seca.classList.add('queda');
    void seca.getBoundingClientRect(); seca.classList.remove('queda'); if (despega) seca.classList.add('despega');
  };
  const pasoSolo = (dt) => {
    const p = dibujos[cual];
    if (va >= p.length) {
      espera -= dt;
      if (espera <= 0) { guardar(DIBUJOS[cual].nombre === 'cohete'); cual = (cual + 1) % dibujos.length; va = 0; espera = 2.8; }
      return;
    }
    /* antes de empezar, el lápiz viaja hasta el primer punto */
    const [x, y] = p[Math.floor(va)], lejos = Math.hypot(x - mano[0], y - mano[1]);
    if (va === 0 && lejos > 14) { const k = Math.min(1, (820 * dt) / lejos); mano = [mano[0] + (x - mano[0]) * k, mano[1] + (y - mano[1]) * k]; poner(mano); return; }
    va = Math.min(p.length, Math.max(1, va) + (p[Math.floor(va)][2] ? 78 : 150) * dt);
    const i = Math.min(p.length - 1, Math.floor(va)); mano = p[i].slice(0, 2);
    viva.setAttribute('d', tinta(p, i + 1)); poner(mano);
  };
  const pasoMano = (dt) => {
    sinMano += dt;
    if (meta) { const k = 1 - Math.exp(-dt * 11); mano = poner([mano[0] + (meta[0] - mano[0]) * k, mano[1] + (meta[1] - mano[1]) * k]); }
    const u = rastro.at(-1);
    if (!u || Math.hypot(u[0] - mano[0], u[1] - mano[1]) > 5) rastro.push([...mano, rastro.length > 0]);
    if (rastro.length > 260) rastro.shift();
    viva.setAttribute('d', tinta(rastro));
    if (sinMano > 2.2) { guardar(); rastro = []; meta = null; cual = (cual + 1) % dibujos.length; va = 0; espera = 2.8; }
  };
  correr(svg, (dt) => (meta ? pasoMano(dt) : pasoSolo(dt)));
  const seguirMano = (e) => {
    const m = svg.getScreenCTM(); if (!m) return;
    const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    if (!meta) guardar();
    meta = [entre(q.x, 150, 960), entre(q.y, 30, 700)]; sinMano = 0;
  };
  svg.addEventListener('pointermove', seguirMano, { passive: true }); svg.addEventListener('pointerdown', seguirMano, { passive: true });
});

/* El muro de luces: una sola cuadrícula de puntos y una función para cada manera de participar */
const segmento = (x, y, x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, k = entre(((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)); return Math.hypot(x - x1 - dx * k, y - y1 - dy * k); };
/* x va de 0 a `a` (ancho entre alto), y va de 0 a 1. `m` es la mano de quien visita, o null */
const MODOS = {
  acercarse: { estado: () => ({ x: 0.5, y: 0.5 }), paso: (e, { t, dt, a, m }) => {
    const tx = m ? m[0] : a * (0.5 + Math.sin(t * 0.55) * 0.42), ty = m ? m[1] : 0.55 + Math.sin(t * 0.9) * 0.12, k = 1 - Math.exp(-dt * 5);
    e.x += (tx - e.x) * k; e.y += (ty - e.y) * k;
    return (x, y) => { const d = Math.hypot(x - e.x, y - e.y); return entre(1.05 - d / 0.36) ** 1.4 + (d > 0.36 ? 0.14 * entre(Math.cos((d - t * 0.35) * 26)) * entre(1 - (d - 0.36) * 1.6) : 0); };
  } },
  tocar: { estado: () => ({ ondas: [], falta: 0 }), paso: (e, { t, dt, a, toques }) => {
    e.falta -= dt; toques.forEach((q) => { e.ondas.push([...q, t]); e.falta = 2.4; });
    if (e.falta <= 0) { e.ondas.push([a * (0.15 + Math.random() * 0.7), 0.15 + Math.random() * 0.7, t]); e.falta = 1.1; }
    e.ondas = e.ondas.filter((o) => t - o[2] < 2.6);
    return (x, y) => { let v = 0; for (const [ox, oy, o] of e.ondas) { const s = t - o, d = Math.hypot(x - ox, y - oy); v = Math.max(v, entre(1 - Math.abs(d - s * 0.42) / 0.055) * entre(1 - s / 2.6), entre(1 - d / 0.07) * entre(1 - s * 1.2)); } return v; };
  } },
  ruido: { estado: () => ({ v: [] }), paso: (e, { t, a, m }) => {
    const grito = m ? entre(1.15 - m[1]) : 0.35 + 0.65 * Math.max(0, Math.sin(t * 0.8)) ** 2;
    return (x, y) => { const c = Math.round(x * 24), s = 0.5 + 0.5 * Math.sin(c * 1.9 + t * 5.3) * Math.sin(c * 0.7 - t * 3.1), alto = (0.07 + s * 0.4 * grito) * (0.45 + 0.55 * Math.sin((x / a) * Math.PI)), d = Math.abs(y - 0.5); return d < alto ? 0.45 + 0.55 * (d / alto) : 0; };
  } },
  latido: { estado: () => ({ f: 0, ondas: [] }), paso: (e, { t, dt, a, m }) => {
    const antes = e.f; e.f += dt * (m ? 1.75 : 1.15); if (Math.floor(e.f) !== Math.floor(antes)) e.ondas.push(t);
    e.ondas = e.ondas.filter((o) => t - o < 2.4);
    const u = e.f % 1, golpe = Math.exp(-((u - 0.06) ** 2) / 0.0022) + 0.6 * Math.exp(-((u - 0.26) ** 2) / 0.0032), g = 0.235 * (1 + golpe * 0.17);
    return (x, y) => { const p = Math.abs(x - a / 2) / g, q = (0.52 - y) / g, dentro = Math.hypot(p - 0.53, q - 0.35) < 0.56 || (p < 0.88 * (q + 1.1) && (q < 0 || (q < 0.35 && p < 0.53))); if (dentro) return 0.62 + golpe * 0.38; const d = Math.hypot(x - a / 2, y - 0.5); let v = 0; for (const o of e.ondas) v = Math.max(v, entre(1 - Math.abs(d - 0.22 - (t - o) * 0.36) / 0.035) * entre(1 - (t - o) / 2.4) * 0.6); return v; };
  } },
  cuerpo: { estado: () => ({ x: null, b: 0 }), paso: (e, { t, dt, a, m }) => {
    e.x ??= a / 2; const k = 1 - Math.exp(-dt * 6), tx = m ? entre(m[0], 0.3, a - 0.3) : a * (0.5 + Math.sin(t * 0.6) * 0.16), tb = m ? entre(1 - m[1]) * 2.3 - 0.75 : Math.sin(t * 1.7) * 0.95 + 0.35;
    e.x += (tx - e.x) * k; e.b += (tb - e.b) * k;
    const s = Math.sin(t * 3.4) * 0.02, X = e.x, partes = [];
    const cuello = [X + s, 0.33], cadera = [X - s, 0.6];
    partes.push([...cuello, ...cadera, 0.062], [cadera[0], 0.6, X - 0.1 - s, 0.79, 0.036], [X - 0.1 - s, 0.79, X - 0.15, 0.97, 0.03], [cadera[0], 0.6, X + 0.1 - s, 0.79, 0.036], [X + 0.1 - s, 0.79, X + 0.15, 0.97, 0.03]);
    for (const l of [-1, 1]) { const g = e.b + (l > 0 ? 0 : Math.sin(t * 2.3) * 0.12), cx = cuello[0] + l * (0.05 + Math.cos(g * 0.6) * 0.13), cy = 0.35 - Math.sin(g * 0.6) * 0.13; partes.push([cuello[0] + l * 0.05, 0.35, cx, cy, 0.031], [cx, cy, cx + l * Math.cos(g * 0.6 + 0.45) * 0.13, cy - Math.sin(g * 0.6 + 0.45) * 0.13, 0.027]); }
    return (x, y) => { let d = Math.hypot(x - cuello[0] - s, y - 0.16) - 0.062; for (const p of partes) d = Math.min(d, segmento(x, y, p[0], p[1], p[2], p[3]) - p[4]); return d < 0 ? 1 : 0.35 * entre(1 - d / 0.11); };
  } },
  celular: { estado: () => ({ l: [], falta: 0 }), paso: (e, { t, dt, a, toques }) => {
    e.falta -= dt; const suma = (x, y) => e.l.push({ x, y, t, r: 0.06 + Math.random() * 0.045, f: Math.floor(Math.random() * 3) });
    toques.forEach((q) => suma(...q)); if (e.falta <= 0) { suma(a * (0.06 + Math.random() * 0.88), 0.08 + Math.random() * 0.74); e.falta = 0.34; }
    e.l = e.l.filter((o) => t - o.t < 6.5);
    const vivas = e.l.map((o) => { const s = t - o.t, sube = suave(s / 0.9); return { x: o.x, y: 1.05 + (o.y - 1.05) * sube, r: 0.022 + (o.r - 0.022) * suave((s - 0.7) / 0.5), v: entre((6.5 - s) / 1.4), f: s < 0.8 ? 0 : o.f }; });
    return (x, y) => { let v = 0; for (const o of vivas) { const dx = Math.abs(x - o.x), dy = y - o.y; if (dx > 0.11 || Math.abs(dy) > 0.11) continue; const d = o.f === 1 ? Math.max(dx, Math.abs(dy)) : o.f === 2 ? Math.max(dy, dx * 0.9 - dy * 0.52) : Math.hypot(dx, dy); if (d < o.r) v = Math.max(v, o.v); } return v; };
  } },
};
document.querySelectorAll('[data-muro]').forEach((muro) => {
  const lienzo = muro.querySelector('canvas'), c = lienzo.getContext('2d'), marco = lienzo.parentElement;
  let modo = 'acercarse', estado = MODOS[modo].estado(), t = 3, W = 0, H = 0, puntos = [], mano = null, toques = [], v = new Float32Array(0);
  const armar = () => {
    W = lienzo.clientWidth; H = lienzo.clientHeight; if (!W || !H) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), paso = entre(W / 46, 10, 19), nx = Math.floor(W / paso), ny = Math.floor(H / paso), ox = (W - (nx - 1) * paso) / 2, oy = (H - (ny - 1) * paso) / 2;
    lienzo.width = W * dpr; lienzo.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    puntos = Array.from({ length: nx * ny }, (_, i) => [ox + (i % nx) * paso, oy + Math.floor(i / nx) * paso]); puntos.r = paso * 0.42; v = new Float32Array(puntos.length);
  };
  const colores = Array.from({ length: 12 }, (_, i) => { const u = i / 11, m = (a, b, k) => Math.round(a + (b - a) * k), de = u < 0.6 ? [[42, 78, 100], [250, 146, 9], u / 0.6] : [[250, 146, 9], [255, 236, 206], (u - 0.6) / 0.4]; return `rgb(${[0, 1, 2].map((k) => m(de[0][k], de[1][k], de[2])).join()})`; });
  const pintar = (dt, directo) => {
    if (!W) armar(); if (!W) return;
    const f = MODOS[modo].paso(estado, { t, dt, a: W / H, m: mano, toques }); toques = [];
    c.clearRect(0, 0, W, H); const sigue = directo ? 1 : 1 - Math.exp(-dt * 13), lotes = colores.map(() => []);
    puntos.forEach(([x, y], i) => { v[i] += (entre(f(x / H, y / H)) - v[i]) * sigue; lotes[Math.min(11, Math.floor(v[i] * 11.99))].push(i); });
    lotes.forEach((l, k) => { if (!l.length) return; c.fillStyle = colores[k]; c.beginPath(); for (const i of l) { const r = puntos.r * (0.3 + v[i] * 0.7), [x, y] = puntos[i]; c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.29); } c.fill(); });
  };
  const quieta = () => { estado = MODOS[modo].estado(); for (let i = 0; i < 40; i++) { t += 0.05; pintar(0.05, true); } };
  /* La frase: cada ranura tiene varias palabras. La última dice qué hace la gente, y con eso cambia el muro */
  const elegir = (n) => { modo = n; estado = MODOS[modo].estado(); mano = null; if (quieto) quieta(); };
  const ranuras = [...muro.querySelectorAll('[data-ranura]')].map((b) => ({ b, lista: JSON.parse(b.dataset.ranura), va: 0 }));
  const enlace = muro.querySelector('[data-idea]'), lee = muro.querySelector('[data-lee]'), saludo = enlace.href.split('?text=')[0];
  const poner = (r, va) => {
    r.va = va % r.lista.length; const [texto, n] = [r.lista[r.va]].flat(); r.b.textContent = texto; if (n) elegir(n);
    if (!quieto) r.b.animate([{ opacity: 0, transform: 'translateY(0.35em)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  };
  const contar = () => { const [a, b, d] = ranuras.map((r) => r.b.textContent), idea = `¿Y si ${a} ${b} cuando ${d}?`; lee.textContent = idea; enlace.href = `${saludo}?text=${encodeURIComponent(`Hola, trabajo en una agencia y me quedé pensando: ${idea}`)}`; };
  ranuras.forEach((r) => r.b.addEventListener('click', () => { poner(r, r.va + 1); contar(); }));
  muro.querySelector('[data-otra]').addEventListener('click', () => { ranuras.forEach((r) => poner(r, r.va + 1 + Math.floor(Math.random() * (r.lista.length - 1)))); contar(); });
  const donde = (e) => { const r = lienzo.getBoundingClientRect(); return [(e.clientX - r.left) / H, (e.clientY - r.top) / H]; };
  if (!quieto) {
    marco.addEventListener('pointermove', (e) => { mano = donde(e); }, { passive: true }); marco.addEventListener('pointerleave', () => { mano = null; }); marco.addEventListener('pointercancel', () => { mano = null; });
    marco.addEventListener('pointerdown', (e) => { mano = donde(e); toques.push(mano); }, { passive: true });
    correr(lienzo, (dt) => { t += dt; pintar(dt); });
  }
  new ResizeObserver(() => { if (Math.abs(lienzo.clientWidth - W) + Math.abs(lienzo.clientHeight - H) > 2) { armar(); if (quieto) quieta(); } }).observe(lienzo);
});

/* Los dibujos se mueven solo mientras se ven */
const vive = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('corre', e.isIntersecting)), { rootMargin: '80px' });
document.querySelectorAll('[data-vive]').forEach((el) => vive.observe(el));

/* La hierba: se aparta de quien pasa. Sola, algo la recorre; con el cursor o el dedo, sigue a quien la visita */
if (!quieto) document.querySelectorAll('[data-hierba]').forEach((svg) => {
  const hojas = [...svg.querySelectorAll('[data-x]')].map((el) => ({ el, x: +el.dataset.x, y: +el.dataset.y, g: 0 })), quien = svg.querySelector('[data-presencia]');
  let t = 0, x = 330, y = 150, mano = null;
  correr(svg, (dt) => {
    t += dt; const k = 1 - Math.exp(-dt * 7), [mx, my] = mano ?? [320 + Math.sin(t * 0.8) * 290, 180 + Math.sin(t * 1.9) * 90];
    x += (mx - x) * k; y += (my - y) * k; quien.setAttribute('cx', x.toFixed(1)); quien.setAttribute('cy', y.toFixed(1));
    for (const h of hojas) { const dx = h.x - x, d = Math.hypot(dx, (h.y - 34 - y) * 1.1), g = Math.sin(t * 1.3 + h.x * 0.012 + h.y) * 3 + (dx < 0 ? -1 : 1) * 74 * entre(1 - d / 150) ** 1.3; h.g += (g - h.g) * (1 - Math.exp(-dt * 9)); h.el.setAttribute('transform', `rotate(${h.g.toFixed(1)} ${h.x} ${h.y})`); }
  });
  const ver = (e) => { const m = svg.getScreenCTM(); if (!m) return; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); mano = [entre(q.x, 0, 640), entre(q.y, 0, 360)]; };
  svg.addEventListener('pointermove', ver, { passive: true }); svg.addEventListener('pointerdown', ver, { passive: true }); ['pointerleave', 'pointercancel'].forEach((n) => svg.addEventListener(n, () => { mano = null; }));
});
