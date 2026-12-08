"""Mechanical regression cases from Hamer (1997) and Rijmenants' turnover table.

Sources and operator/API order conventions: docs/engineering/ENIGMA_STEPPING_ANALYSIS.md.
Expected windows are literal mechanical outcomes, not generated ciphertext round trips.
"""

import json
from pathlib import Path

import pytest

from enigma import MachineConfig
from enigma.core.rotor import Rotor
from enigma.data.rotors import ROTOR_VI, ROTOR_VII, ROTOR_VIII

REFERENCE_CASES = json.loads(
    (Path(__file__).parent / "fixtures" / "stepping_reference.json").read_text(
        encoding="utf-8"
    )
)


@pytest.mark.parametrize("case", REFERENCE_CASES)
def test_independent_cipher_and_final_windows(case):
    machine = MachineConfig(**case["config"]).create_machine()
    assert (
        "".join(machine.encode_letter(c) for c in case["plaintext"])
        == case["ciphertext"]
    )
    assert windows(machine) == case["final_windows"]


def windows(machine):
    return "".join(rotor.position for rotor in reversed(machine.rotors))


@pytest.mark.parametrize("rings", [(0, 0, 0), (3, 12, 25)])
@pytest.mark.parametrize(
    "initial,expected",
    [("ADA", "ADB"), ("ADV", "AEW"), ("AEA", "BFB"), ("AEV", "BFW")],
)
def test_all_pawl_trigger_combinations(initial, expected, rings):
    machine = MachineConfig(
        positions=tuple(reversed(initial)), ring_settings=rings
    ).create_machine()
    machine.step()
    assert windows(machine) == expected


@pytest.mark.parametrize(
    "names,initial,expected",
    [
        (("III", "II", "I"), "ADU", ["ADV", "AEW", "BFX"]),
        (("I", "II", "III"), "ADQ", ["AER", "BFS", "BFT"]),
    ],
)
def test_successive_keypress_double_step(names, initial, expected):
    machine = MachineConfig(
        rotor_names=names, positions=tuple(reversed(initial))
    ).create_machine()
    for state in expected:
        machine.step()
        assert windows(machine) == state


@pytest.mark.parametrize("name", ["VI", "VII", "VIII"])
@pytest.mark.parametrize("rings", [(0, 0, 0), (25, 12, 3)])
@pytest.mark.parametrize(
    "initial,expected",
    [
        ("AAL", "AAM"),
        ("AAM", "ABN"),
        ("AAN", "AAO"),
        ("AAY", "AAZ"),
        ("AAZ", "ABA"),
        ("AAA", "AAB"),
    ],
)
def test_naval_right_turnover_before_at_after(name, rings, initial, expected):
    machine = MachineConfig(
        rotor_names=(name, "II", "I"),
        positions=tuple(reversed(initial)),
        ring_settings=rings,
    ).create_machine()
    machine.step()
    assert windows(machine) == expected


@pytest.mark.parametrize("name", ["VI", "VII", "VIII"])
@pytest.mark.parametrize("rings", [(0, 0, 0), (25, 12, 3)])
@pytest.mark.parametrize(
    "initial,expected",
    [
        ("ALA", "ALB"),
        ("AMA", "BNB"),
        ("ANA", "ANB"),
        ("AYA", "AYB"),
        ("AZA", "BAB"),
        ("AAA", "AAB"),
        ("AMV", "BNW"),
        ("AZV", "BAW"),
    ],
)
def test_naval_middle_turnover_and_simultaneous_notches(name, rings, initial, expected):
    machine = MachineConfig(
        rotor_names=("III", name, "I"),
        positions=tuple(reversed(initial)),
        ring_settings=rings,
    ).create_machine()
    machine.step()
    assert windows(machine) == expected


@pytest.mark.parametrize("spec", [ROTOR_VI, ROTOR_VII, ROTOR_VIII])
def test_low_level_naval_rotor_and_step_return_contract(spec):
    rotor = Rotor(*spec, position="L", ring_setting=17)
    assert rotor.step() is True
    assert rotor.position == "M"
    assert rotor.step() is False
    rotor.position = "Y"
    assert rotor.step() is True
    assert rotor.position == "Z"
    assert rotor.step() is False


@pytest.mark.parametrize("invalid", ["", "MM", "mM", "M1", "M Z", "ß", 1, ["M", "Z"]])
def test_invalid_notch_collections(invalid):
    with pytest.raises(ValueError, match="notch"):
        Rotor(ROTOR_VI[0], invalid)


def test_lowercase_notches_normalized():
    rotor = Rotor(ROTOR_VI[0], "mz", position="m")
    assert rotor.notch == "MZ"
    assert rotor.at_notch()


@pytest.mark.parametrize("greek,reflector", [("BETA", "B-THIN"), ("GAMMA", "C-THIN")])
def test_m4_greek_remains_stationary_across_naval_turnovers(greek, reflector):
    machine = MachineConfig(
        rotor_names=("VI", "VII", "VIII"),
        greek_rotor=greek,
        reflector=reflector,
        positions=("M", "M", "A", "Q"),
        ring_settings=(25, 12, 3, 7),
    ).create_machine()
    machine.encode_letter("A")
    assert windows(machine) == "QBNN"
    for _ in range(1000):
        machine.encode_letter("A")
        assert machine.rotors[3].position == "Q"
