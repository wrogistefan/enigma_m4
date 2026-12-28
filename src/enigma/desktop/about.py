"""Local application information and plain-text license viewer."""

import json
import re
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path

import PySide6
from PySide6.QtCore import QCoreApplication, qVersion
from PySide6.QtGui import QTextOption
from PySide6.QtWidgets import (
    QComboBox,
    QDialog,
    QDialogButtonBox,
    QLabel,
    QPlainTextEdit,
    QTabWidget,
    QVBoxLayout,
    QWidget,
)

from enigma.desktop.resources import desktop_resource_directory

AUTHOR = "Łukasz Perek"
_MAX_TEXT_SIZE = 1024 * 1024


def _tr(text: str) -> str:
    return QCoreApplication.translate("MainWindow", text)


def legal_directory() -> Path:
    directory = desktop_resource_directory("legal")
    if directory.is_dir():
        return directory
    return Path(__file__).resolve().parents[3] / "packaging/legal/runtime"


def application_version(directory: Path) -> str:
    """Use the frozen build record before optional installed Python metadata."""
    record = directory / "BUILD-INFO.json"
    try:
        if record.stat().st_size <= _MAX_TEXT_SIZE:
            value = json.loads(record.read_text("utf-8"))["version"]
            if isinstance(value, str) and re.fullmatch(r"\d+\.\d+\.\d+", value):
                return value
    except (OSError, ValueError, KeyError, TypeError):
        pass
    try:
        return version("enigma-m4")
    except PackageNotFoundError:
        return _tr("Development checkout")


def license_documents(directory: Path) -> dict[str, Path]:
    """List readable notices, excluding archives and redirected filesystem paths."""
    result = {}
    if directory.is_dir():
        for path in sorted(directory.rglob("*")):
            relative = path.relative_to(directory)
            if (
                "sources" in relative.parts
                or relative.as_posix() == "Enigma-M4-MIT-LICENSE.txt"
                or path.suffix.lower()
                not in {"", ".txt", ".json", ".h", ".md", ".chromium"}
                or path.is_symlink()
                or not path.is_file()
                or not path.resolve().is_relative_to(directory.resolve())
                or path.stat().st_size > _MAX_TEXT_SIZE
            ):
                continue
            result[relative.as_posix()] = path
    application_license = directory / "Enigma-M4-MIT-LICENSE.txt"
    if not application_license.is_file():
        application_license = Path(__file__).resolve().parents[3] / "LICENSE"
    if application_license.is_file():
        result = {"Enigma M4 — MIT": application_license, **result}
    return result


class ApplicationInfoDialog(QDialog):
    """Show author/version and original license text without opening a browser."""

    def __init__(self, parent: QWidget, *, licenses: bool = False) -> None:
        super().__init__(parent)
        self.setWindowTitle(_tr("About Enigma M4"))
        self.setObjectName("applicationInfoDialog")
        self.setMinimumSize(320, 280)
        available = self.screen().availableGeometry()
        self.resize(min(760, available.width() - 32), min(560, available.height() - 48))
        layout = QVBoxLayout(self)
        self.tabs = QTabWidget(self)
        layout.addWidget(self.tabs)
        directory = legal_directory()
        self.about_text = self._reader()
        self.about_text.setAccessibleName(_tr("About Enigma M4"))
        self.about_text.setPlainText(
            "\n\n".join(
                (
                    "Enigma M4",
                    _tr("Version: {version}").format(
                        version=application_version(directory)
                    ),
                    _tr("Author: {author}").format(author=AUTHOR),
                    _tr("Application license: MIT"),
                    _tr(
                        "Educational historical simulator. Not for modern secure encryption."
                    ),
                    f"Qt {qVersion()} / PySide6 {PySide6.__version__}",
                    "https://github.com/wrogistefan/enigma_m4",
                )
            )
        )
        self.tabs.addTab(self.about_text, _tr("About"))
        license_page = QWidget(self)
        license_layout = QVBoxLayout(license_page)
        label = QLabel(_tr("License document"), license_page)
        self.documents = QComboBox(license_page)
        self.documents.setAccessibleName(_tr("License document"))
        self.documents.setSizeAdjustPolicy(
            QComboBox.SizeAdjustPolicy.AdjustToMinimumContentsLengthWithIcon
        )
        self.documents.setMinimumContentsLength(12)
        label.setBuddy(self.documents)
        license_layout.addWidget(label)
        license_layout.addWidget(self.documents)
        self.license_text = self._reader()
        self.license_text.setAccessibleName(_tr("License text"))
        license_layout.addWidget(self.license_text, 1)
        note = QLabel(
            _tr(
                "Corresponding source archives are included in the Windows distribution."
            ),
            license_page,
        )
        note.setWordWrap(True)
        license_layout.addWidget(note)
        for name, path in license_documents(directory).items():
            self.documents.addItem(name, path)
        self.documents.currentIndexChanged.connect(self._show_document)
        self._show_document()
        self.tabs.addTab(license_page, _tr("Licenses and sources"))
        self.tabs.setCurrentIndex(1 if licenses else 0)
        buttons = QDialogButtonBox(self)
        self.close_button = buttons.addButton(
            _tr("Close"), QDialogButtonBox.ButtonRole.RejectRole
        )
        buttons.rejected.connect(self.reject)
        layout.addWidget(buttons)

    def _reader(self) -> QPlainTextEdit:
        reader = QPlainTextEdit(self)
        reader.setReadOnly(True)
        reader.setTabChangesFocus(True)
        reader.setWordWrapMode(QTextOption.WrapMode.WrapAtWordBoundaryOrAnywhere)
        return reader

    def _show_document(self, _index: int = 0) -> None:
        path = self.documents.currentData()
        try:
            if path is None or path.stat().st_size > _MAX_TEXT_SIZE:
                raise OSError("Unavailable license document")
            self.license_text.setPlainText(path.read_text("utf-8"))
        except (OSError, UnicodeError):
            self.license_text.setPlainText(_tr("License document is unavailable."))
