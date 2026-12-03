# Windows installer

## Status and support target

The Windows installer is currently a validation artifact, not a public
download. It targets Windows 11 x64, installs per user without administrator
rights, and includes the Qt runtime, local artwork, and all four non-English
translation catalogs. English is the built-in source language.
The installer enforces NT build 20348 so the Windows Server 2022 build runner
can validate installation; regular Windows 10 desktop builds are below this
floor.

The installer is unsigned. An unsigned build may trigger Windows SmartScreen
or an unknown-publisher warning, and some managed devices may block it.
On 2026-12-03, the maintainer approved public direct distribution without a
certificate and accepted this risk. Publish the installer with its SHA-256
checksum and build provenance; signing can be reassessed separately for a
future Microsoft Store route. The workflow currently uploads short-lived
validation artifacts only and does not create a GitHub Release. Do not publish
a download until clean Windows 11 install/use/uninstall validation is recorded.

## Build locally

Build on Windows with Python 3.13.11, PySide6 6.10.1, Visual Studio 2022
Build Tools (MSVC), and Inno Setup 6.7.3. The deployment spec pins Nuitka
2.7.11, selects MSVC explicitly, and allows Nuitka to download its required
dependency-analysis tool non-interactively during the build. Install the
project and pinned desktop runtime:

```powershell
python -m pip install ".[desktop]" "PySide6==6.10.1"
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

This automated runner check is not a manual clean Windows 11 VM test. Perform
and retain that manual install/use/uninstall evidence before offering the
installer publicly. Record whether SmartScreen appears and, if it does, the
exact warning text.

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
