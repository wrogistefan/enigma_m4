# Lesson 007: reproduce the initial state

Current delivery: owner approved publication on 2026-12-29. Follow the
[release record](006-008-publication.md); the candidate notes below are retained
as review history and do not supersede that approval or deployment evidence.

Branch: `content/initial-state-lesson`, based on `content/repeated-letter-lesson`
(PR #91). Parent #49, roadmap #43. One task: the second practice lesson.
Date: 2026-12-29. Status: review candidate; no deployment or owner approval of
this second lesson. The owner accepted the first lesson and authorized this next
task. PR #91's website and Python checks passed; its production job was skipped.

Authoring/translation: AI-assisted project draft. Human technical/historical
reviewer and EN/PL/DE/IT/JA language reviewers: pending; no specialist endorsement
invented. Owner approval of lesson 006 is not treated as approval of lesson 007.

## Scope and learning design

Audience: beginners who completed the repeated-letter lesson; no programming.
Estimated duration: ten minutes, not learner-pilot measurement.
Target: approximately 600–850 whitespace-delimited tokens in spaced languages;
Japanese uses a separate character measure. The lesson distinguishes initial
and final positions and requires reproducing the complete starting configuration.
Measured source body before bibliography, excluding HTML tags but including
table and answer text: EN 768, PL 715, DE 776, IT 755 whitespace-delimited tokens;
JA 2,355 non-whitespace characters, not a comparable word count.

Sequence: predict original/final/one-step-shifted start → run or inspect three
recovery trials → explain paired per-key states → transfer to an AAB starting
configuration → existing foundations reading. Two native answer disclosures
keep the lesson usable without page JavaScript. No browser simulator is claimed.
All example inputs are synthetic. No message storage or progress is introduced.

The desktop application starts each independent operation afresh and reports
final positions separately, without changing its initial-position field.
Therefore the lesson explicitly avoids asking learners to press Reset or copy
the final positions into that field. Starting from the final state is a
deliberately configured comparison, not something the app silently does.
The task rubric requires the start, unchanged settings and matching state
sequence, rather than merely recognizing HELLOWORLD.

## Evidence and claim register

| Claim | Consulted source / locator | Limits / review |
| --- | --- | --- |
| Reciprocal letter mapping at the same position | Alan M. Turing, *Turing's Treatise on Enigma*, chapter 1, original p. 2; 1999 transcription, https://cryptocellar.org/turing/turchap1.pdf; accessed 2026-12-29 | Narrow functional principle; no attack methods; human confirmation pending |
| Independent operations use configured initial positions | Pinned public commit `f3a46941e0f3ac8ef285f98408b7fac778e29f30`, `src/enigma/service.py`, `process_message` | Project behavior, not a reconstruction of historical transmission procedure |
| GUI reports final positions without overwriting start field | Same commit, `src/enigma/desktop/app.py`, `_process_message`, `_build_config` | Source inspection; this slice does not perform native Windows GUI review |
| HELLOWORLD → ILBDAAMTAZ, final windows AAK, recovery from AAA | Existing service locally reproduced; all ten post-step positions match between encryption and recovery | Only stated model/settings; does not establish all historical fidelity or security |
| Recovery from AAK gives BRAFMCNIPN; AAB gives OBCIWCNHTY | Same service, explicit right-to-left starts K,A,A and B,A,A | Deliberate one-variable comparisons |
| Transfer: AAB produces PCDUKQQDPF; matching start recovers HELLOWORLD; AAA gives LRJRVFWUUQ | Same service and explicit unchanged full configuration | Reproduce this operation's beginning, not always AAA |
| Full configuration includes types/order/rings/reflector/plugs/model | Same commit, `src/enigma/config.py`, `MachineConfig` | No key search or hardness assessment |

Trial evidence: `review-007-initial-state/vectors.json`, including all ten
forward/recovery state pairs. No core, configuration, desktop, API or CLI edits.

## Implementation and compatibility

The existing first-lesson page composition is extracted into
`PracticeLesson.astro`; the first lesson retains its wrapper, route, text,
metadata and preview gate. The second lesson has its own wrapper, Markdown and
metadata. Shared composition avoids duplicating the layout and native answers.
Both lessons are checked because this is a shared-renderer change.

The stable candidate slug is `initial-state` under `/learn/practice/` in EN,
with localized `/pl/`, `/de/`, `/it/`, `/ja/` equivalents. No existing public URL
changes. No data formats, learner preferences or progress migration needed.
No new dependency, remote API, media, tracking, execution service or storage.
Original semantic tables show software observations, not archival illustrations.

The complete five-language SEO package is source
`website/src/learning/initial-state/metadata.json`: title, description, slug,
keywords, localized internal-link suggestions, three sourced FAQs and explicit
OpenGraph title/description. These fields render in the page; FAQ answers are
visible and cite source anchors. No FAQ schema/rich-result or ranking promise.
Internal links reference the first preview lesson and existing foundations and
project pages. No nonexistent third lesson is advertised as available.

## Preview and publication boundary

From `website`:

```powershell
$env:PUBLIC_LESSON_PREVIEW = 'true'
npm.cmd run build
node scripts/check-repeated-lesson.mjs --preview
node scripts/check-initial-state-lesson.mjs --preview
npm.cmd run preview -- --host 127.0.0.1 --port 4324
```

Reuse the existing preview if port 4324 is already served.
Polish reader view: `http://127.0.0.1:4324/pl/learn/practice/initial-state/`.
Language selectors preserve the current lesson. Clear the flag before ordinary
production checks using `Remove-Item Env:PUBLIC_LESSON_PREVIEW -ErrorAction
SilentlyContinue`.

Ordinary builds retain 55 published pages and exclude all ten practice routes.
Explicit local preview adds ten routes, forces noindex/nofollow and keeps the
published sitemap and homepage discovery unchanged. Review notices remain.
CI validates both lesson previews in its existing validation job; production
deployment controls are unchanged. No deployment dispatched.

## Verification

- All displayed recovery outputs, complete matching post-step states and the
  changed-start transfer were reproduced with the existing service.
- Existing service/configuration subset: 40 tests passed, with cache disabled
  to avoid the known local pytest-cache directory permission warning.
- Astro: 74 files checked, zero errors, warnings or hints.
- Ordinary 55-page suite: existing lessons/articles, both practice exclusions
  and both Worker tests passed.
- Prettier passed. Indexed enigma.edu.pl build passed existing site checks and
  both five-language practice-route exclusion checks (55 pages).
- Explicit preview with indexing enabled built 65 pages. Both lesson checkers
  passed metadata, translated routes, source/heading anchors, table values,
  internal links, visible FAQs and native answer structure. All ten practice
  routes remained noindex/nofollow and outside published sitemap/home discovery.
- Existing Chrome: 30 combinations covering both lessons, all five locales at
  320/390/1280 px, no horizontal overflow with page JavaScript disabled, both
  native answers opened by keyboard. Polish and Japanese second-lesson mobile
  trace screenshots inspected. Evidence: `review-007-initial-state/`.
- This does not constitute a native screen-reader audit, independent language
  endorsement or learner pilot. No production publication was performed.
- Existing Website validation [run 52417245032](https://github.com/wrogistefan/enigma_m4/actions/runs/52417245032)
  passed remotely for source commit `dc453372fdd18a7ffbce64b9c975e019cca5720c`.
  It was dispatched from this branch with `confirm_publication=false`:
  validation succeeded and the production job was skipped. This later evidence
  update changes documentation only. Review candidate: draft PR #92, based on #91.

## Remaining work

Owner review of this concrete candidate; human source/technical and language
review before publishing. Actual learner pilot and timing are outstanding.
This slice does not complete #49, browser work #50 or local progress/pilot #51.
Publication still needs a separate approved change with coordinated navigation,
sitemap dates and deployed checks through the existing Website workflow.
