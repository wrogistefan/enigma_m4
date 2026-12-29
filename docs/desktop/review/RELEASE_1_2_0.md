# Release 1.2.0: documentation and publication gate

Updated: 2026-12-29. The owner supplied a Partner Center screenshot reporting
current Microsoft Store availability and explicitly authorized merging, GitHub
and PyPI publication, and website promotion in EN/PL/DE/IT/JA. This supersedes
the earlier hold on the documentation PR. Missing Store listing/installation
evidence remains open below; it must not be reported as verified. Exact EXE
acceptance remains a separate requirement before publishing that installer.

## Accepted Store candidate

- Product version: **1.2.0**; MSIX version: **1.2.0.0**, x64.
- Candidate source: `b333f497846e5439dfccbee48ecd105d5b91e6af`.
- Upload: `Enigma-M4-1.2.0.0-x64.msix`.
- SHA-256: `ada14adfc746f687458939e111dda3140230bb01cc5a625450e33322ac254d84`.
- Immutable local handoff: `dist/store-release-1.2.0-b333f49`.
- [Native owner acceptance and WACK disposition](OWNER_ACCEPTANCE_B333F49.md).
- Owner supplied an in-certification portal screenshot with automatic
  publication selected after certification. The latest screenshot reports current Store availability; a detailed certification report was not supplied.

This documentation branch is later than the compiled candidate. Its commit must
not be represented as the source of the already accepted MSIX. No package bytes,
identity, processing behavior, public APIs or preference formats change here;
no data migration is needed. Source screenshots use a separate documentation
runtime; [provenance](../../screenshots/README.md) records that limitation.

## Store evidence and owner-authorized merge

- [ ] Record the actual certification outcome and public Store listing URL in
  [the handoff result record](../STORE_SUBMISSION_1_2_0.md).
- [ ] Verify the listing is public, names the intended product/publisher and
  offers the submitted version to a supported Windows 11 x64 device.
- [ ] Install the Store-delivered app and record actual version, launch,
  offline M3/M4 processing, language selection and uninstall outcome. Synthetic
  sideload acceptance does not substitute for this distribution-channel check.
- [ ] Replace the pending Store status in README, changelog, manual, download
  guide, release guide and MSIX roadmap with the observed outcome and date.
  Preserve EXE/PyPI 1.1.2 availability unless independently published otherwise.
- [ ] Confirm required PR checks pass and owner approves the final release facts;
  merge this documentation PR. No pre-emptive release date or Store badge.

The owner authorized merge based on the availability screenshot. Preserve the
unverified items above as follow-up checks; do not infer a Store installation
from portal availability. No toolchain change or MSIX rebuild is needed.

## Authorized publication actions

### Planned PyPI 1.2.0 delivery

- [x] Merge [Textual version/author information, PR #97](https://github.com/wrogistefan/enigma_m4/pull/97)
  after its checks pass, and include it in the final release source before
  tagging. It is developed on a separate task branch and does not change the
  accepted MSIX payload; retain that source-provenance distinction.
- [ ] After owner authorization and successful required CI, merge the release
  branch and create the reviewed annotated `v1.2.0` tag on `main` using the
  existing release procedure. Record its source separately from the MSIX source.
- [ ] Build and validate the 1.2.0 wheel and source distribution through the
  existing `publish` workflow's version/tag checks and Twine validation.
- [ ] Confirm the manual `publish` run for `v1.2.0`; use the existing `pypi`
  environment and Trusted Publishing. Store certification is not this trigger.
- [ ] Verify public PyPI metadata and both downloadable artifacts, record their
  hashes, and install the public wheel into a clean environment. Check the
  installed version and the documented M3/M4 processing examples.
- [ ] Record the publication run and verification outcome; update README,
  changelog and installation documentation to published PyPI 1.2.0 only after
  that verification. Update equivalent website facts together in all five
  languages through the separately approved website publication procedure.

PyPI 1.1.2 remains the last verified published package until these steps finish.

### Windows EXE and other channels

The [existing release guide](../../RELEASING.md) remains authoritative. Creating
`v1.2.0` triggers the Windows installer build and therefore is a separate action,
not part of this documentation preparation. An EXE release needs clean-machine
acceptance of the exact newly built installer and manual `desktop-release`
confirmation. PyPI needs its own manual `publish` confirmation. The owner explicitly approved publication; the exact EXE clean-machine test
is still required and has not been reported for a newly built installer. Retain the accepted Store source/hash when
recording the later release tag's distinct source commit.

Website Store links/release facts require equivalent updates in EN/PL/DE/IT/JA,
the existing deployment checks. The owner explicitly authorized that publication.
This branch does not deploy the website or change the current public EXE links.

## Documentation verification

Local verification on Windows / Python 3.13.11 (2026-12-29):

- 105 desktop application tests passed, including the About/license reader.
- The README Python example produced `ILBDA` and recovered `HELLO` from a fresh
  configured state.
- All 50 local Markdown targets across the ten release documents exist.
- The three new source captures were visually inspected; M3/M4 synthetic output
  matched `ILBDA AMTAZ` and the MIT text was visible in the in-app reader.
- Ruff lint/format checks for the capture script and `git diff --check` passed.

Required remote CI results must also be checked in the PR before merge. GUI
images do not establish native accessibility acceptance or Store delivery.
