# Enigma.edu.pl Article Workflow

This operational standard implements [the editorial policy](enigma-editorial-policy.md).

This workflow applies to every future article together with the editorial policy. Keep a versioned editorial record; AI assistance never substitutes for independent human verification.

1. **Topic selection.** Define the question, audience, learning outcome, scope and target length. Check existing articles; avoid presenting a planned series as already published. Create a focused content branch, separate from simulator work.
2. **Historical research.** Establish chronology and terminology using primary evidence, academic research, recognized institutions and specialist books, in that order. Record uncertainty, source limitations and competing interpretations. Do not use Wikipedia, blogs, forums, social posts or AI output as evidence.
3. **Source collection.** Record complete bibliographic metadata, direct links, access dates and page or archival references. Build a claim-to-source table. Read the actual passages; a search snippet or catalogue record does not verify a claim.
4. **Draft creation.** Write title, subtitle, introduction, logical sections, conclusion and 5–10 takeaways. Explain terms at first use, place citations beside claims, and provide bibliography and illustration briefs. Create complete EN/PL/DE/IT/JA versions from one agreed evidence base.
5. **Fact verification.** A responsible human checks every factual claim, quotation, date and caption against the cited passages. Distinguish machine models, networks, traffic dates and decryption dates. Explain genuine disagreements, correct myths, and omit unverifiable assertions. Check that translations preserve every qualification.
6. **Bibliography review.** Reconcile citations with entries; verify authors, editions, dates, locators and links. Separate primary sources, books, academic sources and institutions. Identify overlapping categories without counting one work as independent confirmation. Label unconsulted reading separately and never cite it as checked evidence.
7. **Image licensing review.** Select actual assets, inspect item-level rights and intended-use compatibility, retain permissions and record creator/source/license details. Supply required credits, modification notices, translated captions and useful alternative text. Never publish an uncleared placeholder as an approved illustration.
8. **Editorial review.** Record author, human historical reviewer, language reviewers, review dates and unresolved issues. AI-assisted prose remains a draft until a human verifies it. Check clarity, balance, accessibility and parity across all five languages; preview narrow and wide layouts and test links and metadata.
9. **Publication.** Obtain the owner's approval of the concrete preview. Close historical, language and rights issues, then mark the article approved and include every language route in navigation and the sitemap. Feature the article in the home-page “New articles” selection and add relevant onward-reading links; preserve a direct entry to the foundations lesson. Verify those entry points in all five languages. Use the existing Website workflow, verify the deployed pages, and record the release. Correct later errors transparently with a dated revision and coordinated translations.

## Mandatory SEO and FAQ Package

After every article, generate and save these fields in EN/PL/DE/IT/JA:

1. SEO title, at most 60 Unicode characters including branding.
2. Meta description, at most 160 Unicode characters.
3. Suggested URL slug; keep existing approved URLs stable.
4. Keywords as a relevant editorial topic list.
5. Internal link suggestions with localized labels, valid routes and anchors.
6. FAQ section with sourced questions and answers visible on the article page.
7. OpenGraph title.
8. OpenGraph description.

For article 001, `website/src/articles/seo.json` supplies the package and rendered
metadata/FAQ. Its [editorial export](editorial/001-seo.md) makes every field
reviewable. Check lengths, rendered metadata, FAQ completeness and link targets
for each future article. Historical accuracy takes precedence over SEO wording;
do not claim guaranteed rankings or FAQ rich results.

## Publication Checklist

- [ ] Public HTML and table of contents exclude all internal editorial appendices,
      illustration proposals, workflow instructions and approval checklists.

- [ ] Every language has the complete SEO and FAQ package, compliant lengths,
      matching rendered metadata and valid internal links.

- [ ] Scope, learning outcome and target length are satisfied.
- [ ] Every factual claim and citation has independent human verification.
- [ ] Myths, uncertainty and conflicting evidence are handled explicitly.
- [ ] Bibliography entries and links are complete and accurate.
- [ ] Actual media rights are cleared and required credits are present.
- [ ] All five languages, captions, alternative text and metadata are reviewed.
- [ ] Author, reviewers, dates and correction history are recorded honestly.
- [ ] Local site checks, navigation, narrow layouts and keyboard use are reviewed.
- [ ] The owner has approved the preview; no review blockers remain.
- [ ] Existing deployment checks pass and the deployed result is verified.

## Reusable Editorial Record

Copy this record for each article in `docs/editorial/`. Keep repository records
in English and reader-facing content in every supported language.

```text
Article ID / working title:
Branch:
Audience / learning outcome / scope:
Target length / measured main-text length:
Status: research | draft | review | approved | published | corrected
Author / AI assistance disclosure:
Human historical reviewer / date:
Language reviewers / dates: EN, PL, DE, IT, JA
Owner preview approval / date:
Publication URL(s) / deployment evidence:
Correction history:
SEO package location / title and description length checks:
Suggested slug / keywords / internal link suggestions:
FAQ source verification / OpenGraph title and description:
```

Maintain a claim register alongside the record:

| Claim / article section       | Source / exact locator                 | Limitations or disagreements  | Human verification / date |
| ----------------------------- | -------------------------------------- | ----------------------------- | ------------------------- |
| Replace with a specific claim | Item ID and page or archival reference | Record uncertainty explicitly | Pending                   |

Maintain a media register for selected assets:

| Subject / asset file | Creator / source / item ID | Rights basis / evidence / date                | Credit / changes / localized alt text |
| -------------------- | -------------------------- | --------------------------------------------- | ------------------------------------- |
| Selection pending    | Do not infer authorship    | Keep written permission or item-level license | Review all five languages             |

## Local Review and Publication Gate

The owner approved article 001, its illustrations and revised navigation, and
authorized publication after SEO preparation on 2026-12-10.
`website/src/articles/publication.json` records its article-specific publication
status, stable slug and truthful dates. Published articles are included in normal
builds, navigation and sitemap; indexing follows the deployment setting. Future
review candidates must remain noindexed, outside the sitemap and available only
in an explicit local editorial preview until approved individually.

The article's editorial appendix is always preview-only, even for an already
published article. Use `PUBLIC_EDITORIAL_PREVIEW=true` locally to inspect it;
that article view is forced to noindex. Ordinary production builds exclude both
the appendix HTML and its table-of-contents entries. Publication approval never
turns internal workflow or media-selection notes into reader-facing content.

From `website/`, use PowerShell:

```powershell
npm.cmd run test:site
npm.cmd run preview -- --host 127.0.0.1 --port 4322
```

Review the whole site at `http://127.0.0.1:4322/`, or open
`/pl/learn/was-enigma-really-broken/` for the Polish article. The language picker
preserves the article. The preview serves the generated static site, so rebuild
after editing. Check an indexed custom-origin build without deploying:

```powershell
$env:PUBLIC_SITE_URL = "https://enigma.edu.pl"
$env:PUBLIC_SITE_INDEXING = "true"
npm.cmd run build
node scripts/check-site.mjs --indexed
node scripts/check-historical-article.mjs
```

After all human reviews and owner approval, make a focused publication change:
remove the candidate-only gate for the approved article, remove its review
notice and forced noindex, register all five routes with truthful modification
dates, and update the route checks. Do not enable a broad preview flag in the
production workflow as a substitute for approving a specific article.
