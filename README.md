# Blue Hour Study

Web de plantillas de Blue Hour Study. HTML, CSS y JavaScript, sin compilación.

Para verla en local:

```bash
python3 -m http.server 8000
```

y abre http://localhost:8000.

## Páginas

- `index.html`: portada con la carpeta que se abre con el scroll, mundos, biblioteca y formatos.
- `catalogo.html`: todas las plantillas con buscador y filtros.
- `plantilla.html?p=...`: ficha y descarga.
- `guardadas.html` y `guia.html`.
- `estudio.html`, `estudio-subir.html` y `estudio-ideas.html`: panel de creador.

## Estética

Sale de los posts de @bluehour.study: fondo estampado, un objeto de papelería que sostiene el texto y pocos recortes con sombra.

- Letra: Rethink Sans y una palabra en Pinyon Script (`<span class="letra">`). "Blue hour" en la carpeta va en Meow Script.
- Fondos (`assets/img/fondos`): `fondo-cesped`, `fondo-terciopelo`, `fondo-vichy`, `fondo-estrellas`.
- Objetos: `tablilla`, `rasgado`, `libro`, `etiqueta`, `festoneado`, `ventana` y las carpetas de `tarjeta`.
- Recortes (`assets/img/recortes`): gato, estrellas, llave, pinza y demás, sacados de los propios posts.

## Contenido

- `js/datos.js`: catálogo. Las plantillas son de ejemplo y sus descargas dicen "Muy pronto" hasta que se añade el archivo.
- `js/ideas-datos.js`: las 80 ideas.
- Pinterest está sin `href` en `index.html` y en el pie de cada página hasta tener la cuenta.

## Límites del panel

No hay servidor ni cuentas: lo que se sube en el estudio se guarda solo en ese navegador (IndexedDB) y cualquiera puede abrir el panel. Para publicar de verdad hace falta un servidor con acceso privado.
