"""Offline startup and resource checks for the installed Windows package."""

from tempfile import TemporaryDirectory

from PySide6.QtCore import QSettings
from PySide6.QtWidgets import QApplication

from enigma.desktop.about import AUTHOR, ApplicationInfoDialog
from enigma.desktop.app import _ASSET_DIRECTORY, MainWindow
from enigma.desktop.i18n import SUPPORTED_LANGUAGES, translation_catalog_path

_EXPECTED_MACHINE_LABELS = {
    "en": "Machine",
    "pl": "Maszyna",
    "de": "Maschine",
    "it": "Macchina",
    "ja": "機械",
}


def _process_round_trip(window: MainWindow, model: str, plaintext: str) -> None:
    model_index = window.model_combo.findData(model)
    if model_index < 0:
        raise RuntimeError(f"The {model} machine is unavailable.")
    window.model_combo.setCurrentIndex(model_index)
    window.message_input.setPlainText(plaintext)
    window._process_message()
    ciphertext = window.output.toPlainText()
    if not ciphertext:
        raise RuntimeError(f"The {model} machine did not produce output.")
    window.message_input.setPlainText(ciphertext)
    window._process_message()
    if window.output.toPlainText() != plaintext:
        raise RuntimeError(f"The {model} machine failed its round-trip test.")


def run_package_smoke_test() -> None:
    with TemporaryDirectory(prefix="enigma-package-smoke-") as settings_dir:
        QSettings.setDefaultFormat(QSettings.Format.IniFormat)
        QSettings.setPath(
            QSettings.Format.IniFormat,
            QSettings.Scope.UserScope,
            settings_dir,
        )
        application = QApplication.instance() or QApplication([])
        application.setOrganizationName("Enigma M4")
        application.setApplicationName("Package smoke test")
        window = MainWindow()
        try:
            window.show()
            application.processEvents()

            for asset_name in (
                "enigma-wordmark-light.svg",
                "enigma-wordmark-dark.svg",
                "enigma-app-icon-light.svg",
                "enigma-app-icon-dark.svg",
            ):
                asset_path = _ASSET_DIRECTORY / asset_name
                if not asset_path.is_file():
                    raise RuntimeError(f"Missing packaged artwork: {asset_path}")
            if window.windowIcon().isNull():
                raise RuntimeError("The packaged application icon could not be loaded.")
            if not (_ASSET_DIRECTORY.parent / "legal" / "README.txt").is_file():
                # Source checkouts keep notices outside src; frozen builds must
                # carry them next to the packaged desktop resources.
                import sys

                if getattr(sys, "frozen", False) or "__compiled__" in globals():
                    raise RuntimeError(
                        "The packaged runtime license materials are missing."
                    )

            for language_code in SUPPORTED_LANGUAGES:
                if (
                    language_code != "en"
                    and not translation_catalog_path(language_code).is_file()
                ):
                    raise RuntimeError(
                        f"Missing translation catalog for {language_code}."
                    )
                language_index = window.language_combo.findData(language_code)
                if language_index < 0:
                    raise RuntimeError(f"Language {language_code} is unavailable.")
                window.language_combo.setCurrentIndex(language_index)
                application.processEvents()
                if (
                    window._machine_label.text()
                    != _EXPECTED_MACHINE_LABELS[language_code]
                ):
                    raise RuntimeError(
                        f"Language {language_code} did not load correctly."
                    )
                dialog = ApplicationInfoDialog(window, licenses=True)
                try:
                    if AUTHOR not in dialog.about_text.toPlainText():
                        raise RuntimeError(
                            "The packaged author information is missing."
                        )
                    if (
                        not dialog.documents.count()
                        or not dialog.license_text.toPlainText()
                    ):
                        raise RuntimeError(
                            "The in-app license viewer has no documents."
                        )
                finally:
                    dialog.close()

            _process_round_trip(window, "M3", "AAAAA")
            _process_round_trip(window, "M4", "A")
        finally:
            window.close()
            application.processEvents()
            QSettings().clear()
