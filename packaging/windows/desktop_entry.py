"""Windows entry point with opt-in diagnostics for synthetic package checks."""

import faulthandler
import os
import sys
import traceback
from contextlib import nullcontext
from pathlib import Path


def main() -> None:
    if sys.argv[1:] != ["--package-smoke-test"]:
        from enigma.desktop.launcher import main as launch

        launch()
        return
    report = os.environ.get("ENIGMA_PACKAGE_SMOKE_REPORT")
    with (
        Path(report).open("w", encoding="utf-8") if report else nullcontext()
    ) as diagnostic:
        if diagnostic:
            diagnostic.write("Starting synthetic package check.\n")
            diagnostic.flush()
            faulthandler.dump_traceback_later(90, file=diagnostic)
        try:
            from enigma.desktop.launcher import main as launch

            launch()
            if diagnostic:
                diagnostic.write("Synthetic package check completed.\n")
        except BaseException as error:
            if isinstance(error, SystemExit) and error.code in (None, 0):
                raise
            if diagnostic:
                diagnostic.write(traceback.format_exc())
            # A GUI executable must fail the synthetic check instead of waiting for
            # an unattended exception dialog. Normal interactive errors are unchanged.
            raise SystemExit(1) from None
        finally:
            if diagnostic:
                faulthandler.cancel_dump_traceback_later()


if __name__ == "__main__":
    main()
