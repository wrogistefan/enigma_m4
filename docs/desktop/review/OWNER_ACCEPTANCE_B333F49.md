# Owner acceptance: candidate b333f49

Recorded on 2026-12-28. This record applies to the rebuilt About/license-viewer
and DPI-manifest candidate. Raw reports remain in the ignored owner acceptance
directory; no account screenshot or raw machine paths are committed.

## Artifact binding

- Source commit: `b333f497846e5439dfccbee48ecd105d5b91e6af`.
- Unsigned Store MSIX SHA-256:
  `ada14adfc746f687458939e111dda3140230bb01cc5a625450e33322ac254d84`.
- Acceptance ZIP SHA-256:
  `678438404bfc93c5666b032ee71ea9996765be870c7f760fe571dc9fd75a57ed`.
- Original unsigned synthetic MSIX SHA-256:
  `b5bbbbea948330d0022927155a19f5a5db1b8adcbc9c4bef016b710ae26830bf`.
  The report matches the synthetic package hash in the verified handoff.
- Signed test copy SHA-256:
  `5c0ce1e55980b800cef30c6840b61f7aa2c234662cf81126d967c75b0157e78d`.
- Installed-report JSON SHA-256:
  `2655af157b85bfb4bc775e9342c1399faeed12744c8581913cb1248058df1fdf`.
- WACK XML SHA-256:
  `9307046a05ffb1c2b5b715698302beec44c884ed1ffad53f11cea8444e08c07b`.

## Actual results

The owner identifies the same Windows version as the previous acceptance:
Windows 11 26H2 build 26300.10253. The report records `10.0.26300.0`; its XML
identifies Windows 11 Home. The revision is owner evidence, not inferred from
the JSON. The owner reports no DPI problems in real-device testing.

The installed report confirms version 1.2.0.0, installed file inventory, package
process identity, a GUI window without elevation, manual acceptance and uninstall.
`packaged_smoke=false` describes the manual path, not a failed automated smoke
test. The script does not independently establish a clean host or a complete
device/scaling/accessibility matrix; no new per-device inventory was supplied.

WACK 10.0.26100.9457 completed all 24 tests with exit code zero and overall
**WARNING**: zero required failures, one required warning, one optional failure.

### Required DPI warning: owner accepted

Test 92, DPIAwarenessValidation, still says it could not process Enigma.exe and
reports no DPI awareness. The rebuilt executable's embedded manifest was
independently read from the final MSIX and verified to declare `true/pm` and
`PerMonitorV2`, retaining `asInvoker` and `uiAccess=false`.

The owner explicitly accepts this warning as non-blocking for the manual Store
submission, citing real-device testing without observed DPI problems and the
same experience with desktop-2fa. No further DPI change or rebuild is requested.
Keep the current payload and original WACK result. This is an owner release
decision, not proof that WACK is defective, a clean WACK PASS or Microsoft
certification. Microsoft may still request clarification or changes.

### Optional blocked-executable finding: disclose

Test 88 flags process-launch API references in Qt/Python libraries, executable
name strings in runtime binaries, and matching strings in the required original
source archives. These static findings do not establish simulator-triggered
execution of the listed commands. They remain disclosed for certification review;
the owner's DPI decision is not recorded as a separate waiver of this finding.
Do not delete required legal/source materials or suppress the test.

## Remaining publication work

Use the existing candidate bytes; documentation changes do not require a new
build. Retain the raw reports locally. Review final listing screenshots and
reviewer notes before the owner's manual Partner Center submission. Certification,
public listing and Store-delivered installation remain unverified. No Store API
or automatic publication is introduced.
