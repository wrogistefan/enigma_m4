# Enigma stepping: findings and corrective patch

Status: the owner authorized the corrective patch after reviewing this analysis.
The source patch implements both findings below. Version 1.1.2 is published on
PyPI and Windows after full CI and validation of the exact tagged installer.
Windows version 1.1.1 and earlier retain the defects.
The original investigation below describes the pre-patch behavior.

## Implemented correction and evidence

- `EnigmaMachine.step()` advances the middle rotor once for R OR M.
- VI/VII/VIII expose both turnover windows as `MZ`; `Rotor.at_notch()` uses
  membership. The public constructor signature, single-letter/None inputs,
  right-to-left configuration order and zero-based rings remain compatible.
- `.notch` is now observably multi-letter for naval rotors. External consumers
  assuming length one must adapt. `Rotor.step()` still reports whether the
  **new** position is at a notch; machine carry uses **old** positions.
- Literal regressions cover the four pawl cases, normal double-stepping, Hamer's
  sequence, both naval boundaries before/on/after in right and middle slots,
  nonzero rings, validation and stationary M4 Greek rotors.
- Before correction, the new mechanical suite produced 32 failures / 76 passes;
  after correction all 108 cases passed. Existing historical naval message
  excerpts also passed in the full 338-test run with 100% configured coverage.
- Independent py-enigma 1.0.2 comparisons matched 28,080 per-key cipher/window
  pairs across 27 configurations. Committed fixtures retain 52 characters per
  case; see [fixture provenance](../../tests/fixtures/README.md).
- With the 27 committed cipher fixtures included, the final local suite passed
  **365 tests**, retaining 100% configured coverage on Windows / Python 3.13.11.
  Ruff lint, Ruff formatting and Mypy passed. These are local results, not a
  report that the remote Python/OS matrix has completed.

The full patch CI matrix subsequently passed in
[run 48153599049, attempt 2](https://github.com/wrogistefan/enigma_m4/actions/runs/48153599049/attempts/2).
Four macOS jobs were retried after GitHub reported unavailable ARM64 runner
capacity; no test failure was suppressed. Patch PR #63 and release PR #65 are
merged. The owner reported all exact-installer tests passed on Windows
`26.300.10075` (verbatim); see [the release record](../desktop/review/RELEASE_1_1_2.md).

This verifies the identified defects and sampled configurations. It is not a
claim of exhaustive equivalence to every surviving machine, mechanical fault,
variant or operator procedure. CI and exact-installer validation remain separate
release gates. See the changelog for the changed-ciphertext compatibility warning.

## The mechanical rule

The service Enigma M3/M4 pawl mechanism decides from the **pre-keypress** state.
Let R mean the right rotor is at a turnover window and M mean the middle rotor
is at a turnover window:

| R | M | Right advances | Middle advances | Left advances |
| --- | --- | --- | --- | --- |
| false | false | once | no | no |
| true | false | once | once | no |
| false | true | once | once | once |
| true | true | once | once | once |

The middle trigger is **R OR M**, not two independent increments. A mechanical
keypress cannot advance that rotor twice. Historical double-stepping means that
the middle advances on **two successive keypresses**. The M4 Greek rotor remains
stationary; its electrical contribution is separate from this transition.

The rule follows Hamer's mechanical analysis and Rijmenants' description:

- [David H. Hamer, Cryptologia 21(1), 1997, pp. 47–50](https://www.cryptomuseum.com/people/hamer/files/double_stepping.pdf)
- [Dirk Rijmenants, Technical Details: stepping mechanism and turnover table](https://www.ciphermachinesandcryptology.com/en/enigmatech.htm)

## Finding 1: simultaneous notches

Current `EnigmaMachine.step()` snapshots both notch states correctly, but calls
`m.step()` in both independent branches. If both are true it advances the middle
twice. The normal double-step example passes, which obscures the defect.

All windows below use **left-to-right operator view**, not the project's
right-to-left configuration order. Rings are AAA.

| Configuration and initial windows | Correct next state | Current next state |
| --- | --- | --- |
| I–II–III, AEV | BFW | BGW |
| I–II–III, ADU | ADV | ADV |
| I–II–III, ADV | AEW | AEW |
| I–II–III, AEW | BFX | BFX |

Independent literal cases are necessary. A test that only asserts that the
middle changed position accepts both one and two steps. A round trip can also
pass: both encryption and decryption repeat the same erroneous state sequence.

The narrow proposed correction is to calculate `move_middle = R or M`, then
advance each selected rotor exactly once. Keep the existing pre-step snapshot,
stepping-before-electrical-path order, initial-state semantics and Greek behavior.
This correction is implemented by the authorized source patch.

## Finding 2: naval rotors have two turnover windows

The historical VI, VII and VIII service rotors turn over at **M and Z**. The
current constants retain only Z, and `Rotor` validates a single-letter `notch`.
This affects naval rotor use in M3 as well as M4; it is not an M4-only problem.

For left-to-right I–II–VI at AAM, the right rotor begins at M. Correct movement
is ABN; the current code produces AAN. The Z turnover remains represented,
so testing that one boundary alone would miss the defect.

Ring settings offset the wired core. For these service rotors the notch stays
attached to the alphabet ring: changing Ringstellung must not shift the turnover
window letter. Do not repair the missing M notch by introducing a ring-offset
adjustment to `at_notch()`.

## Reproduce the current behavior

```python
from enigma import MachineConfig

cases = [
    # Configuration inputs are RIGHT, MIDDLE, LEFT.
    (("III", "II", "I"), ("V", "E", "A"), "BFW"),
    (("VI", "II", "I"), ("M", "A", "A"), "ABN"),
]
for names, positions, expected in cases:
    machine = MachineConfig(rotor_names=names, positions=positions).create_machine()
    machine.step()
    actual = "".join(rotor.position for rotor in reversed(machine.rotors))
    print(f"expected={expected}, actual={actual}")
```

The observed mismatches are recorded as investigation evidence, not tests that
passed. No existing release has been relabeled as corrected.

## Compatibility choices considered

1. **Smallest representation change:** retain the `notch: str | None` constructor
   and two-item rotor constants, but allow a validated string of distinct letters
   such as `MZ`. Single-letter and `None` calls retain their behavior. Membership
   replaces equality in notch checks. This is the preferred small candidate, but
   the public `.notch` value and the constants become observably multi-letter;
   downstream code assuming length one must be considered and documented.
2. **Explicit collection API:** introduce a named turnover-set representation,
   while keeping the legacy single-notch input compatible. This is clearer for
   future machines but needs a consistent path through constants, low-level
   construction and `MachineConfig`. Avoid making the high-level API correct
   while silently leaving `Rotor(*ROTOR_VI)` wrong.

Keep `Rotor.step()`'s existing return meaning: whether the new position is at a
notch. The machine's carry decision must still use the old positions. Supporting
multiple notches must not silently change this method's meaning.

Corrected output will differ for messages that cross affected boundaries.
Ciphertext generated by a buggy state sequence may not decode with the corrected
sequence. Recommend an explicit release note rather than preserving incorrect
stepping as the default. Do not add a legacy mode without a demonstrated need.
There is no persisted-message data format to migrate: the app does not save text.

## Verification scope

- Literal simultaneous-notch case AEV → BFW, including exact one-step counts.
- The article's ADU → ADV → AEW → BFX sequence with I–II–III left to right.
- Hamer's independently published sequence with III–II–I left to right:
  ADQ → AER → BFS; identify rotor order explicitly to avoid a reversed test.
- VI, VII and VIII at both M and Z, in right and middle slots, with distinct
  moving rotors and states before/on/after each boundary.
- Non-A rings that retain the correct turnover window letters.
- Unchanged known-answer ciphers away from affected boundaries; independent
  expected ciphers crossing those boundaries, rather than only round trips.
- M4's Greek rotor position unchanged over long sequences, with compatible thin
  reflectors and external M4 reference vectors.
- Valid legacy single-notch and notch-free calls, invalid turnover collections,
  lowercase normalization, and the low-level constructor path.
- Full Python matrix, core coverage gate, type checks, and exact installer checks
  for any Windows release. Publish a new version, not a replacement 1.1.1 asset.

## Integrity and threat boundary

These are historical-fidelity defects. Fixing them does not make Enigma suitable
for protecting modern information. The relevant integrity risk is teaching or
producing the wrong state sequence while self-consistency tests still pass.
Use synthetic messages and independent references; do not upload user ciphertext
or add message persistence. Test success does not establish cryptographic security.

## Decision and release boundary

- The owner authorized correction of the two historical-fidelity defects.
- The patch uses representation option 1, with explicit compatibility notes.
- A future Windows patch must use a new version and pass the existing exact
  installer validation workflow; the previous 1.1.1 test does not cover it.

The approved educational article can be published independently: it describes
correct hardware behavior and does not claim that every current simulator edge
case agrees with it.
