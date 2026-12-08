# Microsoft Store PR review

Status update (2026-12-08): archived review. At the owner's direction, PR #31
was closed without merging and issue #21 was closed as not planned in the
current scope. The findings below describe the reviewed commit; they are not
an active prerequisite for website or Windows EXE development. MSIX/Store
work is deferred while the owner handles Store issues separately.

Reviewed: 2026-12-08. Scope: [PR #31](https://github.com/wrogistefan/enigma_m4/pull/31),
head `a87ffefe71432046960d89e32a04a66178c45711`.

Historical recommendation: **revise before merging**. The PR is documentation-only and
mergeable; all 20 reported checks succeeded. Green CI does not validate Store
policy claims or complete issue #21's research requirements. No review comment, merge, account creation, submission, or publication was
performed as part of the review; later closure is recorded above.

## Findings

### P1 — signing is treated as optional for the proposed EXE route

Location: proposed `docs/desktop/STORE_FEASIBILITY.md`, Decision and Route comparison.

The PR describes signing as strongly recommended and suggests reusing the
existing unsigned installer. Microsoft's explicit
[MSI/EXE package requirements](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msi/app-package-requirements)
require trusted code signatures on the installer and its PE payloads. The
[distribution comparison](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/choose-distribution-path)
also treats publisher signing as required for this route. The certification
article's weaker wording should not override the explicit package requirements.

Impact: the document can lead to choosing a route based on incorrectly low
cost and implementation effort. The current unsigned artifact cannot simply
be submitted as-is on the assumption that signing is optional.

Fix: make signing a route requirement and budget item, inventory PE payloads
and redistribution/signing constraints, and compare signed EXE against MSIX
with Store signing. Preserve the approved unsigned direct-download path as
a separate channel. Do not select or purchase a certificate in this research.

### P1 — the no-go rationale describes obsolete project state

Location: Decision paragraphs about D04/D05 and the Current package table row.

The PR says clean-Windows validation, a signing decision, and direct release
are missing and calls the installer a validation artifact only. The current
`WINDOWS_INSTALLER.md` records unsigned direct-distribution approval and a
maintainer-reported clean physical Windows 11 check on December 3. GitHub has
a public [v1.1.0 release](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.0)
with installer, SHA-256 sidecar, and provenance, published December 3.

Fix: separate completed direct-distribution work from unresolved Store-specific
account, signing, licensing, certification, and update work. Preserve exact
version/run identities: the documented manual checks concern 1.0.1 and must
not be relabeled as an independent manual check of 1.1.0. A Store deferral is
still reasonable, but needs current reasons rather than already completed gates.

### P2 — required automation and parent-roadmap assessment is absent

Location: Recommended next step and issue #21 completion scope.

The document mentions updates without analyzing how Store submissions would
fit the guarded release workflow. The
[MSI/EXE submission API](https://learn.microsoft.com/en-us/windows/apps/publish/store-submission-api)
supports programmatic submissions, with Entra/Partner Center setup and initial
manual steps. That is a different authorization and credential boundary from
existing GitHub Releases and PyPI publication.

Fix: describe a future manual-first submission, then a separately approved
Store environment with protected credentials, exact-artifact verification,
explicit submission confirmation, status monitoring, and recovery guidance.
Keep direct release and Store submission independent. Record the decision in
the parent roadmap. Also distinguish submission automation from application
updates: [MSI/EXE update documentation](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msi/publish-update-to-your-app-on-store)
does not promise automatic Store updates to installed users.

### P2 — platform and bundled-license analysis is incomplete

Location: Account, cost, and prerequisites; Sources.

Repeating Windows 11 x64 as the product floor does not compare Store route
capabilities. [MSIX platform documentation](https://learn.microsoft.com/en-us/windows/msix/supported-platforms)
distinguishes OS support and Store installation requirements. Record those
separately from Enigma's narrower supported/tested target. The current Inno
floor of NT build 20348 also supports the build runner; it is not a promise
that every accepted operating system is a supported product platform.

A Qt license link alone does not assess this bundle. Existing packaging has
MIT, LGPL, Python notices and source pointers, and keeps Qt shared libraries
replaceable. A new packaging route needs a module/payload inventory and review
of retained notices, source availability, replacement/relinking implications,
and distribution terms. The
[Qt third-party license guidance](https://doc.qt.io/qtforpython-6/licenses.html)
requires attention to components actually used; do not assume project MIT
licensing covers bundled dependencies. This review does not certify compliance.

## Proposed disposition

Keep normal desktop releases and platform learning work moving. Update the
research with the findings above before closing #21. Do not make Store a
prerequisite for fixing the current GUI or publishing educational content.
After research correction, compare a bounded MSIX prototype with a signed
EXE route using costs, update needs, Qt behavior, settings migration, and
coexistence with existing installations. Submission remains a separate decision.

The PR body also has broken Ruff command formatting; repair its validation
section when updating the PR. This is editorial and does not replace the
substantive corrections above.

Sources and GitHub state were read on 2026-12-08. Policies may change; verify
again before implementation. No installer was downloaded or executed here.
