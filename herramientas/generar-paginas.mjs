/* ==========================================================================
   AURA FLOWERS · Generador de páginas estáticas (SEO)
   --------------------------------------------------------------------------
   Lee js/config.js y js/productos.js y genera:
     · una página HTML por pieza (p. ej. collar-narciso.html), legible por
       Google y por las IA sin ejecutar JavaScript, con datos estructurados;
     · la colección ya pintada dentro de index.html (entre las marcas
       <!-- COLECCION:INICIO --> y <!-- COLECCION:FIN -->);
     · versiones WebP de las fotos nuevas (solo si está instalado "sharp");
     · js/generado.js (páginas e imágenes disponibles), sitemap.xml y llms.txt.

   Uso:  node herramientas/generar-paginas.mjs
   Se ejecuta solo en GitHub (Actions) cada vez que cambian productos.js,
   config.js o las fotos. También puedes ejecutarlo en tu ordenador.
   ========================================================================== */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const r = (p) => path.join(ROOT, p);
const read = (p) => fs.readFileSync(r(p), "utf8");
const write = (p, s) => { const old = fs.existsSync(r(p)) ? read(p) : null; if (old !== s) { fs.writeFileSync(r(p), s); console.log("  ✓ " + p); } };

/* ---------- Datos ---------- */
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(read("js/config.js"), ctx);
vm.runInContext(read("js/productos.js"), ctx);
const CFG = ctx.window.AURA_CONFIG, CAT = ctx.window.AURA_CATALOGO;
const SITE = String(CFG.marca.url || "").replace(/\/+$/, "");
const abs = (u) => SITE + "/" + String(u).replace(/^\/+/, "");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const catName = (id) => (CAT.categorias.find((c) => c.id === id) || {}).nombre || "";
const today = new Date().toISOString().slice(0, 10);

function status(p) {
  let estado = (p.estado || "disponible").toLowerCase();
  const stock = typeof p.stock === "number" ? p.stock : 1;
  if (estado.startsWith("pr")) estado = "proximamente";
  if (estado === "disponible" && stock <= 0) estado = "agotado";
  return { estado, stock: Math.max(0, stock), unica: stock === 1, comprable: estado === "disponible" && stock > 0 };
}
const rank = { disponible: 0, proximamente: 1, agotado: 2 };
const sorted = CAT.productos.slice().sort((a, b) => rank[status(a).estado] - rank[status(b).estado]);
const RESERVED = new Set(["index", "producto", "checkout", "legal", "404", "ramo-de-novia", "como-enviar-tus-flores", "joya-flor-ser-querido", "regalos-flores-naturales", "cuidados-joya-flores-naturales"]);
const pageOf = (p) => (RESERVED.has(p.id) ? "pieza-" + p.id : p.id) + ".html";

/* ---------- Imágenes WebP ---------- */
let sharp = null;
try { sharp = (await import("sharp")).default; } catch (e) { /* opcional */ }
const IMG = {};
async function webp(src) {
  if (!/\.(jpe?g|png)$/i.test(src) || !fs.existsSync(r(src))) return;
  const base = src.replace(/\.(jpe?g|png)$/i, "");
  const big = base + ".webp", small = base + "-480.webp";
  if (sharp && (!fs.existsSync(r(big)) || fs.statSync(r(big)).mtimeMs < fs.statSync(r(src)).mtimeMs)) {
    const meta = await sharp(r(src)).rotate().metadata();
    await sharp(r(src)).rotate().resize({ width: Math.min(1000, meta.width) }).webp({ quality: 78 }).toFile(r(big));
    if (meta.width > 600) await sharp(r(src)).rotate().resize({ width: 480 }).webp({ quality: 78 }).toFile(r(small));
    console.log("  ✓ WebP " + big);
  }
  if (fs.existsSync(r(big))) IMG[src] = fs.existsSync(r(small)) ? [big, small] : [big];
}
const allImgs = new Set();
CAT.productos.forEach((p) => (p.imagenes || []).forEach((i) => allImgs.add(i)));
for (const d of ["assets/aura", "assets/hero", "assets/historia", "assets/ig", "assets/productos", "assets/taller", "assets/video"])
  if (fs.existsSync(r(d))) fs.readdirSync(r(d)).filter((f) => /\.(jpe?g|png)$/i.test(f)).forEach((f) => allImgs.add(d + "/" + f));
for (const s of allImgs) await webp(s);

const SIZES_CARD = "(max-width: 640px) 46vw, (max-width: 1100px) 30vw, 360px";
function imgAttrs(src, sizes) {
  const v = IMG[src];
  if (!v) return 'src="' + esc(src) + '"';
  return 'src="' + esc(v[0]) + '"' + (v[1] ? ' srcset="' + esc(v[1]) + " 480w, " + esc(v[0]) + ' 1000w" sizes="' + sizes + '"' : "");
}

/* ---------- Tarjeta (misma estructura que Aura.card en js/core.js) ---------- */
function card(p, i) {
  const s = status(p), img = p.imagenes || [], url = pageOf(p);
  const badge = s.estado === "disponible" ? p.etiqueta || (s.unica ? "Pieza única" : "") : "";
  const over = s.estado === "agotado" ? "Vendida" : s.estado === "proximamente" ? "Próximamente" : "";
  const mats = p.materiales ? Object.values(p.materiales).slice(0, 2).join(" · ") : "";
  let actions;
  if (s.comprable) actions = '<div class="card-actions"><button class="btn btn--sm" data-buy="' + esc(p.id) + '">Comprar</button><button class="btn btn--line btn--sm" data-add="' + esc(p.id) + '">Añadir al carrito</button></div>';
  else if (s.estado === "proximamente") actions = '<div class="card-actions"><button class="btn btn--sm" disabled>Próximamente</button><a class="btn btn--line btn--sm" href="' + url + '">Avísame</a></div>';
  else actions = '<div class="card-actions card-actions--one"><a class="btn btn--line btn--sm" href="' + url + '">Encargar una similar</a></div>';
  return '<article class="card ' + (s.estado !== "disponible" ? "is-" + s.estado : "") + '" data-cat="' + esc(p.categoria) + '" data-estado="' + s.estado + '">' +
    '<a class="card-media" href="' + url + '" aria-label="' + esc(p.nombre) + '">' +
    "<img " + imgAttrs(img[0], SIZES_CARD) + ' alt="' + esc(p.nombre) + '" loading="lazy" decoding="async" width="900" height="1200"' + (p.foco ? ' style="object-position:' + esc(p.foco) + '"' : "") + ">" +
    (badge ? '<span class="badge' + (p.etiqueta ? "" : " badge--gold") + '">' + esc(badge) + "</span>" : "") +
    (over ? '<span class="state"><span>' + over + "</span></span>" : "") + "</a>" +
    '<div class="card-body"><p class="card-cat">' + esc(catName(p.categoria)) + '</p><h3 class="card-title"><a href="' + url + '">' + esc(p.nombre) + "</a></h3>" +
    '<p class="card-desc">' + esc(p.resumen) + "</p>" + (mats ? '<p class="card-mat">' + esc(mats) + "</p>" : "") + actions + "</div></article>";
}

/* ---------- Datos estructurados ---------- */
const STORE_ID = SITE + "/#tienda";
function productLD(p) {
  const s = status(p);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": abs(pageOf(p)) + "#pieza",
        name: p.nombre,
        description: p.descripcion || p.resumen,
        image: (p.imagenes || []).map(abs),
        sku: p.id,
        url: abs(pageOf(p)),
        category: "Joyería > " + catName(p.categoria),
        brand: { "@type": "Brand", name: CFG.marca.nombre },
        manufacturer: { "@id": STORE_ID },
        material: p.materiales ? Object.values(p.materiales).join(", ") : undefined,
        additionalProperty: p.materiales ? Object.entries(p.materiales).map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: v })) : undefined,
        keywords: ["joyería artesanal", "flores naturales", "resina", catName(p.categoria).toLowerCase(), "hecho a mano", CFG.marca.ciudad].join(", "),
        countryOfOrigin: "ES",
        itemCondition: "https://schema.org/NewCondition",
        disambiguatingDescription: s.estado === "agotado" ? "Pieza única ya vendida; se puede encargar una similar." : s.estado === "proximamente" ? "Pieza disponible próximamente." : "Pieza disponible."
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Colección", item: SITE + "/#coleccion" },
          { "@type": "ListItem", position: 3, name: p.nombre, item: abs(pageOf(p)) }
        ]
      }
    ]
  };
  return JSON.stringify(ld, null, 1);
}

/* ---------- Ficha estática (misma estructura que js/producto.js) ---------- */
function pdp(p) {
  const s = status(p), imgs = p.imagenes || [];
  let tags = "";
  if (s.estado === "agotado") tags += '<span class="tag tag--off">Vendida</span>';
  else if (s.estado === "proximamente") tags += '<span class="tag tag--off">Próximamente</span>';
  else tags += '<span class="tag tag--gold">Disponible</span>' + (s.unica ? '<span class="tag">Pieza única</span>' : '<span class="tag">' + s.stock + " unidades</span>");
  const buy = s.comprable
    ? '<div class="pdp-actions"><button class="btn btn--full" data-buy="' + esc(p.id) + '">Comprar ahora <i class="arr"></i></button></div><div class="pdp-actions"><button class="btn btn--line btn--full" data-add="' + esc(p.id) + '">Añadir al carrito</button></div>'
    : '<div class="pdp-actions"><button class="btn btn--full" disabled>' + (s.estado === "agotado" ? "Pieza vendida" : "Próximamente") + '</button><a class="btn btn--line btn--full" href="https://wa.me/' + esc(CFG.contacto.whatsapp) + '">Encargar una pieza similar</a></div>';
  const specs = p.materiales ? '<dl class="specs">' + Object.entries(p.materiales).map(([k, v]) => "<dt>" + esc(k) + "</dt><dd>" + esc(v) + "</dd>").join("") + "</dl>" : "";
  return '<nav class="crumbs" aria-label="Ruta"><a href="index.html">Inicio</a><span>/</span><a href="index.html#coleccion">Colección</a><span>/</span><span>' + esc(catName(p.categoria)) + "</span></nav>" +
    '<div class="pdp-grid"><div class="pdp-gallery"><div class="gallery-main' + (s.estado !== "disponible" ? " card is-" + s.estado : "") + '">' +
    imgs.map((src, i) => "<img " + imgAttrs(src, "(max-width: 900px) 100vw, 50vw") + ' alt="' + esc(p.nombre) + (i ? " · vista " + (i + 1) : "") + '" width="900" height="1200" style="opacity:' + (i ? 0 : 1) + (p.foco && !i ? ";object-position:" + esc(p.foco) : "") + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' data-gi="' + i + '">').join("") +
    (s.estado === "agotado" ? '<span class="state"><span>Vendida</span></span>' : s.estado === "proximamente" ? '<span class="state"><span>Próximamente</span></span>' : "") + "</div></div>" +
    '<div class="pdp-info"><span class="card-cat">' + esc(catName(p.categoria)) + "</span><h1>" + esc(p.nombre) + '</h1><div class="pdp-tags">' + tags + '</div><p class="pdp-desc">' + esc(p.descripcion || p.resumen) + "</p>" + buy + '<ul class="pdp-guarantees"><li>Envío a toda España con número de seguimiento</li><li>Devolución en 14 días (piezas del catálogo)</li><li>Si llega dañada, te la solucionamos</li><li>No se cobra nada al hacer el pedido</li></ul>' +
    '<div class="acc">' + (specs ? '<details open><summary>Materiales y detalles<i></i></summary><div class="acc-body">' + specs + "</div></details>" : "") +
    '<details><summary>Cuidados<i></i></summary><div class="acc-body">Evita el contacto prolongado con agua, perfumes y cremas, y no la dejes al sol directo durante horas. Guárdala en su caja y límpiala con un paño suave. <a href="cuidados-joya-flores-naturales.html" style="border-bottom:1px solid var(--gold)">Ver todos los cuidados</a>.</div></details><details><summary>Envío, pago y devoluciones<i></i></summary><div class="acc-body">Sale desde Lloret de Mar envuelta y lista para regalar, con envío a toda España y número de seguimiento. Tras tu pedido te confirmamos el importe total con el envío y te indicamos cómo pagar por transferencia bancaria; al hacer el pedido no se cobra nada. Tienes 14 días desde la entrega para devolver una pieza del catálogo, y si llega dañada o con algún defecto, escríbenos en cuanto la recibas y lo solucionamos. <a href="legal.html#condiciones" style="border-bottom:1px solid var(--gold)">Condiciones de venta</a>.</div></details></div></div></div>';
}

/* ---------- Páginas de cada pieza ---------- */
const tpl = read("producto.html");
const pages = {};
console.log("Generando páginas de piezas…");
for (const p of CAT.productos) {
  const file = pageOf(p); pages[p.id] = file;
  const s = status(p);
  const title = p.nombre + " · Joya con flores naturales | " + CFG.marca.nombre;
  const desc = (p.resumen + " Joya artesanal hecha a mano en " + CFG.marca.ciudad + (s.estado === "agotado" ? ". Pieza única vendida: encarga una similar." : ".")).slice(0, 300);
  const img0 = (p.imagenes || [])[0];
  let html = tpl
    .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + esc(desc) + '">')
    .replace(/<!-- SEO:INICIO -->[\s\S]*?<!-- SEO:FIN -->/,
      "<!-- SEO:INICIO -->\n" +
      '<link rel="canonical" href="' + abs(file) + '">\n' +
      '<meta name="robots" content="index,follow,max-image-preview:large">\n' +
      '<meta property="og:type" content="product">\n<meta property="og:locale" content="es_ES">\n<meta property="og:site_name" content="' + esc(CFG.marca.nombre) + '">\n' +
      '<meta property="og:title" content="' + esc(p.nombre + " · " + CFG.marca.nombre) + '">\n' +
      '<meta property="og:description" content="' + esc(p.resumen) + '">\n' +
      '<meta property="og:url" content="' + abs(file) + '">\n' +
      '<meta property="og:image" content="' + abs(img0) + '">\n<meta property="og:image:alt" content="' + esc(p.nombre) + '">\n' +
      '<meta name="twitter:card" content="summary_large_image">\n' +
      (IMG[img0] ? '<link rel="preload" as="image" href="' + IMG[img0][0] + '"' + (IMG[img0][1] ? ' imagesrcset="' + IMG[img0][1] + " 480w, " + IMG[img0][0] + ' 1000w" imagesizes="(max-width: 900px) 100vw, 50vw"' : "") + ">\n" : "") +
      '<script type="application/ld+json">\n' + productLD(p) + "\n</script>\n<!-- SEO:FIN -->")
    .replace('<body class="has-bar">', '<body class="has-bar" data-producto="' + esc(p.id) + '">')
    .replace(/<!-- FICHA:INICIO -->[\s\S]*?<!-- FICHA:FIN -->/, "<!-- FICHA:INICIO -->" + pdp(p) + "<!-- FICHA:FIN -->")
    .replace(/<!-- REDIRIGIR:INICIO -->[\s\S]*?<!-- REDIRIGIR:FIN -->/, "");
  const rel = sorted.filter((x) => x.id !== p.id).sort((a, b) => (b.categoria === p.categoria) - (a.categoria === p.categoria)).slice(0, 3);
  html = html.replace(/<!-- RELACIONADAS:INICIO -->[\s\S]*?<!-- RELACIONADAS:FIN -->/, "<!-- RELACIONADAS:INICIO -->" + rel.map(card).join("") + "<!-- RELACIONADAS:FIN -->");
  write(file, html);
}
// Borra páginas de piezas que ya no existen
const known = new Set(Object.values(pages));
const prev = fs.existsSync(r("js/generado.js")) ? (read("js/generado.js").match(/"paginas":\{[^}]*\}/) || [""])[0] : "";
(prev.match(/"[^"]+\.html"/g) || []).map((x) => x.slice(1, -1)).forEach((f) => { if (!known.has(f) && fs.existsSync(r(f))) { fs.unlinkSync(r(f)); console.log("  ✗ " + f); } });

/* ---------- Mapa para el navegador ---------- */
write("js/generado.js", "/* Archivo generado por herramientas/generar-paginas.mjs. No lo edites a mano. */\nwindow.AURA_GEN = " + JSON.stringify({ paginas: pages, img: IMG }) + ";\n");

/* ---------- Portada: colección pintada + lista de piezas ---------- */
let index = read("index.html");
index = index.replace(/<!-- COLECCION:INICIO -->[\s\S]*?<!-- COLECCION:FIN -->/, "<!-- COLECCION:INICIO -->" + sorted.map(card).join("") + "<!-- COLECCION:FIN -->");
const itemList = { "@context": "https://schema.org", "@type": "ItemList", name: "Colección de " + CFG.marca.nombre, itemListElement: sorted.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(pageOf(p)), name: p.nombre })) };
index = index.replace(/<!-- LISTA:INICIO -->[\s\S]*?<!-- LISTA:FIN -->/, '<!-- LISTA:INICIO --><script type="application/ld+json">' + JSON.stringify(itemList) + "</script><!-- LISTA:FIN -->");
write("index.html", index);

/* ---------- sitemap.xml ---------- */
const urls = [{ loc: SITE + "/", pri: "1.0", imgs: ["assets/brand/og-image.jpg"] }, { loc: abs("ramo-de-novia.html"), pri: "0.9", imgs: ["assets/historia/ramo-boda.jpg", "assets/novias/collar-flores-perla.jpg", "assets/novias/colgante-flores-rosa.jpg"] }, { loc: abs("joya-flor-ser-querido.html"), pri: "0.8", imgs: ["assets/ig/mundo-orquidea-blanca.jpg"] }, { loc: abs("regalos-flores-naturales.html"), pri: "0.8", imgs: [] }, { loc: abs("como-enviar-tus-flores.html"), pri: "0.7", imgs: [] }, { loc: abs("cuidados-joya-flores-naturales.html"), pri: "0.6", imgs: [] }]
  .concat(sorted.map((p) => ({ loc: abs(pageOf(p)), pri: status(p).comprable ? "0.9" : "0.6", imgs: p.imagenes || [] })))
  .concat([{ loc: abs("legal.html"), pri: "0.2", imgs: [] }]);
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  urls.map((u) => "  <url><loc>" + esc(u.loc) + "</loc><lastmod>" + today + "</lastmod><priority>" + u.pri + "</priority>" + u.imgs.map((i) => "<image:image><image:loc>" + esc(abs(i)) + "</image:loc></image:image>").join("") + "</url>").join("\n") + "\n</urlset>\n");

/* ---------- llms.txt (resumen para asistentes de IA) ---------- */
const avail = sorted.filter((p) => status(p).comprable);
write("llms.txt", "# " + CFG.marca.nombre + "\n\n" +
  "> Joyería artesanal con flores naturales (orquídeas, rosas, margaritas, narcisos, buganvillas) preservadas a mano en resina. Collares, pendientes y anillos de piezas únicas, creados por " + CFG.marca.creadora + " en " + CFG.marca.ciudad + " (Girona, España). También hace piezas a medida con flores del cliente (ramo de novia, aniversarios, recuerdos).\n\n" +
  "## Datos clave\n\n" +
  "- Web: " + SITE + "/\n- Ubicación del taller: " + CFG.marca.ciudad + ", Girona, España\n" +
  (CFG.contacto.whatsapp ? "- WhatsApp: +" + CFG.contacto.whatsapp + "\n" : "") + (CFG.contacto.email ? "- Email: " + CFG.contacto.email + "\n" : "") +
  (CFG.redes.instagram ? "- Instagram: " + CFG.redes.instagram + "\n" : "") +
  "- Pago: transferencia bancaria (se confirma el importe con el envío antes de pagar)\n- Envíos desde " + CFG.marca.ciudad + "; devoluciones en 14 días para piezas de catálogo\n- Cada pieza es única: cuando se vende queda en el archivo y se puede encargar una similar\n\n" +
  "## Páginas principales\n\n- [Portada y colección](" + SITE + "/): historia de la marca, proceso artesanal, piezas a medida y preguntas frecuentes\n- [Joyas con tu ramo de novia](" + abs("ramo-de-novia.html") + "): qué hacer con el ramo de novia después de la boda; conservamos sus flores en un collar, pendientes o anillo de resina hechos a mano\n- [Joya con la flor de un ser querido](" + abs("joya-flor-ser-querido.html") + "): conservar en una joya las flores de un recuerdo, un jardín o una despedida\n- [Regalos con flores naturales](" + abs("regalos-flores-naturales.html") + "): ideas de regalo para San Valentín, Día de la Madre, aniversarios y cumpleaños\n- [Cómo enviarnos tus flores](" + abs("como-enviar-tus-flores.html") + "): guía para secar y enviar flores; el método de secado se explica según cada flor\n- [Cuidados de tu joya](" + abs("cuidados-joya-flores-naturales.html") + "): cómo cuidar una joya con flores naturales en resina (sol, humedad, agua, perfume y limpieza)\n- [Aviso legal y condiciones de venta](" + abs("legal.html") + ")\n\n" +
  "## Piezas" + (avail.length ? " (" + avail.length + " disponibles)" : "") + "\n\n" +
  sorted.map((p) => "- [" + p.nombre + "](" + abs(pageOf(p)) + "): " + p.resumen + " — " + catName(p.categoria) + ", " + ({ disponible: "disponible", agotado: "vendida (se puede encargar similar)", proximamente: "próximamente" }[status(p).estado])).join("\n") + "\n");

console.log("Listo: " + CAT.productos.length + " piezas, " + Object.keys(IMG).length + " imágenes WebP.");
