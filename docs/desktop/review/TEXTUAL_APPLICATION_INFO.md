# Textual application information for 1.2.0

The terminal UI shows the installed `enigma-m4` distribution version and author
below the header. The information stays outside the scrolling workspace and
wraps in narrow terminals. Missing distribution metadata is reported as
`Development checkout`, rather than a hard-coded release number. An editable
installation reports its installed metadata version.

This focused change preserves the current English-only terminal interface,
keyboard commands, message processing and configuration contracts. No Qt import,
new dependency, preference persistence or data migration is introduced. It does
not rebuild or alter the accepted Store candidate `b333f49`; that payload uses
the separate desktop interface. Merge this change before creating the final
PyPI 1.2.0 release tag.

## Verification on Windows / Python 3.13.11

- 22 Textual tests passed, including six metadata/layout cases covering light
  and dark themes at 32, 80 and 120 columns, and the missing-metadata fallback.
- A local 1.2.0 wheel was built and installed with no dependencies into an
  isolated target directory. Its actual UI module and distribution metadata
  showed `Version: 1.2.0 · Author: Łukasz Perek` in Textual Pilot.
- Ruff lint/format, Mypy for the changed source module and whitespace checks
  passed.

Pilot geometry checks and a local SVG capture do not establish native terminal
accessibility or screen-reader acceptance. No package was published.
