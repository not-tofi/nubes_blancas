# Nubes Blancas

Sitio estático responsive para GitHub Pages.

## Estructura

- `index.html`: página principal.
- `pages/`: páginas internas del sitio.
- `assets/css/`: estilos compartidos.
- `assets/js/`: comportamiento compartido.
- `assets/images/`: imágenes y fondos.
- `CNAME`: dominio personalizado `nubesblancas.site`.
- `.nojekyll`: evita procesamiento Jekyll en GitHub Pages.

## Publicación en GitHub Pages

1. Subir los cambios a la rama `main`.
2. En GitHub, abrir **Settings > Pages**.
3. Seleccionar **Deploy from a branch**.
4. Elegir `main` y carpeta `/ (root)`.
5. Mantener el archivo `CNAME` con el dominio personalizado.

## Dominio personalizado

El archivo `CNAME` contiene `nubesblancas.site`. El dominio debe apuntar a GitHub Pages desde el proveedor DNS.

- Para el dominio raíz `nubesblancas.site`, configurar los registros A de GitHub Pages.
- Para `www.nubesblancas.site`, configurar un CNAME hacia `not-tofi.github.io`.
- Después de cambiar DNS, esperar la propagación y habilitar HTTPS en GitHub Pages.