$targetDir = "C:\Users\Nita\.gemini\antigravity\scratch\joyjuniorschool_revamp\images"
if (!(Test-Path $targetDir)) {
    New-Item -ItemType Directory -Force -Path $targetDir
}

$imageList = @(
    "logo.webp",
    "main.webp",
    "favicon.ico",
    "joy(1).webp",
    "joy (2).webp",
    "joy (10).webp",
    "joy (12).webp",
    "joy (14).webp",
    "joy (15).webp",
    "joy (16).webp",
    "joy (17).webp",
    "joy (18).webp",
    "joy (19).webp",
    "joy (20).webp",
    "joy (21).webp",
    "joy (22).webp",
    "joy (23).webp",
    "joy (24).webp",
    "joy (25).webp",
    "joy (26).webp",
    "joy (28).webp",
    "joy (31).webp",
    "joy (33).webp",
    "joy (35).webp",
    "joy (36).webp",
    "joy (37).webp",
    "joy (38).webp",
    "joy (39).webp",
    "joy (40).webp",
    "joy (41).webp"
)

foreach ($item in $imageList) {
    $encoded = [System.Uri]::EscapeDataString($item).Replace("%28", "(").Replace("%29", ")")
    $url = "https://joyjuniorschool.com/images/" + $encoded
    $dest = Join-Path $targetDir $item
    try {
        Invoke-WebRequest -Uri $url -OutFile $dest -UserAgent "Mozilla/5.0" -ErrorAction Stop
        Write-Host "[OK] $item"
    } catch {
        Write-Host "[ERR] $item : $($_.Exception.Message)"
    }
}
