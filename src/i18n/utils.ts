import type { Locale, PathKey } from "./types";
import { en } from "./locales/en";
import { es } from "./locales/es";

const catalogs = { en, es } as const;

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

export function getTranslations(locale: Locale) {
  return catalogs[locale];
}

export function pathFor(locale: Locale, key: PathKey): string {
  return catalogs[locale].paths[key];
}

/** Map a pathname to the equivalent page in the other locale. */
export function switchLocalePath(pathname: string): string {
  const locale = getLocaleFromPath(pathname);
  const target: Locale = locale === "en" ? "es" : "en";
  const t = getTranslations(locale);
  const targetT = getTranslations(target);

  if (locale === "en") {
    if (pathname === "/" || pathname === "") return targetT.paths.home;
    if (pathname.startsWith("/about")) return targetT.paths.about;
    if (pathname.startsWith("/services")) return targetT.paths.services;
    if (pathname.startsWith("/contact")) return targetT.paths.contact;
    if (pathname.startsWith("/thank-you")) return targetT.paths.thankYou;
    if (pathname.startsWith("/service-area/")) {
      const slug = pathname.replace("/service-area/", "").replace(/\/$/, "");
      return `${targetT.paths.serviceArea}${slug}/`;
    }
    if (pathname.startsWith("/service-area")) return targetT.paths.serviceArea;
    const hubMatch = pathname.match(/^\/([^/]+)\/([^/]+)\/?$/);
    if (hubMatch && !isCoreSegment(hubMatch[1])) {
      return `/es/${hubMatch[1]}/${hubMatch[2]}/`;
    }
    const hubOnly = pathname.match(/^\/([^/]+)\/?$/);
    if (hubOnly && !isCoreSegment(hubOnly[1])) {
      return `/es/${hubOnly[1]}/`;
    }
    return targetT.paths.home;
  }

  const stripped = pathname.replace(/^\/es\/?/, "/");
  if (stripped === "/" || stripped === "") return targetT.paths.home;
  if (stripped.startsWith("/nosotros")) return targetT.paths.about;
  if (stripped.startsWith("/servicios")) return targetT.paths.services;
  if (stripped.startsWith("/contacto")) return targetT.paths.contact;
  if (stripped.startsWith("/gracias")) return targetT.paths.thankYou;
  if (stripped.startsWith("/area-de-servicio/")) {
    const slug = stripped.replace("/area-de-servicio/", "").replace(/\/$/, "");
    return `/service-area/${slug}/`;
  }
  if (stripped.startsWith("/area-de-servicio")) return targetT.paths.serviceArea;
  const hubMatch = stripped.match(/^\/([^/]+)\/([^/]+)\/?$/);
  if (hubMatch) return `/${hubMatch[1]}/${hubMatch[2]}/`;
  const hubOnly = stripped.match(/^\/([^/]+)\/?$/);
  if (hubOnly && !isSpanishCoreSegment(hubOnly[1])) return `/${hubOnly[1]}/`;
  return targetT.paths.home;
}

function isCoreSegment(segment: string): boolean {
  return ["about", "services", "contact", "service-area", "thank-you"].includes(segment);
}

function isSpanishCoreSegment(segment: string): boolean {
  return ["nosotros", "servicios", "contacto", "area-de-servicio", "gracias"].includes(segment);
}

export function hubPath(locale: Locale, hubSlug: string): string {
  return locale === "es" ? `/es/${hubSlug}/` : `/${hubSlug}/`;
}

export function serviceAreaCityPath(locale: Locale, citySlug: string): string {
  const base = pathFor(locale, "serviceArea");
  return `${base}${citySlug}/`;
}
