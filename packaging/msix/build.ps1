param(
    [Parameter(Mandatory = $true, ParameterSetName = 'Store')][string]$IdentityFile,
    [Parameter(Mandatory = $true, ParameterSetName = 'Test')][switch]$TestIdentity
)
$ErrorActionPreference = 'Stop'
if (-not (Test-Path -LiteralPath 'pyproject.toml')) { throw 'Run from repository root.' }
& "$PSScriptRoot/../../scripts/bootstrap_msix_tools.ps1"
if ($TestIdentity) {
    python -m scripts.windows_msix --test-identity
} else {
    python -m scripts.windows_msix --identity $IdentityFile
}
if ($LASTEXITCODE -ne 0) { throw 'MSIX candidate build failed.' }
