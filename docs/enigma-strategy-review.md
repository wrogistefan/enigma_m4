# Enigma: strategy review and delivery plan

Date: 2026-12-08. Status: approved by the project owner. Implementation begins with desktop usability and an English project roadmap. Approval does not mean planned features are implemented or published.

Owner priority update (2026-12-20): Store/MSIX preparation is active again for
Enigma M4 1.2.0, using the desktop-2fa delivery experience. Follow the
[Store release roadmap](desktop/MSIX_RELEASE_1_2_0.md). This supersedes the earlier
Store deferral below; it does not establish certification or publication.

Owner priority update (2026-12-08): website development is the primary delivery
stream; a small Windows GUI patch continues as an EXE release. Existing Website
workflow and connected Cloudflare automation handle publication. The first
Windows-release roadmap is closed. Store research PR #31 and task #21 are closed;
MSIX is deferred while the owner resolves Store issues separately. The current
[development roadmap](ROADMAP.md) supersedes earlier delivery ordering and domain
setup assumptions in this historical audit. No new hosting setup is required.

## 1. Strategic recommendation

Enigma should become an open laboratory for understanding systems and security. Learners predict an outcome, perform an experiment, explain the result, and build something independently. Enigma M3/M4 becomes the first substantial module and a demonstration of engineering quality.

**Brand promise: Understand the system. Test it in practice.**

The ambition is to become one of Central Europe's strongest educational cybersecurity platforms over several years. This is a direction, not a claim about current market standing. The differentiator should be clear experiments, reviewed Polish and English teaching, reproducible projects, and teacher-ready materials. Course counts, language counts, and decorative dashboards are poor substitutes.

Immediate decisions:

1. Separate the Enigma platform brand from the M3/M4 module. Preserve package names, commands, and APIs.
2. Fix desktop usability before a broad redesign. Remove Advanced settings; expose all configuration from startup.
3. Keep Astro; add interaction where learning benefits.
4. Deliver one excellent journey before launching six parallel subjects.
5. Prepare `enigma.edu.pl` as the canonical domain. Purchase does not establish that DNS, HTTPS, redirects, or hosting are configured.
6. Make the first meaningful lesson available without registration or installation.
7. Keep repository documentation, comments, plans, and GitHub communication in English. Preserve intentional localized interfaces and teaching materials.

## 2. Scope and evidence

The audit inspected Astro sources, five website translations, Cloudflare and CI configuration, PySide6 and Textual sources, the processing service, documentation, and tests. Saved light/dark desktop screenshots were visually inspected.

It did not include live production, DNS, Search Console, analytics, website browser rendering, Lighthouse, screen readers, or learner interviews. Findings reflect source inspection, screenshots, and the owner's translated-GUI report. Targets below are proposals, not measured results. Implementation verification is recorded separately in the roadmap and delivery report.

| Area | Evidence | Finding |
| --- | --- | --- |
| Website | `website/src/components/LandingPage.astro` | One landing composition, section anchors, outbound project links |
| Content | `website/src/content.ts`, `website/src/pages/` | English at `/`; PL/IT/DE/JA on prefixed routes |
| SEO/hosting | `website/astro.config.mjs`, `website/public/sitemap.xml`, `website/src/pages/robots.txt.ts`, `website/wrangler.jsonc`, `website/worker.mjs` | Static assets, indexing switch, manual map, crawler diagnostics |
| Website checks | `website/scripts/check-site.mjs`, `website/scripts/check-worker.mjs`, `.github/workflows/website.yml` | Output checks and separate publication |
| Desktop | `src/enigma/desktop/app.py`, `src/enigma/desktop/i18n.py`, catalogs | Five languages, responsive layouts; initially hidden settings |
| Screenshots | `docs/screenshots/enigma-desktop-m3-light.png`, `docs/screenshots/enigma-desktop-m4-dark.png` | Narrow selectors, oversized header, uneven space |
| Interaction reference | `src/enigma/ui/app.py` | Explicit, regular configuration rows |
| Shared logic | `src/enigma/config.py`, `src/enigma/service.py`, `src/enigma/core/` | UI-independent configuration and fresh-machine processing |
| Documentation | README, user manual, roadmap, desktop brief | Simulator identity; inconsistent desktop availability statements |

The separate `.deploy-sitemap-logs` working copy is outside this work and is not a second source of truth.

Implementation update (2026-12-08): the original audit below describes the
pre-change baseline. The website now links to the verified public v1.1.0
release, and `website/src/pages/sitemap.xml.ts` replaces the manual public
sitemap. See the roadmap for current implementation and validation status.

## 3. Phase I: audit

### Information architecture

The current structure is header → introduction → M3/M4 comparison → learning benefits → installation options → footer. Navigation points to `#machine`, `#learn`, `#get-started`, and GitHub. Manuals and roadmap live in the repository.

This works as a product landing page. Learn describes possibilities rather than offering lessons, prerequisite maps, or outcomes.

| Journey | Strength | Friction |
| --- | --- | --- |
| Beginner → website → GitHub | Clear historical entry | No immediate experiment; development literacy assumed |
| Developer → installation → API | Simple command and manual | No first project or next challenge |
| Terminal user → optional extra → Textual | Keyboard-first workflow | Installation/environment prerequisites |
| Windows visitor → desktop card | Desktop visible | Website says forthcoming; README/manual direct users to releases |
| Teacher → documentation | Open code/offline operation | No timed lesson plan or assessment guidance |

Adding landing sections will produce a long catalog without relationships. Typed translation dictionaries suit the present page; lessons need individual documents, schemas, identifiers, prerequisites, and links. Distinguish topics, paths, lessons, labs, simulations, projects, and resources.

Design complete journeys for “understand something” and “build something” before expanding menus.

### Website UX and hierarchy

Strengths: semantic sections, one H1, restrained palette, consistent illustrations, clear actions, responsive grids, skip link, focus styling, reduced-motion handling. Archival styling gives character without a heavy shell.

Problems:

- Primary action opens GitHub rather than learning.
- Static illustrations cannot provide discovery. Do not promise browser interaction before implementation.
- Visitors choose a technology before a learning goal.
- No explanation, challenge, progress, or next lesson follows success.
- Brand links return localized visitors to English `/`.
- The language selector's 112px maximum creates clipping risk; switching depends on JavaScript.
- Horizontally scrolling mobile navigation can conceal options.
- Activity statements are weaker than outcomes: “Explain why repeated letters produce different results” is more useful than “Watch rotors move.”

There is no conversion evidence. In research, ask learners to identify their first action and expected result within 30 seconds; observe completion rather than infer understanding from clicks.

### Desktop: first implementation priority

Screenshots confirm very narrow selectors beside wide text fields. The light view has a mostly empty settings panel and a low-positioned Advanced settings toggle; the expanded dark view has large gaps.

Original `ExpandingFieldsGrow` does not ensure equally wide controls with different size policies. Settings/message panels use a 1:2 stretch ratio; the original wordmark occupies 320×116 DIP. Long labels and translated actions compete for width.

Likely causes are interacting size policies, form wrapping, action widths, and panel allocation. Measure rather than assume a single breakpoint explains everything. Original thresholds: 1120 DIP for single-column and 760 DIP for compact preferences.

Existing narrow-window/language/scaling tests do not prove selected text fits inside each control.

Required behavior:

- Remove the Advanced settings button, state, and hidden panel.
- Expose every setting from startup; allow vertical scrolling instead of compression.
- Show the Greek rotor selector and label only for M4 (updated after owner review). M4 has a stationary Greek rotor, not a fourth moving rotor.
- Put labels above expanding fields; account for text metrics, padding, and selector arrows.
- Reduce decorative header space and unnecessary gaps.
- Keep input, output, final positions, status, and actions distinct. Encryption/decryption share one operation.
- Always expose grouping/trace switches; show the lengthy trace result on request.
- Preserve actionable validation, stale-result clearing, right-to-left order, zero-based rings, and fresh starting positions.

Take explicit configuration, regular rows, readable boundaries, full-width fields, and keyboard access from Textual. Do not copy fixed English label widths or change technology.

```text
Enigma M3/M4                          Language | Appearance
Machine settings                     Message
Model                                [input................]
[full-width selector.............]   [Process] [Copy]
Moving rotors                        [Clear]   [Reset]
[full-width field................]   Output
Reflector / Greek rotor              [result...............]
Positions / Rings / Plugboard        Final positions
[remaining fields................]   Status / requested trace
[ ] Group output   [ ] Show trace
```

This is a functional arrangement, not a pixel specification. Narrow windows stack the same sections.

Acceptance: EN/PL/DE/IT/JA; M3/M4; light/dark; 100/125/150/200% scaling; 640×400, 900×700, 1240×800 DIP; reflow boundaries. Labels, values, popup choices, and actions remain legible. Check keyboard, focus, and screen-reader names on Windows. Offscreen tests complement native review.

Owner approval supersedes the older brief's progressive-disclosure decision. Update brief, manual, and toggle-dependent tests.

### Educational value

Existing strengths: configuration changes produce observable results; reciprocal processing demonstrates recovery; stepping exposes state; API enables independent investigations; reference vectors support reproducibility; offline operation benefits classrooms.

Missing: objectives, prerequisites, predictions, graduated hints, feedback, and transfer tasks. Correct ciphertext does not demonstrate understanding. The service trace shows letters and positions before/after stepping, not the entire signal path through every component.

Turn the warning against modern Enigma use into lessons about threat models, integrity, authentication, and keys. Do not imply rotor encryption directly models a modern protocol.

| First path: From Enigma to trust online | Experiment | Evidence of understanding |
| --- | --- | --- |
| Repeated input | Repeated letters in M3 | Explain differing outputs |
| Initial state | Recover with matching/altered positions | Identify recovery conditions |
| Stepping | Inspect stepping and later double-stepping | Explain limits of a counter analogy |
| Threat model | Identify protection assumptions | Distinguish algorithm, secret configuration, procedure |
| Integrity | Separate modification-detection demo | Explain what confidentiality does not establish |
| Authentication | Simplified login scenario | Distinguish identity, permissions, channel protection |

The final three units require new content/interactions. State every simplification explicitly.

### Technical review

| Area | Current assessment | Recommendation |
| --- | --- | --- |
| Frontend | Static Astro/TypeScript, little JS | Keep; add targeted interactions |
| Maintenance | Shell, sections, global CSS combined | Extract layouts/navigation/cards/lesson templates as routes grow |
| Content | Typed landing dictionaries | Per-unit schemas and relationships |
| Python | Configuration/processing independent of UI | Preserve contracts and dependency isolation |
| Localization | Five languages and placeholder checks | Separate UI from curriculum translations |
| Verification | Lint, Astro, output, Worker checks | Add links, content graph, accessibility, browser journeys |
| Coverage | Full requirement for included Python sources; desktop excluded | Do not imply complete GUI coverage or security |
| Hosting | Static assets/narrow diagnostic Worker | Catalog/local progress do not require backend |

#### SEO and domain

Metadata, canonicals, language alternatives, x-default, robots, and sitemap exist. Validation builds default to noindex; production can enable indexing. Live state is unverified.

The manual map lists five workers.dev addresses. Tests require five entries in order and source/output equality. `PUBLIC_SITE_URL` alone does not rewrite it.

Migration order:

1. Inventory controlled hosts, URLs, DNS, HTTPS, redirects.
2. Select proposed canonical `https://enigma.edu.pl`; preserve locale paths.
3. Align build/workflow, canonical/OG, robots, and map.
4. Edit sitemap source, never `website/dist/sitemap.xml`. The original source
   was `website/public/sitemap.xml`; implementation now generates it through
   `website/src/pages/sitemap.xml.ts`.
5. Permanently redirect corresponding old paths where controlled; avoid chains/all-to-home redirects.
6. Verify HTTP and indexing before/after publication; keep previews non-indexable.
7. Verify Search Console and submit map; indexing is not guaranteed.

For growth, generate maps from published content with meaningful update dates. Replace fixed route counts with catalog checks. Add sharing images, authorship, review dates, and truthful structured metadata. Do not mark empty categories as courses.

#### Performance and accessibility

Static HTML, system fonts, SVG, lazy lower images, and minimal script are promising; speed was not measured. Missing explicit image dimensions require stability verification, not an assumed CLS failure.

Proposed budgets: content readable without JS; ordinary lessons ≤100 KB compressed initial JS; heavy runtimes loaded on demand. Establish a repeatable phone/network profile. Target LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 when sufficient field data exists. These are targets, not results.

Review contrast, 200/400% zoom, reflow, keyboard, mobile menu, screen readers. Animations need step controls and equivalent text; color cannot carry meaning alone. Empty alternatives suit decoration, but instructional images need equivalent explanations. Automated checks do not replace manual review. Aim for WCAG 2.2 AA without premature compliance claims.

### Brand

Strengths: short discovery-oriented name, working open source, recognizable styling, historical credibility. Polish cryptological history offers opportunities when sourced and contextualized internationally.

Limitations: M3/M4 everywhere confines identity; archival styling suggests a museum; developer actions narrow the audience. Add a descriptive learning promise.

Retain paper, ink, teal. Use brass/rotor motifs particularly in history; extend with flow diagrams, network nodes, readable panels. Avoid stereotypical hacker styling. edu.pl is not accreditation; trust comes from authorship, review, sources, updates, limitations.

## 4. Phase II: repositioning

### Mission and positioning

Mission: help people understand computers, networks, and security through accessible experiments, verifiable explanations, and independently built projects.

Positioning: for learners seeking understanding rather than memorized procedures, Enigma connects interactive models, history of ideas, and reproducible practical work. Offer complete EN/PL/DE/IT/JA paths, with a Central European ambition. The owner confirmed five-language parity on 2026-12-08; this supersedes the initial PL/EN-first proposal.

### Audiences

| Audience | Need | Initial offer | Priority |
| --- | --- | --- | --- |
| Beginning students | Low-barrier foundations | Short lessons, glossary, no-install experiments | First |
| Self-taught/junior developers | Theory-to-code/portfolio | Project paths with acceptance criteria | First |
| Teachers/student groups | Repeatable sessions | 45/90-minute plans, offline packs, notes | Pilot early |
| Professionals extending foundations | Mechanisms used at work | Later authentication/network/system labs | After foundations |
| History/open-source enthusiasts | Investigation/contribution | M3/M4, sources, code/translation tasks | Continuing |

Do not simultaneously promise an academic program, enterprise suite, and beginner-to-pentester career track.

### Content strategy

Paths sequence learning; lessons develop one insight; labs provide tasks in environments; simulations expose models; projects produce artifacts; resources support reference.

Each unit needs goal, time, prerequisites, experiment, assessment, explanation, next step, author, reviewer, sources, update date, simplification notes, and license.

| Pillar | Scope | Entry question |
| --- | --- | --- |
| Cryptography | History, randomness, hashes, keys, integrity | Why does configuration change results? |
| Authentication | Passwords, sessions, MFA, recovery, later passkeys | What does login establish? |
| Networking | Addressing, DNS, TCP, HTTP, protected channels | What follows entering an address? |
| Linux | Files, permissions, processes, terminal | Why can this process not read a file? |
| Operating systems | Memory, isolation, privileges | What separates two programs? |
| Security fundamentals | Assets, adversaries, risk, boundaries | What assumptions protect an application? |

History/open source connect pillars through sources, code reading, and contribution tasks. Publish new curriculum with review in all five languages: EN/PL/DE/IT/JA. Limit the number of new units to keep translations current. Preserve lesson context on language switching; never silently substitute English under a localized URL. Verify current security material against primary sources when authoring. AI cannot replace review.

### M3/M4's role

An accessible cryptography entry, engineering reference, extensible project. Give it a project page, installation, manual, exercises, release history. Lessons link to tools; tools suggest learning. Web → desktop → Python should expand freedom without changing rules; shared terminology/examples/vectors matter more than identical visuals.

## 5. Phase III: future website

### Structure

English labels define the model; localized interfaces use natural translations. Example paths use `/pl/`; preserve English `/` during migration.

```text
Home                           /pl/
Learn                          /pl/learn/
├── Cryptography               /pl/learn/cryptography/
├── Authentication             /pl/learn/authentication/
├── Networking                 /pl/learn/networking/
├── Linux                      /pl/learn/linux/
├── Operating Systems          /pl/learn/operating-systems/
└── Security Fundamentals      /pl/learn/security-fundamentals/
Projects                       /pl/projects/
├── Enigma M3/M4                /pl/projects/enigma/
├── Interactive Labs           /pl/projects/labs/
├── Simulations                /pl/projects/simulations/
└── Open Source Projects       /pl/projects/open-source/
Resources                      /pl/resources/
├── Articles                   /pl/resources/articles/
├── Guides                     /pl/resources/guides/
├── Research                   /pl/resources/research/
└── Historical Materials       /pl/resources/history/
About                          /pl/about/
Roadmap                        /pl/roadmap/
```

Supporting templates: path, lesson, lab, simulation, project, search, glossary, teacher notes, accessibility, privacy. Linux teaches a particular environment; Operating Systems explains broader mechanisms. Learn organizes outcomes; Projects organizes tools/artifacts. A simulation has one canonical URL and supports multiple lessons without duplication.

Launch Home, first path, Enigma project, About, Roadmap. Add Resources with real material. Future categories belong on the roadmap until substantive.

### Navigation and homepage

Eventual navigation: Learn, Projects, Resources, About, Roadmap. Search/language are utilities; GitHub belongs in contribution areas/footer. Mobile requires explicit menu, predictable order, keyboard access, no hover-only functions.

Lessons need breadcrumbs, path context, previous/next actions, progress. Add filters when catalog size warrants them. Begin search with static index and PL/EN terminology aliases.

Homepage order:

1. Brand promise/outcome; action starts an available lesson.
2. Small predict → run → explain experiment; until implemented, honest preview and real lesson link.
3. Goal-based entry: beginning, building, teaching.
4. Available paths with outcome, time, level, activities.
5. Featured M3/M4 with history, code, offline use.
6. Real quality signals: authors, review, sources, dates; no invented metrics/partners.
7. Local continuation and specific contribution options.

### Learning and retention

Question → prediction → experiment → observation → explanation → transfer task → next step. Transfer tasks change conditions to require understanding.

Aim for a first result in 5–10 minutes without an account. Local progress needs reset and a device-specific/removable-storage explanation. Do not save simulator messages automatically. Retention comes from challenges, retrieval, projects; reminders/synchronization remain optional. Scrolling and streaks are not understanding.

### Architecture, compatibility, security

Keep Astro layouts, schemas, targeted interactions, visual tokens; Python core remains UI-independent.

Time-box a browser prototype comparing existing Python in browser runtime with a reference-tested web implementation. Evaluate startup weight versus behavioral divergence, maintenance, and reference agreement. Do not add a processing API merely to avoid deciding.

Start security exercises with synthetic data/local models. Arbitrary code, remote shells/network labs require threat modeling, isolation, egress controls, resource/time limits, cost caps, cleanup, admin protection, incident ownership. Review untrusted MDX/content, imports, dependencies, XSS as features appear.

No custom modern cryptography for production protection. Tests alone do not prove security. Accounts need sessions, recovery, authorization, deletion, privacy—not just login.

Preserve `enigma-m4`, CLI `enigma`, APIs, rotor order, ring semantics. Future exports/progress need versioned schemas, validation, size limits, migrations. Keep messages/tokens/answers out of URLs and analytics.

## 6. Phase IV: delivery roadmap

Time is relative to delivery start. Assume one primary engineer with periodic content, accessibility, review, research help. Reduce topics if capacity is absent. Complexity: S local; M connected changes; L new module; XL service with security/operations.

### Phase 1: 1–2 weeks — usability and trust

Goal: fix current product and foundations. Impact: less frustration, reliable information, prepared migration. Complexity: M.

Order: reproduce/measure GUI → remove Advanced settings and fix sizing/actions/header → tests/docs → verify release messaging → prepare domain/SEO → lesson schema and paper prototype with five beginners.

Suggested allocation: days 1–2 diagnosis; 3–5 GUI; 6–7 verification/docs; 8–10 domain/scenario. Acceptance: GUI matrix, unchanged cipher behavior, consistent status, explicit migration checks. Native Windows and real hosting review are separate from local automation.

### Phase 2: 1–2 months — complete first path

Goal: meaningful learning inside the site. Impact: presentation becomes education. Complexity: L.

Order: layouts/schemas/templates/navigation → 4–6 focused PL units and reviewed EN → bounded browser prototype/activity → connect path/project/local progress/next step → Home → pilot 10–15 learners and 1–2 educators.

Reduce counts for quality. Acceptance: full entry/experiment/explanation/assessment/continuation on mobile/keyboard; links, metadata, accessibility, reference agreement. Research target: 8/10 beginners complete first task unaided; target, not forecast.

### Phase 3: 3–6 months — reusable ecosystem

Goal: value beyond historical cryptography. Impact: repeat use, projects, classroom adoption. Complexity: L; remote infrastructure separately XL.

Order: research-selected second subject (authentication or DNS/HTTP proposed) → 2–3 paths total, 3–5 interactions, 1–2 projects → search/glossary/export if needed → two teaching scenarios/offline packs and 3–5 group pilots → review/correction/contribution process.

Adjust scope to editorial cost. Acceptance: transfer tasks, teacher-run sessions, maintainable publishing. Anonymous local progress cannot establish cross-device retention.

### Phase 4: 6–12 months — sustainable growth

Goal: maintenance/quality before backend expansion. Impact: repeatable education and regional foundations. Complexity: L–XL.

Order: consolidate 3–4 paths/cross-topic projects → optional accounts/migrations if proven need → groups if educators need them → isolated lab pilot only with budget/threat review/operations → partnerships and reviewed regional language → funding experiments.

Minimize student data, review privacy for minors, cap costs, test applicable backup/restore. Explore donations, grants, institutional support, workshops, educator services; do not assume subscriptions cover infrastructure.

### Beyond twelve months

Build credibility through reused plans, cited materials, independent projects, reviewers. Partnerships and workshops follow a working quality process. Invest in editing, accessibility, security, maintenance alongside features.

## 7. Measurement, risks, opportunities

Primary measure: completed units with successful transfer tasks; views/accounts support it. Observe entry clarity/time to experiment, before/after understanding, changed-condition tasks, aggregate drop-off, voluntary feedback, teacher reuse, review time/cost/stale units. Establish baselines before conversion/return targets. Small samples need counts and observations, not misleading precision. Analytics must not collect messages/secrets.

Decision gates: improve entry before categories; revise experiments if learners only repeat instructions; build accounts after repeated cross-device problems; improve teacher packs before administration; limit publication before quality deteriorates.

| Risk | Response |
| --- | --- |
| Empty categories/shallow content | Complete one path first |
| Prettier route to GitHub | Assess independent completion/explanation |
| GUI clipping returns | Sizing/matrix/native review |
| Web/Python divergence | Shared examples/vectors/contracts |
| Five-language overload | Smaller publishing batches, complete five-language review |
| Lab abuse/cost | Local models, later reviewed isolation |
| Maintainer overload | Process, reviewers, bounded queue |
| Conflicting status | Verified releases/editorial consistency |

Hidden opportunities: teacher-ready 45/90-minute sessions; history revealing modern threat assumptions; authentic contribution tasks; portfolios with README/tests/threat analysis; shared offline/online scenarios without uploading student messages; contextual PL/EN terminology connecting learners to original documentation.

## 8. Initial queue

| Priority | Work | Dependency | Complexity |
| --- | --- | --- | --- |
| P0 | Readable/exposed GUI | Measurements | M |
| P0 | Release/download consistency | Verify artifact | S |
| P0 | Domain/SEO preparation | Hosting inventory/control | M |
| P1 | Content model/first scenario | Outcome | M |
| P1 | Layout/first path | Schema/pilot | L |
| P1 | Browser prototype | Compatibility/performance | M |
| P1 | Complete journey/Home | Real lesson/activity | L |
| P2 | Second path/teacher packs/search | Pilot evidence | L |
| P3 | Accounts/groups/remote labs | Need/budget/security | XL |

First deliver GUI and documentation, then release consistency/domain. Let Home promise a platform when a complete path exists. Grow the brand alongside real educational value.
