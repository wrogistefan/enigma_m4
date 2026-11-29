def group_ciphertext(ciphertext: str) -> str:
    """Insert a display space after each five letters, preserving other text."""
    grouped: list[str] = []
    letter_count = 0

    for index, character in enumerate(ciphertext):
        grouped.append(character)
        if "A" <= character <= "Z":
            letter_count += 1
            next_is_letter = (
                index + 1 < len(ciphertext) and "A" <= ciphertext[index + 1] <= "Z"
            )
            if letter_count % 5 == 0 and next_is_letter:
                grouped.append(" ")

    return "".join(grouped)
