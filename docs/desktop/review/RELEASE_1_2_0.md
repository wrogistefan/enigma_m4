# Enigma M4 1.2.0: publication evidence

Updated: 2026-12-29. The owner explicitly authorized merging, GitHub/PyPI
publication and website promotion in EN/PL/DE/IT/JA after supplying a Partner
Center screenshot reporting current Microsoft Store availability.

## Published channels

- Store: https://apps.microsoft.com/detail/9MVBNPBJD0LR
  (owner deep link: `ms-windows-store://pdp/?productid=9MVBNPBJD0LR`).
  HTTP 200, product name Enigma M4 and intended publisher verified.
  The listing describes Windows 11 and all five interface languages.
  Store-delivered installation/update/uninstall remain unverified here;
  the detailed Microsoft certification report was not supplied.
- GitHub: https://github.com/wrogistefan/enigma_m4/releases/tag/v1.2.0
  is public, with the exact PyPI wheel/sdist and SHA256SUMS attached.
  Both public GitHub downloads were fetched and their hashes matched PyPI.
- PyPI: https://pypi.org/project/enigma-m4/1.2.0/
  published through [run 52630439643](https://github.com/wrogistefan/enigma_m4/actions/runs/52630439643).
  Tag/version checks, build, Twine validation and Trusted Publishing succeeded.
- Direct-download EXE: **1.2.0 accepted by the owner and published** through
  [desktop workflow 52633789872](https://github.com/wrogistefan/enigma_m4/actions/runs/52633789872).
  Its public installer, sidecar checksum and provenance were downloaded and
  verified against the exact tagged/owner-accepted artifact. Existing Python
  assets were preserved. The guide and five website locales now target 1.2.0.

## Immutable source and artifact identity

The accepted Store candidate is unchanged:

- Source: `b333f497846e5439dfccbee48ecd105d5b91e6af`.
- MSIX: `Enigma-M4-1.2.0.0-x64.msix`.
- SHA-256: `ada14adfc746f687458939e111dda3140230bb01cc5a625450e33322ac254d84`.
- Local immutable handoff: `dist/store-release-1.2.0-b333f49`.
- [Native acceptance and WACK disposition](OWNER_ACCEPTANCE_B333F49.md):
  zero required failures, owner-accepted DPI warning, optional static finding
  disclosed. This is separate from Store-delivered installation evidence.

The later annotated Python/source tag `v1.2.0` points to
`4ba8b6f` (merged documentation PR #96, after Textual PR #97).
Do not represent this later tag as the source of the accepted MSIX.
No message/API/preferences format changes or migration were introduced.

Public PyPI files, independently downloaded and checked against PyPI metadata:

| File | SHA-256 |
| --- | --- |
| enigma_m4-1.2.0-py3-none-any.whl | `265224e5960f3c7632a69d2e9f8f827d7735c98fadd6a1cbda1b6fde58f5fe5d` |
| enigma_m4-1.2.0.tar.gz | `2295c35d2019ad3e4c76555a93127562c3af09b33d67ad43b5804e1d3cf068ec` |

## Verification

- Required PR #96/#97 CI passed: Python/platform matrix, desktop tests,
  lint/types/package build and relevant compiled/installed CI.
- The public wheel installed with no dependencies into a new virtual environment.
  Isolated Python confirmed package version 1.2.0 and imported from that environment.
  Synthetic M3 and M4 examples produced the expected result; reciprocal
  processing, a fresh initial state and ten trace entries passed.
- Earlier documentation checks: 105 desktop tests, 50 local Markdown targets,
  three inspected source screenshots and capture-script Ruff checks passed.
  [Screenshot provenance](../../screenshots/README.md) records the source runtime;
  these are not Store-delivered installation or accessibility evidence.
- The website announcement in PR #98 covers all five home/project pages,
  roadmap facts, localized descriptions/Open Graph, SoftwareApplication data,
  equivalent-language links and sitemap dates. The initial EXE links stayed 1.1.2 until the subsequent owner acceptance.
- Local Astro: 81 files, zero diagnostics; formatting, 70-page content/navigation
  checks and two Worker tests passed. Indexed enigma.edu.pl build checks passed.
- Chrome checked 30 local views: home/projects in all five locales at
  320/390/1280 px, no horizontal overflow; release links, localized SEO,
  canonical/alternate links and structured data passed. Japanese mobile
  announcement screenshot was visually inspected.
- [Website run 52630795807](https://github.com/wrogistefan/enigma_m4/actions/runs/52630795807)
  was started through the existing workflow with production origin
  `https://enigma.edu.pl`, indexing enabled and explicit publication approval.
  succeeded from commit `325e595` after merged PR #98. Live verification passed:
  HTTP 200, canonical/alternate links and indexing on all 70 sitemap pages;
  sitemap and robots passed. Chrome checked the same 30 production views with
  release links, localized SEO, structured data and no horizontal overflow.

## Exact EXE acceptance and publication follow-up

The tagged [Windows installer run 52630439436](https://github.com/wrogistefan/enigma_m4/actions/runs/52630439436)
passed build/install/smoke/uninstall CI. The owner downloaded its exact artifact
`18191467770` and reports that the requested clean-Windows-11-x64 acceptance
checks all passed (checksum, installation, M3/M4 launch/processing and uninstall).
This is the owner's manual result, not an independently observed native review.

- Installer: `Enigma-M4-Setup-1.2.0-x64.exe`.
- SHA-256: `26a9759b316e4d4fc4e7dd0c8794dcb026ce4063133cdd9e74d65644f2f94cd5`.
- Source: `4ba8b6f42965a14846f5d8b0975aac5f12d71fad`, annotated tag `v1.2.0`.
- The downloaded artifact's checksum and provenance were independently checked.
- The owner authorized release publication. The existing gated desktop workflow
  added these exact files to the existing GitHub 1.2.0 release, preserving
  the independently published Python assets and refusing asset replacement.

Store-delivered installation/update remains a separate unverified channel check.
Python patch 1.2.1 corrects the PyPI description and images only; the accepted
EXE and Store candidates remain 1.2.0 and are not rebuilt or relabeled.

## Python 1.2.1 presentation correction

Published from annotated tag `v1.2.1` (source `297d452`) through
[PyPI run 52634001138](https://github.com/wrogistefan/enigma_m4/actions/runs/52634001138).
PyPI uses `docs/PYPI_README.md` instead of the desktop-first repository README.
It leads with the Python/Textual workflow and two actual source-widget PNGs,
linked through absolute HTTPS URLs pinned to the release tag. The original
1.2.0 files are immutable and remain available; their embedded description is
not retroactively replaced. EXE/Store packages remain 1.2.0.

Verification: 28 relevant Textual/Windows release tests passed; built wheel/sdist
passed strict Twine checks. Public 1.2.1 wheel/sdist hashes matched PyPI metadata.
All `enigma/` payload files in the public wheel are byte-for-byte identical to
public 1.2.0. Both image URLs returned HTTP 200 and image/png with valid PNG
headers. The public wheel passed clean-environment installation/version and
synthetic processing checks. Direct browser review of the PyPI page encountered
a client CAPTCHA; no claim of an independently inspected live PyPI layout is made.

| File | SHA-256 |
| --- | --- |
| enigma_m4-1.2.1-py3-none-any.whl | `960d0249b6b80f30ec0bf7a6256fcfca481129ad32ac8f3dc7c0a267343bb640` |
| enigma_m4-1.2.1.tar.gz | `c4865bec33731d95585787031b34c2a7169bb787b8351cfcdd4fb38d90f6e18e` |
