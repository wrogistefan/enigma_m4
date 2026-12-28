"""Declare Windows per-monitor DPI through the existing Nuitka resource writer."""

from pathlib import Path
from xml.etree import ElementTree as ET

try:
    from scripts.manifest_xml import parse_manifest
except ModuleNotFoundError:
    from manifest_xml import parse_manifest

ASM = "urn:schemas-microsoft-com:asm.v3"
DPI_LEGACY = "http://schemas.microsoft.com/SMI/2005/WindowsSettings"
DPI_MODERN = "http://schemas.microsoft.com/SMI/2016/WindowsSettings"


def _single(parent: ET.Element, tag: str) -> ET.Element:
    nodes = parent.findall(tag)
    if len(nodes) > 1:
        raise ValueError("Ambiguous executable manifest setting")
    return nodes[0] if nodes else ET.SubElement(parent, tag)


def _require_normal_user(root: ET.Element) -> None:
    nodes = root.findall(
        f"{{{ASM}}}trustInfo/{{{ASM}}}security/"
        f"{{{ASM}}}requestedPrivileges/{{{ASM}}}requestedExecutionLevel"
    )
    if len(nodes) != 1 or nodes[0].attrib != {
        "level": "asInvoker",
        "uiAccess": "false",
    }:
        raise ValueError("The desktop executable must retain normal-user privileges")


def add_dpi_declarations(data: bytes) -> bytes:
    root = parse_manifest(data)
    _require_normal_user(root)
    application = _single(root, f"{{{ASM}}}application")
    settings = _single(application, f"{{{ASM}}}windowsSettings")
    for tag, value in (
        (f"{{{DPI_LEGACY}}}dpiAware", "true/pm"),
        (f"{{{DPI_MODERN}}}dpiAwareness", "PerMonitorV2"),
    ):
        node = _single(settings, tag)
        if node.text is not None and node.text.strip() != value:
            raise ValueError("Unexpected existing executable DPI declaration")
        node.text = value
    return ET.tostring(root, encoding="utf-8", xml_declaration=True)


def verify_dpi_declarations(data: bytes) -> None:
    root = parse_manifest(data)
    _require_normal_user(root)
    settings = root.findall(f"{{{ASM}}}application/{{{ASM}}}windowsSettings")
    if len(settings) != 1:
        raise ValueError("Missing or ambiguous executable Windows settings")
    for tag, expected in (
        (f"{{{DPI_LEGACY}}}dpiAware", "true/pm"),
        (f"{{{DPI_MODERN}}}dpiAwareness", "PerMonitorV2"),
    ):
        nodes = settings[0].findall(tag)
        if len(nodes) != 1 or nodes[0].text != expected:
            raise ValueError("Executable DPI declaration verification failed")


def apply_windows_dpi_manifest(executable: Path) -> None:
    """Update the fresh unsigned payload before inventory, packing or signing."""
    # These resource APIs are bound to the builder's exact Nuitka 4.4.4 pin.
    from nuitka.Tracing import general
    from nuitka.utils import WindowsResources as resources

    original = resources.getWindowsExecutableManifest(str(executable))
    if original is None:
        raise ValueError("The compiled executable has no manifest")
    data = resources.convertXmlToBytes(original.tree, indent=False)
    manifest = resources.WindowsExecutableManifest(add_dpi_declarations(data))
    manifest.addResourceToFile(str(executable), logger=general)
    updated = resources.getWindowsExecutableManifest(str(executable))
    if updated is None:
        raise ValueError("The updated executable manifest is missing")
    verify_dpi_declarations(resources.convertXmlToBytes(updated.tree, indent=False))
