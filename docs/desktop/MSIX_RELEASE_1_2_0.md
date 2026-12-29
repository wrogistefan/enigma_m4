# Enigma M4 1.2.0: Microsoft Store release roadmap

Updated: 2026-12-29. Status: Partner Center reports Store availability in the
owner's screenshot; public listing verified, Store installation checks pending. See the
[1.2.0 merge and publication checklist](review/RELEASE_1_2_0.md).
The owner requested MSIX and full Store publication, superseding the earlier
Store deferral. Target product version: **1.2.0**, MSIX version **1.2.0.0**.
Source metadata is now 1.2.0 for the final candidate build. Earlier 1.1.2
rehearsals remain separate evidence and are not final-version acceptance.
Foundation #74, installed acceptance #75, runtime/legal #77, candidate #79,
About/license viewer #80 and DPI manifest #81 are merged. Candidate `b333f49`
passed compiled/installed CI and native owner acceptance. WACK remains WARNING:
zero required failures; the owner accepts the DPI warning as non-blocking after
real-device testing. The optional static blocked-executable finding remains
disclosed. See [the exact candidate evidence](review/OWNER_ACCEPTANCE_B333F49.md)
and [runtime redistribution](RUNTIME_REDISTRIBUTION.md). Five-language listing
drafts from #76 are merged; privacy pages from #78 are published and checked.
Real-identity candidate builds are now blocked unless source metadata is exactly
1.2.0; only synthetic rehearsals may use 1.1.2. See the
[review dispositions](review/MSIX_REVIEW_DISPOSITIONS.md) for the shared gate,
publisher validation and checksum verification contract. Artifact names include
product version, identity mode, source SHA and attempt.

## Delivery approach

Reuse the desktop-2fa delivery sequence, adapted to Enigma's existing
PySide6/Nuitka standalone build rather than its PyInstaller implementation.
Retain the Inno Setup direct-download channel and the UI-independent simulator.
Do not change cipher behavior, public APIs, message handling or preferences.
Use the existing approved SVG artwork for package icons.

Owner clarification (2026-12-20): follow the desktop-2fa implementation and
handoff process using its existing tool set. **The owner uploads and publishes
manually in Partner Center.** Do not introduce Store API automation, API
credentials, a new packaging product or a separate publishing service.

The inspected reference implementation is the sibling `desktop-2fa` repository:
`docs/msix-release.md`, `docs/store-submission.md`,
`scripts/bootstrap_msix_tools.ps1`, `scripts/windows_msix.py`,
`scripts/msix_handoff.py`, `packaging/msix/build.ps1`,
`packaging/msix/ACCEPTANCE.md` and `.github/workflows/store-msix.yml`.
Adapt application-specific behavior; do not copy authenticator data tests or
replace Enigma's Nuitka compiler with PyInstaller.

### Tool set and handoff contract

- Keep the existing Python, PowerShell, PySide6/Nuitka and Inno Setup build.
- Reuse desktop-2fa's exact SDK bootstrap script and pinned Microsoft Windows
  SDK BuildTools 10.0.26100.9457. It provides MakeAppx and SignTool under ignored
  `build/tooling`, with SHA-256 and Microsoft Authenticode validation. WACK is
  the same Microsoft acceptance tool used in d2fa; it is not in BuildTools.
- Reuse a matching cached SDK archive when available; the bootstrap must still
  verify its pinned checksum. No machine-wide SDK install is needed for packing.
- Follow the d2fa split between a synthetic test identity and real Store
  identity, separate unsigned candidates and a Python-free acceptance ZIP.
  The candidate builder supports both identity modes. A focused follow-up
  branch adds the installed test helper and Python-free handoff from d2fa.
  The staging-only prototype is not an acceptance package.
- Deliver the final unsigned Store MSIX, SHA-256, source/tool provenance,
  listing material, screenshots and reviewer notes to the owner. The acceptance
  bundle and synthetic package are test artifacts, not Store uploads.
- The owner performs upload, listing/rating/market configuration, review
  submission and publication manually. Record their actual outcome and verify
  the public listing afterwards. There is no Store API access prerequisite.

The initial Partner Center screenshot showed a draft Enigma M4 product; the
owner's latest screenshot (2026-12-29) reports the product available in Store.
`packaging/msix/store-identity.json` records its visible package name, publisher
and display name. Compare these values with Partner Center before upload.
The Store ID and package SID are not manifest identity fields and are not
required to build the package. No account credentials belong in the repository.

## Milestones and acceptance

| Step | Deliverable and completion evidence | Status |
| --- | --- | --- |
| S1: baseline | Inspect Enigma and desktop-2fa release pipelines; record identity and owner direction | Inspected; identity transcribed, portal comparison pending |
| S2: prototype | Five-language full-trust x64 manifest, approved-artwork icons, legal resources, safe staging | Staging tests and MakeAppx schema/assets check passed with a non-runnable synthetic payload |
| S3: candidate build | Refactor standalone build reuse without changing EXE behavior; reuse d2fa SDK bootstrap; MakeAppx validation; clean-source and payload inventory checks; source/tool provenance and SHA-256 | Final 1.2.0 candidate b333f49 built; both identities, full payload hashes, provenance and acceptance ZIP verified |
| S4: compatibility | Install, launch from Start, update, uninstall and coexistence with EXE on disposable Windows 11 x64; record actual preference behavior and exact artifact hash | Synthetic CI and native manual acceptance passed; installed inventory, normal-user process identity and uninstall confirmed; update/coexistence not established by these reports |
| S5: quality | Full required CI, packaged smoke test, WACK report, translated native UI/accessibility review, resource and dependency review | Candidate CI and native owner acceptance passed; WACK WARNING with owner-accepted DPI disposition; optional static finding disclosed; no independent accessibility certification claimed |
| S6: Store submission kit | EN/PL/DE/IT/JA descriptions, release notes, screenshots, support/privacy URLs, age ratings, availability and restricted-capability explanation | Five-language listing draft prepared; five privacy pages published and checked; final candidate screenshots and owner portal choices pending |
| S7: release | Version/changelog synchronization, reviewed source/tag, immutable tested MSIX and EXE artifacts, gated existing GitHub/PyPI publication | Annotated v1.2.0 source tag, GitHub source release and PyPI published/verified; MSIX unchanged; owner accepted exact EXE 1.2.0, published by run 52633789872; Python 1.2.1 is a presentation-only patch |
| S8: certification | Owner manually uploads exact candidate in Partner Center, completes submission and publishes after certification; record actual results | Owner's 2026-12-29 Partner Center screenshot reports the product currently available in Microsoft Store; detailed certification report not supplied |
| S9: public verification | Verify public listing and Store install/update; update all five website locales through existing Website workflow and check live result | Public listing HTTP 200/product/publisher verified; five-language website announcement published in run 52630795807; all 70 live pages/SEO and 30 browser views verified; Store installation/update unverified |

Work can begin today; Microsoft controls certification timing. A local package,
green CI or a draft listing does not establish Store publication.

Historical prototype verification: 27 tests passed across MSIX preparation, inventory/candidate
boundaries and existing Windows release verification. Synthetic staging exercised
XML generation, icon dimensions and license inclusion; invalid identities,
versions, destructive destinations and modified/extra/missing payload files were
rejected. Ruff lint/format and diff whitespace checks passed. Windows derived
the expected package family from the configured Name/Publisher successfully.
MakeAppx 10.0.26100.9457 packed the synthetic schema fixture successfully with
validation enabled. The fixture contains a deliberately non-runnable executable;
this validates schema/assets, not Enigma execution, installation or certification.
At that prototype stage, executable build, installed lifecycle and WACK were
not established. Later compiled/installed results supersede that limitation;
The candidate evidence linked above supersedes this historical WACK-pending state.
The full local regression suite subsequently passed: **388 tests**, using
`python -m pytest -q -p no:cacheprovider`. This is a local source-test result;
remote CI, real compiled payload and installed acceptance remain pending.

Toolchain alignment verification: the copied SDK bootstrap is byte-identical
to desktop-2fa by SHA-256 and passes PowerShell syntax parsing. It ran
successfully using d2fa's locally cached SDK archive, validated the pinned
archive hash and Microsoft signatures, and prepared MakeAppx/SignTool under
Enigma's ignored build directory. This is toolchain preparation, not package
validation or certification.

## Candidate build and review branch

Implementation branch: `release/1.2.0-msix-foundation`. Keep installed acceptance,
listing materials and final release changes on focused follow-up branches after
this foundation is reviewed. Preserve unrelated local files.

From a committed checkout with the documented existing MSVC/Nuitka toolchain:

```powershell
python -m scripts.build_windows_installer --payload-only
if ($LASTEXITCODE -ne 0) { throw 'Standalone build failed' }
./packaging/msix/build.ps1 -TestIdentity
./packaging/msix/build.ps1 -IdentityFile packaging/msix/store-identity.json
```

Run each command only after the preceding one succeeds. Both candidates consume
the same successful build inventory, reject modified payloads and dirty sources,
verify the SDK against its pinned archive and publish a new immutable candidate
directory under `dist/msix`. Provenance, manifest, inventory and SHA256SUMS travel
with each package. Source version is currently 1.1.2; these pipeline validation
candidates are not the planned 1.2.0 release and must not be relabeled as it.

The dedicated `Store MSIX candidate` workflow runs synthetic mode on relevant
PRs and offers manual synthetic/real-identity candidate builds. It never submits
to Store or publishes a release. Its standalone smoke uses the bundled runtime
without Python on PATH; installed-package acceptance is still a separate gate.
The foundation workflow passed remotely; see the
[foundation evidence](review/MSIX_FOUNDATION.md). The acceptance follow-up moves
installed acceptance to a dependent Windows Server 2025 job to meet the package
minimum, retains compilation on Windows Server 2022/MSVC 2022, and adds
synthetic signed installation/smoke/removal plus WACK parser regression tests.
Those additional installed checks require their own successful CI result.
They subsequently passed in run 50650029863; the
[installed evidence record](review/MSIX_INSTALLED_ACCEPTANCE.md) identifies exact
unsigned/signed test bytes and the report, including unperformed GUI/WACK checks.
The first acceptance CI attempt (50649599358) failed before compilation because
MSVC 2022 was absent from Server 2025. The split build/install jobs address that
host mismatch without changing or installing a new compiler.

## Python-free owner acceptance

`python -m scripts.msix_handoff --store <candidate-directory> --synthetic
<candidate-directory>` verifies two candidates from the same current clean
source/build, checks their internal manifest identities and recorded hashes,
and produces an immutable ZIP plus outer SHA-256 under `dist/msix-handoff`.
Only explicitly selected files are included; unrelated files and private keys
in candidate directories are excluded.

The ZIP includes the verified SDK archive, both unsigned identities, PowerShell
helpers, a launcher pinning the synthetic package hash and the
[acceptance checklist](../../packaging/msix/ACCEPTANCE.md). No Python is needed
on the receiving test machine. Real-identity manual workflow mode builds both
identities and assembles this handoff. It still never uploads to Partner Center.
Installed tests and certificate trust changes run only on a disposable account/
VM, never automatically on the owner's working system. WACK XML regression tests
do not establish a WACK result for the package.

Acceptance-branch local verification: **401 tests passed**, Ruff lint/format
passed, PowerShell syntax parsing passed for all four acceptance/report/cleanup
scripts, and synthetic WACK XML regressions passed. Installed helper execution
is reserved for the disposable CI runner or the owner's designated test VM.

## Prototype commands

Prepare the same SDK tools as desktop-2fa, from the repository root:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/bootstrap_msix_tools.ps1
```

The script is copied unchanged from desktop-2fa. It verifies the pinned SDK
archive and Microsoft signatures; it does not install certificates, enable
Developer Mode or submit anything to the Store. WACK and installed acceptance
remain separate steps, as in the reference repository.

First build the existing standalone payload with the documented Windows build
toolchain in [WINDOWS_INSTALLER.md](WINDOWS_INSTALLER.md). Then, from the root:

```powershell
python -m scripts.prepare_msix --payload build/windows/Enigma.dist --destination build/msix/prototype-1 --version 1.2.0.0
```

This command deliberately stages a prototype only. It accepts a separate version
to explore packaging before bumping product metadata; **do not submit this
prototype as a 1.2.0 release**. S3 must verify the executable's product version,
translations, runtime DLLs, payload inventory and clean source commit before
producing a release artifact. Choose a new destination for each run; existing
directories are never deleted or overwritten.

Using the MakeAppx executable prepared by the shared bootstrap, the next
validation is:

```powershell
$makeAppx = Join-Path (Get-Location) 'build/tooling/windows-sdk-10.0.26100.9457/bin/10.0.26100.0/x64/makeappx.exe'
& $makeAppx pack /d build/msix/prototype-1 /p build/msix/Enigma-M4-prototype.msix
if ($LASTEXITCODE -ne 0) { throw 'MSIX validation failed' }
```

Do not disable MakeAppx validation. Record the SDK version and actual Windows
build. The manifest's MaxVersionTested is an initial baseline, not evidence that
this release has been tested on that OS. Confirm it for the candidate.

## Compatibility, data and threat review

- Windows 11 x64 is the initial Store scope. No ARM64 or Windows 10 validation
  is claimed. Keep the existing EXE's platform policy independent.
- Only `runFullTrust` is declared for the existing Python/Qt Win32 GUI. Explain
  this to Store reviewers; it does not request administrator execution or
  establish AppContainer isolation. No new service, updater or network API.
- Treat WindowsApps as immutable. Verify resource resolution and Qt plugins
  without a development Python installation, and check shell identity before
  adding any AppUserModelID override.
- Preserve QSettings keys. MSIX registry virtualization/reset/uninstall may
  affect preference visibility and retention. Record actual behavior; do not
  automatically copy/delete existing EXE preferences or user messages.
- No data format migration is planned. Independent EXE/MSIX installations may
  coexist; Windows manages Store-channel updates, not existing EXE installs.
- Use synthetic inputs and isolated test preferences. Never package user state,
  private keys, credentials, message text, caches or developer configuration.
- Keep project, Qt/LGPL and Python notices. Review redistributed dependency
  obligations and clean-host runtime DLL resolution before acceptance.
- Store processing signs distributed MSIX packages. Local signed-install tests
  require a matching development certificate on a disposable host; do not
  install trust certificates or change the owner's installed applications.

Native acceptance covers EN/PL/DE/IT/JA, M3/M4, light/dark, narrow/wide windows,
100/125/150/200% scaling, keyboard focus and screen-reader labels. Preserve
existing regression tests. Record results for the exact submitted package.

## Submission and publication evidence

Prepare listings from existing behavior, clearly identifying a historical
educational simulator rather than modern data protection. Verify support and
privacy pages before advertising their URLs. Do not copy desktop-2fa privacy
claims or vault-related capability justification into Enigma.

Retain source commit/tag, dependency/tool versions, package inventory, hashes,
CI run IDs, WACK output, installed acceptance, submission identifier,
certification result and public listing URL. The owner performs the final upload
and publication in their authenticated Partner Center session. Agent access to
Partner Center and Store API configuration are not required. Use the
[manual submission checklist](STORE_SUBMISSION_1_2_0.md) for the handoff.

## Microsoft references

- [Manual desktop packaging](https://learn.microsoft.com/en-us/windows/msix/desktop/desktop-to-uwp-manual-conversion)
- [MakeAppx validation and packaging](https://learn.microsoft.com/en-us/windows/msix/package/create-app-package-with-makeappx-tool)
- [Store identity, versioning and signing requirements](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msix/app-package-requirements)
- [Packaged desktop filesystem and registry behavior](https://learn.microsoft.com/en-us/windows/uwp/porting/desktop-to-uwp-behind-the-scenes)
