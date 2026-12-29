# Enigma Machine Simulator User Manual

Python source/PyPI version: **1.2.1**; desktop Store/EXE: **1.2.0**. The [Microsoft Store listing](https://apps.microsoft.com/detail/9MVBNPBJD0LR)
is public (verified 2026-12-29); Store-delivered installation remains unverified.
The owner-accepted direct-download EXE is **1.2.0**. See the
[publication record](desktop/review/RELEASE_1_2_0.md).

## What is the Enigma Machine?

The Enigma machine was a cipher device used by Nazi Germany during World War II for secure communication. It implemented a polyalphabetic substitution cipher with rotor-based encryption, making it extremely difficult to break without the correct settings.

This simulator models the Enigma M3 (Heer/Luftwaffe) and M4 (Kriegsmarine) machines, including rotor stepping, ring settings, plugboard connections, and reflectors. It is an educational historical simulator, not modern secure encryption software.

## Installation

### Windows desktop app

The Store MSIX and the direct-download EXE are separate distribution channels.
Get version 1.2.0 from [Microsoft Store](https://apps.microsoft.com/detail/9MVBNPBJD0LR),
or use the separately verified EXE 1.2.0 below.

Download the Windows 11 x64 installer from
[GitHub Releases](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.2.0).
The installer includes the runtime and works offline; Python is not required.
It is unsigned and may trigger a Windows security warning. Read the
[Windows download and safety guide](desktop/WINDOWS_DOWNLOAD.md), including
the SHA-256 verification steps, before installing.

The installer installs per-user. To update, run the installer from a newer
release. Uninstall from **Settings > Apps > Installed apps** or the Start Menu.

### Python package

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

## Textual Terminal Interface

The information line below the header shows the installed package version and
author, Łukasz Perek. It stays visible when scrolling and wraps in narrow
terminals. An uninstalled source checkout shows `Development checkout` when
package metadata is unavailable; an editable installation reports its installed
metadata version. The terminal interface currently uses English labels.

The terminal UI is an optional dependency. Install it from PyPI with:

```bash
python -m pip install "enigma-m4[ui]"
enigma
```

For a source checkout, install the extra with `python -m pip install -e ".[ui]"`.
The base package and core API remain usable without Textual.

## Windows Desktop Interface

The optional PySide6 desktop interface is launched separately from the
terminal command:

```bash
python -m pip install "enigma-m4[desktop]"
enigma-desktop
```

For a source checkout, install it with `python -m pip install -e ".[desktop]"`.
The interface selects the closest supported system language (English, Polish,
German, Italian, or Japanese), with English as the fallback. The same
**Process** action is used for both encryption and decryption; use identical
machine settings and starting rotor positions to recover a message.
An explicit language choice is remembered across launches; choose **System
default** to follow the operating-system language again. The desktop app saves
only this language preference, never message text. It is an educational
historical simulator, not software for modern secure encryption.

All machine settings are visible from startup; there is no Advanced settings
section. Labels sit above full-width fields, and the workspace switches to a
single column in narrower windows. Scroll vertically to reach the remaining
settings on shorter screens. The Greek rotor stays visible but is disabled for
M3. Output grouping and the stepping-trace switch are always available; the
trace result is shown only when requested.

The app starts with an M3 setup. Choose M3 or M4, enter the three moving rotor
names from right to left (for example `III,II,I`), and provide matching
comma-separated ring settings and start positions. For M4, also select Beta or
Gamma, use a thin reflector, and add the Greek rotor's ring setting and position
as the fourth values. Plugboard settings accept formats such as `PO ML` or
`A-B C-D`.

Enter a message and choose **Process**. Enigma uses the same operation for
encryption and decryption. To decrypt a message, enter the ciphertext and use
the same machine settings and starting rotor positions. Each operation starts
from the configured rotor positions; the displayed positions update to show
where the machine ended. Spaces and punctuation are preserved and do not step
the rotors. `Ctrl+Enter` processes the message, and `Ctrl+L` clears the message,
output, and trace.

Two optional display controls leave default output unchanged:

- **Group ciphertext in blocks of five** inserts spaces between groups of five
  consecutive A-Z letters. Existing spaces and punctuation are preserved.
- **Show rotor stepping** adds a trace line for each A-Z keypress, with the
  input letter, rotor positions before and after stepping, and output letter.
  Spaces, punctuation, and other characters do not appear in the trace.

Rotor positions are shown right-to-left; the M4 Greek rotor remains stationary,
as on the historical machine. The trace is intentionally per keypress and may
be long for large messages.

## Quick Start

Here's a basic example to encrypt a message:

```python
from enigma.core.machine import EnigmaMachine
from enigma.core.rotor import Rotor
from enigma.core.reflector import Reflector
from enigma.core.plugboard import Plugboard
from enigma.data.rotors import ROTOR_I, ROTOR_II, ROTOR_III
from enigma.data.reflectors import REFLECTOR_B

# Create components
rotor_right = Rotor(*ROTOR_III, ring_setting=0, position="A")
rotor_middle = Rotor(*ROTOR_II, ring_setting=0, position="A")
rotor_left = Rotor(*ROTOR_I, ring_setting=0, position="A")
reflector = Reflector(REFLECTOR_B)
plugboard = Plugboard({"A": "B", "C": "D"})  # Simple plugboard

# Create machine
machine = EnigmaMachine([rotor_right, rotor_middle, rotor_left], reflector, plugboard)

# Encrypt a message
plaintext = "HELLO"
ciphertext = ""
for char in plaintext:
    ciphertext += machine.encode_letter(char)

print(f"Encrypted: {ciphertext}")
```

For an immutable, reusable configuration that creates a fresh machine for every
message operation, use `MachineConfig`. Use `process_message()` when you also
need the final rotor positions or a per-key stepping trace:

```python
from enigma import MachineConfig, process_message

config = MachineConfig(
    rotor_names=("III", "II", "I"),
    reflector="B",
    ring_settings=(0, 0, 0),
    positions=("A", "A", "A"),
    plugboard="PO ML",
)
result = process_message(config, "Hello, world!", include_trace=True)
print(result.text)
print(result.final_positions)
print(result.trace)
```

Settings are ordered right-to-left. Both `process_message()` and
`MachineConfig.process_text()` start from the configured positions on every
call, so they can process matching ciphertext back to plaintext with the same
configuration. `process_message()` returns the output text, final positions,
and optionally a per-key trace. Trace collection is disabled by default and
does not affect the result. Non-A-Z characters are preserved and do not
advance the rotors. For M4, specify four ring settings and positions, with the
Greek rotor's values last, and use a thin reflector.

## Configuring Rotors

### Basic Rotor Setup

Each rotor has:
- **Wiring**: The internal letter substitution mapping
- **Notch**: Position that triggers the next rotor to step
- **Ring setting**: Offset for the internal wiring (0-25)
- **Position**: Current rotor position (A-Z)

```python
from enigma.data.rotors import ROTOR_I

# Create rotor with default settings
rotor = Rotor(*ROTOR_I)  # ring_setting=0, position="A"

# Or specify settings
rotor = Rotor(*ROTOR_I, ring_setting=5, position="B")
```

### Available Rotors

#### M3 Rotors (I-V)
- `ROTOR_I`: Wehrmacht/Luftwaffe rotor I
- `ROTOR_II`: Wehrmacht/Luftwaffe rotor II
- `ROTOR_III`: Wehrmacht/Luftwaffe rotor III
- `ROTOR_IV`: Wehrmacht/Luftwaffe rotor IV
- `ROTOR_V`: Wehrmacht/Luftwaffe rotor V

#### Kriegsmarine Rotors (VI-VIII)
- `ROTOR_VI`: Kriegsmarine rotor VI
- `ROTOR_VII`: Kriegsmarine rotor VII
- `ROTOR_VIII`: Kriegsmarine rotor VIII

#### M4 Greek Rotors
- `ROTOR_BETA`: Greek rotor Beta (static, doesn't rotate)
- `ROTOR_GAMMA`: Greek rotor Gamma (static, doesn't rotate)

## Configuring Reflectors

Reflectors provide the "reflection" that makes Enigma self-reciprocal (encrypting twice returns the original text).

```python
from enigma.data.reflectors import REFLECTOR_B

reflector = Reflector(REFLECTOR_B)
```

### Available Reflectors

#### M3 Reflectors
- `REFLECTOR_A`: Reflector A
- `REFLECTOR_B`: Reflector B
- `REFLECTOR_C`: Reflector C

#### M4 Thin Reflectors
- `REFLECTOR_B_THIN`: Thin reflector B
- `REFLECTOR_C_THIN`: Thin reflector C

## Configuring Ring Settings

Ring settings offset the rotor's internal wiring:

```python
# Ring setting of 1 rotates the wiring by one position
rotor = Rotor(*ROTOR_I, ring_setting=1, position="A")
```

Ring settings range from 0-25 (0 = no offset, 25 = 25 positions offset).

## Configuring Rotor Positions

Rotor positions determine the initial alignment:

```python
# Start with rotor at position "B"
rotor = Rotor(*ROTOR_I, position="B")
```

Positions are letters A-Z.

## Configuring the Plugboard

The plugboard swaps letters before and after rotor encryption:

```python
# Dictionary format
plugboard = Plugboard({"A": "B", "C": "D"})

# List of pairs
plugboard = Plugboard([("A", "B"), ("C", "D")])

# Kriegsmarine string format
plugboard = Plugboard("PO ML IU KZ")

# Dash format
plugboard = Plugboard("A-B C-D")

# Compact format
plugboard = Plugboard("AB CD EF")
```

**Historical limit**: Maximum 10 pairs.

## Using Enigma M3

The machine API expects rotors from right to left. The standard reference
configuration therefore uses III-II-I in the list:

```python
from enigma.core.machine import EnigmaMachine
from enigma.core.rotor import Rotor
from enigma.core.reflector import Reflector
from enigma.core.plugboard import Plugboard
from enigma.data.rotors import ROTOR_I, ROTOR_II, ROTOR_III
from enigma.data.reflectors import REFLECTOR_B

# Create 3 rotors
rotors = [
    Rotor(*ROTOR_III, position="A"),  # Right
    Rotor(*ROTOR_II, position="A"),  # Middle
    Rotor(*ROTOR_I, position="A"),  # Left
]

reflector = Reflector(REFLECTOR_B)
plugboard = Plugboard([])  # No connections

machine = EnigmaMachine(rotors, reflector, plugboard)
```

## Using Enigma M4

The M4 adds a 4th Greek rotor that doesn't rotate, placed between the left rotor and reflector.

```python
from enigma.data.rotors import ROTOR_BETA
from enigma.data.reflectors import REFLECTOR_B_THIN

# Create 4 rotors: Right, Middle, Left, Greek
rotors = [
    Rotor(*ROTOR_III, position="A"),  # Right
    Rotor(*ROTOR_II, position="A"),  # Middle
    Rotor(*ROTOR_I, position="A"),  # Left
    Rotor(*ROTOR_BETA, position="A"),  # Greek (static)
]

reflector = Reflector(REFLECTOR_B_THIN)
plugboard = Plugboard([])

machine = EnigmaMachine(rotors, reflector, plugboard)
```

## Enigma's Reciprocal Operation

The machine has one operation, used for both encryption and decryption. The
result depends on the input and the machine's settings and initial rotor
positions.

### Process a Letter

```python
# The same operation encodes one letter; each A-Z keypress advances the moving rotors
output_letter = machine.encode_letter("H")
```

### Process a Message

```python
def process_message(machine, message):
    output = ""
    for char in message:
        normalized = char.upper()
        if len(normalized) == 1 and "A" <= normalized <= "Z":
            output += machine.encode_letter(normalized)
        else:
            output += char  # Preserve non-letters
    return output


plaintext = "HELLO WORLD"
initial_positions = tuple(rotor.position for rotor in machine.rotors)
ciphertext = process_message(machine, plaintext)
```

To recover the plaintext, restore the same initial positions and process the
ciphertext with the same operation and settings:

```python
for rotor, position in zip(machine.rotors, initial_positions):
    rotor.position = position
recovered = process_message(machine, ciphertext)
assert recovered == plaintext
```

For independent operations, creating a fresh machine with the same settings is
preferable to resetting the positions manually. Include the Greek rotor's
display position when restoring an M4 machine. The Textual UI's **Process**
button always uses this same operation; it has no separate encryption or
decryption mode.

## Historical Accuracy

This simulator implements:

- **Authentic rotor stepping**: Right rotor steps every keypress, middle steps at turnover, double-stepping when middle is at its notch
- **Correct signal path**: Plugboard → Rotors (forward) → Reflector → Rotors (backward) → Plugboard
- **Historical rotor wirings**: Exact reproductions of real Enigma rotors
- **Plugboard constraints**: Maximum 10 pairs, no self-connections
- **M4 mechanics**: Greek rotor doesn't rotate, thin reflectors
- **Reciprocal operation**: the same operation is used for both encryption and
  decryption

## Limitations and Expected Behavior

### Case Handling
- Input is automatically converted to uppercase
- Characters outside A-Z pass through unchanged and do not advance the rotors
- Output is always uppercase letters

### Rotor Stepping
- Only the right 3 rotors step (Greek rotor in M4 is static)
- Stepping happens **before** each letter is processed
- Double-stepping occurs when middle rotor reaches its notch

### Validation
- Rotor and reflector wiring must contain each A-Z letter exactly once
- Reflectors must be involutions (paired mappings with no fixed points)
- Plugboard limited to 10 pairs maximum
- Rotor positions and notches must be one letter from A-Z; ring settings must be 0-25

### Performance
- Each `encode_letter()` call processes one character
- No batch processing optimization
- Suitable for educational use, not high-volume encryption

## Troubleshooting

### Common Issues

**"Rotor wiring must be 26 characters long"**
- Check that you're unpacking rotor tuples correctly: `Rotor(*ROTOR_I, ...)`

**"Reflector wiring must be an involution"**
- Ensure reflector wiring is properly paired (each letter maps to exactly one other)

**"Plugboard cannot have more than 10 pairs"**
- Historical Enigma limit; reduce connections

**Unexpected output**
- Verify rotor order: `[right, middle, left]` for M3, `[right, middle, left, greek]` for M4
- Check that rotors are created with correct positions and ring settings
- For decryption, process ciphertext with the same settings and original starting positions
