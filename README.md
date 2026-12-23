# Nubes Blancas

Sitio estático responsive para GitHub Pages.

## Estructura

- `index.html`: página principal.
- `pages/`: páginas internas del sitio.
- `assets/css/`: estilos compartidos.
- `assets/js/`: comportamiento compartido.
- `assets/images/`: imágenes y fondos.
- `.nojekyll`: evita procesamiento Jekyll en GitHub Pages.

## Publicación en GitHub Pages

1. Subir los cambios a la rama `main`.
2. En GitHub, abrir **Settings > Pages**.
3. Seleccionar **Deploy from a branch**.
4. Elegir `main` y carpeta `/ (root)`.
5. Abrir la URL `https://not-tofi.github.io/nubes_blancas/`.

## Dominio personalizado futuro

Cuando tengas el dominio, crear un archivo `CNAME` con el dominio exacto y configurar el DNS del proveedor. Hasta entonces, no agregar `CNAME` para que la URL estándar de GitHub Pages siga funcionando.