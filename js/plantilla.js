import { $, esc, tarjeta, opciones, activarOpciones, lugarExtra, botonGuardar, fotoDe, tamano, color } from './comun.js';
import { CATEGORIAS } from './datos.js';
import { todas } from './almacen.js';

const plantillas = await todas();
const p = plantillas.find((x) => x.slug === new URLSearchParams(location.search).get('p'));

if (!p) {
  $('#ficha').innerHTML = '<div class="panel vacio"><h1>No encontramos esta plantilla</h1><p>Puede que el enlace haya cambiado. Búscala en el catálogo.</p><a class="boton" href="catalogo.html">Ver el catálogo</a></div>';
  $('#relacionadas').hidden = true;
} else {
  const cat = CATEGORIAS[p.categoria];
  document.title = `${p.titulo} | Blue Hour Study`;
  $('#ficha').innerHTML = `
    <nav class="migas" aria-label="Ruta"><a href="index.html">Inicio</a><a href="catalogo.html?cat=${p.categoria}">${cat.nombre}</a><span aria-current="page">${esc(p.titulo)}</span></nav>
    <div class="ficha">
      <div class="foto"><img class="marco-${color(p.marco || 'blanco')}" src="${esc(fotoDe(p))}" width="1080" height="810" alt="Portada de ${esc(p.titulo)}">${p.hojas?.length ? '' : '<img class="recorte" src="assets/img/recortes/estrella2.webp" width="225" height="289" alt="">'}</div>
      <div class="tablilla">
        <img class="recorte pinza" src="assets/img/recortes/pinza.webp" width="295" height="256" alt="">
        <div class="papel">
          <span class="estado ${color(p.pestana || cat.color)}">${cat.nombre}</span>
          <h1>${esc(p.titulo)}</h1>
          <p>${esc(p.desc)}</p>
          <p class="dato">${tamano(p)}, gratis</p>
          ${opciones(p)}
          <p id="detalle-formato" aria-live="polite"></p>
          <div class="acciones"><span id="descarga"></span>${botonGuardar(p, true)}</div>
          ${lugarExtra(p)}
          ${p.incluye?.length ? `<h2>Qué incluye</h2><ul class="incluye">${p.incluye.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
        </div>
      </div>
    </div>`;
  activarOpciones(p, $('#ficha'), $('#detalle-formato'), $('#descarga'), $('.foto img', $('#ficha')));
  const otras = plantillas.filter((x) => x !== p).sort((a, b) => (b.categoria === p.categoria) - (a.categoria === p.categoria));
  $('#lista').innerHTML = otras.slice(0, 3).map(tarjeta).join('');
}
