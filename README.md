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

## Contenido

- `js/datos.js`: catálogo. Las plantillas son de ejemplo y sus descargas dicen "Muy pronto" hasta que se añade el archivo.
- `js/ideas-datos.js`: las 80 ideas.
- Pinterest e Instagram están sin `href` en `index.html` y en el pie de cada página hasta tener las cuentas.

## Límites del panel

No hay servidor ni cuentas: lo que se sube en el estudio se guarda solo en ese navegador (IndexedDB) y cualquiera puede abrir el panel. Para publicar de verdad hace falta un servidor con acceso privado.
