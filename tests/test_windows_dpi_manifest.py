"""DPI metadata must preserve the executable's ordinary-user privilege boundary."""

from xml.etree import ElementTree as ET

import pytest

from scripts.windows_dpi_manifest import (
    ASM,
    DPI_MODERN,
    add_dpi_declarations,
    verify_dpi_declarations,
)

MANIFEST = b"""<assembly xmlns="urn:schemas-microsoft-com:asm.v1" manifestVersion="1.0">
<assemblyIdentity name="Synthetic.App" version="1.2.0.0"/>
<application xmlns="urn:schemas-microsoft-com:asm.v3"><windowsSettings>
<longPathAware xmlns="http://schemas.microsoft.com/SMI/2016/WindowsSettings">true</longPathAware>
</windowsSettings></application>
<trustInfo xmlns="urn:schemas-microsoft-com:asm.v3"><security><requestedPrivileges>
<requestedExecutionLevel level="asInvoker" uiAccess="false"/>
</requestedPrivileges></security></trustInfo></assembly>"""


def test_dpi_update_preserves_identity_long_paths_and_privileges():
    updated = add_dpi_declarations(MANIFEST)
    verify_dpi_declarations(updated)
    assert add_dpi_declarations(updated) == updated
    root = ET.fromstring(updated)
    assert root.find("{urn:schemas-microsoft-com:asm.v1}assemblyIdentity").attrib == {
        "name": "Synthetic.App",
        "version": "1.2.0.0",
    }
    assert (
        root.find(
            f"{{{ASM}}}application/{{{ASM}}}windowsSettings/{{{DPI_MODERN}}}longPathAware"
        ).text
        == "true"
    )


@pytest.mark.parametrize(
    "before,after",
    [
        (b"asInvoker", b"requireAdministrator"),
        (b'uiAccess="false"', b'uiAccess="true"'),
    ],
)
def test_dpi_update_refuses_privilege_changes(before, after):
    with pytest.raises(ValueError, match="normal-user"):
        add_dpi_declarations(MANIFEST.replace(before, after))


def test_missing_dpi_declarations_do_not_pass_verification():
    with pytest.raises(ValueError, match="verification"):
        verify_dpi_declarations(MANIFEST)


def test_duplicate_or_conflicting_dpi_declarations_are_rejected():
    updated = add_dpi_declarations(MANIFEST)
    root = ET.fromstring(updated)
    settings = root.find(f"{{{ASM}}}application/{{{ASM}}}windowsSettings")
    ET.SubElement(settings, f"{{{DPI_MODERN}}}dpiAwareness").text = "unaware"
    with pytest.raises(ValueError, match="Ambiguous"):
        add_dpi_declarations(ET.tostring(root))
