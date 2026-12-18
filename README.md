# GECLUB · sitio comercial

Landing comercial completa de **GECLUB** (plataforma de gestión de clubes), producto de la Cooperativa GENEOS.
Dominio previsto: **a definir**. Todavía **no está publicada**.

Es un sitio estático e independiente: no depende de archivos ni rutas del sitio de GENEOS.
Las rutas son relativas, así que funciona en la raíz de un dominio, en una subcarpeta
o con un servidor local.

## Estructura

- `clubes/index.html`: «Nuestros clubes» estática (hero con la ilustración de GECLUB, «Elegí tu club» en tarjetas o lista y beneficios). Usa además `assets/css/clubes.css` y `assets/js/clubes.js`.
- `index.html`: la landing completa (hero, problema que resuelve, qué es, módulos, beneficios, web del club, tienda y biblioteca, para quién es, sobre GENEOS, preguntas frecuentes, brochure y formulario «Pedí una demo»).
- `assets/css/`: `styles.css` (base visual de GENEOS), `product.css` (componentes de producto), `site.css` (header y footer propios) y `geclub.css` (tema rosa/negro de GECLUB, hero y secciones propias).
- `assets/js/`: `main.js` (menú móvil), `product.js` (formulario de demo por WhatsApp y preguntas frecuentes) y `site.js` (cierra el menú móvil al elegir una opción).
- `assets/img/recursos/geclub-logotipo.svg` (logo a color, header) y `assets/img/productos/geclub-logo-blanco.svg` (logo para fondos oscuros): sacados del brochure, en vector.
- `assets/img/geclub/`: notebook con el panel de control y la página «Nuestros clubes» (hero), notebook con el calendario, web del club y tienda (del brochure) y portada del brochure.
- `assets/descargas/brochure-geclub.pdf`: el brochure que se descarga desde la página (versión liviana, 1,7 MB).
- `404.html`, `robots.txt`, `sitemap.xml`.
- `.github/workflows/pages.yml`: publicación en GitHub Pages (se ejecuta a mano).

## Cómo se generó

Esta primera versión se armó a partir del sitio de GEMEDICAL, con el mismo HTML, CSS y JS compartidos, y los textos del brochure de GECLUB. Todavía **no** está cargada en `GENEOS WEB/tools/sitios-comerciales/`: si se suma ahí (`data/geclub.json` + tema), la próxima exportación reemplaza este `index.html`.

## Pendientes

- **Precios:** el brochure no los trae, así que no hay sección de planes. La pregunta «¿Cuánto cuesta?» invita a pedir una propuesta. Si se definen planes, copiar la sección `#planes` de GEMEDICAL.
- **Prueba gratis:** no se ofrece en la página. Si se decide ofrecerla, cambiar los botones «Pedí una demo».
- **«Nuestros clubes» e «Ingresar»:** por ahora llevan a `clubes/`, una copia estática de la página pública de GECLUB (`portal/templates/landing/index.html`) con los dos clubes demo; los botones «Ver club» no llevan a ningún lado. Cuando GECLUB pase a producción, apuntar «Nuestros clubes» a `/clubes/` e «Ingresar» a `/ingresar/` de la plataforma Django (menú del header y del footer de las dos páginas) y borrar la carpeta `clubes/`.
- **SEO de «Nuestros clubes»:** `clubes/` tiene `noindex` y no está en el `sitemap.xml`, porque muestra clubes demo y la va a reemplazar la página de la plataforma.
- **Dominio:** ver «Dominio pendiente».

## Ver localmente

```bash
python3 -m http.server 8000
```

y abrir http://localhost:8000/

## Editar

- Colores del header y del producto: `assets/css/geclub.css`, bloque `.pp-theme-geclub`.
- Preguntas frecuentes: en el `index.html` y en el bloque JSON-LD `FAQPage` del `<head>` (dos lugares).
- Formulario de demo: arma un mensaje de WhatsApp al +54 9 249 452-1418 (`assets/js/product.js`). Cuando exista un backend, cambiar el `action` del formulario.

## Publicar (cuando se decida)

1. Crear un repositorio nuevo `web-geclub` y subir esta carpeta.
2. En el repositorio: Settings → Pages → Source: **GitHub Actions**, y ejecutar el workflow "Publicar en GitHub Pages" desde la pestaña Actions.
3. Revisar el sitio en https://sorensenclara.github.io/web-geclub/. Mientras sea de prueba, cambiar en `index.html` el meta `robots` a `noindex, nofollow`.
4. Al lanzar con dominio propio: crear un archivo `CNAME` con el dominio, cargarlo en Settings → Pages → Custom domain y apuntar el DNS a GitHub Pages (registros A a 185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153, o un CNAME de `www` a `<usuario>.github.io`).
5. Volver `robots` a `index, follow` y dar de alta el dominio en Google Search Console con `sitemap.xml`.

## Dominio pendiente

Al definir el dominio de GECLUB: cambiar en `index.html` el `<link rel="canonical">`, el `og:url`, las imágenes `og:image`/`twitter:image` y las URL del JSON-LD, y actualizar `robots.txt` y `sitemap.xml`. En `404.html` las rutas empiezan con `/web-geclub/` (la carpeta de GitHub Pages): con dominio propio, sacar ese `/web-geclub`.
