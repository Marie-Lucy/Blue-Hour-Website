// Arma la versión pública: node herramientas/publicar.mjs <carpeta vacía>
// Deja fuera el estudio, los diseños, las propuestas y las imágenes que ninguna página usa.
import fs from 'node:fs';
import path from 'node:path';
import { PLANTILLAS } from '../js/datos.js';

const raiz = path.resolve(import.meta.dirname, '..');
const destino = path.resolve(process.argv[2] || '');
if (!process.argv[2] || (fs.existsSync(destino) && fs.readdirSync(destino).length)) { console.error('Indica una carpeta nueva o vacía.'); process.exit(1); }

const PAGINAS = ['index', 'catalogo', 'plantilla', 'guardadas', 'guia'].map((p) => `${p}.html`);
const DEL_ESTUDIO = ['estudio.js', 'subir.js', 'ideas.js', 'ideas-datos.js', 'mockup.js', 'pendientes.js'];
const listar = (d) => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? listar(`${d}/${e.name}`) : [`${d}/${e.name}`]));
const leer = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const guardar = (f, texto) => { fs.mkdirSync(path.dirname(path.join(destino, f)), { recursive: true }); if (texto === undefined) fs.copyFileSync(path.join(raiz, f), path.join(destino, f)); else fs.writeFileSync(path.join(destino, f), texto); };

const codigo = [...listar('js').filter((f) => !DEL_ESTUDIO.includes(path.basename(f))), ...listar('css')];
const paginas = PAGINAS.map((p) => [p, leer(p).replace(/ *<li><a href="estudio\.html">.*?<\/li>\n/, '')]);
const texto = [...paginas.map(([, t]) => t), ...codigo.map(leer), JSON.stringify(PLANTILLAS)].join('\n');
paginas.forEach(([p, t]) => guardar(p, t));
codigo.forEach((f) => guardar(f));
// Las estrellas de la portada se nombran con un número en portada.js, y las páginas de cada ficha en vistas.js
const usado = (f) => texto.includes(path.basename(f)) || f.startsWith('assets/img/estrellas/') || PLANTILLAS.some((p) => f.startsWith(`assets/img/vistas/${p.slug}/`));
[...listar('assets'), ...listar('descargas')].filter(usado).forEach((f) => guardar(f));
guardar('.nojekyll', '');
const sobra = paginas.concat(codigo.map((f) => [f, leer(f)])).filter(([, t]) => /estudio(-\w+)?\.html/.test(t)).map(([f]) => f);
if (sobra.length) { console.error('Todavía enlazan al estudio:', sobra); process.exit(1); }
// Las imágenes exportadas de Canva o Photoshop pueden traer el nombre de quien las hizo
const conAutor = [...listar('assets')].filter(usado).filter((f) => /\.(webp|png|jpe?g)$/.test(f) && /<x:xmpmeta|Exif\0\0|EXIF/.test(fs.readFileSync(path.join(raiz, f), 'latin1')));
if (conAutor.length) { console.error('Tienen datos internos de autoría, quítalos antes de publicar:', conAutor); process.exit(1); }
console.log('Listo en', destino);
