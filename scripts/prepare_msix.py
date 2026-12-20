"""Stage an MSIX prototype from an existing standalone Windows build.

This does not certify payload freshness, sign, install or publish a release.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]


def validate_publisher(value: object) -> str:
    """Apply the same publisher DN boundary to staging and candidate builds."""
    if (
        not isinstance(value, str)
        or not value.startswith("CN=")
        or not 3 < len(value) <= 8192
        or value != value.strip()
        or any(ord(char) < 32 for char in value)
    ):
        raise ValueError(
            "Publisher must be the exact Partner Center distinguished name"
        )
    return value


def render_manifest(template: str, identity: dict[str, str], version: str) -> str:
    """Reject malformed identities and generate escaped XML for a stable version."""
    if not re.fullmatch(r"[1-9][0-9]*\.[0-9]+\.[0-9]+\.0", version):
        raise ValueError("MSIX version must be major.minor.patch.0 with major > 0")
    if any(int(part) > 65535 for part in version.split(".")):
        raise ValueError("MSIX version components must not exceed 65535")
    if not re.fullmatch(r"[A-Za-z0-9.-]{3,50}", identity.get("name", "")):
        raise ValueError("Invalid package identity name")
    validate_publisher(identity.get("publisher"))
    values = {**identity, "version": version}
    for key in (
        "name",
        "publisher",
        "publisher_display_name",
        "display_name",
        "version",
    ):
        value = values.get(key, "")
        if not value or any(ord(char) < 32 for char in value):
            raise ValueError(f"Missing or invalid identity field: {key}")
        template = template.replace(
            f"@{key.upper()}@", escape(value, {'"': "&quot;", "'": "&apos;"})
        )
    if re.search(r"@[A-Z_]+@", template):
        raise ValueError("Unresolved manifest token")
    return template


def stage(
    payload: Path,
    destination: Path,
    version: str,
    *,
    identity: dict[str, str] | None = None,
) -> None:
    """Create a fresh staging directory without overwriting existing artifacts."""
    payload = payload.resolve()
    destination = destination.resolve()
    if destination == payload or payload in destination.parents:
        raise ValueError("Staging directory must be outside the payload")
    if destination.exists():
        raise ValueError("Staging directory already exists; choose a fresh path")
    if not (payload / "Enigma.exe").is_file():
        raise ValueError("Standalone payload must contain Enigma.exe")
    if any(
        path.is_symlink() or getattr(path, "is_junction", lambda: False)()
        for path in payload.rglob("*")
    ):
        raise ValueError("Payload must not contain links or junctions")
    if any(
        (payload / name).exists() for name in ("Assets", "AppxManifest.xml", "licenses")
    ):
        raise ValueError("Payload contains a reserved packaging path")
    if identity is None:
        identity = json.loads(
            (ROOT / "packaging/msix/store-identity.json").read_text(encoding="utf-8")
        )
    manifest = render_manifest(
        (ROOT / "packaging/msix/AppxManifest.xml.template").read_text(encoding="utf-8"),
        identity,
        version,
    )
    python_license = ROOT / "build/windows/licenses/Python-PSF-LICENSE.txt"
    if not python_license.is_file():
        raise ValueError("Build the Windows payload first: Python license is missing")

    # Use the existing vector artwork and rendering code, without new AI assets.
    from PySide6.QtGui import QGuiApplication

    from scripts.build_windows_installer import _render_icon

    _application = QGuiApplication.instance() or QGuiApplication([])
    icon = ROOT / "src/enigma/desktop/assets/enigma-app-icon-light.svg"
    artwork = {
        name: _render_icon(icon, size)
        for name, size in (
            ("StoreLogo.png", 50),
            ("Square44x44Logo.png", 44),
            ("Square150x150Logo.png", 150),
        )
    }
    shutil.copytree(payload, destination)
    (destination / "Assets").mkdir()
    for name, data in artwork.items():
        (destination / "Assets" / name).write_bytes(data)
    (destination / "AppxManifest.xml").write_text(manifest, encoding="utf-8")
    licenses = destination / "licenses"
    licenses.mkdir()
    for source, name in (
        (ROOT / "LICENSE", "Enigma-M4-MIT.txt"),
        (ROOT / "packaging/windows/licenses/LGPL-3.0-only.txt", "LGPL-3.0-only.txt"),
        (ROOT / "packaging/windows/THIRD_PARTY_NOTICES.txt", "THIRD_PARTY_NOTICES.txt"),
        (python_license, "Python-PSF-LICENSE.txt"),
    ):
        shutil.copyfile(source, licenses / name)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--payload", type=Path, required=True)
    parser.add_argument("--destination", type=Path, required=True)
    parser.add_argument("--version", required=True)
    args = parser.parse_args()
    stage(args.payload, args.destination, args.version)
    print(
        "MSIX prototype staged; payload freshness and Windows acceptance remain required."
    )


if __name__ == "__main__":
    main()
