from __future__ import annotations

from importlib.metadata import PackageNotFoundError, version
from typing import ClassVar

from textual.app import App, ComposeResult
from textual.binding import Binding
from textual.containers import Horizontal, Vertical, VerticalScroll
from textual.widgets import (
    Button,
    Checkbox,
    Footer,
    Header,
    Input,
    Label,
    Select,
    Static,
    TextArea,
)

from enigma import MachineConfig, process_message
from enigma.ui.formatting import group_ciphertext


class EnigmaApp(App[None]):
    _machine_model: Select[str]
    _greek_rotor: Select[str]
    _reflector: Select[str]
    _rotor_order: Input
    _ring_settings: Input
    _positions: Input
    _plugboard: Input
    _group_output: Checkbox
    _show_stepping: Checkbox
    _message: TextArea
    _status: Static
    _rotor_positions: Static
    _output: Static
    _trace_panel: Vertical
    _step_trace: Static

    TITLE = "Enigma M3/M4"
    CSS = """
    #application-info {
        height: auto;
        padding: 0 1;
        color: $text-muted;
    }

    VerticalScroll {
        height: 1fr;
        padding: 0 1;
    }

    #settings {
        height: auto;
        border: round $accent;
        padding: 0 1;
    }

    .setting-row {
        height: 3;
        align: left middle;
    }

    .setting-label {
        width: 24;
    }

    .setting-input {
        width: 1fr;
    }

    #message {
        height: 7;
    }

    #output {
        height: 7;
        border: round $secondary;
        padding: 0 1;
        overflow-y: auto;
    }

    #trace-panel {
        display: none;
        height: auto;
        min-height: 10;
    }

    #step-trace {
        height: 14;
        border: round $secondary;
        padding: 0 1;
        overflow-y: auto;
    }

    .error {
        color: $error;
    }

    #actions {
        height: 3;
        align: left middle;
    }
    """
    BINDINGS: ClassVar[list[Binding | tuple[str, str] | tuple[str, str, str]]] = [
        Binding("ctrl+r", "process_message", "Process"),
        Binding("ctrl+l", "clear_output", "Clear output"),
    ]

    def compose(self) -> ComposeResult:
        yield Header()
        try:
            application_version = version("enigma-m4")
        except PackageNotFoundError:
            application_version = "Development checkout"
        yield Static(
            f"Version: {application_version} · Author: Łukasz Perek",
            id="application-info",
            markup=False,
        )
        with VerticalScroll():
            yield Static(
                "Enigma uses the same operation for encryption and decryption. "
                "To decrypt a message, enter the ciphertext and use the same "
                "machine settings and starting rotor positions. Only A-Z "
                "advance the rotors; spaces and punctuation are preserved.",
                id="help",
            )
            with Vertical(id="settings"):
                with Horizontal(classes="setting-row"):
                    yield Label("Machine", classes="setting-label")
                    self._machine_model = Select(
                        [("M3", "M3"), ("M4", "M4")],
                        value="M3",
                        allow_blank=False,
                        id="machine-model",
                        classes="setting-input",
                    )
                    yield self._machine_model
                with Horizontal(classes="setting-row"):
                    yield Label(
                        "Moving rotors (right to left)", classes="setting-label"
                    )
                    self._rotor_order = Input(
                        "III,II,I", id="rotor-order", classes="setting-input"
                    )
                    yield self._rotor_order
                with Horizontal(classes="setting-row"):
                    yield Label("Greek rotor (M4)", classes="setting-label")
                    self._greek_rotor = Select(
                        [("Beta", "BETA"), ("Gamma", "GAMMA")],
                        value="BETA",
                        allow_blank=False,
                        disabled=True,
                        id="greek-rotor",
                        classes="setting-input",
                    )
                    yield self._greek_rotor
                with Horizontal(classes="setting-row"):
                    yield Label("Reflector", classes="setting-label")
                    self._reflector = Select(
                        [
                            ("A", "A"),
                            ("B", "B"),
                            ("C", "C"),
                            ("Thin B", "B-THIN"),
                            ("Thin C", "C-THIN"),
                        ],
                        value="B",
                        allow_blank=False,
                        id="reflector",
                        classes="setting-input",
                    )
                    yield self._reflector
                with Horizontal(classes="setting-row"):
                    yield Label(
                        "Ring settings (right to left)", classes="setting-label"
                    )
                    self._ring_settings = Input(
                        "0,0,0", id="ring-settings", classes="setting-input"
                    )
                    yield self._ring_settings
                with Horizontal(classes="setting-row"):
                    yield Label(
                        "Start positions (right to left)", classes="setting-label"
                    )
                    self._positions = Input(
                        "A,A,A", id="positions", classes="setting-input"
                    )
                    yield self._positions
                with Horizontal(classes="setting-row"):
                    yield Label("Plugboard pairs", classes="setting-label")
                    self._plugboard = Input(
                        placeholder="e.g. PO ML or A-B C-D",
                        id="plugboard",
                        classes="setting-input",
                    )
                    yield self._plugboard
                with Horizontal(id="actions"):
                    yield Button(
                        "Apply settings", id="apply-settings", variant="primary"
                    )
                    yield Button(
                        "Process",
                        id="process",
                        variant="success",
                        tooltip=(
                            "Use the same operation for encryption and decryption. "
                            "For decryption, enter ciphertext with the same "
                            "settings and starting positions."
                        ),
                    )
                    yield Button("Clear output", id="clear-output")
                with Horizontal(classes="setting-row"):
                    self._group_output = Checkbox(
                        "Group ciphertext in blocks of five", id="group-output"
                    )
                    yield self._group_output
                    self._show_stepping = Checkbox(
                        "Show rotor stepping", id="show-stepping"
                    )
                    yield self._show_stepping
            self._status = Static("Settings not yet validated.", id="status")
            yield self._status
            self._rotor_positions = Static("Rotor positions: —", id="rotor-positions")
            yield self._rotor_positions
            yield Label("Message")
            self._message = TextArea(id="message")
            yield self._message
            yield Label("Output")
            self._output = Static("", id="output")
            yield self._output
            self._trace_panel = Vertical(id="trace-panel")
            with self._trace_panel:
                yield Label("Rotor stepping trace")
                self._step_trace = Static(
                    "Enable the trace and process a message to see each keypress.",
                    id="step-trace",
                )
                yield self._step_trace
        yield Footer()

    def on_select_changed(self, event: Select.Changed) -> None:
        if event.select.id == "machine-model":
            self._greek_rotor.disabled = event.value == "M3"

    def on_button_pressed(self, event: Button.Pressed) -> None:
        if event.button.id == "apply-settings":
            self.action_apply_settings()
        elif event.button.id == "process":
            self.action_process_message()
        elif event.button.id == "clear-output":
            self.action_clear_output()

    def on_checkbox_changed(self, event: Checkbox.Changed) -> None:
        if event.checkbox.id == "show-stepping":
            self._trace_panel.display = event.value

    def action_apply_settings(self) -> None:
        try:
            config = self._build_config()
        except (TypeError, ValueError) as error:
            self._show_status(f"Configuration error: {error}", is_error=True)
            return

        self._rotor_positions.update(
            f"Rotor positions (right to left): {', '.join(config.positions)}"
        )
        self._show_status("Settings are valid.")

    def action_process_message(self) -> None:
        self._process_message()

    def action_clear_output(self) -> None:
        self._output.update("")
        self._show_status("Output cleared.")

    def _build_config(self) -> MachineConfig:
        model = self._select_value(self._machine_model.value, "machine-model")
        greek_rotor = (
            self._select_value(self._greek_rotor.value, "greek-rotor")
            if model == "M4"
            else None
        )
        rotor_names = self._split_input(self._rotor_order.value, "Moving rotors")
        position_values = self._split_input(self._positions.value, "Start positions")
        ring_values = self._split_input(self._ring_settings.value, "Ring settings")
        try:
            ring_settings = tuple(int(value) for value in ring_values)
        except ValueError as error:
            raise ValueError(
                "Ring settings must be comma-separated integers."
            ) from error

        plugboard_value = self._plugboard.value.strip()
        return MachineConfig(
            rotor_names=rotor_names,
            reflector=self._select_value(self._reflector.value, "reflector"),
            ring_settings=ring_settings,
            positions=position_values,
            greek_rotor=greek_rotor,
            plugboard=plugboard_value or None,
        )

    def _process_message(self) -> None:
        try:
            config = self._build_config()
            show_trace = self._show_stepping.value
            result = process_message(
                config, self._message.text, include_trace=show_trace
            )
        except (TypeError, ValueError) as error:
            self._show_status(f"Configuration error: {error}", is_error=True)
            return

        ciphertext = result.text
        if self._group_output.value:
            ciphertext = group_ciphertext(ciphertext)
        self._output.update(ciphertext)
        trace = self._step_trace
        if show_trace:
            trace_lines = [
                f"{entry.input_letter}: "
                f"{', '.join(entry.positions_before)} -> "
                f"{', '.join(entry.positions_after)} = {entry.output_letter}"
                for entry in result.trace or ()
            ]
            trace.update("\n".join(trace_lines) or "No A-Z keypresses to trace.")
            self._trace_panel.display = True
        else:
            self._trace_panel.display = False
        current_positions = ", ".join(result.final_positions)
        self._rotor_positions.update(
            f"Rotor positions (right to left): {current_positions}"
        )
        self._show_status("Message processed.")

    def _select_value(self, value: object, label: str) -> str:
        if not isinstance(value, str):
            raise TypeError(f"Select a value for {label}.")
        return value

    def _split_input(self, value: str, label: str) -> tuple[str, ...]:
        values = tuple(part.strip() for part in value.split(","))
        if not values or any(not value for value in values):
            raise ValueError(f"{label} must be comma-separated values.")
        return values

    def _show_status(self, message: str, is_error: bool = False) -> None:
        self._status.update(message)
        self._status.set_class(is_error, "error")


def main() -> None:
    EnigmaApp().run()
