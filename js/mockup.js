// Monta la portada de una plantilla: coloca las imágenes subidas sobre hojas o en una tableta
const ANCHO = 1600;
const ALTO = 1200;
const FONDOS = { lila: '#ffedf8', rosa: '#f6c3d6', lima: '#ced9a8', ocre: '#9ea767' };
const FLORES = {
  estudio: 'organizacion', trabajo: 'organizacion', grupos: 'organizacion', manualidades: 'manualidades',
  cuadernos: 'cuadernos', bienestar: 'cuadernos', bodas: 'bodas', bundles: 'bodas',
};
// Cada hoja: centro, giro, superficie (lado medio) y papel de color si no hay imagen. Se pintan en este orden
const HOJAS = [
  { n: 1, x: 1085, y: 500, giro: 6, lado: 640, papel: '#f6c3d6', prop: 0.76 },
  { n: 0, x: 500, y: 560, giro: -7, lado: 725, papel: '#ffffff', prop: 0.707 },
  { n: 2, x: 890, y: 905, giro: 11, lado: 470, papel: '#e6ecd0', prop: 1.45 },
];

const flores = new Map();
function flor(categoria) {
  const n = FLORES[categoria] || 'cuadernos';
  if (!flores.has(n)) {
    flores.set(n, new Promise((ok, mal) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = mal;
      i.src = `assets/img/mundos/flor-${n}.webp`;
    }));
  }
  return flores.get(n);
}

const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const sombra = (c, y, borroso, fuerza) => { c.shadowColor = `rgb(40 32 24 / ${fuerza})`; c.shadowOffsetY = y; c.shadowBlur = borroso; };
const sinSombra = (c) => { c.shadowColor = 'transparent'; };

// Llena el hueco sin deformar; la proporción de la hoja ya sigue a la de la imagen
function llenar(c, img, x, y, w, h) {
  const e = Math.max(w / img.width, h / img.height);
  const sw = w / e;
  const sh = h / e;
  c.drawImage(img, (img.width - sw) / 2, 0, sw, sh, x, y, w, h);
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

function hoja(c, { x, y, giro, lado, papel, prop }, img, rotulo) {
  const r = img ? proporcion(img) : prop;
  const w = lado * Math.sqrt(r);
  const h = lado / Math.sqrt(r);
  c.save();
  c.translate(x, y);
  c.rotate(giro * Math.PI / 180);
  c.fillStyle = img ? '#fff' : papel;
  sombra(c, 20, 44, 0.3);
  c.fillRect(-w / 2, -h / 2, w, h);
  sinSombra(c);
  if (img) llenar(c, img, -w / 2, -h / 2, w, h);
  else {
    cuadricula(c, -w / 2, -h / 2, w, h, 46, 'rgb(40 64 31 / .1)');
    if (rotulo) {
      c.fillStyle = '#28401f';
      c.font = `600 ${lado * 0.07}px Poppins, sans-serif`;
      c.textAlign = 'center';
      c.fillText(rotulo, 0, 0);
    }
  }
  c.restore();
}

function tableta(c, img, rotulo) {
  const r = img ? proporcion(img) : 0.75;
  const w = 800 * Math.sqrt(r);
  const h = 800 / Math.sqrt(r);
  const e = Math.min(1, 940 / h, 1120 / w);
  const [sw, sh, borde] = [w * e, h * e, 34];
  c.save();
  c.translate(700, 595);
  c.rotate(-5 * Math.PI / 180);
  c.fillStyle = '#23281f';
  sombra(c, 26, 56, 0.38);
  c.beginPath();
  c.roundRect(-sw / 2 - borde, -sh / 2 - borde, sw + borde * 2, sh + borde * 2, 58);
  c.fill();
  sinSombra(c);
  c.beginPath();
  c.roundRect(-sw / 2, -sh / 2, sw, sh, 26);
  c.clip();
  c.fillStyle = '#fff';
  c.fillRect(-sw / 2, -sh / 2, sw, sh);
  if (img) llenar(c, img, -sw / 2, -sh / 2, sw, sh);
  else {
    cuadricula(c, -sw / 2, -sh / 2, sw, sh, 46, 'rgb(40 64 31 / .1)');
    if (rotulo) { c.fillStyle = '#28401f'; c.font = '600 48px Poppins, sans-serif'; c.textAlign = 'center'; c.fillText(rotulo, 0, 0); }
  }
  c.restore();
}

// La flor de la categoría, como pegatina troquelada con borde blanco
function pegatina(c, img, x, y, lado, giro) {
  const m = 22;
  const p = lienzo(lado + m * 2, lado + m * 2);
  const k = p.getContext('2d');
  for (let i = 0; i < 40; i += 1) {
    const a = (i / 40) * Math.PI * 2;
    k.drawImage(img, m + Math.cos(a) * m * 0.85, m + Math.sin(a) * m * 0.85, lado, lado);
  }
  k.globalCompositeOperation = 'source-in';
  k.fillStyle = '#fffafd';
  k.fillRect(0, 0, p.width, p.height);
  k.globalCompositeOperation = 'source-over';
  k.drawImage(img, m, m, lado, lado);
  c.save();
  c.translate(x, y);
  c.rotate(giro * Math.PI / 180);
  sombra(c, 12, 26, 0.32);
  c.drawImage(p, -p.width / 2, -p.height / 2);
  c.restore();
}

/** Devuelve la portada como imagen JPG. imagenes: hasta tres; estilo: hojas, tableta o sola */
export async function montar(imagenes, { estilo = 'hojas', fondo = 'lila', categoria, guia = false } = {}) {
  const fotos = await Promise.all(imagenes.map((b) => createImageBitmap(b)));
  const l = lienzo(ANCHO, ALTO);
  const c = l.getContext('2d');
  c.imageSmoothingQuality = 'high';
  c.fillStyle = FONDOS[fondo] || FONDOS.lila;
  c.fillRect(0, 0, ANCHO, ALTO);
  if (estilo === 'sola' && fotos[0]) {
    const [f] = fotos;
    const e = Math.max(ANCHO / f.width, ALTO / f.height);
    c.drawImage(f, (ANCHO - f.width * e) / 2, (ALTO - f.height * e) / 2, f.width * e, f.height * e);
  } else {
    cuadricula(c, 0, 0, ANCHO, ALTO, 80, 'rgb(40 64 31 / .07)');
    if (guia) await document.fonts.load('600 40px Poppins').catch(() => {});
    const rotulo = (n) => (guia ? `Imagen ${n + 1}` : '');
    if (estilo === 'tableta') {
      hoja(c, { ...HOJAS[0], x: 1170, y: 560, giro: 8 }, fotos[1], rotulo(1));
      tableta(c, fotos[0], rotulo(0));
    } else HOJAS.forEach((s) => hoja(c, s, fotos[s.n], rotulo(s.n)));
    pegatina(c, await flor(categoria), 1335, 930, 330, 10);
  }
  fotos.forEach((f) => f.close());
  return new Promise((ok, mal) => { l.toBlob((b) => (b ? ok(b) : mal(new Error('imagen'))), 'image/jpeg', 0.88); });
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
  return new Promise((ok, mal) => { l.toBlob((b) => (b ? ok(b) : mal(new Error('imagen'))), 'image/jpeg', 0.9); });
}
