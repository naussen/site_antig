param(
  [string]$ProjectDirectory = (Split-Path -Parent $PSScriptRoot),
  [string]$EnvironmentFile = (Join-Path $ProjectDirectory ".env.local"),
  [string]$OutputDirectory = (Join-Path (Split-Path -Parent $ProjectDirectory) "backups\pro-resumos"),
  [Parameter(Mandatory = $true)]
  [string]$OffsiteDirectory,
  [string]$RecoverySecretFile = (Join-Path $OutputDirectory ".secrets\recovery-passphrase.dpapi"),
  [string]$TaskName = "PRO Resumos - Backup Supabase",
  [string]$DailyAt = "03:30",
  [switch]$UseExistingSecret
)

$ErrorActionPreference = "Stop"
$firstPointer = [IntPtr]::Zero
$secondPointer = [IntPtr]::Zero

try {
  if (-not (Test-Path -LiteralPath $OffsiteDirectory -PathType Container)) {
    throw "Diretório off-site não encontrado: $OffsiteDirectory"
  }

  if ($UseExistingSecret) {
    if (-not (Test-Path -LiteralPath $RecoverySecretFile -PathType Leaf)) {
      throw "Segredo DPAPI existente não encontrado: $RecoverySecretFile"
    }
  } else {
    Write-Host "A frase deve ter pelo menos 20 caracteres e ser guardada fora deste computador."
    $first = Read-Host "Digite a frase de recuperação" -AsSecureString
    $second = Read-Host "Repita a frase de recuperação" -AsSecureString

    $firstPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($first)
    $secondPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($second)
    $firstText = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($firstPointer)
    $secondText = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($secondPointer)

    if ($firstText.Length -lt 20) {
      throw "A frase de recuperação deve ter pelo menos 20 caracteres."
    }
    if (-not [string]::Equals($firstText, $secondText, [StringComparison]::Ordinal)) {
      throw "As frases informadas não coincidem."
    }

    $secretDirectory = Split-Path -Parent $RecoverySecretFile
    New-Item -ItemType Directory -Path $secretDirectory -Force | Out-Null
    Add-Type -AssemblyName System.Security
    $plainBytes = [Text.Encoding]::UTF8.GetBytes($firstText)
    $protectedBytes = [Security.Cryptography.ProtectedData]::Protect(
      $plainBytes,
      $null,
      [Security.Cryptography.DataProtectionScope]::CurrentUser
    )
    [IO.File]::WriteAllBytes($RecoverySecretFile, $protectedBytes)
  }

  $identity = [Security.Principal.WindowsIdentity]::GetCurrent().Name
  $acl = [Security.AccessControl.FileSecurity]::new()
  $acl.SetAccessRuleProtection($true, $false)
  $rule = [Security.AccessControl.FileSystemAccessRule]::new(
    $identity,
    [Security.AccessControl.FileSystemRights]::FullControl,
    [Security.AccessControl.AccessControlType]::Allow
  )
  $acl.AddAccessRule($rule)
  $secretFile = [IO.FileInfo]::new($RecoverySecretFile)
  $secretFile.SetAccessControl($acl)

  $installer = Join-Path $ProjectDirectory "scripts\install-supabase-backup-task.ps1"
  & $installer `
    -ProjectDirectory $ProjectDirectory `
    -EnvironmentFile $EnvironmentFile `
    -OutputDirectory $OutputDirectory `
    -OffsiteDirectory $OffsiteDirectory `
    -RecoverySecretFile $RecoverySecretFile `
    -TaskName $TaskName `
    -DailyAt $DailyAt

  Write-Host "Configuração concluída. A frase não foi exibida nem salva em texto puro."
} finally {
  $firstText = $null
  $secondText = $null
  $first = $null
  $second = $null
  if ($null -ne $plainBytes) {
    [Array]::Clear($plainBytes, 0, $plainBytes.Length)
  }
  if ($null -ne $protectedBytes) {
    [Array]::Clear($protectedBytes, 0, $protectedBytes.Length)
  }
  if ($firstPointer -ne [IntPtr]::Zero) {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($firstPointer)
  }
  if ($secondPointer -ne [IntPtr]::Zero) {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($secondPointer)
  }
}
