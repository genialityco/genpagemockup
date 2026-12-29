/** Lo que se mueve al bajar por la portada. Todo tiene una versión quieta para quien pidió menos movimiento. */
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const entre = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (t) => 1 - Math.pow(1 - entre(t), 3);

/* 1. Avance: cada sección marcada recibe --p, de 0 a 1, según lo que se ha bajado */
const tramos = [...document.querySelectorAll('[data-avance]')].map((el) => ({ el, p: -1, oye: [] }));
const medir = () => {
  const vh = innerHeight;
  for (const t of tramos) {
    const r = t.el.getBoundingClientRect(), fijo = t.el.dataset.avance === 'fijo' && r.height > vh * 1.5;
    if (r.bottom < -vh || r.top > vh * 2) continue;
    const p = quieto ? 1 : entre(fijo ? (vh * 0.35 - r.top) / (r.height - vh * 0.85) : (vh * 0.85 - r.top) / (Math.min(r.height, vh * 1.2) * 0.85));
    if (Math.abs(p - t.p) < 0.001) continue;
    t.p = p; t.el.style.setProperty('--p', p.toFixed(3)); t.oye.forEach((f) => f(p));
  }
};
let pide = 0;
const pedir = () => { pide ||= requestAnimationFrame(() => { pide = 0; medir(); }); };
addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir);

/* 2. Frases que se encienden palabra por palabra */
if (!quieto) document.querySelectorAll('[data-encender]').forEach((el) => {
  const palabras = el.textContent.trim().split(/\s+/), vista = document.createElement('span');
  vista.setAttribute('aria-hidden', 'true');
  palabras.forEach((p, i) => { const s = document.createElement('span'); s.className = 'luz'; s.textContent = p; s.style.setProperty('--u', (i / palabras.length).toFixed(3)); vista.append(s, ' '); });
  el.replaceChildren(Object.assign(document.createElement('span'), { className: 'solo-lector', textContent: palabras.join(' ') }), vista);
});

/* 3. El ruido: cientos de fragmentos que se van asentando hasta que se puede escuchar */
document.querySelectorAll('[data-ruido]').forEach((lienzo) => {
  const tramo = tramos.find((t) => t.el.contains(lienzo)), c = lienzo.getContext('2d'), marco = lienzo.parentElement;
  let W = 0, H = 0, dpr = 1, F = [], textos = [], cuadro = 0, visible = false, reloj = Math.random() * 90, antes = 0, hasta = 0, avance = 0;
  const armar = () => {
    W = lienzo.clientWidth; H = lienzo.clientHeight; if (!W) return;
    dpr = Math.min(devicePixelRatio || 1, 2); lienzo.width = W * dpr; lienzo.height = H * dpr;
    const r = lienzo.getBoundingClientRect();
    textos = [...marco.querySelectorAll('[data-despejar]')].map((e) => e.getBoundingClientRect()).map((t) => [t.left - r.left - 14, t.top - r.top - 10, t.right - r.left + 14, t.bottom - r.top + 10]);
    F = Array.from({ length: Math.round(entre(W * H / 2100, 170, 620)) }, () => ({
      x: Math.random() * W, y: Math.random() * H * 0.95, t: 1.2 + Math.pow(Math.random(), 3) * 9, f: Math.floor(Math.random() * 3), g: Math.random() * 6.28,
      v: 0.4 + Math.random() * 1.2, e: Math.random() * 0.45, piso: H - 6 - Math.pow(Math.random(), 2.4) * 34, a: 0.25 + Math.random() * 0.65, n: Math.random() < 0.035,
    }));
  };
  const pintar = () => {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    for (const p of F) {
      const cae = suave((avance * 1.15 - p.e) / 0.55), vivo = 1 - cae;
      const x = p.x + Math.sin(reloj * 0.5 * p.v + p.y * 0.011) * 46 * vivo, y0 = p.y + Math.cos(reloj * 0.42 * p.v + p.x * 0.009) * 40 * vivo, y = y0 + (p.piso - y0) * cae;
      let a = p.a * (1 - cae * 0.35);
      if (textos.some(([x1, y1, x2, y2]) => x > x1 && x < x2 && y > y1 && y < y2)) a *= 0.1;
      const g = p.g + reloj * 0.3 * p.v * vivo, s = Math.sin(g), k = Math.cos(g), t = p.t * (1 - cae * 0.45);
      c.globalAlpha = a; c.fillStyle = p.n ? '#fa9209' : '#dbe8f0';
      c.setTransform(dpr * k, dpr * s, -dpr * s, dpr * k, dpr * x, dpr * y);
      if (p.f === 0) c.fillRect(-t, -t, t * 2, t * 2);
      else { c.beginPath(); if (p.f === 1) { c.moveTo(0, -t * 1.25); c.lineTo(t * 1.15, t * 0.9); c.lineTo(-t * 1.15, t * 0.9); } else c.arc(0, 0, t, 0, 6.29); c.fill(); }
    }
  };
  /* sigue vivo unos segundos después del último movimiento y luego descansa */
  const paso = (ahora) => { cuadro = 0; reloj += antes ? Math.min(0.05, (ahora - antes) / 1000) : 0; antes = ahora; pintar(); if (visible && ahora < hasta) cuadro = requestAnimationFrame(paso); else antes = 0; };
  const despertar = () => { if (quieto) { pintar(); return; } hasta = performance.now() + 5000; if (!cuadro && visible) cuadro = requestAnimationFrame(paso); };
  tramo.oye.push((p) => { avance = p; despertar(); });
  if (quieto) avance = 1;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { if (!W) armar(); despertar(); } }, { rootMargin: '80px' }).observe(lienzo);
  new ResizeObserver(() => { if (W && Math.abs(lienzo.clientWidth - W) + Math.abs(lienzo.clientHeight - H) > 2) { armar(); despertar(); } }).observe(lienzo);
});

/* 4. El cielo: una luz por cada asistencia en vivo. Son exactamente las que dice la cifra. */
document.querySelectorAll('[data-cielo]').forEach((lienzo) => {
  const total = Number(lienzo.dataset.cielo), marco = lienzo.parentElement, cifra = marco.querySelector('[data-cuenta]'), formato = new Intl.NumberFormat('es-CO');
  let ancho = 0, hecho = false, cuadro = 0;
  const pintar = (animar) => {
    cancelAnimationFrame(cuadro);
    const W = lienzo.clientWidth, H = lienzo.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2), c = lienzo.getContext('2d'), r = lienzo.getBoundingClientRect();
    ancho = W; lienzo.width = W * dpr; lienzo.height = H * dpr; c.scale(dpr, dpr);
    const textos = [...marco.querySelectorAll('[data-despejar]')].map((e) => e.getBoundingClientRect()).map((t) => [t.left - r.left - 8, t.top - r.top - 4, t.right - r.left + 8, t.bottom - r.top + 4]);
    const largo = Math.hypot(W, H), dx = W / largo, dy = -H * 0.62 / largo;
    let i = 0;
    const lote = (n) => {
      for (const fin = Math.min(total, i + n); i < fin; i++) {
        let x, y;
        do {
          if (Math.random() < 0.62) { /* la franja: donde la gente se junta */
            const u = (Math.random() - 0.5) * 1.25 * largo, v = (Math.random() + Math.random() + Math.random() - 1.5) * H * 0.34;
            x = W * 0.52 + u * dx - v * dy; y = H * 0.42 + u * dy + v * dx;
          } else { x = Math.random() * W; y = Math.pow(Math.random(), 1.15) * H; }
        } while (x < 0 || x > W || y < 0 || y > H * 0.97);
        const q = Math.random(), bajo = entre((H * 0.97 - y) / (H * 0.3), 0.15), tapa = textos.some(([a, b, d, e]) => x > a && x < d && y > b && y < e) ? 0.26 : 1;
        c.globalAlpha = (0.22 + q * q * 0.72) * bajo * tapa; c.fillStyle = q > 0.985 ? '#ffc37a' : '#fff';
        const t = q > 0.996 ? 2.2 : q > 0.96 ? 1.5 : q > 0.6 ? 0.95 : 0.65;
        c.fillRect(x, y, t, t);
      }
    };
    if (!animar) { lote(total); cifra.textContent = formato.format(total); return; }
    const inicio = performance.now();
    const paso = (ahora) => { const meta = Math.round(total * suave((ahora - inicio) / 2600)); lote(meta - i); cifra.textContent = formato.format(i); if (i < total) cuadro = requestAnimationFrame(paso); };
    cuadro = requestAnimationFrame(paso);
    /* si el equipo va lento, el cielo se completa igual */
    setTimeout(() => { if (i < total) { cancelAnimationFrame(cuadro); lote(total); cifra.textContent = formato.format(total); } }, 3600);
  };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); hecho = true; pintar(!quieto); } }, { rootMargin: '0px 0px -25% 0px' }).observe(marco);
  new ResizeObserver(() => { if (hecho && Math.abs(lienzo.clientWidth - ancho) > 2) pintar(false); }).observe(lienzo);
});

/* 5. La luz de la escena principal se pone detrás de la maraña, dondequiera que haya quedado */
document.querySelectorAll('[data-arte]').forEach((zona) => {
  const luz = zona.querySelector('[data-luz]');
  if (!luz) return;
  const poner = (d) => {
    const z = zona.getBoundingClientRect(), l = zona.querySelector('.arte-lienzo').getBoundingClientRect();
    luz.style.cssText += `;left:${l.left - z.left + d.x + d.an * (d.espejo ? 0.83 : 0.17)}px;top:${l.top - z.top + d.y + d.al * 0.38}px;width:${Math.max(d.al * 1.9, d.an * 0.62)}px`;
    luz.classList.add('lista');
  };
  zona.addEventListener('arte-lista', (e) => poner(e.detail));
  if (zona.arteLista) poner(zona.arteLista);
});

/* 6. Una luz que sigue al cursor sobre las tarjetas */
if (matchMedia('(hover: hover)').matches) document.querySelectorAll('[data-linterna]').forEach((el) => el.addEventListener('pointermove', (e) => {
  const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true }));

medir();
