import { $, $$, plano, esc, cuenta } from './comun.js';
import { CATEGORIAS } from './datos.js';
import { ideasEnCola, alternarIdea } from './almacen.js';
import { IDEAS } from './ideas-datos.js';

$('#chips').innerHTML = [['', 'Todas'], ...Object.entries(CATEGORIAS).map(([k, c]) => [k, c.nombre]), ['cola', 'En cola']]
  .map(([v, n], i) => `<label><input type="radio" name="cat" value="${v}" ${i ? '' : 'checked'}><span>${n}</span></label>`).join('');

function pintar() {
  const cola = ideasEnCola();
  const cat = $('[name=cat]:checked').value;
  const palabras = plano($('#buscar-idea').value).split(/\s+/).filter(Boolean);
  const lista = IDEAS.filter((i) => (!cat || (cat === 'cola' ? cola.includes(i.id) : i.categoria === cat))
    && palabras.every((w) => plano(`${i.titulo} ${i.desc} ${i.formatos}`).includes(w)));
  $('#total').textContent = `${cuenta(lista.length, 'idea', 'ideas')} de ${IDEAS.length}, ${cola.length} en cola`;
  $('#vacio').hidden = lista.length > 0;
  $('#lista').innerHTML = lista.map((i) => {
    const si = cola.includes(i.id);
    return `<li class="panel"><span class="estado ${CATEGORIAS[i.categoria].color}">${CATEGORIAS[i.categoria].nombre}</span>
      <h2>${esc(i.titulo)}</h2><p>${esc(i.desc)}</p><p class="dato">${esc(i.formatos.replaceAll(' · ', ', '))}</p>
      <div class="acciones"><button type="button" class="boton claro" data-idea="${i.id}" aria-pressed="${si}">${si ? 'Quitar de la cola' : 'Planificar'}</button><a href="estudio-subir.html?idea=${i.id}">Crear</a></div></li>`;
  }).join('');
}
$('#lista').addEventListener('click', (e) => {
  const b = e.target.closest('[data-idea]');
  if (!b) return;
  alternarIdea(Number(b.dataset.idea));
  pintar();
  $(`[data-idea="${b.dataset.idea}"]`)?.focus();
});
$$('#chips, #buscar-idea').forEach((x) => x.addEventListener('input', pintar));
pintar();
