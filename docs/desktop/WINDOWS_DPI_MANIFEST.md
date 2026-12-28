# Windows executable DPI declaration

The owner acceptance of candidate `18241d3` returned an overall WACK
`WARNING`, including a required DPI-awareness warning. The executable's embedded
manifest had no DPI declaration. See [the acceptance evidence](review/OWNER_ACCEPTANCE_18241D3.md).

The desktop builder now updates the freshly compiled, unsigned executable
through the resource writer supplied by the existing pinned Nuitka 4.4.4.
It adds `dpiAware=true/pm` and `dpiAwareness=PerMonitorV2` to the existing
manifest, preserving its other elements. The builder requires `asInvoker`
and `uiAccess=false`, rejects conflicting declarations, and reads back and
verifies the resource before recording the payload inventory. This uses no
additional SDK tools and happens before packaging or signing.

Microsoft recommends manifest declarations for the default process DPI
awareness: [Setting the default DPI awareness for a process](https://learn.microsoft.com/en-us/windows/win32/hidpi/setting-the-default-dpi-awareness-for-a-process).

Portable tests verify the XML transformation, preservation of existing
settings, idempotence, and rejection of elevated or ambiguous manifests.
The Windows build exercises the actual resource writer and readback.
These checks do not replace fresh installed GUI checks at different scaling
settings or WACK against the rebuilt candidate. The earlier acceptance and
optional blocked-executable findings remain evidence for the earlier bytes;
they do not certify a replacement package.

The [rebuilt candidate acceptance](review/OWNER_ACCEPTANCE_B333F49.md) records
the repeated WACK warning and the owner's explicit decision to accept DPI as
non-blocking after real-device testing. Preserve the current payload; no further
DPI rebuild is planned. The actual WACK result remains WARNING.
