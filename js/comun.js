// Cabecera, tarjetas y ayudas que comparten todas las páginas
import { CATEGORIAS, FORMATOS } from './datos.js';
import { guardadas, alternarGuardada } from './almacen.js';

export const $ = (s, raiz = document) => raiz.querySelector(s);
export const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const plano = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const cuenta = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
// Cuánto trae: stickers o tarjetas, si la plantilla es para recortar, o páginas
export const tamano = (p) => (p.stickers ? cuenta(p.stickers, 'sticker', 'stickers') : p.tarjetas ? cuenta(p.tarjetas, 'tarjeta', 'tarjetas') : cuenta(p.paginas, 'página', 'páginas'));
export const formatosDe = (p) => p.formatos.map((f) => FORMATOS[f].nombre).join(', ');

const COLORES = ['rosa', 'lila', 'lima', 'ocre', 'blanco'];
export const color = (c) => (COLORES.includes(c) ? c : 'rosa');

const urls = new Map();
const urlDe = (blob) => { if (!urls.has(blob)) urls.set(blob, URL.createObjectURL(blob)); return urls.get(blob); };
export const fotoDe = (p) => (p.foto instanceof Blob ? urlDe(p.foto) : p.foto || 'assets/img/sin-portada.svg');

// Botón de descarga de un formato, o aviso si todavía no hay archivo
export function descarga(p, formato, clase = 'boton') {
  const a = p.archivos?.[formato];
  if (!a) return `<span class="${clase} pronto">Muy pronto</span>`;
  if (formato === 'notion') {
    return /^https:\/\//.test(a) ? `<a class="${clase}" href="${esc(a)}" target="_blank" rel="noopener">Abrir en Notion</a>` : `<span class="${clase} pronto">Muy pronto</span>`;
  }
  const href = a instanceof Blob ? urlDe(a) : a;
  return `<a class="${clase}" href="${esc(href)}" download="${esc(a.name || String(a).split('/').pop())}"><span class="verbo">Descargar</span> ${FORMATOS[formato].nombre}</a>`;
}

// Versiones para elegir. La primera siempre usa los archivos principales de la plantilla
const versionesDe = (p) => p.versiones || (p.archivosNegro ? [{ id: 'color', nombre: 'A color' }, { id: 'negro', nombre: 'Blanco y negro', archivos: p.archivosNegro }] : []);
// Formato y, si la plantilla tiene varias, versión. Pinta el detalle, el botón de descarga y la foto de la versión
export const opciones = (p, elegido = p.formatos[0]) => `<fieldset class="opciones"><legend>Elige el formato</legend>${p.formatos.map((f) => `<label><input type="radio" name="formato-ficha" value="${f}" ${f === elegido ? 'checked' : ''}><span>${FORMATOS[f].nombre}</span></label>`).join('')}</fieldset>
  ${versionesDe(p).length ? `<fieldset class="opciones"><legend>Elige la versión</legend>${versionesDe(p).map((v, i) => `<label><input type="radio" name="version-ficha" value="${esc(v.id)}" ${i ? '' : 'checked'}><span>${esc(v.nombre)}</span></label>`).join('')}</fieldset>` : ''}`;
// Descarga opcional que va aparte de las páginas, como las portadas
export const lugarExtra = (p) => (p.extra ? '<p class="extra" data-extra></p>' : '');
export function activarOpciones(p, raiz, detalle, boton, imagen) {
  const pintar = (e) => {
    const f = $('[name=formato-ficha]:checked', raiz).value;
    const version = versionesDe(p).find((v) => v.id === $('[name=version-ficha]:checked', raiz)?.value);
    detalle.innerHTML = `<strong>${FORMATOS[f].medida}.</strong> ${esc(p.usos?.[f] || FORMATOS[f].uso)}`;
    boton.innerHTML = descarga(version?.archivos ? { ...p, archivos: version.archivos } : p, f);
    const extra = p.extra && (version?.extra || p.extra.archivos)[f];
    if (p.extra) $('[data-extra]', raiz).innerHTML = extra ? `Extra opcional: <a href="${esc(extra)}" download="${esc(extra.split('/').pop())}">descargar ${esc(version?.extraNombre || p.extra.nombre)}</a>` : '';
    if (e?.target.name === 'version-ficha' && version.foto) imagen.src = version.foto;
  };
  $$('.opciones', raiz).forEach((o) => o.addEventListener('change', pintar));
  pintar();
}

const MARCADOR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.500h12v17l-6-4.500-6 4.500z"/></svg>';
export const botonGuardar = (p, texto = false) => {
  const si = guardadas().includes(p.slug);
  return `<button type="button" class="guardar${texto ? ' boton claro' : ''}" data-guardar="${esc(p.slug)}" aria-pressed="${si}" ${texto ? '' : `aria-label="Guardar ${esc(p.titulo)}"`}>${MARCADOR}${texto ? `<span>${si ? 'Guardada' : 'Guardar'}</span>` : ''}</button>`;
};

export function tarjeta(p) {
  const cat = CATEGORIAS[p.categoria];
  const tono = color(p.pestana || cat.color);
  const listo = p.formatos.find((f) => p.archivos?.[f]);
  const enlace = `plantilla.html?p=${encodeURIComponent(p.slug)}`;
  return `<li class="tarjeta t-${tono}" data-slug="${esc(p.slug)}">
    <span class="pestana">${cat.nombre}</span>
    <div class="cuerpo">
      <img class="marco-${color(p.marco || 'blanco')}" src="${esc(fotoDe(p))}" width="1080" height="810" alt="" loading="lazy">
      <h3><a href="${enlace}">${esc(p.titulo)}</a></h3>
      <p class="dato">${tamano(p)}<span class="en-formatos"> en ${formatosDe(p)}</span></p>
      <p class="resumen">${esc(p.desc)}</p>
      <div class="pie"><span class="gratis">Gratis</span>${listo ? descarga(p, listo) : '<span class="ver" aria-hidden="true">Ver</span>'}${botonGuardar(p)}</div>
    </div>
  </li>`;
}

export function pintarContador() {
  $$('[data-contador]').forEach((e) => { e.textContent = guardadas().length; });
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-guardar]');
  if (!b) return;
  const lista = alternarGuardada(b.dataset.guardar);
  $$('[data-guardar]').filter((x) => x.dataset.guardar === b.dataset.guardar).forEach((x) => {
    const si = lista.includes(x.dataset.guardar);
    x.setAttribute('aria-pressed', si);
    const t = $('span', x);
    if (t) t.textContent = si ? 'Guardada' : 'Guardar';
  });
  pintarContador();
  document.dispatchEvent(new Event('guardadas'));
});

const menu = $('#abrir-menu');
menu?.addEventListener('click', () => {
  const abierto = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', abierto);
  document.body.classList.toggle('menu-abierto', abierto);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-abierto')) { menu.click(); menu.focus(); }
});
pintarContador();
