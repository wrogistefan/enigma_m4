# Enigma M4: acceptance on a separate Windows machine

This bundle is for testing, not Store publication. Use a disposable Windows 11
x64 account or VM. Record whether Python, Qt and developer tools were absent
before testing. Administrator access is needed for temporary certificate trust
and WACK; launch the GUI normally from Start without elevation.

## Bundle and trust

Verify the ZIP against its separately supplied SHA-256, then extract it while
preserving directories. The `store/` folder contains the unsigned real-identity
MSIX for the owner's manual Partner Center upload. Do not double-click it as a
sideload installer. `synthetic/` contains the separate **TEST ONLY** package;
never submit it to Store. The bundle includes the same checksum-pinned SDK
archive and PowerShell helpers as desktop-2fa, so Python is not needed here.

From an elevated Windows PowerShell in the extracted directory:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/bootstrap_msix_tools.ps1
powershell.exe -NoProfile -ExecutionPolicy Bypass -File Run-Acceptance.ps1 -ManualAcceptance
```

Stop on any error. The launcher pins the synthetic package's expected SHA-256.
It signs a separate test copy using a non-exportable synthetic key, temporarily
trusts the public certificate, installs only `EnigmaM4.Synthetic.MsixAcceptance`,
and checks installed file hashes. Launch **Enigma M4 TEST ONLY** from Start when
prompted. Its display name comes from the test manifest; application branding
remains Enigma. The script checks the process identity and lack of elevation.
It removes the synthetic package and recorded certificates in `finally`.
It never installs or removes the real Store/EXE product.

## Manual checks

- [ ] Record Windows edition/build, package version and supplied ZIP checksum.
- [ ] Normal Start launch succeeds; application icon and taskbar grouping work.
- [ ] Select EN/PL/DE/IT/JA and verify labels, selected values and actions fit.
- [ ] Check light/dark themes, narrow/wide windows and 100/125/150/200% scaling.
- [ ] Check keyboard navigation, focus and screen-reader control names.
- [ ] In each interface language, open **Licenses and sources** using the
  keyboard and read the application MIT license and Qt/third-party notices in
  the app's license viewer. Open **About** and verify author/application/runtime
  versions. Verify the included local source archives and
  `BUILD-INFO.json` are readable offline. Confirm the recorded build versions
  and archive hashes match the supplied provenance. This technical check does
  not replace redistribution review.
- [ ] Use only synthetic text such as `AAAAA`. Verify M3 and M4 processing;
  restart from the same settings before recovering the original text.
- [ ] Check copy, clear, reset, trace visibility and validation messages.
- [ ] Disconnect the network and confirm normal local operation.
- [ ] Close/reopen and record language/theme preference behavior.
- [ ] If the EXE channel is installed on the test host, record coexistence and
  preference visibility; do not uninstall or reset the existing EXE product.

Return to PowerShell and enter `ACCEPTED` only after completing the checklist.
Other input records incomplete manual acceptance. Preserve the generated report.
The helper does not establish update/interruption handling or clean-host status.
No automatic simulator-message persistence or data migration is introduced.

For WACK, install the same Microsoft Windows App Certification Kit used for d2fa
on the test host and add `-RunWack` to the launcher. Inspect the XML overall
result and required/optional findings; exit code zero alone is insufficient.
Warnings require review. WACK is not bundled by SDK BuildTools.

## Reports and interrupted cleanup

Return `build/msix-installed/<run>/installed-report.json`, any WACK XML, the
outer ZIP checksum and manual observations. Inspect reports before sharing
because Windows paths may identify the test account. Do not include real
messages, credentials or signing keys. The signed test package has a different
hash from the original unsigned package; both hashes are recorded separately.

After interruption, use only the generated recovery record for that test run:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/cleanup_msix_test.ps1 -RecoveryFile 'build/msix-installed/<run>/recovery.json' -DisposableHost
```

Cleanup is restricted to the fixed synthetic identity and matching recorded
certificate. Check the actual cleanup output; an earlier success report does
not itself establish that later cleanup completed. Keep prior accepted bundles
immutable. The real Store-signed package needs separate installation acceptance.
