# Windows runtime redistribution preparation

Updated: 2026-12-28. Branch: `release/1.2.0-runtime-legal`.
This is an engineering record, not a legal opinion, Store certification or a
claim that the final 1.2.0 package has passed native owner acceptance.

## Runtime scope and compatibility

The first 1.1.2 pipeline rehearsal contained Qt Network, Qt PDF, image-format and
TLS plugins even though the simulator uses local SVG artwork and standard
widgets. The deployment wrapper inherits Nuitka's sensible plugin families;
its spec list alone does not remove those defaults. The inspected upstream
[Nuitka 2.7.11 plugin](https://github.com/Nuitka/Nuitka/blob/2.7.11/nuitka/plugins/standard/PySidePyQtPlugin.py)
supports excluding those families explicitly.

The Windows build now pins PySide6/Qt 6.12.1, matching desktop-2fa, while retaining
Python 3.13.11 x64 and MSVC 2022. Nuitka is updated to the pinned stable 4.4.4
release after the 2.7.11 build failed Qt 6.12 initialization. The source/API optional dependency
range remains compatible. No API, cipher behavior, stored settings key or message
format migration is introduced. Existing settings remain managed by QSettings.

Qt Core/Gui/Widgets/Svg/SvgWidgets, the SVG icon engine, Windows platform plugins
and styles remain. Unused image-format/TLS plugin families and Qt Network/PDF/
WebEngine bindings are excluded. The build rejects unexpected Qt native modules
instead of silently widening this scope. Upstream source notice catalogs are
reference materials, so similarly named source paths are not treated as runtime
plugins. Packaged smoke must confirm that the real compiled app still runs.

This deliberately removes the unused Qt PDF/PDFium dependency from the intended
payload; Qt documents its [additional third-party licensing scope](https://doc.qt.io/qt-6.8/qtpdf-licensing.html).
Removal is established only by the actual successful final payload inventory,
not by the intended compiler flags alone.

## Retained notices and corresponding source

The d2fa-derived `import_qt_legal.py` reads only checksum-pinned official Qt Base,
Qt SVG and PySide/Shiboken 6.12.1 archives and preserves original license and
attribution bytes. `packaging/legal/runtime/manifest.json` binds the resulting
reviewed files to hashes; `.gitattributes` disables newline conversion for these
materials. Catalogs include unused upstream build/test/example code and are
explicitly a reference superset, not a precise runtime SBOM.

`runtime_legal.py --fetch` fills the ignored `build/license-sources` cache, checks
hashes and refuses altered cached sources. CI can reuse the same cache as d2fa.
Runtime code performs no downloads. Official complete source archives are placed
inside `enigma/desktop/legal/sources` in both EXE and MSIX payloads. Missing,
modified or undeclared reviewed legal materials fail the build.

The bundle includes LGPL/GPL texts, Qt third-party attributions, Python's combined
license/notices (including libffi and Microsoft Distributable Code notices), the
OpenSSL 3.0.18 license and the Nuitka 4.4.4 license plus its runtime exception.
The earlier Apache license text is retained as a reference, not a compiler pin.
Other components retain their
own terms; Microsoft DLLs are not relabeled as LGPL components. The final payload
manifest remains the exact shipped-file record.

The app shows a localized Qt/LGPLv3 notice and keyboard-accessible links to an
in-app About/license viewer. About identifies the author and version from the
bundled BUILD-INFO record; licenses are displayed as original plain text without
opening Explorer or fetching web content. The local legal folder remains in the
distribution and contains BUILD-INFO with the source
commit and build versions plus instructions for using compatible modified
libraries in an unpackaged build, without the developer's signing key. The
Store-signed WindowsApps installation remains immutable. No library-modification
or permitted debugging rights are removed by the application's MIT license.

This follows the same technical approach as d2fa and the Qt guidance on
[notices, corresponding source and installation information](https://www.qt.io/development/open-source-lgpl-obligations).
Review applicable distribution terms; these files alone do not prove compliance.

## Verification and release limits

- The updated compiler passed
  [MSIX candidate and installed acceptance run 52310688964](https://github.com/wrogistefan/enigma_m4/actions/runs/52310688964)
  and [EXE install/smoke/uninstall run 52310689021](https://github.com/wrogistefan/enigma_m4/actions/runs/52310689021).
  All PR #77 checks passed before merge. These runs used source version 1.1.2
  with the new runtime; final 1.2.0 packages still need their own results.

- Runs 52307217867 and 52308546206 compiled successfully but failed the bounded
  standalone smoke check. The latter preserves a hash-inventoried diagnostic
  payload: local reproduction showed Qt's platform-plugin initialization error.
  Qt debug output identified an ignored `PySide6.QtCore-postLoad` import failure
  for `QCoreApplication`. Nuitka's upstream
  [multi-phase module initialization issue](https://github.com/Nuitka/Nuitka/issues/3798)
  describes the same failure. The 4.4.4 compiler rebuild must pass before this
  release gate closes; changing the pin alone is not evidence of a fix.
- Nuitka 4.4.4's compiler uses AGPLv3 with an explicit
  [runtime library exception](https://github.com/Nuitka/Nuitka/blob/4.4.4/LICENSE-RUNTIME.txt)
  for compiled output. Both upstream texts are included unchanged and hashed.
  The compiler is used unmodified during building and is not shipped as an
  application service. This does not replace the final redistribution review.

- The first runtime CI builds stopped at PySide 6.12's deployment-directory
  safety check before compilation. The generated configuration now uses absolute
  build-directory paths and a copied entry point, keeping PySide cleanup inside
  `build/windows`. The safety check remains enabled; redirected output paths are
  rejected. A native rebuild is required before claiming a compiled candidate.

- Full local tests on Qt 6.12.1: 424 passed before the final runtime-scope
  regression addition; the changed legal/scope subset then passed 25 tests.
- Translated desktop/package tests passed 102 cases at each of 125/150/200%
  scale before the final encoding regression additions. The suite includes all
  five locales, themes and narrow layouts; offscreen checks are not native
  accessibility certification.
- Ruff lint/format and mypy passed. All three source archive hashes and the
  reviewed notice inventory were verified locally.
- Polish dark 640×400 and Japanese light 1240×800 source captures were visually
  inspected with Segoe UI/Japanese fonts explicitly loaded. A Windows pipeline
  encoding error in the two new translated messages was corrected and regression
  tests now reject replacement/question-mark characters in the new notice.
- Final EXE/MSIX compilation, actual trimmed runtime inventory, installed license
  visibility, offline smoke and clean-host/WACK results remain to be recorded
  against the new candidate. Previous 1.1.2 evidence is not relabeled.

Final 1.2.0 acceptance must include the translated license link, included source
archives and the replacement runtime in addition to the existing manual checklist.

Source-only visual review captures (not final installed-candidate Store assets):

- [Polish, dark, 640×400](review/runtime-qt612-pl-dark-source.png)
- [Japanese, light, 1240×800](review/runtime-qt612-ja-light-source.png)
