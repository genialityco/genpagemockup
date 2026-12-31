/** Lo que se mueve en las páginas de producto. Cada pieza queda completa si no hay movimiento. */
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const entre = (v) => Math.min(1, Math.max(0, v));

/* Los diez minutos antes de salir al aire: el reloj baja con la página */
document.querySelectorAll('[data-reloj]').forEach((reloj) => {
  const zona = reloj.closest('[data-avance]'), estado = reloj.querySelector('[data-estado]'), hora = reloj.querySelector('[data-hora]');
  const poner = () => {
    const p = quieto ? 1 : entre((Number(zona.style.getPropertyValue('--p')) - 0.22) / 0.62), s = Math.round(600 * (1 - p));
    hora.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    estado.textContent = s ? 'Faltan' : 'Estamos en vivo'; reloj.classList.toggle('aire', !s); reloj.style.setProperty('--v', p.toFixed(3));
  };
  poner(); if (!quieto) new MutationObserver(poner).observe(zona, { attributes: true, attributeFilter: ['style'] });
});

/* Una persona, un punto: en naranja, las que volvieron para otro evento */
document.querySelectorAll('[data-gente]').forEach((lienzo) => {
  const total = Number(lienzo.dataset.gente), vuelven = Number(lienzo.dataset.vuelven);
  let ancho = 0, hecho = false;
  const pintar = (animar) => {
    const W = lienzo.clientWidth, H = lienzo.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2), c = lienzo.getContext('2d');
    ancho = W; lienzo.width = W * dpr; lienzo.height = H * dpr; c.scale(dpr, dpr);
    const paso = Math.sqrt((W * H) / total), col = Math.ceil(W / paso), fil = Math.ceil(total / col), alto = H / fil, r = Math.min(paso, alto) * 0.32;
    /* los que vuelven se juntan cerca del centro, sin que el borde quede recto */
    const gente = Array.from({ length: total }, (_, i) => { const x = (i % col + 0.5) * (W / col), y = (Math.floor(i / col) + 0.5) * alto; return { x: x + (Math.random() - 0.5) * r, y: y + (Math.random() - 0.5) * r, d: Math.hypot((x - W * 0.6) / W, (y - H * 0.5) / H * 0.7) + Math.random() * 0.16 }; }).sort((a, b) => a.d - b.d);
    const punto = (p, color, a, t) => { c.globalAlpha = a; c.fillStyle = color; c.beginPath(); c.arc(p.x, p.y, t, 0, 6.29); c.fill(); };
    gente.forEach((p) => punto(p, '#bcd6e4', 0.34, r));
    const lote = (a, b) => { for (let i = a; i < b; i++) { c.clearRect(gente[i].x - r - 0.6, gente[i].y - r - 0.6, r * 2 + 1.2, r * 2 + 1.2); punto(gente[i], i % 9 ? '#fa9209' : '#ffd08a', 1, r * 1.12); } };
    if (!animar) { lote(0, vuelven); return; }
    let i = 0; const t0 = performance.now();
    const cuadro = (t) => { const meta = Math.round(vuelven * (1 - (1 - entre((t - t0) / 2400)) ** 3)); lote(i, meta); i = meta; if (i < vuelven) requestAnimationFrame(cuadro); };
    requestAnimationFrame(cuadro); setTimeout(() => { if (i < vuelven) { lote(i, vuelven); i = vuelven; } }, 3400);
  };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); hecho = true; pintar(!quieto); } }, { rootMargin: '0px 0px -20% 0px' }).observe(lienzo);
  new ResizeObserver(() => { if (hecho && Math.abs(lienzo.clientWidth - ancho) > 2) pintar(false); }).observe(lienzo);
});

/* Practicar con un caso: la respuesta explica, no califica */
document.querySelectorAll('[data-caso]').forEach((caso) => {
  const dice = caso.querySelector('[data-dice]');
  caso.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    caso.querySelectorAll('button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    dice.textContent = b.dataset.respuesta; caso.classList.toggle('acierta', b.hasAttribute('data-buena'));
  }));
});

/* Gen.Lab: la persona escoge en qué parte quiere compañía y el botón lleva esa elección */
document.querySelectorAll('[data-armar]').forEach((armar) => {
  const cajas = [...armar.querySelectorAll('input')], enlace = armar.querySelector('[data-llevar]'), dice = armar.querySelector('[data-dice]');
  const poner = () => {
    const l = cajas.filter((c) => c.checked).map((c) => c.value), frase = l.length > 1 ? `${l.slice(0, -1).join(', ')} y ${l.at(-1)}` : l[0];
    armar.dataset.van = l.length; dice.textContent = l.length === cajas.length ? 'Podemos acompañarlo en todo el proceso.' : frase ? `Podemos empezar por ${frase}.` : 'Escoja una parte o cuéntenos qué necesita.';
    enlace.href = `/contacto/?sobre=gen-lab${frase ? `&con=${encodeURIComponent(frase)}` : ''}`;
  };
  cajas.forEach((c) => c.addEventListener('change', poner)); poner();
});

/* Asambleas: la línea de tiempo se recorre al bajar y cada momento se enciende cuando el sobre llega a él */
document.querySelectorAll('[data-linea]').forEach((linea) => {
  const momentos = [...linea.querySelectorAll('.etapa')], raya = linea.querySelector('.linea-raya');
  if (quieto) { momentos.forEach((m) => m.classList.add('llego')); return; }
  let pide = 0;
  const poner = () => {
    pide = 0;
    const caja = raya.getBoundingClientRect(), guia = innerHeight * 0.6, va = entre((guia - caja.top) / caja.height);
    linea.style.setProperty('--l', va.toFixed(4));
    momentos.forEach((m) => m.classList.toggle('llego', m.getBoundingClientRect().top - caja.top <= va * caja.height + 1));
  };
  const pedir = () => { pide ||= requestAnimationFrame(poner); };
  addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir); new ResizeObserver(pedir).observe(linea); poner();
});

/* Asambleas: el quórum sube a medida que llegan las personas; cada organización las cuenta a su manera */
document.querySelectorAll('[data-quorum]').forEach((caja) => {
  const zona = caja.closest('[data-avance]'), partes = [...caja.querySelectorAll('[data-pesos]')].map((el) => ({ el, orden: Number(el.dataset.o), pesos: el.dataset.pesos.split(',').map(Number) }));
  const van = partes.filter((x) => x.orden >= 0).length, cifra = caja.querySelector('[data-cifra]'), dice = caja.querySelector('[data-dice]'), explica = zona.querySelector('[data-explica]');
  let modo = 0, llegan = -1;
  const poner = () => {
    const n = quieto ? van : Math.round(van * entre((Number(zona.style.getPropertyValue('--p')) - 0.24) / 0.6));
    if (n === llegan) return; llegan = n; contar();
  };
  const contar = () => {
    let suma = 0;
    partes.forEach((x) => { const esta = x.orden >= 0 && x.orden < llegan; x.el.classList.toggle('esta', esta); if (esta) suma += x.pesos[modo]; });
    cifra.textContent = suma.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); caja.style.setProperty('--q', (suma / 100).toFixed(3));
    dice.textContent = suma > 50 ? 'Más de la mitad está presente o representada' : 'Todavía falta para llegar a la mitad';
  };
  zona.querySelectorAll('[data-modo]').forEach((b, i, todos) => b.addEventListener('click', () => {
    modo = i; caja.dataset.modo = String(i); explica.textContent = b.dataset.texto; todos.forEach((o) => o.setAttribute('aria-pressed', String(o === b))); contar();
  }));
  poner(); if (!quieto) new MutationObserver(poner).observe(zona, { attributes: true, attributeFilter: ['style'] });
});

/* Asambleas: falta un voto, el de quien visita la página. Al llegar, la votación se cierra y se ve el resultado */
document.querySelectorAll('[data-votacion]').forEach((caja) => {
  const base = { coeficiente: [38.4, 29.6, 3.6], persona: [58, 21, 5] }, suma = { coeficiente: 1.2, persona: 1 }, de = { coeficiente: 'de los coeficientes representados', persona: 'de los votos' };
  const estado = caja.querySelector('[data-estado]'), dice = caja.querySelector('[data-dice]'), filas = [...caja.querySelectorAll('[data-fila]')], recibo = [...caja.querySelectorAll('[data-recibo]')];
  let voto = null, modo = 'coeficiente';
  const pintar = () => {
    const abierta = voto === null, n = base[modo].map((x, i) => x + (i === voto ? suma[modo] : 0)), total = n.reduce((a, b) => a + b, 0);
    caja.classList.toggle('abierta', abierta); estado.textContent = abierta ? 'Votación abierta' : 'Votación cerrada';
    dice.textContent = abierta ? 'Han votado 84 de 85 personas. Falta su voto.' : `Aprobado con el ${Math.round((n[0] / total) * 100)} % ${de[modo]}.`;
    filas.forEach((f, i) => { const v = abierta ? 0 : n[i] / total; f.style.setProperty('--v', v.toFixed(4)); f.querySelector('b').textContent = abierta ? '' : `${Math.round(v * 100)} %`; });
    recibo.forEach((r) => { r.textContent = abierta ? r.dataset.recibo : 'Voto recibido'; });
    caja.querySelectorAll('[data-voto]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.voto) === voto)));
  };
  caja.querySelectorAll('[data-voto]').forEach((b) => b.addEventListener('click', () => { voto = Number(b.dataset.voto); pintar(); }));
  caja.querySelectorAll('[data-contar]').forEach((b, _, todos) => b.addEventListener('click', () => { modo = b.dataset.contar; todos.forEach((o) => o.setAttribute('aria-pressed', String(o === b))); pintar(); }));
  pintar();
});
