# MSIX foundation verification

Date: 2026-12-20. PR: [#74](https://github.com/wrogistefan/enigma_m4/pull/74).
Source branch commit: `2170ab372720fa9a3eb014b5ebff7d3142cb4834`.
PR merge-ref build source: `b3b8672feb9206dea08d947b1f000d4a114140f3`.
These are different Git objects; do not relabel the artifact as built from a tag.

## Observed results

- [Full tests and quality](https://github.com/wrogistefan/enigma_m4/actions/runs/50641470919): successful, Python 3.10–3.14 across the configured OS matrix,
  desktop tests, lint/types/package build and coverage.
- [Existing Windows installer](https://github.com/wrogistefan/enigma_m4/actions/runs/50641471005): successful compilation, install, smoke and uninstall.
- [MSIX candidate](https://github.com/wrogistefan/enigma_m4/actions/runs/50641471013): successful Nuitka compilation, standalone smoke without Python on PATH,
  SDK verification, synthetic MakeAppx packaging and artifact upload.
- Downloaded candidate provenance and all its recorded file hashes were checked
  locally after the successful run.

Synthetic package: `Enigma-M4-TEST-ONLY-1.1.2.0-x64.msix`.
SHA-256: `b125f87fcba90a2f9a3b8f8211e17b05b87917a1ba82df7e3ecde6324f62bd92`.

## Limits and next step

This verifies the packaging foundation using the current 1.1.2 application.
It is not the 1.2.0 candidate, an installed-package test, WACK certification,
clean Windows 11 acceptance or Store publication. PR #74 was marked ready for
review after these results; no merge is implied by that state.

The focused follow-up branch `release/1.2.0-msix-acceptance` adds d2fa-derived
installed synthetic acceptance, WACK report interpretation and a Python-free
owner handoff. Compilation retains the verified Windows Server 2022/MSVC 2022
host. A dependent Windows Server 2025 job downloads the exact candidate and
performs installed acceptance, because minimum build 22000 cannot be installed
on Server 2022 (20348). The initial combined Server 2025 attempt failed because
the required MSVC 2022 was absent; no installed result is inferred from that run.
The installed CI host remains distinct from a clean owner Windows 11 machine.
