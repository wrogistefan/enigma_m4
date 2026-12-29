# Lesson 008: why rotors are not a counter

Current delivery: owner approved publication on 2026-12-29. Follow the
[release record](006-008-publication.md); the candidate notes below are retained
as review history and do not supersede that approval or deployment evidence.

Branch: `content/double-stepping-lesson`, based on `content/initial-state-lesson`
(PR #92). Parent #49, roadmap #43. One task: the third practice lesson.
Date: 2026-12-29. Status: review candidate; no approval or publication of this
third lesson. The owner accepted lesson 007 and authorized this next task.
Earlier approval does not authorize publication of this new candidate.

Authoring/translation: AI-assisted project draft. Human technical/historical
and EN/PL/DE/IT/JA language reviewers: pending. No specialist endorsement claimed.

## Scope and learning design

Audience: beginners who completed initial-state practice; no programming.
Target duration: roughly ten minutes, not a measured learner-pilot result.
Target size: 600–850 whitespace-delimited tokens in spaced languages. Source
body before bibliography, excluding HTML tags but including table/answer text:
EN 777, PL 723, DE 745, IT 787; JA 2,120 non-whitespace characters, not a word count.

Outcome: predict successive rotor states, explain middle-rotor motion on two
successive keypresses, and distinguish this from two advances on one keypress.
The main trial uses operator-order I–II–III, rings AAA, start ADU, input AAA.
The transfer changes only the start to AEV, where both turnover conditions are
true. The rubric requires both resulting states, pre-movement decisions and
at-most-once advancement, rather than memorizing the BFX endpoint.

The lesson follows predict → run/inspect → explain → transfer → onward reading.
It uses the existing desktop simulator or semantic trace tables with two native
answer disclosures. No interactive browser simulator, learner account or saved
progress is claimed. Inputs are synthetic and never persisted. No cryptanalysis
or modern scheme hardness assessment is included.

## Sources and claim register

| Claim | Actual consulted evidence / locator | Limits / review |
| --- | --- | --- |
| Historical pawl-mechanism context | Alan M. Turing, *Turing's Treatise on Enigma*, chapter 1, original pp. 3–4, “Turnovers, Ringstellung, Window position, Rod position”; 1999 transcription, https://cryptocellar.org/turing/turchap1.pdf; accessed 2026-12-29 | Narrow functional mechanism context, not ciphertext evidence; independent human review pending |
| Model uses right III turnover V, middle II turnover E | Public pinned `src/enigma/data/rotors.py`, commit `f3a46941e0f3ac8ef285f98408b7fac778e29f30` | Explicitly selected rotor types; no blanket claim across machines |
| Decide from pre-movement state, middle uses OR, each advances at most once | Same commit `src/enigma/core/machine.py`, `EnigmaMachine.step`; `tests/test_stepping_fidelity.py::test_all_pawl_trigger_combinations` | Project functional implementation, no new engine code |
| ADU → ADV → AEW → BFX; output EQI for AAA | Same commit `test_successive_keypress_double_step`; existing service reproduced locally | Three continuous processed letters, not three fresh-state calls |
| Three independent A calls each end at ADV | Existing `process_message` service, separate calls | Contrasts project operation semantics, not historical transmission procedure |
| AEV → BFW → BFX, middle once when both triggers hold | Existing service; simultaneous-trigger regression above | Transfer case is not BGW; decisions all precede movement |
| AAA and XYZ yield the same stepping states | Existing service traces compared with the same configuration | Equal count of A–Z letters; no claim that ciphertext is identical |

Synthetic machine-readable evidence: `review-008-double-stepping/vectors.json`.
No protected image, quotation, historical ciphertext or archival drawing is
reproduced. Tables are original records of functional software observations.
No simulator core, API/CLI, data-format, desktop or security behavior changes.

## Implementation and SEO

Reuse the shared `PracticeLesson.astro` composition introduced in #92. Add only
the new lesson wrapper, five Markdown texts, complete metadata/SEO package and
preview-route entry. Earlier lesson source text, metadata and routes remain.
No new dependency, backend, remote execution, storage, tracker or media embed.

`website/src/learning/double-stepping/metadata.json` is the versioned EN/PL/DE/IT/JA
package: SEO title, description, slug, keywords, internal-link suggestions,
three sourced visible FAQs, explicit OpenGraph title and description. Metadata
and FAQ values render directly. No FAQ schema or ranking promise. Internal links
lead to the prior preview lesson, existing rotor article and project page.

Candidate URLs: `/learn/practice/double-stepping/` and equivalents prefixed
with `/pl/`, `/de/`, `/it/`, `/ja/`. The language selector preserves the lesson.
Existing published URLs, sitemap and homepage discovery are unchanged.

## Preview and publication boundary

From `website`:

```powershell
$env:PUBLIC_LESSON_PREVIEW = 'true'
npm.cmd run build
node scripts/check-double-stepping-lesson.mjs --preview
npm.cmd run preview -- --host 127.0.0.1 --port 4324
```

Reuse the existing preview if port 4324 is already served.
Polish reader view: `http://127.0.0.1:4324/pl/learn/practice/double-stepping/`.
Clear the flag for ordinary production checks:
`Remove-Item Env:PUBLIC_LESSON_PREVIEW -ErrorAction SilentlyContinue`.

Normal builds exclude all 15 practice routes and retain the 55 published pages.
Explicit local preview adds 15 routes and forces noindex/nofollow even with
production indexing enabled. Drafts remain outside published sitemap and
homepage discovery. CI checks the new lesson alongside both prior previews;
existing manual publication controls are unchanged. A future publication change
requires owner approval, coordinated navigation/sitemap updates and live checks.

## Verification

- Main continuous trial, independent calls, AAA/XYZ state comparison and
  simultaneous-trigger transfer outputs reproduced with existing service.
- Existing stepping/configuration/service subset: 175 tests passed, cache off.
- Astro: 77 files, zero errors, warnings or hints.
- Ordinary 55-page suite: existing lessons/articles, three practice exclusion
  checks and both Worker tests passed.
- Prettier passed. Indexed enigma.edu.pl build passed existing site and new
  draft-exclusion checks, with 55 published pages.
- Indexed explicit preview built 70 pages; all three lesson checkers passed
  localized metadata, alternates, source/heading anchors, exact trial states,
  internal links, visible FAQs and native answer structure. All 15 practice
  routes remained noindex/nofollow and outside published sitemap/home discovery.
- Existing Chrome: 45 combinations covering all three lessons, five locales at
  320/390/1280 px, no horizontal overflow with page JavaScript disabled; both
  native answers opened by keyboard. Polish and Japanese third-lesson mobile
  screenshots were inspected. Evidence: `review-008-double-stepping/`.
- These are functional/layout checks, not a screen-reader audit, independent
  language endorsement or learner pilot. No production publication performed.
- Existing Website validation [run 52419343643](https://github.com/wrogistefan/enigma_m4/actions/runs/52419343643)
  succeeded for source commit `0e20341055d0cb398c7319b04f94d2e4749bde7a`.
  Dispatched on this branch with `confirm_publication=false`: validation passed
  and production publication was skipped. This subsequent evidence commit only
  changes documentation. Review candidate: draft PR #93, based on #92.
- Roadmap issue #43 now distinguishes the owner-accepted first two previews
  from this pending third preview and retains the unchanged published baseline.

## Remaining work

Owner review of this concrete candidate and human source/language verification
before publication. Learner pilot and actual timing remain outstanding. Three
lesson candidates do not complete #49 or deliver browser activity #50, local
progress or learner pilot #51. Do not mark the complete learning journey shipped.
