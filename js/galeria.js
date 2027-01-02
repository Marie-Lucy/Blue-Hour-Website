// Ficha de plantilla: miniaturas de las páginas bajo la foto y visor para verlas en grande
import { $, $$, esc } from './comun.js';
import { VISTAS, vistasDe, textoVer } from './vistas.js';

const FLECHA = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function activarGaleria(p, raiz) {
  const caja = $('.galeria', raiz);
  if (!caja) return;
  const lista = $('ul', caja);
  const [foto, tablilla] = [$('.foto', raiz), $('.tablilla', raiz)];
  caja.classList.toggle('apaisada', !!VISTAS[p.slug].apaisada);
  let vistas = [];

  // En dos columnas, la galería termina a la altura de la tablilla. Prueba columnas y filas: que sobre poco
  // espacio, pero que se vean al menos seis páginas. Lo poco que falte lo cubre la columna más corta al estirarse
  function ajustar() {
    const minis = $$('li', lista);
    const mostrar = (n) => minis.forEach((m, i) => { m.hidden = i >= n; });
    mostrar(Infinity);
    caja.style.removeProperty('--columnas');
    caja.style.removeProperty('--recorte');
    delete caja.dataset.mosaico;
    const ficha = $('.ficha', raiz);
    if (getComputedStyle(ficha).gridTemplateColumns.split(' ').length < 2) return;
    ficha.classList.add('midiendo');
    const resto = caja.offsetTop - foto.offsetTop + caja.offsetHeight - lista.offsetHeight;
    const libre = tablilla.offsetHeight - resto;
    if (minis.length === 1) caja.style.setProperty('--recorte', `${Math.max(220, libre - $('span', minis[0]).offsetHeight - 8)}px`);
    else if (minis.length === 3) {
      // Con tres, una grande y dos pequeñas: al lado o debajo, según el alto que haya
      const nota = (m) => { caja.dataset.mosaico = m; return Math.abs(libre - lista.offsetHeight); };
      const lado = nota('lado');
      if (lado < nota('arriba')) caja.dataset.mosaico = 'lado';
    } else {
      const meta = Math.min(6, minis.length);
      let mejor;
      for (let c = 2; c <= 6; c += 1) {
        caja.style.setProperty('--columnas', c);
        if (minis[0].offsetWidth < 88) break;
        for (let f = 1; f <= Math.ceil(minis.length / c); f += 1) {
          mostrar(c * f);
          const sobra = libre - lista.offsetHeight;
          const nota = Math.abs(sobra) + Math.max(0, meta - c * f) * 60 + Math.max(0, c * f - minis.length) * 120 + (sobra < -160 ? 400 : 0);
          if (!mejor || nota < mejor.nota) mejor = { c, f, nota };
          if (sobra < 0) break;
        }
      }
      if (mejor) { caja.style.setProperty('--columnas', mejor.c); mostrar(mejor.c * mejor.f); }
    }
    ficha.classList.remove('midiendo');
  }

  function pintar() {
    const version = $('[name=version-ficha]:checked', raiz)?.value;
    vistas = vistasDe(p, version);
    lista.innerHTML = vistas.map((v, i) => `<li><button type="button" data-ver="${i}"><img src="${v.src}" alt="" loading="lazy" decoding="async"><span>${esc(v.nombre)}</span></button></li>`).join('');
    $('.alto [data-ver]', caja).textContent = textoVer(p, version);
    caja.classList.toggle('sola', vistas.length === 1);
    ajustar();
  }

  const visor = document.createElement('dialog');
  visor.id = 'visor';
  visor.setAttribute('aria-label', `Páginas de ${p.titulo}`);
  visor.innerHTML = `<div class="barra"><p aria-live="polite"><strong></strong> <span></span></p><button type="button" class="cerrar" aria-label="Cerrar">${FLECHA('M4 4l16 16M20 4L4 20')}</button></div>
    <div class="escenario"><button type="button" class="pasar" data-paso="-1" aria-label="Página anterior">${FLECHA('M15 4l-8 8 8 8')}</button><img alt="" draggable="false"><button type="button" class="pasar" data-paso="1" aria-label="Página siguiente">${FLECHA('M9 4l8 8-8 8')}</button></div>
    <ul class="tira"></ul>`;
  document.body.append(visor);
  const grande = $('.escenario img', visor);
  let actual = 0;
  function ir(n) {
    actual = (n + vistas.length) % vistas.length;
    const v = vistas[actual];
    const paginas = vistas.filter((x) => !x.extra).length;
    grande.src = v.src;
    grande.alt = `${v.nombre}, ${p.titulo}`;
    $('.barra strong', visor).textContent = v.nombre;
    $('.barra span', visor).textContent = paginas > 1 && !v.extra ? `${actual + 1} de ${paginas}` : '';
    $$('.tira button', visor).forEach((b, i) => { if (i === actual) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    const tira = $('.tira', visor);
    const mini = tira.children[actual];
    tira.scrollLeft = mini.offsetLeft - (tira.clientWidth - mini.offsetWidth) / 2;
    // La siguiente queda lista para que pasar la página sea inmediato
    new Image().src = vistas[(actual + 1) % vistas.length].src;
  }
  function abrir(n) {
    $('.tira', visor).innerHTML = vistas.map((v, i) => `<li><button type="button" data-ir="${i}" aria-label="${esc(v.nombre)}"><img src="${v.src}" alt="" loading="lazy" decoding="async"></button></li>`).join('');
    visor.classList.toggle('una', vistas.length < 2);
    document.documentElement.style.overflow = 'hidden';
    visor.showModal();
    ir(n);
  }
  visor.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.paso) ir(actual + Number(b.dataset.paso));
    else if (b?.dataset.ir) ir(Number(b.dataset.ir));
    else if (b || e.target === visor || e.target.classList.contains('escenario')) visor.close();
  });
  visor.addEventListener('keydown', (e) => {
    const paso = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (paso) { e.preventDefault(); ir(actual + paso); }
  });
  let inicio = null;
  const escenario = $('.escenario', visor);
  escenario.addEventListener('touchstart', (e) => { inicio = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  escenario.addEventListener('touchend', (e) => {
    if (!inicio || vistas.length < 2) return;
    const [x, y] = [e.changedTouches[0].clientX - inicio.clientX, e.changedTouches[0].clientY - inicio.clientY];
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) ir(actual + (x < 0 ? 1 : -1));
    inicio = null;
  });
  visor.addEventListener('close', () => { document.documentElement.style.overflow = ''; });

  caja.addEventListener('click', (e) => { const b = e.target.closest('[data-ver]'); if (b) abrir(Number(b.dataset.ver)); });
  raiz.addEventListener('change', (e) => { if (e.target.name === 'version-ficha') pintar(); });
  pintar();
  // Al cambiar el ancho o cargar las letras cambia el alto de la tablilla
  const ver = new ResizeObserver(() => requestAnimationFrame(ajustar));
  [raiz, ...$$('.papel > *', tablilla)].forEach((e) => ver.observe(e));
  if (location.hash === '#paginas') caja.scrollIntoView();
}
