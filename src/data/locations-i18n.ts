import type { Locale } from "../i18n/types";

type LocationCopy = {
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroHighlight: string;
  intro: string;
};

const es: Record<string, LocationCopy> = {
  hialeah: {
    metaTitle: "Basura Hialeah FL | Mismo Día | Dump It With Mario",
    metaDescription:
      "Remoción de basura en Hialeah, FL. Muebles, electrodomésticos y escombros con precio claro. Dump It With Mario — (786) 521-2324.",
    heroTitle: "Basura",
    heroHighlight: "Hialeah, FL.",
    intro:
      "Desde nuestra base en W 60th St en Hialeah, Mario atiende el oeste de Miami-Dade con el mismo precio claro y equipo local que esperan los vecinos.",
  },
  miami: {
    metaTitle: "Basura Miami FL | Recogida Rápida | Dump It With Mario",
    metaDescription:
      "¿Basura en Miami, FL? Dump It With Mario recoge muebles, electrodomésticos y escombros con precio anticipado. (786) 521-2324.",
    heroTitle: "Basura",
    heroHighlight: "Miami, FL.",
    intro:
      "De Allapattah a Medley, recogemos basura en el centro y oeste de Miami con precio claro desde nuestro equipo en Hialeah.",
  },
  "miami-gardens": {
    metaTitle: "Basura Miami Gardens FL | Dump It With Mario",
    metaDescription:
      "Basura local en Miami Gardens, FL. Garajes, escombros y remolque desde Hialeah. Cotización gratis: (786) 521-2324.",
    heroTitle: "Basura",
    heroHighlight: "Miami Gardens.",
    intro:
      "Miami Gardens busca local — y nosotros también. Dump It With Mario sale de Hialeah para recogidas rápidas en Carol City, Norland y códigos cercanos.",
  },
  doral: {
    metaTitle: "Basura Doral FL | Escombros y Remolque",
    metaDescription:
      "Basura y escombros en Doral, FL para casas, bodegas y obras. Cotización clara — (786) 521-2324.",
    heroTitle: "Basura",
    heroHighlight: "Doral, FL.",
    intro:
      "En Doral hay plazos ajustados y cargas mixtas — oficinas, escombros de renovación y bodegas. Cotizamos antes de cargar un solo artículo.",
  },
  "miami-lakes": {
    metaTitle: "Basura Miami Lakes FL | Equipo Local",
    metaDescription:
      "Basura en Miami Lakes, FL — garajes, muebles y jardín desde Hialeah. Cotización: (786) 521-2324.",
    heroTitle: "Basura",
    heroHighlight: "Miami Lakes.",
    intro:
      "En Miami Lakes llaman cuando el garaje está lleno, termina la renovación o hay escombros de tormenta. Estamos a minutos desde Hialeah.",
  },
  "opa-locka": {
    metaTitle: "Basura Opa-locka FL | Dump It With Mario",
    metaDescription:
      "Basura accesible en Opa-locka, FL. Muebles, jardín y limpiezas de propiedad. (786) 521-2324.",
    heroTitle: "Basura",
    heroHighlight: "Opa-locka.",
    intro:
      "Opa-locka encaja en nuestra ruta desde Hialeah. Artículos pesados, turnover de alquiler y escombros de tormenta con precio claro.",
  },
};

export function getLocalizedLocationCopy(slug: string, locale: Locale) {
  if (locale === "en") return null;
  return es[slug] ?? null;
}
