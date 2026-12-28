"""Windows entry point with opt-in diagnostics for synthetic package checks."""

import os
import sys
import traceback
from pathlib import Path


def main() -> None:
    if sys.argv[1:] != ["--package-smoke-test"]:
        from enigma.desktop.launcher import main as launch

        launch()
        return
    try:
        from enigma.desktop.launcher import main as launch

        launch()
    except BaseException as error:
        if isinstance(error, SystemExit) and error.code in (None, 0):
            raise
        report = os.environ.get("ENIGMA_PACKAGE_SMOKE_REPORT")
        if report:
            Path(report).write_text(traceback.format_exc(), encoding="utf-8")
        # A GUI executable must fail the synthetic check instead of waiting for
        # an unattended exception dialog. Normal interactive errors are unchanged.
        raise SystemExit(1) from None


if __name__ == "__main__":
    main()
