/** Lo que se mueve en la página de gremios. Con menos movimiento, o sin JavaScript, cada pieza queda completa. */
import { SALTAN, gajo, salto } from './entre-todos.js';
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* La tela que respira mientras se ve en pantalla */
if (!quieto) document.querySelectorAll('[data-entre-todos]').forEach((svg) => {
  const gajos = [...svg.querySelectorAll('.tela path')], figuras = [...svg.querySelectorAll('.saltan > g')];
  let visible = false, cuadro = 0, antes = 0, t = 1.75;
  const paso = (ahora) => {
    cuadro = 0; t += antes ? Math.min(0.05, (ahora - antes) / 1000) : 0; antes = ahora;
    gajos.forEach((g, i) => g.setAttribute('d', gajo(i, t)));
    figuras.forEach((f, i) => { const [x, y, g] = salto(SALTAN[i], t); f.setAttribute('transform', `translate(${x} ${y}) rotate(${g})`); });
    if (visible && !document.hidden) cuadro = requestAnimationFrame(paso); else antes = 0;
  };
  const seguir = () => { if (visible && !cuadro) cuadro = requestAnimationFrame(paso); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; svg.classList.toggle('viva', visible); seguir(); }).observe(svg);
  document.addEventListener('visibilitychange', seguir);
});

/* Una rueda de negocios: un punto por empresa y un hilo por reunión agendada. Los cruces son al azar. */
document.querySelectorAll('[data-rueda]').forEach((lienzo) => {
  const empresas = Number(lienzo.dataset.rueda), reuniones = Number(lienzo.dataset.hilos);
  const azar = Math.random, gente = Array.from({ length: empresas }, (_, i) => ({ a: (i / empresas) * Math.PI * 2, r: 1 - azar() * 0.055, t: 0.7 + azar() * 1.1 }));
  const pares = Array.from({ length: reuniones }, () => { const a = Math.floor(azar() * empresas); let b; do { b = Math.floor(azar() * empresas); } while (Math.abs(a - b) < 6); return [a, b, azar()]; });
  let ancho = 0, visto = false, cuadro = 0;
  const pintar = (animar) => {
    cancelAnimationFrame(cuadro);
    const L = lienzo.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2), c = lienzo.getContext('2d'), m = L / 2, R = L * 0.475;
    if (!L) return;
    ancho = L; lienzo.width = L * dpr; lienzo.height = L * dpr; c.scale(dpr, dpr); c.lineCap = 'round';
    const p = gente.map((g) => [m + Math.cos(g.a) * R * g.r, m + Math.sin(g.a) * R * g.r]);
    const hilo = ([a, b, q], i) => {
      const [x1, y1] = p[a], [x2, y2] = p[b], k = 0.2 + q * 0.3;
      c.globalAlpha = i % 7 ? 0.3 + q * 0.25 : 0.85; c.strokeStyle = i % 7 ? '#fa9209' : '#ffd08a'; c.lineWidth = i % 7 ? 0.8 : 1.25;
      c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(m + ((x1 + x2) / 2 - m) * k, m + ((y1 + y2) / 2 - m) * k, x2, y2); c.stroke();
    };
    const puntos = () => { c.globalAlpha = 1; c.fillStyle = '#eaf2f6'; const r = Math.max(1.5, L / 300); p.forEach(([x, y], i) => { c.beginPath(); c.arc(x, y, r * gente[i].t, 0, 6.29); c.fill(); }); };
    puntos();
    if (!animar) { pares.forEach(hilo); puntos(); return; }
    let i = 0; const t0 = performance.now(), hasta = (n) => { for (; i < n; i++) hilo(pares[i], i); puntos(); };
    const paso = (ahora) => { const u = Math.min(1, Math.max(0, (ahora - t0) / 3200)); hasta(Math.round(reuniones * u * u * (3 - 2 * u))); if (i < reuniones) cuadro = requestAnimationFrame(paso); };
    cuadro = requestAnimationFrame(paso);
    setTimeout(() => { if (i < reuniones) { cancelAnimationFrame(cuadro); hasta(reuniones); } }, 4500);
  };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); visto = true; pintar(!quieto); } }, { rootMargin: '0px 0px -25% 0px' }).observe(lienzo);
  new ResizeObserver(() => { if (visto && Math.abs(lienzo.clientWidth - ancho) > 2) pintar(false); }).observe(lienzo);
});
