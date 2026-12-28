"""Verify and bundle runtime notices and pinned corresponding Qt sources."""

from __future__ import annotations

import argparse
import json
import shutil
import tempfile
import urllib.request
from pathlib import Path, PurePosixPath

try:
    from scripts.import_qt_legal import SOURCES
    from scripts.windows_build_inventory import sha256
except ModuleNotFoundError:
    from import_qt_legal import SOURCES
    from windows_build_inventory import sha256

ROOT = Path(__file__).resolve().parents[1]


def source_files(root: Path, *, fetch: bool = False) -> list[Path]:
    directory = root / "build/license-sources"
    directory.mkdir(parents=True, exist_ok=True)
    result = []
    for filename, digest, base_url in SOURCES.values():
        path = directory / filename
        if not path.exists() and fetch:
            with tempfile.NamedTemporaryFile(dir=directory, delete=False) as stream:
                temporary = Path(stream.name)
                try:
                    with urllib.request.urlopen(
                        base_url + filename, timeout=90
                    ) as response:
                        shutil.copyfileobj(response, stream)
                except Exception:
                    stream.close()
                    temporary.unlink(missing_ok=True)
                    raise
            if sha256(temporary) != digest:
                temporary.unlink()
                raise ValueError("Corresponding source download checksum mismatch")
            temporary.rename(path)
        if path.is_symlink() or sha256(path) != digest:
            raise ValueError("Corresponding Qt source archive checksum mismatch")
        result.append(path)
    return result


def materials(root: Path) -> dict[str, str]:
    folder = root / "packaging/legal/runtime"
    record = json.loads((folder / "manifest.json").read_text("utf-8"))
    if (
        record.get("schema") != 1
        or record.get("pyside6") != "6.12.1"
        or record.get("python") != "3.13.11"
        or record.get("nuitka") != "4.4.4"
    ):
        raise ValueError("Unsupported runtime legal manifest")
    expected = record.get("files_sha256")
    required = {
        "README.txt",
        "upstream/SOURCE-INDEX.json",
        "upstream/qtbase/LICENSES/LGPL-3.0-only.txt",
        "upstream/qtbase/LICENSES/GPL-3.0-only.txt",
        "upstream/pyside/LICENSES/LGPL-3.0-only.txt",
        "upstream/qtsvg/LICENSES/LGPL-3.0-only.txt",
        "other/Python-3.13.11-LICENSE.txt",
        "other/OpenSSL-3.0.18-LICENSE.txt",
        "other/Nuitka-4.4.4-LICENSE.txt",
        "other/Nuitka-4.4.4-LICENSE-RUNTIME.txt",
    }
    if not isinstance(expected, dict) or not required <= expected.keys():
        raise ValueError("Missing required runtime legal materials")
    for name, digest in expected.items():
        relative = PurePosixPath(name)
        if (
            relative.is_absolute()
            or ".." in relative.parts
            or "\\" in name
            or ":" in name
            or not name
            or not isinstance(digest, str)
        ):
            raise ValueError("Unsafe runtime legal inventory")
        path = folder / name
        if (
            not path.resolve().is_relative_to(folder.resolve())
            or path.is_symlink()
            or sha256(path) != digest
        ):
            raise ValueError("Runtime legal materials differ from reviewed bytes")
    actual = {
        path.relative_to(folder).as_posix()
        for path in folder.rglob("*")
        if path.is_file() and path != folder / "manifest.json"
    }
    if actual != expected.keys():
        raise ValueError("Unexpected runtime legal file inventory")
    return expected


def install_materials(root: Path, payload: Path) -> None:
    expected = materials(root)
    archives = source_files(root)
    target = payload / "enigma/desktop/legal"
    shutil.copytree(root / "packaging/legal/runtime", target)
    shutil.copyfile(root / "LICENSE", target / "Enigma-M4-MIT-LICENSE.txt")
    for name, digest in expected.items():
        if sha256(target / name) != digest:
            raise ValueError("Packaged runtime legal materials changed during copy")
    (target / "sources").mkdir()
    for source in archives:
        shutil.copyfile(source, target / "sources" / source.name)
        if sha256(target / "sources" / source.name) != sha256(source):
            raise ValueError("Packaged corresponding source changed during copy")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fetch", action="store_true")
    args = parser.parse_args()
    source_files(ROOT, fetch=args.fetch)
    materials(ROOT)
    print("Runtime notices and corresponding source archives verified.")


if __name__ == "__main__":
    main()
