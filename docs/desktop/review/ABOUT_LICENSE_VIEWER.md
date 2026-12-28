# In-app About and license viewer

Source implementation for the owner's post-acceptance revision request. The
previous candidate's results are recorded in [the owner report](OWNER_ACCEPTANCE_18241D3.md)
and do not certify new package bytes.

The footer exposes About and Licenses and sources. A translated modal dialog
shows author, application version from packaged BUILD-INFO (installed metadata
fallback for source use), runtime versions and original plain-text notices.
License text is read locally, selectable and read-only; markup is not executed
and no browser/Explorer/network action is performed. Original notices and source
archives remain in the distribution; the application MIT license is added to
the legal directory for EXE as well as MSIX.

The interface is complete in EN/PL/DE/IT/JA and follows the current appearance.
Keyboard navigation, Escape, wrapped text, a shrinkable document selector and
small-screen geometry are checked. Document reads are bounded and exclude source
archives and paths redirected outside the legal directory. No message/settings
format or simulator behavior is changed.

Verification: 449 local tests passed, with one symbolic-link test skipped on
this host. Ruff and mypy passed. Source captures were visually inspected in
Polish/dark and Japanese/light at 420x520. They use Qt 6.12.1 and the checkout's
candidate version for preview; they are not installed Store-candidate assets.

- [Polish About, dark](about-pl-dark-source.png)
- [Japanese licenses, light](licenses-ja-light-source.png)

Offscreen checks and captures do not establish native accessibility acceptance.
Fresh compiled/installed CI and owner GUI/WACK results are required for the
revised candidate. The earlier WACK DPI warning remains a separate build issue.
