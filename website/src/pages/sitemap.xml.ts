import type { APIRoute } from "astro";
import { publishedPages } from "../platform";

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error("Astro site must be configured to generate the sitemap.");
  }

  const entries = publishedPages.map(({ href: path, modified }) => {
    return `  <url>
    <loc>${new URL(path, site).href}</loc>
    <lastmod>${modified}</lastmod>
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
