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

`allow_search_indexing` defaults to true. The site generates `/sitemap.xml`
at build time from `website/src/pages/sitemap.xml.ts`, using Astro's configured
site origin and supported locale routes. The output remains a static asset
with `lastmod`, `changefreq`, and `priority`; reciprocal `hreflang` alternates
remain in the HTML. When indexing is enabled, `robots.txt` allows crawlers and
advertises the sitemap. Set `allow_search_indexing` to false for `noindex`
metadata and a disallowing `robots.txt`.

`site_url` still defaults to the current workers.dev origin. For a new host,
set the approved HTTPS origin: canonical, OG, robots, and sitemap derive from
that build configuration. Update `lastModified` in the sitemap source only
when page content changes meaningfully. Never edit generated `dist/` output.
The workflow validates the URL before an indexed production build.

### Publishing to enigma.edu.pl

The owner confirmed on 2026-12-08 that domain/Cloudflare automation is connected.
Use the existing Website workflow; no new deployment service or DNS migration
workstream is required. Preserve the current production approval controls.

1. Validate the candidate website locally and review the rendered pages.
2. In the existing workflow, set `site_url` to `https://enigma.edu.pl` and use
   the intended production indexing setting. CI also checks custom-origin output
   without publishing or changing DNS.
3. Publish through that workflow and allow the existing Cloudflare automation
   to handle the configured hosting/domain integration.
4. Verify the live HTTPS response, assets, locale paths, canonical/alternate
   metadata, robots, and sitemap. Preserve English `/` and existing locale routes.

Owner-confirmed wiring is recorded separately from an independently checked
production response. Do not edit generated `dist/` output or create a second
publication mechanism.

The workflow builds and validates the site before running [Wrangler](https://developers.cloudflare.com/workers/wrangler/commands/). The Worker serves the static `dist/` output on `workers.dev`; it does not use a custom domain, database, or runtime API.


## Sitemap request diagnostics

The Worker runs before static assets only for `/sitemap.xml` and `/robots.txt` and returns the asset response unchanged. Workers Logs persist `crawler_asset_response` events with the path, HTTP status, and a client label derived from known Google user-agent names; other clients are labeled `other`. These labels are claims, not verified Google identities. Asset-fetch failures emit `crawler_asset_error` and propagate the failure. Our custom messages omit IP addresses, cookies, query strings, and raw headers. Automatic invocation logs are disabled and query-string redaction is enabled; Cloudflare may still attach platform metadata to log events.

In Cloudflare, select **Workers & Pages > enigma-m4-landing > Observability** and filter for `crawler_asset_response`. After verifying a controlled request appears, resubmit `/sitemap.xml` in Search Console and compare new events and response statuses. Resubmission does not force an immediate Google fetch. Browser Integrity Check blocks on the Cloudflare-managed `workers.dev` zone occur before the Worker and do not appear in Worker logs, so absence of an event does not prove that Google made no attempt.

To remove diagnostics, remove `main`, the `ASSETS` binding, `run_worker_first`, and `observability` from `website/wrangler.jsonc` and deploy through the normal workflow. The sitemap remains a statically generated asset; its source is `src/pages/sitemap.xml.ts`.
