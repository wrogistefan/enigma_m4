# C01: why I wrote an Enigma simulator

Status: final revision approved by the owner for publication on 2026-12-28.
The earlier hold is superseded. Deployment and live verification are tracked
in [the publication record](003-005-publication.md).
Branch: `content/simulator-origin-story`. Slug: `why-i-built-enigma`.
Full EN/PL/DE/IT/JA drafts: `website/src/articles/review/why-i-built-enigma/`.

## Owner revision, 2026-12-28

The owner requested first-person descriptions of all project work, removal of
the FAQ because this is a personal essay, and a natural reader-facing collection
name instead of the internal Series C label. All five versions now use the
localized equivalent of **Building a simulator · My story**. Work is described
as “I added”, “I corrected” and “I check”; the closing summary is personal too.
Internal C01 identifiers remain only in repository planning records.

The FAQ is removed from prose, table of contents and metadata. No hidden FAQ or
FAQ schema is retained. This is an explicit article-specific owner override of
the default FAQ requirement in the editorial policy/workflow, not an exemption
for the historical or technical articles. The remaining SEO package, sources,
qualifications, localized learning links and five-language parity are retained.

The owner also accepted both biography and rotor articles, including media,
as ready for publication, but explicitly instructed us **not to publish yet**:
finish this personal essay first. `articles/review/status.json` records those
separate decisions. Their reader-facing review notices are removed, while all
15 review routes remain excluded from ordinary builds and the sitemap.

## Scope and authorship

Audience: beginners interested in the simulator's development. Outcome:
distinguish completing a programming exercise from testing compatibility with
a historical device, through the owner's actual project history.

Owner: Łukasz Perek. First-person narration explicitly authorized 2026-12-28.
Editorial drafting and translations: AI-assisted Codex work. The owner supplied
the memories; the drafted prose, conclusions and translations are not approved
quotations. A short reader-facing assistance/source note identifies this.
Owner narrative approval: explicit, 2026-12-28, after the requested revision.
No separate specialist factual or language-review attestation is claimed.
The intended publication date is configured separately from actual deployment.

Target: approximately 700–1,000 Polish main-text words, a personal introduction
rather than a full implementation tutorial. Actual measurements, localized SEO
title/description/OG, keywords, internal links and the explicit FAQ exemption
are exported in `005-seo.json`. Japanese uses character measurements.

## Evidence register

| Claim                                                                                                                  | Evidence / locator                                                                                      | Limits                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| C++ course assignment around 2004–2005, passing grade, simplified model, failed checks, long pause, return with Python | Owner interview, 2026-12-28; source brief `005-series-c-owner-brief.md`; article S1                     | Personal recollection; no original course source code or model identification. Dates remain approximate.                                |
| Current repository starts 2025-12-20                                                                                   | Git history and GitHub commit API; initial commit 016a9c0116c09d05f3167fef38430f033b9bd5ae; article S2  | First recorded commit, not first private experiment or exact Python-learning start.                                                     |
| Early stepping implementation/test 2025-12-21                                                                          | Actual source diff of 4baf986d41398d34aabdf1abcbd2253c0c9fe371; test_forced_double_step; article S3     | Nearby dd08d36 changes docs only. Neither commit proves the owner's exact moment of discovery.                                          |
| Later precise regressions and two defects corrected 2026-12-08                                                         | tests/test_stepping_fidelity.py and docs/engineering/ENIGMA_STEPPING_ANALYSIS.md at 240eb9c; article S4 | Separate from 2025 double-step work. Sampling and independent comparisons are not exhaustive historical equivalence or modern security. |
| Double-step means successive keypresses                                                                                | Named literal regression test and mechanical analysis, S4                                               | Functional explanation only; full mechanics reserved for a future Series B lesson.                                                      |

All repository passages were read locally at their cited revisions; the early
commits were also verified via GitHub API. Those are primary sources about this
software project. Personal testimony is not used as evidence for wartime events.
No historical ciphertext, recovered wiring or cryptanalytic method is added.

## Double-stepping curriculum decision

Proposed standalone Series B article: **The double step: why Enigma is not a
counter**. Explain the pawl mechanism, successive windows, a short educational
diagram and a synthetic observation exercise. Distinguish two successive
keypresses from two increments during one keypress. Do not promise this lesson
is already published or create a broken link to it.

The rotor article keeps its short existing explanation. A later Series C
implementation article can map the independently established mechanical
behaviour to code and regression tests. This separates understanding the machine
from checking an implementation, without repeating the rotor lesson.

## Media and publication

C01 deliberately has no decorative stock photo or invented archival illustration.
Its source links carry the documentary role. The neighbouring biography/rotor
photo revision is in PR #84; its rights record is separate.

The initial five C01 routes were isolated reader previews. Following the owner's
final approval, the publication registry now enables them in normal builds,
homepage selection and sitemap, with the localized language picker and site
indexing policy. The review notice is removed. Actual deployment and verification
are recorded separately in `003-005-publication.md`.

## Verification

- Astro check: 63 files, zero errors/warnings/hints. Prettier passed.
- Production site tests passed: 40 pages, all 15 review routes excluded, existing
  learning/metadata/media checks and both worker tests passed.
- Reader preview: 55 pages; all 15 article routes passed metadata, FAQ source
  export, anchor, language-alternate, media and noindex checks. The initial
  iteration had four FAQ answers; the owner-requested revision removes them.
  Three existing localized learning links remain in every language.
- Existing Chrome via Node WebSocket/CDP: C01 in five locales at 390/1280px,
  ten combinations without horizontal overflow, localized notice and noindex
  present, no iframe. Screenshots/results: `review-005/`. Polish mobile and
  German desktop screenshots visually inspected.
- Expanded biography/rotor photos were separately checked in 20 browser cases;
  results: `review-003-004-media-expanded/`. All selected images decoded.
- Initial Polish main text: 700 space-delimited words before takeaways and supplements;
  English 719, German 667, Italian 722; Japanese has character measurements.

Revision checks also passed: Astro (63 files, zero diagnostics), formatting,
production site tests (40 pages, 15 review routes excluded, two worker tests),
and the 55-page preview with all 15 route checks. C01 has no FAQ headings or
FAQ schema; approved articles have no review notice. Chrome checked all three
articles in five languages at 390/1280px: **30 combinations**, no horizontal
overflow, noindex retained. Evidence: `review-005-revision/`; Polish mobile
story/rotor screenshots visually inspected. Revised main-text measurements:
PL 685 words, EN 736, DE 686, IT 721; Japanese character counts in the export.

No human historical/translation review, native screen-reader audit or production
deployment is claimed. These are local results; remote validation is tracked
with the draft PR.
