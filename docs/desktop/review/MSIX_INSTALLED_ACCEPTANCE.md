# Synthetic MSIX installed CI acceptance

Date: 2026-12-20. PR: [#75](https://github.com/wrogistefan/enigma_m4/pull/75).
Branch implementation commit: `e9e4506`.

## Successful execution

- [Tests, full configured OS/Python matrix and quality](https://github.com/wrogistefan/enigma_m4/actions/runs/50650029818): successful.
- [Candidate compilation and installed acceptance](https://github.com/wrogistefan/enigma_m4/actions/runs/50650029863): successful.
- Compilation used the existing Windows Server 2022/MSVC 2022 toolchain.
- A dependent Windows Server 2025 job downloaded that candidate, prepared the
  pinned SDK, signed a separate synthetic test copy, installed it, checked its
  inventory and ran the bundled application's package smoke without Python on
  PATH, then uninstalled it.
- The job log explicitly confirms: synthetic package and both recorded
  certificate entries are absent after cleanup.

## Downloaded report

| Field | Observed value |
| --- | --- |
| Windows version | `10.0.26100.0` |
| Package version | `1.1.2.0` (pipeline rehearsal) |
| Installed inventory | true |
| Packaged smoke | true |
| Uninstall | true |
| GUI/manual acceptance | false; not performed in SkipGui mode |
| Process package identity | false; not checked in SkipGui mode |
| WACK | not run |

Unsigned synthetic MSIX SHA-256:
`d676e3997f6e98282f337fd16cec9635cd94aeadeb97b0acdbc1ab601d74aac2`.

Signed synthetic test-copy SHA-256:
`ebeb6af952d0c37fa5f456eaac2d1330178fa1fe24fd5f41dc972f731d930d1d`.

Downloaded installed-report SHA-256:
`8553b0cfd23ff2ecc6b3164fa121a9c2742256089799e7f75f957b597534b628`.

The raw report and signed test copy remain local/CI artifacts, rather than
committed machine/account-specific material. No signing private key is exported.

## Limits

This verifies the helpers and installed pipeline for the recorded 1.1.2
rehearsal bytes. It does not establish final 1.2.0 acceptance, a clean host
without developer tools, normal unelevated Start activation, accessibility,
update/interruption handling, WACK certification or Store-signed installation.
Those require their own recorded results. The owner still operates Store
submission/publication manually.

The earlier run 50649599358 failed before compilation because Server 2025
lacked the required MSVC 2022. Splitting compilation and installation hosts
resolved that failure without introducing a different compiler.
