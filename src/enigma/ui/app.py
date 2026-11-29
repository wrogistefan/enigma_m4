from __future__ import annotations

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

from enigma import MachineConfig
from enigma.ui.formatting import group_ciphertext


class EnigmaApp(App[None]):
    TITLE = "Enigma M3/M4"
    CSS = """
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
    }

    #step-trace {
        height: 8;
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
        Binding("ctrl+e", "encrypt", "Encrypt"),
        Binding("ctrl+d", "decrypt", "Decrypt"),
        Binding("ctrl+l", "clear_output", "Clear output"),
    ]

    def compose(self) -> ComposeResult:
        yield Header()
        with VerticalScroll():
            yield Static(
                "Configure the machine, then encrypt or decrypt a message. "
                "Only A-Z advance the rotors; spaces and punctuation are preserved."
            )
            with Vertical(id="settings"):
                with Horizontal(classes="setting-row"):
                    yield Label("Machine", classes="setting-label")
                    yield Select(
                        [("M3", "M3"), ("M4", "M4")],
                        value="M3",
                        allow_blank=False,
                        id="machine-model",
                        classes="setting-input",
                    )
                with Horizontal(classes="setting-row"):
                    yield Label(
                        "Moving rotors (right to left)", classes="setting-label"
                    )
                    yield Input("III,II,I", id="rotor-order", classes="setting-input")
                with Horizontal(classes="setting-row"):
                    yield Label("Greek rotor (M4)", classes="setting-label")
                    yield Select(
                        [("Beta", "BETA"), ("Gamma", "GAMMA")],
                        value="BETA",
                        allow_blank=False,
                        disabled=True,
                        id="greek-rotor",
                        classes="setting-input",
                    )
                with Horizontal(classes="setting-row"):
                    yield Label("Reflector", classes="setting-label")
                    yield Select(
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
                with Horizontal(classes="setting-row"):
                    yield Label(
                        "Ring settings (right to left)", classes="setting-label"
                    )
                    yield Input("0,0,0", id="ring-settings", classes="setting-input")
                with Horizontal(classes="setting-row"):
                    yield Label(
                        "Start positions (right to left)", classes="setting-label"
                    )
                    yield Input("A,A,A", id="positions", classes="setting-input")
                with Horizontal(classes="setting-row"):
                    yield Label("Plugboard pairs", classes="setting-label")
                    yield Input(
                        placeholder="e.g. PO ML or A-B C-D",
                        id="plugboard",
                        classes="setting-input",
                    )
                with Horizontal(id="actions"):
                    yield Button(
                        "Apply settings", id="apply-settings", variant="primary"
                    )
                    yield Button("Encrypt", id="encrypt", variant="success")
                    yield Button("Decrypt", id="decrypt", variant="warning")
                    yield Button("Clear output", id="clear-output")
                with Horizontal(classes="setting-row"):
                    yield Checkbox(
                        "Group ciphertext in blocks of five", id="group-output"
                    )
                    yield Checkbox("Show rotor stepping", id="show-stepping")
            yield Static("Settings not yet validated.", id="status")
            yield Static("Rotor positions: —", id="rotor-positions")
            yield Label("Message")
            yield TextArea(id="message")
            yield Label("Output")
            yield Static("", id="output")
            with Vertical(id="trace-panel"):
                yield Label("Rotor stepping trace")
                yield Static(
                    "Enable the trace and process a message to see each keypress.",
                    id="step-trace",
                )
        yield Footer()

    def on_select_changed(self, event: Select.Changed) -> None:
        if event.select.id == "machine-model":
            self.query_one("#greek-rotor", Select).disabled = event.value == "M3"

    def on_button_pressed(self, event: Button.Pressed) -> None:
        if event.button.id == "apply-settings":
            self.action_apply_settings()
        elif event.button.id == "encrypt":
            self.action_encrypt()
        elif event.button.id == "decrypt":
            self.action_decrypt()
        elif event.button.id == "clear-output":
            self.action_clear_output()

    def on_checkbox_changed(self, event: Checkbox.Changed) -> None:
        if event.checkbox.id == "show-stepping":
            panel = self.query_one("#trace-panel", Vertical)
            panel.display = event.value

    def action_apply_settings(self) -> None:
        try:
            config = self._build_config()
        except (TypeError, ValueError) as error:
            self._show_status(f"Configuration error: {error}", is_error=True)
            return

        self.query_one("#rotor-positions", Static).update(
            f"Rotor positions (right to left): {', '.join(config.positions)}"
        )
        self._show_status("Settings are valid.")

    def action_encrypt(self) -> None:
        self._process_message()

    def action_decrypt(self) -> None:
        self._process_message()

    def action_clear_output(self) -> None:
        self.query_one("#output", Static).update("")
        self._show_status("Output cleared.")

    def _build_config(self) -> MachineConfig:
        model = self._select_value("#machine-model")
        greek_rotor = self._select_value("#greek-rotor") if model == "M4" else None
        rotor_names = self._split_input("#rotor-order", "Moving rotors")
        position_values = self._split_input("#positions", "Start positions")
        ring_values = self._split_input("#ring-settings", "Ring settings")
        try:
            ring_settings = tuple(int(value) for value in ring_values)
        except ValueError as error:
            raise ValueError(
                "Ring settings must be comma-separated integers."
            ) from error

        plugboard_value = self.query_one("#plugboard", Input).value.strip()
        return MachineConfig(
            rotor_names=rotor_names,
            reflector=self._select_value("#reflector"),
            ring_settings=ring_settings,
            positions=position_values,
            greek_rotor=greek_rotor,
            plugboard=plugboard_value or None,
        )

    def _process_message(self) -> None:
        try:
            config = self._build_config()
            machine = config.create_machine()
        except (TypeError, ValueError) as error:
            self._show_status(f"Configuration error: {error}", is_error=True)
            return

        output: list[str] = []
        trace_lines: list[str] = []
        show_trace = self.query_one("#show-stepping", Checkbox).value
        for character in self.query_one("#message", TextArea).text:
            normalized = character.upper()
            if len(normalized) == 1 and "A" <= normalized <= "Z":
                before = ", ".join(rotor.position for rotor in machine.rotors)
                encoded = machine.encode_letter(normalized)
                output.append(encoded)
                if show_trace:
                    after = ", ".join(rotor.position for rotor in machine.rotors)
                    trace_lines.append(f"{normalized}: {before} -> {after} = {encoded}")
            else:
                output.append(character)

        ciphertext = "".join(output)
        if self.query_one("#group-output", Checkbox).value:
            ciphertext = group_ciphertext(ciphertext)
        self.query_one("#output", Static).update(ciphertext)
        trace = self.query_one("#step-trace", Static)
        if show_trace:
            trace.update("\n".join(trace_lines) or "No A-Z keypresses to trace.")
            self.query_one("#trace-panel", Vertical).display = True
        else:
            self.query_one("#trace-panel", Vertical).display = False
        current_positions = ", ".join(rotor.position for rotor in machine.rotors)
        self.query_one("#rotor-positions", Static).update(
            f"Rotor positions (right to left): {current_positions}"
        )
        self._show_status("Message processed.")

    def _select_value(self, selector: str) -> str:
        value = self.query_one(selector, Select).value
        if not isinstance(value, str):
            raise TypeError(f"Select a value for {selector.lstrip('#')}.")
        return value

    def _split_input(self, selector: str, label: str) -> tuple[str, ...]:
        values = tuple(
            value.strip() for value in self.query_one(selector, Input).value.split(",")
        )
        if not values or any(not value for value in values):
            raise ValueError(f"{label} must be comma-separated values.")
        return values

    def _show_status(self, message: str, is_error: bool = False) -> None:
        status = self.query_one("#status", Static)
        status.update(message)
        status.set_class(is_error, "error")


def main() -> None:
    EnigmaApp().run()
