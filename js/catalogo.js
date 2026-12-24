import { $, $$, plano, tarjeta, cuenta } from './comun.js';
import { todas } from './almacen.js';

const form = $('#filtros');
const plantillas = await todas();
const inicial = new URLSearchParams(location.search);

(inicial.get('cat') || '').split(',').forEach((c) => { const i = form.querySelector(`[name=cat][value="${CSS.escape(c)}"]`); if (i) i.checked = true; });
['formato', 'hoja'].forEach((n) => { const i = form.querySelector(`[name=${n}][value="${CSS.escape(inicial.get(n) || '')}"]`); if (i) i.checked = true; });
$('#buscar-catalogo').value = inicial.get('q') || '';

function pintar() {
  const d = new FormData(form);
  const cats = d.getAll('cat');
  const [formato, hoja, q] = [d.get('formato'), d.get('hoja'), $('#buscar-catalogo').value.trim()];
  const orden = $('#orden').value;
  const palabras = plano(q).split(/\s+/).filter(Boolean);
  const lista = plantillas.filter((p) => {
    const texto = plano(`${p.titulo} ${p.desc} ${p.categoria} ${(p.incluye || []).join(' ')}`);
    return (!cats.length || cats.includes(p.categoria)) && (!formato || p.formatos.includes(formato))
      && (!hoja || p.hoja === hoja) && palabras.every((w) => texto.includes(w));
  });
  if (orden === 'nombre') lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
  if (orden === 'paginas') lista.sort((a, b) => b.paginas - a.paginas);
  $('#lista').innerHTML = lista.map(tarjeta).join('');
  $('#total').textContent = `${lista.length} de ${cuenta(plantillas.length, 'plantilla', 'plantillas')}`;
  $('#vacio').hidden = lista.length > 0;
  const u = new URLSearchParams();
  if (cats.length) u.set('cat', cats.join(','));
  if (formato) u.set('formato', formato);
  if (hoja) u.set('hoja', hoja);
  if (q) u.set('q', q);
  history.replaceState(null, '', u.size ? `?${decodeURIComponent(u)}` : location.pathname);
}

form.addEventListener('input', pintar);
form.addEventListener('submit', (e) => e.preventDefault());
$('#orden').addEventListener('change', pintar);
$$('[data-limpiar]').forEach((b) => b.addEventListener('click', () => {
  $$('[name=cat]', form).forEach((i) => { i.checked = false; });
  $$('[value=""]', form).forEach((i) => { i.checked = true; });
  $('#buscar-catalogo').value = '';
  pintar();
}));
// En móvil los filtros empiezan plegados
if (matchMedia('(max-width: 56rem)').matches) $('#panel-filtros').open = false;
pintar();
