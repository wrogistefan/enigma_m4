import type { MarkdownInstance } from "astro";
import { getContent, locales, type Locale } from "../content";
import { homeHref } from "../navigation";
import publication from "./publication.json";
import seo from "./seo.json";
export { publication };

export interface ArticleMetadata {
  locale: Locale;
  title: string;
  subtitle: string;
  introduction: string;
  main: string;
  conclusion: string;
  takeaways: string;
  bibliography: string;
  illustrations: string;
  workflow: string;
  contents: string;
  reviewNotice: string;
  series: string;
}

const documents = import.meta.glob<MarkdownInstance<ArticleMetadata>>(
  "./*.md",
  {
    eager: true,
  },
);

export function getArticle(locale: Locale) {
  const article = documents[`./${locale}.md`];
  const appendix = documents[`./appendix-${locale}.md`];
  if (!article || !appendix || article.frontmatter.locale !== locale) {
    throw new Error(`Missing article translation: ${locale}`);
  }
  const metadata = seo[locale];
  if (
    [...metadata.seoTitle].length > 60 ||
    [...metadata.metaDescription].length > 160 ||
    metadata.slug !== publication.slug
  ) {
    throw new Error(`Invalid article SEO metadata: ${locale}`);
  }
  return { article, appendix, copy: article.frontmatter, seo: metadata };
}

export function articleHref(locale: Locale): string {
  return `${homeHref(locale)}learn/${publication.slug}/`;
}

export const articleLanguages = locales.map((code) => ({
  code,
  label: getContent(code).languageName,
  href: articleHref(code),
}));

// Approval is article-specific; a broad preview flag is never used in production.
export const articlePublished = publication.status === "published";
export const articleAvailable =
  articlePublished || import.meta.env.PUBLIC_EDITORIAL_PREVIEW === "true";
