# Release 1.2.0: documentation and publication gate

Updated: 2026-12-29. Documentation prepared for owner review on a separate release
branch. Do not merge this release PR until Store publication is confirmed.
The owner also plans PyPI 1.2.0 publication as part of this release. This PR
prepares that delivery; it does not create a tag or run publication now.

## Accepted Store candidate

- Product version: **1.2.0**; MSIX version: **1.2.0.0**, x64.
- Candidate source: `b333f497846e5439dfccbee48ecd105d5b91e6af`.
- Upload: `Enigma-M4-1.2.0.0-x64.msix`.
- SHA-256: `ada14adfc746f687458939e111dda3140230bb01cc5a625450e33322ac254d84`.
- Immutable local handoff: `dist/store-release-1.2.0-b333f49`.
- [Native owner acceptance and WACK disposition](OWNER_ACCEPTANCE_B333F49.md).
- Owner supplied an in-certification portal screenshot with automatic
  publication selected after certification. Final Microsoft outcome is pending.

This documentation branch is later than the compiled candidate. Its commit must
not be represented as the source of the already accepted MSIX. No package bytes,
identity, processing behavior, public APIs or preference formats change here;
no data migration is needed. Source screenshots use a separate documentation
runtime; [provenance](../../screenshots/README.md) records that limitation.

## Merge gate after Microsoft completes publication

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

The final facts cannot be filled honestly before Microsoft finishes publication.
Keep this PR ready for that small factual update; no toolchain changes or rebuild
are needed for the documentation merge. If certification rejects the package,
keep the PR unmerged and handle the actual findings on a focused branch.

## Separate later publication actions

### Planned PyPI 1.2.0 delivery

- [ ] Merge [Textual version/author information, PR #97](https://github.com/wrogistefan/enigma_m4/pull/97)
  after its checks pass, and include it in the final release source before
  tagging. It is developed on a separate task branch and does not change the
  accepted MSIX payload; retain that source-provenance distinction.
- [ ] After the Store merge gate and successful required CI, merge the release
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
confirmation. PyPI needs its own manual `publish` confirmation. Neither inherits
approval from Store certification. Retain the accepted Store source/hash when
recording the later release tag's distinct source commit.

Website Store links/release facts require equivalent updates in EN/PL/DE/IT/JA,
the existing deployment checks and explicit owner approval of that candidate.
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
