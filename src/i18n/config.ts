export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Strips any leading `/es` or `/en` locale segment from a pathname.
 */
export function stripLocaleFromPath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const match = pathname.match(/^\/(es|en)(\/.*|$)/);
  if (!match) return pathname;
  return match[2] ? match[2] : "/";
}

/**
 * Builds a locale-aware internal path while preserving query strings and hashes.
 * - Spanish (`es`) stays without prefix (`/`, `/catalogo`, ...).
 * - English (`en`) gets `/en` prefix (`/en`, `/en/catalogo`, ...).
 * - External URLs (`http:`, `https:`, `mailto:`, `tel:`, `#`) are returned unchanged.
 */
export function localePath(lang: Locale, href: string): string {
  if (!href) return lang === "en" ? "/en" : "/";
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return href;
  }

  // Split path, query, and hash
  let pathPart = href;
  let hashPart = "";
  let queryPart = "";

  const hashIdx = pathPart.indexOf("#");
  if (hashIdx !== -1) {
    hashPart = pathPart.slice(hashIdx);
    pathPart = pathPart.slice(0, hashIdx);
  }
  const queryIdx = pathPart.indexOf("?");
  if (queryIdx !== -1) {
    queryPart = pathPart.slice(queryIdx);
    pathPart = pathPart.slice(0, queryIdx);
  }

  const normalized = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
  const cleanPath = stripLocaleFromPath(normalized);

  if (lang === "en") {
    const enPath = cleanPath === "/" ? "/en" : `/en${cleanPath}`;
    return `${enPath}${queryPart}${hashPart}`;
  }

  return `${cleanPath}${queryPart}${hashPart}`;
}
