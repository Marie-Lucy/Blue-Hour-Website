import './biblioteca.js';

const escena = document.querySelector('#escena');
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const mesa = document.querySelector('#mesa');
const mundos = document.querySelector('.mundos');
const piezas = [...document.querySelectorAll('.mundos .pieza')];

// Dónde empieza cada flor sobre la carpeta: [x, y, tamaño, giro]. x, y y tamaño son fracciones de la carpeta
const ANCHA = [[0.16, 0.76, 0.25, -12], [0.2, 0.26, 0.24, 14], [0.76, 0.83, 0.23, 9], [0.885, 0.58, 0.23, -8]];
const ALTA = [[0.17, 0.86, 0.34, -10], [0.4, 0.89, 0.31, 8], [0.62, 0.89, 0.31, -7], [0.84, 0.86, 0.34, 10]];

const suave = (t) => t * t * (3 - 2 * t); // arranque y final suaves
// Posición en la página sin contar las transformaciones
function lugar(e) {
  const l = { x: e.offsetWidth / 2, y: e.offsetHeight / 2 };
  for (let n = e; n; n = n.offsetParent) { l.x += n.offsetLeft; l.y += n.offsetTop; }
  return l;
}

let viajes = [];
let llega = 1; // scroll en el que todas están en su sitio
function medir() {
  const m = lugar(mesa), w = mesa.offsetWidth, h = mesa.offsetHeight;
  const alta = matchMedia('(max-width: 64rem) and (orientation: portrait)').matches;
  viajes = piezas.map((pieza, i) => {
    const fin = lugar(pieza), [x, y, t, giro] = (alta ? ALTA : ANCHA)[i];
    return { pieza, giro, dx: m.x + (x - 0.5) * w - fin.x, dy: m.y + (y - 0.5) * h - fin.y, escala: (t * w) / pieza.offsetWidth };
  });
  llega = Math.max(240, lugar(piezas[0]).y - innerHeight * 0.55);
  pintar();
}

// Al bajar, las flores resbalan de debajo de la ficha hasta su sitio en "mundo creativo"
function pintar() {
  if (quieto.matches) { piezas.forEach((e) => { e.style.transform = ''; }); mundos.style.setProperty('--texto', 1); return; }
  const k = suave(Math.min(1, Math.max(0, scrollY / llega))), r = 1 - k;
  mundos.style.setProperty('--texto', Math.min(1, Math.max(0, (k - 0.86) / 0.13)).toFixed(3));
  for (const v of viajes) {
    v.pieza.style.transform = r ? `translate(${(v.dx * r).toFixed(1)}px, ${(v.dy * r).toFixed(1)}px) rotate(${(v.giro * r).toFixed(2)}deg) scale(${(v.escala + (1 - v.escala) * k).toFixed(4)})` : '';
  }
  escena.style.setProperty('--p', Math.min(1, scrollY / innerHeight).toFixed(4));
}

// Scroll suave; con "reducir movimiento" se usa el scroll normal del navegador
if (!quieto.matches && window.Lenis) {
  window.lenis = new Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
}

addEventListener('scroll', pintar, { passive: true });
new ResizeObserver(medir).observe(document.body);
addEventListener('resize', medir);
quieto.addEventListener('change', pintar);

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
