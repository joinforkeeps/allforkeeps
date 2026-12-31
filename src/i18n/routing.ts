import { supportedLocales, type SiteLocale } from "./dictionaries";

/**
 * Return the equivalent route for a target locale, preserving the current page path.
 * `en-GB` is the default locale and has no prefix.
 */
export function localizedPath(pathname: string, target: SiteLocale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && supportedLocales.includes(segments[0] as SiteLocale)) {
    segments.shift();
  }
  const rest = segments.join("/");
  if (target === "en-GB") {
    return rest ? `/${rest}/` : "/";
  }
  return rest ? `/${target}/${rest}/` : `/${target}/`;
}

/** Prefix an internal link for the current locale so navigation stays localized. */
export function localeHref(path: string, locale: SiteLocale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (/^https?:/i.test(path)) return path;
  if (locale === "en-GB") return path;
  return path === "/" ? `/${locale}/` : `/${locale}${path}`;
}
