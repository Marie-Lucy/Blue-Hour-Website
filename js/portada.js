import { $, tarjeta } from './comun.js';
import { todas } from './almacen.js';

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
  new Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
}

addEventListener('scroll', pintar, { passive: true });
addEventListener('resize', pintar);
pintar();

// Biblioteca de la portada: 6 plantillas con filtro por categoría
const plantillas = await todas();
$('#chips').addEventListener('change', (e) => {
  const cats = e.target.value ? e.target.value.split(',') : null;
  $('#lista').innerHTML = plantillas.filter((p) => !cats || cats.includes(p.categoria)).slice(0, 6).map(tarjeta).join('');
});
$('#lista').innerHTML = plantillas.slice(0, 6).map(tarjeta).join('');
