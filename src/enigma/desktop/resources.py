"""Resolve bundled desktop resources in source and standalone builds."""

import sys
from pathlib import Path


def desktop_resource_directory(name: str) -> Path:
    executable_directory = Path(sys.executable).resolve().parent
    packaged_directory = executable_directory / "enigma" / "desktop" / name
    if packaged_directory.is_dir():
        return packaged_directory
    return Path(__file__).parent / name
