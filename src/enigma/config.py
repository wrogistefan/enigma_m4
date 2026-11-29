from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass

from enigma.core.machine import EnigmaMachine
from enigma.core.plugboard import Plugboard
from enigma.core.reflector import Reflector
from enigma.core.rotor import Rotor
from enigma.data.reflectors import (
    REFLECTOR_A,
    REFLECTOR_B,
    REFLECTOR_B_THIN,
    REFLECTOR_C,
    REFLECTOR_C_THIN,
)
from enigma.data.rotors import (
    ROTOR_BETA,
    ROTOR_GAMMA,
    ROTOR_I,
    ROTOR_II,
    ROTOR_III,
    ROTOR_IV,
    ROTOR_V,
    ROTOR_VI,
    ROTOR_VII,
    ROTOR_VIII,
)

RotorName = str
PlugboardInput = (
    Mapping[str, str] | list[tuple[str, str]] | tuple[tuple[str, str], ...] | str | None
)

_STANDARD_ROTORS = {
    "I": ROTOR_I,
    "II": ROTOR_II,
    "III": ROTOR_III,
    "IV": ROTOR_IV,
    "V": ROTOR_V,
    "VI": ROTOR_VI,
    "VII": ROTOR_VII,
    "VIII": ROTOR_VIII,
}
_GREEK_ROTORS = {"BETA": ROTOR_BETA, "GAMMA": ROTOR_GAMMA}
_REFLECTORS = {
    "A": REFLECTOR_A,
    "B": REFLECTOR_B,
    "C": REFLECTOR_C,
    "B-THIN": REFLECTOR_B_THIN,
    "C-THIN": REFLECTOR_C_THIN,
}
_STANDARD_REFLECTORS = {"A", "B", "C"}
_THIN_REFLECTORS = {"B-THIN", "C-THIN"}
_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


@dataclass(frozen=True)
class MachineConfig:
    """Validated Enigma settings; rotor names and settings are right-to-left."""

    rotor_names: tuple[RotorName, ...] = ("III", "II", "I")
    reflector: str = "B"
    ring_settings: tuple[int, ...] = (0, 0, 0)
    positions: tuple[str, ...] = ("A", "A", "A")
    greek_rotor: str | None = None
    plugboard: PlugboardInput = None

    def __post_init__(self) -> None:
        rotor_names = tuple(name.strip().upper() for name in self.rotor_names)
        reflector = self.reflector.strip().upper()
        greek_rotor = (
            self.greek_rotor.strip().upper() if self.greek_rotor is not None else None
        )
        positions = tuple(position.upper() for position in self.positions)
        ring_settings = tuple(self.ring_settings)

        if len(rotor_names) != 3:
            raise ValueError(
                "An Enigma configuration requires exactly three moving rotors."
            )
        if len(set(rotor_names)) != len(rotor_names):
            raise ValueError("Each moving rotor must be selected only once.")
        unknown_rotors = set(rotor_names) - _STANDARD_ROTORS.keys()
        if unknown_rotors:
            raise ValueError(
                f"Unknown moving rotor(s): {', '.join(sorted(unknown_rotors))}."
            )

        if reflector not in _REFLECTORS:
            raise ValueError(f"Unknown reflector: {reflector!r}.")
        if greek_rotor is None and reflector not in _STANDARD_REFLECTORS:
            raise ValueError(
                "M3 configurations require a standard reflector (A, B, or C)."
            )
        if greek_rotor is not None:
            if greek_rotor not in _GREEK_ROTORS:
                raise ValueError("The M4 Greek rotor must be BETA or GAMMA.")
            if reflector not in _THIN_REFLECTORS:
                raise ValueError(
                    "M4 configurations require a thin reflector (B-THIN or C-THIN)."
                )

        rotor_count = 4 if greek_rotor is not None else 3
        if len(positions) != rotor_count:
            raise ValueError(f"Provide exactly {rotor_count} rotor positions.")
        if len(ring_settings) != rotor_count:
            raise ValueError(f"Provide exactly {rotor_count} ring settings.")
        if any(position not in _ALPHABET for position in positions):
            raise ValueError(
                "Rotor positions must each be a single letter from A to Z."
            )
        if any(
            isinstance(setting, bool)
            or not isinstance(setting, int)
            or not 0 <= setting <= 25
            for setting in ring_settings
        ):
            raise ValueError("Ring settings must each be an integer from 0 to 25.")

        plugboard = self._normalize_plugboard(self.plugboard)
        object.__setattr__(self, "rotor_names", rotor_names)
        object.__setattr__(self, "reflector", reflector)
        object.__setattr__(self, "ring_settings", ring_settings)
        object.__setattr__(self, "positions", positions)
        object.__setattr__(self, "greek_rotor", greek_rotor)
        object.__setattr__(self, "plugboard", plugboard)

    @staticmethod
    def _normalize_plugboard(
        connections: PlugboardInput,
    ) -> tuple[tuple[str, str], ...]:
        if isinstance(connections, Mapping):
            plugboard = Plugboard(dict(connections))
        elif isinstance(connections, (str, list, tuple)) or connections is None:
            plugboard = Plugboard(connections)
        else:
            raise TypeError(
                "Plugboard must be a mapping, sequence of pairs, or string."
            )
        return tuple(plugboard.pairs())

    def create_machine(self) -> EnigmaMachine:
        """Create a new machine at this configuration's starting positions."""
        rotors = [
            Rotor(
                *_STANDARD_ROTORS[name],
                ring_setting=self.ring_settings[index],
                position=self.positions[index],
            )
            for index, name in enumerate(self.rotor_names)
        ]
        if self.greek_rotor is not None:
            greek_index = 3
            rotors.append(
                Rotor(
                    *_GREEK_ROTORS[self.greek_rotor],
                    ring_setting=self.ring_settings[greek_index],
                    position=self.positions[greek_index],
                )
            )

        return EnigmaMachine(
            rotors,
            Reflector(_REFLECTORS[self.reflector]),
            Plugboard(self.plugboard),
        )

    def process_text(self, text: str) -> str:
        """Encode text from a fresh machine, preserving non-A-Z characters."""
        machine = self.create_machine()
        result: list[str] = []
        for character in text:
            normalized = character.upper()
            if len(normalized) == 1 and normalized in _ALPHABET:
                result.append(machine.encode_letter(normalized))
            else:
                result.append(character)
        return "".join(result)
