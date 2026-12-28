# Articles 003–005 and project support: publication record

Status: published and independently fetched from the live domain on 2026-12-28.
Owner authorization: explicit approval to publish all three articles in all
five supported languages on 2026-12-28. This supersedes the earlier hold while
the personal essay was being revised. The owner also requested homepage entry
points and financial-support information from the supplied GitHub screenshot.
Branch: `content/publish-articles-and-support`.

## Approved content

- Biography: `rejewski-rozycki-zygalski`.
- Rotor article: `enigma-rotors`.
- Personal essay: `why-i-built-enigma`, with natural localized collection names,
  first-person narration and the owner's explicit article-specific FAQ exemption.
- EN/PL/DE/IT/JA have complete text, metadata, sources and media captions.
  Existing evidence and asset rights are retained in the article/media records.
- The owner approved final prose and illustrations. No separate specialist
  historical, translation or native screen-reader attestation is invented.

`articles/review/publication.json` enables normal builds and records the intended
publication date. `status.json` records acceptance. Source configuration does not
by itself establish that the pages are already deployed. The existing stable
URLs are retained; all 15 routes join the sitemap and homepage selections.
Review notices are absent. Existing lessons and articles retain direct entries.
Related-reading links connect the new articles without linking to a future
double-stepping lesson that has not been written.

## Financial support

The homepages have a localized “Support the project” section; every page footer
links to that locale's home support anchor. Destinations:

- `https://github.com/sponsors/wrogistefan`: existing `.github/FUNDING.yml`
  identity; the public sponsorship profile was also read on 2026-12-28.
- `https://ko-fi.com/lukaszperek`: exact owner-supplied screenshot destination.
- `https://buymeacoffee.com/lukaszperek`: exact owner-supplied screenshot destination.

Ko-fi and Buy Me a Coffee automation could not fetch the profiles; no claim is
made that a payment was tested. They remain the owner's supplied destinations.
Both usernames are added to the existing repository funding configuration.
Normal outbound links only: no embedded checkout, remote badges, payment SDK,
tracking request or payment-data collection is added to the site. No tax
deductibility, perks, expenditure allocation or funding totals are promised.

## Delivery and verification

Use the existing Website workflow from reviewed `main`, `confirm_publication=true`,
`allow_search_indexing=true`, `site_url=https://enigma.edu.pl`. Preserve its
production-environment controls. No second deployment provider, DNS change or
new tool is introduced. Store certification and downloadable release facts are
outside this publication and remain unchanged.

The publication PR consolidates draft PRs #83, #84 and #85 so `main` receives
the final accepted content, media and publication changes together. Superseded
draft PRs can be closed after the consolidated PR merges; source branches are
preserved. Validation, deployment identifiers and live evidence are recorded
below only after they have actually completed.

## Candidate verification

- Astro: 65 files, zero errors/warnings/hints. Formatting passed.
- Ordinary production build and site suite: 55 pages, all 15 new article routes,
  five-language navigation/metadata/media checks and both worker tests passed.
- Reader-preview build: 55 pages, all 15 article checks passed with forced
  noindex. Indexed `https://enigma.edu.pl` build also passed the homepage,
  sitemap, canonical/indexing and article checks.
- Existing Chrome, isolated profile: 40 combinations (five homepages and 15
  articles, each at 390/1280px). No horizontal overflow, no review banners,
  correct indexing, no iframe; every homepage had all three article entries
  and three support links. Screenshot/results directory:
  `review-003-005-publication/`.
- Polish desktop homepage and Polish/Japanese narrow support panels visually
  inspected. Existing source/license notices remain with the photographs.
  This is layout verification, not a payment test or accessibility certification.

## Completed publication

- Consolidated [PR #86](https://github.com/wrogistefan/enigma_m4/pull/86)
  merged as `30972aa30fc4924e4c49953edbff3787c3bbeef7`.
- PR CI: **20 successful checks**, no failures or pending checks before merge.
  The publication job was correctly skipped for the PR. Sourcery was skipped
  because the combined article change exceeded its free review-size limit;
  no paid service or replacement tool was introduced.
- Existing [Website deployment 52394776529](https://github.com/wrogistefan/enigma_m4/actions/runs/52394776529)
  completed successfully for that exact merge commit: both validation and
  publication jobs passed. Inputs: `confirm_publication=true`,
  `allow_search_indexing=true`, `site_url=https://enigma.edu.pl`.
- Live evidence: [machine-readable checks](review-003-005-publication/live-checks.json).
  All **55 public pages** returned HTTP 200 with correct locale, canonical,
  five language alternates, indexing and localized footer support link.
- All **15 new article routes** matched their localized SEO and OpenGraph
  exports, retained source anchors and omitted review banners. The personal
  essay has no FAQ headings or schema; the other two retain their sourced FAQ.
- All five homepages contained the three new article entries and all three
  financial-support destinations. No payment iframe was introduced.
- Sitemap: HTTP 200, exactly 55 unique canonical URLs. Robots: HTTP 200,
  crawling allowed and canonical sitemap advertised.
- All **34 discovered local assets** returned HTTP 200, including styles,
  scripts, fonts and images. Deployed original files for the Rejewski portrait,
  rotor VI, alphabet rings and M4 windows matched their four registered SHA-256
  hashes.

The report verifies deployed availability and metadata, not search-engine
inclusion, a payment transaction or exhaustive historical accuracy. Draft PRs
#83–85 are superseded by the consolidated publication; source branches are
preserved. The website change does not establish Microsoft Store certification
or availability.

## Public entry points

- [Polish home and all articles](https://enigma.edu.pl/pl/#articles).
- [Biographies](https://enigma.edu.pl/pl/learn/rejewski-rozycki-zygalski/).
- [Rotors](https://enigma.edu.pl/pl/learn/enigma-rotors/).
- [Why I wrote an Enigma simulator](https://enigma.edu.pl/pl/learn/why-i-built-enigma/).
- [Project support](https://enigma.edu.pl/pl/#support).

Equivalent home/article/support routes are live in EN/DE/IT/JA, with reciprocal
language selectors preserving the article. English remains at `/`.
