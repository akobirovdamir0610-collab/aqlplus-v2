# Creates three minimal valid PDF files. Run from the project root.
$ErrorActionPreference = 'Stop'

function New-MinimalPdf([string]$Path, [string]$Title) {
    $stream = "BT /F1 18 Tf 56 780 Td ($Title) Tj ET"
    $objects = @(
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
        "<< /Length $($stream.Length) >>`nstream`n$stream`nendstream",
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'
    )
    $body = "%PDF-1.4`n"
    $offsets = @()
    for ($i = 0; $i -lt $objects.Count; $i++) {
        $offsets += $body.Length
        $body += "$($i + 1) 0 obj`n$($objects[$i])`nendobj`n"
    }
    $xref = $body.Length
    $body += "xref`n0 6`n0000000000 65535 f `n"
    foreach ($offset in $offsets) { $body += ('{0:D10} 00000 n ' -f $offset) + "`n" }
    $body += "trailer`n<< /Size 6 /Root 1 0 R >>`nstartxref`n$xref`n%%EOF`n"
    [System.IO.File]::WriteAllBytes($Path, [System.Text.Encoding]::ASCII.GetBytes($body))
}

$dir = Join-Path (Get-Location) 'src-tauri\resources'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
New-MinimalPdf (Join-Path $dir 'higher_math_intro.pdf') 'AqlPlus: Higher Mathematics and Discrete Structures'
New-MinimalPdf (Join-Path $dir 'microeconomics_basics.pdf') 'AqlPlus: Microeconomics and Finance Basics'
New-MinimalPdf (Join-Path $dir 'logic_methodology.pdf') 'AqlPlus: Formal Logic and Research Methodology'
Write-Host 'PDF created in src-tauri\resources'
