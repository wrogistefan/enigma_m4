"""Build verified unsigned MSIX candidates using the desktop-2fa toolchain."""

from __future__ import annotations

import argparse
import ctypes
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

import tomllib

from scripts.prepare_msix import ROOT, stage, validate_publisher
from scripts.windows_build_inventory import sha256, source_state, verify_payload

SDK_VERSION = "10.0.26100.9457"
SDK_HASH = "4c2e0d85f3490e7f7c065c35b4c47fe913b1bc9627e9711ae349b2cdc7edc791"
STORE_RELEASE_VERSION = "1.2.0"
# PACKAGE_ID uses native PROCESSOR_ARCHITECTURE_* constants (AMD64 = 9).
PROCESSOR_ARCHITECTURE_AMD64 = 9
TEST_IDENTITY = {
    "name": "EnigmaM4.Synthetic.MsixAcceptance",
    "publisher": "CN=EnigmaM4-Synthetic-MsixAcceptance",
    "publisher_display_name": "Enigma M4 Synthetic Tests",
    "display_name": "Enigma M4 TEST ONLY",
    "store_id": "",
}


# SDK and identity validation functions follow desktop-2fa's implementation.
def verify_tools(root: Path) -> Path:
    archive = root / "build/tooling/msix-download/sdk.nupkg"
    if sha256(archive) != SDK_HASH:
        raise ValueError("SDK archive checksum mismatch")
    tools = root / f"build/tooling/windows-sdk-{SDK_VERSION}"
    prefix = "bin/10.0.26100.0/x64/"
    with zipfile.ZipFile(archive) as package:
        entries = [
            item
            for item in package.infolist()
            if item.filename.startswith(prefix) and not item.is_dir()
        ]
        if not any(item.filename == prefix + "makeappx.exe" for item in entries):
            raise ValueError("SDK does not contain MakeAppx")
        for item in entries:
            if (
                sha256(tools / item.filename)
                != hashlib.sha256(package.read(item)).hexdigest()
            ):
                raise ValueError("Extracted SDK tools differ from pinned archive")
    # Never let Windows search PATH/current directory for the verified tool.
    return (tools / prefix / "makeappx.exe").resolve(strict=True)


def validate_identity(value: object, *, test_only: bool = False) -> dict[str, str]:
    required = {"name", "publisher", "publisher_display_name", "display_name"}
    if not test_only:
        required.add("package_family_name")
    if not isinstance(value, dict) or not required <= value.keys():
        raise ValueError("Missing Partner Center identity fields")
    if set(value) - required - {"store_id", "package_family_name"}:
        raise ValueError("Unknown identity field; do not put credentials in this file")
    if any(not isinstance(item, str) for item in value.values()):
        raise ValueError("Identity fields must be strings")
    result = {**value, "store_id": value.get("store_id", "")}
    if test_only and result != TEST_IDENTITY:
        raise ValueError("Test builds require the fixed synthetic identity")
    for key in required:
        text = result[key]
        if not text or text != text.strip() or any(ord(char) < 32 for char in text):
            raise ValueError("Empty or malformed identity field")
        if "REPLACE" in text.upper() or "PLACEHOLDER" in text.upper():
            raise ValueError("Replace example values with Partner Center identity")
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9.-]{2,49}", result["name"]):
        raise ValueError(
            "Identity Name must contain 3-50 ASCII letters/digits/dots/hyphens"
        )
    validate_publisher(result["publisher"])
    if len(result["publisher_display_name"]) > 256 or len(result["display_name"]) > 256:
        raise ValueError("Display name exceeds manifest limit")
    if result["store_id"] and not re.fullmatch(r"[A-Z0-9]{12}", result["store_id"]):
        raise ValueError("Invalid Store listing ID")
    if "package_family_name" in result and not re.fullmatch(
        re.escape(result["name"]) + r"_[a-z0-9]{13}", result["package_family_name"]
    ):
        raise ValueError("Package family name does not match Identity Name")
    if not test_only and any(
        marker in text.casefold()
        for text in result.values()
        for marker in ("synthetic", "test only", "example")
    ):
        raise ValueError("Synthetic identity is forbidden in a Store candidate")
    return result


def family_name(identity: dict[str, str]) -> str:
    """Ask Windows to derive PFN; PFN/SID/Store ID are not manifest attributes."""

    class PackageID(ctypes.Structure):
        _fields_ = [
            ("reserved", ctypes.c_uint32),
            ("processorArchitecture", ctypes.c_uint32),
            ("version", ctypes.c_uint64),
            ("name", ctypes.c_wchar_p),
            ("publisher", ctypes.c_wchar_p),
            ("resourceId", ctypes.c_wchar_p),
            ("publisherId", ctypes.c_wchar_p),
        ]

    # Version and architecture are not part of PFN; zero version is intentional.
    package = PackageID(
        0,
        PROCESSOR_ARCHITECTURE_AMD64,
        0,
        identity["name"],
        identity["publisher"],
        "",
        None,
    )
    query = ctypes.WinDLL("kernel32", use_last_error=True).PackageFamilyNameFromId
    query.argtypes = [
        ctypes.POINTER(PackageID),
        ctypes.POINTER(ctypes.c_uint32),
        ctypes.c_wchar_p,
    ]
    query.restype = ctypes.c_long
    length = ctypes.c_uint32()
    if query(ctypes.byref(package), ctypes.byref(length), None) != 122:
        raise ValueError("Windows rejected package family identity")
    buffer = ctypes.create_unicode_buffer(length.value)
    if query(ctypes.byref(package), ctypes.byref(length), buffer) != 0:
        raise ValueError("Could not derive package family identity")
    return buffer.value


def package_version(version: str) -> str:
    if not re.fullmatch(r"[1-9][0-9]*\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)", version):
        raise ValueError("MSIX requires a stable major.minor.patch with major > 0")
    if any(int(part) > 65535 for part in version.split(".")):
        raise ValueError("MSIX version component exceeds 65535")
    return version + ".0"


def require_store_version(version: str, *, test_only: bool = False) -> None:
    package_version(version)
    if not test_only and version != STORE_RELEASE_VERSION:
        raise ValueError(
            f"Real Store candidates require release version {STORE_RELEASE_VERSION}"
        )


def build(identity: dict[str, str], *, test_only: bool) -> Path:
    if sys.platform != "win32":
        raise ValueError("Build MSIX candidates on Windows")
    identity = validate_identity(identity, test_only=test_only)
    if not test_only:
        registered = validate_identity(
            json.loads((ROOT / "packaging/msix/store-identity.json").read_text("utf-8"))
        )
        if identity != registered:
            raise ValueError("Store identity differs from reviewed configuration")
        if family_name(identity) != identity["package_family_name"]:
            raise ValueError("Windows-derived PFN differs from Partner Center")
    baseline = json.loads(
        (ROOT / "build/windows/payload-manifest.json").read_text("utf-8")
    )
    state = source_state(ROOT)
    if state["tracked_changes"] or state["untracked_build_inputs"]:
        raise ValueError("MSIX candidates require committed sources and build inputs")
    if any(baseline["build"].get(key) != value for key, value in state.items()):
        raise ValueError("Standalone build does not match the current clean sources")
    version = tomllib.loads((ROOT / "pyproject.toml").read_text("utf-8"))["project"][
        "version"
    ]
    require_store_version(version, test_only=test_only)
    if baseline["build"]["version"] != version:
        raise ValueError("Standalone build version differs from package metadata")
    if baseline["build"]["architecture"] != "x64":
        raise ValueError("MSIX requires the verified x64 build")
    python_license = ROOT / "build/windows/licenses/Python-PSF-LICENSE.txt"
    if sha256(python_license) != baseline["build"]["python_license_sha256"]:
        raise ValueError("Python license differs from the successful build")
    payload = ROOT / "build/windows/Enigma.dist"
    verify_payload(payload, baseline["files_sha256"])
    executable = verify_tools(ROOT)
    folder = ROOT / "dist/msix"
    folder.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".candidate-", dir=folder) as temporary:
        work = Path(temporary)
        staging = work / "payload"
        stage(payload, staging, package_version(version), identity=identity)
        for name, digest in baseline["files_sha256"].items():
            if sha256(staging / name) != digest:
                raise ValueError(
                    "Staged runtime differs from successful build inventory"
                )
        staged_inventory = {
            path.relative_to(staging).as_posix(): sha256(path)
            for path in staging.rglob("*")
            if path.is_file()
        }
        output = work / "artifacts"
        output.mkdir()
        label = "TEST-ONLY-" if test_only else ""
        package = output / f"Enigma-M4-{label}{package_version(version)}-x64.msix"
        subprocess.run(
            [
                str(executable),
                "pack",
                "/d",
                str(staging),
                "/p",
                str(package),
                "/h",
                "SHA256",
            ],
            check=True,
            shell=False,
        )
        # Validate the archive against the staged inventory before publishing it.
        with zipfile.ZipFile(package) as archive:
            for name, digest in staged_inventory.items():
                if hashlib.sha256(archive.read(name)).hexdigest() != digest:
                    raise ValueError("Packed content differs from staged inventory")
        if source_state(ROOT) != state:
            raise ValueError("Sources changed during MSIX build")
        verify_payload(payload, baseline["files_sha256"])
        shutil.copyfile(staging / "AppxManifest.xml", output / "AppxManifest.xml")
        (output / "payload-manifest.json").write_text(
            json.dumps({**baseline, "staged_files_sha256": staged_inventory}, indent=2)
            + "\n",
            encoding="utf-8",
        )
        provenance = {
            "candidate_only": True,
            "test_identity": test_only,
            "signed": False,
            "identity": identity,
            "build": baseline["build"],
            "sdk": {
                "version": SDK_VERSION,
                "archive_sha256": SDK_HASH,
                "makeappx_sha256": sha256(executable),
            },
            "files_sha256": {path.name: sha256(path) for path in output.iterdir()},
        }
        (output / "provenance.json").write_text(
            json.dumps(provenance, indent=2) + "\n", encoding="utf-8"
        )
        (output / "SHA256SUMS.txt").write_text(
            "".join(
                f"{sha256(path)}  {path.name}\n" for path in sorted(output.iterdir())
            ),
            encoding="utf-8",
        )
        destination = folder / work.name.removeprefix(".")
        output.rename(destination)
    return destination


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--identity", type=Path)
    mode.add_argument("--test-identity", action="store_true")
    args = parser.parse_args()
    try:
        identity = (
            TEST_IDENTITY
            if args.test_identity
            else json.loads(args.identity.read_text("utf-8"))
        )
        print(build(identity, test_only=args.test_identity))
    except (ValueError, KeyError, OSError, subprocess.CalledProcessError) as error:
        print(f"MSIX candidate failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
