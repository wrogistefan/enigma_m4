class Reflector:
    """Represents an Enigma reflector (Umkehrwalze)."""

    def __init__(self, wiring: str, involution: bool = True) -> None:
        if not isinstance(wiring, str) or len(wiring) != 26:
            raise ValueError("Reflector wiring must be 26 characters long.")

        self.wiring = wiring.upper()
        if set(self.wiring) != set("ABCDEFGHIJKLMNOPQRSTUVWXYZ"):
            raise ValueError(
                "Reflector wiring must contain each letter A-Z exactly once."
            )

        self.involution = involution

        if self.involution:
            for i, c in enumerate(self.wiring):
                j = ord(c) - ord("A")

                if i == j:
                    raise ValueError("Reflector cannot map a letter to itself.")

                if self.wiring[j] != chr(ord("A") + i):
                    raise ValueError("Reflector wiring must be an involution.")

    @staticmethod
    def _char_to_index(c: str) -> int:
        return ord(c) - ord("A")

    @staticmethod
    def _index_to_char(i: int) -> str:
        return chr(ord("A") + i)

    def reflect(self, char: str) -> str:
        """Reflect a character through the reflector."""
        c = char.upper()
        if c < "A" or c > "Z":
            return c

        i = self._char_to_index(c)
        return self.wiring[i]
