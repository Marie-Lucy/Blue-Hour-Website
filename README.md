# Blue Hour Study

Web de plantillas de Blue Hour Study. HTML, CSS y JavaScript, sin compilación.

Para verla en local:

```bash
python3 -m http.server 8000
```

y abre http://localhost:8000.

## Páginas

- `index.html`: portada con la tablilla y la carpeta que se abre con el scroll (en teléfono, título suelto, carpeta y un botón), categorías, biblioteca (`js/biblioteca.js`: buscar, filtrar, ordenar, guardar y ficha rápida), formatos y consejos.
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
- Movimiento: los brillos y estrellas de la portada están en `BRILLOS` (`js/portada.js`), y las estrellas dibujadas en `assets/img/estrellas`; en "mundo creativo" la flor (`.flor`) va de fondo y el objeto (`assets/img/mundos`) delante. Se para fuera de la vista y con "reducir movimiento".
- Recortes (`assets/img/recortes`): gato, estrellas, llave, pinza y demás, sacados de los propios posts.

`propuesta/` guarda la versión 6 y la imagen con la evolución de todas. `inicio-con-muestras.webp` es el inicio antes de ocultar las plantillas de muestra.

## Contenido

- `js/datos.js`: catálogo. Solo lleva plantillas con archivo, para que todo lo que se ve se pueda descargar.
- `js/pendientes.js`: las siete plantillas de muestra sin archivo. Solo se ven en el estudio, como borradores. Al terminar una, se pasa a `datos.js` y se añade su categoría al menú, los filtros y el inicio.
- `js/ideas-datos.js`: las 80 ideas.
- Pinterest está sin `href` en `index.html` hasta tener la cuenta.

## Versión pública

`node herramientas/publicar.mjs <carpeta vacía>` arma la copia que se publica: las cinco páginas, su código, las descargas y solo las imágenes que se usan. Deja fuera el estudio, `disenos/` y `propuesta/`, y quita el enlace al estudio del pie.

## Límites del panel

No hay servidor ni cuentas: lo que se sube en el estudio se guarda solo en ese navegador (IndexedDB) y cualquiera puede abrir el panel. Para publicar de verdad hace falta un servidor con acceso privado.
- Mockups: en `estudio-subir.html` se suben de una a tres imágenes, se elige un modelo y se colocan decoraciones arrastrándolas. Los modelos (`MODELOS`) y la lista de decoraciones (`DECORACIONES`) están en `js/mockup.js`; los recortes, en `assets/img/decoraciones`.
- Tarjetas de estudio: `disenos/fichas.html` genera dos documentos, las simples (`?set=simples`) y las de Concepto y definición con flores (`?set=concepto`). Con `&color=byn` salen en blanco y negro. Los PDF listos (A4, carta y GoodNotes) están en `descargas`.
- Planificador de parciales: `disenos/parciales.html` (`?hoja=a4`, `carta`, `a5` o `goodnotes`, y `&color=byn` o `&color=chocolate`; a color, los títulos van en League Script y las portadas en Norican). Con `&parte=portadas` salen las portadas, que en el catálogo son una descarga aparte (`extra` en `js/datos.js`). Tiene tres versiones (`versiones`). Los botones, lazos y estrellas de las versiones a color están en `assets/img/lunares` y se reparten por página en `ADORNOS`.
- Cuaderno Cornell: `disenos/cornell.html` (`?hoja=a4`, `carta`, `a5` o `goodnotes`, `&color=byn` y `&parte=portadas`), con rayas finas y botones. En el catálogo van solo las hojas; las portadas son una descarga aparte (`extra` en `js/datos.js`).
- Bullet journal: `disenos/bullet.html` (`?hoja=a5`, `a4`, `carta` o `goodnotes`, `&color=chocolate` o `byn`, y `&parte=portadas`), con vichy, lacitos y dibujos para colorear. Está en el catálogo con tres versiones y las portadas como descarga aparte.
- Diario de idiomas: `disenos/idiomas.html` (`?hoja=a5`, `a4`, `carta` o `goodnotes`, y `&color=chocolate` o `byn`), con borde de correo aéreo y sellos postales. Son 17 páginas, sin portada; el contenido está en `PAG`, con una instrucción y un ejemplo por página. Está en el catálogo con tres versiones.
- Páginas que se ven en cada ficha: los nombres están en `js/vistas.js` y las imágenes se hacen desde los PDF con `python3 herramientas/vistas.py` (o solo una plantilla: `python3 herramientas/vistas.py student-planner`). Hay que repetirlo cada vez que cambie un PDF.
- Student planner: `disenos/planner.html` (`?hoja=carta`, `a4`, `a5` o `goodnotes`, y `&parte=portadas` para las cuatro portadas; la primera es también la página 1). Está dibujado a tamaño carta y en las hojas más altas crecen las filas y las cajas. Usa Instrument Serif e Inter Tight. Los fondos de las portadas de fresas y lunares salen de `disenos/planner/fondos.html` con `herramientas/fondos-planner.py`.
- Cierre de ciclo: `disenos/cierre.html` (`?hoja=` igual que el planner y `&color=byn`). Es una sola hoja, aparte del planner.
- Stickers de estudio: `disenos/stickers.html` (mismos parámetros `hoja` y `color`). Son 8 hojas con línea de corte, las dos últimas de memo pads; `&suelto=1` quita la línea para exportar cada sticker. Los PNG sueltos del ZIP se exportan con `herramientas/exportar-stickers.mjs`.
- Agenda diaria: `disenos/diaria.html`, una página por día con cuadrícula de 3,7 mm, y de 3,45 mm en los meses (`?ano=2027` para la completa con fechas; `?hoja=a6`, `a5` o `goodnotes`, y sin fechas también `a4` y `carta`; `&color=byn` y `&parte=portadas`). Los PDF están en `descargas`.
- El nombre @bluehour.study va solo en las portadas y en las páginas principales de cada plantilla, no en todas.
