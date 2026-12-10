# Learning Discovery and Navigation

Status: owner-approved, published and live-verified. Owner approved the article
text, illustrations and revised navigation on 2026-12-10.
Branch: `content/was-enigma-really-broken`. No simulator behaviour changes.

## Decisions

- Lead the home page with learning, not installation or the source repository.
  Provide direct first-screen links to the lesson and historical article.
- Place a prominent “New articles” card and a foundations lesson card before
  machine specifications, screenshots and downloads.
- Prioritize Articles, Learn and Simulator in the shared navigation. Group
  machine and project information in a native disclosure menu that also works
  without JavaScript. Retain all existing project destinations.
- Add reading links in the footer and onward navigation between the lesson,
  historical article and home-page reading selection.
- Keep equivalent navigation, descriptions and page metadata in EN/PL/DE/IT/JA.
  Shared discovery copy lives in `website/src/learning/discovery.ts`.
- Preserve the existing editorial build gate. Local acceptance is recorded;
  ordinary builds still omit the historical candidate until a coordinated
  publication change updates routes, status, indexing and sitemap.

## Verification

Static checks cover direct lesson/article links, educational section ordering,
grouped secondary navigation, reciprocal reading links and ordinary-build gates.
Browser review covers supported languages, narrow screens, keyboard operation,
native menu behaviour, text scaling and navigation without JavaScript.

Executed on 2026-12-10:

- `npm.cmd run check`: 50 files, zero errors, warnings or hints.
- `npm.cmd run lint`: passed.
- `npm.cmd run test:site`: passed with 30 illustrated preview routes, including
  discovery ordering, direct entry points, reciprocal links and existing checks.
- Ordinary-build checks passed with 25 routes and no historical candidate links.
  The final local build restores all 30 preview routes with indexing disabled.
- Chrome headless: 30 routes at 320, 390, 768 and 1280 CSS pixels (120 route/width
  checks). No horizontal document overflow. Project menu opened and closed with
  the keyboard, with all five destinations inside the viewport.
- In every language and width, followed home → lesson → historical article →
  home reading selection. Home pages also checked at 200% root text size with
  dark preference and reduced motion. The existing light appearance is retained.
- Five additional no-JavaScript checks followed the article/lesson path and
  verified that the native project disclosure remained operable.
- No page-script errors occurred. The initial text-scaling check identified long
  German captions and installation-card sizing; targeted wrapping and grid fixes
  were applied before the successful final browser run.
- Screenshots visually inspected: Polish desktop/mobile, German mobile and
  Japanese desktop/mobile. [Browser report](review-001/navigation-browser-checks.json),
  [Polish desktop](review-001/navigation-pl-1280.png),
  [Polish mobile](review-001/navigation-pl-390.png).

These are local technical checks, not native screen-reader certification.
Subsequent deployed verification is recorded in [the publication record](001-publication.md).
Text and illustration approvals are recorded separately in the article record;
the owner accepted this navigation in the project conversation.
