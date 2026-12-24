// Contenido de la carpeta. Para cambiar una categoría, edita sus títulos aquí.
// "dibujo" es una de las miniaturas definidas en DIBUJOS.
const CATEGORIAS = {
  organizacion: {
    nombre: 'Organización',
    papeles: [
      { titulo: 'Plan semanal', dibujo: 'semana' },
      { titulo: 'Lista de tareas', dibujo: 'lista' },
      { titulo: 'Vista del mes', dibujo: 'mes' },
    ],
  },
  estudio: {
    nombre: 'Estudio',
    papeles: [
      { titulo: 'Hoja de apuntes', dibujo: 'apuntes' },
      { titulo: 'Fechas de examen', dibujo: 'mes' },
      { titulo: 'Plan de repaso', dibujo: 'lista' },
    ],
  },
  mental: {
    nombre: 'Mental',
    papeles: [
      { titulo: 'Cómo estoy hoy', dibujo: 'animo' },
      { titulo: 'Mi diario', dibujo: 'apuntes' },
      { titulo: 'Tres cosas buenas', dibujo: 'lista' },
    ],
  },
  bundle: {
    nombre: 'Bundle',
    papeles: [
      { titulo: 'Plan semanal', dibujo: 'semana' },
      { titulo: 'Hoja de apuntes', dibujo: 'apuntes' },
      { titulo: 'Cómo estoy hoy', dibujo: 'animo' },
    ],
  },
};

const DIBUJOS = {
  semana: '<path d="M4 14H96M4 34H96M4 54H96M4 74H96M4 94H96M34 4V104"/><rect class="r" x="39" y="19" width="42" height="10" rx="5"/><rect class="o" x="39" y="59" width="28" height="10" rx="5"/>',
  lista: '<path d="M4 8h12v12H4zM4 34h12v12H4zM4 60h12v12H4zM4 86h12v12H4zM26 14H92M26 40H78M26 66H88M26 92H70"/><path d="M6 13l4 5 9-13M6 39l4 5 9-13" stroke-width="3"/>',
  mes: '<path d="M4 8H96V98H4ZM4 30H96M4 53H96M4 76H96M27 30V98M50 30V98M73 30V98"/><circle class="r" cx="61.500" cy="41.500" r="8"/><circle class="o" cx="15.500" cy="64.500" r="8"/><circle class="r" cx="84.500" cy="87" r="8"/>',
  apuntes: '<path d="M30 6V74M4 74H96M38 16H94M38 30H84M38 44H92M38 58H76M6 88H90M6 100H64"/><circle class="r" cx="15" cy="18" r="7"/><circle class="o" cx="15" cy="46" r="7"/>',
  animo: '<circle class="r" cx="50" cy="34" r="28"/><path d="M40 28v4M60 28v4M37 42q13 12 26 0M6 82H94M6 98H70"/>',
};

const carpeta = document.querySelector('#carpeta');
const solapa = document.querySelector('#solapa');
const papeles = document.querySelector('#papeles');
const pista = document.querySelector('#pista');
const botones = document.querySelectorAll('[data-categoria]');
let actual = 'organizacion';

function pintar() {
  papeles.innerHTML = CATEGORIAS[actual].papeles
    .map(({ titulo, dibujo }) =>
      `<li class="papel"><h2>${titulo}</h2><svg viewBox="0 0 100 108" aria-hidden="true">${DIBUJOS[dibujo]}</svg></li>`)
    .join('');
}

function estado(abierta) {
  carpeta.classList.toggle('abierta', abierta);
  solapa.setAttribute('aria-expanded', abierta);
  pista.textContent = abierta
    ? `Estás viendo ${CATEGORIAS[actual].nombre}. Pulsa la carpeta para cerrarla.`
    : 'Abre la carpeta para ver qué hay dentro.';
  botones.forEach((b) => b.setAttribute('aria-pressed', abierta && b.dataset.categoria === actual));
}

let turno = 0;
function elegir(categoria) {
  const estabaAbierta = carpeta.classList.contains('abierta');
  const cambia = categoria !== actual;
  actual = categoria;
  const este = ++turno;
  const abrir = () => {
    if (este !== turno) return;
    pintar();
    papeles.getBoundingClientRect(); // fija la posición inicial para que la salida se anime
    estado(true);
  };
  if (estabaAbierta && cambia) {
    // Guarda los papeles actuales antes de sacar los nuevos
    estado(false);
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(abrir, quieto ? 0 : 380);
  } else if (!estabaAbierta) {
    abrir();
  }
  const caja = carpeta.getBoundingClientRect();
  // Los papeles sobresalen por encima de la carpeta: sube si no caben a la vista
  if (caja.top < caja.height * 0.3) {
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: quieto ? 'auto' : 'smooth' });
  }
}

solapa.addEventListener('click', () => {
  turno++;
  estado(!carpeta.classList.contains('abierta'));
});
botones.forEach((b) => b.addEventListener('click', () => elegir(b.dataset.categoria)));

pintar();
estado(false);
