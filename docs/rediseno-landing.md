# Rediseño de la landing (rama `rediseno-landing`)

## Contexto
Rediseño visual de la página de inicio de Dump It With Mario. Se mantiene el contenido original del sitio
(servicios, ciudades, códigos postales, horario, contacto y rangos de precio publicados) con un diseño nuevo.

## Dónde está
- `public/rediseno/index.html`: un solo archivo HTML, con las imágenes incrustadas.
- Astro copia `public/` tal cual, así que en un build se sirve en `/rediseno/`.
- No reemplaza la página de inicio actual ni toca `master`.

## Cómo está hecho
- 12 secciones: hero, demostración con scroll, detalle, recorrido "por dentro", comparador a escala,
  proceso horizontal, calculadora de volumen, galería, configurador de pedido, ficha y precios, preguntas, cierre.
- WebGL (Three.js 0.170 desde jsDelivr) para la foto del camión: niebla, faros, profundidad con el cursor y zoom.
- Tipografías Big Shoulders Display y Archivo (Google Fonts). Colores: amarillo #F6B719, negro #0B0C0E, rojo #D23A2C.
- Opción de movimiento reducido (botón y `prefers-reduced-motion`).
- Imágenes generadas con Nano Banana, marcadas como "Imagen ilustrativa" donde muestran un camión.

## Historial
- 2026-12-23: versión 1 con camión 3D en código.
- 2026-12-23: versión 2 con fotos de Nano Banana.
- 2026-12-23: versión 3, el camión 3D se reemplaza por la foto del camión de noche.
- 2026-12-23: galería completa con fotos de los seis servicios.

## Pendiente
- Decidir si la página reemplaza la página de inicio actual o vive en /rediseno/.
- Conectar el repo a un hosting (por ejemplo Netlify) para tener vistas previas por rama.
