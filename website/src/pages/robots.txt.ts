import type { APIRoute } from "astro";

const allowIndexing = import.meta.env.PUBLIC_SITE_INDEXING === "true";

export const GET: APIRoute = ({ site }) => {
  if (allowIndexing && !site) {
    throw new Error(
      "Astro `site` must be configured when indexing is enabled.",
    );
  }

  const body = allowIndexing
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap.xml", site)}\n`
    : "User-agent: *\nDisallow: /\n";

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
