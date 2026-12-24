import { $, $$, esc, plano, tarjeta } from './comun.js';
import { FORMATOS } from './datos.js';
import { todas, guardarPropia } from './almacen.js';
import { IDEAS } from './ideas-datos.js';
import { montar, reducir } from './mockup.js';

const form = $('#editor');
const url = new URLSearchParams(location.search);
const existentes = await todas({ borradores: true });
const original = existentes.find((p) => p.slug === url.get('p'));
const idea = IDEAS.find((i) => i.id === Number(url.get('idea')));
let foto = original?.foto || '';
let guia = null; // mockup vacío que solo se enseña en la vista previa
const hojas = [...(original?.hojas || [])];
const archivos = { ...(original?.archivos || {}) };

if (url.get('p') && !original) $('#aviso').textContent = 'No encontramos esa plantilla, así que empiezas una nueva.';
if (original) {
  $('h1').textContent = 'Editar plantilla';
  form.titulo.value = original.titulo;
  form.categoria.value = original.categoria;
  form.paginas.value = original.paginas;
  form.desc.value = original.desc;
  form.hoja.value = original.hoja || 'tablas';
  if (original.mockup) form.mockup.value = original.mockup;
  if (original.fondo) form.fondo.value = original.fondo;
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
    formatos, archivos: finales, foto, hojas, mockup: form.mockup.value, fondo: form.fondo.value, marco: form.marco.value, pestana: form.pestana.value,
  };
}
function previa() {
  const p = datos();
  $('#previa').innerHTML = tarjeta({ ...p, titulo: p.titulo || 'Título de la plantilla', desc: p.desc || 'Descripción breve' });
  $('#previa').inert = true;
  $('#mockup').src = $('#previa img').src;
  $('#mockup').hidden = false;
}

// Vuelve a montar la portada cuando cambian las imágenes, el mockup, el fondo o la categoría
let turno = 0;
let montaje = Promise.resolve();
let enlaceBajar = '';
function componer() {
  turno += 1;
  const mio = turno;
  const opciones = { estilo: form.mockup.value, fondo: form.fondo.value, categoria: form.categoria.value };
  montaje = (async () => {
    if (hojas.length) {
      const b = await montar(hojas, opciones);
      if (mio !== turno) return;
      foto = b;
    } else if (!foto || foto === guia) {
      const b = await montar([], { ...opciones, estilo: opciones.estilo === 'sola' ? 'hojas' : opciones.estilo, guia: true });
      if (mio !== turno) return;
      guia = b;
      foto = b;
    }
    const bajar = $('#bajar-portada');
    bajar.hidden = !hojas.length;
    if (hojas.length) {
      URL.revokeObjectURL(enlaceBajar);
      enlaceBajar = URL.createObjectURL(foto);
      bajar.href = enlaceBajar;
      bajar.download = `${slugDe(form.titulo.value)}-mockup.jpg`;
    }
    previa();
  })().catch(() => { $('#aviso').textContent = 'No pudimos armar el mockup. Prueba con otra imagen.'; });
  return montaje;
}

let minis = [];
function pintarMiniaturas() {
  minis.forEach((u) => URL.revokeObjectURL(u));
  minis = hojas.map((b) => URL.createObjectURL(b));
  $('#miniaturas').innerHTML = minis.map((u, i) => `<li><img src="${u}" alt="Imagen ${i + 1}"><button type="button" data-quitar="${i}" aria-label="Quitar la imagen ${i + 1}">Quitar</button></li>`).join('');
}
$('#miniaturas').addEventListener('click', (e) => {
  const b = e.target.closest('[data-quitar]');
  if (!b) return;
  hojas.splice(Number(b.dataset.quitar), 1);
  if (!hojas.length) foto = '';
  $('#aviso').textContent = '';
  pintarMiniaturas();
  componer();
  ($('#miniaturas button') || $('#portada')).focus();
});

form.addEventListener('change', async (e) => {
  const i = e.target;
  if (['mockup', 'fondo', 'categoria'].includes(i.name)) { componer(); return; }
  if (i.type !== 'file' || !i.files[0]) return;
  if (i.id === 'portada') {
    const nuevas = [...i.files];
    i.value = '';
    const libres = 3 - hojas.length;
    $('#aviso').textContent = nuevas.length > libres ? 'Caben tres imágenes. Quita una si quieres cambiarla.' : '';
    try { hojas.push(...await Promise.all(nuevas.slice(0, libres).map(reducir))); } catch { $('#aviso').textContent = 'No pudimos abrir esa imagen. Usa un archivo JPG, PNG o WebP.'; }
    pintarMiniaturas();
    await componer();
    return;
  }
  [archivos[i.dataset.formato]] = i.files;
  $(`[data-nombre="${i.dataset.formato}"]`).textContent = i.files[0].name;
  form.querySelector(`[name=formatos][value="${i.dataset.formato}"]`).checked = true;
  previa();
});
form.addEventListener('input', previa);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const estado = e.submitter?.value === 'borrador' ? 'borrador' : 'publicada';
  await montaje;
  const p = { ...datos(), estado };
  if (p.foto === guia) p.foto = '';
  if (!p.formatos.length) { $('#aviso').textContent = 'Marca al menos un formato de descarga.'; return; }
  try {
    await guardarPropia(p);
    location.href = estado === 'borrador' ? 'estudio.html' : `plantilla.html?p=${encodeURIComponent(p.slug)}`;
  } catch {
    $('#aviso').textContent = 'No se pudo guardar. Revisa si el navegador tiene espacio o si estás en modo privado.';
  }
});
previa();
pintarMiniaturas();
componer();
