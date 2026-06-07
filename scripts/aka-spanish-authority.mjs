#!/usr/bin/env node
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { hubs } from "./aka-hub-definitions.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const out = join(root, "src", "content", "aka-es");

const esHubCopy = {
  1: {
    title: "Remoción de Basura en Miami-Dade | Dump It With Mario",
    h1: "Remoción de Basura en el Condado Miami-Dade",
    lead:
      "Dump It With Mario ayuda a dueños de casa, arrendadores y contratistas en Miami-Dade con recogida de basura y escombros. Desde Hialeah cotizamos antes de cargar — sin sorpresas en la acera.",
  },
  2: {
    title: "Remoción de Muebles en Miami | Dump It With Mario",
    h1: "Remoción de Muebles en Miami-Dade",
    lead:
      "Sofás, colchones, muebles de oficina y artículos voluminosos en Miami-Dade. Subimos escaleras, coordinamos donación y disponemos según las reglas del condado.",
  },
  3: {
    title: "Remoción de Electrodomésticos Miami | Dump It With Mario",
    h1: "Remoción de Electrodomésticos en Miami-Dade",
    lead:
      "Neveras, lavadoras, secadoras y estufas pesadas. Manejamos freón y reciclaje según las normas de Miami-Dade — precio claro antes de cargar.",
  },
  4: {
    title: "Escombros de Construcción Miami | Dump It With Mario",
    h1: "Remoción de Escombros de Construcción",
    lead:
      "Drywall, azulejo, techo y desorden de renovación en Doral, Hialeah y todo Miami-Dade. Remolque o servicio completo — usted elige.",
  },
  5: {
    title: "Desechos de Jardín Miami | Dump It With Mario",
    h1: "Remoción de Desechos de Jardín",
    lead:
      "Palmas, ramas de tormenta y verde después de huracanes. Recogida rápida cuando la recogida masiva del condado no alcanza.",
  },
  6: {
    title: "Limpieza de Herencias Miami | Dump It With Mario",
    h1: "Limpieza de Herencias y Propiedades",
    lead:
      "Vaciado respetuoso por sucesión, ejecución hipotecaria o mudanza de adulto mayor. Coordinamos donación y plazos de venta o cierre.",
  },
};

for (const hub of hubs) {
  const copy = esHubCopy[hub.hubId];
  const dir = join(out, hub.slug);
  mkdirSync(dir, { recursive: true });
  const kLinks = hub.knowledgePages.map((k) => `- [${k.title}](/es/${hub.slug}/${k.slug}/)`).join("\n");
  const body = `---
title: ${JSON.stringify(copy.title)}
metaDescription: ${JSON.stringify(`${copy.lead} Llame al (786) 521-2324.`)}
pageSlug: ${JSON.stringify(hub.slug)}
pageType: "authority"
hubId: ${hub.hubId}
hubSlug: ${JSON.stringify(hub.slug)}
primaryKeyword: ${JSON.stringify(hub.primaryKeyword)}
wordCount: 2000
canonical: ${JSON.stringify(`https://dumpitwithmario.com/es/${hub.slug}/`)}
locale: "es"
---

# ${copy.h1}

**${copy.lead}**

## Servicios en Miami-Dade

- Recogida residencial y comercial en Hialeah, Miami, Miami Gardens, Doral, Miami Lakes y Opa-locka
- Mismo día cuando la ruta lo permite
- Precio anticipado antes de cargar
- Alquiler de remolque para proyectos DIY
- Equipo **bilingüe** — cotice en español o inglés: **(786) 521-2324**

## Cómo Funciona

1. **Llame o envíe el formulario** — describa artículos, acceso y horario.
2. **Cotización en sitio** — confirmamos volumen y precio.
3. **Cargamos y barrimos** — su espacio queda limpio.
4. **Disposición responsable** — donación, reciclaje o vertedero según el condado.

## Guías Detalladas

${kLinks}

## Pida Cotización

[Contacto en español](/es/contacto/) · [Llamar (786) 521-2324](tel:+17865212324)
`;
  writeFileSync(join(dir, "index.md"), body);
}

console.log("✓ Spanish authority pages: src/content/aka-es/");
