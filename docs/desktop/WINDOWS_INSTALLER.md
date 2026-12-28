# Windows installer

## Status and support target

The installer targets Windows 11 x64, installs per user without administrator
rights, and includes the Qt runtime, local artwork, and all four non-English
translation catalogs. English is the built-in source language. Release
publication is separate from build validation; follow the
[Windows download guide](WINDOWS_DOWNLOAD.md) and
[release procedure](../RELEASING.md#publishing-the-windows-desktop-app).
The installer enforces NT build 20348 so the Windows Server 2022 build runner
can validate installation; regular Windows 10 desktop builds are below this
floor.

The installer is unsigned. An unsigned build may trigger Windows SmartScreen
or an unknown-publisher warning, and some managed devices may block it.
On 2026-12-03, the maintainer approved public direct distribution without a
certificate and accepted this risk. Every public download must include its
SHA-256 checksum and build provenance. The Windows build workflow creates a
90-day validation artifact; a separate, manually confirmed release workflow
publishes the exact tested artifact. Signing can be reassessed separately for
a future Microsoft Store route.

## Build locally

Build on Windows with Python 3.13.11, PySide6 6.12.1, Visual Studio 2022
Build Tools (MSVC), and Inno Setup 6.7.3. The deployment spec pins Nuitka
4.4.4 for Qt 6.12 compatibility, selects MSVC explicitly, and allows Nuitka to download its required
dependency-analysis tool non-interactively during the build. Install the
project and pinned desktop runtime:

```powershell
python -m pip install ".[desktop]" "PySide6==6.12.1"
```

Install the pinned Inno Setup release, then configure the compiler path and
version before building:

```powershell
$env:ISCC_EXE = "C:\Program Files (x86)\Inno Setup 6\ISCC.exe"
$env:INNO_SETUP_VERSION = "6.7.3"
python scripts\build_windows_installer.py
```

The build produces `build\installer\Enigma-M4-Setup-<version>-x64.exe`, a
SHA-256 sidecar, and `provenance.json` with the artifact size, source commit,
tool versions, and signature status. The version comes from `pyproject.toml`.
For a version tag, CI requires the tag to equal `v<project-version>`.

Before compilation, prepare the same reviewed runtime notices and corresponding
source cache used by the MSIX channel:

```powershell
python -m scripts.runtime_legal --fetch
```

The build requires the documented exact Python/PySide6 versions, includes the
legal materials and Qt Base/SVG/PySide source archives, and rejects unintended
Qt PDF/Network/WebEngine modules and image/TLS plugin families. See
[runtime redistribution](RUNTIME_REDISTRIBUTION.md) for reproduction and limits.

For MSIX preparation, `python -m scripts.build_windows_installer --payload-only`
uses the same Nuitka build and resource checks but stops before Inno Setup.
It also records `build/windows/payload-manifest.json`, binding runtime file hashes
to the source commit/input fingerprint and build-tool versions. The existing
installer command continues through the EXE packaging path. See the
[MSIX release roadmap](MSIX_RELEASE_1_2_0.md) for additional candidate gates.

## Automated validation

The Windows installer workflow runs for pull requests, pushes to `main`, and
version tags on a Windows Server 2022 hosted runner. It pins the Python,
PySide6, Nuitka, and Inno Setup versions;
verifies Inno Setup's downloaded SHA-256; builds the standalone Qt application;
and packages it with Inno Setup.

On the fresh hosted Windows runner, the workflow installs the installer,
checks executable version metadata and the Start Menu shortcut, and runs the
installed application's `--package-smoke-test` with `python` and `py` absent
from `PATH`; only the app's bundled runtime directories and Windows `System32`
remain on it. That test loads all five UI languages, verifies
bundled art and Qt plugins, and checks reversible M3 and M4 processing. The
workflow then uninstalls the app and confirms the shortcut is removed while
the user's saved language preference remains.

This automated runner check is not a substitute for a manual clean Windows 11
test. The manual clean-machine result is recorded below. A missing SmartScreen
prompt in one test does not predict whether other users will see one.

## Manual Windows 11 check

On 2026-12-03, installer `1.0.1` from
[workflow run 47066931205](https://github.com/wrogistefan/enigma_m4/actions/runs/47066931205)
at source commit `52d2cbb5af3558221f4d688754e8e049ede4af5e` was installed to a
temporary directory on Windows 11 Home, build 26300. Its SHA-256 was
`82157702a27171506bdf5fc82ae18b4917adb04ec44fd9c70190ec4a71b0cd17`;
Authenticode reported `NotSigned`. No SmartScreen prompt was observed during
this test; this does not predict whether other users will see one.

The existing Enigma installation was present, so this was not a clean-machine
test. The temporary installation's Start Menu shortcut pointed to the test
directory, the app launched in the system-selected Polish language, and the M3
round trip produced `AAAAA` → `BDZGO` → `AAAAA`. The test copy was uninstalled;
the original installation, shortcuts, settings, and uninstall registration were
preserved. The desktop shortcut option was left unchecked to avoid replacing
the existing shortcut. M4 and all five languages passed the automated package
smoke test in the same workflow run. The separate clean-machine test below
completes the manual validation requirement.

On 2026-12-03, the maintainer also reported a successful install/use/uninstall
test on a separate physical machine with a clean Windows 11 installation.
It ran Windows 11 Home, version 10.0.26300, build 26300. The tested installer
was version `1.0.1` from
[workflow run 47071566254](https://github.com/wrogistefan/enigma_m4/actions/runs/47071566254),
with SHA-256
`3bfcf8c8d6c0154c9f3d9b77e7021732a4f4d119d653fdce42e5f6478c1316b1`.
Installation, launch, basic encryption/decryption, and uninstall passed. No
SmartScreen prompt was observed. This was a clean physical machine rather than
a VM.

## Version 1.1.1 validation and publication

On 2026-12-08 the maintainer reported that all requested checks passed for the
exact 1.1.1 candidate: clean Windows 11 x64 installation, launch, M3/M4 use and
uninstall, plus upgrade from 1.1.0 while preserving the language preference.
The reported Windows version was `6300.10075`; this string is recorded verbatim,
not independently normalized or verified. This is a maintainer-reported result.

- Source tag: `v1.1.1`
- Source commit: `6f7473a8d938e45702d47c2841da95ab199a5f98`
- [Installer run 48114559767](https://github.com/wrogistefan/enigma_m4/actions/runs/48114559767)
- SHA-256: `1063e40bfb86b8432bbc158345cfc8e8b843553bfab1b39bea136777909fd448`
- [Publication run 48117172922](https://github.com/wrogistefan/enigma_m4/actions/runs/48117172922)
- [Published release](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.1)

The tag-triggered build installed, smoke-tested without Python on PATH and
uninstalled successfully. Checksum, provenance and source-tag agreement were
verified locally before publication. The release asset's SHA-256 matches the
tested candidate. The installer remains unsigned.

## Licensing and signing

The installer presents the project MIT license and third-party notices. It
includes the LGPL-3.0 license text for the dynamically linked Qt runtime and
the Python Software Foundation license for the bundled Python runtime. The
Qt shared libraries remain replaceable in the installed application folder;
the notice records the corresponding Qt and PySide6 source locations.

No signing certificate or signing secret is configured. The installer and
application executable are unsigned, and no signing credentials are stored in
the repository. The maintainer has explicitly approved the unsigned-download
risk for direct distribution. This does not imply Microsoft Store approval or
publication; Store signing and submission requirements remain a separate
decision.
