# Hace las imágenes de las páginas que se ven en cada ficha: python3 herramientas/vistas.py [slug ...]
# Lee los PDF de /descargas y los nombres de js/vistas.js. Falla si un PDF no tiene tantas páginas como nombres.
import io, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

guion = '''import { PLANTILLAS } from './js/datos.js'; import { VISTAS } from './js/vistas.js';
const L = []; for (const p of PLANTILLAS) { const b = VISTAS[p.slug]; if (!b) { console.error('sin vistas', p.slug); process.exit(1); }
const vs = p.versiones || (p.archivosNegro ? [{ id: 'color' }, { id: 'negro', archivos: p.archivosNegro }] : [{ id: 'unica' }]);
for (const x of vs) { const v = { ...b, ...b.versiones?.[x.id] }, f = b.pdf || 'a4';
L.push([p.slug, x.id, '', (x.archivos || p.archivos)[f], v.muestra || null, v.nombres.length, !!b.apaisada]);
if (v.portadas) L.push([p.slug, x.id, 'portada-', (x.extra || p.extra.archivos)[f], null, v.portadas.length || v.portadas, false]); } } console.log(JSON.stringify(L));'''
lista = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', guion]))
lista = [x for x in lista if not sys.argv[1:] or x[0] in sys.argv[1:]]

def pagina(t):
    pdf, n, ancho, salida = t
    png = subprocess.check_output(['pdftoppm', '-png', '-f', str(n), '-l', str(n), '-scale-to-x', str(ancho * 2), '-scale-to-y', '-1', pdf])
    i = Image.open(io.BytesIO(png)).convert('RGB')
    i.resize((ancho, round(i.height * ancho / i.width)), Image.LANCZOS).save(salida, quality=80, method=6)

tareas = []
for slug, version, pre, pdf, muestra, cuantas, apaisada in lista:
    total = int(next(l for l in subprocess.check_output(['pdfinfo', pdf]).decode().split('\n') if l.startswith('Pages')).split()[1])
    assert muestra or total == cuantas, f'{pdf}: {total} páginas y {cuantas} nombres'
    os.makedirs(f'assets/img/vistas/{slug}', exist_ok=True)
    for i, n in enumerate(muestra or range(1, total + 1)):
        tareas.append((pdf, n, 1100 if apaisada else 800, f'assets/img/vistas/{slug}/{version}-{pre}{i + 1}.webp'))
with ThreadPoolExecutor(os.cpu_count()) as e: list(e.map(pagina, tareas))
print(len(tareas), 'imágenes')
