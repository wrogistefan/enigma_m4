# Enigma M4 for Python and the terminal

Explore the historical Enigma M3 and naval M4 through a Python library and an
optional keyboard-first terminal interface built with Textual. Configure the
machine, process a message and inspect the rotor-stepping trace locally.

## Install the terminal interface

Requires Python 3.10 or later:

```bash
python -m pip install "enigma-m4[ui]"
enigma
```

### Textual M3: dark theme

![Actual Textual M3 interface in the dark theme, showing synthetic HELLO WORLD input and grouped output](https://raw.githubusercontent.com/wrogistefan/enigma_m4/v1.2.1/docs/screenshots/enigma-textual-m3-dark.png)

### Textual M4: light theme and stepping trace

![Actual Textual M4 interface in the light theme, with Beta rotor, thin reflector and a synthetic per-letter stepping trace](https://raw.githubusercontent.com/wrogistefan/enigma_m4/v1.2.1/docs/screenshots/enigma-textual-m4-light.png)

These are captures of the actual Textual widgets, exported with synthetic input.
They show the source UI for Python package 1.2.1, with no simulator changes from
1.2.0. Use **Ctrl+R** to process and **Ctrl+L** to clear the output. The same
operation handles encryption and decryption when settings and starting positions
match. Grouping and the optional trace are controlled separately.

## Use the Python library

The core works without Textual or PySide6:

```bash
python -m pip install enigma-m4
```

```python
from enigma import MachineConfig, process_message

settings = MachineConfig()
result = process_message(settings, "HELLO WORLD", include_trace=True)
assert result.text == "ILBDA AMTAZ"
assert process_message(settings, result.text).text == "HELLO WORLD"
```

Every independent call starts from a fresh machine at the configured initial
positions. The default M3 uses rotors **III, II, I in right-to-left order**,
reflector B, positions A, A, A, zero-based rings 0, 0, 0 and no plugboard pairs.
Only A–Z advance the rotors; spaces and punctuation are preserved.

- M3: three moving rotors, selected from I–VIII, with compatible reflectors.
- M4: three moving rotors plus a stationary Beta or Gamma rotor and a thin reflector.
- Ring settings, starting positions and up to ten disjoint plugboard pairs.
- Message processing, final positions and optional per-key trace through one shared API.

## Documentation and other interfaces

- [User manual](https://github.com/wrogistefan/enigma_m4/blob/main/docs/USER_MANUAL.md)
- [Python API reference](https://github.com/wrogistefan/enigma_m4/blob/main/docs/API_REFERENCE.md)
- [Changelog](https://github.com/wrogistefan/enigma_m4/blob/main/CHANGELOG.md)
- [Source and issue tracker](https://github.com/wrogistefan/enigma_m4)
- [Lessons and articles at Enigma.edu.pl](https://enigma.edu.pl/)

Prefer a desktop window? The separate PySide6 interface can be installed with
`python -m pip install "enigma-m4[desktop]"` and started with `enigma-desktop`.
The Windows 11 x64 app is also available through
[Microsoft Store](https://apps.microsoft.com/detail/9MVBNPBJD0LR) and
[the Windows EXE release](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.2.0).
The desktop interface supports EN/PL/DE/IT/JA; the Textual labels shown above are
English. Desktop availability and acceptance are tracked separately from this
Python documentation patch.

Enigma is a historical educational simulator, not modern data protection. Use
synthetic examples. Message text is not saved automatically. The project is
[MIT licensed](https://github.com/wrogistefan/enigma_m4/blob/main/LICENSE).
