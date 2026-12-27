param(
  [Parameter(Mandatory = $true)]
  [ValidateSet(
    "enaya-app",
    "alameya-customer",
    "alameya-technician",
    "alameya-dashboard",
    "solarvision-ems",
    "pole-location",
    "furnitchi-customer",
    "furnitchi-admin",
    "enaya-home-care"
  )]
  [string]$Project,

  [ValidateSet("build", "patch", "minor", "major")]
  [string]$Bump = "build",

  [string]$ExactVersion = "",

  [switch]$CommitAndPush,

  [switch]$CreateTag
)

$map = @{
  "enaya-app"          = @{ Repo = "c:\projects\Alalameya\3enaya_hospital"; Pubspec = "mobile_app\pubspec.yaml" }
  "alameya-customer"   = @{ Repo = "c:\projects\Alalameya\alameya_mentainance\alameya_mentainance"; Pubspec = "pubspec.yaml" }
  "alameya-technician" = @{ Repo = "c:\projects\Alalameya\alameya_mentainance\alameya_technician"; Pubspec = "pubspec.yaml" }
  "alameya-dashboard"  = @{ Repo = "c:\projects\Alalameya\alameya_mentainance\alameya_dashboard"; Pubspec = "pubspec.yaml" }
  "solarvision-ems"    = @{ Repo = "c:\projects\Alalameya\solar_energy"; Pubspec = "smart_solar_dashboard\pubspec.yaml" }
  "pole-location"      = @{ Repo = "c:\projects\Alalameya\poll_location_app"; Pubspec = "pubspec.yaml" }
  "furnitchi-customer" = @{ Repo = "c:\projects\Alalameya\furnitchi\Ecommerce-App-With-Flutter-main\Ecommerce-App-With-Flutter-main"; Pubspec = "pubspec.yaml" }
  "furnitchi-admin"    = @{ Repo = "c:\projects\Alalameya\furnitchi\Ecommerce-App-With-Flutter-main\Furnitchi_Admin"; Pubspec = "pubspec.yaml" }
  "enaya-home-care"    = @{ Repo = "c:\projects\Alalameya\enaya_home_care\mobile_app"; Pubspec = "pubspec.yaml" }
}

$cfg = $map[$Project]
$pubspecPath = Join-Path $cfg.Repo $cfg.Pubspec
if (!(Test-Path $pubspecPath)) {
  throw "pubspec.yaml not found at $pubspecPath"
}

$raw = Get-Content $pubspecPath -Raw
if ($raw -notmatch '(?m)^version:\s*([0-9]+)\.([0-9]+)\.([0-9]+)(?:\+([0-9]+))?') {
  throw "Could not parse version line in $pubspecPath"
}

$maj = [int]$Matches[1]
$min = [int]$Matches[2]
$pat = [int]$Matches[3]
$bld = if ($Matches[4]) { [int]$Matches[4] } else { 0 }

if ($ExactVersion) {
  $newVer = $ExactVersion
} else {
  switch ($Bump) {
    "major" { $maj++; $min = 0; $pat = 0; $bld++ }
    "minor" { $min++; $pat = 0; $bld++ }
    "patch" { $pat++; $bld++ }
    "build" { $bld++ }
  }
  $newVer = "$maj.$min.$pat+$bld"
}

$updated = [regex]::Replace($raw, '(?m)^version:\s*[^\r\n]+', "version: $newVer", 1)
Set-Content -Path $pubspecPath -Value $updated -NoNewline -Encoding UTF8
Write-Output "Updated $Project ($pubspecPath) -> version: $newVer"

if ($CommitAndPush) {
  git -C $cfg.Repo add $cfg.Pubspec
  git -C $cfg.Repo commit -m "chore(release): bump $Project to v$newVer"
  if ($CreateTag) {
    $tagName = "v$($newVer.Split('+')[0])-b$($newVer.Split('+')[1])"
    git -C $cfg.Repo tag $tagName
    git -C $cfg.Repo push --follow-tags
  } else {
    git -C $cfg.Repo push
  }
  Write-Output "Pushed $Project release trigger to remote."
}
