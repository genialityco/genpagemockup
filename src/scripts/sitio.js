/** Encabezado, menú del celular y textos que aparecen al bajar. */
const raiz = document.documentElement;

const cabeza = document.querySelector('[data-cabeza]');
let antes = 0;
const alBajar = () => {
  const y = scrollY;
  cabeza.classList.toggle('bajo', y > 30);
  cabeza.classList.toggle('oculta', y > 500 && y > antes && !raiz.classList.contains('menu-abierto'));
  antes = y;
};
addEventListener('scroll', alBajar, { passive: true });
alBajar();

const boton = document.querySelector('[data-menu-boton]'), panel = document.querySelector('[data-menu]');
const fuera = [document.querySelector('main'), document.querySelector('footer')];
const abrir = (si) => {
  boton.setAttribute('aria-expanded', String(si));
  boton.querySelector('.solo-lector').textContent = si ? 'Cerrar el menú' : 'Abrir el menú';
  raiz.classList.toggle('menu-abierto', si);
  panel.hidden = !si;
  fuera.forEach((e) => { e.inert = si; });
};
boton.addEventListener('click', () => abrir(panel.hidden));
panel.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { abrir(false); boton.focus(); } });
matchMedia('(min-width: 1000px)').addEventListener('change', (e) => { if (e.matches && !panel.hidden) abrir(false); });

const ver = new IntersectionObserver((lista) => {
  for (const e of lista) if (e.isIntersecting) { e.target.classList.add('visto'); ver.unobserve(e.target); }
}, { rootMargin: '0px 0px -12% 0px' });

/* Cada palabra sube desde detrás de una línea. El lector de pantalla oye la frase completa. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-palabras]').forEach((el) => {
    const texto = el.textContent.trim().replace(/\s+/g, ' ');
    const lector = Object.assign(document.createElement('span'), { className: 'solo-lector', textContent: texto });
    const vista = document.createElement('span');
    vista.setAttribute('aria-hidden', 'true');
    texto.split(' ').forEach((p, i) => {
      const caja = Object.assign(document.createElement('span'), { className: 'palabra' });
      const dentro = Object.assign(document.createElement('span'), { textContent: p });
      dentro.style.setProperty('--i', i);
      caja.append(dentro);
      vista.append(caja, ' ');
    });
    el.replaceChildren(lector, vista);
  });
}
document.querySelectorAll('[data-palabras], [data-ver]').forEach((el) => ver.observe(el));
