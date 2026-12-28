# MSIX foundation review dispositions

PR: #74. Review: Kilo Code Review, completed on 2026-12-20.
Warnings were reviewed before integration despite the check reporting success.

| Finding | Disposition |
| --- | --- |
| Publisher DN rejected differently by staging/candidate entry points | Fixed with shared `validate_publisher`; spaces and additional RDNs are preserved and XML-escaped. Regression tests cover both entry points. |
| Store identity could package a rehearsal version | Fixed with a shared release-version gate for real-identity builds, called in workflow preflight and the builder. The current real Store target is 1.2.0; synthetic 1.1.2 rehearsals remain allowed. Artifact names include product version, identity mode, source SHA and attempt. |
| Numeric architecture constant ambiguous | Replaced the literal with `PROCESSOR_ARCHITECTURE_AMD64 = 9`. The value was correct for native PACKAGE_ID; changing it to 3 would mix native and other architecture enumerations. |
| Provenance/checksum coverage differs | Documented the intentional acyclic verification graph below; hash files cannot meaningfully authenticate themselves. |

The architecture disposition follows Microsoft's
[PACKAGE_ID documentation](https://learn.microsoft.com/en-us/windows/win32/api/appmodel/ns-appmodel-package_id)
and [native AMD64 constant](https://learn.microsoft.com/en-us/windows/win32/api/sysinfoapi/ns-sysinfoapi-system_info).
The PFN is derived from name and publisher; the native architecture field is
nevertheless populated explicitly with the correct x64 constant.

## Candidate verification graph

`provenance.json` hashes the package, copied XML manifest and payload inventory.
`SHA256SUMS.txt` additionally hashes `provenance.json`; it intentionally excludes
itself. Verify this complete checksum index when examining a candidate. Its
authenticity depends on the trusted CI artifact/source or the independently
verified outer handoff ZIP, not on hashes alone. The Python-free handoff hashes
both metadata files and includes an independently supplied outer ZIP checksum.
No embedded list is described as covering its own contents.

## Installed acceptance diagnostic warning (#75)

The installation `try/catch` starts after manifest parsing and identity
validation, so preflight failures cannot reach that catch with an uninitialized
manifest. Nevertheless, the helper now snapshots and validates `packageVersion`
before beginning installation and uses this scalar in both success/failure
reports. Diagnostics no longer dereference the XML object during exception
handling. This does not broaden certificate or package permissions.
