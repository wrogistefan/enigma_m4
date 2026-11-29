"""Locale selection and translation catalog paths for the desktop UI."""

from pathlib import Path

from enigma.desktop.resources import desktop_resource_directory

LANGUAGE_NAMES = {
    "en": "English",
    "pl": "Polski",
    "de": "Deutsch",
    "it": "Italiano",
    "ja": "日本語",
}
SUPPORTED_LANGUAGES = tuple(LANGUAGE_NAMES)


def language_for_locale(locale_name: str) -> str:
    """Return a supported language code, falling back to English."""
    if not isinstance(locale_name, str):
        raise TypeError("locale_name must be a string.")

    language_code = locale_name.replace("-", "_").split("_", maxsplit=1)[0].lower()
    if language_code in LANGUAGE_NAMES:
        return language_code
    return "en"


def translation_catalog_path(language_code: str) -> Path:
    """Return the bundled Qt catalog path for a non-English language."""
    if language_code not in SUPPORTED_LANGUAGES or language_code == "en":
        raise ValueError(f"No translation catalog for {language_code!r}.")
    return desktop_resource_directory("translations") / f"enigma_{language_code}.qm"
