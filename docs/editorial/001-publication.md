# Historical Article 001: Publication Record

Published and independently fetched from the live domain on 2026-12-10.

- Owner authorization: explicit approval of text, illustrations and navigation,
  followed by authorization to publish after the required SEO preparation.
- Implementation: [PR #70](https://github.com/wrogistefan/enigma_m4/pull/70),
  merged as `f25ce28cf4fade28ebe0146e3d682eb89aaafd6e`.
- PR validation: 20 successful checks, two skipped optional checks; no failed
  or pending checks before merge.
- Deployment: existing [Website run 48584101484](https://github.com/wrogistefan/enigma_m4/actions/runs/48584101484),
  successful validation and publication jobs, exact implementation commit above.
- Inputs: `confirm_publication=true`, `allow_search_indexing=true`,
  `site_url=https://enigma.edu.pl`. No preview flag, new deployment service or
  DNS configuration changes were introduced.

## Live Verification

[Machine-readable report](review-001/live-publication-checks.json).

- All 30 routes returned HTTP 200: home, About, Roadmap, Projects, foundations
  lesson and historical article in EN/PL/DE/IT/JA.
- Every page had the expected language, canonical URL, five language alternates,
  indexing permission and primary educational navigation.
- All five article pages matched their SEO title, meta description and OpenGraph
  title/description, contained four FAQ entries and implemented internal links,
  and omitted the candidate review banner.
- All 20 distinct image/stylesheet resources discovered in these pages returned
  HTTP 200. Five article photographs had nonempty alternative text and visible
  source/license links in every language.
- Downloaded originals for all five selected photographs matched their registered
  SHA-256 hashes, verifying the deployed copies against the media inventory.
- Sitemap returned HTTP 200 with 30 unique canonical URLs, including every
  article language. Robots.txt returned HTTP 200, allowed crawling and advertised
  the canonical sitemap.
- A first request immediately after deployment returned 404 during propagation;
  a repeat completed all checks successfully. No infrastructure changes were
  needed. The report records the successful verification timestamp.

Successful HTTP and metadata checks establish publication and crawlability;
they do not guarantee search-engine inclusion or rankings. Local keyboard,
layout, scaling and no-JavaScript evidence is retained in the article record.
Editorial approval and the limits of separate specialist attestations remain
recorded honestly there.

## Public Entry Points

- [Polish home](https://enigma.edu.pl/pl/)
- [Polish article](https://enigma.edu.pl/pl/learn/was-enigma-really-broken/)
- [English article](https://enigma.edu.pl/learn/was-enigma-really-broken/)
- [German article](https://enigma.edu.pl/de/learn/was-enigma-really-broken/)
- [Italian article](https://enigma.edu.pl/it/learn/was-enigma-really-broken/)
- [Japanese article](https://enigma.edu.pl/ja/learn/was-enigma-really-broken/)

Future articles must deliver the localized SEO/FAQ package defined in AGENTS.md,
the editorial policy and the reusable workflow. This requirement is versioned,
not dependent on conversation memory.
