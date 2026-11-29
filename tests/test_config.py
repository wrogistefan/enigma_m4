import pytest

from enigma import MachineConfig
from enigma.core.machine import EnigmaMachine


def test_default_config_builds_canonical_m3_machine():
    config = MachineConfig()
    machine = config.create_machine()

    assert isinstance(machine, EnigmaMachine)
    assert "".join(machine.encode_letter(char) for char in "AAAAA") == "BDZGO"


def test_m4_config_builds_beta_thin_b_machine():
    config = MachineConfig(
        rotor_names=("III", "II", "I"),
        reflector="B-THIN",
        ring_settings=(0, 0, 0, 0),
        positions=("A", "A", "A", "A"),
        greek_rotor="beta",
    )

    machine = config.create_machine()

    assert len(machine.rotors) == 4
    assert machine.rotors[3].position == "A"
    assert machine.encode_letter("A") == "B"


def test_rotor_names_and_settings_are_normalized():
    config = MachineConfig(
        rotor_names=("iii", "ii", "i"),
        reflector="b",
        ring_settings=(0, 0, 0),
        positions=("a", "b", "c"),
    )

    assert config.rotor_names == ("III", "II", "I")
    assert config.reflector == "B"
    assert config.positions == ("A", "B", "C")


@pytest.mark.parametrize(
    "overrides",
    [
        {"rotor_names": ("I", "II")},
        {"rotor_names": ("I", "II", "II")},
        {"rotor_names": ("I", "II", "IX")},
        {"reflector": "INVALID"},
        {"reflector": "B-THIN"},
        {"ring_settings": (0, 0)},
        {"positions": ("A", "A")},
        {"positions": ("A", "AA", "A")},
        {"ring_settings": (0, 0, 26)},
        {"ring_settings": (0, 0, True)},
    ],
)
def test_invalid_m3_configuration_is_rejected(overrides):
    with pytest.raises(ValueError):
        MachineConfig(**overrides)


@pytest.mark.parametrize(
    "overrides",
    [
        {
            "greek_rotor": "BETA",
            "reflector": "B-THIN",
            "ring_settings": (0, 0, 0, 0),
            "positions": ("A", "A", "A", "A"),
        },
        {
            "greek_rotor": "GAMMA",
            "reflector": "C-THIN",
            "ring_settings": (1, 2, 3, 4),
            "positions": ("A", "B", "C", "D"),
        },
    ],
)
def test_valid_m4_configurations_build_machine(overrides):
    config = MachineConfig(**overrides)
    assert len(config.create_machine().rotors) == 4


@pytest.mark.parametrize(
    "overrides",
    [
        {"greek_rotor": "ALPHA", "reflector": "B-THIN"},
        {"greek_rotor": "BETA", "reflector": "B"},
        {"greek_rotor": "BETA", "reflector": "B-THIN", "ring_settings": (0, 0, 0)},
        {"greek_rotor": "BETA", "reflector": "B-THIN", "positions": ("A", "A", "A")},
    ],
)
def test_invalid_m4_configuration_is_rejected(overrides):
    with pytest.raises(ValueError):
        MachineConfig(**overrides)


@pytest.mark.parametrize(
    "plugboard",
    [
        {"A": "B", "C": "D"},
        [("A", "B"), ("C", "D")],
        (("A", "B"), ("C", "D")),
        "AB CD",
        "A-B C-D",
    ],
)
def test_config_accepts_supported_plugboard_inputs(plugboard):
    config = MachineConfig(plugboard=plugboard)

    assert config.create_machine().plugboard.pairs() == [("A", "B"), ("C", "D")]


def test_config_copies_mutable_plugboard_input():
    connections = {"A": "B"}
    config = MachineConfig(plugboard=connections)
    connections["C"] = "D"

    assert config.create_machine().plugboard.pairs() == [("A", "B")]


def test_config_rejects_unsupported_plugboard_type():
    with pytest.raises(TypeError, match="mapping, sequence of pairs, or string"):
        MachineConfig(plugboard=42)


def test_config_rejects_invalid_plugboard_connections():
    with pytest.raises(ValueError, match="already used"):
        MachineConfig(plugboard=[("A", "B"), ("A", "C")])


def test_process_text_preserves_non_letters_and_normalizes_ascii_letters():
    config = MachineConfig()

    assert config.process_text("Hello, World! 123") == "ILBDA, AMTAZ! 123"


def test_process_text_does_not_step_for_non_letters():
    config = MachineConfig()

    assert config.process_text("A!A") == "B!D"
    assert config.process_text("A!A").replace("!", "") == config.process_text("AA")


def test_each_process_text_call_starts_from_configured_positions():
    config = MachineConfig(
        rotor_names=("III", "II", "I"),
        positions=("Q", "E", "V"),
    )

    first = config.process_text("ENIGMA")
    second = config.process_text("ENIGMA")

    assert first == second


def test_config_is_immutable():
    config = MachineConfig()

    with pytest.raises(AttributeError):
        config.reflector = "C"
