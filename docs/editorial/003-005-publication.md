# Articles 003–005 and project support: publication record

Status: approved release candidate; deployment and live verification pending.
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
