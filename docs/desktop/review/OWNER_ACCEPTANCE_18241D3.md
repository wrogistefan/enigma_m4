# Owner acceptance: candidate 18241d3

Recorded on 2026-12-28. This evidence concerns the previous 1.2.0.0 candidate,
not packages rebuilt after the requested About/license-viewer changes.

## Artifact binding

- Source commit: `18241d3970321330239d144a8d48f489fc66c367`.
- Original unsigned synthetic MSIX SHA-256:
  `9d8d3316a7520b4d67af6b2f1aef322a11c70fcc542f6ce0a44aa523ac4bd89d`.
  This matches the package inside the supplied acceptance ZIP.
- Signed test copy SHA-256:
  `988f8584669cad643846efad6f1cdcfadcf2e5f2bf23706c3a5ffc65fd332b0c`.
- Installed-report JSON SHA-256:
  `092356e9b572e9cd79e82fbb6929f8bfad3f8c5ad3938a1d7e830f5ad18f60a3`.
- WACK XML SHA-256:
  `dd2a721359eabf25c25f332fcee73117f1d3a73bc8a7098b9a2aaf3b4f4bb3ee`.

Raw owner reports remain in the ignored local acceptance directory; they are
not uploaded because reports can contain machine/account paths. No screenshot
of the owner's Windows account information is included in this repository.

## Actual results

The owner reported a clean Windows 11 machine, successful GUI/languages/offline
operation and removal of the test package and certificates. The supplied Windows
information identifies version 26H2, build 26300.10253; the JSON records the less
specific `10.0.26300.0`. Do not infer the revision from that JSON alone.

The JSON confirms installed inventory, normal unelevated GUI, process package
identity, manual acceptance and uninstall. `packaged_smoke` is false because this
was the manual GUI path, not the separate SkipGui smoke mode.

WACK completed 24 tests with exit code zero and overall **WARNING**:

- Required failures: 0; required warnings: 1.
- Optional failures: 1; warnings: 1.
- Required test 92, DPIAwarenessValidation: WACK could not process Enigma.exe
  and reported that the app was not DPI aware. Inspect the embedded executable
  manifest and retest; Qt source-level scaling checks do not resolve this finding.
- Optional test 88, blocked executables: static references in Python/Qt/OpenSSL,
  the executable and compressed corresponding-source archives. The report lists
  process-launch APIs and matching strings. These findings do not establish that
  simulator actions execute those commands; they still need a recorded final
  disposition and may be examined during Store certification. Do not remove
  required source/license material or suppress the test to obtain a green result.

This is not a clean WACK PASS or Microsoft Store certification.

## Owner-requested revision

Add discoverable author/version information and display license documents inside
the app instead of opening a directory. Keep original legal texts and source
archives in the distribution. Changed package bytes require fresh hashes,
installed acceptance and WACK evidence; do not reuse this report for that build.
