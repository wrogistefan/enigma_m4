import asyncio
import os
import subprocess
import sys
from pathlib import Path

import pytest
from textual.containers import Vertical, VerticalScroll
from textual.pilot import Pilot
from textual.widgets import Button, Checkbox, Input, Select, Static, TextArea

from enigma import MachineConfig
from enigma.ui.app import EnigmaApp
from enigma.ui.cli import main as cli_main
from enigma.ui.formatting import group_ciphertext


@pytest.mark.parametrize("size", [(32, 24), (80, 24), (120, 50)])
@pytest.mark.parametrize("theme", ["textual-light", "textual-dark"])
def test_application_info_uses_package_version_and_wraps(monkeypatch, size, theme):
    def installed_version(package):
        assert package == "enigma-m4"
        return "1.2.0"

    monkeypatch.setattr("enigma.ui.app.version", installed_version)

    async def check():
        app = EnigmaApp()
        app.theme = theme
        async with app.run_test(size=size) as pilot:
            await pilot.pause()
            info = app.query_one("#application-info", Static)
            assert info.content == "Version: 1.2.0 · Author: Łukasz Perek"
            assert info.region.y == 1
            assert info.region.right <= size[0]
            assert info.size.height >= (2 if size[0] == 32 else 1)
            assert app.query_one(VerticalScroll).region.y >= info.region.bottom

    asyncio.run(check())


def test_application_info_handles_uninstalled_checkout(monkeypatch):
    from importlib.metadata import PackageNotFoundError

    def missing_version(package):
        raise PackageNotFoundError(package)

    monkeypatch.setattr("enigma.ui.app.version", missing_version)

    async def check():
        async with EnigmaApp().run_test() as pilot:
            info = pilot.app.query_one("#application-info", Static)
            assert "Development checkout" in str(info.content)
            assert "Łukasz Perek" in str(info.content)

    asyncio.run(check())


async def click_button(pilot: Pilot, selector: str) -> None:
    # Settle input-driven layout before Pilot calculates mouse coordinates.
    await pilot.pause()
    assert await pilot.click(selector, offset=(2, 1))
    await pilot.pause()


def test_app_processes_both_directions_from_the_same_initial_positions():
    asyncio.run(_test_app_processes_both_directions_from_the_same_initial_positions())


async def _test_app_processes_both_directions_from_the_same_initial_positions():
    async with EnigmaApp().run_test(size=(120, 50)) as pilot:
        app = pilot.app
        message = app.query_one("#message", TextArea)
        output = app.query_one("#output", Static)

        message.text = "Hello, World!"
        await click_button(pilot, "#apply-settings")
        assert "valid" in str(app.query_one("#status", Static).content)
        assert not app.query_one("#group-output", Checkbox).value
        assert not app.query_one("#trace-panel", Vertical).display
        assert (
            "Enigma uses the same operation for encryption and decryption. "
            "To decrypt a message, enter the ciphertext and use the same "
            "machine settings and starting rotor positions."
            in str(app.query_one("#help", Static).content)
        )
        assert [button.id for button in app.query(Button)] == [
            "apply-settings",
            "process",
            "clear-output",
        ]
        assert hasattr(app, "action_process_message")
        assert not hasattr(app, "action_encrypt")
        assert not hasattr(app, "action_decrypt")

        await click_button(pilot, "#process")
        ciphertext = str(output.content)
        assert ciphertext == "ILBDA, AMTAZ!"

        message.text = ciphertext
        app.query_one("#positions", Input).value = "A,A,A"
        await pilot.press("ctrl+r")
        assert str(output.content) == "HELLO, WORLD!"

        await click_button(pilot, "#clear-output")
        assert output.content == ""


def test_keyboard_shortcut_processes_and_clears():
    asyncio.run(_test_keyboard_shortcut_processes_and_clears())


async def _test_keyboard_shortcut_processes_and_clears():
    async with EnigmaApp().run_test(size=(120, 50)) as pilot:
        app = pilot.app
        message = app.query_one("#message", TextArea)
        output = app.query_one("#output", Static)

        message.text = "A"
        await pilot.press("ctrl+r")
        assert output.content == "B"

        message.text = "B"
        app.query_one("#positions", Input).value = "A,A,A"
        await pilot.press("ctrl+r")
        assert output.content == "A"

        await pilot.press("ctrl+l")
        assert output.content == ""


def test_app_validates_and_runs_m4_configuration():
    asyncio.run(_test_app_validates_and_runs_m4_configuration())


async def _test_app_validates_and_runs_m4_configuration():
    async with EnigmaApp().run_test(size=(120, 50)) as pilot:
        app = pilot.app
        app.query_one("#machine-model", Select).value = "M4"
        await pilot.pause()
        assert not app.query_one("#greek-rotor", Select).disabled

        app.query_one("#reflector", Select).value = "B-THIN"
        app.query_one("#ring-settings", Input).value = "0,0,0,0"
        app.query_one("#positions", Input).value = "A,A,A,A"
        app.query_one("#message", TextArea).text = "A"

        await click_button(pilot, "#process")

        assert str(app.query_one("#output", Static).content) == "B"
        assert str(app.query_one("#rotor-positions", Static).content).endswith(
            "B, A, A, A"
        )


def test_app_shows_actionable_configuration_errors_and_clears_output():
    asyncio.run(_test_app_shows_actionable_configuration_errors_and_clears_output())


async def _test_app_shows_actionable_configuration_errors_and_clears_output():
    async with EnigmaApp().run_test(size=(120, 50)) as pilot:
        app = pilot.app
        app.query_one("#rotor-order", Input).value = "I,I,II"

        await click_button(pilot, "#apply-settings")

        status = app.query_one("#status", Static)
        assert "Each moving rotor must be selected only once" in str(status.content)
        assert status.has_class("error")

        app.query_one("#output", Static).update("OLD OUTPUT")
        await click_button(pilot, "#clear-output")
        assert str(app.query_one("#output", Static).content) == ""
        assert "cleared" in str(status.content)


def test_app_reports_invalid_ring_settings_without_exiting():
    asyncio.run(_test_app_reports_invalid_ring_settings_without_exiting())


async def _test_app_reports_invalid_ring_settings_without_exiting():
    async with EnigmaApp().run_test(size=(120, 50)) as pilot:
        app = pilot.app
        app.query_one("#ring-settings", Input).value = "0,invalid,0"

        await click_button(pilot, "#process")

        status = str(app.query_one("#status", Static).content)
        assert "comma-separated integers" in status
        assert app.query_one("#output", Static).content == ""


def test_app_reports_missing_select_and_empty_list_values():
    asyncio.run(_test_app_reports_missing_select_and_empty_list_values())


async def _test_app_reports_missing_select_and_empty_list_values():
    async with EnigmaApp().run_test(size=(120, 50)) as pilot:
        app = pilot.app
        app.query_one("#positions", Input).value = ""
        await click_button(pilot, "#apply-settings")
        assert "Start positions must be comma-separated values" in str(
            app.query_one("#status", Static).content
        )


def test_optional_grouping_and_rotor_step_trace():
    asyncio.run(_test_optional_grouping_and_rotor_step_trace())


async def _test_optional_grouping_and_rotor_step_trace():
    async with EnigmaApp().run_test(size=(120, 80)) as pilot:
        app = pilot.app
        message = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        app.query_one("#message", TextArea).text = message
        app.query_one("#group-output", Checkbox).value = True
        app.query_one("#show-stepping", Checkbox).value = True
        await pilot.pause()

        await click_button(pilot, "#process")
        await pilot.pause()

        expected = group_ciphertext(MachineConfig().process_text(message))
        assert app.query_one("#output", Static).content == expected

        trace = app.query_one("#step-trace", Static)
        trace_panel = app.query_one("#trace-panel", Vertical)
        assert trace_panel.display
        trace_lines = str(trace.content).splitlines()
        assert len(trace_lines) == len(message)
        assert trace_lines[0] == "A: A, A, A -> B, A, A = B"
        assert trace.size.height >= 12

        app.query_one("#show-stepping", Checkbox).value = False
        await pilot.pause()
        assert not trace_panel.display


def test_empty_message_and_nonletters_show_empty_step_trace():
    asyncio.run(_test_empty_message_and_nonletters_show_empty_step_trace())


async def _test_empty_message_and_nonletters_show_empty_step_trace():
    async with EnigmaApp().run_test(size=(120, 50)) as pilot:
        app = pilot.app
        message = app.query_one("#message", TextArea)
        trace_panel = app.query_one("#trace-panel", Vertical)
        app.query_one("#show-stepping", Checkbox).value = True
        await pilot.pause()

        await pilot.press("ctrl+r")

        assert message.text == ""
        assert app.query_one("#output", Static).content == ""
        assert trace_panel.display
        assert (
            app.query_one("#step-trace", Static).content
            == "No A-Z keypresses to trace."
        )

        message.text = " ! 123 "
        await pilot.press("ctrl+r")
        assert app.query_one("#output", Static).content == " ! 123 "
        assert (
            app.query_one("#step-trace", Static).content
            == "No A-Z keypresses to trace."
        )


def test_ui_mounts_and_processes_in_narrow_terminal_with_keyboard_navigation():
    asyncio.run(
        _test_ui_mounts_and_processes_in_narrow_terminal_with_keyboard_navigation()
    )


async def _test_ui_mounts_and_processes_in_narrow_terminal_with_keyboard_navigation():
    async with EnigmaApp().run_test(size=(72, 24)) as pilot:
        app = pilot.app
        app.query_one("#show-stepping", Checkbox).value = True
        await pilot.pause()
        scroll_view = app.query_one(VerticalScroll)
        assert scroll_view.max_scroll_y > 0

        initial_focus = app.focused
        await pilot.press("tab")
        assert app.focused is not None
        assert app.focused is not initial_focus

        app.query_one("#message", TextArea).text = "A"
        await pilot.press("ctrl+r")
        assert app.query_one("#output", Static).content == "B"
        scroll_view.scroll_end(animate=False, immediate=True)
        await pilot.pause()
        assert app._trace_panel.region.bottom <= scroll_view.region.bottom


def test_app_rejects_missing_select_value():
    with pytest.raises(TypeError, match="Select a value"):
        EnigmaApp()._select_value(None, "machine-model")


def test_cli_reports_missing_optional_textual_dependency(monkeypatch):
    import builtins

    original_import = builtins.__import__

    def import_without_textual(name, *args, **kwargs):
        if name == "enigma.ui.app":
            error = ModuleNotFoundError("No module named 'textual'")
            error.name = "textual"
            raise error
        return original_import(name, *args, **kwargs)

    monkeypatch.setattr(builtins, "__import__", import_without_textual)

    with pytest.raises(SystemExit, match="enigma-m4\\[ui\\]"):
        cli_main()


def test_cli_reraises_unrelated_missing_module(monkeypatch):
    import builtins

    original_import = builtins.__import__

    def import_without_dependency(name, *args, **kwargs):
        if name == "enigma.ui.app":
            error = ModuleNotFoundError("No module named 'some_dependency'")
            error.name = "some_dependency"
            raise error
        return original_import(name, *args, **kwargs)

    monkeypatch.setattr(builtins, "__import__", import_without_dependency)

    with pytest.raises(ModuleNotFoundError, match="some_dependency"):
        cli_main()


def test_cli_launches_app(monkeypatch):
    from enigma.ui.app import EnigmaApp

    launched = []
    monkeypatch.setattr(EnigmaApp, "run", lambda self: launched.append(True))

    cli_main()

    assert launched == [True]


def test_importing_core_does_not_import_optional_textual():
    source_directory = Path(__file__).resolve().parents[1] / "src"
    script = (
        "import sys; "
        f"sys.path.insert(0, {str(source_directory)!r}); "
        "import enigma; "
        "import enigma.ui.cli; "
        "assert not any(name == 'textual' or name.startswith('textual.') "
        "for name in sys.modules)"
    )
    subprocess.run(
        [sys.executable, "-c", script],
        check=True,
        capture_output=True,
        text=True,
        env=os.environ.copy(),
    )


def test_app_module_entrypoint_launches_app(monkeypatch):
    from enigma.ui.app import EnigmaApp, main

    launched = []
    monkeypatch.setattr(EnigmaApp, "run", lambda self: launched.append(True))

    main()

    assert launched == [True]
