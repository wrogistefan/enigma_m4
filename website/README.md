# Enigma M3 / M4 website

Astro static site for the Enigma M3 / M4 project, with English, Polish, Italian, German, and Japanese routes.

## Local development

```powershell
npm ci
npm run dev
```

## Validation

```powershell
npm run lint
npm run check
npm run test:site
```

`test:site` builds the site and checks all localized output routes. The default build is not indexed by search engines.

## Cloudflare

The site is deployed as static assets on Cloudflare Workers using Wrangler. CI validates pull requests but never deploys them. Production publication is manual and requires an explicit confirmation plus approval from the protected GitHub `production` environment.

See [Cloudflare deployment instructions](../docs/website/CLOUDFLARE_DEPLOYMENT.md) for account setup and publication steps.
