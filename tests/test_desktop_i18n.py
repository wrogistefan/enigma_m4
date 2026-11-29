import subprocess
import sys
from pathlib import Path

import pytest

from enigma.desktop.i18n import (
    SUPPORTED_LANGUAGES,
    language_for_locale,
    translation_catalog_path,
)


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
