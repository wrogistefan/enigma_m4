import os

os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")

import pytest

pytest.importorskip("PySide6")

from PySide6.QtCore import Qt
from PySide6.QtTest import QTest
from PySide6.QtWidgets import QApplication, QPushButton

from enigma.desktop.app import MainWindow


@pytest.fixture(scope="session")
def qapp():
    application = QApplication.instance() or QApplication([])
    yield application


@pytest.fixture
def window(qapp):
    main_window = MainWindow()
    main_window.language_combo.setCurrentIndex(
        main_window.language_combo.findData("en")
    )
    main_window.show()
    qapp.processEvents()
    yield main_window
    main_window.close()
    qapp.processEvents()


def click(qapp, button):
    QTest.mouseClick(button, Qt.MouseButton.LeftButton)
    qapp.processEvents()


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


def test_m4_controls_and_defaults_appear_only_for_m4(window, qapp):
    assert window.greek_combo.isHidden()
    window.model_combo.setCurrentIndex(window.model_combo.findData("M4"))
    window.advanced_toggle.setChecked(True)
    qapp.processEvents()

    assert not window.greek_combo.isHidden()
    assert window.reflector_combo.currentData() == "B-THIN"
    assert window.positions_input.text() == "A,A,A,A"
    assert window.rings_input.text() == "0,0,0,0"

    window.message_input.setPlainText("A")
    click(qapp, window.process_button)
    assert window.output.toPlainText() == "B"
    assert window.positions_label.text().endswith("B, A, A, A")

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

    window.advanced_toggle.setChecked(True)
    qapp.processEvents()
    assert window.body_scroll_area.verticalScrollBar().maximum() > 0

    window.resize(1240, 800)
    qapp.processEvents()
    message_position = window.body_grid.getItemPosition(
        window.body_grid.indexOf(window.message_panel)
    )
    assert message_position[:2] == (0, 1)


def test_reset_language_and_model_labels_are_translated(window, qapp):
    window.language_combo.setCurrentIndex(window.language_combo.findData("pl"))
    window.model_combo.setCurrentIndex(window.model_combo.findData("M4"))
    window.advanced_toggle.setChecked(True)
    qapp.processEvents()

    assert window.advanced_toggle.text() == "Ustawienia zaawansowane"
    assert window.reflector_combo.currentText() == "Wąski B"
    assert window.process_button.text() == "Przetwórz"
