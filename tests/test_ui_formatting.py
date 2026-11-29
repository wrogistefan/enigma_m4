from enigma.ui.formatting import group_ciphertext


def test_groups_letters_in_blocks_of_five():
    assert group_ciphertext("ABCDEFGHIJKL") == "ABCDE FGHIJ KL"


def test_grouping_preserves_existing_spaces_and_punctuation():
    assert group_ciphertext("HELLO, WORLD!") == "HELLO, WORLD!"


def test_grouping_leaves_text_without_letters_unchanged():
    assert group_ciphertext(" ! 123 ") == " ! 123 "
