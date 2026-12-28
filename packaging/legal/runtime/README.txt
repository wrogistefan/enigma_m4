Enigma M4 - runtime licenses and corresponding sources

Enigma M4 is licensed under the MIT License. This Windows distribution uses
Qt 6.12.1, PySide6 and Shiboken under the GNU LGPL version 3 option. Original
LGPL/GPL license texts and upstream third-party notices are retained under
upstream/. Other components keep their own licenses; the Qt license does not
relicense Python, OpenSSL, libffi or Microsoft runtime libraries.

sources/ contains the complete official Qt Base, Qt SVG and PySide/Shiboken
6.12.1 source archives corresponding to this build. SOURCE-INDEX files record
their origin and SHA-256. The upstream notice catalogs are reference supersets,
including unused upstream build/test/example code, not an exact runtime SBOM.
The candidate payload manifest records the exact shipped binary/resource set.

The Windows app's Licenses and sources link displays these documents in the app.
The About tab identifies the author, application version and runtime versions.
The original documents and source archives remain included in this directory.
BUILD-INFO.json
identifies the application source commit and build versions. The application
source is available at https://github.com/wrogistefan/enigma_m4 and at that exact
Git commit. Preserve both the source commit and this candidate's hashes when
reproducing a build; do not relabel an earlier artifact.

MODIFYING AND INSTALLING A VERSION WITH MODIFIED LIBRARIES

The Qt, PySide and Shiboken DLL/PYD libraries remain separate shared libraries.
The app's license does not prohibit modifying those libraries or reverse
engineering the application to debug such modifications, as permitted by the
applicable library licenses. A developer signing key or activation service is
not needed for an unpackaged build.

1. Obtain the application source at the BUILD-INFO.json commit and the included
   corresponding library sources. The repository's docs/desktop/WINDOWS_INSTALLER.md
   documents Python 3.13.11 x64, MSVC 2022 and the pinned PySide6/Nuitka toolchain.
2. Build compatible modified Qt/PySide/Shiboken shared libraries using the
   upstream source build instructions shipped with those archives. Keep the
   architecture and compatible ABI and dependencies; arbitrary replacement
   versions are not guaranteed to be compatible.
3. Use your modified Qt/PySide build in a Python environment, install the app
   source and run enigma-desktop, or build the standalone app with
   python -m scripts.build_windows_installer --payload-only. The corresponding
   source archive checks still identify the official reference sources; retain
   and document your modifications separately.
4. Run the resulting build/windows/Enigma.dist/Enigma.exe from a user-writable
   directory with its runtime and plugin layout intact. Compatible modified
   shared libraries may replace the matching shared-library files in this
   unpackaged directory. Preserve the license and source materials.

The Store-signed WindowsApps installation is immutable. Use an unpackaged build
as above, or package/sign your modified version with your own identity and
trusted test certificate. You do not need the Enigma developer's certificate.
Do not overwrite a Store-signed package or claim that your modified build has
the original Store publisher's signature. Additional platform terms must not
remove rights granted by the relevant open-source licenses.

Python's combined license/notices include the Python runtime, bundled libffi and
Microsoft Distributable Code notices. OpenSSL 3.0.18's original license is retained
separately. Microsoft DLLs retain Microsoft's redistribution terms and are not
covered by the LGPL grant. Runtime behavior and Store certification still need
separate testing; these materials are not a certification or legal opinion.
