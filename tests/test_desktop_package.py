import os
import subprocess
import sys
from pathlib import Path

import pytest

pytest.importorskip("PySide6")


def test_offline_desktop_package_smoke():
    repository_root = Path(__file__).resolve().parents[1]
    environment = os.environ | {
        "PYTHONPATH": str(repository_root / "src"),
        "QT_QPA_PLATFORM": "offscreen",
    }
    subprocess.run(
        [
            sys.executable,
            "-c",
            (
                "import sys; "
                "sys.argv=['enigma-desktop','--package-smoke-test']; "
                "from enigma.desktop.launcher import main; "
                "main()"
            ),
        ],
        check=True,
        cwd=repository_root,
        env=environment,
        timeout=60,
    )
