from __future__ import annotations


class Rotor:
    """An Enigma rotor; notch contains distinct turnover window letters or None."""

    def __init__(
        self,
        wiring: str,
        notch: str | None,
        ring_setting: int = 0,
        position: str = "A",
    ) -> None:
        if not isinstance(wiring, str) or len(wiring) != 26:
            raise ValueError("Rotor wiring must be 26 characters long.")

        self.wiring = wiring.upper()
        if set(self.wiring) != set("ABCDEFGHIJKLMNOPQRSTUVWXYZ"):
            raise ValueError("Rotor wiring must contain each letter A-Z exactly once.")

        if notch is not None and (
            not isinstance(notch, str)
            or not notch
            or any(
                c not in "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
                for c in notch
            )
            or len(set(notch.upper())) != len(notch)
        ):
            raise ValueError("Rotor notch must contain distinct letters from A to Z.")
        self.notch = notch.upper() if notch is not None else None
        self.ring_setting = ring_setting
        self.position = position

    @staticmethod
    def _validate_letter(value: str, name: str) -> None:
        if (
            not isinstance(value, str)
            or len(value) != 1
            or value.upper() not in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        ):
            raise ValueError(f"Rotor {name} must be a single letter from A to Z.")

    @property
    def ring_setting(self) -> int:
        return self._ring_setting

    @ring_setting.setter
    def ring_setting(self, value: int) -> None:
        if (
            isinstance(value, bool)
            or not isinstance(value, int)
            or not 0 <= value <= 25
        ):
            raise ValueError("Rotor ring setting must be an integer from 0 to 25.")
        self._ring_setting = value

    @property
    def position(self) -> str:
        return self._position

    @position.setter
    def position(self, value: str) -> None:
        self._validate_letter(value, "position")
        self._position = value.upper()

    @staticmethod
    def _char_to_index(char: str) -> int:
        return ord(char) - ord("A")

    @staticmethod
    def _index_to_char(index: int) -> str:
        return chr(ord("A") + index)

    def encode_forward(self, char: str) -> str:
        """Encode a character from right to left through the rotor."""
        c = char.upper()
        if not ("A" <= c <= "Z"):
            return c

        i = self._char_to_index(c)
        pos = self._char_to_index(self.position)
        ring = self.ring_setting

        shifted_in = (i + pos - ring) % 26
        wired_char = self.wiring[shifted_in]
        j = self._char_to_index(wired_char)

        shifted_out = (j - pos + ring) % 26
        return self._index_to_char(shifted_out)

    def encode_backward(self, char: str) -> str:
        """Encode a character from left to right through the rotor."""
        c = char.upper()
        if not ("A" <= c <= "Z"):
            return c

        i = self._char_to_index(c)
        pos = self._char_to_index(self.position)
        ring = self.ring_setting

        shifted_in = (i + pos - ring) % 26
        wired_index = self.wiring.index(self._index_to_char(shifted_in))

        shifted_out = (wired_index - pos + ring) % 26
        return self._index_to_char(shifted_out)

    def step(self) -> bool:
        """Advance the rotor by one position and return True if it is now at its notch."""
        index = (self._char_to_index(self.position) + 1) % 26
        self.position = self._index_to_char(index)

        return self.at_notch()

    def at_notch(self) -> bool:
        if self.notch is None:
            return False
        return self.position in self.notch
