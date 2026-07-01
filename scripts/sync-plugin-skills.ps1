param(
  [string]$Source = "skills",
  [string]$PluginSkills = "plugins/research-stable/skills",
  [string]$OpenCodeSkills = ".opencode/skills"
)

$ErrorActionPreference = "Stop"

$root = (Resolve-Path ".").Path
$sourcePath = Join-Path $root $Source
$targetPath = Join-Path $root $PluginSkills
$expectedTargetRoot = Join-Path $root "plugins/research-stable/skills"
$openCodePath = Join-Path $root $OpenCodeSkills
$expectedOpenCodeRoot = Join-Path $root ".opencode/skills"

if (-not (Test-Path -LiteralPath $sourcePath)) {
  throw "Source skills directory not found: $sourcePath"
}

if (-not (Test-Path -LiteralPath $targetPath)) {
  New-Item -ItemType Directory -Force -Path $targetPath | Out-Null
}

$resolvedTarget = (Resolve-Path -LiteralPath $targetPath).Path
$resolvedExpected = (Resolve-Path -LiteralPath $expectedTargetRoot).Path

if ($resolvedTarget -ne $resolvedExpected) {
  throw "Refusing to clear unexpected target: $resolvedTarget"
}

Get-ChildItem -LiteralPath $targetPath -Force | Remove-Item -Recurse -Force
Copy-Item -Path (Join-Path $sourcePath "*") -Destination $targetPath -Recurse -Force

Write-Output "Synced $sourcePath -> $targetPath"

if (-not (Test-Path -LiteralPath $openCodePath)) {
  New-Item -ItemType Directory -Force -Path $openCodePath | Out-Null
}

$resolvedOpenCode = (Resolve-Path -LiteralPath $openCodePath).Path
$resolvedExpectedOpenCode = (Resolve-Path -LiteralPath $expectedOpenCodeRoot).Path

if ($resolvedOpenCode -ne $resolvedExpectedOpenCode) {
  throw "Refusing to clear unexpected OpenCode target: $resolvedOpenCode"
}

Get-ChildItem -LiteralPath $openCodePath -Force | Remove-Item -Recurse -Force
Copy-Item -Path (Join-Path $sourcePath "*") -Destination $openCodePath -Recurse -Force

Write-Output "Synced $sourcePath -> $openCodePath"
