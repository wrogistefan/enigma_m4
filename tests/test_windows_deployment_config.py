"""Check PySide deployment boundaries without invoking the native compiler."""

import configparser
from pathlib import Path

import pytest

pytest.importorskip("PySide6")

from scripts.build_windows_installer import _prepare_deployment_config


def test_generated_config_keeps_entry_and_cleanup_in_build_tree(tmp_path):
    root = Path(__file__).resolve().parents[1]
    build = tmp_path / "build with spaces"
    generated = _prepare_deployment_config(root, build, "1.2.0")
    config = configparser.ConfigParser(interpolation=None)
    config.read(generated, encoding="utf-8")
    project = Path(config["app"]["project_dir"])
    entry = Path(config["app"]["input_file"])
    assert project == build
    assert entry.parent == project
    assert (entry.parent / "deployment").is_relative_to(project)
    assert Path(config["app"]["exec_directory"]) == build
    assert Path(config["app"]["icon"]).parent == build
    assert (
        entry.read_bytes() == (root / "packaging/windows/desktop_entry.py").read_bytes()
    )
    assert "@VERSION@" not in generated.read_text("utf-8")
    assert "--windows-product-version=1.2.0.0" in config["nuitka"]["extra_args"]


def test_generated_config_rejects_redirected_output(tmp_path):
    root = Path(__file__).resolve().parents[1]
    outside = tmp_path / "outside.txt"
    outside.write_text("synthetic preserved content")
    build = tmp_path / "build"
    build.mkdir()
    try:
        (build / "desktop_entry.py").symlink_to(outside)
    except OSError:
        pytest.skip("Creating symbolic links is unavailable on this host")
    with pytest.raises(ValueError, match="links"):
        _prepare_deployment_config(root, build, "1.2.0")
    assert outside.read_text() == "synthetic preserved content"
