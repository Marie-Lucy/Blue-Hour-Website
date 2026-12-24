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
const PRADO = [
  [5, 22, 1.2, 'rosa', 0.9], [16, 17, 0.8, 'lila', 0.4], [26, 27, 0.75, 'brote', 0.4], [12, 42, 0.95, 'lila', 0.6], [3, 58, 0.85, 'brote', 0.5],
  [23, 58, 0.8, 'rosa', 0.4], [8, 78, 1.35, 'rosa', 1], [27, 85, 1, 'brote', 0.6], [40, 95, 0.85, 'lila', 0.5], [38, 15, 0.75, 'rosa', 0.3],
  [62, 16, 0.8, 'lila', 0.4], [74, 24, 0.95, 'rosa', 0.6], [94, 20, 1.2, 'lila', 0.9], [86, 40, 0.85, 'brote', 0.4], [97, 55, 1.1, 'rosa', 0.8],
  [77, 56, 0.75, 'lila', 0.4], [90, 80, 1.2, 'lila', 1], [73, 84, 1, 'rosa', 0.7], [60, 95, 0.8, 'brote', 0.4],
  [10, 31, 0.24, '', 0.2], [20, 72, 0.26, '', 0.2], [30, 43, 0.2, '', 0.2], [17, 93, 0.24, '', 0.2], [82, 31, 0.24, '', 0.2],
  [70, 42, 0.2, '', 0.2], [83, 69, 0.26, '', 0.2], [93, 93, 0.22, '', 0.2], [50, 91, 0.22, '', 0.2],
];
// En teléfono dejan libres el título y los iconos, y rodean la carpeta
const PRADO_ALTO = [
  [3, 14, 0.95, 'rosa', 0.4], [97, 13.5, 0.95, 'lila', 0.4], [6, 41, 0.9, 'lila', 0.5], [95, 40, 0.85, 'brote', 0.5], [2, 60, 1.1, 'brote', 0.6],
  [98, 62, 1.15, 'rosa', 0.7], [9, 84, 1.35, 'rosa', 0.9], [92, 85, 1.25, 'lila', 0.9], [27, 95, 0.95, 'brote', 0.5], [73, 96, 1, 'rosa', 0.6],
  [50, 13, 0.24, '', 0.2], [16, 46, 0.26, '', 0.2], [86, 47, 0.24, '', 0.2], [22, 86, 0.24, '', 0.2], [80, 90, 0.26, '', 0.2], [50, 96, 0.24, '', 0.2],
];
const alto = matchMedia('(max-width: 64rem) and (orientation: portrait)');
function plantar() {
  document.querySelector('#prado').innerHTML = (alto.matches ? PRADO_ALTO : PRADO).map(([x, y, t, flor, z], i) => {
    const s = 2.6 + ((i * 7) % 5) * 0.55; // cada una con su ritmo
    return `<span style="--x:${x};--y:${y};--t:${t};--z:${z};--g:${(i * 47) % 72}deg;--s:${s.toFixed(2)}s;--d:-${((i * 1.37) % 6).toFixed(2)}s">${flor ? `<img src="assets/img/flores/campo-${flor}.webp" width="300" height="300" alt="">` : '<i></i>'}</span>`;
  }).join('');
}
plantar();
alto.addEventListener('change', plantar);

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
