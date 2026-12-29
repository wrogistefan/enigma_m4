# Homepage reading-selection action

Current delivery: included in the owner-approved 2026-12-29
[lesson publication](../editorial/006-008-publication.md). Earlier candidate
notes below are retained as history; consult that record for deployment status.

Status: candidate for owner review, not published. Date: 2026-12-29.
Branch: `website/home-reading-list-action`. Refs #43 and #52.

The secondary hero action previously opened only the first historical article.
It now opens the complete existing `#reading` selection, using the existing
localized label for all articles and lessons in EN/PL/DE/IT/JA. Individual
article actions retain their direct destinations. No new routes or curriculum
content are introduced. A `tabindex="-1"` on the existing destination lets
native anchor navigation transfer keyboard focus without adding a tab stop.

Owner review: open `http://127.0.0.1:4324/pl/` using the existing local preview;
the hero now says “Wszystkie artykuły i lekcje”. Equivalent labels exist in all
five languages. This local preview is not a public deployment.

Verification: Astro checked 65 files with zero diagnostics; component formatting
passed. The existing assertion expecting the old single-article hero link was
updated to the requested reading-selection destination; all generated-site,
lesson, article and two Worker checks then passed against the 55-page build.
Existing Chrome checked all five homepages at 390 and 1280 px: six reading
entries, no horizontal overflow, Enter activation reaches `#reading`, transfers
focus to the destination and scrolls it into view after the existing smooth
scroll completes. The Polish mobile screenshot was visually inspected.
Ignored local evidence: `build/home-reading-action-review/`.

No deployment was dispatched. Explicit owner approval is required before
publishing this candidate through the existing Website workflow.
