// Exporta cada sticker como PNG transparente: node herramientas/exportar-stickers.mjs <carpeta> [color|chocolate|byn]
// Necesita Playwright y la web servida en http://localhost:8132 (python3 -m http.server 8132)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [carpeta, color = 'color'] = process.argv.slice(2);
const HOJAS = ['etiquetas', 'frases', 'dibujos', 'abecedario', 'fechas-y-listas', 'cintas-y-marcos', 'memo-pads', 'memo-pads-con-forma'];
// Las piezas sin texto llevan nombre propio
const DIBUJOS = 'taza libro reloj magdalena fresa sobre lazo boton luna lapiz flor tulipan vela audifonos mochila calculadora calendario libros cerezas regalo estrella dona computadora bebida lazo-redondo'.split(' ');
const OTROS = { 'cintas-y-marcos': ['cinta-rayas', 'cinta-lunares', 'cinta-flores', 'cinta-cuadros', 'cinta-lazos', 'cinta-corazones', 'cinta-rombos', 'marco-flores', '', 'marco-lazo'], 'memo-pads-con-forma': ['', '', 'taza', '', 'fresa', ''] };
const limpio = (t) => t.replace(/ñ/g, 'nn').replace(/Ñ/g, 'NN').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SIGNOS = { '¡': 'abre-exclamacion', '!': 'cierra-exclamacion', '¿': 'abre-pregunta', '?': 'cierra-pregunta' };

const navegador = await chromium.launch();
await Promise.all([0, 1, 2, 3].map(async (turno) => {
  const p = await navegador.newPage({ deviceScaleFactor: 5, viewport: { width: 800, height: 1130 } });
  await p.goto(`http://localhost:8132/disenos/stickers.html?hoja=a4&color=${color}&suelto=1`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.addStyleTag({ content: '.st, .cab { visibility: hidden } .st.ver { visibility: visible } body, svg { background: none }' });
  for (let h = turno; h < HOJAS.length; h += 4) {
    const textos = await p.evaluate((i) => { document.querySelectorAll('body > svg').forEach((s, j) => { s.style.display = i === j ? 'block' : 'none'; }); return [...document.querySelectorAll('body > svg')[i].querySelectorAll('.st')].map((g) => [...g.querySelectorAll('text')].map((t) => t.textContent).join(' ')); }, h);
    const dir = path.join(carpeta, `${h + 1}-${HOJAS[h]}`);
    fs.mkdirSync(dir, { recursive: true });
    const usados = {};
    for (let k = 0; k < textos.length; k += 1) {
      const base = h === 2 ? DIBUJOS[k] : OTROS[HOJAS[h]]?.[k] || SIGNOS[textos[k]] || limpio(textos[k]) || (h === 3 ? 'corazon' : 'adorno');
      usados[base] = (usados[base] || 0) + 1;
      const clip = await p.evaluate(([i, j]) => {
        document.querySelector('.st.ver')?.classList.remove('ver');
        const g = document.querySelectorAll('body > svg')[i].querySelectorAll('.st')[j];
        g.classList.add('ver');
        // El contorno va primero: su caja no incluye el borde blanco, por eso el margen
        const r = g.getBoundingClientRect();
        const m = 28;
        const [x, y] = [Math.max(0, r.left - m), Math.max(0, r.top - m)];
        return { x, y, width: Math.min(794, r.right + m) - x, height: Math.min(1122, r.bottom + m) - y };
      }, [h, k]);
      await p.screenshot({ path: path.join(dir, `${base}${usados[base] > 1 ? `-${usados[base]}` : ''}.png`), clip, omitBackground: true });
    }
  }
}));
await navegador.close();
