# Repository collaboration requirements

## Language and scope

- Write repository documentation, code comments, development plans, commit/PR
  descriptions, and GitHub discussions in English.
- Preserve intentional product translations and localized learning content.
- Public website content must stay complete and current in EN/PL/DE/IT/JA.
  Update equivalent routes, navigation, release facts and metadata together;
  reduce publishing scope rather than silently fall back to English.
- Explain work to the owner in Polish when requested by their collaboration preferences.
- Follow `docs/enigma-strategy-review.md` and `docs/ROADMAP.md`; distinguish
  implemented, tested, published, planned, and conditional work.
- Prefer small changes. Preserve unrelated work and do not edit generated
  website output as the source of a fix.

## Enigma.edu.pl

Historical and educational content for Enigma.edu.pl must comply with
[the editorial policy](docs/enigma-editorial-policy.md).
Contributors and agents generating historical content, educational materials,
timelines, biographies, or article drafts must follow that document.
Every article must also include the localized SEO package, internal link
suggestions and sourced FAQ required by that policy and its article workflow.

## Compatibility and security

- Keep the simulator core independent of optional UI dependencies. UI adapters
  must not redefine cipher behavior.
- Preserve public API/CLI contracts, right-to-left rotor order, zero-based ring
  settings, and fresh initial state for independent message operations.
- Analyze compatibility and migration needs before changing data formats/interfaces.
- Cryptographic or data-protection changes require relevant regression tests
  and threat analysis. Passing tests alone do not establish security.
- Enigma is an educational historical simulator, not modern data protection.
- Use synthetic examples. Never expose user data, messages, credentials, or
  secrets in logs, test artifacts, URLs, analytics, or external tools.
- Do not persist simulator message text automatically. Keep test settings
  isolated from real user preferences.
- Before introducing remote execution, require a threat model, isolation,
  resource/egress/cost limits, cleanup, and operational ownership.

## Verification

- Run checks relevant to the change; report actual results and remaining limits.
- GUI changes need translated, narrow-window, theme, and scaling verification;
  offscreen geometry tests do not replace native accessibility review.
- Domain, hosting, and publication changes must follow the existing release
  and deployment documentation. Do not report a migration complete without
  checking the deployed result.
