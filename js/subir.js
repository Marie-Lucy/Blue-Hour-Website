import { $, $$, esc, plano, tarjeta } from './comun.js';
import { FORMATOS } from './datos.js';
import { PENDIENTES } from './pendientes.js';
import { todas, guardarPropia } from './almacen.js';
import { IDEAS } from './ideas-datos.js';
import { montar, reducir, rutaDeco, sugeridas, MODELOS, DECORACIONES } from './mockup.js';

const form = $('#editor');
const url = new URLSearchParams(location.search);
const existentes = await todas({ borradores: true, extra: PENDIENTES });
const original = existentes.find((p) => p.slug === url.get('p'));
const idea = IDEAS.find((i) => i.id === Number(url.get('idea')));
let foto = original?.foto || '';
let guia = null; // mockup vacío que solo se enseña en la vista previa
const hojas = [...(original?.hojas || [])];
$('#modelos').insertAdjacentHTML('beforeend', Object.entries(MODELOS).map(([m, x]) => `<label><input type="radio" name="mockup" value="${m}"><img width="320" height="240" alt=""><span>${x.nombre}</span></label>`).join(''));
form.mockup.value = MODELOS[original?.mockup] ? original.mockup : 'hojas';
// Decoraciones colocadas; mientras nadie las toque, siguen las sugeridas de cada mockup
let deco = original?.decoraciones ? original.decoraciones.map((d) => ({ ...d })) : sugeridas(form.mockup.value);
let tocada = Boolean(original?.decoraciones);
let elegida = -1;
const archivos = { ...(original?.archivos || {}) };

if (url.get('p') && !original) $('#aviso').textContent = 'No encontramos esa plantilla, así que empiezas una nueva.';
if (original) {
  $('h1').textContent = 'Editar plantilla';
  form.titulo.value = original.titulo;
  form.categoria.value = original.categoria;
  form.paginas.value = original.paginas;
  form.desc.value = original.desc;
  form.hoja.value = original.hoja || 'tablas';
  if (original.fondo) form.fondo.value = original.fondo;
  if (original.marco) form.marco.value = original.marco;
  if (original.pestana) form.pestana.value = original.pestana;
} else if (idea) {
  form.titulo.value = idea.titulo;
  form.categoria.value = idea.categoria;
  form.desc.value = idea.desc;
}
const ideaFormatos = idea ? Object.entries({ a6: /A6/, a4: /A4/, a5: /A5/, carta: /Carta/, goodnotes: /GoodNotes|Tablet/, notion: /Notion/ }).filter(([, r]) => r.test(idea.formatos)).map(([f]) => f) : ['a4'];
const marcados = original?.formatos || ideaFormatos;

$('#formatos').innerHTML = Object.entries(FORMATOS).map(([f, x]) => `<li>
  <label class="marca-formato"><input type="checkbox" name="formatos" value="${f}" ${marcados.includes(f) ? 'checked' : ''}><span><strong>${x.nombre}</strong><small>${x.medida}</small></span></label>
  ${f === 'notion'
    ? `<label class="campo"><span>Enlace para duplicar</span><input type="url" name="notion" placeholder="https://" pattern="https://.*" value="${esc(typeof archivos.notion === 'string' ? archivos.notion : '')}"></label>`
    : `<label class="boton claro subir"><input type="file" data-formato="${f}" accept="${f === 'goodnotes' ? '.pdf,.goodnotes' : f === 'png' ? '.zip' : '.pdf'}"><span>${archivos[f] ? 'Cambiar archivo' : 'Subir archivo'}</span></label><small data-nombre="${f}">${esc(archivos[f] ? archivos[f].name || String(archivos[f]).split('/').pop() : 'Sin archivo')}</small>`}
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
    formatos, archivos: finales, foto, hojas, mockup: form.mockup.value, decoraciones: hojas.length ? deco : undefined, fondo: form.fondo.value, marco: form.marco.value, pestana: form.pestana.value,
  };
}
function previa() {
  const p = datos();
  $('#previa').innerHTML = tarjeta({ ...p, titulo: p.titulo || 'Título de la plantilla', desc: p.desc || 'Descripción breve' });
  $('#previa').inert = true;
}

// Vuelve a montar la portada cuando cambian las imágenes, el mockup, el fondo o las decoraciones
let turno = 0;
let montaje = Promise.resolve();
let enlaceBajar = '';
let enlaceBase = '';
const conFotoFija = () => !hojas.length && foto && foto !== guia; // plantillas que ya tenían una foto propia
const opciones = () => ({ estilo: form.mockup.value, fondo: form.fondo.value, categoria: form.categoria.value, guia: !hojas.length });

function componer({ base = true } = {}) {
  turno += 1;
  const mio = turno;
  montaje = (async () => {
    $('#decorar').hidden = conFotoFija();
    if (conFotoFija()) { $('#mockup').src = typeof foto === 'string' ? foto : URL.createObjectURL(foto); $('#capa-deco').innerHTML = ''; previa(); return; }
    if (base) {
      const b = await montar(hojas, opciones());
      if (mio !== turno) return;
      URL.revokeObjectURL(enlaceBase);
      enlaceBase = URL.createObjectURL(b);
      $('#mockup').src = enlaceBase;
      await pintarDeco();
    }
    const b = await montar(hojas, { ...opciones(), decoraciones: deco });
    if (mio !== turno) return;
    foto = b;
    if (!hojas.length) guia = b;
    const bajar = $('#bajar-portada');
    bajar.hidden = !hojas.length;
    URL.revokeObjectURL(enlaceBajar);
    enlaceBajar = URL.createObjectURL(b);
    bajar.href = enlaceBajar;
    bajar.download = `${slugDe(form.titulo.value)}-mockup.jpg`;
    previa();
  })().catch(() => { $('#aviso').textContent = 'No pudimos armar el mockup. Prueba con otra imagen.'; });
  return montaje;
}
let espera = 0;
const recomponer = () => { clearTimeout(espera); espera = setTimeout(() => componer({ base: false }), 250); };

// Miniaturas de cada mockup, ya con las imágenes subidas
let vuelta = 0;
async function pintarModelos() {
  vuelta += 1;
  const mia = vuelta;
  await montaje; // primero la vista grande
  for (const l of $$('#modelos label')) {
    const estilo = $('input', l).value;
    const b = await montar(hojas, { ...opciones(), guia: false, estilo, decoraciones: sugeridas(estilo), escala: 0.2 });
    if (mia !== vuelta) return;
    const img = $('img', l);
    if (img.src) URL.revokeObjectURL(img.src);
    img.src = URL.createObjectURL(b);
  }
}

// Decoraciones sobre la vista previa: se arrastran con el dedo o el ratón, o con las flechas
const capa = $('#capa-deco');
const situar = (b, d) => { b.style.cssText = `left:${d.x / 16}%;top:${d.y / 12}%;width:${d.ancho / 16}%;rotate:${d.giro}deg`; };
async function pintarDeco() {
  const rutas = await Promise.all(deco.map((d) => rutaDeco(d.id, form.categoria.value)));
  capa.innerHTML = deco.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="${i === elegida}" aria-label="${DECORACIONES[d.id]}. Muévela con las flechas"><img src="${rutas[i]}" alt="" draggable="false"></button>`).join('');
  $$('button', capa).forEach((b, i) => situar(b, deco[i]));
  $('#herramientas').hidden = !deco[elegida];
}
function elegir(i) {
  elegida = i;
  $$('button', capa).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('#herramientas').hidden = !deco[i];
  if (deco[i]) $('#nombre-deco').textContent = DECORACIONES[deco[i].id];
}
const dentro = (v, max) => Math.round(Math.min(max, Math.max(0, v)));
function mover(i, x, y) {
  Object.assign(deco[i], { x: dentro(x, 1600), y: dentro(y, 1200) });
  tocada = true;
  situar(capa.children[i], deco[i]);
}
capa.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('button');
  if (!b) { elegir(-1); return; }
  const i = Number(b.dataset.i);
  elegir(i);
  const { x, y } = deco[i];
  const caja = capa.getBoundingClientRect();
  let movida = false;
  b.setPointerCapture(e.pointerId);
  const seguir = (m) => { movida = true; mover(i, x + (m.clientX - e.clientX) * 1600 / caja.width, y + (m.clientY - e.clientY) * 1200 / caja.height); };
  const soltar = () => { ['pointermove', 'pointerup', 'pointercancel'].forEach((t, n) => b.removeEventListener(t, n ? soltar : seguir)); if (movida) recomponer(); };
  b.addEventListener('pointermove', seguir);
  b.addEventListener('pointerup', soltar);
  b.addEventListener('pointercancel', soltar);
});
capa.addEventListener('focusin', (e) => elegir(Number(e.target.dataset.i)));
const cambios = {
  chica: (d) => { d.ancho = Math.max(60, Math.round(d.ancho * 0.85)); },
  grande: (d) => { d.ancho = Math.min(900, Math.round(d.ancho * 1.18)); },
  girar: (d) => { d.giro = (d.giro + 15) % 360; },
};
function quitar() {
  if (!deco[elegida]) return;
  deco.splice(elegida, 1);
  tocada = true;
  elegida = -1;
  pintarDeco();
  recomponer();
  $('#paleta button').focus({ preventScroll: true });
}
capa.addEventListener('keydown', (e) => {
  const paso = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
  const d = deco[elegida];
  if (!d) return;
  if (paso) { e.preventDefault(); mover(elegida, d.x + paso[0], d.y + paso[1]); recomponer(); }
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); quitar(); }
});
$('#herramientas').addEventListener('click', (e) => {
  const que = e.target.closest('button')?.dataset.hacer;
  if (que === 'quitar') quitar();
  else if (que) { cambios[que](deco[elegida]); tocada = true; situar(capa.children[elegida], deco[elegida]); recomponer(); }
});

// Paleta: cada toque añade una decoración en un hueco libre
async function pintarPaleta() {
  const ids = Object.keys(DECORACIONES);
  const rutas = await Promise.all(ids.map((d) => rutaDeco(d, form.categoria.value)));
  $('#paleta').innerHTML = ids.map((d, i) => `<li><button type="button" data-deco="${d}" aria-label="Añadir ${DECORACIONES[d].toLowerCase()}" title="${DECORACIONES[d]}"><img src="${rutas[i]}" alt="" loading="lazy"></button></li>`).join('');
}
const HUECOS = [[200, 200], [1400, 200], [200, 1000], [1400, 1000], [800, 160], [800, 1040], [180, 600], [1420, 600]];
$('#paleta').addEventListener('click', (e) => {
  const id = e.target.closest('[data-deco]')?.dataset.deco;
  if (!id) return;
  if (deco.length >= 12) { $('#aviso-deco').textContent = 'Caben doce decoraciones. Quita una para añadir otra.'; return; }
  $('#aviso-deco').textContent = '';
  const lejos = ([x, y]) => Math.min(Infinity, ...deco.map((d) => Math.hypot(d.x - x, d.y - y)));
  const [x, y] = HUECOS.reduce((a, b) => (lejos(b) > lejos(a) ? b : a));
  deco.push({ id, x, y, ancho: id.startsWith('estrella-') || id === 'dorada' ? 190 : 300, giro: 0 });
  tocada = true;
  pintarDeco().then(() => elegir(deco.length - 1));
  recomponer();
});
$('#sugeridas').addEventListener('click', () => { deco = sugeridas(form.mockup.value); tocada = false; elegida = -1; pintarDeco(); recomponer(); });
$('#sin-deco').addEventListener('click', () => { deco = []; tocada = true; elegida = -1; pintarDeco(); recomponer(); });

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
  pintarModelos();
  ($('#miniaturas button') || $('#portada')).focus();
});

form.addEventListener('change', async (e) => {
  const i = e.target;
  if (['mockup', 'fondo', 'categoria'].includes(i.name)) {
    if (i.name === 'mockup' && !tocada) { deco = sugeridas(i.value); elegida = -1; }
    if (i.name === 'categoria') pintarPaleta();
    componer();
    if (i.name !== 'mockup') pintarModelos();
    return;
  }
  if (i.type !== 'file' || !i.files[0]) return;
  if (i.id === 'portada') {
    const nuevas = [...i.files];
    i.value = '';
    const libres = 3 - hojas.length;
    $('#aviso').textContent = nuevas.length > libres ? 'Caben tres imágenes. Quita una si quieres cambiarla.' : '';
    try { hojas.push(...await Promise.all(nuevas.slice(0, libres).map(reducir))); } catch { $('#aviso').textContent = 'No pudimos abrir esa imagen. Usa un archivo JPG, PNG o WebP.'; }
    pintarMiniaturas();
    componer();
    pintarModelos();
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
  clearTimeout(espera);
  await componer({ base: false });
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
pintarModelos();
pintarPaleta();
