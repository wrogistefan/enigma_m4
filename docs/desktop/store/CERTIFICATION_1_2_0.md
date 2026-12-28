# Enigma M4 1.2.0: certification and privacy preparation

Status: candidate b333f49 built and owner-tested; not submitted. See the
[owner acceptance and WACK disposition](../review/OWNER_ACCEPTANCE_B333F49.md).

## Candidate record

| Field | Final value |
| --- | --- |
| Identity Name | `ukaszPerek.EnigmaM4` |
| Publisher | `CN=46A76D20-AF16-4283-924D-62068ED183AF` |
| Target package version | `1.2.0.0` |
| Architecture / minimum | x64 / Windows 11 build 22000 |
| Source commit/tag | `b333f497846e5439dfccbee48ecd105d5b91e6af`; no release tag |
| Unsigned Store MSIX SHA-256 | `ada14adfc746f687458939e111dda3140230bb01cc5a625450e33322ac254d84` |
| Installed synthetic acceptance | CI run 52331812698 and native manual acceptance confirmed |
| WACK result and dispositions | WARNING; zero required failures; DPI warning accepted by owner; optional blocked-executable finding disclosed |

## Reviewer notes draft

Enigma M4 is an offline educational Windows desktop simulator of the historical
Enigma M3 and M4 machines. No login, subscription or external test credentials
are needed. Launch Enigma M4 from Start, choose M3 or M4, retain the default
settings and enter synthetic sample text such as AAAAA. Select Process and
inspect the result and final rotor positions. Each independent operation starts
from the selected initial settings. Copy, clear, reset, grouping and the optional
stepping trace can be checked in the same window. Five interface languages and
light/dark appearances are available.

The runFullTrust capability is required by the existing Python/Qt Win32 desktop
runtime. The application runs as the normal user without administrator elevation.
It is not an AppContainer sandbox. No service, startup task, camera or network
capability is declared in the package manifest. Simulator processing is local.
This historical simulator is not intended for modern data protection.

For candidate b333f49, WACK 10.0.26100.9457 reports an overall WARNING: zero
required failures, one required DPI warning and one optional blocked-executable
failure. The embedded executable declares PerMonitorV2; the owner accepts the DPI
warning after real-device testing without observed DPI issues. Static process API
and executable-name references occur in the bundled Python/Qt runtime and original
corresponding-source archives. These findings remain disclosed for certification
review; they do not establish simulator-triggered command execution. Original
reports are retained for these exact bytes. This is not a clean WACK PASS.

Do not attach an earlier candidate's WACK XML as evidence for a new package.
Store-delivered installation needs its own acceptance result.

## Technical facts for the privacy page

Source inspected: `src/enigma/desktop/app.py`, `launcher.py`, `resources.py` and
the MSIX manifest. These notes are technical input for a public policy, not a
published privacy policy or a claim that Microsoft has accepted the submission.

- Simulator text is processed locally. The inspected desktop code does not
  automatically save input, output or stepping trace to disk or send it to a
  server. Do not introduce analytics or message persistence during packaging.
- The saved application preference currently observed in source is the selected
  language (`preferences/language`, QSettings). Appearance selection is not
  persisted by this implementation; do not promise theme retention.
- Copy places output on the Windows clipboard when the user selects that
  action. Clipboard history, synchronization and access by other programs are
  governed by Windows and user settings; the app does not control them.
- The inspected desktop code has no account registration, advertising or
  telemetry endpoint. Avoid extending this statement to Windows, Microsoft
  Store, external support websites or future versions.
- MSIX reset/uninstall may remove package-private preferences. Confirm actual
  installed behavior; do not make a blanket retention promise.
- If a user voluntarily files a public GitHub issue, the issue is handled by
  that external service. Ask for synthetic reproductions rather than real
  message content or personal information.

Before submission, publish a discoverable privacy page in EN/PL/DE/IT/JA and
verify its exact public URLs. This branch does not add or deploy those pages.
No support email address or unpublished URL is invented here.

Privacy pages were merged in [PR #78](https://github.com/wrogistefan/enigma_m4/pull/78)
and published by the existing
[Website workflow](https://github.com/wrogistefan/enigma_m4/actions/runs/52309819903)
from commit `655bfcc3dff68c23a60db7ad4c22dcfe1361fc88` on 2026-12-28.
Live HTTP checks confirmed all five pages, locale/canonical metadata, reciprocal
language alternates, sitemap entries and the production robots sitemap URL.

| Listing language | Verified privacy URL |
| --- | --- |
| English | https://enigma.edu.pl/privacy/ |
| Polish | https://enigma.edu.pl/pl/privacy/ |
| German | https://enigma.edu.pl/de/privacy/ |
| Italian | https://enigma.edu.pl/it/privacy/ |
| Japanese | https://enigma.edu.pl/ja/privacy/ |

Local Edge review checked all five at a 390px viewport without horizontal
overflow, with Polish/Japanese text and footer screenshots visually inspected.
This verifies the policy website, not final installed-app accessibility.
Support uses the existing public
`https://github.com/wrogistefan/enigma_m4/issues` tracker with synthetic examples.

## Runtime-license acceptance before submission

The runtime work is reviewed separately in
[PR #77](https://github.com/wrogistefan/enigma_m4/pull/77). For the candidate:

- Confirm the exact installed candidate exposes the translated **Licenses and
  sources** action in every supported language and both appearances, including
  narrow windows and keyboard use.
- Confirm the action displays original notices inside the app. About shows
  author and application/runtime versions. The corresponding Qt/PySide/QtSvg
  source archives and `BUILD-INFO.json` remain included locally; reading the
  distributed materials requires no Internet connection or developer signing key.
- Compare the installed file inventory and source archive hashes with the
  candidate provenance. Record the runtime version and actual retained Qt
  modules; the planned module exclusions are not evidence of binary contents.
- Retain the native acceptance and WACK reports for these exact package bytes.
  Source screenshots and previous 1.1.2 rehearsals remain separate evidence.

License notices, source delivery and technical replacement instructions are
release inputs, not a legal opinion or a claim that Microsoft has certified the
package. Preserve the final review findings and resolve them before upload.

## Existing local artwork inventory

The ignored `local-store-assets` directory contains four 1600×1000 screenshot
files for each of EN/PL/DE/IT/JA, plus logo/poster assets. Dimensions were checked
locally on 2026-12-20. The files have not been copied to GitHub by this work.
Their existence and dimensions do not establish final-version provenance,
translation quality, current Store acceptance or visual review. Inspect them
and compare with the exact installed 1.2.0 candidate before selecting uploads.

The current local handoff under `dist/store-release-1.2.0-b333f49/listing/assets`
contains a selected 1.2.0 set: one visually inspected 1600x1000 screenshot for
each of EN/PL/DE/IT/JA and localized existing-brand box/poster art. These UI
captures use the matching candidate source with Windows Qt/PySide6 6.12.1,
isolated settings and synthetic text; they are not installed-MSIX captures.
The asset manifest records per-file dimensions, sizes and hashes. No old
Advanced-settings screen is selected. Owner comparison with the accepted
installed UI and final portal review remain pending. Assets remain local and
are not added to GitHub by this documentation change.
