"""Verify a Windows installer artifact before publishing a GitHub Release."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TAG_PATTERN = re.compile(r"v(?P<version>\d+\.\d+\.\d+)\Z")
COMMIT_PATTERN = re.compile(r"[0-9a-f]{40,64}\Z")


def verify_artifacts(
    artifact_dir: Path,
    tag: str,
    source_commit: str,
    project_version: str,
) -> tuple[Path, Path, Path]:
    tag_match = TAG_PATTERN.fullmatch(tag)
    if tag_match is None or tag_match.group("version") != project_version:
        raise ValueError(f"Tag {tag!r} does not match version {project_version!r}.")
    if COMMIT_PATTERN.fullmatch(source_commit) is None:
        raise ValueError("Source commit must be a full hexadecimal Git commit ID.")

    installer_name = f"Enigma-M4-Setup-{project_version}-x64.exe"
    installer = artifact_dir / installer_name
    checksum_file = installer.with_suffix(".exe.sha256")
    provenance_file = artifact_dir / "provenance.json"
    for path in (installer, checksum_file, provenance_file):
        if not path.is_file():
            raise FileNotFoundError(f"Required release asset is missing: {path.name}")

    hasher = hashlib.sha256()
    with installer.open("rb") as installer_stream:
        for chunk in iter(lambda: installer_stream.read(1024 * 1024), b""):
            hasher.update(chunk)
    digest = hasher.hexdigest()
    expected_checksum = f"{digest}  {installer_name}"
    actual_checksum = checksum_file.read_text(encoding="utf-8").splitlines()
    if actual_checksum != [expected_checksum]:
        raise ValueError("Installer SHA-256 sidecar does not match the installer.")

    provenance = json.loads(provenance_file.read_text(encoding="utf-8"))
    if not isinstance(provenance, dict):
        raise TypeError("Installer provenance must be a JSON object.")
    expected_provenance = {
        "application": "enigma-m4",
        "version": project_version,
        "source_commit": source_commit,
        "signature_status": "unsigned",
        "size_bytes": installer.stat().st_size,
        "sha256": digest,
    }
    mismatches = [
        key
        for key, expected_value in expected_provenance.items()
        if provenance.get(key) != expected_value
    ]
    if mismatches:
        raise ValueError(
            "Installer provenance does not match the release "
            f"({', '.join(mismatches)})."
        )
    expected_files = {
        installer_name,
        checksum_file.name,
        provenance_file.name,
    }
    if {path.name for path in artifact_dir.iterdir()} != expected_files:
        raise ValueError("The installer artifact contains unexpected files.")

    return installer, checksum_file, provenance_file


def main() -> None:
    import tomllib

    parser = argparse.ArgumentParser()
    parser.add_argument("--artifact-dir", type=Path, required=True)
    parser.add_argument("--tag", required=True)
    parser.add_argument("--source-commit", required=True)
    args = parser.parse_args()

    project = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    version = project["project"]["version"]
    assets = verify_artifacts(
        args.artifact_dir,
        args.tag,
        args.source_commit,
        version,
    )
    print(f"Verified Windows release assets for {args.tag}:")
    for asset in assets:
        print(asset)


if __name__ == "__main__":
    main()
