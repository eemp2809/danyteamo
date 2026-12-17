# Una Navidad para Dany 🎄💛 — versión 2

Esta es una web estática por capítulos: cada botón lleva a una pantalla nueva, sin depender de rutas distintas. Es compatible con GitHub Pages.

## Archivos que deben quedar juntos en la raíz del repositorio
- `index.html`
- `style.css`
- `script.js`
- `.nojekyll`
- carpeta `assets/fotos/` con las fotografías

**Importante:** GitHub distingue mayúsculas y minúsculas. No cambies `style.css`, `script.js` ni los nombres `recuerdo-01.webp` y `recuerdo-02.webp`.

## Probar antes de subir
Descomprime el ZIP completo y abre `index.html` con Chrome o Edge. No abras solo el archivo HTML desde GitHub: GitHub muestra el código, no ejecuta la web como una página publicada.

## Publicar correctamente en GitHub Pages
1. Crea un repositorio nuevo.
2. Sube el CONTENIDO de esta carpeta, no solamente el ZIP. `index.html` debe quedar en la raíz del repositorio.
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona `main` y `/(root)`, y guarda.
6. Espera a que GitHub Pages termine el despliegue. Abre la URL que aparece en esa misma sección.

Si la web aparece sin diseño, revisa que `style.css` esté en la raíz y que se llame exactamente así. Si las fotos no aparecen, comprueba que estén en `assets/fotos/` y que los nombres coincidan exactamente.

## Activar Spotify
1. En Spotify busca **Pruébame a ti — Jósean Log**.
2. Abre la canción y elige **Compartir → Copiar enlace de la canción**.
3. En `script.js`, busca `const SPOTIFY_TRACK_URL = "";`.
4. Pega el enlace entre las comillas. Ejemplo:
   `const SPOTIFY_TRACK_URL = "https://open.spotify.com/track/ID_DE_LA_CANCION";`
5. Guarda y vuelve a subir `script.js`.

El reproductor integrado se mostrará dentro de la página. Por las restricciones de Spotify y de los navegadores, Dany tendrá que tocar reproducir; la web no puede iniciar la canción automáticamente sin interacción.

## Agregar las otras dos fotos
Guárdalas en `assets/fotos/` y luego duplicaremos una tarjeta `.memory-card` en `index.html`, cambiando la ruta de imagen, `alt`, `data-title` y `data-copy`.

## Personajes
Pompompurin y Macaroon están representados en esta versión mediante ilustraciones CSS originales y sencillas, para que la página no dependa de imágenes externas. Podemos reemplazarlas o complementarlas con ilustraciones oficiales/decorativas que tú quieras usar.
