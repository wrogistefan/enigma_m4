"""Capture real Textual widgets with synthetic input for the PyPI description."""

from __future__ import annotations

import asyncio
from importlib.metadata import version
from pathlib import Path
from unittest.mock import patch

import tomllib
from textual.widgets import Checkbox, Input, Select, Static, TextArea

from enigma.ui.app import EnigmaApp

ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / "docs/screenshots"


async def capture(model: str, theme: str, source_version: str) -> None:
    app = EnigmaApp()
    app.theme = theme
    with patch("enigma.ui.app.version", return_value=source_version):
        async with app.run_test(size=(110, 54 if model == "M3" else 73)) as pilot:
            if model == "M4":
                app.query_one("#machine-model", Select).value = "M4"
                await pilot.pause()
                app.query_one("#reflector", Select).value = "B-THIN"
                app.query_one("#ring-settings", Input).value = "0,0,0,0"
                app.query_one("#positions", Input).value = "A,A,A,A"
            app.query_one("#message", TextArea).text = "HELLO WORLD"
            app.query_one("#group-output", Checkbox).value = True
            app.query_one("#show-stepping", Checkbox).value = model == "M4"
            await pilot.press("ctrl+r")
            await pilot.pause()
            assert str(app.query_one("#output", Static).content) == "ILBDA AMTAZ"
            assert "Version: " + source_version in str(
                app.query_one("#application-info", Static).content
            )
            svg = app.export_screenshot(title=f"Enigma {model} / Textual")
            path = (
                DESTINATION
                / f"enigma-textual-{model.lower()}-{theme.removeprefix('textual-')}.svg"
            )
            path.write_text(svg, encoding="utf-8")


def main() -> None:
    source_version = tomllib.loads((ROOT / "pyproject.toml").read_text("utf-8"))[
        "project"
    ]["version"]
    DESTINATION.mkdir(exist_ok=True)
    for model, theme in [("M3", "textual-dark"), ("M4", "textual-light")]:
        asyncio.run(capture(model, theme, source_version))
    print(f"Captured Textual {version('textual')} source views for {source_version}.")


if __name__ == "__main__":
    main()
