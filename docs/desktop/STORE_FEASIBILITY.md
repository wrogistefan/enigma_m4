# Microsoft Store distribution feasibility

**Assessment date:** 2026-12-02  
**Scope:** D06, issue [#21](https://github.com/wrogistefan/enigma_m4/issues/21)

This is a distribution feasibility assessment, not legal advice or approval to
open a Store account, pay for signing, submit an app, or publish a release.

## Decision

**No-go for Store submission or an MSIX migration now. Reassess after D04/D05
are complete and the maintainer explicitly approves Store implementation.**

Microsoft currently accepts traditional MSI/EXE apps as well as MSIX. A Store
MSI/EXE submission could reuse the existing Inno Setup installer without
repackaging, so it is the lowest-effort route to prototype first. It still
requires a secure, versioned HTTPS download URL and the submitted installer
must remain unchanged at that URL. Microsoft tests for silent installation as
a standard user, a standalone/offline installer, and clean uninstall. Code
signing is strongly recommended. The Store does not automatically update
existing users of MSI/EXE apps; updates need a new Store submission, and
existing users only receive in-app updates if the installer/app supports them.

Microsoft recommends MSIX for packaged apps. Store MSIX submissions receive
Microsoft-hosted binaries and Microsoft signing, and MSIX supports clean
installation/uninstallation and automatic, differential updates. However, the
Enigma desktop app is currently a Nuitka-built PySide6/Qt application wrapped
in an Inno Setup installer. Microsoft documents MSIX packaging for desktop
apps, but that does not verify this particular Qt bundle, resource lookup,
settings persistence, installer migration, or update behavior. An MSIX
prototype and clean-machine test would be needed before choosing it.

The current installer is unsigned, and the project has not recorded the
required manual clean-Windows-11 validation. These are already explicit D04
gates. D05 also requires an approved signing decision and a release-ready
direct-download path. Starting Store submission now would bypass those gates
and create a second distribution/update path before the first one is proven.

## Route comparison

| Area | Direct installer download | Store MSI/EXE | Store MSIX |
|---|---|---|---|
| Current package | Existing Inno Setup `.exe`; validation artifact only | Can submit the existing installer without repackaging | Requires building and validating a new MSIX package |
| Hosting | Project-controlled release hosting | Developer supplies a secure HTTPS URL for a versioned, unchanged installer | Microsoft hosts the submitted package |
| Signing and trust | Current installer and executable are unsigned | Microsoft recommends signing the installer and embedded PE files; the publisher remains responsible | Microsoft signs Store-distributed MSIX packages |
| Install requirements | Current installer is per-user and does not require admin | Certification checks silent install as a standard user, offline/standalone install, Start Menu discoverability, and clean uninstall | Package identity and packaged-app behavior must be validated |
| Updates | User downloads and installs a newer release | Submit each update to the Store; existing users do not get automatic Store updates | Store-managed updates, including differential package updates |
| PySide6/Qt fit | Already covered by the current installer smoke test | Reuses the existing packaging path; still needs Store certification | Desktop apps can be packaged as MSIX, but this specific Nuitka/Qt bundle has not been tested |
| Main trade-off | Most control; project owns hosting, trust, and update communication | Lowest implementation effort for Store presence, but requires stable hosting and a separate update process | Best Store-managed install/update and signing experience, with the largest packaging and migration validation cost |

## Account, cost, and prerequisites

- Microsoft Learn currently states there are no Partner Center registration
  fees for either Individual or Company developer accounts. This is not a
  blanket statement that every future business or signing cost is free.
- Microsoft distinguishes Individual accounts for publishing unrelated to a
  business, trade, or profession from Company accounts for business-related
  distribution. Individual onboarding includes identity verification;
  Company onboarding requires business verification. The account type cannot
  be changed from Individual to Company later. The correct account type for
  this project has not been determined.
- The app is currently free and has no in-app commerce. Microsoft’s commerce
  revenue share is therefore not a current cost driver; reassess if the
  product's business model changes.
- Store MSI/EXE certification requires a secure HTTPS URL hosting the installer
  and expects a versioned, immutable binary. Confirm that the eventual release
  host and retention policy meet this requirement before submission.
- The current Inno Setup package is per-user, offline, versioned, and has an
  automated hosted-runner install/use/uninstall smoke test. That is useful
  evidence, but it does not replace Microsoft certification or the manual
  clean-Windows-11 test required by D04.
- Preserve the current Windows 11 x64 support floor unless a separate product
  decision changes it. Store availability must not be presented as broader OS
  support than the installer actually provides.
- Before any Store implementation, resolve D04 signing approval, retain clean
  Windows 11 validation evidence, finish D05's direct-download release
  documentation, and explicitly approve the Store route and account type.

## Recommended next step

Do not create a Store account, purchase signing, prepare a submission, or
change the current installer as part of this assessment. After the D04/D05
gates and explicit approval, create a separately scoped implementation issue.
Start by testing whether the existing Inno installer satisfies Store MSI/EXE
certification and update constraints. Only scope an MSIX prototype if
Store-managed signing, hosting, and updates justify validating migration and
PySide6/Qt behavior.

## Sources checked on 2026-12-02

Microsoft documentation can change; recheck all requirements immediately
before implementation or submission.

- [Get started with Microsoft Store](https://learn.microsoft.com/en-us/windows/apps/publish/get-started) — lists current supported routes and recommends MSIX; page updated 2026-10-07.
- [Open a Microsoft Store developer account](https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account) — account categories, onboarding, fees, and verification; page updated 2026-10-29.
- [MSI/EXE app certification process](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msi/app-certification-process) — HTTPS package URL, immutable/versioned binary, silent standard-user install, offline installer, uninstall, and signing guidance; page updated 2026-08-24.
- [Publish updates for MSI/EXE apps](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msi/publish-update-to-your-app-on-store) — Store submissions and existing-user update behavior; page updated 2026-08-24.
- [What is MSIX?](https://learn.microsoft.com/en-us/windows/msix/overview) — package identity, clean install/uninstall, differential updates, and packaging options; page updated 2026-10-12.
- [Package a desktop app as MSIX](https://learn.microsoft.com/en-us/windows/msix/desktop/desktop-to-uwp-packaging-dot-net) — desktop-app packaging workflow; page updated 2025-06-10.
- [Qt for Python deployment](https://doc.qt.io/qtforpython-6/deployment/index.html) and [Qt for Python & Nuitka](https://doc.qt.io/qtforpython-6/deployment/deployment-nuitka.html) — supported deployment approaches and Nuitka packaging.
- [Qt for Python licenses](https://doc.qt.io/qtforpython-6/licenses.html) — third-party license notices to account for when distributing the Qt for Python components used by an app.
- Project baseline: [Windows installer status and build/validation notes](./WINDOWS_INSTALLER.md) and [`packaging/windows/Enigma.iss`](../../packaging/windows/Enigma.iss).
