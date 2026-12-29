# Source UI screenshots

## Textual / PyPI 1.2.1

`enigma-textual-m3-dark.png` and `enigma-textual-m4-light.png` show actual
Textual widgets with synthetic HELLO WORLD input and checked ILBDA AMTAZ output.
The M4 view includes the per-key trace; M3 shows the basic message workflow.
Captured with Textual 8.2.8 and Python 3.13 on Windows. The source-version label
is read from pyproject.toml and supplied to the metadata lookup in the capture
process; no application behavior is changed. These are source/test-pilot views,
not evidence of an installed desktop package or native terminal accessibility.

Run `python -m scripts.capture_textual_screenshots` with the UI extra installed
and Python 3.11+. It exports the accompanying SVGs at 110 columns and 54/73 rows.
The PNGs were rendered by headless Chrome from those SVGs with a 1360px viewport,
the SVG viewBox height rounded up to a pixel, and device scale factor 1.
PyPI uses PNGs at release-tag-pinned HTTPS raw-file URLs; it does not serve relative
repository image paths. The separate [PyPI README](../PYPI_README.md) keeps the
Python/terminal introduction independent of GitHub's desktop presentation.

## Desktop / 1.2.0

Refreshed for the 1.2.0 documentation branch on 2026-12-29.

| Image | Content |
| --- | --- |
| `enigma-desktop-m3-light.png` | English M3, light theme, synthetic HELLO WORLD input |
| `enigma-desktop-m4-dark.png` | English M4, dark theme, synthetic HELLO WORLD input |
| `enigma-desktop-licenses.png` | In-app MIT license reader |

Generated from the source checkout using Python 3.13.11, Windows Qt/PySide6
6.10.1 and the offscreen Qt platform with Segoe UI. This documentation runtime
differs from the accepted MSIX's pinned Qt/PySide6 6.12.1. Images demonstrate
source UI behavior; they are neither installed-MSIX captures nor evidence of
Store certification or native accessibility acceptance. English source images
do not replace five-language Store listing assets.

Reproduce with Python 3.11+ and the existing desktop dependencies:

```powershell
python scripts/capture_readme_screenshots.py
```

The script isolates QSettings under `build/readme-capture-settings`, checks the
synthetic output and captures actual widgets. It does not read user preferences,
change application code, or touch the accepted Store handoff. The older terminal
SVG illustrations remain available for the manual; they are not new 1.2.0 GUI
captures. Application artwork and these project-owned screenshots follow the
repository's MIT license.
