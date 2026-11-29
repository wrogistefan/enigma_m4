![Python](https://img.shields.io/badge/Python-3.10%20%E2%80%93%203.14-blue)
![Tests](https://img.shields.io/badge/Tests-passing-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)
[![codecov](https://codecov.io/gh/wrogistefan/enigma_m4/branch/main/graph/badge.svg)](https://codecov.io/gh/wrogistefan/enigma_m4)

# 🔐 Enigma Machine Simulator (M3 → M4)

A modular Python simulator for the German **Enigma M3** and **Kriegsmarine M4**. Its core mechanics are covered by unit tests and published reference vectors.

This project emphasizes:

- correctness
- mechanical fidelity
- clean architecture
- testability
- extensibility

It is both a **learning tool** and a **professional portfolio project** demonstrating engineering discipline and historical accuracy.

## 📚 Documentation

- **[User Manual](docs/USER_MANUAL.md)** - Complete guide for using the simulator
- **[API Reference](docs/API_REFERENCE.md)** - Detailed API documentation
- **[Roadmap](docs/ROADMAP.md)** - Planned Textual terminal interface and milestones

## 🚀 Quick Start

```python
from enigma.core.machine import EnigmaMachine
from enigma.core.rotor import Rotor
from enigma.core.reflector import Reflector
from enigma.core.plugboard import Plugboard
from enigma.data.rotors import ROTOR_I, ROTOR_II, ROTOR_III
from enigma.data.reflectors import REFLECTOR_B

# Create components
rotors = [
    Rotor(*ROTOR_III, position="A"),
    Rotor(*ROTOR_II, position="A"),
    Rotor(*ROTOR_I, position="A"),
]
reflector = Reflector(REFLECTOR_B)
plugboard = Plugboard()

# Create machine and encrypt
machine = EnigmaMachine(rotors, reflector, plugboard)
encrypted = machine.encode_letter("H")
```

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
├── LICENSE
├── docs/
│   ├── USER_MANUAL.md
│   ├── API_REFERENCE.md
│   └── ROADMAP.md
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
│       └── utils/
│           ├── __init__.py
│           ├── cli/
│           │   ├── __init__.py
│           │   └── main.py
│           └── gui/
│               ├── __init__.py
│               └── app.py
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
```

---

# 📖 Documentation

For detailed usage, API information, and planned work:

- **[📋 User Manual](docs/USER_MANUAL.md)** - Complete guide including installation, configuration, and examples
- **[🔧 API Reference](docs/API_REFERENCE.md)** - Detailed documentation of all classes and methods
- **[🗺 Roadmap](docs/ROADMAP.md)** - UI direction, milestones, and acceptance criteria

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

---

# 🗺 Roadmap

The M3/M4 core is implemented. The CLI and GUI packages are placeholders rather
than working user interfaces. The next proposed interface is a keyboard-first
[Textual TUI](docs/ROADMAP.md).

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
