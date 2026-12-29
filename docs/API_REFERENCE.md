# Enigma Machine Simulator API Reference

Applies to source version **1.2.0**. The public configuration and processing
contracts are unchanged from 1.1.2; this documentation does not imply a new
PyPI publication. See the [changelog](../CHANGELOG.md).

This document provides a complete reference for the public API of the Enigma machine simulator.

## Machine Configuration

`MachineConfig` is the typed boundary for building fresh M3/M4 machines and
processing a message without sharing rotor state between operations. It is
available from the package root:

```python
from enigma import MachineConfig

m3 = MachineConfig(
    rotor_names=("III", "II", "I"),  # right to left
    reflector="B",
    ring_settings=(0, 0, 0),
    positions=("A", "A", "A"),
    plugboard="PO ML",
)
ciphertext = m3.process_text("Hello, world!")

m4 = MachineConfig(
    rotor_names=("III", "II", "I"),
    reflector="B-THIN",
    ring_settings=(0, 0, 0, 0),
    positions=("A", "A", "A", "A"),
    greek_rotor="BETA",
)
machine = m4.create_machine()
```

`rotor_names`, `ring_settings`, and `positions` are specified right-to-left;
for M4, the Greek rotor's ring setting and display position are the fourth
elements. Standard reflectors `A`, `B`, and `C` are for M3. M4 requires
`B-THIN` or `C-THIN` and a Greek rotor (`BETA` or `GAMMA`). Each call to
`create_machine()` returns fresh components. `process_text()` creates such a
machine for each call, converts ASCII letters to uppercase, and preserves
characters outside A-Z without advancing the rotors.

### Shared message-processing service

Use `process_message()` when a caller also needs final rotor positions or a
per-key stepping trace. The service is independent of UI frameworks and is
shared by the Textual interface and desktop application:

```python
from enigma import MachineConfig, process_message

result = process_message(MachineConfig(), "AAAAA", include_trace=True)
print(result.text)  # BDZGO
print(result.final_positions)  # ('F', 'A', 'A')
print(result.trace[0])
```

`MessageProcessingResult.text` contains the output, and
`final_positions` is a right-to-left tuple (including the stationary Greek
rotor for M4). `trace` is `None` when collection is disabled. When enabled it
is a tuple of `RotorStepTrace` entries, one per A-Z keypress; it is an empty
tuple when the input contains no A-Z letters. Each entry contains the
normalized input letter, rotor positions before and after the keypress, and
the output letter. Non-A-Z characters are preserved and do not appear in the
trace. Enabling trace collection does not affect output or final positions.

`process_message(config, text, *, include_trace=False)` raises `TypeError` if
the configuration, text, or trace flag has the wrong type. Invalid Enigma
settings are rejected when constructing `MachineConfig`. The existing
`MachineConfig.process_text(text)` API remains available and returns only the
processed text.

## Core Classes

### EnigmaMachine

The main entry point for using the Enigma simulator.

#### Constructor

```python
EnigmaMachine(rotors: Sequence[Rotor], reflector: Reflector, plugboard: Plugboard)
```

**Parameters:**
- `rotors` (Sequence[Rotor]): Rotors in order from right to left. For M3: [right, middle, left]. For M4: [right, middle, left, greek]
- `reflector` (Reflector): The reflector to use
- `plugboard` (Plugboard): The plugboard configuration

Exactly three rotors (M3) or four rotors (M4) are required.

#### Methods

##### encode_letter(char: str) -> str

Encodes one character. For A-Z, the moving rotors advance before encryption.

**Parameters:**
- `char` (str): Single character to encrypt (case-insensitive)

**Returns:**
- `str`: Encrypted character (uppercase), or uppercased input if not A-Z.
  Non-A-Z input does not advance the rotors.

**Example:**
```python
machine = EnigmaMachine([rotor_r, rotor_m, rotor_l], reflector, plugboard)
result = machine.encode_letter("A")  # Returns encrypted letter
```

##### step() -> None

Advances the rotors according to Enigma stepping rules. Called automatically by `encode_letter()`.

**Behavior:**
- Right rotor always steps
- Middle rotor steps once if the right OR middle rotor is at a notch before
  the keypress, even when both conditions are true
- Double-stepping means middle movement on consecutive keypresses
- Left rotor steps only when middle rotor is at its notch
- Greek rotor (M4) never steps

### Rotor

Represents a single Enigma rotor with its wiring, notch, ring setting, and position.

#### Constructor

```python
Rotor(wiring: str, notch: str | None, ring_setting: int = 0, position: str = "A")
```

**Parameters:**
- `wiring` (str): Permutation of all 26 uppercase letters
- `notch` (str | None): Nonempty string of distinct turnover window letters,
  normalized to uppercase (`"Q"` for I, `"MZ"` for VI/VII/VIII,
  `None` for Greek rotors). Ring settings do not shift these window letters.
- `ring_setting` (int): Ring offset (0-25), default 0
- `position` (str): Initial rotor position (A-Z), default "A"

**Raises:**
- `ValueError`: If wiring is not exactly 26 characters
- `ValueError`: If wiring is not a permutation of A-Z, or notch, position, or
  ring settings are outside their valid ranges

#### Methods

##### encode_forward(char: str) -> str

Encodes a character from right to left through the rotor.

**Parameters:**
- `char` (str): Character to encode

**Returns:**
- `str`: Encoded character

##### encode_backward(char: str) -> str

Encodes a character from left to right through the rotor (reverse direction).

**Parameters:**
- `char` (str): Character to encode

**Returns:**
- `str`: Encoded character

##### step() -> bool

Advances the rotor by one position.

**Returns:**
- `bool`: True if the rotor is now at its notch position

##### at_notch() -> bool

Checks if the rotor is currently at its notch position.

**Returns:**
- `bool`: True if at notch

#### Properties

##### position: str

Current rotor position (A-Z). Can be modified directly.

##### ring_setting: int

Current ring setting (0-25). Can be modified directly.

### Reflector

Represents an Enigma reflector (Umkehrwalze).

#### Constructor

```python
Reflector(wiring: str, involution: bool = True)
```

**Parameters:**
- `wiring` (str): 26-character string representing the reflector's wiring
- `involution` (bool): Whether to validate as an involution (default True)

**Raises:**
- `ValueError`: If wiring is not 26 characters or not a valid involution

**Validation:**
- Must be exactly 26 characters
- Must contain each letter A-Z exactly once
- Must be an involution (paired mappings, no fixed points)
- Each letter maps to exactly one other letter

#### Methods

##### reflect(char: str) -> str

Reflects a character through the reflector.

**Parameters:**
- `char` (str): Character to reflect

**Returns:**
- `str`: Reflected character

### Plugboard

Represents the Enigma plugboard (Steckerbrett).

#### Constructor

```python
Plugboard(connections=None)
```

**Parameters:**
- `connections` (dict | list | str | None): Plugboard connections in various formats

**Supported Formats:**

1. **Dictionary:**
   ```python
   {"A": "B", "C": "D"}
   ```

2. **List of pairs:**
   ```python
   [("A", "B"), ("C", "D")]
   ```

3. **Kriegsmarine string:**
   ```python
   "PO ML IU KZ"
   ```

4. **Dash format:**
   ```python
   "A-B C-D"
   ```

5. **Compact format:**
   ```python
   "AB CD EF"
   ```

**Raises:**
- `ValueError`: If more than 10 pairs, self-connections, or invalid characters

#### Methods

##### swap(char: str) -> str

Swaps a character through the plugboard.

**Parameters:**
- `char` (str): Character to swap

**Returns:**
- `str`: Swapped character, or original if no connection

##### pairs() -> list[tuple[str, str]]

Returns list of current plugboard pairs.

**Returns:**
- `list[tuple[str, str]]`: List of (letter1, letter2) pairs

## Data Constants

### Rotors

All rotor constants are tuples of `(wiring: str, notch: str | None)`.
Consumers must allow multiple notch letters and use membership rather than
single-letter equality. Single-letter and `None` constructor calls remain valid.

#### M3 Rotors
```python
ROTOR_I = ("EKMFLGDQVZNTOWYHXUSPAIBRCJ", "Q")
ROTOR_II = ("AJDKSIRUXBLHWTMCQGZNPYFVOE", "E")
ROTOR_III = ("BDFHJLCPRTXVZNYEIWGAKMUSQO", "V")
ROTOR_IV = ("ESOVPZJAYQUIRHXLNFTGKDCMWB", "J")
ROTOR_V = ("VZBRGITYUPSDNHLXAWMJQOFECK", "Z")
```

#### Kriegsmarine Rotors
```python
ROTOR_VI = ("JPGVOUMFYQBENHZRDKASXLICTW", "MZ")
ROTOR_VII = ("NZJHGRCXMYSWBOUFAIVLPEKQDT", "MZ")
ROTOR_VIII = ("FKQHTLXOCBJSPDZRAMEWNIUYGV", "MZ")
```

#### M4 Greek Rotors
```python
ROTOR_BETA = ("LEYJVCNIXWPBQMDRTAKZGFUHOS", None)  # No notch
ROTOR_GAMMA = ("FSOKANUERHMBTIYCWLQPZXVGJD", None)  # No notch
```

### Reflectors

All reflector constants are strings of 26 characters.

#### M3 Reflectors
```python
REFLECTOR_A = "EJMZALYXVBWFCRQUONTSPIKHGD"
REFLECTOR_B = "YRUHQSLDPXNGOKMIEBFZCWVJAT"
REFLECTOR_C = "FVPJIAOYEDRZXWGCTKUQSBNMHL"
```

#### M4 Thin Reflectors
```python
REFLECTOR_B_THIN = "ENKQAUYWJICOPBLMDXZVFTHRGS"
REFLECTOR_C_THIN = "RDOBJNTKVEHMLFCWZAXGYIPSUQ"
```

## Usage Examples

### Basic M3 Setup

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

# Create machine
machine = EnigmaMachine(rotors, reflector, plugboard)

# Process one letter
result = machine.encode_letter("H")
```

### M4 Setup with Greek Rotor

```python
from enigma.data.rotors import ROTOR_BETA
from enigma.data.reflectors import REFLECTOR_B_THIN

# Add Greek rotor
greek_rotor = Rotor(*ROTOR_BETA, position="A")
rotors = [
    Rotor(*ROTOR_III, position="A"),
    Rotor(*ROTOR_II, position="A"),
    Rotor(*ROTOR_I, position="A"),
    greek_rotor,
]
reflector = Reflector(REFLECTOR_B_THIN)
machine = EnigmaMachine(rotors, reflector, plugboard)
```

### Advanced Configuration

```python
# Custom ring settings and positions
rotors = [
    Rotor(*ROTOR_I, ring_setting=5, position="B"),
    Rotor(*ROTOR_II, ring_setting=10, position="C"),
    Rotor(*ROTOR_III, ring_setting=15, position="D"),
]

# Complex plugboard
plugboard = Plugboard(
    {
        "A": "Z",
        "B": "Y",
        "C": "X",
        "D": "W",
        "E": "V",
        "F": "U",
        "G": "T",
        "H": "S",
        "I": "R",
        "J": "Q",
    }
)
```

## Error Handling

The API provides clear error messages for common configuration mistakes:

- **Rotor wiring length**: "Rotor wiring must be 26 characters long."
- **Reflector validation**: "Reflector wiring must be an involution."
- **Plugboard limits**: "Plugboard cannot have more than 10 pairs."
- **Invalid characters**: "Invalid plugboard character: {char!r}"

All validation happens at object creation time, so configuration errors are caught early.
