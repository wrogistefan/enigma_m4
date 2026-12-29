# Enigma M4

[![Tests](https://github.com/wrogistefan/enigma_m4/actions/workflows/tests.yml/badge.svg)](https://github.com/wrogistefan/enigma_m4/actions/workflows/tests.yml)
[![Python 3.10–3.14](https://img.shields.io/badge/Python-3.10%E2%80%933.14-blue)](pyproject.toml)
[![Python source version 1.2.1](https://img.shields.io/badge/Python_source-1.2.1-teal)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Explore the Enigma M3 and naval M4 with an offline desktop application, an
optional terminal interface and a reusable Python simulator. Follow the signal,
change the machine settings and see how rotor movement changes each letter.

**[Visit Enigma.edu.pl](https://enigma.edu.pl/) ·
[Read the manual](docs/USER_MANUAL.md) ·
[Download for Windows](docs/desktop/WINDOWS_DOWNLOAD.md) ·
[Report an issue](https://github.com/wrogistefan/enigma_m4/issues)**

An educational historical simulator, not a tool for protecting confidential data.

## The desktop application

### M3 in the light theme

![Enigma M3 processing the synthetic message HELLO WORLD in English, light theme](docs/screenshots/enigma-desktop-m3-light.png)

### M4 in the dark theme

![Enigma M4 with its stationary Greek rotor, thin reflector and synthetic message output, dark theme](docs/screenshots/enigma-desktop-m4-dark.png)

The interface includes English, Polish, German, Italian and Japanese, light and
dark themes, optional ciphertext grouping and a rotor-stepping trace. Each
message starts from the configured initial state. Only the language preference
is saved; message text is not saved automatically.

Version 1.2.0 adds author/version information and an in-app license reader.

![The in-app license reader displaying the original MIT license](docs/screenshots/enigma-desktop-licenses.png)

These are source-application captures with synthetic input, not evidence of a
Store-delivered installation. See [capture details](docs/screenshots/README.md).

## Choose an installation

| Channel | Availability and requirements |
| --- | --- |
| Windows EXE | [GitHub Releases](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.2), Windows 11 x64; Python is bundled. The last verified published EXE is **1.1.2**. Check the asset version and [verify its checksum](docs/desktop/WINDOWS_DOWNLOAD.md). |
| Microsoft Store MSIX | **[1.2.0 available in Microsoft Store](https://apps.microsoft.com/detail/9MVBNPBJD0LR).** Public listing verified on 2026-12-29; Store-delivered installation verification remains pending. The accepted package is separate from the EXE. [Release status and acceptance evidence](docs/desktop/STORE_SUBMISSION_1_2_0.md). |
| Python package | [PyPI](https://pypi.org/project/enigma-m4/), Python 3.10+. **1.2.0 published and verified**, including a clean wheel installation. |
| Source checkout | Use this checkout to run the 1.2.1 Python source and optional interfaces. Instructions below. |

The direct-download EXE is unsigned and can trigger Windows security warnings.
Read the download guide before installation. Windows distributions work offline
after installation; no account or external processing service is required.
Store publication does not automatically publish an EXE or a Python package.
PyPI **1.2.0** and the [GitHub source release](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.2.0)
are published. The direct-download EXE remains 1.1.2 pending publication of the
owner-accepted 1.2.0 installer. See the [publication evidence](docs/desktop/review/RELEASE_1_2_0.md).

### Run from source

```bash
git clone https://github.com/wrogistefan/enigma_m4.git
cd enigma_m4
python -m venv .venv
```

Activate the virtual environment with `.venv\Scripts\Activate.ps1` in Windows
PowerShell, or `source .venv/bin/activate` on Linux/macOS. Then choose an interface:

```bash
# Desktop interface (PySide6)
python -m pip install -e ".[desktop]"
enigma-desktop

# Terminal interface (Textual)
python -m pip install -e ".[ui]"
enigma
```

The standalone Windows distribution targets Windows 11 x64. Installing the
desktop extra on another platform depends on that platform's Qt support;
native desktop acceptance described here concerns Windows.

For the core alone, use `python -m pip install -e .`. Installing/importing the
core does not require PySide6 or Textual.

## A first Python example

```python
from enigma import MachineConfig

settings = MachineConfig()
ciphertext = settings.process_text("HELLO")
assert ciphertext == "ILBDA"
assert settings.process_text(ciphertext) == "HELLO"
```

Each call starts from a fresh machine with the same configured initial state.
The default M3 uses rotors **III, II, I in right-to-left order**, reflector B,
positions A, A, A, zero-based ring settings 0, 0, 0, and no plugboard pairs.
Letters A–Z advance the rotors; other characters are preserved without stepping.
Use the [API reference](docs/API_REFERENCE.md) for explicit configuration and
message traces.

## What is modeled

- M3 with three moving rotors, selected from I–VIII, and compatible reflectors.
- M4 with three moving rotors, a stationary Beta or Gamma rotor and a thin
  reflector. The Greek rotor does not step during message processing.
- Ring settings, starting positions and up to ten disjoint plugboard pairs.
- Turnover and the middle rotor's double step, including both turnover windows
  of naval rotors VI–VIII.
- One shared processing service for the desktop, terminal and Python interfaces.

Tests cover component behavior, mechanical boundaries, independent reference
fixtures, message processing and interface integration. See the
[changelog](CHANGELOG.md) for the 1.1.2 stepping corrections and compatibility
limits when recovering text produced by earlier versions. Test coverage is
evidence about the implementation, not a security guarantee.

## Learn alongside the simulator

[Enigma.edu.pl](https://enigma.edu.pl/) offers the same learning material in
**[English](https://enigma.edu.pl/), [Polski](https://enigma.edu.pl/pl/),
[Deutsch](https://enigma.edu.pl/de/), [Italiano](https://enigma.edu.pl/it/)
and [日本語](https://enigma.edu.pl/ja/)**.

Start with [Enigma foundations](https://enigma.edu.pl/learn/enigma/), browse
[all articles and lessons](https://enigma.edu.pl/#reading), or work through
the [three practice lessons](https://enigma.edu.pl/#practice): repeated letters,
initial state and double-stepping. The website also covers the Polish
cryptologists, rotors and the story behind this simulator. An interactive
browser simulator and saved learning progress remain roadmap work.

## Documentation and development

| Document | Purpose |
| --- | --- |
| [User manual](docs/USER_MANUAL.md) | Installation, settings and interface walkthroughs |
| [API reference](docs/API_REFERENCE.md) | Python components and public configuration contracts |
| [Windows download guide](docs/desktop/WINDOWS_DOWNLOAD.md) | Requirements, checksums, installation and removal |
| [1.2.0 release checklist](docs/desktop/review/RELEASE_1_2_0.md) | Store confirmation, merge gate and separate EXE/PyPI gates |
| [Changelog](CHANGELOG.md) | Version changes and compatibility notes |
| [Roadmap](docs/ROADMAP.md) | Implemented, published and planned work |
| [Release guide](docs/RELEASING.md) | Existing build and manual publication procedures |
| [Website development](website/README.md) | Localized site development and deployment |

The simulator lives in `src/enigma/core`, machine data in `src/enigma/data`,
shared application services in `src/enigma`, and optional interfaces in
`src/enigma/desktop` and `src/enigma/ui`. Windows packaging is under `packaging`;
website source is under `website`. Generated output is not the source of fixes.

To run the existing Python checks:

```bash
python -m pip install -e ".[dev,ui,desktop]"
python -m pytest -q
```

Follow [repository contribution requirements](AGENTS.md). Keep changes focused,
use synthetic examples and preserve right-to-left rotor order, zero-based ring
settings and independent initial state for each message.

## Author, license and support

Created by **Łukasz Perek**. The project is distributed under the
[MIT license](LICENSE). Windows distributions also include the original
third-party notices and corresponding Qt/PySide sources; their licenses remain
separate. [Runtime redistribution details](docs/desktop/RUNTIME_REDISTRIBUTION.md).

You can support continued development through
[GitHub Sponsors](https://github.com/sponsors/wrogistefan),
[Ko-fi](https://ko-fi.com/lukaszperek) or
[Buy Me a Coffee](https://buymeacoffee.com/lukaszperek).
For help or reproducible bug reports, use
[GitHub Issues](https://github.com/wrogistefan/enigma_m4/issues) without including
private messages or personal data.
