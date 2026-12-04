# Repuntella · Demo de pantallas

Prototipo navegable de Repuntella, el sistema de códigos QR por colaborador: cada persona del equipo tiene su código, y la sede ve escaneos, valoraciones y su calificación en Google.

**Verlo:** https://jios325.github.io/repuntella/

Son 52 pantallas en HTML y CSS estáticos, sin compilación ni dependencias. Tres llevan un script pequeño para responder al usarlas: la página del cliente (estrellas), el diseñador de QR (colores, forma y contraste) y la entrada (mostrar contraseña y error). Todas comparten un selector de tema claro u oscuro.

Nombres, correos y cifras son muestras inventadas. El demo no guarda nada ni se conecta a ningún servicio.

## Estructura

- `index.html`: índice de pantallas, agrupadas como en el lienzo de diseño.
- `pantallas/`: una página por pantalla, con barra para volver al índice y pasar a la anterior o la siguiente.
- `assets/repuntella.css`: el sistema de diseño de Repuntella.
- `assets/demo.css` y `assets/demo.js`: la capa del demo (barra, marco de teléfono, tema y menú en pantallas angostas).

## Publicación

GitHub Pages sirve la rama `main` desde la raíz. Cada push a `main` publica de nuevo.
