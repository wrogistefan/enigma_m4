"""Validate MSIX identity boundaries without installing a package."""

import xml.etree.ElementTree as ET

import pytest

from scripts import prepare_msix
from scripts.prepare_msix import ROOT, render_manifest, stage

IDENTITY = {
    "name": "Example.EnigmaTest",
    "publisher": "CN=00000000-0000-0000-0000-000000000000",
    "publisher_display_name": 'Example & "Test"',
    "display_name": "Enigma Test",
}
TEMPLATE = (ROOT / "packaging/msix/AppxManifest.xml.template").read_text(
    encoding="utf-8"
)


def test_manifest_preserves_identity_and_escapes_xml():
    document = ET.fromstring(render_manifest(TEMPLATE, IDENTITY, "1.2.0.0"))
    ns = {"m": "http://schemas.microsoft.com/appx/manifest/foundation/windows10"}
    assert document.find("m:Identity", ns).attrib["Version"] == "1.2.0.0"
    assert (
        document.find("m:Properties/m:PublisherDisplayName", ns).text
        == (IDENTITY["publisher_display_name"])
    )
    capabilities = list(document.find("m:Capabilities", ns))
    assert [item.attrib["Name"] for item in capabilities] == ["runFullTrust"]


def test_publisher_dn_with_spaces_and_additional_rdns_is_preserved():
    publisher = "CN=Example Publisher, O=Example Organization, C=PL"
    document = ET.fromstring(
        render_manifest(TEMPLATE, {**IDENTITY, "publisher": publisher}, "1.2.0.0")
    )
    identity = document.find(
        "{http://schemas.microsoft.com/appx/manifest/foundation/windows10}Identity"
    )
    assert identity.attrib["Publisher"] == publisher


@pytest.mark.parametrize("version", ["1.2", "0.2.0.0", "1.2.0.1", "65536.0.0.0"])
def test_reject_invalid_store_version(version):
    with pytest.raises(ValueError):
        render_manifest(TEMPLATE, IDENTITY, version)


@pytest.mark.parametrize(
    "field,value",
    [("name", "../test"), ("publisher", "Example"), ("display_name", "bad\nname")],
)
def test_reject_invalid_identity(field, value):
    with pytest.raises(ValueError):
        render_manifest(TEMPLATE, {**IDENTITY, field: value}, "1.2.0.0")


def test_staging_preserves_existing_destination(tmp_path):
    payload = tmp_path / "payload"
    payload.mkdir()
    (payload / "Enigma.exe").write_bytes(b"synthetic")
    destination = tmp_path / "existing"
    destination.mkdir()
    marker = destination / "user-file"
    marker.write_text("preserve")
    with pytest.raises(ValueError, match="already exists"):
        stage(payload, destination, "1.2.0.0")
    assert marker.read_text() == "preserve"


def test_staging_rejects_recursive_destination(tmp_path):
    with pytest.raises(ValueError, match="outside"):
        stage(tmp_path, tmp_path / "nested", "1.2.0.0")


def test_stages_icons_manifest_and_licenses_with_synthetic_payload(
    tmp_path, monkeypatch
):
    pytest.importorskip("PySide6")
    monkeypatch.setenv("QT_QPA_PLATFORM", "offscreen")
    root = tmp_path / "repo"
    for relative in (
        "packaging/msix/store-identity.json",
        "packaging/msix/AppxManifest.xml.template",
        "src/enigma/desktop/assets/enigma-app-icon-light.svg",
        "LICENSE",
        "packaging/windows/licenses/LGPL-3.0-only.txt",
        "packaging/windows/THIRD_PARTY_NOTICES.txt",
    ):
        target = root / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes((ROOT / relative).read_bytes())
    license_path = root / "build/windows/licenses/Python-PSF-LICENSE.txt"
    license_path.parent.mkdir(parents=True)
    license_path.write_text("Synthetic test license")
    monkeypatch.setattr(prepare_msix, "ROOT", root)
    payload = tmp_path / "payload"
    payload.mkdir()
    (payload / "Enigma.exe").write_bytes(b"synthetic executable")
    destination = tmp_path / "stage"
    stage(payload, destination, "1.2.0.0")
    assert (destination / "Enigma.exe").read_bytes() == b"synthetic executable"
    ET.parse(destination / "AppxManifest.xml")
    from PySide6.QtGui import QImage

    for name, size in (
        ("StoreLogo.png", 50),
        ("Square44x44Logo.png", 44),
        ("Square150x150Logo.png", 150),
    ):
        image = QImage(str(destination / "Assets" / name))
        assert (image.width(), image.height()) == (size, size)
    assert len(list((destination / "licenses").iterdir())) == 4
