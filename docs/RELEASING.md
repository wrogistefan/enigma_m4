# Release and Publishing Guide

## One-time PyPI setup

Configure a Trusted Publisher for the `enigma-m4` project on PyPI with:

- Owner: `wrogistefan`
- Repository: `enigma_m4`
- Workflow: `publish.yml`
- GitHub environment: `pypi`

Create the `pypi` environment in the GitHub repository settings. The workflow
uses GitHub's OIDC identity to publish; no PyPI API token or
`PYPI_API_TOKEN` repository secret is required.

## Publishing a release

1. Update `project.version` in `pyproject.toml` and add release notes to
   `CHANGELOG.md`.
2. Open a release branch and merge it to `main` after the full required CI
   matrix passes.
3. Create and push an annotated tag whose name is the version prefixed with
   `v`, for example `v1.0.0`.
4. The `publish` workflow checks that the tag matches the package version,
   builds the wheel and source distribution, validates them with Twine, and
   publishes them to PyPI through Trusted Publishing.
5. Create a GitHub Release for the tag and attach the wheel and source
   distribution.

To retry a release, run the `publish` workflow from `main` and provide the
existing tag in the `release_tag` input. The workflow checks out that tag and
revalidates its package version before publishing.
