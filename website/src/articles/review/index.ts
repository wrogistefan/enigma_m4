import type { MarkdownInstance } from "astro";
import { getContent, locales, type Locale } from "../../content";
import { homeHref } from "../../navigation";
import status from "./status.json";
import publication from "./publication.json";

export const isOwnerApproved = (slug: string) =>
  Object.entries(status).some(
    ([key, value]) => key === slug && value.ownerApproved,
  );

export const reviewSlugs = [
  "rejewski-rozycki-zygalski",
  "enigma-rotors",
  "why-i-built-enigma",
] as const;
export const reviewPublished = publication.status === "published";
export const reviewAvailable =
  reviewPublished || import.meta.env.PUBLIC_READER_PREVIEW === "true";
interface ReviewMetadata {
  locale: Locale;
  title: string;
  subtitle: string;
  description: string;
  series: string;
  contents: string;
  keywords: string[];
}
const documents = import.meta.glob<MarkdownInstance<ReviewMetadata>>(
  "./*/*.md",
  {
    eager: true,
  },
);
export function getReviewArticle(slug: string, locale: Locale) {
  if (!reviewSlugs.some((value) => value === slug)) {
    throw new Error(`Unknown review article: ${slug}`);
  }
  const article = documents[`./${slug}/${locale}.md`];
  if (!article || article.frontmatter.locale !== locale) {
    throw new Error(`Missing review article translation: ${slug}/${locale}`);
  }
  const copy = article.frontmatter;
  if ([...copy.title].length > 60 || [...copy.description].length > 160) {
    throw new Error(`Invalid review article metadata: ${slug}/${locale}`);
  }
  return { article, copy };
}
export const reviewHref = (slug: string, locale: Locale) =>
  `${homeHref(locale)}learn/${slug}/`;
export const reviewLanguages = (slug: string) =>
  locales.map((code) => ({
    code,
    label: getContent(code).languageName,
    href: reviewHref(slug, code),
  }));
export const reviewNotice = {
  en: "Reader preview — draft awaiting historical, language and owner review. Not published.",
  pl: "Podgląd czytelniczy — szkic oczekuje na przegląd historyczny, językowy i akceptację właściciela. Nieopublikowany.",
  de: "Lesevorschau — Entwurf zur historischen, sprachlichen und redaktionellen Prüfung. Nicht veröffentlicht.",
  it: "Anteprima — bozza in attesa di verifica storica, linguistica e approvazione editoriale. Non pubblicata.",
  ja: "読者向けプレビュー：歴史的事実・翻訳の確認と編集者の承認を待つ草稿です。未公開。",
} as const;
