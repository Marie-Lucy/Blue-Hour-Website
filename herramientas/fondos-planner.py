# Hace los fondos de las portadas nuevas del planner: dibujo plano + textura de tela arrugada + objetos con sombra.
# Uso: python3 herramientas/fondos-planner.py <carpeta con noche-fondo.png, noche-objetos.png...>
# Las capturas salen de disenos/planner/fondos.html a 816 x 1056 y escala 2.
import sys
import numpy as np
from PIL import Image, ImageFilter

capturas, destino = sys.argv[1], 'disenos/planner/'
papel = Image.open(destino + 'papel.jpg').convert('L')
ancho, alto = papel.size
a = np.asarray(papel, float)
arrugas = np.asarray(papel.filter(ImageFilter.GaussianBlur(3.2)), float) - np.asarray(papel.filter(ImageFilter.GaussianBlur(90)), float)
arrugas = np.tanh(arrugas / 11)
x, y = np.meshgrid(np.arange(ancho), np.arange(alto))
azar = np.random.default_rng(7)
trama = np.sin(x * 1.05) + np.sin(y * 1.05) + azar.normal(0, .5, (alto, ancho))
luz = arrugas * .3 + trama * .016
for n in ('noche', 'fresas', 'lunares', 'orquideas'):
    f = np.asarray(Image.open(f'{capturas}/{n}-fondo.png').convert('RGB').resize((ancho, alto)), float) / 255
    l = luz[..., None]
    # La sombra oscurece sin volver gris el color: cada canal baja según lo que ya tiene
    claro = f.mean(axis=2, keepdims=True)
    f = np.where(l < 0, np.power(np.clip(f, .002, 1), 1 - l * 1.5) * (1 + l * (.42 - .12 * claro)), f + (1 - f) * l * .55)
    i = Image.fromarray((np.clip(f, 0, 1) * 255).astype('uint8')).convert('RGBA')
    i.alpha_composite(Image.open(f'{capturas}/{n}-objetos.png').convert('RGBA').resize((ancho, alto)))
    i.convert('RGB').save(f'{destino}portada-{n}.jpg', quality=88)
