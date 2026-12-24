import { $, $$, esc, descarga, fotoDe, cuenta } from './comun.js';
import { CATEGORIAS, FORMATOS } from './datos.js';
import { todas, guardadas } from './almacen.js';

const plantillas = await todas();

function pintar() {
  const lista = guardadas().map((s) => plantillas.find((p) => p.slug === s)).filter(Boolean);
  $('#vacio').hidden = lista.length > 0;
  $('#resumen').hidden = !lista.length;
  $('#resumen').textContent = `Tienes ${cuenta(lista.length, 'plantilla guardada', 'plantillas guardadas')} en este navegador.`;
  $('#lista').innerHTML = lista.map((p) => `<li data-slug="${esc(p.slug)}">
    <img src="${esc(fotoDe(p))}" width="1080" height="810" alt="">
    <div><h2><a href="plantilla.html?p=${encodeURIComponent(p.slug)}">${esc(p.titulo)}</a></h2>
      <p class="dato">${CATEGORIAS[p.categoria].nombre}, ${cuenta(p.paginas, 'página', 'páginas')}</p></div>
    <select aria-label="Formato de ${esc(p.titulo)}">${p.formatos.map((f) => `<option value="${f}">${FORMATOS[f].nombre}</option>`).join('')}</select>
    <span class="hueco">${descarga(p, p.formatos[0])}</span>
    <button type="button" class="enlace" data-guardar="${esc(p.slug)}" aria-label="Quitar ${esc(p.titulo)}">Quitar</button>
  </li>`).join('');
}

$('#lista').addEventListener('change', (e) => {
  const fila = e.target.closest('li');
  $('.hueco', fila).innerHTML = descarga(plantillas.find((p) => p.slug === fila.dataset.slug), e.target.value);
});
document.addEventListener('guardadas', pintar);
pintar();
