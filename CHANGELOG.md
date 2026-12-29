# Changelog

## [Unreleased]

## [1.2.1] — 2026-12-30 (Python package presentation patch)

- Use a separate PyPI description focused on the Python API and Textual UI,
  with actual M3/M4 screenshots at release-tag-pinned absolute HTTPS PNG URLs.
- Preserve simulator behavior, APIs, dependencies and preference formats.
  The accepted Store and EXE distributions remain 1.2.0.
- Allow the gated desktop publisher to add an accepted installer to an existing
  source release without replacing its Python assets.

## Website and documentation updates

### Changed

- Refresh the 1.2.0 README, source UI screenshots and release documentation;
  record owner submission separately from certification and public availability.
- Publish five localized articles and three practice lessons on Enigma.edu.pl,
  organize the learning navigation and add optional project-support links.

- Add the owner-approved Enigma foundations article in all five website languages,
  with original signal diagrams, settings, double-stepping examples and references.

- Complete About, Roadmap and Projects in all five supported website languages,
  including equivalent-page navigation and sitemap coverage.

- Add substantive About, Roadmap and Projects pages in English and Polish,
  with navigation, equivalent-language switching and published-route sitemap entries.

- Begin the website-first platform roadmap with linked GitHub delivery issues.
- Extract shared localized page layout, header, footer, navigation and styles.
- Preserve locale when following brand/navigation links and provide language
  links without JavaScript; wrap narrow navigation and long headings.
- Link all website locales to the published Windows release and its matching
  verification guide; derive sitemap URLs from the configured site origin.
- Check indexed enigma.edu.pl output in the existing website CI workflow.


## [1.2.0] — 2026-12-29

Published on GitHub (source/wheel/sdist) and PyPI after owner authorization.
The Microsoft Store listing is public and was verified on 2026-12-29. Its
accepted MSIX source remains `b333f49`, separate from the later Python tag.
Store-delivered installation remains unverified. WACK has zero required failures
with the owner's accepted DPI warning and a disclosed optional static finding.
The accepted direct-download EXE remains 1.1.2 pending exact 1.2.0 installer
acceptance. See [publication evidence](docs/desktop/review/RELEASE_1_2_0.md).

### Added

- Show the installed package version and author in the Textual terminal UI,
  with a development-checkout fallback when package metadata is unavailable.

- Add translated About information with author, application/runtime versions and
  an in-app plain-text license viewer; preserve original notices and sources.

- Include verified Qt/PySide corresponding sources and upstream runtime notices,
  with a translated local license link and an explicit Qt dependency boundary.
- Align Windows PySide6 with desktop-2fa at 6.12.1 while retaining Nuitka/MSVC.

- Adapt desktop-2fa's synthetic installed acceptance, WACK XML checks and
  Python-free handoff bundle for Enigma, keeping real Store upload manual.

- Start the owner-requested 1.2.0 Microsoft Store roadmap with a five-language
  MSIX manifest and non-destructive prototype staging from the Windows payload.
  This does not constitute a built, certified or published Store release.
- Reuse desktop-2fa's pinned Microsoft SDK bootstrap and document the owner's
  manual Partner Center submission handoff without Store API automation.
- Add standalone Windows payload inventories, separate synthetic/Store MSIX
  candidates and a candidate-only CI workflow, preserving the Inno EXE channel.

### Build and compatibility

- Pin Windows Python 3.13.11 x64, PySide6/Qt 6.12.1 and Nuitka 4.4.4 with MSVC 2022.
- Keep deployment staging and cleanup inside the build directory; bound synthetic
  startup tests and preserve opt-in failure diagnostics.
- Preserve simulator/API/CLI behavior, settings keys and local-only message
  processing; no data-format migration is required.


## [1.1.2] — 2026-12-08

Published on PyPI and as a Windows EXE after full CI and owner-reported validation
of the exact tagged installer on Windows `26.300.10075` (reported verbatim).

### Fixed

- Advance the middle rotor only once when both moving pawls engage on the same
  keypress. Double-stepping still occurs across successive keypresses.
- Restore both M and Z turnover windows for naval rotors VI, VII and VIII,
  independently of ring settings, in M3 and M4 and through every UI adapter.
- Add literal mechanical regressions and independent M3/M4 cipher fixtures.

### Compatibility

- Ciphertext crossing the corrected boundaries can differ from 1.1.1 and earlier.
  Old ciphertext produced with erroneous stepping may require the original
  version for recovery; resetting initial settings alone cannot repair it.
- `Rotor` keeps its constructor signature and `step()` return meaning. `notch`
  now accepts distinct turnover letters; VI/VII/VIII constants contain `MZ`.
  Consumers assuming a single-letter `.notch` must use membership instead.
  No saved-message format or settings migration is required.


## [1.1.1] — 2026-12-08

Published as a Windows EXE update after owner-reported clean-machine and upgrade
validation of the exact tagged installer. Python package publication is separate.

### Changed

- Remove Advanced settings; expose all applicable machine settings from startup.
- Put labels above full-width fields, reduce header artwork, and use two-column
  actions to accommodate translated labels.
- Show the Greek rotor selector and its label only for M4, hiding both for M3.

### Fixed

- Prevent translated selector text from being squeezed by content-based sizing.
- Isolate desktop test preferences from the user's registry and add geometry
  coverage across five languages, both models, themes and window sizes.
- Settle Textual layout before calculating test click coordinates and assert
  that simulated clicks reach their target.

## [1.1.0] — 2026-12-03

### Added
- A native Windows desktop application with an installer, offline language
  catalogs, and beginner-friendly release documentation.
- A gated Windows release process that verifies the installer checksum,
  provenance, source tag, and clean-machine test before publication.

## [1.0.1] — 2026-11-29

### Fixed
- Replaced the Textual UI's separate Encrypt and Decrypt controls with one
  Process action, reflecting Enigma's reciprocal operation.
- Clarified that decryption requires the same settings and original starting
  rotor positions; updated UI tests and user documentation.

## [1.0.0] — 2026-11-29

First stable release of the Enigma M3/M4 simulator and optional Textual
interface.

### Added
- An immutable `MachineConfig` boundary for validated M3/M4 settings and fresh
  machine instances per message operation.
- An optional keyboard-first Textual application and `enigma` command. Install
  the interface with `python -m pip install "enigma-m4[ui]"`.
- M3/M4 setup, rotor and plugboard settings, encryption/decryption, visible
  rotor positions, and actionable validation feedback.
- Optional five-letter ciphertext grouping and per-key rotor stepping trace;
  default output remains ungrouped.
- Regression tests for two published Kriegsmarine M4 message excerpts.
- Textual Pilot interaction tests, including M4, keyboard shortcuts, empty
  input, validation, and narrow-terminal navigation.

### Improved
- Machine configuration validation and non-letter handling; spaces and
  punctuation do not advance the rotors.
- Documentation for installation, configuration, API, interface controls, and
  limitations.
- Modern SPDX license metadata to keep package builds free of setuptools warnings.
- CI across Python 3.10-3.14 on Windows, macOS, and Linux, with 100% source
  coverage and a built-wheel smoke test.

This is an educational historical simulator, not modern secure encryption
software.

## [0.4.0] — 2025-12-21
### Added
- Full support for the Kriegsmarine Enigma M4 machine.
- Greek rotors (Beta, Gamma) with correct non-rotating behavior.
- Thin reflectors (Thin B, Thin C) with historically accurate wiring.
- Complete M4 stepping logic (right/middle/left rotors only).
- Historical, flexible plugboard supporting:
  - dict format: {"A": "B"}
  - list of pairs: [("A", "B")]
  - Kriegsmarine format: "PO ML IU KZ"
  - dash format: "A-B C-D"
- Comprehensive M4 integration test suite:
  - Beta + Thin B canonical test
  - Gamma + Thin C canonical test
  - reversibility tests
  - ring-setting tests
  - plugboard tests
  - Kriegsmarine-style configuration test

### Improved
- Rotor stepping logic unified for M3 and M4.
- Code clarity and historical accuracy across core modules.
- Test suite stability and coverage.

### Fixed
- Import issues and indentation errors in rotor and plugboard modules.
- Incorrect assumptions in earlier M4 tests.


## v0.3.0-alpha — Stepping Logic Implemented
**Release date:** 2025-01-21

### Added
- Fully implemented rotor stepping logic for the Enigma M3
- Historically accurate double-stepping behaviour
- Unit tests verifying:
  - right rotor always steps
  - turnover (right rotor notch → middle rotor steps)
  - double-step (middle rotor notch → middle + left rotor step)
  - forced double-step scenario
- Updated README with version information and stepping milestone

### Notes
This release marks the first milestone where the mechanical heart of the Enigma is fully functional.  
Next step: implement the full electrical signal path (forward → reflector → backward).

---

## v0.2.0-alpha — Rotor, Reflector, Plugboard Core
**Release date:** 2025-01-15

### Added
- Rotor class with forward/backward mapping, ring settings, and notch logic
- Reflector class with involutive mapping and historical wirings
- Plugboard with validation and bidirectional swapping
- Initial unit tests for all core components

---

## v0.1.0-alpha — Project Initialization
**Release date:** 2025-01-10

### Added
- Project structure and repository setup
- Basic documentation
- CI configuration and coverage reporting
