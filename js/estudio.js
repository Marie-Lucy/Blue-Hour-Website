import { $, esc, plano, fotoDe, formatosDe } from './comun.js';
import { CATEGORIAS } from './datos.js';
import { todas, borrarPropia, esOriginal } from './almacen.js';
import { PENDIENTES } from './pendientes.js';

let plantillas = [];
const listos = (p) => p.formatos.filter((f) => p.archivos?.[f]).length;

function pintar() {
  const q = plano($('#filtrar').value.trim());
  const borradores = plantillas.filter((p) => p.estado === 'borrador').length;
  $('#n-publicadas').textContent = plantillas.length - borradores;
  $('#n-borradores').textContent = borradores;
  $('#n-pendientes').textContent = plantillas.filter((p) => listos(p) < p.formatos.length).length;
  const lista = plantillas.filter((p) => plano(p.titulo).includes(q));
  $('#filas').innerHTML = lista.map((p) => `<tr>
    <th scope="row"><img src="${esc(fotoDe(p))}" width="1080" height="810" alt=""><span>${esc(p.titulo)}</span></th>
    <td data-t="Categoría">${CATEGORIAS[p.categoria].nombre}</td>
    <td data-t="Formatos">${formatosDe(p)}</td>
    <td data-t="Archivos">${listos(p)} de ${p.formatos.length}</td>
    <td data-t="Estado"><span class="estado ${p.estado === 'borrador' ? 'lila' : 'lima'}">${p.estado === 'borrador' ? 'Borrador' : 'Publicada'}</span></td>
    <td><a href="estudio-subir.html?p=${encodeURIComponent(p.slug)}">Editar</a>${p.propia ? ` <button type="button" class="enlace" data-borrar="${esc(p.slug)}">${esOriginal(p.slug) || PENDIENTES.some((x) => x.slug === p.slug) ? 'Deshacer cambios' : 'Borrar'}</button>` : ''}</td>
  </tr>`).join('') || '<tr><td colspan="6">Ninguna plantilla coincide. Prueba con otro título.</td></tr>';
}

$('#filtrar').addEventListener('input', pintar);
$('#filas').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-borrar]');
  if (!b) return;
  const p = plantillas.find((x) => x.slug === b.dataset.borrar);
  if (!confirm(`${b.textContent}: «${p.titulo}». No se puede recuperar.`)) return;
  await borrarPropia(p.slug);
  await cargar();
});
async function cargar() { plantillas = await todas({ borradores: true, extra: PENDIENTES }); pintar(); }
await cargar();
