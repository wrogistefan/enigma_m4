import type { MarkdownInstance } from "astro";
import { getContent, locales, type Locale } from "../../content";
import { homeHref } from "../../navigation";
import metadata from "./metadata.json";

export const initialStateLessonSlug = "initial-state";
export const initialStateLessonHref = (locale: Locale) =>
  `${homeHref(locale)}learn/practice/${initialStateLessonSlug}/`;
export const initialStateLessonLanguages = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: initialStateLessonHref(code),
}));
const documents = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  "./*.md",
  { eager: true },
);
export function getInitialStateLesson(locale: Locale) {
  const article = documents[`./${locale}.md`];
  const copy = metadata[locale];
  if (!article || !copy)
    throw new Error(`Missing initial-state lesson: ${locale}`);
  if ([...copy.title].length > 60 || [...copy.description].length > 160)
    throw new Error(`Invalid initial-state SEO: ${locale}`);
  return { article, copy };
}
