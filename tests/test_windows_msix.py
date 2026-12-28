"""Exercise immutable payload and Store identity boundaries with synthetic files."""

import json

import pytest

from scripts.windows_build_inventory import (
    inventory,
    validate_qt_runtime,
    verify_payload,
)


@pytest.mark.parametrize("mutation", ["change", "extra", "missing"])
def test_reject_modified_successful_build(tmp_path, mutation):
    (tmp_path / "Enigma.exe").write_bytes(b"synthetic runtime")
    (tmp_path / "runtime.dll").write_bytes(b"synthetic dependency")
    baseline = inventory(tmp_path)
    if mutation == "change":
        (tmp_path / "runtime.dll").write_bytes(b"changed")
    elif mutation == "extra":
        (tmp_path / "extra.txt").write_text("unexpected")
    else:
        (tmp_path / "runtime.dll").unlink()
    with pytest.raises(ValueError, match="differs"):
        verify_payload(tmp_path, baseline)


def test_inventory_accepts_exact_payload(tmp_path):
    (tmp_path / "Enigma.exe").write_bytes(b"synthetic")
    baseline = inventory(tmp_path)
    verify_payload(tmp_path, baseline)


@pytest.mark.parametrize(
    "name",
    [
        "Qt6Pdf.dll",
        "qt6network.dll",
        "Qt6WebEngineCore.dll",
        "PySide6/qt-plugins/imageformats/qpdf.dll",
        "PySide6/qt-plugins/tls/qschannelbackend.dll",
    ],
)
def test_reject_unneeded_qt_runtime_dependency(name):
    with pytest.raises(ValueError, match="Unexpected Qt"):
        validate_qt_runtime({name: "synthetic digest"})


def test_qt_runtime_keeps_svg_and_windows_plugins():
    validate_qt_runtime(
        {
            name: "synthetic digest"
            for name in (
                "Qt6Core.dll",
                "qt6gui.dll",
                "Qt6Widgets.dll",
                "Qt6Svg.dll",
                "Qt6SvgWidgets.dll",
                "PySide6/qt-plugins/platforms/qwindows.dll",
                "PySide6/qt-plugins/iconengines/qsvgicon.dll",
            )
        }
    )


def test_qt_runtime_scope_does_not_reject_upstream_notice_catalogs():
    validate_qt_runtime(
        {
            "enigma/desktop/legal/upstream/qtbase/src/plugins/imageformats/jpeg/qt_attribution.json": "synthetic digest",
            "enigma/desktop/legal/upstream/qtbase/src/plugins/tls/LICENSE.txt": "synthetic digest",
        }
    )


def test_candidate_rejects_dirty_sources_before_packing(tmp_path, monkeypatch):
    pytest.importorskip("tomllib")
    from scripts import windows_msix

    (tmp_path / "build/windows").mkdir(parents=True)
    (tmp_path / "build/windows/payload-manifest.json").write_text(
        json.dumps({"build": {}, "files_sha256": {}})
    )
    monkeypatch.setattr(windows_msix, "ROOT", tmp_path)
    monkeypatch.setattr(windows_msix.sys, "platform", "win32")
    monkeypatch.setattr(
        windows_msix,
        "source_state",
        lambda root: {"tracked_changes": True, "untracked_build_inputs": []},
    )
    with pytest.raises(ValueError, match="committed"):
        windows_msix.build(windows_msix.TEST_IDENTITY, test_only=True)
    assert not (tmp_path / "dist").exists()


def test_fixed_synthetic_identity_cannot_be_submitted_as_store():
    pytest.importorskip("tomllib")
    from scripts.windows_msix import TEST_IDENTITY, validate_identity

    with pytest.raises(ValueError):
        validate_identity(TEST_IDENTITY, test_only=False)
    assert validate_identity(TEST_IDENTITY, test_only=True) == TEST_IDENTITY


@pytest.mark.parametrize("version", ["1.2.0rc1", "1.02.0", "65536.0.0", "0.2.0"])
def test_reject_non_store_product_versions(version):
    pytest.importorskip("tomllib")
    from scripts.windows_msix import package_version

    with pytest.raises(ValueError):
        package_version(version)


def test_real_store_candidates_require_planned_release_version():
    pytest.importorskip("tomllib")
    from scripts.windows_msix import require_store_version

    with pytest.raises(ValueError, match="1.2.0"):
        require_store_version("1.1.2")
    require_store_version("1.1.2", test_only=True)
    require_store_version("1.2.0")


def test_candidate_and_staging_share_publisher_validation():
    pytest.importorskip("tomllib")
    from scripts.prepare_msix import validate_publisher
    from scripts.windows_msix import TEST_IDENTITY, validate_identity

    publisher = "CN=Acme Publisher, O=Acme Organization, C=PL"
    identity = {
        **TEST_IDENTITY,
        "name": "Acme.Enigma",
        "publisher": publisher,
        "display_name": "Enigma",
        "publisher_display_name": "Acme",
        "package_family_name": "Acme.Enigma_0000000000000",
    }
    assert validate_identity(identity)["publisher"] == validate_publisher(publisher)
