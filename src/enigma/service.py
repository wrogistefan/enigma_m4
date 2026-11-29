"""Framework-independent message processing for configured Enigma machines."""

from dataclasses import dataclass

from enigma.config import MachineConfig


@dataclass(frozen=True)
class RotorStepTrace:
    """Rotor state and signal result for one processed A-Z character."""

    input_letter: str
    positions_before: tuple[str, ...]
    positions_after: tuple[str, ...]
    output_letter: str


@dataclass(frozen=True)
class MessageProcessingResult:
    """Processed text, final rotor positions, and an optional per-key trace."""

    text: str
    final_positions: tuple[str, ...]
    trace: tuple[RotorStepTrace, ...] | None


def process_message(
    config: MachineConfig, text: str, *, include_trace: bool = False
) -> MessageProcessingResult:
    """Process text from a fresh machine created from ``config``.

    Non-A-Z characters are preserved and do not advance the rotors. ``trace``
    is ``None`` when collection is disabled and an empty tuple when enabled
    but the input contains no A-Z characters.
    """
    if not isinstance(config, MachineConfig):
        raise TypeError("config must be a MachineConfig.")
    if not isinstance(text, str):
        raise TypeError("text must be a string.")
    if not isinstance(include_trace, bool):
        raise TypeError("include_trace must be a bool.")

    machine = config.create_machine()
    output: list[str] = []
    trace: list[RotorStepTrace] | None = [] if include_trace else None

    for character in text:
        normalized = character.upper()
        if len(normalized) == 1 and "A" <= normalized <= "Z":
            positions_before = (
                tuple(rotor.position for rotor in machine.rotors)
                if trace is not None
                else ()
            )
            encoded = machine.encode_letter(normalized)
            output.append(encoded)
            if trace is not None:
                positions_after = tuple(rotor.position for rotor in machine.rotors)
                trace.append(
                    RotorStepTrace(
                        input_letter=normalized,
                        positions_before=positions_before,
                        positions_after=positions_after,
                        output_letter=encoded,
                    )
                )
        else:
            output.append(character)

    return MessageProcessingResult(
        text="".join(output),
        final_positions=tuple(rotor.position for rotor in machine.rotors),
        trace=tuple(trace) if trace is not None else None,
    )
