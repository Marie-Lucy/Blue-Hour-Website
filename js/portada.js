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
  escena.dataset.paso = p >= FORMATOS ? 2 : p >= REDES ? 1 : 0;
}

// Scroll suave; con "reducir movimiento" se usa el scroll normal del navegador
if (!quieto.matches && window.Lenis) {
  window.lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
}

addEventListener('scroll', pintar, { passive: true });
addEventListener('resize', pintar);
pintar();

// Brillos del fondo: [x %, y %, tamaño]. Quedan alrededor del texto y de la carpeta
const BRILLOS = [
  [4, 24, 1], [9, 47, 0.55], [5, 71, 0.8], [13, 90, 0.5], [25, 17, 0.5], [36, 93, 0.7], [49, 21, 0.8], [50, 51, 0.5], [49.5, 81, 0.65],
  [62, 14, 0.55], [66, 91, 0.5], [77, 17, 0.5], [84, 93, 0.8], [89, 25, 0.9], [94, 44, 0.6], [92, 66, 1.1], [97, 82, 0.5], [97.5, 15, 0.5], [2, 95, 0.6],
];
const BRILLOS_ALTO = [
  [3.5, 16, 0.5], [97, 20, 0.6], [3, 34, 0.45], [96.5, 37, 0.5], [4, 49, 0.65], [96, 47, 0.75], [3.5, 59, 0.45], [97, 60, 0.5],
  [4.5, 71, 0.7], [95.5, 73, 0.65], [12, 82, 0.5], [88, 81, 0.6], [3, 89, 0.55], [97, 90, 0.45], [22, 96.5, 0.4], [78, 97, 0.5],
];
const alto = matchMedia('(max-width: 64rem) and (orientation: portrait)');
function encender() {
  document.querySelector('#cielo').innerHTML = (alto.matches ? BRILLOS_ALTO : BRILLOS).map(([x, y, t], i) => {
    const s = 3.2 + ((i * 7) % 5) * 0.6; // cada uno con su ritmo
    return `<svg style="--x:${x};--y:${y};--t:${t};--s:${s.toFixed(2)}s;--d:-${((i * 1.37) % 6).toFixed(2)}s"><use href="#brillo"/></svg>`;
  }).join('');
}
encender();
alto.addEventListener('change', encender);

// Lo que no se ve no se anima
const vista = new IntersectionObserver((lista) => lista.forEach((e) => e.target.classList.toggle('en-pausa', !e.isIntersecting)));
document.querySelectorAll('.recorrido, .mundos, .formatos').forEach((e) => vista.observe(e));
