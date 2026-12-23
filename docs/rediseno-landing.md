# Rediseño de la página de inicio

## Contexto
Rediseño visual de la página de inicio de Dump It With Mario. Se mantiene el contenido original del sitio
(servicios, ciudades, códigos postales, horario, contacto y rangos de precio publicados) con un diseño nuevo.
Desde el 2026-12-23 es la página de inicio del sitio (`/`).

## Dónde está
- `public/index.html`: un solo archivo HTML en español, con las imágenes incrustadas. Astro lo copia tal cual
  a `dist/index.html`, así que se sirve en `/`.
- La página de inicio anterior (en inglés) sigue en `src/pages/inicio-anterior.astro` y se sirve en
  `/inicio-anterior/`, con `noindex` y fuera del sitemap.
- La rama `inicio-anterior` guarda el sitio tal como estaba antes del cambio.
- `astro.config.mjs` agrega `/` al sitemap a mano (`customPages`), porque el sitemap no ve los archivos de `public/`.
- Las demás páginas (inglés y `/es/`) no cambian.

## Cómo volver a la página anterior
1. Borrar `public/index.html`.
2. Renombrar `src/pages/inicio-anterior.astro` a `src/pages/index.astro` y quitar `noindex={true}`.
3. Quitar `customPages` y `filter` de `sitemap()` en `astro.config.mjs`.

## Cómo está hecho
- 12 secciones: hero, demostración con scroll, detalle de precio, estimado por foto, comparador a escala,
  proceso horizontal, calculadora de volumen, galería, configurador de pedido, ficha y precios, preguntas, cierre.
- WebGL (Three.js 0.170 desde jsDelivr) para la foto del camión del hero: niebla, faros y profundidad con el cursor.
- Tipografías Big Shoulders Display y Archivo (Google Fonts). Colores: amarillo #F6B719, negro #0B0C0E, rojo #D23A2C.
- Opción de movimiento reducido (botón y `prefers-reduced-motion`).
- Imágenes generadas con Nano Banana, marcadas como "Imagen ilustrativa" donde muestran un camión.
- Los botones de foto usan `sms:+17865212324`.

## Historial
- 2026-12-23: versión 1 con camión 3D en código.
- 2026-12-23: versión 2 con fotos de Nano Banana.
- 2026-12-23: versión 3, el camión 3D se reemplaza por la foto del camión de noche.
- 2026-12-23: galería completa con fotos de los seis servicios.
- 2026-12-23: la sección del camión se cambia por "Envíenos una foto, le damos el estimado en minutos".
- 2026-12-23: pasa a ser la página de inicio en `master`.

## Publicación
- El sitio se sirve desde un Worker de Cloudflare (junk.hawkguru.com), no desde Netlify. `netlify.toml` es de antes.
- 2026-12-23: GitHub no mostró ninguna compilación de Cloudflare para los commits de master, y junk.hawkguru.com seguía
  sirviendo una compilación vieja. Hay que revisar en Cloudflare que el Worker esté conectado a este repo y a la rama `master`.

## Notas
- 2026-12-23: se actualizó `package-lock.json` (le faltaba typescript), así que `npm ci` ya funciona.
