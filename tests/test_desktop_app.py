import os

os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")

import subprocess
import sys
from pathlib import Path

import pytest

pytest.importorskip("PySide6")

from PySide6.QtCore import QSettings, Qt
from PySide6.QtGui import QFont, QFontDatabase, QPalette
from PySide6.QtTest import QTest
from PySide6.QtWidgets import QApplication, QPushButton, QStyle, QStyleOptionComboBox

from enigma.desktop.app import _DARK_COLORS, _LIGHT_COLORS, MainWindow


def _contrast_ratio(foreground: str, background: str) -> float:
    def luminance(color: str) -> float:
        channels = [int(color[index : index + 2], 16) / 255 for index in (1, 3, 5)]
        linearized = [
            value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4
            for value in channels
        ]
        return sum(
            weight * value
            for weight, value in zip((0.2126, 0.7152, 0.0722), linearized)
        )

    levels = sorted((luminance(foreground), luminance(background)))
    return (levels[1] + 0.05) / (levels[0] + 0.05)


@pytest.fixture(scope="session")
def qapp(tmp_path_factory):
    application = QApplication.instance() or QApplication([])
    application.setOrganizationName("EnigmaM4Tests")
    application.setApplicationName("EnigmaM4DesktopTests")
    # Windows offscreen can otherwise use a missing-glyph fallback font,
    # which makes text-width assertions unrepresentative of the native UI.
    if sys.platform == "win32":
        font_path = Path(os.environ.get("WINDIR", "C:/Windows")) / "Fonts/segoeui.ttf"
        assert QFontDatabase.addApplicationFont(str(font_path)) >= 0
        application.setFont(QFont("Segoe UI", 10))
    # Keep persistence tests out of the user's registry and configuration files.
    settings_directory = tmp_path_factory.mktemp("desktop-settings")
    QSettings.setDefaultFormat(QSettings.Format.IniFormat)
    QSettings.setPath(
        QSettings.Format.IniFormat,
        QSettings.Scope.UserScope,
        str(settings_directory),
    )
    settings = QSettings()
    settings.clear()
    settings.sync()
    yield application
    settings.clear()
    settings.sync()


@pytest.fixture
def window(qapp):
    settings = QSettings()
    settings.clear()
    settings.sync()
    main_window = MainWindow()
    main_window.language_combo.setCurrentIndex(
        main_window.language_combo.findData("en")
    )
    main_window.show()
    qapp.processEvents()
    yield main_window
    main_window.close()
    qapp.processEvents()
    settings.clear()
    settings.sync()


def click(qapp, button):
    QTest.mouseClick(button, Qt.MouseButton.LeftButton)
    qapp.processEvents()


@pytest.mark.parametrize("link,licenses", [("licenses", True), ("about", False)])
def test_footer_opens_the_requested_in_app_tab(window, monkeypatch, link, licenses):
    from enigma.desktop import app as desktop_app

    opened = []

    class FakeDialog:
        def __init__(self, parent, *, licenses):
            assert parent is window
            opened.append(licenses)

        def exec(self):
            return 0

    monkeypatch.setattr(desktop_app, "ApplicationInfoDialog", FakeDialog)
    window._open_licenses(link)
    assert opened == [licenses]
    assert 'href="about"' in window.licenses_label.text()


@pytest.mark.parametrize("language", ["en", "pl", "de", "it", "ja"])
@pytest.mark.parametrize("theme", ["light", "dark"])
def test_about_and_licenses_show_local_plain_text(
    window, qapp, tmp_path, monkeypatch, language, theme
):
    from enigma.desktop import about

    (tmp_path / "BUILD-INFO.json").write_text('{"version":"1.2.0"}')
    license_text = "Synthetic license <script>never executed</script>\nOriginal text."
    (tmp_path / "Enigma-M4-MIT-LICENSE.txt").write_text(license_text, encoding="utf-8")
    (tmp_path / "LGPL.txt").write_text("Synthetic library notice", encoding="utf-8")
    monkeypatch.setattr(about, "legal_directory", lambda: tmp_path)
    window.language_combo.setCurrentIndex(window.language_combo.findData(language))
    window.appearance_combo.setCurrentIndex(window.appearance_combo.findData(theme))
    dialog = about.ApplicationInfoDialog(window, licenses=True)
    try:
        dialog.resize(360, 400)
        dialog.show()
        qapp.processEvents()
        assert "1.2.0" in dialog.about_text.toPlainText()
        assert about.AUTHOR in dialog.about_text.toPlainText()
        assert dialog.license_text.toPlainText() == license_text
        assert dialog.license_text.isReadOnly()
        assert dialog.license_text.tabChangesFocus()
        assert dialog.tabs.currentIndex() == 1
        assert dialog.close_button.text() == about._tr("Close")
        colors = _DARK_COLORS if theme == "dark" else _LIGHT_COLORS
        assert (
            dialog.palette().color(QPalette.ColorRole.Window).name()
            == colors["background"].lower()
        )
        assert dialog.width() == 360
        assert dialog.documents.geometry().right() <= dialog.width()
        assert "?" not in dialog.windowTitle() and "\ufffd" not in dialog.windowTitle()
        if language != "en":
            assert dialog.windowTitle() != "About Enigma M4"
        dialog.documents.setCurrentIndex(dialog.documents.findText("LGPL.txt"))
        assert dialog.license_text.toPlainText() == "Synthetic library notice"
        QTest.keyClick(dialog, Qt.Key.Key_Escape)
        assert not dialog.isVisible()
    finally:
        dialog.close()


def test_license_viewer_missing_materials_stays_in_app(window, tmp_path, monkeypatch):
    from enigma.desktop import about

    monkeypatch.setattr(about, "legal_directory", lambda: tmp_path / "missing")
    monkeypatch.setattr(about, "license_documents", lambda directory: {})
    dialog = about.ApplicationInfoDialog(window, licenses=True)
    assert dialog.license_text.toPlainText() == "License document is unavailable."
    dialog.close()


def test_license_listing_excludes_binary_archives_and_outside_links(tmp_path):
    from enigma.desktop.about import license_documents

    (tmp_path / "README.txt").write_text("Synthetic notice")
    (tmp_path / "COPYING").write_text("Synthetic extensionless license")
    (tmp_path / "archive.tar.xz").write_bytes(b"not a text license")
    sources = tmp_path / "sources"
    sources.mkdir()
    (sources / "unused.txt").write_text("not a notice")
    docs = license_documents(tmp_path)
    assert docs["README.txt"] == tmp_path / "README.txt"
    assert docs["COPYING"] == tmp_path / "COPYING"
    assert "archive.tar.xz" not in docs and "sources/unused.txt" not in docs


@pytest.mark.parametrize(
    "record", ['{"version":"1.2.0"}', '{"version":null}', "{", "[]"]
)
def test_about_version_prefers_valid_build_record_and_has_metadata_fallback(
    tmp_path, monkeypatch, record
):
    from enigma.desktop import about

    (tmp_path / "BUILD-INFO.json").write_text(record)
    monkeypatch.setattr(about, "version", lambda name: "1.1.2")
    expected = "1.2.0" if record == '{"version":"1.2.0"}' else "1.1.2"
    assert about.application_version(tmp_path) == expected


@pytest.mark.parametrize(
    "theme,colors", [("light", _LIGHT_COLORS), ("dark", _DARK_COLORS)]
)
def test_license_link_is_keyboard_accessible_and_has_theme_contrast(
    window, theme, colors
):
    window.appearance_combo.setCurrentIndex(window.appearance_combo.findData(theme))
    foreground = window.licenses_label.palette().color(QPalette.ColorRole.Link).name()
    assert _contrast_ratio(foreground, colors["background"]) >= 4.5
    assert (
        window.licenses_label.textInteractionFlags()
        & Qt.TextInteractionFlag.LinksAccessibleByKeyboard
    )


@pytest.mark.parametrize("language", ["pl", "de", "it", "ja"])
def test_license_notice_translation_has_no_encoding_replacement_characters(
    window, language
):
    window.language_combo.setCurrentIndex(window.language_combo.findData(language))
    notice = window.licenses_label.text()
    assert "?" not in notice and "\ufffd" not in notice
    assert 'href="licenses"' in notice


def test_m3_round_trip_uses_the_same_process_button(window, qapp):
    assert [button.text() for button in window.findChildren(QPushButton)] == [
        "Process",
        "Copy output",
        "Clear",
        "Reset settings",
    ]
    window.message_input.setPlainText("AAAAA")

    click(qapp, window.process_button)

    assert window.output.toPlainText() == "BDZGO"
    assert "F, A, A" in window.positions_label.text()
    window.message_input.setPlainText(window.output.toPlainText())

    click(qapp, window.process_button)

    assert window.output.toPlainText() == "AAAAA"


def test_m4_controls_are_visible_and_enabled_only_for_m4(window, qapp):
    assert not window.greek_combo.isVisible()
    assert not window._greek_label.isVisible()
    assert not window.greek_combo.isEnabled()
    window.model_combo.setCurrentIndex(window.model_combo.findData("M4"))
    qapp.processEvents()

    assert window.greek_combo.isVisible()
    assert window._greek_label.isVisible()
    assert window.greek_combo.isEnabled()
    assert window.reflector_combo.currentData() == "B-THIN"
    assert window.positions_input.text() == "A,A,A,A"
    assert window.rings_input.text() == "0,0,0,0"

    window.message_input.setPlainText("A")
    click(qapp, window.process_button)
    assert window.output.toPlainText() == "B"
    assert window.positions_label.text().endswith("B, A, A, A")

    window.model_combo.setCurrentIndex(window.model_combo.findData("M3"))
    qapp.processEvents()
    assert not window.greek_combo.isVisible()
    assert not window._greek_label.isVisible()
    assert window.positions_input.text() == "A,A,A"
    assert window.rings_input.text() == "0,0,0"

    window.message_input.setPlainText("B")
    click(qapp, window.process_button)
    assert window.output.toPlainText() == "A"


def test_invalid_configuration_shows_error_and_clears_stale_result(window, qapp):
    window.message_input.setPlainText("A")
    click(qapp, window.process_button)
    assert window.output.toPlainText() == "B"

    window.rotor_order.setText("I,I,III")
    click(qapp, window.process_button)

    assert window.output.toPlainText() == ""
    assert not window.copy_button.isEnabled()
    assert "Each moving rotor must be selected only once" in window.status_label.text()
    assert window.status_label.property("error") is True


def test_copy_clear_and_reset_actions(window, qapp):
    window.message_input.setPlainText("A")
    click(qapp, window.process_button)
    click(qapp, window.copy_button)
    assert qapp.clipboard().text() == "B"
    assert "clipboard" in window.status_label.text().lower()

    click(qapp, window.clear_button)
    assert window.message_input.toPlainText() == ""
    assert window.output.toPlainText() == ""
    assert not window.copy_button.isEnabled()

    window.model_combo.setCurrentIndex(window.model_combo.findData("M4"))
    window.rotor_order.setText("I,IV,II")
    click(qapp, window.reset_button)
    assert window.model_combo.currentData() == "M3"
    assert window.rotor_order.text() == "III,II,I"
    assert window.positions_input.text() == "A,A,A"
    assert window.rings_input.text() == "0,0,0"
    assert window.message_input.toPlainText() == ""


def test_copy_without_output_reports_actionable_status(window):
    window._copy_output()
    assert window.status_label.text() == "There is no output to copy."
    assert window.status_label.property("error") is True


def test_grouping_and_rotor_trace_can_be_enabled(window, qapp):
    window.message_input.setPlainText("AAAAAA")
    window.group_output_checkbox.setChecked(True)
    window.show_trace_checkbox.setChecked(True)
    click(qapp, window.process_button)

    assert window.output.toPlainText() == "BDZGO W"
    assert window.trace_output.isVisible()
    assert window.trace_output.toPlainText().splitlines()[0] == (
        "A: A, A, A -> B, A, A = B"
    )
    assert len(window.trace_output.toPlainText().splitlines()) == 6


def test_empty_trace_remains_available_when_toggled(window, qapp):
    window.message_input.setPlainText(" ! 123 ")
    window.show_trace_checkbox.setChecked(True)
    click(qapp, window.process_button)
    assert window.trace_output.isVisible()
    assert window.trace_output.toPlainText() == "No A-Z keypresses to trace."

    window.show_trace_checkbox.setChecked(False)
    window.show_trace_checkbox.setChecked(True)
    assert window.trace_output.isVisible()


def test_clear_handles_invalid_positions_without_crashing(window, qapp):
    window.positions_input.clear()
    click(qapp, window.clear_button)
    assert "Rotor positions" in window.positions_label.text()


def test_language_changes_apply_immediately_and_system_default_is_available(
    window, qapp
):
    for language_code, expected_machine_label in (
        ("pl", "Maszyna"),
        ("de", "Maschine"),
        ("it", "Macchina"),
        ("ja", "機械"),
        ("en", "Machine"),
    ):
        index = window.language_combo.findData(language_code)
        window.language_combo.setCurrentIndex(index)
        qapp.processEvents()
        assert window.current_language == language_code
        assert window._machine_label.text() == expected_machine_label

    system_index = window.language_combo.findData("system")
    window.language_combo.setCurrentIndex(system_index)
    qapp.processEvents()
    assert window._language_request == "system"
    assert window.language_combo.findData("system") >= 0


def test_light_dark_override_and_responsive_reflow(window, qapp):
    dark_index = window.appearance_combo.findData("dark")
    window.appearance_combo.setCurrentIndex(dark_index)
    qapp.processEvents()
    assert "#181C1B" in window.styleSheet()

    light_index = window.appearance_combo.findData("light")
    window.appearance_combo.setCurrentIndex(light_index)
    qapp.processEvents()
    assert "#F4F0E7" in window.styleSheet()
    assert "QWidget#centralWidget *" in window.styleSheet()
    assert "QWidget#bodyContent" in window.styleSheet()
    assert not window.windowIcon().isNull()

    window.resize(900, 700)
    qapp.processEvents()
    settings_position = window.body_grid.getItemPosition(
        window.body_grid.indexOf(window.settings_panel)
    )
    message_position = window.body_grid.getItemPosition(
        window.body_grid.indexOf(window.message_panel)
    )
    assert settings_position[:2] == (0, 0)
    assert message_position[:2] == (1, 0)

    qapp.processEvents()
    assert window.body_scroll_area.verticalScrollBar().maximum() > 0

    window.resize(1240, 800)
    qapp.processEvents()
    message_position = window.body_grid.getItemPosition(
        window.body_grid.indexOf(window.message_panel)
    )
    assert message_position[:2] == (0, 1)


def test_compact_layout_fits_narrow_windows_in_every_language(window, qapp):
    compact_labels = {
        "en": "Group in fives",
        "pl": "Grupuj po pięć",
        "de": "In Fünfergruppen",
        "it": "Raggruppa a cinque",
        "ja": "5文字ごとにまとめる",
    }

    window.resize(640, 400)
    qapp.processEvents()

    assert window.width() == 640
    assert window.minimumWidth() <= 640
    assert window.minimumHeight() <= 400
    assert window.wordmark.size().width() == 180
    assert window.body_grid.getItemPosition(
        window.body_grid.indexOf(window.message_panel)
    )[:2] == (1, 0)

    for language_code, expected_label in compact_labels.items():
        window.language_combo.setCurrentIndex(
            window.language_combo.findData(language_code)
        )
        qapp.processEvents()

        assert window.group_output_checkbox.text() == expected_label
        assert window.group_output_checkbox.toolTip()
        assert window.body.width() <= window.body_scroll_area.viewport().width()


def test_light_and_dark_text_and_primary_actions_meet_wcag_aa():
    assert _contrast_ratio(_LIGHT_COLORS["text"], _LIGHT_COLORS["background"]) >= 4.5
    assert _contrast_ratio(_LIGHT_COLORS["muted"], _LIGHT_COLORS["background"]) >= 4.5
    assert _contrast_ratio(_LIGHT_COLORS["error"], _LIGHT_COLORS["surface"]) >= 4.5
    assert _contrast_ratio("#FFFFFF", _LIGHT_COLORS["teal"]) >= 4.5
    assert _contrast_ratio(_DARK_COLORS["text"], _DARK_COLORS["background"]) >= 4.5
    assert _contrast_ratio(_DARK_COLORS["muted"], _DARK_COLORS["background"]) >= 4.5
    assert _contrast_ratio(_DARK_COLORS["error"], _DARK_COLORS["surface"]) >= 4.5
    assert _contrast_ratio(_DARK_COLORS["background"], _DARK_COLORS["teal"]) >= 4.5


@pytest.mark.parametrize("language", ["en", "pl", "de", "it", "ja"])
@pytest.mark.parametrize("model", ["M3", "M4"])
@pytest.mark.parametrize("theme", ["light", "dark"])
@pytest.mark.parametrize("size", [(640, 400), (900, 700), (1240, 800)])
def test_settings_are_visible_and_selected_values_fit(
    window, qapp, language, model, theme, size
):
    window.resize(*size)
    window.language_combo.setCurrentIndex(window.language_combo.findData(language))
    window.model_combo.setCurrentIndex(window.model_combo.findData(model))
    window.appearance_combo.setCurrentIndex(window.appearance_combo.findData(theme))
    qapp.processEvents()
    # Theme polish and translated combo contents enqueue a second layout pass.
    qapp.processEvents()

    assert window.greek_combo.isEnabled() == (model == "M4")
    assert window.greek_combo.isVisible() == (model == "M4")
    assert window._greek_label.isVisible() == (model == "M4")
    for field in (
        window.model_combo,
        window.rotor_order,
        window.reflector_combo,
        window.positions_input,
        window.rings_input,
        window.plugboard_input,
        window.group_output_checkbox,
        window.show_trace_checkbox,
    ):
        # A field may be below the scroll viewport, but never hidden in a section.
        assert field.isVisible()
        assert field.geometry().right() < window.settings_panel.width()

    for combo in (window.model_combo, window.reflector_combo, window.greek_combo):
        if not combo.isVisible():
            continue
        assert combo.width() == window.rotor_order.width()

    for combo in (
        window.model_combo,
        window.reflector_combo,
        window.greek_combo,
        window.language_combo,
        window.appearance_combo,
    ):
        if not combo.isVisible():
            continue
        option = QStyleOptionComboBox()
        combo.initStyleOption(option)
        text_rect = combo.style().subControlRect(
            QStyle.ComplexControl.CC_ComboBox,
            option,
            QStyle.SubControl.SC_ComboBoxEditField,
            combo,
        )
        assert text_rect.width() >= combo.fontMetrics().horizontalAdvance(
            combo.currentText()
        ), (language, model, theme, size, combo.objectName())
    assert window.body.width() <= window.body_scroll_area.viewport().width()


def test_reset_language_and_model_labels_are_translated(window, qapp):
    window.language_combo.setCurrentIndex(window.language_combo.findData("pl"))
    window.model_combo.setCurrentIndex(window.model_combo.findData("M4"))
    qapp.processEvents()

    assert window.rings_input.isVisible()
    assert window.plugboard_input.isVisible()
    assert window.reflector_combo.currentText() == "Wąski B"
    assert window.process_button.text() == "Przetwórz"


def test_explicit_language_preference_persists_without_saving_message_text(qapp):
    settings = QSettings()
    window = MainWindow()
    window.language_combo.setCurrentIndex(window.language_combo.findData("it"))
    window.message_input.setPlainText("PRIVATE MESSAGE")
    qapp.processEvents()
    settings.sync()

    assert settings.value("preferences/language") == "it"
    assert settings.allKeys() == ["preferences/language"]
    window.close()
    qapp.processEvents()

    project_source = str(Path(__file__).resolve().parents[1] / "src")
    environment = os.environ | {
        "PYTHONPATH": project_source,
        "QT_QPA_PLATFORM": "offscreen",
    }
    restarted = subprocess.run(
        [
            sys.executable,
            "-c",
            (
                "from PySide6.QtCore import QSettings; "
                "QSettings.setDefaultFormat(QSettings.Format.IniFormat); "
                "QSettings.setPath(QSettings.Format.IniFormat, "
                f"QSettings.Scope.UserScope, {str(Path(settings.fileName()).parents[1])!r}); "
                "from PySide6.QtWidgets import QApplication; "
                "app=QApplication([]); "
                "app.setOrganizationName('EnigmaM4Tests'); "
                "app.setApplicationName('EnigmaM4DesktopTests'); "
                "from enigma.desktop.app import MainWindow; "
                "print(MainWindow().current_language)"
            ),
        ],
        capture_output=True,
        check=True,
        cwd=Path(__file__).resolve().parents[1],
        env=environment,
        text=True,
    )
    assert restarted.stdout.strip() == "it"

    restored = MainWindow()
    assert restored.current_language == "it"
    assert restored.message_input.toPlainText() == ""

    restored.language_combo.setCurrentIndex(restored.language_combo.findData("system"))
    qapp.processEvents()
    settings.sync()
    assert not settings.contains("preferences/language")
    restored.close()
    defaults_restored = MainWindow()
    assert defaults_restored._language_request == "system"
    defaults_restored.close()


def test_invalid_saved_language_falls_back_to_system_without_crashing(qapp):
    settings = QSettings()
    settings.setValue("preferences/language", "xx")
    settings.sync()

    window = MainWindow()

    assert window._language_request == "system"
    assert not settings.contains("preferences/language")
    window.close()


@pytest.mark.parametrize(
    ("language_code", "expected_error"),
    [
        ("pl", "Każdy ruchomy wirnik można wybrać tylko raz."),
        ("de", "Jeder bewegliche Rotor darf nur einmal ausgewählt werden."),
        ("it", "Ogni rotore mobile può essere selezionato una sola volta."),
        ("ja", "可動ローターはそれぞれ1回だけ選択できます。"),
    ],
)
def test_configuration_errors_use_the_selected_language(
    window, qapp, language_code, expected_error
):
    window.language_combo.setCurrentIndex(window.language_combo.findData(language_code))
    window.rotor_order.setText("I,I,III")

    click(qapp, window.process_button)

    assert expected_error in window.status_label.text()
    assert window.status_label.property("error") is True


def test_validation_error_templates_keep_dynamic_values_translated(window, qapp):
    window.language_combo.setCurrentIndex(window.language_combo.findData("de"))
    assert (
        window._translate_validation_error(
            ValueError("Unknown moving rotor(s): CUSTOM.")
        )
        == "Unbekannte bewegliche Rotoren: CUSTOM."
    )
    assert (
        window._translate_validation_error(
            ValueError("Provide exactly 4 ring settings.")
        )
        == "Geben Sie genau 4 Ringstellungen an."
    )
    assert (
        window._translate_validation_error(ValueError("Invalid plugboard token: 'X'"))
        == "Ungültige Steckbrett-Angabe: 'X'"
    )


def test_help_disclaimer_and_accessible_names_follow_the_selected_language(
    window, qapp
):
    window.language_combo.setCurrentIndex(window.language_combo.findData("ja"))
    qapp.processEvents()

    available = qapp.primaryScreen().availableGeometry()
    assert window.minimumSize().width() == min(640, max(320, available.width() - 24))
    assert window.minimumSize().height() == min(400, max(260, available.height() - 64))
    assert "歴史学習用" in window.disclaimer_label.text()
    assert window.model_combo.accessibleName() == "機種"
    assert window.message_input.accessibleName() == "メッセージ"
    assert window.process_button.accessibleName() == "処理"
    assert "暗号化と復号には同じ操作" in window.process_button.toolTip()
