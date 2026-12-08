# Release 1.1.2: historical stepping corrections

Status: Windows EXE and PyPI 1.1.2 are published. The owner reported all requested
tests passed for the exact tagged installer on Windows `26.300.10075` (verbatim).
Website publication is tracked separately in #64.

Tracker: [#64](https://github.com/wrogistefan/enigma_m4/issues/64).
Mechanical findings, sources and compatibility:
[stepping analysis](../../engineering/ENIGMA_STEPPING_ANALYSIS.md).

The release corrects simultaneous-notch stepping and both M/Z turnover windows
for VI/VII/VIII in the shared M3/M4 core. GUI layout and installer identity are
unchanged. Existing language preferences should survive an upgrade. Ciphertext
produced by the previous erroneous mechanism can require the original version
for recovery; this must remain visible in release notes.

## Evidence before tagging

- 365 local tests passed on Windows/Python 3.13.11, with 100% configured coverage.
- 28,080 per-key cipher/window pairs matched independent py-enigma 1.0.2.
- Ruff lint/format and Mypy passed; wheel and source distribution built, both
  mechanical fixes passed against the built wheel and fixtures were included
  in the source distribution.
- The full source-patch matrix passed in run 48153599049, attempt 2. Four macOS
  jobs were retried for unavailable ARM64 runner capacity, not failed tests.
- Release CI repeated the ARM64 capacity problem. The macOS matrix now uses
  GitHub's documented `macos-26-intel` runner, preserving all five Python versions,
  tests and the coverage gate. This validates Intel macOS; it does not claim a
  fresh full ARM64 matrix for the release metadata commit. The original source
  patch completed its ARM64 matrix before merging.

## Exact Windows candidate checklist

Completed: the owner confirmed all tests below passed for installer run
[48159742608](https://github.com/wrogistefan/enigma_m4/actions/runs/48159742608),
artifact 16215053869. This is owner-reported manual validation, separate from CI.
Windows edition was not supplied; no additional version details are inferred.

- Source/tag: `ac576406b0ed8a94a1eb1e9a7703cd9c3ed71d5b`, `v1.1.2`.
- Installer: `Enigma-M4-Setup-1.1.2-x64.exe`, 22,784,559 bytes.
- SHA-256: `debecfa87ba1066d3355eb4361c5ec92e14ba90ef5a96b73e3362e2f2de2d742`.
- Windows publication: [workflow 48161527114](https://github.com/wrogistefan/enigma_m4/actions/runs/48161527114).
- PyPI publication: [workflow 48159745492](https://github.com/wrogistefan/enigma_m4/actions/runs/48159745492).
  Both public Python artifacts were downloaded and their SHA-256 values verified;
  a clean venv installed the public wheel and passed M3/M4/mechanical smoke checks.

Retained checklist for audit and future releases:

Record tag, source commit, workflow/artifact IDs, installer SHA-256 and the
reported Windows edition/version/build before confirming desktop publication.
The 1.1.1 manual test does not validate this new installer.

1. On clean Windows 11 x64, verify the new checksum; install and launch 1.1.2.
2. With M3, rotors **III, II, I right-to-left**, rings **0,0,0**, positions
   **V,E,A**, reflector B and no plugs, process A. Final positions must be
   **W,F,B right-to-left** (operator view BFW).
3. With M3, rotors **VI, II, I right-to-left**, rings **0,0,0**, positions
   **M,A,A**, reflector B and no plugs, process A. Final positions must be
   **N,B,A right-to-left** (operator view ABN).
4. Confirm default M3 AAAAA → BDZGO and fresh-state decryption; M4 operation
   and stationary Greek rotor; Greek selector visibility only in M4.
5. Check EN/PL/DE/IT/JA and uninstall normally.
6. With the same candidate, upgrade from 1.1.1 and verify preserved language,
   no duplicate app registration and both corrected mechanical examples.

After those results are recorded, use the existing desktop-release workflow
with the exact tagged installer run. PyPI uses the separately authorized publish
workflow. Update all five website languages only with verified publication facts.
