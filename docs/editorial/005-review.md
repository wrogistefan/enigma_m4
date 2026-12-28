# C01: why I wrote an Enigma simulator

Status: first-person draft for owner review, not approved or published.
Branch: `content/simulator-origin-story`. Slug: `why-i-built-enigma`.
Full EN/PL/DE/IT/JA drafts: `website/src/articles/review/why-i-built-enigma/`.

## Scope and authorship

Audience: beginners interested in the simulator's development. Outcome:
distinguish completing a programming exercise from testing compatibility with
a historical device, through the owner's actual project history.

Owner: Łukasz Perek. First-person narration explicitly authorized 2026-12-28.
Editorial drafting and translations: AI-assisted Codex work. The owner supplied
the memories; the drafted prose, conclusions and translations are not approved
quotations. A short reader-facing assistance/source note identifies this.
Owner narrative approval: pending. Human factual and language review: pending
for all five languages. No publication date or reviewer is invented.

Target: approximately 700–1,000 Polish main-text words, a personal introduction
rather than a full implementation tutorial. Actual measurements, localized SEO
title/description/OG, keywords, internal links and four sourced FAQ answers per
language are exported in `005-seo.json`. Japanese uses character measurements.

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

All five C01 routes use the existing reader-preview flag, localized notice,
noindex and language picker. They are excluded from normal builds, sitemap and
navigation. No deployment, merge or publication is authorized by this draft.

## Verification

- Astro check: 63 files, zero errors/warnings/hints. Prettier passed.
- Production site tests passed: 40 pages, all 15 review routes excluded, existing
  learning/metadata/media checks and both worker tests passed.
- Reader preview: 55 pages; all 15 article routes passed metadata, FAQ source
  export, anchor, language-alternate, media and noindex checks. C01 has four
  sourced FAQ answers and three existing localized learning links per language.
- Existing Chrome via Node WebSocket/CDP: C01 in five locales at 390/1280px,
  ten combinations without horizontal overflow, localized notice and noindex
  present, no iframe. Screenshots/results: `review-005/`. Polish mobile and
  German desktop screenshots visually inspected.
- Expanded biography/rotor photos were separately checked in 20 browser cases;
  results: `review-003-004-media-expanded/`. All selected images decoded.
- Polish main text: 700 space-delimited words before takeaways and supplements;
  English 719, German 667, Italian 722; Japanese has character measurements.

No human historical/translation review, native screen-reader audit or production
deployment is claimed. These are local results; remote validation is tracked
with the draft PR.
