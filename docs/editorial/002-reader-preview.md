# Series B, article 01: reader preview

Status: owner approved publication with SEO on 10 December 2026 after the local
reader preview. Work is isolated on `content/how-enigma-worked-preview`.
Publication uses the existing Website workflow; deployment and live verification
are recorded separately from local checks.

The article sources are in `website/src/articles/how-enigma-worked/`.
EN/PL/DE/IT/JA contain equivalent explanations, the same source references,
the reproducible demonstration, bibliography and four reader-facing FAQ answers.
The English article has approximately 2,250 words before FAQ and bibliography.
No additional article, historical photograph or generated image is included.

## SEO package and links

Each localized Markdown frontmatter records the SEO title, description and
editorial keywords. OpenGraph uses that locale's title and description. The
shared proposed slug is `how-did-enigma-work-step-by-step`. Internal links in
each body point to the existing localized historical article and foundations
lesson. The planned next article is named without creating a nonexistent route.

## Research and review boundary

The bibliography records the actual technical sources consulted. Turing's
chapter 1 supports reciprocity and the complete-machine no-self-encryption
property. Hamer supports double stepping; Miller supports configuration counts;
the cited original technical studies and museum collections support components,
signal direction, M4's stationary additional rotor and operating procedures.
Only relevant technical passages are used: simplified museum descriptions are
not adopted as a complete account of stepping or message procedures.

The synthetic demonstration was independently calculated from published rotor
wirings: left-to-right I–II–III, wide B reflector, rings AAA, initial windows AAA,
no plugs. Pre-stepping gives AAAAA → BDZGO, with reverse processing after reset
recovering AAAAA. No historical key or intercepted message is implied.

AI assisted drafting, translation and implementation; AI is not a source.
The owner accepted the preview and explicitly authorized publication with SEO.
This records that approval, without claiming an independent specialist or native
language review beyond the recorded checks.

## Local preview

From `website/`, in PowerShell:

```powershell
$env:PUBLIC_READER_PREVIEW = 'true'
$env:PUBLIC_EDITORIAL_PREVIEW = 'false'
$env:PUBLIC_SITE_URL = 'https://enigma.edu.pl'
npm.cmd run build
node scripts/check-worked-article.mjs
npm.cmd run preview -- --host 127.0.0.1 --port 4322
```

Open `/pl/learn/how-did-enigma-work-step-by-step/` or the homepage. The language
selector retains the article. Reader preview has the publication layout without
review banners or internal notes and is noindexed. The article-specific
`publication.json` now enables ordinary builds, homepage links and sitemap entries.
The preview flag never enables the first article's editorial appendix.

## Verification on 10 December 2026

- Astro check: zero errors, warnings or hints; Prettier check passed.
- Standard site suite passed with 30 pages; the new article and its homepage
  links were absent. Reader-preview suite passed with 35 pages; the five new
  routes were noindexed and absent from the sitemap. Existing article, media,
  lesson and Worker checks also passed.
- New output checks cover source-reference parity, bibliography anchors, five
  demonstration rows, language alternates, localized internal links, metadata
  limits and exclusion of editorial notes, review banners and checkboxes.
- Chrome checked all five translations at 1280, 390 and 320 px, plus 320 px
  with 200% root text size: no horizontal overflow in 20 configurations.
  Homepage-to-article navigation passed in each language. Polish desktop and
  mobile screenshots were visually inspected. The site uses its existing
  light theme; native accessibility and human translation review remain open.
- Local HTTP returned 200 for the Polish article, and the reader-preview build
  remains served on `http://127.0.0.1:4322/`. Nothing was pushed or deployed.

## Approved publication candidate

After the owner's publication approval, the article-specific status was changed
to published and all five routes were registered in the sitemap. No broad preview
flag is used for production. Local Astro and formatting checks passed. Both the
default 35-page site suite and the indexed `https://enigma.edu.pl` build passed,
including the new article's canonical URLs, language alternates, sourced content,
SEO limits, OpenGraph fields and exclusion of internal editorial material.
Remote deployment remains to be verified separately.
