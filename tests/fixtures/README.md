# Stepping reference fixtures

`stepping_reference.json` contains synthetic known-answer results generated with
Brian Neal's independent **py-enigma 1.0.2** (MIT):
https://github.com/gremmie/enigma and https://pypi.org/project/py-enigma/1.0.2/.
No reference implementation source is copied or required by the test suite.

To reproduce a case in an isolated environment with `py-enigma==1.0.2`:

1. Reverse `config.rotor_names` into operator left-to-right order; prepend
   `Beta` or `Gamma` if `greek_rotor` is present.
2. Call `enigma.machine.EnigmaMachine.from_key_sheet` with that rotor list,
   reversed zero-based `ring_settings`, the plugboard string and reflector
   `B`, `B-Thin` or `C-Thin` (mapped from `B`, `B-THIN`, `C-THIN`).
3. Use `set_display(''.join(reversed(config['positions'])))`.
4. Compare `process_text(plaintext)` and then `get_display()` with the fixture.

The verification run compared **28,080 per-key ciphertext/window pairs**:
27 configurations, each processing the alphabet 40 times. The committed fixtures
retain the first 52 characters and their final windows from each case. They cover
VI/VII/VIII in the fast slot, dual-notch middle rotors, initial M/M and Z/Z
simultaneous notches, nonzero rings, ten plug pairs, M3 and both M4 Greek rotors.
The third initial state (AEV) uses middle II; literal tests separately cover
I-II-III simultaneous turnover and both normal double-step sequences.

Reference `enigma/machine.py` SHA-256 for the installed 1.0.2 wheel:
`c1a01b2c2a5d17fc31c88d7c01b886824a856df76d67e093265dc68533195bc4`.
Agreement with another simulator supplements the mechanical references; it does
not establish exhaustive hardware equivalence or modern cryptographic security.
