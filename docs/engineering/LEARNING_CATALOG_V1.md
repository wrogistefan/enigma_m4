# Learning catalog v1: validation contract

Status: implemented contract candidate for #45; not a migrated production
catalog, completed learning journey or publication authorization.
Branch: `website/learning-catalog-validation`.

The dependency-free validator in `website/scripts/lib/learning-catalog.mjs`
accepts `{ schemaVersion: 1, items: [...] }`. Each item records a stable `id`,
`kind` (lesson/path/project/article), `status` (draft/review/published), `level`,
positive integer `durationMinutes` and content `revision`, ISO calendar `updated`,
`authors`, `reviewers`, HTTPS `sources` with titles, and relationships:
`prerequisites`, ordered `steps`, `related`, nullable `next`.

Each translation contains `title`, observable `outcome`, `assessment` and a
locale-correct `href` under `/learn/` or `/{locale}/learn/`. This first slice
intentionally supports learning routes only, not platform/download routes.
Published items require all five locales and reviewer attribution. Reviewers
are credited people/roles, not an automatic claim of specialist certification.
Draft/review items may have partial translations and yield no public routes.
Duplicate IDs/routes, broken relationships, self references, prerequisite cycles
and public references to unpublished items fail validation. Reciprocal related
reading is allowed. Validation checks structure, not truth or teaching quality.

## Compatibility and next slice

This module does not replace `EnigmaLesson`, article frontmatter, the existing
published-route registry, sitemap or language selectors. There are no new pages,
storage, dependencies, processing APIs or simulator changes. Existing URLs and
generated output remain compatible. The current published site continues using
its already tested registry; `learningRoutes` returns candidates only and is
not connected to rendering or publication.

Next, populate a separately reviewed catalog from existing five-language
materials, without inventing outcomes, assessments or reviewer endorsements.
Then cross-check candidate routes against built pages before switching registry
consumers. #45 stays open until that integration and remaining acceptance checks
are complete. No new historical prose is authored in this slice.

Local verification completed on 2026-12-29: Astro checked 67 files with zero
diagnostics; Prettier passed; the generated-site suite built and checked all
55 existing pages, including 15 recent article routes. All 17 catalog contract
tests and both existing Worker tests passed. No browser review was needed for
this non-rendered contract slice. Nothing was deployed.

Catalog schema version and content revision are distinct. Future saved progress
must use a separately versioned format keyed by stable item ID and reviewed
content revision; changing titles/locales must not change identity. Do not store
messages or answers automatically. No learner progress format is introduced
here, so no user-data migration is needed. A future format requires explicit
reset/migration rules and device-local storage disclosure before implementation.

## Verification

Run `node --test scripts/check-learning-catalog.mjs` from `website`.
The fixtures are synthetic and never imported into site content. They cover
valid five-language candidates, exclusion of partial reviews, invalid metadata,
draft references, duplicate identity/routes and prerequisite versus related
cycles. Existing generated-site and worker checks remain necessary for any
future integration. Owner approval is required before website publication.
