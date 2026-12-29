# Enigma development roadmap

Updated: 2026-12-29. Owner-approved direction: continue the website roadmap and
**publish Enigma M4 1.2.0 through Store, GitHub and PyPI**, preserving EXE distribution.

The owner reopened Store delivery after the desktop-2fa publication work and
supplied a Partner Center product-identity screenshot. The active
[1.2.0 Store release roadmap](desktop/MSIX_RELEASE_1_2_0.md) supersedes earlier
Store deferrals below. The Store listing, GitHub source release and PyPI 1.2.0
are now public and verified. Store-delivered installation remains unverified. The owner confirmed exact
EXE 1.2.0 acceptance, and the gated desktop workflow published those same bytes. The five-language website announcement is
published and verified (70 live pages and 30 browser views); see the [publication evidence](desktop/review/RELEASE_1_2_0.md).
The owner clarified that the tool set and handoff follow desktop-2fa, with
manual Partner Center upload/publication by the owner and no Store API
integration. See the [submission handoff](desktop/STORE_SUBMISSION_1_2_0.md).

Enigma is becoming an educational platform for cryptography, cybersecurity,
authentication, networks, Linux, operating systems, computer history, and open
source. M3/M4 remains its first substantial educational module.

The [strategy review](enigma-strategy-review.md) supplies the broader vision.
This roadmap is the delivery priority when earlier implementation plans differ.
Repository documentation and GitHub communication use English; intentional
product and learning translations remain supported.

The owner approved publication of the first five-language Enigma foundations
article on 2026-12-08. It covers history, signal flow, settings and double-stepping.
The owner authorized a focused core fidelity patch after reviewing
[the stepping analysis](engineering/ENIGMA_STEPPING_ANALYSIS.md). Source corrections
and regression tests are merged after the full patch CI passed. Release 1.1.2
is tracked in [#64](https://github.com/wrogistefan/enigma_m4/issues/64) and is now
published on PyPI and as a Windows EXE after full CI and owner-reported testing
of the exact tagged installer. The website update covers all five languages;
its deployment result is recorded in the release tracker.

## Current delivery snapshot (2026-12-29)

This snapshot supersedes the older implementation notes and indicative dates
below; those notes remain as delivery history, not the current queue.

| Stream | Actual state | Evidence / next action |
| --- | --- | --- |
| Website | Published: 70 pages in EN/PL/DE/IT/JA, foundations, five articles, three practice lessons, platform pages and support links | [Latest publication](editorial/006-008-publication.md); PR #94; deployment 52422887817 |
| Windows EXE / PyPI | Accepted EXE 1.2.0 and Python presentation patch 1.2.1 published | Desktop run 52633789872; PyPI run 52634001138; exact public hashes and clean wheel installation checked |
| Store / MSIX 1.2.0 | Public listing verified | Accepted kit `dist/store-release-1.2.0-b333f49`; Store-delivered installation/update remain unverified |
| Content model (#45) | Partial: typed text and published-route registry exist; contract candidate #89 checked but not merged/integrated | Finish the catalog integration and remaining acceptance checks on its own branch |
| Platform pages (#46) | About, Roadmap and Projects published in five languages; roadmap facts updated for current materials and public release channels | Native accessibility and Store-delivered lifecycle checks remain separate |
| First journey (#49–#51) | Foundations and three predict/observe/explain/transfer lessons published | Browser activity, progress integration and learner pilot remain outstanding; do not call reading lessons a delivered browser lab |
| Homepage (#52) | Reading selection, ordered practice, clear actions, learning navigation and financial support published | Broader platform redesign remains partial, dependent on a complete journey |
| Publication package (#53) | Foundation publication complete; first complete journey remains outstanding | Keep the combined issue open until its remaining acceptance criteria are met |
| Broader curriculum (#54–#58) | Planned; accounts/remote labs conditional | No empty subjects, new backend or infrastructure |

Owner instruction (2026-12-28): **one task, one small branch**. Every website
change intended for publication requires explicit owner approval of its concrete
candidate. Local work, commits, draft PRs and validation may proceed; do not
dispatch production publication while waiting for that approval. Existing
publication approvals cover their delivered candidates, not future changes.

Next order: (1) finish #45 metadata integration; (2) #50 bounded browser
experiment; (3) #51 journey integration and learner pilot, satisfying the
remaining #49/#53 acceptance criteria. The initial three-lesson content and
public-roadmap correction are published. Prepare each independently reviewable
slice on its own branch.
Store certification does not block this work. After owner-confirmed Store
availability, verify the listing and prepare a separate five-language release
update for approval; do not advertise a live Store release prematurely.

Owner-approved website publication (2026-12-29): three practice lessons in five
languages plus reading/navigation cleanup are published. The
[publication record](editorial/006-008-publication.md) records successful
deployment and live checks of all 70 pages, 35 resources and lesson navigation.
The browser experiment, progress integration and learner pilot remain planned.

## GitHub delivery tracker

On 2026-12-10, the first historical-series article, “Was Enigma Really Broken?”,
was published in EN/PL/DE/IT/JA with licensed illustrations, a sourced FAQ and
localized SEO metadata. The home page now prioritizes articles and the existing
foundations lesson. [Publication evidence](editorial/001-publication.md) records
the successful workflow and live checks. Every future article must include the
SEO/FAQ package specified by the editorial policy and article workflow.

The active roadmap is tracked in [#43](https://github.com/wrogistefan/enigma_m4/issues/43).
All tasks include scope, dependencies, acceptance criteria, and delivery constraints.
Issues remain open until their delivery criteria are met; local implementation
is not equivalent to merged or published work.

| Package | GitHub issue |
| --- | --- |
| W01.1 | [#44 ? Extract the localized site shell and reusable styles](https://github.com/wrogistefan/enigma_m4/issues/44) |
| W01.2 | [#45 ? Define learning content schemas and published-route registry](https://github.com/wrogistefan/enigma_m4/issues/45) |
| W01.3 | [#46 ? Add substantive About, Roadmap and Projects pages](https://github.com/wrogistefan/enigma_m4/issues/46) |
| D01.1 | [#47 ? Finalize the readable Windows GUI patch](https://github.com/wrogistefan/enigma_m4/issues/47) |
| D01.2 | [#48 ? Build and publish the Windows GUI EXE patch](https://github.com/wrogistefan/enigma_m4/issues/48) |
| W02.1 | [#49 ? Write the first five-language learning path and transfer tasks](https://github.com/wrogistefan/enigma_m4/issues/49) |
| W02.2 | [#50 ? Prototype and implement a bounded browser experiment](https://github.com/wrogistefan/enigma_m4/issues/50) |
| W02.3 | [#51 ? Connect the learning journey, local progress and learner pilot](https://github.com/wrogistefan/enigma_m4/issues/51) |
| W03.1 | [#52 ? Redesign Home around the available educational platform](https://github.com/wrogistefan/enigma_m4/issues/52) |
| W01.P | [#53 ? Publish and verify the website foundation and first journey](https://github.com/wrogistefan/enigma_m4/issues/53) |
| W04.1 | [#54 ? Deliver a second subject and independent project](https://github.com/wrogistefan/enigma_m4/issues/54) |
| W04.2 | [#55 ? Add glossary, proportionate search and editorial workflow](https://github.com/wrogistefan/enigma_m4/issues/55) |
| W05.1 | [#56 ? Prepare classroom scenarios and offline teaching resources](https://github.com/wrogistefan/enigma_m4/issues/56) |
| W05.2 | [#57 ? Expand reviewed paths and improve evidence-based retention](https://github.com/wrogistefan/enigma_m4/issues/57) |
| W05.C | [#58 ? Evaluate accounts, groups and remote labs only after proven need](https://github.com/wrogistefan/enigma_m4/issues/58) |

Current delivery: W01.1 / #44, shared localized shell and styles. Implementation
is on a focused website branch; default and custom-origin checks are required.
Local W01.1 checks passed: Astro, Prettier, default/custom-origin site checks,
and two Worker tests. Chrome viewport checks covered all five locales at
320/390/1280 px with no horizontal overflow after fixing the narrow-body floor
and long headings. Polish mobile and German desktop screenshots were inspected.
This does not constitute a full accessibility audit or a production publication.

Visible W01 progress: About, Roadmap and Projects pages are implemented in EN/PL/DE/IT/JA,
with fifteen section routes, locale-preserving navigation, page-specific alternates and
published sitemap entries. Twenty pages pass generated-site checks. The route
registry portion of #45 is implemented; the full learning metadata model remains
outstanding. #44/#46 are not closed by local implementation alone.

Publication update (2026-12-08): PR #59 was merged at
`cc9156b265fa136c5601ae37605aecfda13405b4`. The existing Website workflow
[run 48109450219](https://github.com/wrogistefan/enigma_m4/actions/runs/48109450219)
completed validation and production publication successfully. Browser verification
confirmed HTTP 200, canonical URLs and indexing on all 11 public pages, plus the
matching sitemap and robots at enigma.edu.pl. A plain automated HTTP client was
blocked with 403; browser access and browser fetch checks succeeded.

Windows GUI was approved on 2026-12-08. Screenshots and the candidate release
checklist are in [the GUI review](desktop/review/GUI_UPDATE_1_1_1.md).
Version 1.1.1 shipped the approved GUI; 1.1.2 adds historical stepping corrections
is retained as historical evidence; Store/EXE now offer 1.2.0 and Python 1.2.1
corrects the PyPI presentation. The earlier Textual
click-test synchronization issue was corrected and Windows/Python 3.11 passed.

## Decisions and completed work

- The first Windows release is delivered: [v1.1.0](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.0)
  provides the EXE installer, checksum, and provenance. Do not reopen first-release
  feasibility work as a prerequisite for ongoing development.
- Legacy desktop roadmap #15 and first-download task #22 were closed as completed.
- Research PR #31 was closed without merging; Store task #21 was closed as not
  planned in the current delivery scope. Store issues are being handled separately
  by the owner. This does not claim Store certification or distribution is complete.
- Continue distributing desktop updates as Inno Setup EXE installers through the
  existing build/release workflows. As of 2026-12-20, MSIX is an additional active
  delivery stream under the linked 1.2.0 release roadmap.
- The owner confirms Cloudflare/domain automation is connected. Publish the site
  through the **existing Website workflow**; do not create a second deployment
  mechanism or make DNS migration a separate development milestone.
- Keep production `site_url` set to `https://enigma.edu.pl` in that workflow.
  Preserve its checks and production controls; verify the deployed result after
  publication rather than inferring it from a successful local build.

## Delivery order

| Order | Work package | Outcome | Complexity |
| --- | --- | --- | --- |
| 1 | W01: website foundation and navigation | A scalable, localized platform shell | Medium |
| Alongside W01 | D01: Windows GUI patch | Small, readable EXE update without engine changes | Small–medium |
| 2 | W02: first complete learning journey | Useful learning before installation or registration | Large |
| 3 | W03: platform homepage and project presentation | Enigma identity extends beyond M3/M4 | Medium |
| 4 | W04: second subject and reusable content system | Demonstrated value beyond historical cryptography | Large |
| Later | W05: retention, educator resources, broader catalog | Sustainable, repeatable learning | Large |

Work packages should use focused branches/PRs. Separate website changes from the
desktop patch release so neither blocks the other's validation or publication.
Indicative timing assumes one primary engineer and periodic editorial review;
reduce lesson count rather than remove validation.

## W01 — website foundation (next, approximately 1–2 weeks)

Goal: turn the single landing page into a maintainable platform structure.
Impact: navigation and content can grow without duplicating whole pages.

Recommended implementation order:

1. Extract the document layout, localized header/footer, shared visual tokens,
   and reusable cards from `LandingPage.astro`, preserving current routes.
2. Introduce page-level translation keys and locale-aware links. Brand links and
   navigation preserve the selected language. Avoid selector clipping.
3. Add substantive About and Roadmap pages plus Learn and Projects entry pages.
   Projects initially contains M3/M4; Learn contains the actual first learning
   unit when ready. Do not publish empty subject/category pages.
4. Define the lesson/path/project model: stable ID, locale, title, outcome,
   duration, level, prerequisites, steps, assessment, next step, sources,
   author/reviewer, update date, publication status, and relationships.
5. Generate sitemap entries from published routes as routes expand. Check
   canonical/alternate links, internal destinations, and missing translations.
6. Publish the validated website through the existing workflow and verify the
   live pages, metadata, assets, and locale paths.

Acceptance:

- Existing `/`, `/pl/`, `/it/`, `/de/`, `/ja/` remain compatible.
- Published navigation has real destinations and keyboard/mobile support.
- Long translated labels, zoom, focus, contrast, and reflow are checked.
- Astro, formatting, generated-site checks, and Worker tests pass.
- Indexed custom-origin checks use `https://enigma.edu.pl`; previews retain
  their intended indexing settings.
- No separate hosting infrastructure, account system, or server API is introduced.

## D01 — small Windows GUI EXE update (parallel, approximately 2–5 working days)

Target: **v1.1.1**. The owner approved the corrected GUI and release preparation
on 2026-12-08. Package metadata is bumped; exact-installer validation remains required.
The GUI update shipped in v1.1.1 and is retained in v1.1.2. These changes are included in the downloadable
EXE. Owner-reported clean-machine and upgrade tests passed; the exact candidate
was published by desktop release workflow run 48117172922 on 2026-12-08.

Scope already implemented locally:

- [x] Remove Advanced settings and hidden configuration state.
- [x] Expose rings, plugboard, grouping, and trace controls from startup.
- [x] Show the Greek rotor selector and label only for M4.
- [x] Put labels above full-width fields; shrink decorative header artwork.
- [x] Use two-column actions for longer translations.
- [x] Add translated control geometry tests and isolate test preferences.
- [x] Update usage/design documentation.

Completed release sequence for 1.1.1 (retain for future patches):

1. Review the GUI on native Windows: keyboard, expanded selectors, scrolling,
   light/dark themes, translated text, and scaling. Record what was actually tested.
2. Prepare patch-version metadata and release notes; preserve core/API/CLI behavior,
   installer identity, per-user updates, languages, and preference compatibility.
3. Open a focused desktop PR and pass existing required checks.
4. After merge, tag the patch version and build its EXE with the existing Windows
   installer workflow. Check upgrade from 1.1.0, installed M3/M4 behavior,
   resources, version metadata, checksum, provenance, and uninstall.
5. Validate the exact candidate artifact on supported Windows; publish it through
   the existing desktop release workflow, then update website links and screenshots
   to match the published version.

Acceptance: EN/PL/DE/IT/JA, M3/M4, light/dark, narrow/wide windows, and
100/125/150/200% scale. Selected text fits; all configuration is accessible;
reference results remain unchanged. Preserve current signing disclosure—this
patch does not introduce signing purchases, MSIX, auto-update services, or Store submission.

Recorded local baseline: 230 Python tests passed; the desktop/localization/package
subset passed 98 tests at each of 125/150/200% scale. Ruff and mypy passed.
These are local results, not native accessibility certification or a published patch.

## W02 — first complete learning journey (approximately weeks 2–6)

Goal: learners achieve a meaningful result inside the website, without an account.
Impact: the project becomes an educational experience instead of a download page.

Order:

1. Build the first EN/PL/DE/IT/JA path around repeated input, initial state, and rotor
   stepping. Use explicit goals, prerequisites, predictions, and explanations.
2. Implement a bounded browser experiment. Time-box the choice between reusing
   Python in a browser runtime and a reference-tested web model; measure startup
   cost and document maintenance trade-offs. Do not introduce a processing API
   merely to avoid this decision.
3. Complete predict → experiment → explain → transfer task → next step.
   A changed-condition task must test understanding rather than repeated clicks.
4. Add local progress with reset and an honest device-specific storage explanation.
   Do not automatically persist entered simulator messages.
5. Test first-use tasks with learners, improve obstacles, and publish through
   the existing workflow.

Acceptance: a 5–10-minute first experience works on mobile and keyboard; reference
vectors and input semantics agree with the existing simulator; simulation has an
equivalent textual explanation. Lesson content remains readable without JavaScript.
No registration wall, remote lab, or unimplemented capability is advertised.

## W03 — platform homepage and project pages (approximately weeks 4–8)

Goal: communicate Enigma's wider identity using real available content.
Impact: visitors understand both the educational offer and how to start.

Order: lead with a learning outcome → make the working lesson the main action →
show available paths with time/level → feature M3/M4 as a module → explain the
platform and contribution options → maintain clear desktop download guidance.

Keep the current visual strengths—paper, ink, teal—while adding readable diagrams
and experimental panels. Preserve M3/M4 artwork within its project context.
Future subjects belong on the roadmap until they have meaningful content.

Acceptance: visitors identify a first step and its result; localization preserves
context; mobile/zoom/keyboard checks pass; release links describe the actual shipped
EXE. Validate performance with measurements before making speed claims.

## W04 — second subject and reusable curriculum (approximately months 2–3)

Goal: demonstrate that Enigma teaches more than its historical simulator.
Impact: repeat visits and connections between concepts.

Choose authentication or DNS/HTTP using learner evidence. Deliver a second
coherent path, a reusable lesson/lab template, glossary links, and a small final
project with clear acceptance criteria. Introduce search when enough material
exists to justify it. Add a content-review and correction process.

Acceptance: learners transfer a concept to a new task; published materials have
sources and review dates; content maintenance stays manageable. Review modern
security claims against current primary documentation during authoring.

## W05 — broader platform (approximately months 3–12)

Expand toward cryptography, authentication, networking, Linux, operating systems,
and security fundamentals through 2–4 complete paths rather than many empty
categories. Integrate computer history and open-source contribution tasks.

Prioritize teacher-ready 45/90-minute scenarios, offline resources, independently
built projects, retrieval questions, and useful next steps. Add more curriculum
languages only with review capacity; preserve existing product translations.

Accounts, synchronized progress, groups, and remote execution remain conditional
on demonstrated need. Remote labs require separate threat analysis, isolation,
egress/resource/cost limits, cleanup, and operational ownership. They are not
prerequisites for a strong educational website.

## Verification and release policy

- Keep Astro and the existing Website workflow/Cloudflare automation.
- Keep EXE packaging and existing desktop workflows; follow the 1.2.0 release
  roadmap for the additional Store/MSIX channel.
- Preserve core/API/CLI contracts, right-to-left order, zero-based rings, and
  fresh initial state for independent message processing.
- Use synthetic examples; never put messages, credentials, or answers in logs/URLs.
- Version future export/progress formats and plan migrations before changes.
- Distinguish implemented locally, validated, merged, and published.

Current website baseline: Astro and Prettier passed; default and indexed
enigma.edu.pl builds passed the 70-page site/lesson/navigation checks and two
Worker tests. Production workflow 52422887817 succeeded; all 70 live pages,
sitemap/robots, 35 local resources and 20 live browser views were verified.
Earlier W01 notes above describe historical baselines, not outstanding work.

## Success measures

Primary: learners complete a unit and solve a changed-condition task. Supporting
evidence: time to first experiment, observed first-task completion, voluntary
feedback, teacher reuse, independent projects, review backlog, and operating cost.
Do not equate views, account counts, scroll completion, or streaks with learning.
