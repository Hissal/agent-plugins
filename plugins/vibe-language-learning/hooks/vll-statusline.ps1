$ErrorActionPreference = 'SilentlyContinue'

$claudeDir = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $HOME '.claude' }
$flagPath = Join-Path $claudeDir '.vll-active'

if (-not (Test-Path -LiteralPath $flagPath)) { exit 0 }

$item = Get-Item -LiteralPath $flagPath -Force
if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { exit 0 }
if ($item.Length -gt 32) { exit 0 }

$flag = (Get-Content -LiteralPath $flagPath -Raw -TotalCount 32).Trim().ToLower()
if ($flag -ne 'on') { exit 0 }

$configDir = if ($env:XDG_CONFIG_HOME) {
  Join-Path $env:XDG_CONFIG_HOME 'vibe-language-learning'
} elseif ($env:APPDATA) {
  Join-Path $env:APPDATA 'vibe-language-learning'
} else {
  Join-Path $HOME '.config\vibe-language-learning'
}
$configPath = Join-Path $configDir 'config.json'
if (-not (Test-Path -LiteralPath $configPath)) { exit 0 }

try {
  $cfg = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
  $level = $cfg.level
  $lang = $cfg.targetLanguage
  Write-Host "`e[36m[VLL:$level`:$lang]`e[0m" -NoNewline
} catch {}
