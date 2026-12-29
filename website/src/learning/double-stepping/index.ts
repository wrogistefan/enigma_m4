import type { MarkdownInstance } from "astro";
import { getContent, locales, type Locale } from "../../content";
import { homeHref } from "../../navigation";
import metadata from "./metadata.json";

export const doubleSteppingLessonSlug = "double-stepping";
export const doubleSteppingLessonHref = (locale: Locale) =>
  `${homeHref(locale)}learn/practice/${doubleSteppingLessonSlug}/`;
export const doubleSteppingLessonLanguages = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: doubleSteppingLessonHref(code),
}));
const documents = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  "./*.md",
  { eager: true },
);
export function getDoubleSteppingLesson(locale: Locale) {
  const article = documents[`./${locale}.md`];
  const copy = metadata[locale];
  if (!article || !copy)
    throw new Error(`Missing double-stepping lesson: ${locale}`);
  if ([...copy.title].length > 60 || [...copy.description].length > 160)
    throw new Error(`Invalid double-stepping SEO: ${locale}`);
  return { article, copy };
}
