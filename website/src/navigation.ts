import { getContent, locales, type Locale } from "./content";

export interface LanguageLink {
  code: Locale;
  label: string;
  href: string;
}

export function homeHref(locale: Locale): string {
  return locale === "en" ? "/" : `/${locale}/`;
}

export const homeLanguageLinks: LanguageLink[] = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: homeHref(code),
}));
