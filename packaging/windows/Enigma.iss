#define AppName "Enigma M4"
#define AppVersion GetEnv("ENIGMA_APP_VERSION")
#define AppExeName "Enigma.exe"

#if AppVersion == ""
  #error "ENIGMA_APP_VERSION must be set by the build script"
#endif

[Setup]
AppId={{E073AB8F-E985-43F8-88B3-DA4D622D3AC3}
AppName={#AppName}
AppVersion={#AppVersion}
AppVerName={#AppName} {#AppVersion}
AppPublisher=Enigma M4
AppPublisherURL=https://github.com/wrogistefan/enigma_m4
DefaultDirName={autopf}\Enigma M4
DefaultGroupName=Enigma M4
MinVersion=10.0.20348
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64
ArchitecturesInstallIn64BitMode=x64
LicenseFile=..\..\LICENSE
InfoBeforeFile=THIRD_PARTY_NOTICES.txt
SetupIconFile=..\..\build\windows\enigma-m4.ico
UninstallDisplayIcon={app}\{#AppExeName}
OutputDir=..\..\build\installer
OutputBaseFilename=Enigma-M4-Setup-{#AppVersion}-x64
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
VersionInfoVersion={#AppVersion}.0
VersionInfoCompany=Enigma M4
VersionInfoDescription=Historical Enigma machine simulator
VersionInfoProductName={#AppName}
VersionInfoProductVersion={#AppVersion}.0

[Tasks]
Name: "desktopicon"; Description: "Create a desktop shortcut"; GroupDescription: "Additional shortcuts:"; Flags: unchecked

[Files]
Source: "..\..\build\windows\Enigma.dist\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "..\..\LICENSE"; DestDir: "{app}\licenses"; DestName: "Enigma-M4-MIT.txt"; Flags: ignoreversion
Source: "..\..\packaging\windows\licenses\LGPL-3.0-only.txt"; DestDir: "{app}\licenses"; Flags: ignoreversion
Source: "..\..\packaging\windows\THIRD_PARTY_NOTICES.txt"; DestDir: "{app}\licenses"; Flags: ignoreversion
Source: "..\..\build\windows\licenses\Python-PSF-LICENSE.txt"; DestDir: "{app}\licenses"; Flags: ignoreversion

[Icons]
Name: "{autoprograms}\Enigma M4"; Filename: "{app}\{#AppExeName}"
Name: "{autoprograms}\Enigma M4\Third-party notices"; Filename: "{app}\licenses\THIRD_PARTY_NOTICES.txt"
Name: "{autodesktop}\Enigma M4"; Filename: "{app}\{#AppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#AppExeName}"; Description: "Launch Enigma M4"; Flags: nowait postinstall skipifsilent
