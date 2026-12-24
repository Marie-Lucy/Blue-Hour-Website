// Biblioteca del inicio: busca, filtra, ordena, guarda y abre cada ficha sin salir de la página
import { $, $$, esc, plano, cuenta, color, tarjeta, descarga, botonGuardar, fotoDe } from './comun.js';
import { CATEGORIAS, FORMATOS } from './datos.js';
import { todas, guardadas } from './almacen.js';

const PRIMERAS = matchMedia('(max-width: 34rem)').matches ? 4 : 8;
const plantillas = await todas();
const cajas = $$('#chips [name=cat]');
const boton = $('#solo-guardadas');
let desplegada = false;
let soloGuardadas = false;

const textoDe = (p) => plano([p.titulo, p.desc, CATEGORIAS[p.categoria].nombre, ...(p.incluye || []), ...p.formatos.map((f) => FORMATOS[f].nombre)].join(' '));
const cumple = (p, { cats, formato, palabras }) => (!cats.length || cats.includes(p.categoria))
  && (!formato || p.formatos.includes(formato))
  && (!soloGuardadas || guardadas().includes(p.slug))
  && palabras.every((w) => textoDe(p).includes(w));

function pintar({ animar = true } = {}) {
  const f = {
    cats: cajas.filter((c) => c.checked).map((c) => c.value),
    formato: $('#formato').value,
    palabras: plano($('#q').value).split(/\s+/).filter(Boolean),
  };
  const orden = $('#orden').value;
  const lista = plantillas.filter((p) => cumple(p, f));
  if (orden === 'nombre') lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
  if (orden === 'paginas') lista.sort((a, b) => b.paginas - a.paginas);

  const visibles = desplegada ? lista : lista.slice(0, PRIMERAS);
  $('#lista').innerHTML = visibles.map(tarjeta).join('');
  $$('#lista .tarjeta').forEach((t, i) => { if (animar) t.style.setProperty('--i', Math.min(i, 8)); else t.style.animation = 'none'; });

  $('#todas').checked = !f.cats.length;
  boton.setAttribute('aria-pressed', soloGuardadas);
  // El número de cada categoría cuenta con el resto de filtros puestos
  const sinCat = plantillas.filter((p) => cumple(p, { ...f, cats: [] }));
  $$('[data-cuenta]').forEach((e) => { const c = e.dataset.cuenta; e.textContent = c ? sinCat.filter((p) => p.categoria === c).length : sinCat.length; });

  const filtrando = f.cats.length || f.formato || f.palabras.length || soloGuardadas;
  $('#total').innerHTML = `${cuenta(lista.length, 'plantilla', 'plantillas')}${filtrando ? ' <button type="button" class="enlace" data-limpiar>Quitar filtros</button>' : ''}`;
  $('#vacio').hidden = lista.length > 0;
  const nada = soloGuardadas && !guardadas().length;
  $('#vacio h3').textContent = nada ? 'Aún no has guardado ninguna' : 'No hay plantillas con esos filtros';
  $('#vacio p').textContent = nada ? 'Toca el marcador de una tarjeta y la tendrás aquí.' : 'Prueba con otra palabra o quita algún filtro.';
  $('#mas').hidden = desplegada || lista.length <= PRIMERAS;
  $('#mas button').textContent = `Ver ${lista.length - PRIMERAS} más`;

  // La dirección recuerda los filtros, para volver atrás o compartirla
  const u = new URLSearchParams();
  if (f.cats.length) u.set('cat', f.cats.join(','));
  if (f.formato) u.set('formato', f.formato);
  if ($('#q').value.trim()) u.set('q', $('#q').value.trim());
  try { history.replaceState(null, '', `${location.pathname}${u.size ? `?${decodeURIComponent(u)}` : ''}${location.hash}`); } catch { /* vista previa sin dirección propia */ }
}

function filtrar({ cats = [], formato = '', q = '', guardadas: g = false } = {}) {
  cajas.forEach((c) => { c.checked = cats.includes(c.value); });
  $('#formato').value = formato;
  $('#q').value = q;
  soloGuardadas = g;
  desplegada = false;
  pintar();
}

function irABiblioteca() {
  // Se mide con la posición real: la de Lenis puede ir un instante por detrás
  const b = $('#biblioteca');
  const y = b.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(b).scrollMarginTop);
  if (window.lenis) window.lenis.scrollTo(y); else scrollTo(0, y);
  $('#t-biblioteca').focus({ preventScroll: true });
}

$('#chips').addEventListener('change', (e) => {
  if (e.target.id === 'todas') cajas.forEach((c) => { c.checked = false; });
  desplegada = false;
  pintar();
});
$('#q').addEventListener('input', () => { desplegada = false; pintar(); });
$('#busca').addEventListener('submit', (e) => e.preventDefault());
['#formato', '#orden'].forEach((s) => $(s).addEventListener('change', () => pintar()));
boton.addEventListener('click', () => { soloGuardadas = !soloGuardadas; pintar(); });
$('#mas button').addEventListener('click', () => {
  desplegada = true;
  pintar({ animar: false });
  $$('#lista h3 a')[PRIMERAS]?.focus({ preventScroll: true });
});
document.addEventListener('guardadas', () => { if (soloGuardadas) pintar({ animar: false }); });

// Flores, arcos, apps y buscador de la cabecera llevan a la biblioteca ya filtrada
const cerrarMenu = () => { if (document.body.classList.contains('menu-abierto')) $('#abrir-menu').click(); };
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-limpiar]')) { filtrar(); $('#t-biblioteca').focus({ preventScroll: true }); return; }
  if (e.target.closest('.menu nav a')) cerrarMenu();
  const a = e.target.closest('a[data-cat], a[data-formato], a[data-ver-guardadas]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  e.stopPropagation();
  cerrarMenu();
  filtrar({ cats: a.dataset.cat?.split(','), formato: a.dataset.formato, guardadas: 'verGuardadas' in a.dataset });
  irABiblioteca();
}, true);
$('[data-buscador]').addEventListener('submit', (e) => {
  e.preventDefault();
  cerrarMenu();
  filtrar({ q: $('input', e.target).value });
  irABiblioteca();
});

// Ficha rápida
const ficha = $('#rapida');
function abrir(p) {
  const cat = CATEGORIAS[p.categoria];
  const elegido = p.formatos.includes($('#formato').value) ? $('#formato').value : p.formatos[0];
  ficha.innerHTML = `<button type="button" class="cerrar" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg></button>
    <div class="dentro-rapida t-${color(p.pestana || cat.color)}">
      <div class="lado"><img src="${esc(fotoDe(p))}" width="1080" height="810" alt="Portada de ${esc(p.titulo)}"></div>
      <div>
        <p class="dato">${cat.nombre}, ${cuenta(p.paginas, 'página', 'páginas')}, gratis</p>
        <h2 id="t-rapida">${esc(p.titulo)}</h2>
        <p>${esc(p.desc)}</p>
        ${p.incluye?.length ? `<h3>Qué incluye</h3><ul class="incluye">${p.incluye.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
        <fieldset class="opciones"><legend>Elige el formato</legend>${p.formatos.map((f) => `<label><input type="radio" name="f-rapida" value="${f}" ${f === elegido ? 'checked' : ''}><span>${FORMATOS[f].nombre}</span></label>`).join('')}</fieldset>
        <p data-detalle aria-live="polite"></p>
        <div class="acciones"><span data-descarga></span>${botonGuardar(p, true)}</div>
      </div>
    </div>`;
  const formato = () => {
    const f = $('[name=f-rapida]:checked', ficha).value;
    $('[data-detalle]', ficha).innerHTML = `<strong>${FORMATOS[f].medida}.</strong> ${FORMATOS[f].uso}`;
    $('[data-descarga]', ficha).innerHTML = descarga(p, f);
  };
  $('.opciones', ficha).addEventListener('change', formato);
  formato();
  window.lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  ficha.showModal();
  ficha.scrollTop = 0;
}
ficha.setAttribute('data-lenis-prevent', '');
ficha.addEventListener('click', (e) => { if (e.target === ficha || e.target.closest('.cerrar')) ficha.close(); });
ficha.addEventListener('close', () => { document.documentElement.style.overflow = ''; window.lenis?.start(); });
$('#lista').addEventListener('click', (e) => {
  const a = e.target.closest('h3 a');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const p = plantillas.find((x) => x.slug === a.closest('.tarjeta').dataset.slug);
  if (p) { e.preventDefault(); abrir(p); }
});

const inicial = new URLSearchParams(location.search);
filtrar({ cats: (inicial.get('cat') || '').split(','), formato: inicial.get('formato') || '', q: inicial.get('q') || '' });
