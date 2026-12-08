![Python](https://img.shields.io/badge/Python-3.10%20%E2%80%93%203.14-blue)
![Tests](https://img.shields.io/badge/Tests-passing-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)
[![codecov](https://codecov.io/gh/wrogistefan/enigma_m4/branch/main/graph/badge.svg)](https://codecov.io/gh/wrogistefan/enigma_m4)
![Version](https://img.shields.io/badge/version-1.1.2-blue)

# 🔐 Enigma Machine Simulator (M3 → M4)

Enigma is evolving into an open educational platform for cryptography,
cybersecurity, networking, and computer systems. M3/M4 remains a supported
module. See the [approved strategy](docs/enigma-strategy-review.md) and
[delivery roadmap](docs/ROADMAP.md) for the phased plan and current status.

A modular Python simulator for the German **Enigma M3** and **Kriegsmarine M4**. Its core mechanics are covered by unit tests and published reference vectors.

This project emphasizes:

- correctness
- mechanical fidelity
- clean architecture
- testability
- extensibility

It is both a **learning tool** and a **professional portfolio project** demonstrating engineering discipline and historical accuracy.

## 📚 Documentation

- **[User Manual](https://github.com/wrogistefan/enigma_m4/blob/main/docs/USER_MANUAL.md)** - Complete guide for using the simulator
- **[API Reference](https://github.com/wrogistefan/enigma_m4/blob/main/docs/API_REFERENCE.md)** - Detailed API documentation
- **[Release notes](https://github.com/wrogistefan/enigma_m4/blob/main/CHANGELOG.md)** - Version history and 1.1.2 historical stepping corrections
- **[Roadmap](https://github.com/wrogistefan/enigma_m4/blob/main/docs/ROADMAP.md)** - Completed milestones and future direction
- **[Release and publishing guide](https://github.com/wrogistefan/enigma_m4/blob/main/docs/RELEASING.md)** - Maintainer steps for GitHub and PyPI releases
- **[Project website](website/README.md)** - Multilingual Astro landing page and deployment workflow

## 🚀 Quick Start

```python
from enigma import MachineConfig

config = MachineConfig()
ciphertext = config.process_text("HELLO")
```

`MachineConfig` validates M3/M4 settings and starts each message operation from
the configured rotor positions. See the [user manual](https://github.com/wrogistefan/enigma_m4/blob/main/docs/USER_MANUAL.md).

The optional Windows desktop app is available with
`python -m pip install "enigma-m4[desktop]"`, then launch it with
`enigma-desktop`. The existing `enigma` command continues to launch the
Textual interface. The desktop app follows the system language by default,
supports English, Polish, German, Italian, and Japanese, and remembers an
explicit language choice without saving message text.
Download the Windows desktop installer from
[GitHub Releases](https://github.com/wrogistefan/enigma_m4/releases/latest).
It is an unsigned Windows 11 x64 installer; review the
[download and safety guide](docs/desktop/WINDOWS_DOWNLOAD.md) before installing.

## Screenshots

The keyboard-driven Textual interface supports both M3 and M4. Grouped output
and per-key rotor stepping are optional and off by default.

**M3 — standard message workflow**

![Enigma M3 terminal interface showing machine settings, message processing, and ciphertext](https://raw.githubusercontent.com/wrogistefan/enigma_m4/v1.0.1/docs/screenshots/enigma-m3-workflow.svg)

**M4 — grouped ciphertext and rotor stepping trace**

![Enigma M4 terminal interface showing thin reflector configuration, grouped output, and rotor trace](https://raw.githubusercontent.com/wrogistefan/enigma_m4/v1.0.1/docs/screenshots/enigma-m4-stepping.svg)

### Desktop application

The Windows app is distributed as a direct download from
[GitHub Releases](https://github.com/wrogistefan/enigma_m4/releases/latest).
It works offline, supports Windows 11 x64, and includes English, Polish,
German, Italian, and Japanese. The installer is unsigned and may show a
Windows security warning; see the [download guide](docs/desktop/WINDOWS_DOWNLOAD.md).

**M3 — light theme**

![Enigma desktop application showing an M3 message processed in the light theme](docs/screenshots/enigma-desktop-m3-light.png)

**M4 — dark theme**

![Enigma desktop application showing M4 configuration and processed output in the dark theme](docs/screenshots/enigma-desktop-m4-dark.png)

## 📦 Installation

Install from PyPI:

```bash
pip install enigma-m4
```

Or install from source:

```bash
git clone https://github.com/wrogistefan/enigma_m4.git
cd enigma_m4
pip install -e .
```

Install the optional Textual terminal interface and launch it with:

```bash
python -m pip install "enigma-m4[ui]"
enigma
```

---

# ✨ Features

### 🧠 Core Capabilities
- Full **M3** support (rotors I–VIII, reflectors A/B/C)
- Full **M4** support (III–II–I + Greek rotor)
- Greek rotors: **Beta**, **Gamma**
- Thin reflectors: **Thin B**, **Thin C**
- Historically accurate **stepping** and **double‑stepping**
- Ring settings (Ringstellung)
- Rotor positions (Grundstellung)
- Plugboard (Steckerbrett) with validation
- Full reversibility (Enigma property)
- Optional keyboard-first Textual terminal UI with rotor trace and grouping
  controls (`enigma-m4[ui]`)

### 🔌 Historical Plugboard
Supports all historically used formats:

```python
{"A": "B"}  # dict
[("A", "B"), ("C", "D")]  # list of pairs
"PO ML IU KZ"  # Kriegsmarine format
"A-B C-D"  # dash format
```

Up to **10 pairs**, matching real Enigma constraints.

---

# 🧩 Architecture Overview

The machine is composed of independent, testable components:

```
Plugboard
   ↓
Right Rotor → Middle Rotor → Left Rotor → Greek Rotor (M4)
   ↓             ↓              ↓             ↓
                     Reflector
   ↑             ↑              ↑             ↑
Right Rotor ← Middle Rotor ← Left Rotor ← Greek Rotor
   ↑
Plugboard
```

### 🔧 Components

#### 🔌 Plugboard
- Bidirectional letter swapping  
- Full validation  
- Historical 10‑pair limit  
- API: `swap(char)`

#### ⚙ Rotors
- Forward & backward signal path  
- Ring setting  
- Rotor position  
- Notch logic  
- `step()` rotation  
- Includes:
  - I, II, III, IV, V  
  - VI, VII, VIII (Kriegsmarine)  
  - Beta, Gamma (M4 static rotors)

#### 🪞 Reflectors
- Involutive mapping  
- No fixed points  
- Includes:
  - A, B, C  
  - Thin B, Thin C (M4)

#### 🖥 EnigmaMachine
- Correct stepping logic (M3 + M4)
- Double‑stepping implemented
- Full signal path implemented
- Plugboard integration
- Reversible encryption

---

# 📁 Project Structure

```
enigma_m4/
├── pyproject.toml
├── README.md
├── CHANGELOG.md
├── MANIFEST.in
├── LICENSE
├── docs/
│   ├── USER_MANUAL.md
│   ├── API_REFERENCE.md
│   ├── ROADMAP.md
│   ├── RELEASING.md
│   ├── desktop/
│   │   └── WINDOWS_INSTALLER.md
│   └── screenshots/
│       ├── enigma-desktop-m3-light.png
│       ├── enigma-desktop-m4-dark.png
│       ├── enigma-m3-workflow.svg
│       └── enigma-m4-stepping.svg
├── packaging/
│   └── windows/
│       ├── Enigma.iss
│       ├── desktop_entry.py
│       └── pysidedeploy.spec
├── scripts/
│   └── build_windows_installer.py
├── src/
│   └── enigma/
│       ├── __init__.py
│       ├── core/
│       │   ├── __init__.py
│       │   ├── rotor.py
│       │   ├── reflector.py
│       │   ├── plugboard.py
│       │   └── machine.py
│       ├── data/
│       │   ├── __init__.py
│       │   ├── rotors.py
│       │   └── reflectors.py
│       └── ui/
│           ├── __init__.py
│           ├── app.py
│           ├── cli.py
│           └── formatting.py
└── tests/
    ├── __init__.py
    ├── test_rotor.py
    ├── test_reflector.py
    ├── test_plugboard.py
    ├── test_machine.py
    ├── test_rotors.py
    ├── test_reflectors.py
    ├── test_integration.py
    ├── test_integration_m4.py
    ├── test_integration_m4_historical.py
    ├── test_config.py
    ├── test_textual_app.py
    └── test_ui_formatting.py
```

---

# 📖 Documentation

For detailed usage, API information, and planned work:

- **[📋 User Manual](https://github.com/wrogistefan/enigma_m4/blob/v1.0.1/docs/USER_MANUAL.md)** - Complete guide including installation, configuration, and examples
- **[🔧 API Reference](https://github.com/wrogistefan/enigma_m4/blob/v1.0.1/docs/API_REFERENCE.md)** - Detailed documentation of all classes and methods
- **[🗺 Roadmap](https://github.com/wrogistefan/enigma_m4/blob/v1.0.1/docs/ROADMAP.md)** - Completed milestones and future direction

---

# 🧪 Testing

Run all tests:

```
pytest -q
```

The test suite includes:

- unit tests for rotors, reflectors, and plugboard
- M3 reference vector `AAAAA` → `BDZGO`
- M4 integration, stepping, and reversibility tests
- two published Kriegsmarine M4 message excerpts with documented key settings
- validation tests for machine configuration and components
- Textual Pilot tests for M3/M4 setup, reciprocal message processing, and controls
- 100% measured source coverage across supported CI runtimes

---

# 🗺 Roadmap

The M3/M4 core and the first keyboard-first [Textual terminal UI](docs/USER_MANUAL.md#textual-terminal-interface)
are implemented. The UI is optional; installing or importing the simulator core
does not require Textual.

This is an educational historical simulator, not modern secure encryption software.

---

# 📜 License

This project is licensed under the [MIT License](LICENSE).

---

# 👤 About the Author

**Łukasz Perek** — Python developer focused on clean architecture, cryptography, and historically inspired engineering.

Based in **Syracuse, Sicily**, transitioning into full‑time software engineering and AI‑driven development.

Specializes in:

- Python (OOP, CLI tools, packaging, testing)
- Clean, modular architecture
- Cryptographic systems & historical computing
- CI/CD (GitHub Actions, linting, coverage)
- Documentation & developer experience

This Enigma simulator is part of his public portfolio — a demonstration of engineering discipline, historical accuracy, and modern Python design.

If you find this project interesting or useful, feel free to ⭐ the repository.

---

# 🔗 Connect

[![GitHub](https://img.shields.io/badge/GitHub-Profile-black?logo=github)](https://github.com/wrogistefan)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profile-blue?logo=linkedin)](https://www.linkedin.com/in/lukaszperek)
