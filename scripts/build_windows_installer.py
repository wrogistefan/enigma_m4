"""Build and validate the unsigned Windows desktop installer."""

from __future__ import annotations

import argparse
import configparser
import hashlib
import importlib.metadata
import json
import os
import shutil
import struct
import subprocess
import sys
from pathlib import Path

import PySide6
import tomllib
from PySide6.QtCore import QBuffer, QIODevice, QRectF, Qt
from PySide6.QtGui import QGuiApplication, QImage, QPainter
from PySide6.QtSvg import QSvgRenderer

try:
    from scripts.runtime_legal import install_materials
    from scripts.runtime_legal import materials as runtime_materials
    from scripts.runtime_legal import source_files as runtime_source_files
    from scripts.windows_build_inventory import (
        inventory,
        sha256,
        source_state,
        validate_qt_runtime,
    )
    from scripts.windows_dpi_manifest import apply_windows_dpi_manifest
except ModuleNotFoundError:
    from runtime_legal import install_materials
    from runtime_legal import materials as runtime_materials
    from runtime_legal import source_files as runtime_source_files
    from windows_build_inventory import (
        inventory,
        sha256,
        source_state,
        validate_qt_runtime,
    )
    from windows_dpi_manifest import apply_windows_dpi_manifest

ROOT = Path(__file__).resolve().parents[1]
BUILD_DIR = ROOT / "build" / "windows"
INNO_SETUP_VERSION = "6.7.3"
APP_NAME = "Enigma"


def _render_icon(svg_path: Path, size: int) -> bytes:
    renderer = QSvgRenderer(str(svg_path))
    if not renderer.isValid():
        raise RuntimeError(f"Unable to load application artwork: {svg_path}")

    image = QImage(size, size, QImage.Format.Format_ARGB32)
    image.fill(Qt.GlobalColor.transparent)
    painter = QPainter(image)
    renderer.render(painter, QRectF(0, 0, size, size))
    painter.end()

    buffer = QBuffer()
    if not buffer.open(QIODevice.OpenModeFlag.WriteOnly):
        raise RuntimeError("Unable to create the Windows application icon.")
    if not image.save(buffer, "PNG"):
        raise RuntimeError("Unable to render the Windows application icon.")
    return bytes(buffer.data())


def _write_windows_icon(svg_path: Path, output_path: Path) -> None:
    sizes = (16, 32, 48, 64, 128, 256)
    png_images = [_render_icon(svg_path, size) for size in sizes]
    directory = bytearray(struct.pack("<HHH", 0, 1, len(sizes)))
    offset = 6 + 16 * len(sizes)

    for size, png_data in zip(sizes, png_images):
        dimension = 0 if size == 256 else size
        directory.extend(
            struct.pack(
                "<BBBBHHII",
                dimension,
                dimension,
                0,
                0,
                1,
                32,
                len(png_data),
                offset,
            )
        )
        offset += len(png_data)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_bytes(directory + b"".join(png_images))


def _require_files(directory: Path, relative_paths: tuple[str, ...]) -> None:
    missing = [path for path in relative_paths if not (directory / path).is_file()]
    if missing:
        raise RuntimeError(
            "The Windows deployment is missing required files: " + ", ".join(missing)
        )


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as file:
        for chunk in iter(lambda: file.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _prepare_deployment_config(root: Path, build_dir: Path, version: str) -> Path:
    """Keep PySide's entry point and cleanup directory inside the build tree."""
    if build_dir.absolute() != build_dir.resolve():
        raise ValueError("The Windows build directory must not traverse links")
    build_dir.mkdir(parents=True, exist_ok=True)
    entry = build_dir / "desktop_entry.py"
    generated = build_dir / "pysidedeploy.spec"
    for path in (entry, generated, build_dir / "deployment", build_dir / "Enigma.dist"):
        if path.resolve() != path.absolute():
            raise ValueError("Deployment paths must not traverse links")
    template = (root / "packaging/windows/pysidedeploy.spec").read_text("utf-8")
    if "@VERSION@" not in template:
        raise RuntimeError(
            "The PySide6 deployment template is missing its version token."
        )
    config = configparser.ConfigParser(interpolation=None)
    config.read_string(template.replace("@VERSION@", version))
    config["app"].update(
        project_dir=build_dir.as_posix(),
        input_file=entry.as_posix(),
        exec_directory=build_dir.as_posix(),
        icon=(build_dir / "enigma-m4.ico").as_posix(),
    )
    shutil.copyfile(root / "packaging/windows/desktop_entry.py", entry)
    with generated.open("w", encoding="utf-8") as output:
        config.write(output)
    return generated


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--payload-only", action="store_true", help="Build standalone files for MSIX"
    )
    args = parser.parse_args()
    if sys.platform != "win32":
        raise SystemExit("The Windows installer must be built on Windows.")
    if struct.calcsize("P") != 8:
        raise SystemExit("The Windows x64 payload requires a 64-bit Python runtime.")
    if PySide6.__version__ != "6.12.1" or sys.version_info[:3] != (3, 13, 11):
        raise SystemExit(
            "Reviewed Windows runtime requires Python 3.13.11 and PySide6 6.12.1."
        )
    runtime_materials(ROOT)
    runtime_source_files(ROOT)

    metadata = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    version = metadata["project"]["version"]
    initial_state = source_state(ROOT)
    commit = subprocess.run(
        ["git", "rev-parse", "HEAD"],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()

    generated_config = _prepare_deployment_config(ROOT, BUILD_DIR, version)
    _qt_application = QGuiApplication.instance() or QGuiApplication([])
    icon_path = BUILD_DIR / "enigma-m4.ico"
    _write_windows_icon(
        ROOT / "src" / "enigma" / "desktop" / "assets" / "enigma-app-icon-light.svg",
        icon_path,
    )

    deployment_directory = BUILD_DIR / f"{APP_NAME}.dist"
    if deployment_directory.exists():
        shutil.rmtree(deployment_directory)

    deploy_script = Path(PySide6.__file__).parent / "scripts" / "deploy.py"
    if not deploy_script.is_file():
        raise FileNotFoundError(f"PySide6 deployment tool not found: {deploy_script}")
    subprocess.run(
        [
            sys.executable,
            str(deploy_script),
            "--config-file",
            str(generated_config),
            "--force",
        ],
        cwd=ROOT,
        check=True,
    )

    _require_files(
        deployment_directory,
        (
            "Enigma.exe",
            "enigma/desktop/assets/enigma-wordmark-light.svg",
            "enigma/desktop/assets/enigma-wordmark-dark.svg",
            "enigma/desktop/assets/enigma-app-icon-light.svg",
            "enigma/desktop/assets/enigma-app-icon-dark.svg",
            "enigma/desktop/translations/enigma_de.qm",
            "enigma/desktop/translations/enigma_it.qm",
            "enigma/desktop/translations/enigma_ja.qm",
            "enigma/desktop/translations/enigma_pl.qm",
        ),
    )
    if importlib.metadata.version("Nuitka") != "4.4.4":
        raise RuntimeError("The Qt 6.12 Windows payload requires Nuitka 4.4.4.")
    apply_windows_dpi_manifest(deployment_directory / "Enigma.exe")
    for library in ("Qt6Core.dll", "Qt6Gui.dll", "Qt6Widgets.dll", "Qt6Svg.dll"):
        if not any(deployment_directory.rglob(library)):
            raise RuntimeError(f"The Windows deployment is missing {library}.")
    if not any(deployment_directory.rglob("qwindows.dll")):
        raise RuntimeError(
            "The Windows deployment is missing the Qt Windows platform plugin."
        )
    install_materials(ROOT, deployment_directory)

    license_directory = BUILD_DIR / "licenses"
    license_directory.mkdir(parents=True, exist_ok=True)
    python_license = Path(sys.base_prefix) / "LICENSE.txt"
    if not python_license.is_file():
        raise FileNotFoundError(f"Python license file not found: {python_license}")
    shutil.copyfile(
        python_license,
        license_directory / "Python-PSF-LICENSE.txt",
    )

    final_state = source_state(ROOT)
    if final_state != initial_state:
        raise RuntimeError("Sources changed during the Windows payload build")
    build_record = {
        "version": version,
        **final_state,
        "python": sys.version.split()[0],
        "pyside6": importlib.metadata.version("PySide6"),
        "nuitka": importlib.metadata.version("Nuitka"),
        "architecture": "x64",
        "dpi_awareness": "PerMonitorV2",
        "python_license_sha256": sha256(license_directory / "Python-PSF-LICENSE.txt"),
    }
    (deployment_directory / "enigma/desktop/legal/BUILD-INFO.json").write_text(
        json.dumps(build_record, indent=2) + "\n", encoding="utf-8"
    )
    payload_inventory = inventory(deployment_directory)
    validate_qt_runtime(payload_inventory)
    (BUILD_DIR / "payload-manifest.json").write_text(
        json.dumps(
            {"build": build_record, "files_sha256": payload_inventory},
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    if args.payload_only:
        print(
            "Standalone payload and build inventory prepared; no EXE installer built."
        )
        return

    inno_compiler = os.environ.get("ISCC_EXE") or shutil.which("ISCC.exe")
    if not inno_compiler:
        raise FileNotFoundError(
            "Inno Setup 6.7.3 is required. Set ISCC_EXE to its ISCC.exe path."
        )
    if os.environ.get("INNO_SETUP_VERSION") != INNO_SETUP_VERSION:
        raise RuntimeError(
            f"Set INNO_SETUP_VERSION={INNO_SETUP_VERSION} after verifying the compiler."
        )

    installer_environment = os.environ.copy()
    installer_environment["ENIGMA_APP_VERSION"] = version
    subprocess.run(
        [
            inno_compiler,
            str(ROOT / "packaging" / "windows" / "Enigma.iss"),
        ],
        cwd=ROOT,
        env=installer_environment,
        check=True,
    )

    installer = ROOT / "build" / "installer" / f"Enigma-M4-Setup-{version}-x64.exe"
    if not installer.is_file():
        raise FileNotFoundError(f"Inno Setup did not create {installer}.")

    installer_size = installer.stat().st_size
    installer_hash = _sha256(installer)
    installer.with_suffix(".exe.sha256").write_text(
        f"{installer_hash}  {installer.name}\n",
        encoding="utf-8",
    )
    provenance = {
        "application": metadata["project"]["name"],
        "version": version,
        "source_commit": commit,
        "python": sys.version.split()[0],
        "pyside6": importlib.metadata.version("PySide6"),
        "nuitka": importlib.metadata.version("Nuitka"),
        "inno_setup": INNO_SETUP_VERSION,
        "architecture": "x86_64",
        "signature_status": "unsigned",
        "size_bytes": installer_size,
        "sha256": installer_hash,
    }
    (installer.parent / "provenance.json").write_text(
        json.dumps(provenance, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Built {installer.name} ({installer_size} bytes, SHA-256 {installer_hash})")


if __name__ == "__main__":
    main()
