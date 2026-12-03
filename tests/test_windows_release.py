from __future__ import annotations

import hashlib
import json

import pytest

from scripts.verify_windows_release import verify_artifacts


def create_release_artifact(tmp_path, *, version="1.1.0", commit="a" * 40):
    installer_name = f"Enigma-M4-Setup-{version}-x64.exe"
    installer = tmp_path / installer_name
    installer.write_bytes(b"verified installer")
    digest = hashlib.sha256(installer.read_bytes()).hexdigest()
    checksum = installer.with_suffix(".exe.sha256")
    checksum.write_text(f"{digest}  {installer_name}\n", encoding="utf-8")
    provenance = tmp_path / "provenance.json"
    provenance.write_text(
        json.dumps(
            {
                "application": "enigma-m4",
                "version": version,
                "source_commit": commit,
                "signature_status": "unsigned",
                "size_bytes": installer.stat().st_size,
                "sha256": digest,
            }
        ),
        encoding="utf-8",
    )
    return installer, checksum, provenance


def test_verify_artifacts_accepts_matching_release(tmp_path):
    expected = create_release_artifact(tmp_path)

    assert (
        verify_artifacts(
            tmp_path,
            "v1.1.0",
            "a" * 40,
            "1.1.0",
        )
        == expected
    )


@pytest.mark.parametrize(
    ("tag", "commit", "version", "message"),
    [
        ("v1.1.0", "a" * 40, "1.1.1", "does not match version"),
        ("v1.1.0", "not-a-commit", "1.1.0", "full hexadecimal Git commit"),
    ],
)
def test_verify_artifacts_rejects_tag_or_commit_mismatch(
    tmp_path, tag, commit, version, message
):
    create_release_artifact(tmp_path)

    with pytest.raises(ValueError, match=message):
        verify_artifacts(tmp_path, tag, commit, version)


def test_verify_artifacts_rejects_tampered_installer(tmp_path):
    installer, _, _ = create_release_artifact(tmp_path)
    installer.write_bytes(b"tampered installer")

    with pytest.raises(ValueError, match="SHA-256 sidecar"):
        verify_artifacts(tmp_path, "v1.1.0", "a" * 40, "1.1.0")


def test_verify_artifacts_rejects_wrong_provenance_commit(tmp_path):
    _, _, provenance_file = create_release_artifact(tmp_path)
    provenance = json.loads(provenance_file.read_text(encoding="utf-8"))
    provenance["source_commit"] = "b" * 40
    provenance_file.write_text(json.dumps(provenance), encoding="utf-8")

    with pytest.raises(ValueError, match="source_commit"):
        verify_artifacts(tmp_path, "v1.1.0", "a" * 40, "1.1.0")


def test_verify_artifacts_rejects_unexpected_files(tmp_path):
    create_release_artifact(tmp_path)
    (tmp_path / "unexpected.txt").write_text("extra", encoding="utf-8")

    with pytest.raises(ValueError, match="unexpected files"):
        verify_artifacts(tmp_path, "v1.1.0", "a" * 40, "1.1.0")
