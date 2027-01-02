import { $, esc, tarjeta, opciones, activarOpciones, lugarExtra, botonGuardar, fotoDe, tamano, color } from './comun.js';
import { CATEGORIAS } from './datos.js';
import { vistasDe, textoVer } from './vistas.js';
import { activarGaleria } from './galeria.js';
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
      <div class="muestras">
      <div class="foto"><img class="marco-${color(p.marco || 'blanco')}" src="${esc(fotoDe(p))}" width="1080" height="810" alt="Portada de ${esc(p.titulo)}">${p.hojas?.length ? '' : '<img class="recorte" src="assets/img/recortes/estrella2.webp" width="225" height="289" alt="">'}</div>
      ${vistasDe(p).length ? `<section class="galeria" id="paginas" aria-labelledby="t-paginas"><div class="alto"><h2 id="t-paginas">Mira por dentro</h2><button type="button" class="enlace" data-ver="0">${textoVer(p)}</button></div><ul></ul></section>` : ''}
      </div>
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
  activarGaleria(p, $('#ficha'));

  // En teléfono, la descarga acompaña abajo mientras el botón de la tablilla no está a la vista
  const fija = document.createElement('div');
  fija.className = 'descarga-fija';
  const copiar = () => { fija.innerHTML = `<p><strong>${esc(p.titulo)}</strong>${tamano(p)}, gratis</p>${$('#descarga').innerHTML}`; };
  copiar();
  $('#ficha').addEventListener('change', copiar);
  document.body.append(fija);
  new IntersectionObserver(([e]) => { fija.inert = e.isIntersecting; fija.classList.toggle('fuera', e.isIntersecting); }, { rootMargin: '0px 0px -40px' }).observe($('#descarga'));
  const otras = plantillas.filter((x) => x !== p).sort((a, b) => (b.categoria === p.categoria) - (a.categoria === p.categoria));
  $('#lista').innerHTML = otras.slice(0, 4).map(tarjeta).join('');
}
