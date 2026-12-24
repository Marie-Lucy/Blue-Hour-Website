import './biblioteca.js';

const recorrido = document.querySelector('#recorrido');
const escena = document.querySelector('#escena');
const quieto = matchMedia('(prefers-reduced-motion: reduce)');

// Puntos del recorrido (0 = arriba del todo, 1 = final de la escena)
const ABRE = [0.05, 0.32]; // tramo en el que se levanta la solapa
const REDES = 0.3;         // saltan Pinterest e Instagram
const FORMATOS = 0.62;     // saltan Notion, GoodNotes y PDF

function pintar() {
  const caja = recorrido.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -caja.top / (caja.height - escena.offsetHeight)));
  const lineal = Math.min(1, Math.max(0, (p - ABRE[0]) / (ABRE[1] - ABRE[0])));
  let apertura = lineal * lineal * (3 - 2 * lineal); // arranque y final suaves
  if (quieto.matches) apertura = p >= REDES ? 1 : 0;
  escena.style.setProperty('--a', apertura.toFixed(4));
  if (!quieto.matches) escena.style.setProperty('--p', p.toFixed(4));
  escena.dataset.paso = p >= FORMATOS ? 2 : p >= REDES ? 1 : 0;
}

// Scroll suave; con "reducir movimiento" se usa el scroll normal del navegador
if (!quieto.matches && window.Lenis) {
  window.lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
}

addEventListener('scroll', pintar, { passive: true });
addEventListener('resize', pintar);
pintar();

// Flores y estrellas del césped: [x %, y %, tamaño, flor, profundidad]
const CAMPO = [
  [4, 20, 1.15, 'rosa', 0.9], [14, 15, 0.8, 'lila', 0.4], [10, 36, 0.85, 'brote', 0.5], [3, 52, 1, 'lila', 0.7], [12, 60, 0.75, 'rosa', 0.3],
  [5, 76, 1.35, 'rosa', 1], [15, 86, 0.95, 'brote', 0.6], [27, 14, 0.85, 'rosa', 0.4], [41, 17, 0.75, 'brote', 0.4], [27, 95, 1.1, 'lila', 0.8],
  [41, 93, 0.85, 'rosa', 0.5], [53, 20, 1.1, 'lila', 0.8], [54.5, 40, 0.8, 'rosa', 0.4], [53, 60, 0.95, 'brote', 0.6], [55, 78, 1.25, 'rosa', 1],
  [61, 15, 0.7, 'brote', 0.3], [64, 94, 0.9, 'brote', 0.5], [78, 96, 1.15, 'rosa', 0.9], [90, 14, 0.9, 'rosa', 0.5], [97, 25, 1.2, 'lila', 0.9],
  [95, 45, 0.8, 'brote', 0.4], [97.5, 62, 1.1, 'rosa', 0.8], [92, 80, 1, 'lila', 0.6], [75, 15, 0.7, 'lila', 0.3],
  [8, 27, 0.26, '', 0.2], [20, 22, 0.2, '', 0.2], [7, 66, 0.24, '', 0.2], [20, 95, 0.26, '', 0.2], [47, 13, 0.24, '', 0.2], [56, 29, 0.2, '', 0.2],
  [51.5, 70, 0.22, '', 0.2], [59, 88, 0.26, '', 0.2], [71, 90, 0.2, '', 0.2], [85, 92, 0.24, '', 0.2], [93, 34, 0.24, '', 0.2], [94, 70, 0.22, '', 0.2],
];
document.querySelector('#campo').innerHTML = CAMPO.map(([x, y, t, flor, z], i) => {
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
