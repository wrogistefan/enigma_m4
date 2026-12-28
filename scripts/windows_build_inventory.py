"""Record Windows build inputs and reject changed standalone payloads."""

from __future__ import annotations

import hashlib
import json
import subprocess
from pathlib import Path


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def source_state(root: Path) -> dict:
    def git(*args: str) -> str:
        return subprocess.run(
            ["git", *args], cwd=root, check=True, capture_output=True, text=True
        ).stdout

    paths = git("ls-files", "-z").split("\0")
    inputs = {
        name: sha256(root / name) for name in paths if name and (root / name).is_file()
    }
    untracked = [
        name
        for name in git("ls-files", "--others", "--exclude-standard", "-z").split("\0")
        if name.startswith(("src/", "scripts/", "packaging/"))
    ]
    return {
        "source_commit": git("rev-parse", "HEAD").strip(),
        "tracked_changes": bool(git("status", "--porcelain", "--untracked-files=no")),
        "untracked_build_inputs": sorted(untracked),
        "inputs_sha256": hashlib.sha256(
            json.dumps(inputs, sort_keys=True).encode("utf-8")
        ).hexdigest(),
    }


def inventory(directory: Path) -> dict[str, str]:
    if not directory.is_dir() or directory.is_symlink():
        raise ValueError("Missing or linked payload directory")
    result = {}
    seen = set()
    for path in sorted(directory.rglob("*")):
        if path.is_symlink() or getattr(path, "is_junction", lambda: False)():
            raise ValueError("Payload contains a link or junction")
        if path.is_file():
            name = path.relative_to(directory).as_posix()
            if name.casefold() in seen:
                raise ValueError("Payload contains case-insensitive path collisions")
            seen.add(name.casefold())
            result[name] = sha256(path)
    if "Enigma.exe" not in result:
        raise ValueError("Missing Enigma.exe in standalone payload")
    return result


def verify_payload(directory: Path, expected: dict[str, str]) -> None:
    if inventory(directory) != expected:
        raise ValueError("Payload differs from successful build inventory")


def validate_qt_runtime(files: dict[str, str]) -> None:
    """Reject unused native Qt modules/plugins rather than silently bundling them."""
    allowed_libraries = {
        "qt6core.dll",
        "qt6gui.dll",
        "qt6widgets.dll",
        "qt6svg.dll",
        "qt6svgwidgets.dll",
    }
    for relative in files:
        name = relative.rsplit("/", 1)[-1].casefold()
        parts = relative.casefold().split("/")
        if (
            name.startswith("qt6")
            and name.endswith(".dll")
            and name not in allowed_libraries
        ) or ("qt-plugins" in parts and ("imageformats" in parts or "tls" in parts)):
            raise ValueError(f"Unexpected Qt runtime dependency: {relative}")
