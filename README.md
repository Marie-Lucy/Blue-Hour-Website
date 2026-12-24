# Blue Hour Study

Web de plantillas de Blue Hour Study. HTML, CSS y JavaScript, sin compilación.

Para verla en local:

```bash
python3 -m http.server 8000
```

y abre http://localhost:8000.

## Páginas

- `index.html`: portada con una carpeta abierta vista desde arriba (al bajar, las flores resbalan de debajo de la ficha hasta "mundo creativo"), categorías, biblioteca (`js/biblioteca.js`: buscar, filtrar, ordenar, guardar y ficha rápida), formatos y consejos.
- `catalogo.html`: todas las plantillas con buscador y filtros.
- `plantilla.html?p=...`: ficha y descarga.
- `guardadas.html` y `guia.html`.
- `estudio.html`, `estudio-subir.html` y `estudio-ideas.html`: panel de creador.

## Estética

Sale de los posts de @bluehour.study: fondo estampado, un objeto de papelería que sostiene el texto y pocos recortes con sombra.

- Colores: bosque `#28401F` (títulos y texto), hoja `#5F7A35`, pradera `#9EA767`, brote `#CED9A8`, pétalo `#FFEDF8`, rosa `#F6C3D6`, flor `#E7759C` y frambuesa `#AB3F5F` (botones y datos).
- Letra: Elsie Swash Caps en títulos, Poppins en texto y una palabra en Pinyon Script (`<span class="letra">`). "Blue hour" en la carpeta va en Meow Script.
- Fondos (`assets/img/fondos`): `fondo-cesped`, `fondo-terciopelo`, `fondo-vichy`, `fondo-estrellas` y `papel-pintado.webp` en formatos.
- Objetos: `tablilla`, `rasgado`, `libro`, `etiqueta`, `festoneado`, `ventana` y las carpetas de `tarjeta`.
- Movimiento: las flores de la portada están en `PRADO` (`js/portada.js`); en "mundo creativo" la flor (`.flor`) va de fondo y el objeto (`assets/img/mundos`) delante. Su posición inicial sobre la carpeta está en `ANCHA` y `ALTA` del mismo archivo. Se para fuera de la vista y con "reducir movimiento".
- Recortes (`assets/img/recortes`): gato, estrellas, llave, pinza y demás, sacados de los propios posts.

`propuesta/` guarda la versión 6 y la imagen con la evolución de todas.

## Contenido

- `js/datos.js`: catálogo. Las plantillas son de ejemplo y sus descargas dicen "Muy pronto" hasta que se añade el archivo.
- `js/ideas-datos.js`: las 80 ideas.
- Pinterest está sin `href` en `index.html` hasta tener la cuenta.

## Límites del panel

No hay servidor ni cuentas: lo que se sube en el estudio se guarda solo en ese navegador (IndexedDB) y cualquiera puede abrir el panel. Para publicar de verdad hace falta un servidor con acceso privado.
