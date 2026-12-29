# Lesson 006: repeated letters and machine state

Current delivery: owner approved publication on 2026-12-29. Follow the
[release record](006-008-publication.md); the candidate notes below are retained
as review history and do not supersede that approval or deployment evidence.

Branch: `content/repeated-letter-lesson`. Parent: #49, roadmap #43.
Status: review candidate; no owner publication approval and no deployment.
Date: 2026-12-29. Authoring/translation: AI-assisted project draft.
Independent human technical/historical reviewer: pending.
Language reviewers EN/PL/DE/IT/JA: pending. No specialist endorsement claimed.

## Scope and learning design

Audience: beginners who can identify keyboard, lamps and rotors; no programming.
Estimated duration: eight minutes, not learner-pilot measurement.
Target size: roughly 600–850 whitespace-delimited tokens for the main lesson
in spaced languages. Source-Markdown counts before the bibliography, including
table and answer text, excluding HTML tags: EN 750, PL 698, DE 731, IT 737;
JA 2,155 non-whitespace characters (not a comparable word count).
Outcome: explain why an input letter alone does not determine the result and
distinguish continuous processing from independent operations starting afresh.

The lesson follows predict → run/inspect → explain → changed-condition task →
next reading. The current desktop simulator is optional: the complete synthetic
trace and native answer disclosures support reading without installation or
page JavaScript. No browser simulator is claimed. The transfer task changes
only starting windows from AAA to AAB, with explicit opposite API/UI order.
Its rubric requires a post-movement state explanation, not a guessed letter.

The final W in DZGOW is not inferable from the five displayed trace rows; the
answer explicitly distinguishes that additional computation from the first
letter prediction. Repeated output remains possible, illustrated by a 30-A
run. This lesson does not teach cryptanalysis or assess modern cipher hardness.

## Evidence and claim register

| Claim | Actual source / locator | Limits / human review |
| --- | --- | --- |
| Rotor movement precedes the electrical result | Alan M. Turing, *Turing's Treatise on Enigma*, chapter 1, original p. 1; 1999 transcription, https://cryptocellar.org/turing/turchap1.pdf; consulted 2026-12-29 | One narrow mechanical principle only; human confirmation pending |
| Each independent project operation starts afresh | `src/enigma/service.py`, `process_message`; pinned public commit `f3a46941e0f3ac8ef285f98408b7fac778e29f30` | Project behavior, not an assertion about historical message procedures |
| Default M3 AAAAA → BDZGO and per-key states | `tests/test_service.py` baseline vector; service locally reproduced | Only explicitly stated configuration; all five trace rows recorded |
| Five independent single-A operations each yield B | Five separate `process_message(MachineConfig(), "A")` calls | Not a continuous stream; recorded as independent outputs |
| Starting at displayed AAB yields DZGOW | `MachineConfig(positions=("B", "A", "A"))`, input AAAAA | Right-to-left project settings; first output D explained by shared post-step state AAC |
| Changing state does not guarantee distinct output letters | Thirty synthetic A inputs, B at output positions 1 and 13 | Observation about this example, no security claim |
| Desktop fields are right-to-left, comma-separated, rings zero-based | Pinned `docs/USER_MANUAL.md`, `src/enigma/config.py`, `src/enigma/desktop/app.py` | Table explicitly uses left-to-right windows |

Machine-readable trial evidence: `review-006-repeated-letters/vectors.json`.
All inputs are synthetic; no settings, messages or preferences from the owner
were read. No core, configuration, desktop, API or CLI source changes.

## SEO, FAQ and internal links

The complete five-language package is the versioned source
`website/src/learning/repeated-letters/metadata.json`: SEO title, description,
slug, keywords, internal-link suggestions, three sourced FAQ entries, OpenGraph
title and description. The component applies these fields; the FAQ is visible
after the bibliography, not hidden structured data. Each answer links to its
source anchor. No FAQ rich-result eligibility or search ranking is promised.

Candidate routes: `/learn/practice/repeated-letters/` and equivalents under
`/pl/`, `/de/`, `/it/`, `/ja/`. Existing localized foundations, rotors and project
routes are linked; no not-yet-written second lesson is linked. Actual prior
articles remain unchanged. No additional photos, third-party imagery, music,
video, remote embeds, analytics, storage or dependencies. The trace is an
original semantic table of generated results, not an archival illustration.

## Preview and publication boundary

From `website` in PowerShell:

```powershell
$env:PUBLIC_LESSON_PREVIEW = 'true'
npm.cmd run build
node scripts/check-repeated-lesson.mjs --preview
npm.cmd run preview -- --host 127.0.0.1 --port 4324
```

If the existing preview already serves port 4324, keep it and only rebuild.
Polish reader preview:
`http://127.0.0.1:4324/pl/learn/practice/repeated-letters/`.
Language selectors preserve the lesson. Clear the flag for production checks:
`Remove-Item Env:PUBLIC_LESSON_PREVIEW -ErrorAction SilentlyContinue`.

Ordinary builds contain no lesson routes. Explicit preview builds add all five
routes, force noindex/nofollow even in indexed builds, and leave the published
sitemap/homepage unchanged. A localized review notice remains on every lesson.
CI checks production exclusion and a separate preview build. No broad preview
flag is enabled for production. A future publication change needs concrete
owner approval, closed reviews, coordinated five-language navigation/sitemap
updates and deployed verification through the existing workflow.

## Verification

- Baseline, independent calls, shifted-state and longer-run outputs reproduced
  using the existing Python service; all assertions passed.
- Existing configuration/service subset: 40 tests passed; pytest emitted a
  cache-directory permission warning, with no test failures.
- Astro: 70 files, zero errors, warnings or hints. Formatting passed; two
  Japanese emphasis spans were corrected after inspecting the rendered view.
- Ordinary site build/suite: 55 pages, existing lesson/article checks and both
  Worker tests passed; the new check confirmed all five draft routes absent.
- Indexed enigma.edu.pl build: existing site checks and draft exclusion passed.
- Explicit preview with indexing enabled: 60 pages; all five lesson routes
  remain noindex/nofollow and outside the 55-route published sitemap and home
  discovery. Metadata, five-language alternates, source anchors, table values,
  internal links, FAQs and two native answer disclosures passed checks.
- Existing Chrome: 15 combinations (EN/PL/DE/IT/JA at 320/390/1280 px), no
  horizontal overflow with page JavaScript disabled; both answers opened from
  the keyboard. Polish and Japanese mobile trace screenshots were inspected.
  Browser and vector evidence: `review-006-repeated-letters/`.
- These are functional/layout checks, not a screen-reader audit, independent
  historical/translation endorsement or learner pilot. No production deployed.

## Remaining work

- Owner reads the concrete lesson preview and requests revisions or approves it.
- Human technical/source and five-language editorial verification before publication.
- Learner pilot and actual timing remain outstanding; this is one lesson,
  not completion of #49 or the whole first learning journey.
- Browser simulation (#50) and local progress/pilot integration (#51) stay separate.
