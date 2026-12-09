# Aura Flowers

Tienda online de **Aura Flowers**: joyería artesanal con flores naturales, hecha a mano por Amanda en Lloret de Mar.
Web estática (HTML, CSS y JavaScript, sin dependencias) publicada en **https://auraflowers21.com** con Vercel desde la rama `main` (cada cambio en `main` se publica solo).

**Web:** https://auraflowers21.com/

📣 **Kit de anuncios (diseños, textos, enlaces y segmentación):** https://auraflowers21.com/anuncios/ — archivos en `anuncios/`

🧭 **Ideas, decisiones y herramientas para las próximas webs:** [GUIA-PROXIMAS-WEBS.md](GUIA-PROXIMAS-WEBS.md) · carpeta `herramientas/`

➡️ **Qué falta configurar (pagos, pedidos, píxeles, datos legales): [CONFIGURACION.md](CONFIGURACION.md)**

## Páginas

| Página | Para qué |
|---|---|
| `index.html` | Portada, colección, historia, taller, a medida, Instagram, preguntas y contacto |
| `ID.html` (p. ej. `collar-narciso.html`) | Página propia de cada pieza, generada automáticamente (enlace ideal para anuncios y para Google) |
| `producto.html?id=ID` | Enlace antiguo: redirige a la página de la pieza (los enlaces de anuncios ya publicados siguen funcionando) |
| `ramo-de-novia.html` | Página para novias: qué hacer con el ramo de novia y joyas con sus flores (posicionamiento en Google; se edita a mano) |
| `checkout.html` | Carrito → datos → envío → pago → confirmación |
| `legal.html` | Aviso legal, condiciones de venta, privacidad y cookies |

## Dónde se edita cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Piezas: fotos, nombre, descripción, categoría, stock, estado (disponible / agotado / próximamente) | `js/productos.js` |
| WhatsApp, redes sociales, datos de Bizum/IBAN, conexión de pedidos, píxeles, datos legales | `js/config.js` |
| Textos de la portada y la historia | `index.html` |
| Colores, tipografías y diseño | `css/aura.css` (variables al principio) |
| Backend de pedidos (Google Sheets) | `backend/google-apps-script/Code.gs` |

## Añadir una pieza nueva (2 minutos)

1. Sube sus fotos a `assets/productos/` (verticales 4:5, mínimo 1000 px de ancho).
2. En `js/productos.js`, copia un bloque `{ ... }`, pégalo arriba del todo y cambia sus datos.
3. `estado: "disponible"`, `stock: 1` (pieza única). Guarda y sube el cambio.
4. Si usas Google Sheets, añade también una fila en la hoja **Stock** con el mismo `id`.

## Marcar una pieza como vendida

- **Con Google Sheets conectado:** se marca sola como `agotado` al recibir el pedido. También puedes cambiar la columna *Estado* de la hoja **Stock**.
- **Sin Google Sheets:** en `js/productos.js`, cambia `estado: "agotado"` (o `stock: 0`).

La pieza sigue visible en la web con la etiqueta **VENDIDA** y el botón «Encargar una similar», como parte del portfolio de Aura Flowers. Para volver a ponerla a la venta: `estado: "disponible"` y `stock: 1`.

## Vídeo de portada

- `assets/video/aura-hero-1080-v2.mp4` (ordenador) y `aura-hero-720-v2.mp4` (móvil): lo primero que se ve al entrar. Se reproduce solo y en silencio (los navegadores no permiten sonido automático).
- `assets/video/aura-musica.m4a`: música que suena al pulsar «Activar sonido». Pista «Chillout Lounge» de Good_B_Music (Pixabay, licencia de contenido de Pixabay: uso comercial gratuito, sin atribución obligatoria).
- Para cambiar el vídeo, sustituye esos archivos por MP4 verticales H.264 con el mismo nombre, y `aura-hero-portada.jpg` por un fotograma suyo.

## Fotos

- `assets/brand/`: logotipo real (dorado y marfil con fondo transparente), favicon e imagen para compartir.
- `assets/hero/`, `assets/taller/`: fotos de la portada, del taller y de ambiente.
- `assets/historia/`: fotos de infancia (solo se usan en la historia).
- `assets/aura/`, `assets/ig/`: fotos de las piezas. Las de `assets/ig/` son de baja resolución (360×640); conviene sustituirlas por fotos originales.

## Velocidad y SEO (cómo funciona)

- **Páginas de cada pieza:** `herramientas/generar-paginas.mjs` crea `ID.html` para cada pieza de `js/productos.js`, con su título, descripción, imagen para compartir y datos estructurados (schema.org `Product` + `BreadcrumbList`), y pinta la colección dentro de `index.html` para que Google y las IA la lean sin JavaScript. También genera `sitemap.xml`, `llms.txt` (resumen de la marca para ChatGPT, Claude, Perplexity…) y `js/generado.js`.
- **Se ejecuta solo:** la acción `.github/workflows/generar-paginas.yml` lo lanza cada vez que subes cambios de piezas, configuración o fotos, guarda el resultado y vuelve a publicar la web. Para lanzarlo a mano: pestaña **Actions → Generar páginas y fotos → Run workflow**. En tu ordenador: `node herramientas/generar-paginas.mjs`.
- **Fotos:** sube las fotos en JPG como siempre; se crean solas sus versiones WebP (`foto.webp` y `foto-480.webp` para móvil) y la web las usa automáticamente.
- **Vídeo de portada:** si lo cambias, comprímelo antes (H.264, sin audio, ~1–1,5 Mbps); `aura-hero-720-v2.mp4` es el que se usa casi siempre.
- **Datos estructurados de la portada** (`index.html`, bloque `application/ld+json`): tienda (`JewelryStore`), web y preguntas frecuentes. Si cambias el teléfono, la dirección o las redes, actualízalos también ahí.
- **Si cambias de dominio:** cambia `marca.url` en `js/config.js` y las URL de `index.html`, `legal.html` y `robots.txt`, y vuelve a generar.
- **Dominio:** auraflowers21.com está en el proyecto de Vercel *aura-flowers-web* (equipo *aura web*); el DNS se gestiona en Cloudflare. `www.auraflowers21.com` redirige al dominio principal.
