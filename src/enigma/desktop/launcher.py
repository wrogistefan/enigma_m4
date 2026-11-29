"""Optional-dependency-aware launcher for the desktop interface."""

import sys


def main() -> None:
    try:
        if sys.argv[1:] == ["--package-smoke-test"]:
            from enigma.desktop.package_smoke import (
                run_package_smoke_test as run_desktop,
            )
        else:
            from enigma.desktop.app import main as run_desktop
    except ModuleNotFoundError as error:
        if error.name != "PySide6" and not (
            error.name and error.name.startswith("PySide6.")
        ):
            raise
        raise SystemExit(
            "The Enigma desktop interface requires PySide6. Install it with "
            "`python -m pip install 'enigma-m4[desktop]'`."
        ) from error

    run_desktop()
