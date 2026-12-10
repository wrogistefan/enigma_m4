# Reader Content and Editorial Preview Boundary

The initial historical-article publication mistakenly rendered its internal
appendix unconditionally. This exposed illustration proposals, review commentary,
the editorial workflow, SEO preparation instructions and approval checklists.
The owner reported the error on 2026-12-10. The publication check had also
incorrectly required the review checklist in ordinary builds.

The shared article component now renders that appendix and its table-of-contents
entries only when `PUBLIC_EDITORIAL_PREVIEW=true`. Such an article preview is
forced to noindex, including when the article itself is already published.
Normal production builds contain no appendix HTML, hidden review instructions
or appendix navigation. The source material remains available in the repository
for editorial work.

The public article retains its historical narrative, illustrations, actual image
credits and license notices, bibliography, reader FAQ and learning links.
Required attribution is distinct from internal image-selection instructions.

Regression checks in `website/scripts/check-historical-article.mjs` cover all
five languages. They verify appendix headings, review prose, the editorial-only
marker and ten approval checkboxes are present only in explicit editorial
previews and absent from ordinary HTML. Existing SEO, citation, illustration,
bibliography, FAQ and internal-link checks still apply. Both indexed production
and editorial-preview modes were exercised before release.

The editorial policy and reusable workflow explicitly prohibit publishing
internal preparation material. Deployment and live-verification evidence is
recorded in the implementing pull request after rollout.
