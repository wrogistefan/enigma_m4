import type { MarkdownInstance } from "astro";
import { getContent, locales, type Locale } from "../../content";
import { homeHref } from "../../navigation";
import metadata from "./metadata.json";

export const repeatedLessonSlug = "repeated-letters";
export const repeatedLessonPreview =
  import.meta.env.PUBLIC_LESSON_PREVIEW === "true";
export const repeatedLessonHref = (locale: Locale) =>
  `${homeHref(locale)}learn/practice/${repeatedLessonSlug}/`;
export const repeatedLessonLanguages = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: repeatedLessonHref(code),
}));
const documents = import.meta.glob<MarkdownInstance<Record<string, unknown>>>(
  "./*.md",
  { eager: true },
);
export function getRepeatedLesson(locale: Locale) {
  const article = documents[`./${locale}.md`];
  const copy = metadata[locale];
  if (!article || !copy)
    throw new Error(`Missing repeated-letter lesson: ${locale}`);
  if ([...copy.title].length > 60 || [...copy.description].length > 160)
    throw new Error(`Invalid repeated-letter SEO: ${locale}`);
  return { article, copy };
}
