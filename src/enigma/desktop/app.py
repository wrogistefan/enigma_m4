"""PySide6 desktop interface for the Enigma simulator."""

from __future__ import annotations

import sys

from PySide6.QtCore import QLocale, QSettings, Qt, QTranslator
from PySide6.QtGui import (
    QCloseEvent,
    QColor,
    QIcon,
    QKeySequence,
    QPalette,
    QResizeEvent,
    QShortcut,
)
from PySide6.QtSvgWidgets import QSvgWidget
from PySide6.QtWidgets import (
    QApplication,
    QCheckBox,
    QComboBox,
    QFormLayout,
    QGridLayout,
    QGroupBox,
    QHBoxLayout,
    QLabel,
    QLineEdit,
    QMainWindow,
    QPlainTextEdit,
    QPushButton,
    QScrollArea,
    QSizePolicy,
    QVBoxLayout,
    QWidget,
)

from enigma import MachineConfig, process_message
from enigma.desktop.about import ApplicationInfoDialog
from enigma.desktop.i18n import (
    LANGUAGE_NAMES,
    SUPPORTED_LANGUAGES,
    language_for_locale,
    translation_catalog_path,
)
from enigma.desktop.resources import desktop_resource_directory
from enigma.ui.formatting import group_ciphertext

_ASSET_DIRECTORY = desktop_resource_directory("assets")
_DARK_COLORS = {
    "background": "#181C1B",
    "surface": "#252D2B",
    "raised": "#303A37",
    "text": "#F1EEE6",
    "muted": "#B8C0B9",
    "brass": "#D5A85F",
    "teal": "#80C8BA",
    "border": "#495653",
    "error": "#F3A092",
}
_LIGHT_COLORS = {
    "background": "#F4F0E7",
    "surface": "#FFFCF5",
    "raised": "#EDE7DB",
    "text": "#202A2B",
    "muted": "#626D6C",
    "brass": "#A97935",
    "teal": "#28645F",
    "border": "#D9D2C5",
    "error": "#A43D32",
}
_LANGUAGE_SETTINGS_KEY = "preferences/language"


class MainWindow(QMainWindow):
    """Responsive M3/M4 interface backed by the shared processing service."""

    def __init__(self) -> None:
        super().__init__()
        application = QApplication.instance()
        if application is None:
            raise RuntimeError("Create QApplication before MainWindow.")
        if not isinstance(application, QApplication):
            raise TypeError("MainWindow requires a QApplication instance.")
        self._application = application
        self._settings = QSettings()
        stored_language = self._settings.value(_LANGUAGE_SETTINGS_KEY, "system")
        if not isinstance(stored_language, str) or (
            stored_language != "system" and stored_language not in SUPPORTED_LANGUAGES
        ):
            self._settings.remove(_LANGUAGE_SETTINGS_KEY)
            self._settings.sync()
            if self._settings.status() != QSettings.Status.NoError:
                raise RuntimeError("Unable to reset the saved language preference.")
            stored_language = "system"
        self._language_request = stored_language
        self.current_language = "en"
        self._translator: QTranslator | None = None
        self._last_trace_text = ""
        self._trace_requested = False
        self._narrow_layout = False
        self._compact_layout = False
        self._current_model = "M3"

        self._activate_language(self._language_request, refresh=False)
        self._build_ui()
        self._retranslate_ui()
        self._apply_theme()
        self._application.styleHints().colorSchemeChanged.connect(
            self._on_system_palette_changed
        )
        self._application.paletteChanged.connect(self._on_system_palette_changed)
        screen = self._application.primaryScreen()
        if screen is None:
            available_width, available_height = 1264, 864
        else:
            available = screen.availableGeometry()
            available_width = max(320, available.width() - 24)
            available_height = max(260, available.height() - 64)
        minimum_width = min(640, available_width)
        minimum_height = min(400, available_height)
        self.setMinimumSize(minimum_width, minimum_height)
        self.resize(
            min(1240, available_width),
            min(800, available_height),
        )

    def _activate_language(
        self, language_request: str, *, refresh: bool = True
    ) -> None:
        if language_request == "system":
            language_code = language_for_locale(QLocale.system().name())
        elif language_request in SUPPORTED_LANGUAGES:
            language_code = language_request
        else:
            raise ValueError(f"Unsupported language selection: {language_request!r}.")

        new_translator: QTranslator | None = None
        if language_code != "en":
            new_translator = QTranslator(self)
            catalog_path = translation_catalog_path(language_code)
            if not new_translator.load(str(catalog_path)):
                new_translator.deleteLater()
                raise RuntimeError(
                    f"Unable to load translation catalog: {catalog_path}"
                )

        if new_translator is not None and not self._application.installTranslator(
            new_translator
        ):
            new_translator.deleteLater()
            raise RuntimeError(
                f"Unable to install translation catalog for {language_code}."
            )
        if self._translator is not None:
            self._application.removeTranslator(self._translator)
            self._translator.deleteLater()
        self._translator = new_translator
        self._language_request = language_request
        self.current_language = language_code
        if refresh and hasattr(self, "language_combo"):
            self._retranslate_ui()
            self._apply_theme()

    def _build_ui(self) -> None:
        self.setObjectName("enigmaMainWindow")
        central = QWidget(self)
        central.setObjectName("centralWidget")
        root = QVBoxLayout(central)
        root.setContentsMargins(24, 18, 24, 20)
        root.setSpacing(16)

        header = QWidget(central)
        header_layout = QHBoxLayout(header)
        header_layout.setContentsMargins(0, 0, 0, 0)
        self.wordmark = QSvgWidget(header)
        self.wordmark.setObjectName("wordmark")
        self.wordmark.setFixedSize(220, 80)
        self.wordmark.setAccessibleName("Enigma M3/M4")
        header_layout.addWidget(self.wordmark)
        header_layout.addStretch(1)

        preferences = QFormLayout()
        preferences.setFieldGrowthPolicy(
            QFormLayout.FieldGrowthPolicy.ExpandingFieldsGrow
        )
        self._header_preferences = preferences
        self.language_combo = QComboBox(header)
        self.language_combo.setObjectName("languageCombo")
        self.language_combo.setAccessibleName(self.tr("Language"))
        self.appearance_combo = QComboBox(header)
        self.appearance_combo.setObjectName("appearanceCombo")
        self.appearance_combo.setAccessibleName(self.tr("Appearance"))
        self._language_label = QLabel(header)
        self._appearance_label = QLabel(header)
        preferences.addRow(self._language_label, self.language_combo)
        preferences.addRow(self._appearance_label, self.appearance_combo)
        for combo in (self.language_combo, self.appearance_combo):
            combo.setSizePolicy(QSizePolicy.Policy.Expanding, QSizePolicy.Policy.Fixed)
        header_layout.addLayout(preferences)
        root.addWidget(header)

        self.help_label = QLabel(central)
        self.help_label.setObjectName("helpLabel")
        self.help_label.setWordWrap(True)
        root.addWidget(self.help_label)

        self.disclaimer_label = QLabel(central)
        self.disclaimer_label.setObjectName("disclaimerLabel")
        self.disclaimer_label.setWordWrap(True)
        root.addWidget(self.disclaimer_label)

        self.body = QWidget(central)
        self.body.setObjectName("bodyContent")
        self.body_grid = QGridLayout(self.body)
        self.body_grid.setContentsMargins(0, 0, 0, 0)
        self.body_grid.setSpacing(18)
        self._build_settings_panel()
        self._build_message_panel()
        self.body_scroll_area = QScrollArea(central)
        self.body_scroll_area.setObjectName("bodyScrollArea")
        self.body_scroll_area.setFrameShape(QScrollArea.Shape.NoFrame)
        self.body_scroll_area.setWidgetResizable(True)
        self.body_scroll_area.setHorizontalScrollBarPolicy(
            Qt.ScrollBarPolicy.ScrollBarAlwaysOff
        )
        self.body_scroll_area.setWidget(self.body)
        root.addWidget(self.body_scroll_area, 1)
        self.licenses_label = QLabel(central)
        self.licenses_label.setObjectName("licensesLabel")
        self.licenses_label.setWordWrap(True)
        self.licenses_label.setTextInteractionFlags(
            Qt.TextInteractionFlag.LinksAccessibleByMouse
            | Qt.TextInteractionFlag.LinksAccessibleByKeyboard
        )
        self.licenses_label.linkActivated.connect(self._open_licenses)
        root.addWidget(self.licenses_label)
        self.setCentralWidget(central)

        self.language_combo.currentIndexChanged.connect(self._on_language_changed)
        self.appearance_combo.currentIndexChanged.connect(self._apply_theme)
        self.model_combo.currentIndexChanged.connect(self._update_model_controls)
        self.show_trace_checkbox.toggled.connect(self._toggle_trace)
        self.process_button.clicked.connect(self._process_message)
        self.copy_button.clicked.connect(self._copy_output)
        self.clear_button.clicked.connect(self._clear_messages)
        self.reset_button.clicked.connect(self._reset_settings)

        self._process_shortcut = QShortcut(QKeySequence("Ctrl+Return"), self)
        self._process_shortcut.activated.connect(self._process_message)
        self._clear_shortcut = QShortcut(QKeySequence("Ctrl+L"), self)
        self._clear_shortcut.activated.connect(self._clear_messages)

    def _build_settings_panel(self) -> None:
        self.settings_panel = QGroupBox(self.body)
        self.settings_panel.setObjectName("settingsPanel")
        self.settings_panel.setAccessibleName(self.tr("Machine settings"))
        settings_layout = QVBoxLayout(self.settings_panel)
        settings_layout.setAlignment(Qt.AlignmentFlag.AlignTop)
        form = QVBoxLayout()

        self.model_combo = QComboBox(self.settings_panel)
        self.model_combo.setObjectName("machineModel")
        self.model_combo.setAccessibleName(self.tr("Machine model"))
        self.model_combo.addItem("M3", "M3")
        self.model_combo.addItem("M4", "M4")
        self.rotor_order = QLineEdit("III,II,I", self.settings_panel)
        self.rotor_order.setObjectName("rotorOrder")
        self.rotor_order.setAccessibleName(self.tr("Moving rotors"))
        self.reflector_combo = QComboBox(self.settings_panel)
        self.reflector_combo.setObjectName("reflector")
        self.reflector_combo.setAccessibleName(self.tr("Reflector"))
        self.positions_input = QLineEdit("A,A,A", self.settings_panel)
        self.positions_input.setObjectName("positions")
        self.positions_input.setAccessibleName(self.tr("Start positions"))

        self._machine_label = self._form_label("Machine", self.model_combo)
        self._rotor_label = self._form_label(
            "Moving rotors (right to left)", self.rotor_order
        )
        self._reflector_label = self._form_label("Reflector", self.reflector_combo)
        self._positions_label = self._form_label(
            "Start positions (right to left)", self.positions_input
        )
        form.addWidget(self._machine_label)
        form.addWidget(self.model_combo)
        form.addWidget(self._rotor_label)
        form.addWidget(self.rotor_order)
        form.addWidget(self._reflector_label)
        form.addWidget(self.reflector_combo)
        form.addWidget(self._positions_label)
        form.addWidget(self.positions_input)
        settings_layout.addLayout(form)

        self.rings_input = QLineEdit("0,0,0", self.settings_panel)
        self.rings_input.setObjectName("ringSettings")
        self.rings_input.setAccessibleName(self.tr("Ring settings"))
        self.greek_combo = QComboBox(self.settings_panel)
        self.greek_combo.setObjectName("greekRotor")
        self.greek_combo.setAccessibleName(self.tr("Greek rotor"))
        self.greek_combo.addItem("Beta", "BETA")
        self.greek_combo.addItem("Gamma", "GAMMA")
        self.plugboard_input = QLineEdit(self.settings_panel)
        self.plugboard_input.setObjectName("plugboard")
        self.plugboard_input.setAccessibleName(self.tr("Plugboard pairs"))
        self.plugboard_input.setPlaceholderText("e.g. PO ML or A-B C-D")
        self._rings_label = self._form_label(
            "Ring settings (right to left)", self.rings_input
        )
        self._greek_label = self._form_label("Greek rotor (M4)", self.greek_combo)
        self._plugboard_label = self._form_label(
            "Plugboard pairs", self.plugboard_input
        )
        form.addWidget(self._rings_label)
        form.addWidget(self.rings_input)
        form.addWidget(self._greek_label)
        form.addWidget(self.greek_combo)
        form.addWidget(self._plugboard_label)
        form.addWidget(self.plugboard_input)

        self.group_output_checkbox = QCheckBox(self.settings_panel)
        self.group_output_checkbox.setObjectName("groupOutput")
        self.show_trace_checkbox = QCheckBox(self.settings_panel)
        self.show_trace_checkbox.setObjectName("showTrace")
        settings_layout.addWidget(self.group_output_checkbox)
        settings_layout.addWidget(self.show_trace_checkbox)
        for combo in (self.model_combo, self.reflector_combo, self.greek_combo):
            combo.setSizePolicy(QSizePolicy.Policy.Expanding, QSizePolicy.Policy.Fixed)
        self.body_grid.addWidget(self.settings_panel, 0, 0)

    def _build_message_panel(self) -> None:
        self.message_panel = QGroupBox(self.body)
        self.message_panel.setObjectName("messagePanel")
        self.message_panel.setAccessibleName(self.tr("Message workspace"))
        layout = QVBoxLayout(self.message_panel)

        self.message_label = QLabel(self.message_panel)
        self.message_input = QPlainTextEdit(self.message_panel)
        self.message_input.setObjectName("messageInput")
        self.message_input.setMinimumHeight(116)
        self.message_input.setAccessibleName(self.tr("Message"))
        self.message_label.setBuddy(self.message_input)
        self.output_label = QLabel(self.message_panel)
        self.output = QPlainTextEdit(self.message_panel)
        self.output.setObjectName("messageOutput")
        self.output.setReadOnly(True)
        self.output.setMinimumHeight(116)
        self.output.setAccessibleName(self.tr("Processed output"))
        self.output_label.setBuddy(self.output)
        self.positions_label = QLabel(self.message_panel)
        self.positions_label.setObjectName("finalPositions")
        self.positions_label.setWordWrap(True)
        self.status_label = QLabel(self.message_panel)
        self.status_label.setObjectName("status")
        self.status_label.setWordWrap(True)
        self.trace_output = QPlainTextEdit(self.message_panel)
        self.trace_output.setObjectName("rotorTrace")
        self.trace_output.setReadOnly(True)
        self.trace_output.setMaximumHeight(150)
        self.trace_output.hide()

        layout.addWidget(self.message_label)
        layout.addWidget(self.message_input, 1)
        layout.addWidget(self.output_label)
        layout.addWidget(self.output, 1)
        layout.addWidget(self.positions_label)
        layout.addWidget(self.trace_output)
        layout.addWidget(self.status_label)

        actions = QGridLayout()
        actions.setHorizontalSpacing(8)
        actions.setVerticalSpacing(8)
        self._actions_layout = actions
        self.process_button = QPushButton(self.message_panel)
        self.process_button.setObjectName("processButton")
        self.process_button.setAccessibleName(self.tr("Process"))
        self.process_button.setDefault(True)
        self.copy_button = QPushButton(self.message_panel)
        self.copy_button.setObjectName("copyButton")
        self.copy_button.setAccessibleName(self.tr("Copy output"))
        self.copy_button.setEnabled(False)
        self.clear_button = QPushButton(self.message_panel)
        self.clear_button.setObjectName("clearButton")
        self.clear_button.setAccessibleName(self.tr("Clear message and output"))
        self.reset_button = QPushButton(self.message_panel)
        self.reset_button.setObjectName("resetButton")
        self.reset_button.setAccessibleName(self.tr("Reset settings"))
        self._action_buttons = (
            self.process_button,
            self.copy_button,
            self.clear_button,
            self.reset_button,
        )
        for column, button in enumerate(self._action_buttons):
            actions.addWidget(button, column // 2, column % 2)
            actions.setColumnStretch(column % 2, 1)
        layout.addLayout(actions)
        self.body_grid.addWidget(self.message_panel, 0, 1)

    def _form_label(self, source: str, buddy: QWidget) -> QLabel:
        label = QLabel(self.tr(source), self.settings_panel)
        label.setWordWrap(True)
        label.setBuddy(buddy)
        return label

    def _retranslate_ui(self) -> None:
        self.setWindowTitle(self.tr("Enigma M3/M4"))
        self.licenses_label.setText(self._license_notice())
        self.language_combo.setAccessibleName(self.tr("Language"))
        self.appearance_combo.setAccessibleName(self.tr("Appearance"))
        self.help_label.setText(
            self.tr(
                "Enigma uses the same operation for encryption and decryption. "
                "To decrypt a message, enter the ciphertext and use the same "
                "machine settings and starting rotor positions. Only letters "
                "A-Z advance the rotors; other characters are preserved."
            )
        )
        self.disclaimer_label.setText(
            self.tr(
                "Educational historical simulator. Not for modern secure encryption."
            )
        )
        self.settings_panel.setAccessibleName(self.tr("Machine settings"))
        self.message_panel.setAccessibleName(self.tr("Message workspace"))
        self.model_combo.setAccessibleName(self.tr("Machine model"))
        self.rotor_order.setAccessibleName(self.tr("Moving rotors"))
        self.reflector_combo.setAccessibleName(self.tr("Reflector"))
        self.positions_input.setAccessibleName(self.tr("Start positions"))
        self.rings_input.setAccessibleName(self.tr("Ring settings"))
        self.greek_combo.setAccessibleName(self.tr("Greek rotor"))
        self.plugboard_input.setAccessibleName(self.tr("Plugboard pairs"))
        self.message_input.setAccessibleName(self.tr("Message"))
        self.output.setAccessibleName(self.tr("Processed output"))
        self._language_label.setText(self.tr("Language"))
        self._appearance_label.setText(self.tr("Appearance"))
        self._machine_label.setText(self.tr("Machine"))
        self._rotor_label.setText(self.tr("Moving rotors (right to left)"))
        self._reflector_label.setText(self.tr("Reflector"))
        self._positions_label.setText(self.tr("Start positions (right to left)"))
        self._rings_label.setText(self.tr("Ring settings (right to left)"))
        self._greek_label.setText(self.tr("Greek rotor (M4)"))
        self._plugboard_label.setText(self.tr("Plugboard pairs"))
        self.greek_combo.setItemText(0, self.tr("Beta"))
        self.greek_combo.setItemText(1, self.tr("Gamma"))
        self.plugboard_input.setPlaceholderText(self.tr("e.g. PO ML or A-B C-D"))
        self.show_trace_checkbox.setText(self.tr("Show rotor stepping"))
        self.group_output_checkbox.setAccessibleName(
            self.tr("Group ciphertext in blocks of five")
        )
        self.show_trace_checkbox.setAccessibleName(self.tr("Show rotor stepping"))
        self._refresh_compact_option_text()
        self.message_label.setText(self.tr("Message"))
        self.output_label.setText(self.tr("Processed output"))
        self.process_button.setText(self.tr("Process"))
        self.process_button.setAccessibleName(self.tr("Process"))
        self.process_button.setToolTip(
            self.tr(
                "Use the same operation for encryption and decryption. "
                "For decryption, enter ciphertext with the same settings and "
                "starting positions."
            )
        )
        self.copy_button.setText(self.tr("Copy output"))
        self.copy_button.setAccessibleName(self.tr("Copy output"))
        self.clear_button.setText(self.tr("Clear"))
        self.clear_button.setAccessibleName(self.tr("Clear message and output"))
        self.reset_button.setText(self.tr("Reset settings"))
        self.reset_button.setAccessibleName(self.tr("Reset settings"))
        self.message_input.setPlaceholderText(self.tr("Enter a message…"))
        self.output.setPlaceholderText(self.tr("Processed message appears here."))
        self.status_label.setText(self.tr("Ready."))
        self._populate_language_combo()
        self._populate_appearance_combo()
        self._update_model_controls()

    def _license_notice(self) -> str:
        return (
            self.tr(
                'Uses Qt under LGPLv3. <a href="licenses">Licenses and sources</a>.'
            )
            + ' · <a href="about">'
            + self.tr("About")
            + "</a>"
        )

    def _open_licenses(self, link: str) -> None:
        ApplicationInfoDialog(self, licenses=link == "licenses").exec()

    def _refresh_compact_option_text(self) -> None:
        full_label = self.tr("Group ciphertext in blocks of five")
        compact_label = self.tr("Group in fives")
        self.group_output_checkbox.setText(
            compact_label if self._compact_layout else full_label
        )
        self.group_output_checkbox.setToolTip(
            full_label if self._compact_layout else ""
        )

    def _update_compact_layout(self, compact: bool) -> None:
        if compact == self._compact_layout:
            return

        self._compact_layout = compact
        if compact:
            self.wordmark.setFixedSize(180, 65)
        else:
            self.wordmark.setFixedSize(220, 80)
        row_policy = (
            QFormLayout.RowWrapPolicy.WrapAllRows
            if compact
            else QFormLayout.RowWrapPolicy.DontWrapRows
        )
        self._header_preferences.setRowWrapPolicy(row_policy)

        self._refresh_compact_option_text()
        self.settings_panel.updateGeometry()
        self.message_panel.updateGeometry()

    def _populate_language_combo(self) -> None:
        selected = self._language_request
        self.language_combo.blockSignals(True)
        self.language_combo.clear()
        self.language_combo.addItem(self.tr("System default"), "system")
        for language_code in SUPPORTED_LANGUAGES:
            self.language_combo.addItem(LANGUAGE_NAMES[language_code], language_code)
        index = self.language_combo.findData(selected)
        self.language_combo.setCurrentIndex(max(index, 0))
        self.language_combo.blockSignals(False)

    def _populate_appearance_combo(self) -> None:
        selected = self.appearance_combo.currentData() or "system"
        self.appearance_combo.blockSignals(True)
        self.appearance_combo.clear()
        for value, label in (
            ("system", self.tr("System")),
            ("light", self.tr("Light")),
            ("dark", self.tr("Dark")),
        ):
            self.appearance_combo.addItem(label, value)
        self.appearance_combo.setCurrentIndex(
            max(self.appearance_combo.findData(selected), 0)
        )
        self.appearance_combo.blockSignals(False)

    def _update_positions_label(self, positions: tuple[str, ...] | None = None) -> None:
        if positions is None:
            current = tuple(
                part.strip()
                for part in self.positions_input.text().split(",")
                if part.strip()
            )
        else:
            current = positions
        joined = ", ".join(current) or "—"
        self.positions_label.setText(
            self.tr("Rotor positions (right to left): {positions}").format(
                positions=joined
            )
        )

    def _update_model_controls(self) -> None:
        model = str(self.model_combo.currentData())
        is_m4 = model == "M4"
        if model != self._current_model:
            target_count = 4 if is_m4 else 3
            self._adjust_rotor_values(self.positions_input, "A", target_count)
            self._adjust_rotor_values(self.rings_input, "0", target_count)
            self._current_model = model
        self.greek_combo.setEnabled(is_m4)
        self.greek_combo.setVisible(is_m4)
        self._greek_label.setVisible(is_m4)
        current_reflector = self.reflector_combo.currentData()
        options = (
            [("Thin B", "B-THIN"), ("Thin C", "C-THIN")]
            if is_m4
            else [("A", "A"), ("B", "B"), ("C", "C")]
        )
        valid_values = {value for _, value in options}
        selected = (
            current_reflector
            if current_reflector in valid_values
            else ("B-THIN" if is_m4 else "B")
        )
        self.reflector_combo.blockSignals(True)
        self.reflector_combo.clear()
        for label, value in options:
            self.reflector_combo.addItem(self.tr(label), value)
        self.reflector_combo.setCurrentIndex(self.reflector_combo.findData(selected))
        self.reflector_combo.blockSignals(False)
        self._update_positions_label()

    @staticmethod
    def _adjust_rotor_values(
        input_widget: QLineEdit, default_value: str, target_count: int
    ) -> None:
        values = [part.strip() for part in input_widget.text().split(",")]
        if target_count == 4 and len(values) == 3:
            values.append(default_value)
        elif target_count == 3 and len(values) == 4:
            values.pop()
        input_widget.setText(",".join(values))

    def _toggle_trace(self, enabled: bool) -> None:
        self.trace_output.setVisible(enabled and self._trace_requested)

    def _build_config(self) -> MachineConfig:
        model = self.model_combo.currentData()
        if model not in {"M3", "M4"}:
            raise ValueError(self.tr("Choose M3 or M4."))
        rotor_names = self._split_values(
            self.rotor_order.text(), self.tr("Moving rotors")
        )
        positions = self._split_values(
            self.positions_input.text(), self.tr("Start positions")
        )
        ring_values = self._split_values(
            self.rings_input.text(), self.tr("Ring settings")
        )
        try:
            ring_settings = tuple(int(value) for value in ring_values)
        except ValueError as error:
            raise ValueError(
                self.tr("Ring settings must be comma-separated integers.")
            ) from error
        plugboard = self.plugboard_input.text().strip()
        if "-" in plugboard and any(
            token.count("-") != 1 or any(len(part) != 1 for part in token.split("-"))
            for token in plugboard.split()
        ):
            raise ValueError(
                self.tr("Plugboard pairs must use PO ML or A-B C-D format.")
            )
        return MachineConfig(
            rotor_names=rotor_names,
            reflector=str(self.reflector_combo.currentData()),
            ring_settings=ring_settings,
            positions=positions,
            greek_rotor=(
                str(self.greek_combo.currentData()) if model == "M4" else None
            ),
            plugboard=plugboard or None,
        )

    def _split_values(self, value: str, label: str) -> tuple[str, ...]:
        values = tuple(part.strip() for part in value.split(","))
        if not values or any(not part for part in values):
            raise ValueError(
                self.tr("{label} must be comma-separated values.").format(label=label)
            )
        return values

    def _process_message(self) -> None:
        try:
            config = self._build_config()
            collect_trace = self.show_trace_checkbox.isChecked()
            result = process_message(
                config, self.message_input.toPlainText(), include_trace=collect_trace
            )
        except (TypeError, ValueError) as error:
            self.output.clear()
            self.copy_button.setEnabled(False)
            self._last_trace_text = ""
            self._trace_requested = False
            self.trace_output.clear()
            self.trace_output.hide()
            self._update_positions_label()
            self._set_status(
                self.tr("Configuration error: {error}").format(
                    error=self._translate_validation_error(error)
                ),
                is_error=True,
            )
            return

        output = result.text
        if self.group_output_checkbox.isChecked():
            output = group_ciphertext(output)
        self.output.setPlainText(output)
        self.copy_button.setEnabled(bool(output))
        self._update_positions_label(result.final_positions)
        self._last_trace_text = ""
        self._trace_requested = collect_trace
        if result.trace is not None:
            self._last_trace_text = "\n".join(
                f"{entry.input_letter}: "
                f"{', '.join(entry.positions_before)} -> "
                f"{', '.join(entry.positions_after)} = {entry.output_letter}"
                for entry in result.trace
            )
        self.trace_output.setPlainText(
            self._last_trace_text or self.tr("No A-Z keypresses to trace.")
        )
        self.trace_output.setVisible(collect_trace)
        self._set_status(self.tr("Message processed."))

    def _translate_validation_error(self, error: Exception) -> str:
        message = str(error)
        variable_messages = (
            (
                "Unknown moving rotor(s): ",
                "Unknown moving rotor(s): {rotors}.",
                "rotors",
            ),
            ("Unknown reflector: ", "Unknown reflector: {reflector}.", "reflector"),
            (
                "Invalid plugboard token: ",
                "Invalid plugboard token: {token}",
                "token",
            ),
            (
                "Invalid plugboard character: ",
                "Invalid plugboard character: {character}",
                "character",
            ),
        )
        for prefix, template, field in variable_messages:
            if message.startswith(prefix):
                value = message[len(prefix) :].removesuffix(".")
                return self.tr(template).format(**{field: value})

        if message.startswith("Provide exactly "):
            parts = message.split()
            if len(parts) == 5 and parts[3] in {"rotor", "ring"}:
                template = (
                    "Provide exactly {count} rotor positions."
                    if parts[3] == "rotor"
                    else "Provide exactly {count} ring settings."
                )
                return self.tr(template).format(count=parts[2])

        if message.startswith("Letter ") and message.endswith(
            " is already used in another pair."
        ):
            letter = message[len("Letter ") :].split(maxsplit=1)[0]
            return self.tr("Letter {letter} is already used in another pair.").format(
                letter=letter
            )

        if message.startswith("Cannot connect letter ") and message.endswith(
            " to itself."
        ):
            letter = message[len("Cannot connect letter ") :].split(maxsplit=1)[0]
            return self.tr("Cannot connect letter {letter} to itself.").format(
                letter=letter
            )

        translated_messages = {
            "An Enigma configuration requires exactly three moving rotors.",
            "Each moving rotor must be selected only once.",
            "M3 configurations require a standard reflector (A, B, or C).",
            "The M4 Greek rotor must be BETA or GAMMA.",
            "M4 configurations require a thin reflector (B-THIN or C-THIN).",
            "Rotor positions must each be a single letter from A to Z.",
            "Ring settings must each be an integer from 0 to 25.",
            "Plugboard cannot have more than 10 pairs.",
            "Plugboard pairs must use PO ML or A-B C-D format.",
        }
        return self.tr(message) if message in translated_messages else message

    def _copy_output(self) -> None:
        text = self.output.toPlainText()
        if not text:
            self._set_status(self.tr("There is no output to copy."), is_error=True)
            return
        self._application.clipboard().setText(text)
        self._set_status(self.tr("Output copied to clipboard."))

    def _clear_messages(self) -> None:
        self.message_input.clear()
        self.output.clear()
        self.copy_button.setEnabled(False)
        self._last_trace_text = ""
        self._trace_requested = False
        self.trace_output.clear()
        self.trace_output.hide()
        self._update_positions_label()
        self._set_status(self.tr("Message and output cleared."))

    def _reset_settings(self) -> None:
        self.model_combo.setCurrentIndex(self.model_combo.findData("M3"))
        self.rotor_order.setText("III,II,I")
        self.reflector_combo.setCurrentIndex(self.reflector_combo.findData("B"))
        self.positions_input.setText("A,A,A")
        self.rings_input.setText("0,0,0")
        self.greek_combo.setCurrentIndex(self.greek_combo.findData("BETA"))
        self.plugboard_input.clear()
        self.group_output_checkbox.setChecked(False)
        self.show_trace_checkbox.setChecked(False)
        self._clear_messages()
        self._set_status(self.tr("Machine settings reset."))

    def _set_status(self, message: str, *, is_error: bool = False) -> None:
        self.status_label.setText(message)
        self.status_label.setProperty("error", is_error)
        self.status_label.style().unpolish(self.status_label)
        self.status_label.style().polish(self.status_label)

    def _on_language_changed(self, _index: int) -> None:
        request = str(self.language_combo.currentData())
        previous = self._language_request
        try:
            self._activate_language(request)
        except RuntimeError as error:
            self._set_status(str(error), is_error=True)
            self.language_combo.blockSignals(True)
            self.language_combo.setCurrentIndex(
                max(self.language_combo.findData(previous), 0)
            )
            self.language_combo.blockSignals(False)
            return
        try:
            self._save_language_preference(request)
        except RuntimeError as error:
            self._set_status(str(error), is_error=True)

    def _save_language_preference(self, language_request: str) -> None:
        if language_request == "system":
            self._settings.remove(_LANGUAGE_SETTINGS_KEY)
        else:
            self._settings.setValue(_LANGUAGE_SETTINGS_KEY, language_request)
        self._settings.sync()
        if self._settings.status() != QSettings.Status.NoError:
            raise RuntimeError(self.tr("Unable to save the language preference."))

    def _on_system_palette_changed(self, *_args: object) -> None:
        if self.appearance_combo.currentData() == "system":
            self._apply_theme()

    def _apply_theme(self, _index: int = -1) -> None:
        selection = self.appearance_combo.currentData() or "system"
        if selection == "system":
            color_scheme = self._application.styleHints().colorScheme()
            if color_scheme == Qt.ColorScheme.Dark:
                is_dark = True
            elif color_scheme == Qt.ColorScheme.Light:
                is_dark = False
            else:
                is_dark = (
                    self._application.palette()
                    .color(QPalette.ColorRole.Window)
                    .lightness()
                    < 128
                )
        else:
            is_dark = selection == "dark"
        colors = _DARK_COLORS if is_dark else _LIGHT_COLORS
        self.setStyleSheet(
            f"""
            QMainWindow, QWidget#centralWidget, QDialog#applicationInfoDialog {{
                background: {colors["background"]};
                color: {colors["text"]};
            }}
            QWidget#centralWidget *, QDialog#applicationInfoDialog * {{
                color: {colors["text"]};
            }}
            QScrollArea {{
                background: {colors["background"]};
                border: 0;
            }}
            QWidget#bodyContent {{
                background: {colors["background"]};
            }}
            QGroupBox {{
                background: {colors["surface"]};
                color: {colors["text"]};
                border: 1px solid {colors["border"]};
                border-radius: 10px;
                margin-top: 8px;
                padding: 14px;
            }}
            QLineEdit, QComboBox, QPlainTextEdit {{
                background: {colors["raised"]};
                color: {colors["text"]};
                border: 1px solid {colors["border"]};
                border-radius: 5px;
                padding: 7px;
                selection-background-color: {colors["teal"]};
            }}
            QLineEdit:focus, QComboBox:focus, QPlainTextEdit:focus,
            QPushButton:focus, QCheckBox:focus {{
                border: 2px solid {colors["teal"]};
            }}
            QLabel#helpLabel, QLabel#finalPositions, QLabel#disclaimerLabel {{
                color: {colors["muted"]};
            }}
            QLabel#status[error="true"] {{
                color: {colors["error"]};
                font-weight: 600;
            }}
            QPushButton {{
                background: {colors["raised"]};
                color: {colors["text"]};
                border: 1px solid {colors["border"]};
                border-radius: 6px;
                padding: 8px 12px;
            }}
            QPushButton#processButton {{
                background: {colors["teal"]};
                color: {"#181C1B" if is_dark else "#FFFFFF"};
                border: 0;
                font-weight: 700;
            }}
            QPushButton:disabled {{
                color: {colors["muted"]};
            }}
            QTabWidget::pane {{
                border: 1px solid {colors["border"]};
                background: {colors["background"]};
            }}
            QTabBar::tab {{
                background: {colors["raised"]};
                color: {colors["text"]};
                padding: 8px;
                border: 1px solid {colors["border"]};
            }}
            QTabBar::tab:selected {{
                background: {colors["surface"]};
                border-bottom: 2px solid {colors["teal"]};
            }}
            QCheckBox::indicator {{
                width: 18px;
                height: 18px;
            }}
            """
        )
        license_palette = self.licenses_label.palette()
        license_palette.setColor(QPalette.ColorRole.Link, QColor(colors["teal"]))
        self.licenses_label.setPalette(license_palette)
        self.licenses_label.setText(
            f"<style>a {{ color: {colors['teal']}; }}</style>" + self._license_notice()
        )
        theme = "dark" if is_dark else "light"
        self.wordmark.load(str(_ASSET_DIRECTORY / f"enigma-wordmark-{theme}.svg"))
        self.setWindowIcon(
            QIcon(str(_ASSET_DIRECTORY / f"enigma-app-icon-{theme}.svg"))
        )

    def resizeEvent(self, event: QResizeEvent) -> None:
        super().resizeEvent(event)
        width = event.size().width()
        self._update_compact_layout(width < 760)
        narrow = width < 1120
        if narrow == self._narrow_layout:
            return
        self._narrow_layout = narrow
        self.body_grid.removeWidget(self.settings_panel)
        self.body_grid.removeWidget(self.message_panel)
        if narrow:
            self.body_grid.addWidget(self.settings_panel, 0, 0)
            self.body_grid.addWidget(self.message_panel, 1, 0)
            self.body_grid.setColumnStretch(0, 1)
            self.body_grid.setColumnStretch(1, 0)
            self.body_grid.setRowStretch(0, 0)
            self.body_grid.setRowStretch(1, 1)
        else:
            self.body_grid.addWidget(self.settings_panel, 0, 0)
            self.body_grid.addWidget(self.message_panel, 0, 1)
            self.body_grid.setColumnStretch(0, 1)
            self.body_grid.setColumnStretch(1, 2)
            self.body_grid.setRowStretch(0, 1)
            self.body_grid.setRowStretch(1, 0)

    def closeEvent(self, event: QCloseEvent) -> None:
        if self._translator is not None:
            self._application.removeTranslator(self._translator)
            self._translator = None
        super().closeEvent(event)


def main() -> None:
    application = QApplication(sys.argv)
    application.setApplicationName("Enigma M3/M4")
    application.setOrganizationName("Enigma Simulator")
    window = MainWindow()
    window.show()
    raise SystemExit(application.exec())
