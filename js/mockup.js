// Monta la portada de una plantilla: coloca las imágenes subidas en un mockup y añade las decoraciones
const ANCHO = 1600;
const ALTO = 1200;
const FONDOS = { lila: '#ffedf8', rosa: '#f6c3d6', lima: '#ced9a8', ocre: '#9ea767' };
const FLORES = {
  estudio: 'organizacion', tarjetas: 'manualidades', agendas: 'bodas', trabajo: 'organizacion', grupos: 'organizacion', manualidades: 'manualidades',
  stickers: 'manualidades', cuadernos: 'cuadernos', bienestar: 'cuadernos', bodas: 'bodas', bundles: 'bodas',
};
// Mockups para elegir. Cada decoración: [cuál, x, y, ancho, giro] sobre un lienzo de 1600 × 1200
export const MODELOS = {
  hojas: { nombre: 'Tres hojas', deco: [['estrellas', 135, 160, 185, -8], ['estrella-vino', 1410, 175, 150, 12], ['estrella-vino', 640, 1035, 160, -20], ['flor', 1345, 930, 330, 10]] },
  duo: { nombre: 'Dos hojas', deco: [['estrellas', 1440, 195, 215, 6], ['lazo', 300, 930, 300, -8]] },
  una: { nombre: 'Una hoja', deco: [['estrella-vino', 330, 330, 190, -10], ['orquidea', 1240, 900, 400, 8]] },
  abanico: { nombre: 'Abanico', deco: [['estrellas', 800, 1040, 270, 0], ['dorada', 175, 220, 130, -8], ['dorada', 1435, 230, 110, 8]] },
  tableta: { nombre: 'Tableta', deco: [['estrellas', 1455, 235, 215, 8], ['flor', 1300, 930, 330, 10]] },
  cuaderno: { nombre: 'Cuaderno', deco: [['estrella-vino', 1455, 160, 160, 10], ['lirio', 215, 985, 340, -12]] },
  computadora: { nombre: 'Computadora', deco: [['estrellas', 1400, 200, 230, 8], ['calas', 190, 850, 320, -8]] },
  sola: { nombre: 'Solo la imagen', deco: [] },
};
export const DECORACIONES = {
  estrellas: 'Estrellas', 'estrella-vino': 'Estrella vino', 'estrella-rosa': 'Estrella rosa', dorada: 'Estrella dorada', doradas: 'Tres doradas',
  brillantina: 'Estrella con brillantina', lunares: 'Estrella de lunares', flor: 'Flor de la categoría', orquidea: 'Orquídea rosa', 'orquidea-suave': 'Orquídea clara',
  'orquidea-azul': 'Orquídea azul', lirio: 'Lirio', calas: 'Calas', anturio: 'Anturio', amapola: 'Amapola', bolitas: 'Flores verdes', enredadera: 'Enredadera',
  lazo: 'Lazo', cascabel: 'Cascabel', espiral: 'Espiral', gatito: 'Gatito',
};
export const sugeridas = (estilo) => (MODELOS[estilo] || MODELOS.hojas).deco.map(([id, x, y, ancho, giro]) => ({ id, x, y, ancho, giro }));

const cargas = new Map();
const cargar = (src) => {
  if (!cargas.has(src)) {
    cargas.set(src, new Promise((ok, mal) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => { cargas.delete(src); mal(new Error(src)); };
      i.src = src;
    }));
  }
  return cargas.get(src);
};
const mapas = new WeakMap();
const mapaDe = (b) => { if (!mapas.has(b)) mapas.set(b, createImageBitmap(b)); return mapas.get(b); };

const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const enBlob = (l, tipo, calidad) => new Promise((ok, mal) => { l.toBlob((b) => (b ? ok(b) : mal(new Error('imagen'))), tipo, calidad); });
// Las sombras no siguen la escala del lienzo, por eso se multiplican por la suya
const sombra = (c, y, borroso, fuerza) => { const e = c.canvas.width / ANCHO; c.shadowColor = `rgb(40 32 24 / ${fuerza})`; c.shadowOffsetY = y * e; c.shadowBlur = borroso * e; };
const sinSombra = (c) => { c.shadowColor = 'transparent'; };

// Llena el hueco sin deformar; si sobra alto, se conserva la parte de arriba
function llenar(c, img, x, y, w, h) {
  const e = Math.max(w / img.width, h / img.height);
  c.drawImage(img, (img.width - w / e) / 2, 0, w / e, h / e, x, y, w, h);
}
const proporcion = (img) => Math.min(1.8, Math.max(0.56, img.width / img.height));

function cuadricula(c, x, y, w, h, paso, color) {
  c.strokeStyle = color;
  c.lineWidth = 2;
  c.beginPath();
  for (let i = x + paso; i < x + w; i += paso) { c.moveTo(i, y); c.lineTo(i, y + h); }
  for (let j = y + paso; j < y + h; j += paso) { c.moveTo(x, j); c.lineTo(x + w, j); }
  c.stroke();
}
const girado = (c, x, y, giro, pintar) => { c.save(); c.translate(x, y); c.rotate(giro * Math.PI / 180); pintar(); c.restore(); };
function bloque(c, x, y, w, h, r, color) { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }

// Una página: la imagen subida o, si falta, papel de color con cuadrícula
function pagina(c, x, y, w, h, img, papel, rotulo) {
  c.fillStyle = img ? '#fff' : papel;
  c.fillRect(x, y, w, h);
  if (img) { llenar(c, img, x, y, w, h); return; }
  cuadricula(c, x, y, w, h, 46, 'rgb(40 64 31 / .1)');
  if (!rotulo) return;
  c.fillStyle = '#28401f';
  c.font = '600 46px Poppins, sans-serif';
  c.textAlign = 'center';
  c.fillText(rotulo, x + w / 2, y + h / 2);
}

function hoja(c, { x, y, giro, lado: medio, papel, prop, max = 900 }, img, rotulo) {
  const r = img ? proporcion(img) : prop;
  const lado = Math.min(medio, max / Math.sqrt(r));
  const w = lado * Math.sqrt(r);
  const h = lado / Math.sqrt(r);
  girado(c, x, y, giro, () => {
    c.fillStyle = '#fff';
    sombra(c, 20, 44, 0.3);
    c.fillRect(-w / 2, -h / 2, w, h);
    sinSombra(c);
    pagina(c, -w / 2, -h / 2, w, h, img, papel, rotulo);
  });
  return h;
}

const ROSA = '#f6c3d6';
const BROTE = '#e6ecd0';
const PINTAR = {
  hojas(c, f, r) {
    hoja(c, { x: 1090, y: 520, giro: 6, lado: 640, papel: ROSA, prop: 0.76 }, f[1], r(1));
    hoja(c, { x: 500, y: 570, giro: -7, lado: 725, papel: '#fff', prop: 0.707 }, f[0], r(0));
    hoja(c, { x: 895, y: 900, giro: 11, lado: 470, papel: BROTE, prop: 1.45 }, f[2], r(2));
  },
  duo(c, f, r) {
    hoja(c, { x: 1080, y: 620, giro: 7, lado: 770, papel: ROSA, prop: 0.707 }, f[1], r(1));
    hoja(c, { x: 580, y: 590, giro: -5, lado: 810, papel: '#fff', prop: 0.707 }, f[0], r(0));
  },
  async una(c, f, r) {
    const h = hoja(c, { x: 800, y: 630, giro: 2, lado: 850, papel: '#fff', prop: 0.707 }, f[0], r(0));
    const pinza = await cargar('assets/img/recortes/pinza.webp');
    sombra(c, 8, 16, 0.3);
    c.drawImage(pinza, 800 + h * 0.017 - 85, 630 - h / 2 - 122, 170, 148);
    sinSombra(c);
  },
  abanico(c, f, r) {
    hoja(c, { x: 440, y: 640, giro: -13, max: 620, lado: 680, papel: BROTE, prop: 0.707 }, f[1], r(1));
    hoja(c, { x: 1160, y: 640, giro: 13, max: 620, lado: 680, papel: ROSA, prop: 0.707 }, f[2], r(2));
    hoja(c, { x: 800, y: 570, giro: 0, lado: 780, papel: '#fff', prop: 0.707 }, f[0], r(0));
  },
  tableta(c, f, r) {
    hoja(c, { x: 1170, y: 580, giro: 8, lado: 640, papel: ROSA, prop: 0.76 }, f[1], r(1));
    const p = f[0] ? proporcion(f[0]) : 0.75;
    const e = Math.min(800, 940 * Math.sqrt(p), 1120 / Math.sqrt(p));
    const [w, h, b] = [e * Math.sqrt(p), e / Math.sqrt(p), 34];
    girado(c, 700, 600, -5, () => {
      sombra(c, 26, 56, 0.38);
      bloque(c, -w / 2 - b, -h / 2 - b, w + b * 2, h + b * 2, 58, '#23281f');
      sinSombra(c);
      c.beginPath();
      c.roundRect(-w / 2, -h / 2, w, h, 26);
      c.clip();
      pagina(c, -w / 2, -h / 2, w, h, f[0], '#fff', r(0));
    });
  },
  cuaderno(c, f, r) {
    girado(c, 800, 600, -3, () => {
      const [w, h] = [595, 800];
      sombra(c, 26, 54, 0.36);
      bloque(c, -w - 40, -h / 2 - 26, w * 2 + 80, h + 52, 26, '#ab3f5f');
      sinSombra(c);
      pagina(c, -w - 12, -h / 2, w, h, f[0], '#fff', r(0));
      pagina(c, 12, -h / 2, w, h, f[1], '#fff', r(1));
      for (const lado of [-1, 1]) {
        const g = c.createLinearGradient(lado * 12, 0, lado * 90, 0);
        g.addColorStop(0, 'rgb(40 32 24 / .24)');
        g.addColorStop(1, 'rgb(40 32 24 / 0)');
        c.fillStyle = g;
        c.fillRect(lado > 0 ? 12 : -90, -h / 2, 78, h);
      }
      for (let y = -h / 2 + 50; y < h / 2 - 20; y += 58) {
        c.fillStyle = '#4b4038';
        for (const x of [-34, 34]) { c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); }
        c.lineCap = 'round';
        c.lineWidth = 11;
        c.strokeStyle = '#a9823f';
        c.beginPath(); c.moveTo(-34, y); c.quadraticCurveTo(0, y - 26, 34, y); c.stroke();
        c.lineWidth = 4;
        c.strokeStyle = '#ecd7a2';
        c.beginPath(); c.moveTo(-30, y - 5); c.quadraticCurveTo(0, y - 27, 30, y - 5); c.stroke();
      }
    });
  },
  computadora(c, f, r) {
    const [w, h] = [1010, 632];
    sombra(c, 24, 50, 0.34);
    bloque(c, 800 - w / 2 - 28, 190, w + 56, h + 60, 34, '#23281f');
    bloque(c, 800 - w / 2 - 125, 190 + h + 56, w + 250, 46, [10, 10, 40, 40], '#d9d3c7');
    sinSombra(c);
    bloque(c, 710, 190 + h + 56, 180, 16, [0, 0, 12, 12], '#b5ad9e');
    c.save();
    c.beginPath();
    c.roundRect(800 - w / 2, 218, w, h, 10);
    c.clip();
    pagina(c, 800 - w / 2, 218, w, h, f[0], '#fff', r(0));
    c.restore();
  },
};

// La flor de la categoría lleva borde blanco, como una pegatina troquelada
async function troquelar(categoria) {
  const img = await cargar(`assets/img/mundos/flor-${FLORES[categoria] || 'cuadernos'}.webp`);
  const [m, lado] = [30, 440];
  const l = lienzo(lado + m * 2, lado + m * 2);
  const k = l.getContext('2d');
  for (let i = 0; i < 40; i += 1) {
    const a = (i / 40) * Math.PI * 2;
    k.drawImage(img, m + Math.cos(a) * m * 0.85, m + Math.sin(a) * m * 0.85, lado, lado);
  }
  k.globalCompositeOperation = 'source-in';
  k.fillStyle = '#fffafd';
  k.fillRect(0, 0, l.width, l.height);
  k.globalCompositeOperation = 'source-over';
  k.drawImage(img, m, m, lado, lado);
  return URL.createObjectURL(await enBlob(l, 'image/png'));
}
const pegatinas = new Map();
/** Dirección de la imagen de una decoración */
export function rutaDeco(id, categoria) {
  if (id !== 'flor') return Promise.resolve(`assets/img/decoraciones/${id}.webp`);
  const n = FLORES[categoria] || 'cuadernos';
  if (!pegatinas.has(n)) pegatinas.set(n, troquelar(categoria));
  return pegatinas.get(n);
}

/** Devuelve la portada como JPG. imagenes: hasta tres. escala: 1 son 1600 × 1200 */
export async function montar(imagenes, { estilo = 'hojas', fondo = 'lila', categoria, decoraciones = [], guia = false, escala = 1 } = {}) {
  const fotos = await Promise.all(imagenes.map(mapaDe));
  const l = lienzo(ANCHO * escala, ALTO * escala);
  const c = l.getContext('2d');
  c.scale(escala, escala);
  c.imageSmoothingQuality = 'high';
  c.fillStyle = FONDOS[fondo] || FONDOS.lila;
  c.fillRect(0, 0, ANCHO, ALTO);
  if (estilo === 'sola' && fotos[0]) llenar(c, fotos[0], 0, 0, ANCHO, ALTO);
  else {
    cuadricula(c, 0, 0, ANCHO, ALTO, 80, 'rgb(40 64 31 / .07)');
    if (guia) await document.fonts.load('600 40px Poppins').catch(() => {});
    const rotulo = (n) => (guia ? `Imagen ${n + 1}` : '');
    if (estilo === 'sola') pagina(c, 0, 0, ANCHO, ALTO, null, '#fff', rotulo(0));
    else await (PINTAR[estilo] || PINTAR.hojas)(c, fotos, rotulo);
  }
  const imgs = await Promise.all(decoraciones.map(async (d) => cargar(await rutaDeco(d.id, categoria))));
  decoraciones.forEach((d, i) => girado(c, d.x, d.y, d.giro, () => {
    const alto = d.ancho * imgs[i].height / imgs[i].width;
    sombra(c, 10, 20, 0.28);
    c.drawImage(imgs[i], -d.ancho / 2, -alto / 2, d.ancho, alto);
  }));
  return enBlob(l, 'image/jpeg', 0.88);
}

/** Reduce una imagen subida para que ocupe poco en el navegador */
export async function reducir(archivo) {
  const img = await createImageBitmap(archivo);
  const e = Math.min(1, 1500 / Math.max(img.width, img.height));
  const l = lienzo(Math.round(img.width * e), Math.round(img.height * e));
  const c = l.getContext('2d');
  c.imageSmoothingQuality = 'high';
  c.fillStyle = '#fff';
  c.fillRect(0, 0, l.width, l.height);
  c.drawImage(img, 0, 0, l.width, l.height);
  img.close();
  return enBlob(l, 'image/jpeg', 0.9);
}
