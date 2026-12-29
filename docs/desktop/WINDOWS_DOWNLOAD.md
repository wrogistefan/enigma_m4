# Download Enigma M4 for Windows

Distribution status (2026-12-29): the last verified published EXE is **1.1.2**.
Partner Center reports **1.2.0 MSIX** availability (owner screenshot, 2026-12-29);
[the public listing](https://apps.microsoft.com/detail/9MVBNPBJD0LR) was verified.
Store-delivered installation checks remain pending. These are separate channels.
See the [1.2.0 release checklist](review/RELEASE_1_2_0.md).

## Requirements

- Windows 11, 64-bit. The installer will not run on the Windows 10 desktop
  operating system.
- No Python installation or internet connection is required after download.

## Download and verify

1. Open the [verified EXE 1.1.2 release](https://github.com/wrogistefan/enigma_m4/releases/tag/v1.1.2). Download the installer from its release assets.
2. Download `Enigma-M4-Setup-<version>-x64.exe` and its matching `.sha256`
   file from that release.
3. In PowerShell, calculate the installer hash:

   ```powershell
   Get-FileHash .\Enigma-M4-Setup-1.1.2-x64.exe -Algorithm SHA256
   ```

4. Compare the `Hash` value with the SHA-256 value in the matching `.sha256`
   release asset. Do not install the file if the values differ.

The release also includes `provenance.json`, which records the version, source
commit, build tool versions, file size, and SHA-256 checksum. Download assets
only from the official repository above.

## Install, update, and uninstall

Run the verified installer and follow its prompts. It installs per-user and
does not require administrator rights. You can optionally create a desktop
shortcut. Launch the app from the Start Menu or desktop shortcut. To update,
download and run the installer attached to a newer release. To remove the app,
use **Settings > Apps > Installed apps > Enigma M4 > Uninstall** or the Enigma
M4 uninstall shortcut in the Start Menu.

## Windows warning and unsigned status

The installer is not code-signed. Windows may show an unknown-publisher or
SmartScreen warning, and managed devices may block unsigned applications.
The SHA-256 checksum helps detect a damaged or substituted download, but it
does not certify that the software is safe. Do not proceed if you are unsure
about the source or do not accept the unsigned status.

## Using the app

The desktop app works offline. It includes English, Polish, German, Italian,
and Japanese; it selects the best supported match for the Windows display
language by default. Use the **Language** selector at the top of the app to
choose another language, or select **System default** to follow Windows again.
Only the language preference is saved; the app does not save message text.

The app supports Enigma M3 and M4. See the [user manual](../USER_MANUAL.md) for
machine settings and processing messages. The following source screenshots
illustrate the 1.2.0 interface, including its About/license links; the 1.1.2
download does not contain those additions. [Screenshot provenance](../screenshots/README.md).

![Enigma desktop application showing an M3 message processed in the light theme](../screenshots/enigma-desktop-m3-light.png)

![Enigma desktop application showing M4 configuration and processed output in the dark theme](../screenshots/enigma-desktop-m4-dark.png)

This is an educational historical simulator, not modern encryption software;
do not use it to protect confidential information.
This direct-download release is not a Microsoft Store publication.

## Help

For installation or application problems, [open an issue in the project
repository](https://github.com/wrogistefan/enigma_m4/issues/new/choose). Include
the app version and Windows version, but do not post message text or other
private data.
