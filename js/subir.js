import { $, $$, esc, plano, tarjeta } from './comun.js';
import { FORMATOS } from './datos.js';
import { todas, guardarPropia } from './almacen.js';
import { IDEAS } from './ideas-datos.js';

const form = $('#editor');
const url = new URLSearchParams(location.search);
const existentes = await todas({ borradores: true });
const original = existentes.find((p) => p.slug === url.get('p'));
const idea = IDEAS.find((i) => i.id === Number(url.get('idea')));
let foto = original?.foto || '';
const archivos = { ...(original?.archivos || {}) };

if (url.get('p') && !original) $('#aviso').textContent = 'No encontramos esa plantilla, así que empiezas una nueva.';
if (original) {
  $('h1').textContent = 'Editar plantilla';
  form.titulo.value = original.titulo;
  form.categoria.value = original.categoria;
  form.paginas.value = original.paginas;
  form.desc.value = original.desc;
  form.hoja.value = original.hoja || 'tablas';
  if (original.marco) form.marco.value = original.marco;
  if (original.pestana) form.pestana.value = original.pestana;
} else if (idea) {
  form.titulo.value = idea.titulo;
  form.categoria.value = idea.categoria;
  form.desc.value = idea.desc;
}
const ideaFormatos = idea ? Object.entries({ a4: /A4/, a5: /A5/, carta: /Carta/, goodnotes: /GoodNotes|Tablet/, notion: /Notion/ }).filter(([, r]) => r.test(idea.formatos)).map(([f]) => f) : ['a4'];
const marcados = original?.formatos || ideaFormatos;

$('#formatos').innerHTML = Object.entries(FORMATOS).map(([f, x]) => `<li>
  <label class="marca-formato"><input type="checkbox" name="formatos" value="${f}" ${marcados.includes(f) ? 'checked' : ''}><span><strong>${x.nombre}</strong><small>${x.medida}</small></span></label>
  ${f === 'notion'
    ? `<label class="campo"><span>Enlace para duplicar</span><input type="url" name="notion" placeholder="https://" pattern="https://.*" value="${esc(typeof archivos.notion === 'string' ? archivos.notion : '')}"></label>`
    : `<label class="boton claro subir"><input type="file" data-formato="${f}" accept="${f === 'goodnotes' ? '.pdf,.goodnotes' : '.pdf'}"><span>${archivos[f] ? 'Cambiar archivo' : 'Subir archivo'}</span></label><small data-nombre="${f}">${esc(archivos[f] ? archivos[f].name || String(archivos[f]).split('/').pop() : 'Sin archivo')}</small>`}
</li>`).join('');

const slugDe = (t) => plano(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'plantilla';
function datos() {
  const formatos = $$('[name=formatos]:checked', form).map((i) => i.value);
  const enlace = form.notion.value.trim();
  const finales = { ...archivos, notion: enlace || undefined };
  Object.keys(finales).forEach((f) => { if (!finales[f] || !formatos.includes(f)) delete finales[f]; });
  let slug = original?.slug;
  if (!slug) {
    const raiz = slugDe(form.titulo.value);
    slug = raiz;
    for (let n = 2; existentes.some((p) => p.slug === slug); n += 1) slug = `${raiz}-${n}`;
  }
  return {
    ...(original || {}), slug, titulo: form.titulo.value.trim(), categoria: form.categoria.value,
    paginas: Number(form.paginas.value) || 1, desc: form.desc.value.trim(), hoja: form.hoja.value,
    formatos, archivos: finales, foto, marco: form.marco.value, pestana: form.pestana.value,
  };
}
function previa() {
  const p = datos();
  $('#previa').innerHTML = tarjeta({ ...p, titulo: p.titulo || 'Título de la plantilla', desc: p.desc || 'Descripción breve' });
  $('#previa').inert = true;
}

// Reduce la portada para que ocupe poco y tenga la proporción de las tarjetas
async function reducir(archivo) {
  const img = await createImageBitmap(archivo);
  const c = Object.assign(document.createElement('canvas'), { width: 1080, height: 810 });
  const e = Math.max(1080 / img.width, 810 / img.height);
  c.getContext('2d').drawImage(img, (1080 - img.width * e) / 2, (810 - img.height * e) / 2, img.width * e, img.height * e);
  return new Promise((ok) => { c.toBlob(ok, 'image/jpeg', 0.85); });
}

form.addEventListener('change', async (e) => {
  const i = e.target;
  if (i.type !== 'file' || !i.files[0]) return;
  if (i.id === 'portada') {
    try { foto = await reducir(i.files[0]); $('#aviso').textContent = ''; } catch { $('#aviso').textContent = 'No pudimos abrir esa imagen. Usa un archivo JPG, PNG o WebP.'; }
  } else {
    [archivos[i.dataset.formato]] = i.files;
    $(`[data-nombre="${i.dataset.formato}"]`).textContent = i.files[0].name;
    form.querySelector(`[name=formatos][value="${i.dataset.formato}"]`).checked = true;
  }
  previa();
});
form.addEventListener('input', previa);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const estado = e.submitter?.value === 'borrador' ? 'borrador' : 'publicada';
  const p = { ...datos(), estado };
  if (!p.formatos.length) { $('#aviso').textContent = 'Marca al menos un formato de descarga.'; return; }
  try {
    await guardarPropia(p);
    location.href = estado === 'borrador' ? 'estudio.html' : `plantilla.html?p=${encodeURIComponent(p.slug)}`;
  } catch {
    $('#aviso').textContent = 'No se pudo guardar. Revisa si el navegador tiene espacio o si estás en modo privado.';
  }
});
previa();
