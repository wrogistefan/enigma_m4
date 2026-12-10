# Historical Series 001: Was Enigma Really Broken?

Status: **published and live-verified on 2026-12-10**.
This starts the historical series and does not replace the existing Enigma
foundations lesson. Branch: `content/was-enigma-really-broken`.

## Editorial Record

- Audience: educated general readers with no cryptographic prerequisites.
- Learning outcome: distinguish reconstructing a machine, recovering keys and
  sustaining timely access to specific communications networks.
- Target: 2,500–3,500 words for the English narrative, excluding takeaways,
  bibliography, illustration briefs and workflow. Localized versions retain
  the same complete narrative and evidence; word segmentation differs by language.
- Draft prepared with AI assistance; no human authorship credit is invented.
- Research and drafting date: 2026-12-10.
- Responsible editorial approval: project owner, in the project conversation,
  2026-12-10. Separate specialist historical and native-language reviewer
  attestations are not recorded; do not infer them from owner approval.
- Owner text acceptance: **approved in the project conversation, 2026-12-10**.
- Illustrated preview acceptance: **approved in the project conversation, 2026-12-10**.
- Home-page discovery and navigation revision: **approved in the project conversation, 2026-12-10**.
- Image selection: five photographs and an original HTML/CSS timeline embedded;
  item-level license records are retained in the [media register](001-media.md).
- Publication and deployed verification: **completed** through the existing
  Website workflow; see [the publication record](001-publication.md).
- Owner publication authorization: **explicitly granted after SEO preparation,
  2026-12-10**. The requested SEO package and sourced FAQ are in all five languages;
  see [the package export](001-seo.md).

Article sources are `website/src/articles/{en,pl,de,it,ja}.md`. Localized
illustration briefs and the nine-step workflow are in `appendix-<locale>.md`.
Bibliographic metadata is shared in `bibliography.ts` with translated explanatory
notes. The permanent operational standard is
[the article workflow](../enigma-article-workflow.md), implementing
[the editorial policy](../enigma-editorial-policy.md).

## Evidence Register

Identifiers match the bibliography rendered in every language. Research below
records passages inspected during AI-assisted preparation, not independent human
verification. No unconsulted specialist book is represented as a checked source.

| Claim / section                                                      | Source / locator inspected                          | Limits / review focus                                                                                           | Human verification |
| -------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------ |
| Machine reconstruction differs from daily key recovery; sections 1–2 | P1, part II, pp. 554–556; P2, chapter I, pp. 4–6    | Do not collapse network keys and message settings                                                               | Pending            |
| Initial Polish breakthrough at the turn of 1932–1933                 | P1 introduction; publisher DOI metadata             | Retrospective participant account                                                                               | Pending            |
| Permutations, repeated message key and French assistance             | P1, part I and start of part II; I1, pp. 206–207    | Intelligence material was evidence, not a universal solution                                                    | Pending            |
| Różycki's clock method and limited scope                             | P1, p. 558; A2, p. 72; I2                           | A2 identifies the right-hand rotor; P1 names the method without detailing it                                    | Pending            |
| Zygalski sheets and data/preparation needs                           | P1, pp. 556–558, fig. 5                             | Do not imply sheets worked without suitable intercepts                                                          | Pending            |
| Bomba and later British bombe differ                                 | P1, pp. 557–558; I3, bombe explanation              | Do not reproduce an unsupported naming story                                                                    | Pending            |
| 1938 procedures and rotor pool change                                | P1, pp. 556, 559                                    | Five selectable rotors did not mean five installed rotors                                                       | Pending            |
| July 1939 transfer and later Polish work in France                   | P1, p. 559; I2, Zygalski; I4; I1, pp. 207–208       | P1 uses 25 July; I2 uses 25–26 July; article uses month-level date                                              | Pending            |
| Turing, Welchman, Keen; cribs and checking candidates                | I3; I1, pp. 210–211; P2, pp. 3, 42–43               | British bombe is not a universal plaintext printer                                                              | Pending            |
| Organisational work and delays                                       | P2, pp. 28–30, 50–53                                | Keep mathematical and operational success distinct                                                              | Pending            |
| Naval procedures, Banburismus and captures                           | P2, chapters I–III, IX; pp. 28–35                   | Dolphin is not a synonym for all naval traffic                                                                  | Pending            |
| Shark changes on 1 February 1942; fourth rotor stationary            | P2, pp. 4, 36–37; I5, operation and TRITON sections | No claim that every Enigma user switched simultaneously                                                         | Pending            |
| Wiring known but routine key recovery lost                           | P2, pp. 36–37                                       | Knowledge of mechanism does not imply access                                                                    | Pending            |
| Blackout exceptions and December recovery                            | P2, pp. 36, 43–46; I6, Shark paragraph              | Traffic dates versus recovery dates; do not turn retrospective November counts into November operational access | Pending            |
| U-559 recovery on 30 October 1942                                    | I7, EDM 476, tabled 30 October 2017; P2, pp. 43–51  | I7 is later commemorative evidence; P2 supplies cryptanalytic role, not exact boarding date                     | Pending            |
| Weather-book change 10 March 1943; 90/112 key days                   | P2, pp. 48–50                                       | Key days, not messages; some solutions were delayed                                                             | Pending            |
| Later machine capacity and changed methods                           | P2, pp. 53–54, 60–61                                | Avoid claiming uninterrupted access to every key                                                                | Pending            |
| Colossus targeted Lorenz rather than Enigma                          | I1, pp. 211–213                                     | Separate different cipher families                                                                              | Pending            |

## Source Assessment and Disagreements

- P1: publisher scan of the 17-page 1980 paper and relevant page images were
  inspected. It is both primary testimony and an academic publication; the
  bibliography explicitly avoids double-counting it as independent corroboration.
- P2: Alexander's participant history, archival reference HW 25/1, was read in
  a page-by-page transcription (background and relevant parts of chapters III–VI).
  The bibliography also links its facsimile. A human reviewer should compare
  critical passages with the archival scan, especially chronology. The transcription
  was accessed over HTTP after HTTPS failed; it is not an authoritative edition.
- A2: Grajek's HistoCrypt 2020 paper was read for the clock method (p. 72)
  and Banburismus (p. 74); psychological interpretations elsewhere in the paper
  are not adopted. It supplies separate academic support for the rotor claim.
- I3's opening claim about Polish work in the 1920s conflicts with P1. Use the
  1932–1933 participant chronology. The museum's mechanical explanation is useful
  without adopting its erroneous opening date.
- I1's introductory technical explanation includes simplifications or errors;
  the article does not use it to establish stepping or no-self-encryption.
- B1, a government monograph, was consulted for components and the distinction
  between theoretical configurations and practical searches, not exact stepping.
  No large key-space number or quantified war-shortening estimate is asserted.
- P2's retrospective traffic periods and I6's 13 December operational milestone
  are presented with their differing scope. “Blackout” is qualified; isolated
  successes are acknowledged without reproducing questionable precise dates.
- Bibliography identifies I7 by its actual motion number, **476**, not the website's
  record identifier **50941**. Its claims about lives saved are not adopted.
- Searches were discovery aids. Wikipedia, blogs, forums, social posts and
  AI-generated material were not used as historical sources.

## Image Register

Five selected photographs illustrate the cryptologists, a three-rotor Enigma,
M4, a modern sheet demonstration and a bombe reconstruction. An original HTML/CSS
timeline illustrates changing access to Shark traffic. Captions, alternative
text and timeline labels are complete in EN/PL/DE/IT/JA. The original selection
briefs remain as reusable licensing guidance. See the [media register](001-media.md)
for individual sources, licenses, uncertainty and delivery changes.

## Approval and Publication Record

- The project owner accepted the text, illustrations and five-language navigation
  in the project conversation, then requested the shared-credit clarification.
- The owner explicitly authorized publication after SEO preparation. The complete
  localized package and FAQ were added before deployment. This records the
  owner's editorial decision without inventing separate specialist attestations.
- Selected media have item-level license records, visible credits and delivery
  notices. Five source-file hashes were verified again from the deployed site.
- The approved publication change includes all five article routes in navigation
  and sitemap. All 20 applicable PR checks succeeded; two optional checks skipped.
- The existing Website deployment succeeded and live checks passed. The
  [publication record](001-publication.md) links the exact commit, workflow and
  verification report. The source assessment above retains its stated limits.

## Executed Technical Validation

### SEO and Publication Candidate

The article-specific publication manifest includes all five routes in ordinary
builds, navigation and sitemap. Review notices and forced candidate noindex are
removed for this approved article; production indexing follows the deployment
setting. SEO titles and descriptions have automated 60/160-character limits.
OpenGraph title/description, stable slug, keywords and implemented internal links
are recorded per language. The visible FAQ has four sourced answers per language.
The narrative remains 2,554 words, excluding FAQ and other supplements.

`npm.cmd run check` passed for 51 files with zero errors, warnings or hints.
The ordinary 30-route `npm.cmd run test:site` passed, including metadata, FAQ,
internal-anchor, translation and media checks. These are technical results;
owner approval is recorded separately from specialist-review attestations.
Indexed custom-origin checks also passed. Chrome checked the five localized
FAQs at 320, 390 and 1280 pixels, including keyboard expansion, 200% root text
size, actual head metadata and five no-JavaScript runs: 20 checks, no script
errors. An initial German 320-pixel scaling failure was traced to an existing
long subtitle and fixed with targeted wrapping before the successful run.
See [the SEO browser report](review-001/seo-browser-checks.json).

### Shared-Credit Clarification

On 2026-12-10, the owner requested an explicit statement of the shared Polish,
French and British achievement. A prominent paragraph at the end of the
introduction now identifies Polish cryptologists, French intelligence and later
British team work at Bletchley Park in all five languages. It cites the existing
P1, pp. 549–559, and I1, pp. 206–211; it does not allocate national percentages or
claim that the listed participants exhaust all contributions.

The institutional account in [GCHQ's 2014 speech](https://www.gchq.gov.uk/news/director-gchq-commemorates-crucial-pre-war-enigma-information-sharing-meeting-poland)
was also inspected for the cooperation theme, particularly the paragraphs on
French-supplied documents, Polish mathematical work and subsequent collaboration.
Its conflicting meeting dates are not adopted. This supplementary research
does not replace the article's cited primary and institutional sources.

The earlier word, paragraph and citation counts below describe previous
revisions. The clarification adds one paragraph and two source links per locale.
`npm.cmd run test:site` passed for the revised 30-route preview; the English
narrative is now 2,554 words and each locale retains the same 62 citation links.

### Illustrated Revision

- `npm.cmd run check`: 47 Astro files, **0 errors, 0 warnings, 0 hints**.
- `npm.cmd run lint`: passed.
- `npm.cmd run test:site`: passed with 30 preview routes. Checks verify all five
  original photograph hashes, required license metadata, local image delivery,
  nonempty alternative text, five illustration blocks and five photographs in
  each language. The English narrative remains **2,532 words**.
- Installed Chrome, headless: all five articles checked at 320, 390 and 1280 CSS
  pixels; all 75 image instances decoded successfully, with no document overflow.
  At 390 pixels, 200% root text size with dark preference and reduced motion also
  caused no document overflow. No page-script errors occurred.
- All five articles also checked without JavaScript: photographs and all four
  timeline entries remained visible. These checks do not replace native assistive
  technology review.
- Polish machine-pair screenshots visually inspected:
  [mobile](review-001/illustrated-pl-390.png) and
  [desktop](review-001/illustrated-pl-1280.png).
  [Browser report](review-001/illustrated-browser-checks.json).
- The rendered portrait, sheet demonstration, bombe reconstruction and timeline
  were also visually inspected in the Polish desktop layout.
- Ordinary-build publication gate passed (25 routes); the final illustrated
  preview was rebuilt and verified with 30 routes, all non-indexed.

### Earlier Text Preview

- English narrative: **2,532 words** by the article check, including section
  headings, excluding takeaways, bibliography and supplements.
- All five narratives contain nine main subsections, 29 prose paragraphs and
  the same ordered set of 60 citation links. This structural check is not proof
  of translation quality or historical accuracy.
- `npm.cmd run check`: 45 Astro files, **0 errors, 0 warnings, 0 hints**.
- `npm.cmd run lint`: passed across the website.
- `npm.cmd run test:site`: passed with the complete 30-page editorial preview,
  including existing lesson checks, new article checks and both Worker tests.
- Ordinary build: 25 pages; article routes and home-page links absent. The
  publication-gate check passed.
- Indexed custom-origin build (`https://enigma.edu.pl`): metadata checks passed;
  candidate articles still forced `noindex, nofollow` and excluded from sitemap.
- Final local preview: custom-origin metadata, all pages non-indexed, 30 routes.
- Installed Chrome, headless: all 30 pages checked at 320, 390 and 1280 CSS px
  (**90 route/viewport checks**), without horizontal document overflow.
- For each article language: keyboard skip link, bibliography anchor, picker
  navigation to all five languages, 200% root text size without document overflow,
  and visible content with dark preference/reduced motion were checked. The site
  retains its existing appearance; this is not a new theme implementation.
- With JavaScript disabled: all five articles, source navigation and fallback
  language links worked. No page-script errors occurred in the browser run.
- Screenshots visually inspected: English desktop/mobile, Polish mobile, German
  desktop, Italian desktop and Japanese mobile. The report and two representative
  captures are in [review-001](review-001/browser-checks.json),
  [Polish mobile](review-001/article-pl-mobile.png) and
  [German desktop](review-001/article-de-desktop.png).
- `git diff --check` and UTF-8/trailing-whitespace checks passed for the new text.

These are local technical checks. They do not constitute human historical or
native-language approval, screen-reader/accessibility certification, image rights
clearance, or deployed verification. No simulator/Python behaviour changed, so
the Python suite was not run for this content-only website task.

Preview home: `http://127.0.0.1:4322/`.
Polish article: `http://127.0.0.1:4322/pl/learn/was-enigma-really-broken/`.
Port 4321 was already occupied; that existing service was left running.
