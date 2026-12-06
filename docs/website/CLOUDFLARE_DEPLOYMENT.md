# Website deployment

The Astro site builds to static files and is served by a Cloudflare Worker. Nothing in this setup connects to Cloudflare or publishes the site automatically: pull requests and pushes only validate the build. Production deployment is a separate, manually started GitHub Actions workflow.

## Local preview

```powershell
cd website
npm ci
npm run dev
```

To inspect the production build locally:

```powershell
npm run build
npm run preview
```

The five routes are `/` (English), `/pl/`, `/it/`, `/de/`, and `/ja/`. Local and validation builds default to `noindex`; the production workflow defaults to indexing enabled.

## One-time Cloudflare and GitHub setup

1. In the intended Cloudflare account, enable its free `workers.dev` subdomain. The Worker will be available at `https://enigma-m4-landing.<your-subdomain>.workers.dev`. No custom domain or DNS permissions are needed.
2. Create a Cloudflare API token scoped to that account, with only the **Workers Scripts: Edit** permission needed for Wrangler deployment. Follow Cloudflare's [API token guide](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/); do not use a Global API Key.
3. In the GitHub repository settings, create a `production` environment. Configure required reviewers and restrict deployment branches to `main`. The workflow also refuses to deploy from other refs.
4. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as secrets on that environment, not as repository-wide secrets. Never put either value in source code, an issue, or chat.

## Publishing

Before publishing, review the rendered site, all translations, images, and release-status wording. In GitHub Actions, manually run the **Website** workflow from the reviewed `main` branch. Set `confirm_publication` to true; leaving it false runs validation only. The production environment's required reviewer must approve the deployment.

`allow_search_indexing` defaults to true. The site includes `/sitemap.xml` as a static file copied from `website/public/sitemap.xml`, with all five language routes, `lastmod`, `changefreq`, and `priority`. Reciprocal `hreflang` alternates remain in the HTML pages. When indexing is enabled, `robots.txt` allows crawlers and advertises the sitemap. Set `allow_search_indexing` to false to publish with `noindex` metadata and a disallowing `robots.txt`. `site_url` defaults to the current `workers.dev` origin; if the public origin changes, supply its HTTPS origin for canonical URLs and update the addresses in `website/public/sitemap.xml` to match. Maintain `lastmod` manually using the date of the last meaningful page update; adding or removing language routes also requires updating the static sitemap. The URL is validated before deployment.

The workflow builds and validates the site before running [Wrangler](https://developers.cloudflare.com/workers/wrangler/commands/). The Worker serves the static `dist/` output on `workers.dev`; it does not use a custom domain, database, or runtime API.
