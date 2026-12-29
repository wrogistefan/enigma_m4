# Release and Publishing Guide

## Microsoft Store / MSIX 1.2.0

Follow the [active Store release roadmap](desktop/MSIX_RELEASE_1_2_0.md).
MSIX is an additional channel; the EXE and PyPI publication gates below remain.
The staging script is a prototype, not a release publisher. Follow the d2fa
toolchain and [manual handoff](desktop/STORE_SUBMISSION_1_2_0.md); the owner
uploads and publishes through Partner Center. No Store API automation is used.
Certification and live availability require separately recorded evidence.
Partner Center reports Store availability for candidate `b333f49` in the owner's
2026-12-29 screenshot. The [public listing](https://apps.microsoft.com/detail/9MVBNPBJD0LR)
was verified; Store installation checks remain pending. The [1.2.0 release checklist](desktop/review/RELEASE_1_2_0.md)
records the owner's merge/publication authorization and separate EXE acceptance gate.
The owner has included **PyPI 1.2.0** in the release plan. Follow the checklist's
PyPI delivery steps under that authorization; the existing manual `publish`
workflow remains the publication mechanism. GitHub source and PyPI 1.2.0 are now
published. The owner subsequently confirmed exact EXE 1.2.0 acceptance; it is
now published by desktop workflow 52633789872. Python patch 1.2.1 corrects the
PyPI presentation and does not rebuild or relabel the accepted desktop packages.

## One-time PyPI setup

Configure a Trusted Publisher for the `enigma-m4` project on PyPI with:

- Owner: `wrogistefan`
- Repository: `enigma_m4`
- Workflow: `publish.yml`
- GitHub environment: `pypi`

Create the `pypi` environment in the GitHub repository settings. The workflow
uses GitHub's OIDC identity to publish; no PyPI API token or
`PYPI_API_TOKEN` repository secret is required.

Create a separate `desktop-release` environment and require reviewer approval
before enabling the desktop release workflow.

## Publishing a Python package

1. Update `project.version` in `pyproject.toml` and add release notes to
   `CHANGELOG.md`.
2. Open a release branch and merge it to `main` after the full required CI
   matrix passes.
3. Create and push an annotated tag whose name is the version prefixed with
   `v`, for example `v1.1.0`. The tag must point to a commit on `main`.
4. Run the `publish` workflow manually from `main`, provide the existing tag,
   and confirm publication. It checks that the tag matches the package
   version, builds the wheel and source distribution, validates them with
   Twine, and publishes them to PyPI through Trusted Publishing.

Tags do not publish to PyPI automatically. This keeps tag creation separate
from the explicit publishing decision. The `pypi` GitHub environment should
also require reviewer approval.

## Publishing the Windows desktop app

1. Follow the versioning and tagging steps above. The tag starts the Windows
   installer workflow, which builds, installs, smoke-tests, uninstalls, and
   uploads the installer, checksum, and provenance as a 90-day artifact.
2. Download that exact artifact and test the installer on a clean supported
   Windows 11 x64 machine. Verify its SHA-256, installation, launch, M3/M4
   operation, and uninstall. Record the test result and workflow run ID.
3. Run the `desktop-release` workflow manually from `main`, enter the tag and
   successful Windows installer run ID, and confirm both the clean-machine
   test and publication. The workflow checks that the run was successful for
   that exact tag, verifies the installer checksum and provenance, and
   publishes only those tested files to GitHub Releases.
   If a source/Python release already exists for the tag, it adds the installer,
   checksum and provenance without overwriting existing assets. Update the
   release notes to reflect the newly available desktop download after verifying
   its public files. Existing Python assets and their checksums remain unchanged.
4. To offer the Python package for the same version, run the separately gated
   `publish` workflow. Both workflows require the tag to match
   `pyproject.toml` and to point to a commit on `main`.

The `desktop-release` GitHub environment should require reviewer approval.
Creating a tag alone never publishes a GitHub Release or a PyPI package.
