# Enigma M4 1.2.0: manual Store submission handoff

Updated: 2026-12-29. Status: Partner Center reports the product currently available
in Microsoft Store (owner screenshot, 2026-12-29). The public listing returned
HTTP 200 and identifies Enigma M4 and the intended publisher; Store-delivered
installation remains unverified. Accepted candidate: b333f49.
The owner performs every Partner Center action manually, following the same
handoff model used for desktop-2fa. No Store API integration is planned.

Candidate `b333f49` has completed native owner acceptance. See the
[candidate evidence and DPI disposition](review/OWNER_ACCEPTANCE_B333F49.md).
WACK remains WARNING with zero required failures; the owner accepts the DPI
warning as non-blocking. The optional blocked-executable finding remains disclosed.
These candidate tests alone do not establish publication; the public listing
was verified separately on 2026-12-29 as recorded below.

## Files to deliver to the owner

- [x] Final unsigned `Enigma-M4-1.2.0.0-x64.msix`, using the actual Store identity.
- [x] SHA-256 and source/tool provenance identifying those exact bytes.
- [x] Separate Python-free synthetic acceptance ZIP and its checksum, adapted
  from d2fa; it is not uploaded to Partner Center.
- [x] Recorded native Windows acceptance and WACK results for the candidate,
  with warnings/failures explained. A successful process exit is not proof
  that WACK's XML report passes.
- [x] EN/PL/DE/IT/JA listing descriptions, features and release notes matching
  implemented functionality.
- [ ] Reviewed screenshots for each corresponding listing language, using
  synthetic input. Identify whether they came from the installed candidate.
- [x] Verified public support/privacy URLs and accurate data-handling text.
- [x] Reviewer notes explaining launch, offline educational use, lack of
  required credentials and the Python/Qt `runFullTrust` requirement.
- [ ] Dependency redistribution/license review and included notices.

The unsigned MSIX is the Store submission package. Microsoft signs the delivered
Store package. The synthetic package, SDK/test ZIP and EXE installer have separate
roles; do not upload them as this product's Store MSIX.

## Privacy and support URL preparation

The website includes complete desktop privacy pages at `/privacy/`,
`/pl/privacy/`, `/de/privacy/`, `/it/privacy/` and `/ja/privacy/`. The proposed
production URL is `https://enigma.edu.pl/privacy/`, with corresponding localized
paths. All five pages were published and checked on 2026-12-28 through
[Website run 52309819903](https://github.com/wrogistefan/enigma_m4/actions/runs/52309819903),
from merged commit `655bfcc3dff68c23a60db7ad4c22dcfe1361fc88`. HTTP 200,
locale/canonical metadata, all five language alternates, sitemap entries and the
production robots sitemap URL were verified live.

Support uses the existing public project issue tracker:
`https://github.com/wrogistefan/enigma_m4/issues`. No unverified support email
address is introduced. Users are told to provide synthetic reproductions only.

The disclosures follow the current desktop implementation: message processing
is local, only the explicit language preference is saved with `QSettings`, and
clipboard writes require the Copy action. Clearing the display is not described
as secure memory erasure. Windows/Store diagnostics, web hosting and voluntary
GitHub support are identified separately. Recheck these facts against the final
candidate if its data practices change.

Validation on 2026-12-28: Astro checked 58 files with zero diagnostics; formatting,
the 40-page static build, site/content checks and both worker tests passed.
The indexed `https://enigma.edu.pl` build also passed canonical, language,
sitemap and privacy-disclosure checks. These are build checks, not evidence
that the pages have been deployed. Subsequent publication was verified as
recorded above. Local Edge review confirmed all five at 390px without horizontal
overflow, with Polish/Japanese text and footer screenshots visually inspected.

## Owner actions in Partner Center

1. Open the existing **Enigma M4** product and compare package identity Name,
   Publisher and PublisherDisplayName with `packaging/msix/store-identity.json`.
2. Start the submission and upload the hash-verified final Store MSIX.
   Confirm that Partner Center recognizes version **1.2.0.0**, x64 and the
   intended product. Stop and retain the actual error if validation fails.
3. Complete the listing using the matching reviewed EN/PL/DE/IT/JA materials;
   select category, availability, markets, pricing and publication options.
   These commercial choices belong to the owner; do not infer them from d2fa.
4. Complete age ratings and policy declarations from Enigma's actual behavior.
   Add reviewer instructions and the restricted-capability explanation.
5. Review the submission summary, submit for certification and retain the
   submission identifier and result. Address Microsoft's actual findings.
6. Confirm publication after certification. The owner's latest portal screenshot
   selects automatic publication once certification passes; portal operations
   remain manual and no Store API is used.
   Confirm Store installation on the test host, including normal Start launch,
   version, languages, M3/M4 operation and uninstall behavior.
7. Supply the public listing URL and outcome so release records and all five
   website translations can be updated and checked after deployment.

Partner Center presentation may change; follow the current portal labels rather
than assuming this checklist names every screen. No API credentials, tenant
configuration or automated Store publishing workflow are needed.

## Result record

| Evidence | Actual value |
| --- | --- |
| Source commit/tag | Store source `b333f497846e5439dfccbee48ecd105d5b91e6af`; later Python/source tag `v1.2.0` points to `4ba8b6f` |
| Store MSIX filename/SHA-256 | `Enigma-M4-1.2.0.0-x64.msix` / `ada14adfc746f687458939e111dda3140230bb01cc5a625450e33322ac254d84` |
| Synthetic acceptance/report | Native manual acceptance confirmed; report hash in the linked candidate evidence |
| WACK result and dispositions | WARNING; zero required failures; DPI warning accepted by owner; optional static finding disclosed |
| Owner acceptance | Confirmed for synthetic 1.2.0.0 on Windows 11 26H2 build 26300.10253 per owner |
| Submission identifier/result | Owner's 2026-12-29 Partner Center screenshot reports current Microsoft Store availability; submission identifier and detailed certification report not supplied |
| Public listing URL | https://apps.microsoft.com/detail/9MVBNPBJD0LR; HTTP 200, product and publisher verified 2026-12-29; owner also supplied ms-windows-store://pdp/?productid=9MVBNPBJD0LR |
| Store-delivered version and installation result | Pending |

See the [release roadmap](MSIX_RELEASE_1_2_0.md) for build and compatibility gates.
