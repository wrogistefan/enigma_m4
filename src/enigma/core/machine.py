from collections.abc import Sequence

from enigma.core.plugboard import Plugboard
from enigma.core.reflector import Reflector
from enigma.core.rotor import Rotor


class EnigmaMachine:
    def __init__(
        self, rotors: Sequence[Rotor], reflector: Reflector, plugboard: Plugboard
    ) -> None:
        if len(rotors) not in (3, 4):
            raise ValueError("An Enigma machine must have three or four rotors.")

        self.rotors = rotors
        self.reflector = reflector
        self.plugboard = plugboard

    def step(self) -> None:
        """
        Step rotors.
        M3: rotors = [r, m, l]
        M4: rotors = [r, m, l, greek]  (greek does NOT rotate)
        Implements authentic Enigma stepping rules.
        """

        # Always extract only the first 3 rotors for stepping
        r, m, left = self.rotors[:3]

        right_at_notch = r.at_notch()
        middle_at_notch = m.at_notch()

        # Decide from the pre-keypress state; each pawl advances at most once.
        if middle_at_notch:
            left.step()

        # Double-stepping occurs on successive keypresses, never twice on one.
        if right_at_notch or middle_at_notch:
            m.step()

        # Right rotor always steps
        r.step()

    def encode_letter(self, char: str) -> str:
        c = char.upper()
        if not ("A" <= c <= "Z"):
            return c

        self.step()

        # 2. Plugboard IN
        c = self.plugboard.swap(c)

        # 3. Forward through rotors (right → middle → left)
        for rotor in self.rotors:
            c = rotor.encode_forward(c)

        # 4. Reflector
        c = self.reflector.reflect(c)

        # 5. Backward through rotors (left → middle → right)
        for rotor in reversed(self.rotors):
            c = rotor.encode_backward(c)

        # 6. Plugboard OUT
        c = self.plugboard.swap(c)

        return c
