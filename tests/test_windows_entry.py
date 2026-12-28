"""Synthetic-check failures must exit instead of opening GUI error dialogs."""

import runpy
import sys
import types
from pathlib import Path

import pytest

ENTRY = Path(__file__).resolve().parents[1] / "packaging/windows/desktop_entry.py"


@pytest.mark.parametrize("smoke", [False, True])
def test_entry_diagnostics_require_exact_smoke_mode(monkeypatch, tmp_path, smoke):
    report = tmp_path / "synthetic-report.txt"
    monkeypatch.setenv("ENIGMA_PACKAGE_SMOKE_REPORT", str(report))
    monkeypatch.setattr(
        sys, "argv", [str(ENTRY)] + (["--package-smoke-test"] if smoke else [])
    )
    launcher = types.ModuleType("enigma.desktop.launcher")

    def fail():
        raise RuntimeError("synthetic startup failure")

    launcher.main = fail
    monkeypatch.setitem(sys.modules, "enigma.desktop.launcher", launcher)
    if smoke:
        with pytest.raises(SystemExit) as result:
            runpy.run_path(str(ENTRY), run_name="__main__")
        assert result.value.code == 1
        assert "synthetic startup failure" in report.read_text("utf-8")
    else:
        with pytest.raises(RuntimeError, match="synthetic startup failure"):
            runpy.run_path(str(ENTRY), run_name="__main__")
        assert not report.exists()
