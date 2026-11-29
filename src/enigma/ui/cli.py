def main() -> None:
    try:
        from enigma.ui.app import EnigmaApp
    except ModuleNotFoundError as error:
        if error.name != "textual":
            raise
        raise SystemExit(
            "The Enigma terminal UI requires Textual. Install it with "
            "`python -m pip install 'enigma-m4[ui]'`."
        ) from error

    EnigmaApp().run()
