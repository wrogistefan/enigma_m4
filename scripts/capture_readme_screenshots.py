"""Capture source UI documentation with synthetic input and isolated settings.

Run from the repository root with the desktop extra installed. These images
illustrate the source application, not a Store-delivered installation.
"""

import os
import sys
from pathlib import Path

import tomllib

os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from PySide6.QtCore import QSettings
from PySide6.QtGui import QFont, QFontDatabase
from PySide6.QtWidgets import QApplication

from enigma.desktop import about
from enigma.desktop.app import MainWindow


def main() -> None:
    app = QApplication([])
    app.setOrganizationName("EnigmaDocumentation")
    app.setApplicationName("SyntheticReleaseCapture")
    QSettings.setDefaultFormat(QSettings.Format.IniFormat)
    QSettings.setPath(
        QSettings.Format.IniFormat,
        QSettings.Scope.UserScope,
        str(ROOT / "build/readme-capture-settings"),
    )
    QSettings().clear()
    if sys.platform == "win32":
        fonts = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts"
        QFontDatabase.addApplicationFont(str(fonts / "segoeui.ttf"))
        app.setFont(QFont("Segoe UI", 10))
    source_version = tomllib.loads((ROOT / "pyproject.toml").read_text("utf-8"))[
        "project"
    ]["version"]
    target = ROOT / "docs/screenshots"
    for model, theme in (("M3", "light"), ("M4", "dark")):
        window = MainWindow()
        window.language_combo.setCurrentIndex(window.language_combo.findData("en"))
        window.model_combo.setCurrentIndex(window.model_combo.findData(model))
        window.appearance_combo.setCurrentIndex(window.appearance_combo.findData(theme))
        window.resize(1280, 960)
        window.message_input.setPlainText("HELLO WORLD")
        window._process_message()
        window.show()
        app.processEvents()
        assert window.output.toPlainText() == "ILBDA AMTAZ"
        assert window.grab().save(
            str(target / f"enigma-desktop-{model.lower()}-{theme}.png")
        )
        if model == "M3":
            dialog = about.ApplicationInfoDialog(window, licenses=True)
            dialog.resize(760, 560)
            dialog.show()
            app.processEvents()
            assert dialog.grab().save(str(target / "enigma-desktop-licenses.png"))
            dialog.close()
        window.close()
    QSettings().clear()
    QSettings().sync()
    print(f"Captured three source UI images for {source_version}.")


if __name__ == "__main__":
    main()
