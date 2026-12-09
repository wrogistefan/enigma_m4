# Historical M4 message exercise

Date: 2026-12-09. Status: owner approved the exercise and desktop screenshots
for publication. Production publication and verification are pending.

The existing Enigma lesson now includes a U-534 P1030681 practical exercise in
EN/PL/DE/IT/JA, with a matching contents entry. The shared footer credits
Łukasz Perek in every locale. Existing routes and simulator interfaces remain
unchanged.

## Content and reference

The guide cites [Crypto Museum's historical message record](https://www.cryptomuseum.com/crypto/enigma/msg/p1030681.htm).
It uses the correct NAEM basic setting consistently and explains the source's
transposed middle letters without repeating that mistaken setting as an input.
It distinguishes operator left-to-right notation from the simulator's
right-to-left fields, zero-based ring offsets from window letters, thin C from
standard C, and the separate naval indicator lookup from machine processing.

A complete A–Z to 0–25 conversion table and explicit settings accompany the two
operations: QEOB to CDSZ at M,E,A,N, followed by body decryption at Z,S,D,C.
Both repeated DUHF TETO indicators are removed from the copyable body. The
372-letter ciphertext and expected plaintext preserve the reference's historical
transcription errors. A reverse check and a changed-condition question complete
the exercise. No cipher behavior, storage, network processing or dependencies
are introduced. Public historical reference material is used; no private
messages or user settings are included. Historical fidelity checks do not imply
modern cryptographic security.

## Verification

- 186 Python tests passed across historical M4, stepping fidelity, shared
  processing and configuration. This includes decrypting the website's actual
  copyable ciphertext with the simulator and matching its expected plaintext.
- Astro check: zero errors, warnings or hints.
- Website build and static checks passed, including all five historical sections,
  all 26 ring conversions, corrected basic setting, complete 372-letter blocks,
  footer credit, existing metadata, internal destinations and Worker tests.
- Prettier passed for the changed website files; Ruff passed for the Python test.
- All five local lesson routes returned HTTP 200.
- Isolated headless Chrome checked every locale at 390 and 1280 CSS pixels:
  no horizontal document or exercise-element overflow; author credit present.
  Polish desktop/mobile and Japanese mobile exercise screenshots were inspected.

This is not a native screen-reader review or independent linguistic review.
No production publication was performed. The local Astro server is available at
<http://127.0.0.1:4322/pl/learn/enigma/#historical-message> for owner acceptance.

## Desktop screenshots follow-up

The homepage now retains its terminal illustration and adds real desktop GUI
captures: M3 in the light theme and M4 in the dark theme. Each of the five locales
has matching app-language screenshots, translated captions and alternative text,
and links to full-size images. Images load lazily with explicit 1280×960 dimensions.
Captures were rendered from the current local PySide6 application offscreen using
synthetic HELLO WORLD input and isolated INI preferences. Japanese captures load
Japanese fonts explicitly to avoid missing-glyph boxes. These are app renders,
not evidence of an installed-release or native accessibility test.

Local capture helper: ignored `build/gui-review/capture-website.py`.
Preview: <http://127.0.0.1:4322/pl/#desktop-screenshots>.
