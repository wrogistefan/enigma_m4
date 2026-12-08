# Windows GUI update: owner review

Status: GUI and version 1.1.1 release preparation approved by the owner on
2026-12-08, after hiding the Greek rotor selector and label for M3. The published
installer is now 1.1.1, published after the owner reported all requested manual
tests passed on Windows `6300.10075` (version string as reported).

## Proposed appearance

Screenshots are rendered from the actual local PySide6 implementation, using
synthetic text. They are offscreen Qt renders, not a clean-machine installer test.

### Polish M3, light theme

![Proposed Polish M3 interface in light theme](proposed-pl-m3-light.png)

### Polish M4, dark theme

![Proposed Polish M4 interface in dark theme](proposed-pl-m4-dark.png)

### German M4, narrow window

![Proposed German M4 interface in a narrow window](proposed-de-m4-narrow.png)

## Changes for approval

- All configuration is available from startup; Advanced settings is removed.
- Labels sit above full-width fields and selectors.
- The Greek rotor selector and its label appear only for M4; M3 hides both.
- A smaller header gives more space to the workspace.
- Actions use two columns to accommodate translated labels.
- Narrow windows stack settings and messages with vertical scrolling.
- Grouping and trace controls are always available; the trace output remains optional.

Cipher behavior, field semantics, CLI/API, installer identity and the five
interface languages remain compatible. Message text is not persisted.

Recorded local baseline: 230 Python tests passed, with 98 desktop/localization/
package tests at each of 125/150/200% scale. These results do not replace native
keyboard, popup, accessibility, upgrade or candidate-installer validation.

After the owner-requested M3 visibility correction, all 81 desktop tests and
Ruff checks passed. Coverage includes M3/M4 switching and translated layouts
in both themes at three window sizes. The three screenshots above were refreshed.

Release preparation: all 230 tests passed locally with the configured 100%
coverage gate (the existing configuration excludes desktop UI from coverage).
The Textual interaction tests now settle layout before measuring click positions
and assert that clicks hit their intended button. All 15 Textual tests passed
locally after this change; remote Windows/Python 3.11 verification also passed.

The local preview launcher is `build/gui-review/review.py`. It uses separate
INI preferences so it does not change installed-app language settings. The
launcher and its preference files are local ignored build artifacts.

## Release sequence (completed for 1.1.1)

1. Put the approved GUI patch and regression tests in a focused desktop PR.
2. Resolve or reproduce the existing Textual click-test CI failure before the
   desktop release; do not describe the failed run as passing.
3. Prepare 1.1.1 version metadata and release notes; keep EXE/Inno Setup packaging.
4. Pass required CI and validate the exact installer, including upgrade from
   1.1.0, installed M3/M4 behavior, languages, checksum, provenance and uninstall.
5. Publish only through the existing desktop release workflow after candidate
   validation and release approval. No MSIX or Store submission is included.

The owner approved this GUI and proceeding with the release. Approval does not
replace validation of the exact candidate installer on clean Windows 11.
