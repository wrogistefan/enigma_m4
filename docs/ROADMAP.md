# Enigma UI Roadmap

## Direction

Build a keyboard-first terminal UI with [Textual](https://textual.textualize.io/)
as the first interactive interface. This fits the Python-only project, supports
keyboard-driven workflows, and can be exercised with Textual's app testing tools.
It is a better first step than a web UI here: it avoids a separate frontend and
server while the core interaction model is still being established.

Keep the simulator core independent of Textual. Treat the UI as an adapter over
the existing machine components; importing the core must never require the UI
dependency. A web or desktop interface can be considered later if user needs
justify another frontend.

## Milestones

### 0. Core reliability — complete locally

- Validate rotor and reflector wiring, rotor positions, ring settings, and M3/M4
  rotor counts at construction time.
- Keep reference tests for canonical M3 behavior and published M4 message traffic.
- Make the manuals, API reference, and project claims match current behavior.

**Exit criteria:** unit tests, reference vectors, lint, formatting, and type checks
pass locally and in CI. CI tests Python 3.10-3.14 on Linux, Windows, and macOS,
enforces 100% source coverage, and separately checks lint, formatting, typing,
and built-wheel imports.

### 1. UI boundary and interaction design — complete

- Define a small configuration-to-machine factory so the UI does not duplicate
  rotor ordering, ring settings, or plugboard parsing.
- Specify M3/M4 setup fields, input normalization, and how the initial rotor
  positions are restored for a new encryption/decryption run.
- Textual is an optional extra; core install remains independent of the UI.

**Exit criteria:** configuration can be tested independently of widgets, and the
M3/M4 settings flow is documented.

### 2. Textual MVP — complete

- Add a launchable terminal app and an `enigma` command.
- Provide machine selection (M3/M4), rotor selection and order, reflector, ring
  settings, start positions, and plugboard configuration.
- Provide plaintext/ciphertext input, encrypt/decrypt actions, clear output, and
  visible current rotor positions.
- Preserve spaces and punctuation without stepping; process only A-Z as key
  presses and explain this behavior in the interface.
- Show actionable validation errors without terminating the app.

**Exit criteria:** an installed user can configure a machine and run a complete
message through the terminal; widget flows are covered by Textual Pilot tests,
and core reference vectors remain unchanged.

### 3. Usability and release — complete

- Add rotor-stepping visualization and grouped ciphertext as optional display
  features, without changing the default raw output.
- Validate narrow terminals, keyboard navigation, empty input, and invalid
  settings; document install, controls, and known limitations.
- Verify optional-extra installation and the built `enigma` entry point in a
  clean environment.

**Exit criteria:** documented setup works in a clean environment and the complete
test/lint/type-check workflow passes.

## Design constraints

- Keep M3/M4 mechanics in `enigma.core`; UI code must not implement cipher rules.
- Use a fresh machine initialized to the same settings for each independent
  message operation.
- Keep terminal formatting and Textual-specific types out of the public core API.
- This remains an educational historical simulator, not secure modern encryption.
