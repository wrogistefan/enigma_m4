import type { APIRoute } from "astro";
import { locales } from "../content";

const localizedPaths = locales.map((locale) =>
  locale === "en" ? "/" : `/${locale}/`,
);

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro `site` must be configured to generate the sitemap.");
  }

  const entries = localizedPaths
    .map((path) => {
      const alternates = localizedPaths.map((alternatePath, index) => {
        const href = new URL(alternatePath, site);
        return `    <xhtml:link rel="alternate" hreflang="${locales[index]}" href="${escapeXml(href.href)}" />`;
      });
      const defaultHref = escapeXml(new URL("/", site).href);

      return [
        "  <url>",
        `    <loc>${escapeXml(new URL(path, site).href)}</loc>`,
        ...alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}" />`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
};
