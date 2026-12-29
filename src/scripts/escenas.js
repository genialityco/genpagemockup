/** Las líneas vivas de las escenas: hilos que se tensan, una maraña que se ordena, una bufanda al viento. */
import { ENREDADO, LIBRE, PORTADA, SUELTO, TENSO, cinta, curva, entre01, mezcla, suave } from './curvas.js';
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pinta = (el, d) => el?.setAttribute('d', d);
const gira = ([x, y], [cx, cy], g) => { const a = g * Math.PI / 180, s = Math.sin(a), c = Math.cos(a); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
/* en la apertura no hay avance: la escena se cuenta sola y vuelve a empezar */
const ciclo = (t, dura = 13) => { const c = t % dura; return suave((c - 1.2) / 3.4) * (1 - suave((c - dura + 1.6) / 1.4)); };
const abre = (el) => el.closest('[data-apertura]');
const avance = (el, t = 0) => { if (abre(el)) return quieto ? 1 : ciclo(t); const v = el.closest('[data-avance]')?.style.getPropertyValue('--p'); return v ? Number(v) : 0; };

/* Lucecitas que viajan por el hilo: lo que alguien dice, llegando */
const pulsos = (svg, cuantos) => {
  const g = svg.querySelector('[data-pulsos]'), ns = 'http://www.w3.org/2000/svg';
  const l = Array.from({ length: cuantos }, () => { const a = document.createElementNS(ns, 'circle'), b = document.createElementNS(ns, 'circle'); a.setAttribute('r', 10); b.setAttribute('r', 25); a.setAttribute('class', 'pulso'); b.setAttribute('class', 'halo'); g.append(b, a); return [a, b]; });
  return (hilo, donde) => { const largo = hilo.getTotalLength(); l.forEach((par, i) => { const [u, a] = donde(i), p = hilo.getPointAtLength(largo * entre01(u)); for (const c of par) { c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); } par[0].style.opacity = a; par[1].style.opacity = a * 0.3; }); };
};
const aparece = (u) => entre01(Math.min(u, 1 - u) * 8);

const escenas = {
  hilo(caja, svg) {
    const hilo = svg.querySelector('[data-hilo]'), cae = svg.querySelector('[data-cae]'), maro = svg.querySelector('[data-marana]'), nino = svg.querySelector('[data-nino]'), brazo = svg.querySelector('[data-brazo]');
    const zona = caja.closest('[data-arte]'), dedo = { x: 0, y: 0, f: 0, meta: 0 };
    zona.addEventListener('pointermove', (e) => { const m = svg.getScreenCTM(); if (!m) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); dedo.x = p.x; dedo.y = p.y; dedo.meta = 1; }, { passive: true });
    zona.addEventListener('pointerleave', () => { dedo.meta = 0; });
    const pies = [1240, 610], hombro = [1315, 222], n = PORTADA.marana.length;
    return (t) => {
      dedo.f += (dedo.meta - dedo.f) * 0.1;
      const s = suave(scrollY / (innerHeight * 0.85)), tira = Math.max(0, Math.sin(t * 1.35)) ** 5 * (1 - s), lean = tira * 3.2, g = tira * -5 + Math.sin(t * 0.9) * 0.8;
      nino.setAttribute('transform', `rotate(${lean.toFixed(2)} ${pies})`); brazo.setAttribute('transform', `rotate(${g.toFixed(2)} ${hombro})`);
      const mano = gira(gira([1138, 212], hombro, g), pies, lean), empuje = (x, y, r = 150) => { const dx = x - dedo.x, dy = y - dedo.y, d = Math.hypot(dx, dy) || 1, f = d < r ? (1 - d / r) * 58 * dedo.f : 0; return [x + dx / d * f, y + dy / d * f]; };
      pinta(maro, curva(PORTADA.marana.map(([x, y], i) => {
        const u = i / (n - 1), w = 4 + tira * 5;
        return empuje(mezcla(x + Math.sin(t * 0.8 + i * 1.7) * w + tira * 14, 20 + u * 1010, s), mezcla(y + Math.cos(t * 0.7 + i * 2.3) * w, 300 + Math.sin(u * 9 + t) * 26, s));
      })));
      pinta(hilo, curva(PORTADA.hilo.map(([x, y], i, l) => { if (i === l.length - 1) return mano; const u = i / l.length; return empuje(x + tira * 22 * u, mezcla(y, 206, tira * 0.7 * u) + Math.sin(t * 1.7 + i * 1.3) * (i > 3 ? 8 : 3) * (1 - tira), 110); })));
      pinta(cae, curva(PORTADA.cae.map(([x, y], i) => i ? [x + Math.sin(t * 1.6 + i) * 5 * i + lean * 3, y + tira * 16] : mano)));
    };
  },
  escucha(caja, svg) {
    const hilo = svg.querySelector('[data-hilo]'), llega = svg.querySelector('.llega'), sola = svg.querySelector('.sola'), luces = pulsos(svg, 3);
    return (t) => {
      const e = quieto ? 1 : suave((avance(caja, t) - 0.52) / 0.24), con = e > 0.92;
      caja.classList.toggle('acompanado', con);
      llega.style.opacity = suave(e * 1.4); llega.style.transform = `translate(${(1 - e) * -70}px, ${(1 - e) * 24}px)`; sola.style.opacity = 1 - suave(e * 2);
      pinta(hilo, curva(SUELTO.map(([x, y], i) => [mezcla(x, TENSO[i][0], e), mezcla(y, TENSO[i][1], e) + Math.sin(t * 2 + i * 0.8) * (con ? 5 : 3) * Math.sin(i / 11 * Math.PI)])));
      /* solo: lo que dice el niño sale y se apaga en el camino. Acompañado: va y vuelve. */
      luces(hilo, (i) => { const u = (t * (con ? 0.42 : 0.16) + i / 3) % 1; return con ? [i % 2 ? 1 - u : u, aparece(u)] : [1 - u * 0.72, entre01(1 - u * 1.25) * aparece(u) * (1 - e)]; });
    };
  },
  latas(caja, svg) {
    const hilo = svg.querySelector('[data-hilo]'), luces = pulsos(svg, 4); let desde = 0;
    return (t) => {
      desde ||= t; const c = (t - desde) % 12, e = quieto ? 1 : suave((c - 1.2) / 2.4) * (1 - suave((c - 11) / 1));
      pinta(hilo, curva(ENREDADO.map(([x, y], i) => [mezcla(x + Math.sin(t * 1.3 + i * 1.9) * 2.5, LIBRE[i][0], e), mezcla(y + Math.cos(t * 1.1 + i * 2.1) * 2.5, LIBRE[i][1] + Math.sin(t * 9 + i) * 2, e)])));
      luces(hilo, (i) => { const u = (t * 0.5 + i / 4) % 1; return [i % 2 ? 1 - u : u, aparece(u) * suave((e - 0.9) * 10)]; });
    };
  },
  domino(caja, svg) { return abre(caja) ? (t) => caja.style.setProperty('--p', quieto ? 1 : ciclo(t).toFixed(3)) : null; },
  bufanda(caja, svg) { const c = svg.querySelector('[data-cinta]'); return (t) => pinta(c, cinta(t)); },
};

const vivas = new Map(); let cuadro = 0;
const paso = (ahora) => { cuadro = 0; for (const f of vivas.values()) f?.(ahora / 1000); if ([...vivas.values()].some(Boolean) && !document.hidden) cuadro = requestAnimationFrame(paso); };
const seguir = () => { cuadro ||= requestAnimationFrame(paso); };
const vigia = new IntersectionObserver((es) => { for (const e of es) { const c = e.target; c.classList.toggle('viva', e.isIntersecting); if (e.isIntersecting) vivas.set(c, c.pasoVivo); else vivas.delete(c); } seguir(); }, { rootMargin: '60px' });
document.querySelectorAll('[data-escena]').forEach((caja) => {
  const f = escenas[caja.dataset.escena]?.(caja, caja.querySelector('svg'));
  if (quieto) { f?.(1); return; }
  caja.pasoVivo = f; vigia.observe(caja);
});
document.addEventListener('visibilitychange', seguir);
