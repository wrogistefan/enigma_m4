import re
from dataclasses import replace
from pathlib import Path

from enigma.config import MachineConfig
from enigma.core.machine import EnigmaMachine
from enigma.core.plugboard import Plugboard
from enigma.core.reflector import Reflector
from enigma.core.rotor import Rotor
from enigma.data.reflectors import REFLECTOR_B_THIN, REFLECTOR_C_THIN
from enigma.data.rotors import (
    ROTOR_BETA,
    ROTOR_GAMMA,
    ROTOR_I,
    ROTOR_II,
    ROTOR_III,
    ROTOR_IV,
)


def test_m4_u534_message_key_and_plaintext():
    """Verify the public U-534 vector through the shared configuration API.

    https://www.cryptomuseum.com/crypto/enigma/msg/p1030681.htm
    The settings list correctly says NAEM; NEAM in the prose is a typo.
    Source settings are left-to-right, whereas our API is right-to-left.
    The repeated DUHF TETO indicators are not part of the encrypted body.
    """
    basic = MachineConfig(
        rotor_names=("VIII", "VI", "V"),
        greek_rotor="BETA",
        reflector="C-THIN",
        ring_settings=(11, 4, 15, 4),
        plugboard="AE BF CM DQ HU JN LX PR SZ VW",
        positions=tuple("MEAN"),
    )
    assert basic.process_text("QEOB") == "CDSZ"

    message = replace(basic, positions=tuple("ZSDC"))
    ciphertext = (
        "LANO TCTO UARB BFPM HPHG CZXT DYGA HGUF XGEW KBLK GJWL QXXT "
        "GPJJ AVTO CKZF SLPP QIHZ FXOE BWII EKFZ LCLO AQJU LJOY HSSM BBGW HZAN "
        "VOII PYRB RTDJ QDJJ OQKC XWDN BBTY VXLY TAPG VEAT XSON PNYN QFUD BBHH "
        "VWEP YEYD OHNL XKZD NWRH DUWU JUMW WVII WZXI VIUQ DRHY MNCY EFUA PNHO "
        "TKHK GDNP SAKN UAGH JZSM JBMH VTRE QEDG XHLZ WIFU SKDQ VELN MIMI THBH "
        "DBWV HDFY HJOQ IHOR TDJD BWXE MEAY XGYQ XOHF DMYU XXNO JAZR SGHP LWML "
        "RECW WUTL RTTV LBHY OORG LGOW UXNX HMHY FAAC QEKT HSJW"
    ).replace(" ", "")
    plaintext = (
        "KRKRALLEXXFOLGENDESISTSOFORTBEKANNTZUGEBENXXICHHABEFOLGELNBEBEFEHLERH"
        "ALTENXXJANSTERLEDESBISHERIGXNREICHSMARSCHALLSJGOERINGJSETZTDERFUEHRER"
        "SIEYHVRRGRZSSADMIRALYALSSEINENNACHFOLGEREINXSCHRIFTLSCHEVOLLMACHTUNTE"
        "RWEGSXABSOFORTSOLLENSIESAEMTLICHEMASSNAHMENVERFUEGENYDIESICHAUSDERGEG"
        "ENWAERTIGENLAGEERGEBENXGEZXREICHSLEITEIKKTULPEKKJBORMANNJXXOBXDXMMMDU"
        "RNHFKSTXKOMXADMXUUUBOOIEXKP"
    )
    assert message.process_text(ciphertext) == plaintext
    assert message.process_text(plaintext) == ciphertext


def test_website_historical_exercise_matches_reference():
    """Keep the guide's copyable public vector usable in the actual simulator."""
    source = (
        Path(__file__).resolve().parents[1]
        / "website/src/learning/historical-message.ts"
    ).read_text(encoding="utf-8")
    blocks = {}
    for name in ("historicalCiphertext", "historicalPlaintext"):
        match = re.search(r"export const " + name + r" = `([^`]+)`", source)
        assert match is not None
        blocks[name] = "".join(match.group(1).split())
    config = MachineConfig(
        rotor_names=("VIII", "VI", "V"),
        greek_rotor="BETA",
        reflector="C-THIN",
        ring_settings=(11, 4, 15, 4),
        positions=tuple("ZSDC"),
        plugboard="AE BF CM DQ HU JN LX PR SZ VW",
    )
    assert len(blocks["historicalCiphertext"]) == 372
    assert (
        config.process_text(blocks["historicalCiphertext"])
        == blocks["historicalPlaintext"]
    )


def make_m4(
    greek=ROTOR_BETA,
    reflector=REFLECTOR_B_THIN,
    positions=("A", "A", "A", "A"),
    rings=(0, 0, 0, 0),
    plugboard=None,
):
    """
    Build an M4 machine:

    Rotors order (right → left): III, II, I, Greek
    Greek rotor (Beta/Gamma) does NOT rotate.
    """
    if plugboard is None:
        plugboard = []

    # Greek rotor (Beta/Gamma) — does NOT rotate
    greek_wiring, _ = greek
    greek_rotor = Rotor(
        greek_wiring,
        notch=None,
        ring_setting=rings[3],
        position=positions[3],
    )

    # Standard M4 rotor order: III (right), II (middle), I (left)
    r_wiring, r_notch = ROTOR_III
    m_wiring, m_notch = ROTOR_II
    l_wiring, l_notch = ROTOR_I

    r = Rotor(r_wiring, notch=r_notch, ring_setting=rings[0], position=positions[0])
    m = Rotor(m_wiring, notch=m_notch, ring_setting=rings[1], position=positions[1])
    left = Rotor(l_wiring, notch=l_notch, ring_setting=rings[2], position=positions[2])

    reflector_obj = Reflector(reflector)
    plugboard_obj = Plugboard(plugboard)

    return EnigmaMachine([r, m, left, greek_rotor], reflector_obj, plugboard_obj)


# ---------------------------------------------------------
# 1. Beta + Thin B — kanoniczny test
# ---------------------------------------------------------
def test_m4_beta_thinb_single_letter():
    machine = make_m4(
        greek=ROTOR_BETA,
        reflector=REFLECTOR_B_THIN,
        positions=("A", "A", "A", "A"),
        rings=(0, 0, 0, 0),
        plugboard=[],
    )
    assert machine.encode_letter("A") == "B"


# ---------------------------------------------------------
# 2. Gamma + Thin C — poprawiony kanoniczny test
# ---------------------------------------------------------
def test_m4_gamma_thinc_single_letter():
    machine = make_m4(
        greek=ROTOR_GAMMA,
        reflector=REFLECTOR_C_THIN,
        positions=("A", "A", "A", "A"),
        rings=(0, 0, 0, 0),
        plugboard=[],
    )
    # Dla tej konfiguracji poprawny wynik to "P"
    out = machine.encode_letter("A")
    assert out == "P"


# ---------------------------------------------------------
# 3. Reversibility for full text
# ---------------------------------------------------------
def test_m4_full_text_reversibility():
    plaintext = "KRIEGSMARINEENIGMA"

    enc = make_m4()
    ciphertext = "".join(enc.encode_letter(c) for c in plaintext)

    dec = make_m4()
    decrypted = "".join(dec.encode_letter(c) for c in ciphertext)

    assert decrypted == plaintext


# ---------------------------------------------------------
# 4. Test with ring settings (historically important)
# ---------------------------------------------------------
def test_m4_ring_settings_effect():
    m1 = make_m4(rings=(0, 0, 0, 0))
    m2 = make_m4(rings=(1, 0, 0, 0))

    assert m1.encode_letter("A") != m2.encode_letter("A")


# ---------------------------------------------------------
# 5. Test with plugboard
# ---------------------------------------------------------
def test_m4_with_plugboard():
    machine = make_m4(
        plugboard=[("A", "B")],
    )
    out = machine.encode_letter("A")
    # Plugboard zmienia wejście, więc wynik nie powinien być "A"
    assert out != "A"
    assert "A" <= out <= "Z"


# ---------------------------------------------------------
# 6. Encrypt a full word (sanity)
# ---------------------------------------------------------
def test_m4_encrypt_word():
    machine = make_m4()
    plaintext = "HELLO"
    ciphertext = "".join(machine.encode_letter(c) for c in plaintext)

    assert len(ciphertext) == len(plaintext)
    assert all("A" <= ch <= "Z" for ch in ciphertext)


# ---------------------------------------------------------
# 7. Historical Kriegsmarine-style configuration example
# ---------------------------------------------------------
def test_m4_historical_kriegsmarine_example():
    """
    Example in the spirit of typical U-boat settings:
    Rotors: III-II-I
    Greek: Beta
    Reflector: Thin C
    Positions: Q E V A
    Rings: 4 2 1 0
    Plugboard: PO ML IU KZ
    (Nie sprawdzamy konkretnego szyfrogramu, tylko deterministyczność i poprawność zakresu.)
    """

    plugboard = [
        ("P", "O"),
        ("M", "L"),
        ("I", "U"),
        ("K", "Z"),
    ]

    machine = make_m4(
        greek=ROTOR_BETA,
        reflector=REFLECTOR_C_THIN,
        positions=("Q", "E", "V", "A"),
        rings=(4, 2, 1, 0),
        plugboard=plugboard,
    )

    out = machine.encode_letter("A")
    assert "A" <= out <= "Z"


def test_m4_kriegsmarine_message_vector():
    """Decrypt a published Kriegsmarine M4 message excerpt.

    The settings and message are the Kriegsmarine example documented by Dirk
    Rijmenants and credited to Stefan Krah's M4 project:
    https://www.ciphermachinesandcryptology.com/en/enigmasim.htm
    https://www.bytereef.org/m4_project.html
    """
    machine = EnigmaMachine(
        [
            Rotor(*ROTOR_I, ring_setting=21, position="A"),
            Rotor(*ROTOR_IV, position="N"),
            Rotor(*ROTOR_II, position="J"),
            Rotor(*ROTOR_BETA, position="V"),
        ],
        Reflector(REFLECTOR_B_THIN),
        Plugboard(
            [
                ("A", "T"),
                ("B", "L"),
                ("D", "F"),
                ("G", "J"),
                ("H", "M"),
                ("N", "W"),
                ("O", "P"),
                ("Q", "Y"),
                ("R", "Z"),
                ("V", "X"),
            ]
        ),
    )
    ciphertext = (
        "NCZW VUSX PNYM INHZ XMQX SFWX WLKJ AHSH NMCO CCAK UQPM KCSM"
    ).replace(" ", "")

    plaintext = "".join(machine.encode_letter(char) for char in ciphertext)

    assert plaintext == (
        "VONV ONJL OOKS JHFF TTTE INSE INSD REIZ WOYY QNNS NEUN INHA"
    ).replace(" ", "")


def test_m4_second_kriegsmarine_message_vector():
    """Decrypt an excerpt from the M4 Project's second naval message break.

    https://www.bytereef.org/m4-project-second-break.html
    """
    machine = EnigmaMachine(
        [
            Rotor(*ROTOR_I, ring_setting=21, position="F"),
            Rotor(*ROTOR_IV, ring_setting=13, position="S"),
            Rotor(*ROTOR_II, position="C"),
            Rotor(*ROTOR_BETA, position="M"),
        ],
        Reflector(REFLECTOR_B_THIN),
        Plugboard("AT CL DH EP FG IO JN KQ MU RX"),
    )
    ciphertext = (
        "tmkfnwzxffiiyxutihwmdhxifzeqvkdvmqswbqndyozftiwmjhxhyrpaczug"
    ).upper()

    plaintext = "".join(machine.encode_letter(char) for char in ciphertext)

    assert plaintext == ("VVVJSCHREEDERJAUFGELEITKURSFUENFFUENFGRADNICHTSGEFUNDENYMARS")
