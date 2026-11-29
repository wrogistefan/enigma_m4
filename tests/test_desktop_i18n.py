import ast
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import pytest

from enigma.desktop.i18n import (
    SUPPORTED_LANGUAGES,
    language_for_locale,
    translation_catalog_path,
)
from enigma.desktop.resources import desktop_resource_directory

_ADDITIONAL_TRANSLATION_SOURCES = {
    "A",
    "B",
    "C",
    "Educational historical simulator. Not for modern secure encryption.",
    "Machine model",
    "Machine settings",
    "Message workspace",
    "Clear message and output",
    (
        "Use the same operation for encryption and decryption. For decryption, "
        "enter ciphertext with the same settings and starting positions."
    ),
    "Unable to save the language preference.",
    "An Enigma configuration requires exactly three moving rotors.",
    "Each moving rotor must be selected only once.",
    "Unknown moving rotor(s): {rotors}.",
    "Unknown reflector: {reflector}.",
    "M3 configurations require a standard reflector (A, B, or C).",
    "The M4 Greek rotor must be BETA or GAMMA.",
    "M4 configurations require a thin reflector (B-THIN or C-THIN).",
    "Provide exactly {count} rotor positions.",
    "Provide exactly {count} ring settings.",
    "Rotor positions must each be a single letter from A to Z.",
    "Ring settings must each be an integer from 0 to 25.",
    "Invalid plugboard token: {token}",
    "Letter {letter} is already used in another pair.",
    "Plugboard cannot have more than 10 pairs.",
    "Cannot connect letter {letter} to itself.",
    "Invalid plugboard character: {character}",
    "Plugboard pairs must use PO ML or A-B C-D format.",
}


def _static_translation_sources() -> set[str]:
    app_path = (
        Path(__file__).resolve().parents[1] / "src" / "enigma" / "desktop" / "app.py"
    )
    tree = ast.parse(app_path.read_text(encoding="utf-8"))
    return {
        node.args[0].value
        for node in ast.walk(tree)
        if isinstance(node, ast.Call)
        and isinstance(node.func, ast.Attribute)
        and node.func.attr == "tr"
        and node.args
        and isinstance(node.args[0], ast.Constant)
        and isinstance(node.args[0].value, str)
    }


@pytest.mark.parametrize(
    ("locale_name", "expected"),
    [
        ("en_US", "en"),
        ("pl-PL", "pl"),
        ("de_DE", "de"),
        ("it_IT", "it"),
        ("ja_JP", "ja"),
        ("ja-JP-u-ca-japanese", "ja"),
        ("zh_CN", "en"),
        ("", "en"),
    ],
)
def test_language_for_locale_matches_language_and_falls_back(locale_name, expected):
    assert language_for_locale(locale_name) == expected


def test_language_for_locale_rejects_non_string_input():
    with pytest.raises(TypeError, match="locale_name must be a string"):
        language_for_locale(None)


def test_all_non_english_languages_have_bundled_qt_catalogs():
    assert SUPPORTED_LANGUAGES == ("en", "pl", "de", "it", "ja")
    for language_code in SUPPORTED_LANGUAGES[1:]:
        assert translation_catalog_path(language_code).is_file()


def test_desktop_resources_resolve_relative_to_standalone_executable(
    tmp_path, monkeypatch
):
    executable_directory = tmp_path / "installed"
    asset_directory = executable_directory / "enigma" / "desktop" / "assets"
    asset_directory.mkdir(parents=True)
    monkeypatch.setattr(
        "enigma.desktop.resources.sys.executable",
        str(executable_directory / "Enigma.exe"),
    )

    assert desktop_resource_directory("assets") == asset_directory


def test_catalogs_cover_ui_strings_and_preserve_placeholders():
    required_sources = _static_translation_sources() | _ADDITIONAL_TRANSLATION_SOURCES
    placeholder_pattern = re.compile(r"\{[a-zA-Z_][a-zA-Z0-9_]*\}")
    for language_code in SUPPORTED_LANGUAGES[1:]:
        catalog = translation_catalog_path(language_code).with_suffix(".ts")
        messages = {
            message.findtext("source"): message.findtext("translation")
            for message in ET.parse(catalog).findall(".//message")
        }
        missing = required_sources - messages.keys()
        assert not missing, f"{language_code} catalog is missing: {sorted(missing)}"
        for source, translation in messages.items():
            assert translation and translation.strip(), (
                f"Empty {language_code} translation for {source!r}"
            )
            assert placeholder_pattern.findall(source) == placeholder_pattern.findall(
                translation
            )


def test_runtime_artwork_matches_approved_d00_assets():
    root = Path(__file__).resolve().parents[1]
    asset_names = (
        "enigma-wordmark-light.svg",
        "enigma-wordmark-dark.svg",
        "enigma-app-icon-light.svg",
        "enigma-app-icon-dark.svg",
    )
    for asset_name in asset_names:
        approved = root / "docs" / "desktop" / "artwork" / asset_name
        bundled = root / "src" / "enigma" / "desktop" / "assets" / asset_name
        assert bundled.read_bytes() == approved.read_bytes()


@pytest.mark.parametrize("language_code", ["en", "xx"])
def test_translation_catalog_path_rejects_missing_catalogs(language_code):
    with pytest.raises(ValueError, match="No translation catalog"):
        translation_catalog_path(language_code)


def test_importing_core_package_does_not_import_pyside6():
    subprocess.run(
        [
            sys.executable,
            "-c",
            (
                "import sys, enigma; "
                "assert not any(name == 'PySide6' or name.startswith('PySide6.') "
                "for name in sys.modules)"
            ),
        ],
        check=True,
    )
