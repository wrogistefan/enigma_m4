"""Verify notices and source-cache boundaries without external downloads."""

import hashlib
import json
import shutil
from pathlib import Path

import pytest

from scripts import runtime_legal

ROOT = Path(__file__).resolve().parents[1]


def test_reviewed_runtime_notices_are_complete_and_unchanged():
    files = runtime_legal.materials(ROOT)
    assert "upstream/qtsvg/LICENSES/LGPL-3.0-only.txt" in files
    assert "other/OpenSSL-3.0.18-LICENSE.txt" in files


@pytest.mark.parametrize("change", ["modified", "extra", "nested-manifest", "unsafe"])
def test_runtime_notices_reject_changed_or_undeclared_files(tmp_path, change):
    target = tmp_path / "packaging/legal/runtime"
    shutil.copytree(ROOT / "packaging/legal/runtime", target)
    if change == "modified":
        (target / "README.txt").write_text("synthetic replacement")
    elif change == "extra":
        (target / "unexpected.txt").write_text("synthetic extra")
    elif change == "nested-manifest":
        (target / "other/manifest.json").write_text("{}")
    else:
        record = json.loads((target / "manifest.json").read_text("utf-8"))
        record["files_sha256"]["../outside.txt"] = "0" * 64
        (target / "manifest.json").write_text(json.dumps(record))
    with pytest.raises(ValueError):
        runtime_legal.materials(tmp_path)


def test_source_cache_rejects_modified_archive_without_downloading(
    tmp_path, monkeypatch
):
    expected = hashlib.sha256(b"synthetic expected source").hexdigest()
    monkeypatch.setattr(
        runtime_legal,
        "SOURCES",
        {"qt": ("synthetic-source.tar.xz", expected, "https://example.invalid/")},
    )
    directory = tmp_path / "build/license-sources"
    directory.mkdir(parents=True)
    archive = directory / "synthetic-source.tar.xz"
    archive.write_bytes(b"synthetic changed source")

    def no_network(*args, **kwargs):
        pytest.fail("A modified cache entry must not trigger a network request")

    monkeypatch.setattr(runtime_legal.urllib.request, "urlopen", no_network)
    with pytest.raises(ValueError, match="checksum"):
        runtime_legal.source_files(tmp_path, fetch=True)
    assert archive.read_bytes() == b"synthetic changed source"


def test_install_includes_application_mit_license(tmp_path, monkeypatch):
    root = tmp_path / "source"
    notices = root / "packaging/legal/runtime"
    notices.mkdir(parents=True)
    (notices / "README.txt").write_text("Synthetic runtime notice")
    (root / "LICENSE").write_text("Synthetic application license")
    archive = root / "synthetic-source.tar.xz"
    archive.write_bytes(b"synthetic source archive")
    monkeypatch.setattr(
        runtime_legal,
        "materials",
        lambda root: {"README.txt": runtime_legal.sha256(notices / "README.txt")},
    )
    monkeypatch.setattr(runtime_legal, "source_files", lambda root: [archive])
    payload = tmp_path / "payload"
    runtime_legal.install_materials(root, payload)
    legal = payload / "enigma/desktop/legal"
    assert (legal / "Enigma-M4-MIT-LICENSE.txt").read_bytes() == (
        root / "LICENSE"
    ).read_bytes()
    assert (
        legal / "sources/synthetic-source.tar.xz"
    ).read_bytes() == archive.read_bytes()
