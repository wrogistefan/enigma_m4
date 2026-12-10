import type { MarkdownInstance } from "astro";
import { getContent, locales, type Locale } from "../../content";
import { homeHref } from "../../navigation";
import publication from "./publication.json";

export const workedSlug = publication.slug;
export const workedPublished = publication.status === "published";
// Reader previews never enable internal editorial appendices or publication.
export const workedAvailable =
  workedPublished || import.meta.env.PUBLIC_READER_PREVIEW === "true";
interface WorkedMetadata {
  locale: Locale;
  title: string;
  subtitle: string;
  description: string;
  series: string;
  contents: string;
  keywords: string[];
}
const documents = import.meta.glob<MarkdownInstance<WorkedMetadata>>("./*.md", {
  eager: true,
});
export function getWorkedArticle(locale: Locale) {
  const article = documents[`./${locale}.md`];
  if (!article || article.frontmatter.locale !== locale) {
    throw new Error(`Missing step-by-step article translation: ${locale}`);
  }
  const copy = article.frontmatter;
  if ([...copy.title].length > 60 || [...copy.description].length > 155) {
    throw new Error(`Invalid step-by-step article SEO metadata: ${locale}`);
  }
  return { article, copy };
}
export const workedHref = (locale: Locale) =>
  `${homeHref(locale)}learn/${workedSlug}/`;
export const workedLanguages = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: workedHref(code),
}));
