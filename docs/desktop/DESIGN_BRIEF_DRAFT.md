# Desktop UX and visual design — draft for review

**Status:** D00 design package approved. D02 implements the PySide6 desktop MVP;
D03 adds persistent language selection, localized validation and accessibility
polish. D04 adds a Windows installer build and validation workflow. The first public
Windows EXE release is available as v1.1.0. The current GUI usability patch is
approved by the owner on 2026-12-08 and follows the existing EXE release process
as version 1.1.1; MSIX is deferred. The exact installer passed owner-reported
clean-machine and upgrade validation and was published on 2026-12-08.

## Approval boundary

Approved for the D00 design direction:

- Archival-laboratory visual direction: warm paper, ink, restrained brass and
  teal; educational, not militaristic.
- All machine settings are visible from startup, with labels above expanding
  fields. This supersedes the earlier progressive-disclosure decision following
  the platform strategy approval on 2026-12-08.
- Windows 11 as the initial target version for the proposed desktop release.
- Light/dark appearance should follow the Windows setting.
- Users may optionally override the system appearance with Light or Dark.
- The A+B wordmark and simplified rotor-window app icon are approved and
  integrated in both themes.

The general two-column hierarchy, comfortable minimum size of 880 x 600 DIP,
compact minimum size of 640 x 400 DIP (bounded by the available screen area),
one-column reflow below 1120 DIP, five supported languages, immediate language
changes, system appearance behavior, keyboard navigation and PySide6
architecture are approved.

## Product intent

Make the first successful Enigma operation understandable without asking a
new user to know rotor terminology. Keep the historical machine visible as an
educational object, while keeping its settings and operation honest and
inspectable.

The application reuses the existing engine and `MachineConfig`; the desktop
interface must not implement cipher behavior itself. `MachineConfig` starts a
fresh machine at its configured positions on each operation. The default M3
configuration is rotors III, II, I (right to left), reflector B, rings 0, and
start positions A. The existing M3 integration vector maps `AAAAA` to
`BDZGO`.

## D00 first-use flow

1. Detect the operating-system UI language and choose the closest supported
   language by language code, including regional variants.
2. Open the main screen with M3 selected and a short explanation of the
   machine. Do not require a setup wizard before trying a message.
3. Offer English, Polish, German, Italian and Japanese, plus “System default”
   so a user can undo a manual choice.
4. Let the user enter a message and process it with one **Process** action.
   Explain that Enigma uses the same operation for encryption and decryption;
   repeating a message requires the same settings and starting positions.
5. Reveal the rotor trace only when requested. Describe invalid settings in
   plain language and keep the error visible without obscuring the result.

The application appearance follows the Windows app-appearance setting by
default and updates when that setting changes. Users may optionally select
Light or Dark manually, and return to System at any time.

Unsupported system languages and missing catalog strings fall back to English.
Bundled translations let the application work offline.
Manual language changes apply immediately without restarting the application.

## Approved screen hierarchy direction

- **Application header:** theme-matched wordmark/icon, product name, M3/M4
  selector, language control and appearance selector (System, Light or Dark).
- **Machine setup:** plain-language names and short help. Keep machine model,
  moving rotors, reflector and start positions easy to find. Explain that
  settings are ordered right to left where that matters.
- **Complete configuration:** ring settings, plugboard, output grouping and the
  stepping-trace switch are always available. The Greek rotor selector and label
  appear only for M4; valid reflector choices follow the selected model. The
  trace result itself appears only when requested. There is no Advanced settings
  toggle. Action buttons use two columns so translated labels have enough room.
- **Message workspace:** input and processed output share the main visual
  focus. Keep **Process** as the only operation action. Provide clear/copy
  affordances as secondary actions.
- **Feedback:** show configuration errors beside the affected setting and
  successful processing without obscuring the result.

The mockups are visual state boards rather than fixed pixel specifications.
The desktop starts with a two-column hierarchy. Its comfortable size is
880 x 600 device-independent pixels (DIP), with a compact minimum of 640 x 400
DIP when the available screen area permits. Below 1120 DIP wide, settings move
above the message workspace; below 760 DIP, form labels wrap, action buttons
reflow and content may scroll vertically. The minimum size is bounded by the
available screen area so high-DPI displays with limited effective resolution
do not force the window off-screen.

## Approved D00 visual system

| Token | Approved design value | Purpose |
|---|---|---|
| Paper | `#F4F0E7` | Main background |
| Card | `#FFFCF5` | Raised content surfaces |
| Ink | `#202A2B` | Primary text |
| Muted ink | `#626D6C` | Secondary labels; darkened slightly in D03 to meet 4.5:1 contrast |
| Brass | `#A97935` | Focused decorative accent, not small text |
| Teal | `#28645F` | Primary action and selected state |
| Error | `#A43D32` | Validation state, paired with text/icon |

Use the platform UI font stack to avoid external font files and improve
Japanese glyph fallback. Favor generous spacing, clear labels and visible
keyboard focus. Exact typography and contrast validation in rendered widgets remain
implementation checks.

### Approved D00 dark-theme tokens

The user approved automatic light/dark appearance based on Windows, with an
optional manual Light/Dark override. These dark colors and corresponding D00
artwork are implemented in the D02 desktop MVP.

| Token | Approved design value | Purpose |
|---|---|---|
| Dark background | `#181C1B` | Main window |
| Dark surface | `#252D2B` | Cards and content panels |
| Dark raised surface | `#303A37` | Inputs and selected controls |
| Light text | `#F1EEE6` | Primary text |
| Muted light text | `#B8C0B9` | Secondary labels |
| Bright brass | `#D5A85F` | Decorative accent and focus |
| Bright teal | `#80C8BA` | Links and selected state |
| Dark-mode error | `#F3A092` | Validation text/icon |

## Artwork and provenance

Original editable SVG artwork combines recognizable Enigma-era hardware with
a cryptographic idea, without copied historical photographs, insignia or
third-party assets. The user selected concepts A and B (rotor/reflector signal
loop and historic machine front), plus a simplified small icon (machine
housing and three rotor windows). Light and dark assets in
[artwork/](./artwork/) and the dark UI mockup were approved for D00 and are
authorized for runtime use in D02 (#20). Use system fonts at runtime. Review
third-party dependencies and notices before shipping.

## Approved architecture direction

- Use PySide6 for the native desktop UI, consistent with the accepted roadmap
  direction. The D02 MVP now uses this architecture.
- Reuse `MachineConfig` and the existing engine through the framework-
  independent `process_message()` service (D01, #19) before D02 (#20) builds
  the desktop MVP.
- Keep desktop UI state, translation selection and rendering outside the
  cipher core.
- Bundle Qt translation catalogs rather than downloading them at runtime.
- Target Windows 11 as requested; validate Qt deployment/runtime compatibility
  and the exact Windows build floor during implementation planning.

D02 (#20) implements this approved direction. D04 packages the approved
desktop artwork and validates the Qt runtime in the Windows installer.

## Accessibility and localization review checklist

- Keyboard-only navigation and a visible focus indicator.
- Windows text scaling and high-DPI behavior.
- Contrast checked for all text and control states; errors are not color-only.
- Layout remains usable at narrow window sizes and with longer translations.
- OS language matching uses the language component, not an exact locale-only
  match; English is the fallback for unsupported locales and missing strings.
- Language override and return-to-system preference behavior are documented.
- All five language catalogs are included and load without network access.

Target WCAG 2.2 AA contrast for text and controls, keyboard-only navigation,
visible focus, screen-reader accessible names, and errors that are not conveyed
by color alone. Validate at Windows display scaling levels of 100%, 125%, 150%
and 200%. The minimum window size and reflow behavior are specified above.

## Mockup states

See [desktop-concept-draft.svg](./mockups/desktop-concept-draft.svg) for
first launch, M3 setup, M4 setup, validation feedback and processed output
states. [narrow-window-concept-draft.svg](./mockups/narrow-window-concept-draft.svg)
shows the approved one-column reflow at the minimum window size. The
[dark-mode mockup](./mockups/dark-mode-concept-draft.svg)
shows the approved dark appearance, M3 workspace, M4 controls and validation
feedback. The [logo concept sheet](./mockups/logo-concepts-draft.svg) and
[combined logo draft](./mockups/logo-combined-draft.svg) record the selected
A+B direction. Light and dark SVGs in [artwork/](./artwork/) are approved for
D00 and integrated into the D02 application.

## Existing behavior references

- [MachineConfig](../../src/enigma/config.py) validates M3/M4 settings and
  creates a fresh machine for each operation.
- [Textual UI](../../src/enigma/ui/app.py) shows current configuration labels
  and reciprocal-operation wording.
- [M3 reference-vector tests](../../tests/test_integration.py) verify the
  `AAAAA` → `BDZGO` vector.
- [Desktop roadmap](https://github.com/wrogistefan/enigma_m4/issues/15) and
  [D00 issue](https://github.com/wrogistefan/enigma_m4/issues/17) define the
  staged delivery and acceptance criteria.

## Future work

Installer design, Windows deployment validation and release packaging are
outside the D02 MVP and remain future roadmap work.
