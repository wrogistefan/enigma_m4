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

The published Windows release and its matching verification-guide URL live in
`src/content.ts`. Keep the unsigned-installer guidance in all supported locales.
Website edits do not update the already published installer.

`src/pages/sitemap.xml.ts` generates a static sitemap using Astro's configured
`site` origin and the supported locales. Never edit `dist/sitemap.xml` directly.
Set `PUBLIC_SITE_URL` for a custom-domain validation build; set
`PUBLIC_SITE_INDEXING=true` only when intentionally checking indexed output.
CI checks both default non-indexed output and an indexed `enigma.edu.pl` build;
this performs no DNS change or publication.

## Shared page shell

The owner-approved Enigma foundations article is available at `/learn/enigma/` and its four
localized equivalents. Content lives in
`src/learning/`; `scripts/check-enigma-lesson.mjs` verifies citations, examples,
locale equivalents and published metadata. See
`../docs/website/review/ENIGMA_LESSON_REVIEW.md` for sources, rights, validation
and reproduced simulator fidelity findings. All five article routes are registered
in the sitemap and follow the build's indexing setting.

About, Roadmap and Projects are available at `/about/`, `/roadmap/`, `/projects/`
and their `/pl/`, `/de/`, `/it/` and `/ja/` equivalents. `src/platform.ts` holds their typed English copy,
route registry and equivalent-language links; `src/platform-pl.ts` holds Polish
copy. `src/platform-translations.ts` provides German, Italian and Japanese copy;
build-time checks enforce matching section and block counts and translated actions.
All 25 published pages have five equivalent-language links and sitemap entries.
The article is a first educational reference, not a complete learning path;
browser labs remain planned. New public content and release
information must be updated in all five languages before deployment.

`src/layouts/SiteLayout.astro` owns document metadata, the skip link, and shared
chrome. `SiteHeader.astro` and `SiteFooter.astro` preserve the active locale;
`src/navigation.ts` defines localized home URLs. Shared styling lives in
`src/styles/global.css`; `LandingPage.astro` contains homepage sections only.

The layout accepts a page title, description, equivalent-page language links,
and an x-default URL. Homepage defaults preserve existing behavior. Future
content pages must supply their real translated equivalents rather than link
every lesson's alternates to translated homepages. Pages provide one main
landmark with `id="main"` as the layout's skip-link destination.

The language selector has a no-JavaScript link fallback. Narrow navigation
wraps instead of hiding destinations in a horizontal scrolling strip.

## Cloudflare

The site is deployed as static assets on Cloudflare Workers using Wrangler. CI validates pull requests but never deploys them. Production publication is manual and requires an explicit confirmation plus approval from the protected GitHub `production` environment.

See [Cloudflare deployment instructions](../docs/website/CLOUDFLARE_DEPLOYMENT.md) for account setup and publication steps.
