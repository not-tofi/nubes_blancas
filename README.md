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
5. Abrir la URL `https://nubesblancas.site/`.

## Dominio personalizado

El archivo `CNAME` contiene `nubesblancas.site`. Configurar en el proveedor del dominio los registros DNS requeridos por GitHub Pages y después activar `nubesblancas.site` como dominio personalizado en **Settings > Pages**.