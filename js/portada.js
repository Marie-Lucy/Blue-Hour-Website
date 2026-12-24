import './biblioteca.js';

const recorrido = document.querySelector('#recorrido');
const escena = document.querySelector('#escena');
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
// Sin recorrido (movimiento reducido o móvil en horizontal) la carpeta sale ya abierta
const fija = matchMedia('(prefers-reduced-motion: reduce), (max-height: 30rem)');

// Tramos del recorrido (0 = arriba del todo, 1 = final de la escena)
const ABRE = [0.03, 0.34];    // se levanta la solapa
const SALE = [0.2, 0.56];     // sale la hoja
const ESCRIBE = [0.4, 0.7];   // se escribe el título
const BOTONES = 0.68;
const ICONOS = 0.8;

const tramo = (p, [desde, hasta]) => Math.min(1, Math.max(0, (p - desde) / (hasta - desde)));
const suave = (t) => t * t * (3 - 2 * t); // arranque y final suaves

function pintar() {
  const caja = recorrido.getBoundingClientRect();
  const p = fija.matches ? 1 : Math.min(1, Math.max(0, -caja.top / (caja.height - escena.offsetHeight)));
  escena.style.setProperty('--a', suave(tramo(p, ABRE)).toFixed(4));
  escena.style.setProperty('--h', suave(tramo(p, SALE)).toFixed(4));
  escena.style.setProperty('--e', tramo(p, ESCRIBE).toFixed(4));
  escena.style.setProperty('--p', fija.matches ? 0 : p.toFixed(4));
  escena.dataset.paso = p >= ICONOS ? 2 : p >= BOTONES ? 1 : 0;
  escena.classList.toggle('cerrada-aun', p < 0.08);
}

// Scroll suave; con "reducir movimiento" se usa el scroll normal del navegador
if (!quieto.matches && window.Lenis) {
  window.lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
}

document.querySelector('.pista').addEventListener('click', () => {
  const fin = recorrido.offsetTop + (recorrido.offsetHeight - escena.offsetHeight) * 0.92;
  if (window.lenis) window.lenis.scrollTo(fin, { duration: 2.6 }); else scrollTo({ top: fin, behavior: 'smooth' });
});

addEventListener('scroll', pintar, { passive: true });
addEventListener('resize', pintar);
pintar();

// Flores y estrellas del césped: [x %, y %, tamaño, flor, profundidad]
const PRADO = [
  [5, 22, 1.2, 'rosa', 0.9], [16, 17, 0.8, 'lila', 0.4], [26, 27, 0.75, 'brote', 0.4], [12, 42, 0.95, 'lila', 0.6], [3, 58, 0.85, 'brote', 0.5],
  [23, 58, 0.8, 'rosa', 0.4], [8, 78, 1.35, 'rosa', 1], [27, 85, 1, 'brote', 0.6], [40, 95, 0.85, 'lila', 0.5], [38, 15, 0.75, 'rosa', 0.3],
  [62, 16, 0.8, 'lila', 0.4], [74, 24, 0.95, 'rosa', 0.6], [94, 20, 1.2, 'lila', 0.9], [86, 40, 0.85, 'brote', 0.4], [97, 55, 1.1, 'rosa', 0.8],
  [77, 56, 0.75, 'lila', 0.4], [90, 80, 1.2, 'lila', 1], [73, 84, 1, 'rosa', 0.7], [60, 95, 0.8, 'brote', 0.4],
  [10, 31, 0.24, '', 0.2], [20, 72, 0.26, '', 0.2], [30, 43, 0.2, '', 0.2], [17, 93, 0.24, '', 0.2], [82, 31, 0.24, '', 0.2],
  [70, 42, 0.2, '', 0.2], [83, 69, 0.26, '', 0.2], [93, 93, 0.22, '', 0.2], [50, 91, 0.22, '', 0.2],
];
document.querySelector('#prado').innerHTML = PRADO.map(([x, y, t, flor, z], i) => {
  const s = 2.6 + ((i * 7) % 5) * 0.55; // cada una con su ritmo
  return `<span style="--x:${x};--y:${y};--t:${t};--z:${z};--g:${(i * 47) % 72}deg;--s:${s.toFixed(2)}s;--d:-${((i * 1.37) % 6).toFixed(2)}s">${flor ? `<img src="assets/img/flores/campo-${flor}.webp" width="300" height="300" alt="">` : '<i></i>'}</span>`;
}).join('');

// Con el ratón, las flores cercanas se mueven más que las lejanas
if (!quieto.matches && matchMedia('(hover: hover)').matches) {
  escena.addEventListener('pointermove', (e) => {
    escena.style.setProperty('--mx', (0.5 - e.clientX / innerWidth).toFixed(3));
    escena.style.setProperty('--my', (0.5 - e.clientY / innerHeight).toFixed(3));
  }, { passive: true });
}

// Lo que no se ve no se anima
const vista = new IntersectionObserver((lista) => lista.forEach((e) => e.target.classList.toggle('en-pausa', !e.isIntersecting)));
document.querySelectorAll('.recorrido, .mundos, .formatos').forEach((e) => vista.observe(e));
