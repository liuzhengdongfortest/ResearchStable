param(
  [Parameter(Mandatory = $true)]
  [ValidateSet("Install", "Upgrade", "Uninstall")]
  [string]$Action,

  [ValidateSet("Project", "Global")]
  [string]$Scope = "Project",

  [string]$Source = "skills",

  [switch]$Force,

  [switch]$WhatIf
)

$ErrorActionPreference = "Stop"

function Resolve-ExistingOrParent {
  param([string]$Path)

  if (Test-Path -LiteralPath $Path) {
    return (Resolve-Path -LiteralPath $Path).Path
  }

  $parent = Split-Path -Parent $Path
  if (-not (Test-Path -LiteralPath $parent)) {
    New-Item -ItemType Directory -Force -Path $parent | Out-Null
  }
  return (Resolve-Path -LiteralPath $parent).Path
}

function Confirm-Action {
  param(
    [string]$Message,
    [string]$Expected
  )

  if ($Force) {
    return
  }

  $answer = Read-Host "$Message Type '$Expected' to continue"
  if ($answer -ne $Expected) {
    throw "Cancelled."
  }
}

$root = (Resolve-Path ".").Path
$sourcePath = Join-Path $root $Source

if (-not (Test-Path -LiteralPath $sourcePath)) {
  throw "Source skills directory not found: $sourcePath"
}

$skillNames = Get-ChildItem -LiteralPath $sourcePath -Directory |
  Where-Object { Test-Path -LiteralPath (Join-Path $_.FullName "SKILL.md") } |
  Select-Object -ExpandProperty Name

if (-not $skillNames -or $skillNames.Count -eq 0) {
  throw "No skills found under $sourcePath"
}

if ($Scope -eq "Project") {
  $targetRoot = Join-Path $root ".opencode/skills"
  $expectedRoot = Join-Path $root ".opencode/skills"
} else {
  $targetRoot = Join-Path $HOME ".config/opencode/skills"
  $expectedRoot = Join-Path $HOME ".config/opencode/skills"
}

$resolvedParent = Resolve-ExistingOrParent $targetRoot
if (-not (Test-Path -LiteralPath $targetRoot)) {
  New-Item -ItemType Directory -Force -Path $targetRoot | Out-Null
}

$resolvedTarget = (Resolve-Path -LiteralPath $targetRoot).Path
$resolvedExpected = (Resolve-Path -LiteralPath $expectedRoot).Path

if ($resolvedTarget -ne $resolvedExpected) {
  throw "Refusing to operate on unexpected target: $resolvedTarget"
}

$manifestPath = Join-Path $targetRoot ".research-stable-installed.json"

if ($Action -eq "Uninstall") {
  $installedNames = @()
  if (Test-Path -LiteralPath $manifestPath) {
    $manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
    $installedNames = @($manifest.skills)
  } else {
    $installedNames = @($skillNames)
  }

  Confirm-Action "This will remove ResearchStable OpenCode skills from $targetRoot." "uninstall research-stable"

  foreach ($name in $installedNames) {
    $skillPath = Join-Path $targetRoot $name
    if (Test-Path -LiteralPath $skillPath) {
      $resolvedSkillPath = (Resolve-Path -LiteralPath $skillPath).Path
      if (-not $resolvedSkillPath.StartsWith($resolvedTarget)) {
        throw "Refusing to remove unexpected path: $resolvedSkillPath"
      }
      if ($WhatIf) {
        Write-Output "Would remove $resolvedSkillPath"
      } else {
        Remove-Item -LiteralPath $resolvedSkillPath -Recurse -Force
        Write-Output "Removed $resolvedSkillPath"
      }
    }
  }

  if (Test-Path -LiteralPath $manifestPath) {
    if ($WhatIf) {
      Write-Output "Would remove $manifestPath"
    } else {
      Remove-Item -LiteralPath $manifestPath -Force
      Write-Output "Removed $manifestPath"
    }
  }

  return
}

if ($Action -eq "Upgrade") {
  Confirm-Action "This will overwrite existing ResearchStable OpenCode skills in $targetRoot." "upgrade research-stable"
}

foreach ($name in $skillNames) {
  $from = Join-Path $sourcePath $name
  $to = Join-Path $targetRoot $name

  if (Test-Path -LiteralPath $to) {
    $resolvedSkillPath = (Resolve-Path -LiteralPath $to).Path
    if (-not $resolvedSkillPath.StartsWith($resolvedTarget)) {
      throw "Refusing to overwrite unexpected path: $resolvedSkillPath"
    }
    if ($WhatIf) {
      Write-Output "Would remove $resolvedSkillPath"
    } else {
      Remove-Item -LiteralPath $resolvedSkillPath -Recurse -Force
    }
  }

  if ($WhatIf) {
    Write-Output "Would copy $from -> $to"
  } else {
    Copy-Item -LiteralPath $from -Destination $to -Recurse -Force
    Write-Output "Installed $name -> $to"
  }
}

$manifest = [ordered]@{
  name = "research-stable"
  scope = $Scope.ToLowerInvariant()
  installed_at = (Get-Date).ToUniversalTime().ToString("o")
  source = $sourcePath
  skills = @($skillNames)
}

if ($WhatIf) {
  Write-Output "Would write $manifestPath"
} else {
  $manifest | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $manifestPath -Encoding UTF8
  Write-Output "Wrote $manifestPath"
}
