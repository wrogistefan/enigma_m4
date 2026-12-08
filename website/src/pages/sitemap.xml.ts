import type { APIRoute } from "astro";
import { locales } from "../content";

// Update only when the landing pages receive a substantive content change.
const lastModified = "2026-12-08";

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro site must be configured to generate the sitemap.");
  }

  const entries = locales.map((locale) => {
    const path = locale === "en" ? "/" : `/${locale}/`;
    return `  <url>
    <loc>${new URL(path, site).href}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${entries.join("\n\n")}

</urlset>
`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
