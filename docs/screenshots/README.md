# Source UI screenshots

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
