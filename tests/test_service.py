import pytest

from enigma import MachineConfig, process_message


def test_process_message_matches_canonical_m3_vector_and_reports_positions():
    result = process_message(MachineConfig(), "AAAAA", include_trace=True)

    assert result.text == "BDZGO"
    assert result.final_positions == ("F", "A", "A")
    assert result.trace is not None
    assert result.trace[0].input_letter == "A"
    assert result.trace[0].positions_before == ("A", "A", "A")
    assert result.trace[0].positions_after == ("B", "A", "A")
    assert result.trace[0].output_letter == "B"


def test_trace_collection_can_be_disabled_without_changing_processing():
    config = MachineConfig()
    without_trace = process_message(config, "Hello, World!")
    with_trace = process_message(config, "Hello, World!", include_trace=True)

    assert without_trace.text == with_trace.text == "ILBDA, AMTAZ!"
    assert without_trace.final_positions == with_trace.final_positions
    assert without_trace.trace is None
    assert with_trace.trace is not None
    assert len(with_trace.trace) == 10


def test_nonletters_are_preserved_and_do_not_appear_in_trace():
    result = process_message(MachineConfig(), "A! é ß 1", include_trace=True)

    assert result.text == "B! é ß 1"
    assert result.trace is not None
    assert [entry.input_letter for entry in result.trace] == ["A"]
    assert result.final_positions == ("B", "A", "A")


def test_enabled_trace_is_empty_for_text_without_a_to_z_letters():
    result = process_message(MachineConfig(), " ! 123 ", include_trace=True)

    assert result.text == " ! 123 "
    assert result.final_positions == ("A", "A", "A")
    assert result.trace == ()


def test_each_call_starts_from_the_configured_positions():
    config = MachineConfig(positions=("Q", "E", "V"))

    first = process_message(config, "ENIGMA", include_trace=True)
    second = process_message(config, "ENIGMA", include_trace=True)

    assert first == second


def test_process_message_supports_historical_m4_message_vector():
    config = MachineConfig(
        rotor_names=("I", "IV", "II"),
        reflector="B-THIN",
        ring_settings=(21, 0, 0, 0),
        positions=("A", "N", "J", "V"),
        greek_rotor="BETA",
        plugboard="AT BL DF GJ HM NW OP QY RZ VX",
    )
    ciphertext = "NCZW VUSX PNYM INHZ XMQX SFWX WLKJ AHSH NMCO CCAK UQPM KCSM"

    result = process_message(config, ciphertext, include_trace=True)

    assert result.text == (
        "VONV ONJL OOKS JHFF TTTE INSE INSD REIZ WOYY QNNS NEUN INHA"
    )
    assert result.final_positions[3] == "V"
    assert result.trace is not None
    assert len(result.trace) == len(ciphertext.replace(" ", ""))
    assert all(entry.positions_after[3] == "V" for entry in result.trace)


@pytest.mark.parametrize(
    ("config", "text", "include_trace", "error", "message"),
    [
        (None, "A", False, TypeError, "config must be a MachineConfig"),
        (MachineConfig(), None, False, TypeError, "text must be a string"),
        (MachineConfig(), "A", 1, TypeError, "include_trace must be a bool"),
    ],
)
def test_process_message_rejects_invalid_arguments(
    config, text, include_trace, error, message
):
    with pytest.raises(error, match=message):
        process_message(config, text, include_trace=include_trace)
