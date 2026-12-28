"""Acceptance bundles exclude extra files and preserve candidate provenance."""

import hashlib
import json
import sys
import xml.etree.ElementTree as ET
import zipfile

import pytest

pytest.importorskip("tomllib")
from scripts import msix_handoff as handoff


@pytest.fixture
def candidates(tmp_path, monkeypatch):
    state = {
        "source_commit": "a" * 40,
        "inputs_sha256": "b" * 64,
        "tracked_changes": False,
        "untracked_build_inputs": [],
    }
    build = {**state, "version": "1.1.0"}
    registered = {
        "name": "Acme.Enigma",
        "publisher": "CN=Acme",
        "publisher_display_name": "Acme",
        "display_name": "Enigma",
        "package_family_name": "Acme.Enigma_0000000000000",
        "store_id": "",
    }
    config = tmp_path / "packaging/msix/store-identity.json"
    config.parent.mkdir(parents=True)
    config.write_text(json.dumps(registered))
    for label, test_only in (("store", False), ("synthetic", True)):
        folder = tmp_path / label
        folder.mkdir()
        names = ("candidate.msix", "AppxManifest.xml", "payload-manifest.json")
        for name in names:
            (folder / name).write_bytes(b"explicitly synthetic build fixture")
        identity = handoff.TEST_IDENTITY if test_only else registered
        manifest = ET.Element(f"{{{handoff.FOUNDATION}}}Package")
        ET.SubElement(
            manifest,
            f"{{{handoff.FOUNDATION}}}Identity",
            Name=identity["name"],
            Publisher=identity["publisher"],
        )
        xml = ET.tostring(manifest)
        (folder / "AppxManifest.xml").write_bytes(xml)
        with zipfile.ZipFile(folder / "candidate.msix", "w") as package:
            package.writestr("AppxManifest.xml", xml)
        provenance = {
            "identity": identity,
            "test_identity": test_only,
            "signed": False,
            "build": build,
            "files_sha256": {name: handoff.sha256(folder / name) for name in names},
        }
        (folder / "provenance.json").write_text(json.dumps(provenance))
        (folder / "SHA256SUMS.txt").write_text("synthetic fixture")
        (folder / "excluded-private.pfx").write_bytes(
            b"synthetic fake private file; not a key"
        )
    names = (
        "scripts/bootstrap_msix_tools.ps1",
        "scripts/test_msix_installed.ps1",
        "scripts/msix_wack_report.ps1",
        "scripts/cleanup_msix_test.ps1",
        "pyproject.toml",
        "LICENSE",
        "build/tooling/msix-download/sdk.nupkg",
        "packaging/msix/ACCEPTANCE.md",
    )
    for name in names:
        path = tmp_path / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text("synthetic handoff fixture")
    monkeypatch.setattr(handoff, "source_state", lambda root: state)
    monkeypatch.setattr(
        handoff,
        "SDK_HASH",
        handoff.sha256(tmp_path / "build/tooling/msix-download/sdk.nupkg"),
    )
    return tmp_path


def test_python_free_bundle_contains_exact_verified_files(candidates):
    output = handoff.bundle(candidates, candidates / "store", candidates / "synthetic")
    archive_path = next(output.glob("*.zip"))
    assert archive_path.with_suffix(".zip.sha256").read_text().split()[
        0
    ] == handoff.sha256(archive_path)
    with zipfile.ZipFile(archive_path) as archive:
        assert not any(name.endswith(".pfx") for name in archive.namelist())
        assert "README.md" in archive.namelist()
        assert "Run-Acceptance.ps1" in archive.namelist()
        record = json.loads(archive.read("HANDOFF.json"))
        assert record["acceptance_only"] is True and record["release_ready"] is False
        for name, digest in record["files_sha256"].items():
            assert hashlib.sha256(archive.read(name)).hexdigest() == digest


@pytest.mark.parametrize("store_id", [None, "", "ACME12345678"])
def test_handoff_normalizes_optional_store_id_like_candidate_builder(
    candidates, store_id
):
    config = candidates / "packaging/msix/store-identity.json"
    registered = json.loads(config.read_text())
    if store_id is None:
        registered.pop("store_id")
    else:
        registered["store_id"] = store_id
    config.write_text(json.dumps(registered))
    provenance_path = candidates / "store/provenance.json"
    provenance = json.loads(provenance_path.read_text())
    provenance["identity"] = handoff.validate_identity(registered)
    provenance_path.write_text(json.dumps(provenance))
    output = handoff.bundle(candidates, candidates / "store", candidates / "synthetic")
    assert next(output.glob("*.zip")).is_file()


def test_handoff_still_rejects_different_nonempty_store_id(candidates):
    provenance_path = candidates / "store/provenance.json"
    provenance = json.loads(provenance_path.read_text())
    provenance["identity"]["store_id"] = "ACME12345678"
    provenance_path.write_text(json.dumps(provenance))
    with pytest.raises(ValueError, match="identity differs"):
        handoff.bundle(candidates, candidates / "store", candidates / "synthetic")


@pytest.mark.parametrize(
    "problem", ["identity-mode", "source", "payload", "extra-file", "actual-identity"]
)
def test_invalid_candidate_does_not_replace_old_handoff(candidates, problem):
    previous = candidates / "dist/msix-handoff/accepted"
    previous.mkdir(parents=True)
    (previous / "old.zip").write_bytes(b"old accepted fixture")
    folder = candidates / "synthetic"
    provenance = json.loads((folder / "provenance.json").read_text())
    if problem == "identity-mode":
        provenance["test_identity"] = False
    elif problem == "source":
        provenance["build"]["source_commit"] = "c" * 40
    elif problem == "payload":
        (folder / "candidate.msix").write_bytes(b"changed")
    elif problem == "actual-identity":
        xml = (
            (folder / "AppxManifest.xml")
            .read_bytes()
            .replace(handoff.TEST_IDENTITY["name"].encode(), b"Wrong.Actual.Identity")
        )
        (folder / "AppxManifest.xml").write_bytes(xml)
        with zipfile.ZipFile(folder / "candidate.msix", "w") as package:
            package.writestr("AppxManifest.xml", xml)
        for name in ("AppxManifest.xml", "candidate.msix"):
            provenance["files_sha256"][name] = handoff.sha256(folder / name)
    else:
        provenance["files_sha256"]["excluded-private.pfx"] = handoff.sha256(
            folder / "excluded-private.pfx"
        )
    (folder / "provenance.json").write_text(json.dumps(provenance))
    with pytest.raises(ValueError):
        handoff.bundle(candidates, candidates / "store", folder)
    assert list(previous.parent.iterdir()) == [previous]
    assert (previous / "old.zip").read_bytes() == b"old accepted fixture"


@pytest.mark.parametrize("problem", ["missing", "malformed-json", "missing-fields"])
def test_handoff_cli_reports_invalid_provenance(
    candidates, monkeypatch, capsys, problem
):
    provenance = candidates / "store/provenance.json"
    if problem == "missing":
        provenance.unlink()
    else:
        provenance.write_text("{" if problem == "malformed-json" else "{}")
    monkeypatch.setattr(
        sys,
        "argv",
        [
            "msix_handoff",
            "--store",
            str(candidates / "store"),
            "--synthetic",
            str(candidates / "synthetic"),
        ],
    )
    assert handoff.main() == 1
    error = capsys.readouterr().err
    assert "MSIX handoff failed:" in error
    assert "Traceback" not in error


@pytest.mark.parametrize("encoding", ["utf-8", "utf-16", "utf-32"])
def test_manifest_parser_rejects_encoded_doctype(encoding):
    from scripts.manifest_xml import parse_manifest

    data = '<!DOCTYPE Package [<!ENTITY x "synthetic">]><Package>&x;</Package>'
    with pytest.raises((ValueError, ET.ParseError)):
        parse_manifest(data.encode(encoding))


def test_manifest_parser_rejects_oversized_input():
    from scripts.manifest_xml import parse_manifest

    with pytest.raises(ValueError, match="size limit"):
        parse_manifest(b" " * (1024 * 1024 + 1))
