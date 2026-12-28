# inammobilestudio.pk - Google Play store graphics
# Generates: store/play-feature-graphic-1024x500.png and store/play-icon-512.png
# Run: powershell -NoProfile -ExecutionPolicy Bypass -File store\make-store-assets.ps1
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$outDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$iconPath = Join-Path $root 'assets\icon-512.png'

function New-RoundedPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
    $p = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $r * 2
    $p.AddArc($x, $y, $d, $d, 180, 90)
    $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
    $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
    $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
    $p.CloseFigure()
    return $p
}

function New-Color([string]$hex, [int]$a = 255) {
    $c = [System.Drawing.ColorTranslator]::FromHtml($hex)
    return [System.Drawing.Color]::FromArgb($a, $c.R, $c.G, $c.B)
}

function Draw-Glow($g, [float]$cx, [float]$cy, [float]$radius, [string]$hex, [int]$maxA = 70) {
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddEllipse(($cx - $radius), ($cy - $radius), ($radius * 2), ($radius * 2))
    $pgb = New-Object System.Drawing.Drawing2D.PathGradientBrush($path)
    $pgb.CenterPoint = [System.Drawing.PointF]::new($cx, $cy)
    $pgb.CenterColor = New-Color $hex $maxA
    $pgb.SurroundColors = @((New-Color $hex 0))
    $g.FillPath($pgb, $path)
    $pgb.Dispose()
    $path.Dispose()
}

function New-Font([string]$family, [float]$size, [bool]$bold) {
    $style = if ($bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
    return New-Object System.Drawing.Font($family, $size, $style, [System.Drawing.GraphicsUnit]::Pixel)
}

function Draw-Text($g, [string]$text, [System.Drawing.Font]$font, [string]$hex, [float]$x, [float]$y, [int]$alpha = 255) {
    $brush = New-Object System.Drawing.SolidBrush (New-Color $hex $alpha)
    $g.DrawString($text, $font, $brush, $x, $y)
    $brush.Dispose()
}

# ---------------------------------------------------------------
# 1) Play Store icon 512x512 (flattened on brand navy background)
# ---------------------------------------------------------------
$iconImg = [System.Drawing.Image]::FromFile($iconPath)
$iconBmp = New-Object System.Drawing.Bitmap 512, 512
$ig = [System.Drawing.Graphics]::FromImage($iconBmp)
$ig.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$ig.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$ig.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$ig.Clear((New-Color '#0A1238'))
$ig.DrawImage($iconImg, [System.Drawing.RectangleF]::new(0, 0, 512, 512))
$ig.Dispose()
$iconOut = Join-Path $outDir 'play-icon-512.png'
$iconBmp.Save($iconOut, [System.Drawing.Imaging.ImageFormat]::Png)
$iconBmp.Dispose()
$iconImg.Dispose()

# ---------------------------------------------------------------
# 2) Feature graphic 1024x500
# ---------------------------------------------------------------
$W = 1024; $H = 500
$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# Deep navy gradient background (brand)
$bgRect = New-Object System.Drawing.Rectangle 0, 0, $W, $H
$bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush($bgRect, (New-Color '#050B1F'), (New-Color '#0E2E6E'), 25)
$g.FillRectangle($bg, $bgRect)
$bg.Dispose()

# Soft brand glows
Draw-Glow $g 120 90 300 '#22D3EE' 46
Draw-Glow $g 930 430 330 '#7C3AED' 62
Draw-Glow $g 820 70 220 '#FBBF24' 34
Draw-Glow $g 330 430 240 '#2563EB' 46

# Subtle grid dots
$dotBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(22, 255, 255, 255))
for ($yy = 30; $yy -lt $H; $yy += 34) {
    for ($xx = 30; $xx -lt $W; $xx += 34) {
        $g.FillEllipse($dotBrush, $xx - 1.2, $yy - 1.2, 2.4, 2.4)
    }
}
$dotBrush.Dispose()

# Left: app icon in rounded card with subtle border/glow
$ix = 64; $iy = 92; $is = 316
$shadowPath = New-RoundedPath ($ix - 8) ($iy - 2) ($is + 16) ($is + 20) 82
$shadowBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(90, 0, 0, 0))
$g.FillPath($shadowBrush, $shadowPath)
$shadowBrush.Dispose(); $shadowPath.Dispose()

$clipPath = New-RoundedPath $ix $iy $is $is 74
$g.SetClip($clipPath)
$iconSrc = [System.Drawing.Image]::FromFile($iconPath)
$g.DrawImage($iconSrc, [System.Drawing.RectangleF]::new($ix, $iy, $is, $is))
$g.ResetClip()
$iconSrc.Dispose()

$borderPen = New-Object System.Drawing.Pen (New-Color '#7DD3FC' 130), 3
$borderPath = New-RoundedPath $ix $iy $is $is 74
$g.DrawPath($borderPen, $borderPath)
$borderPen.Dispose(); $borderPath.Dispose(); $clipPath.Dispose()

# Right: title + tagline + feature chips
$tx = 425
$titleFont = New-Font 'Segoe UI Black' 54 $true
$maxTitleW = 560
$title = 'inammobilestudio.pk'
$sz = $g.MeasureString($title, $titleFont)
if ($sz.Width -gt $maxTitleW) {
    $newSize = [Math]::Floor(54 * ($maxTitleW / $sz.Width))
    $titleFont.Dispose()
    $titleFont = New-Font 'Segoe UI Black' $newSize $true
}
# Gold accent bar above title
$goldBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.RectangleF $tx, 88, 92, 7),
    (New-Color '#FFE08A'), (New-Color '#E8A52C'), 0)
$g.FillRectangle($goldBrush, $tx, 88, 92, 7)
$goldBrush.Dispose()

# Title with soft shadow
$shadowBrush2 = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(110, 0, 0, 0))
$g.DrawString($title, $titleFont, $shadowBrush2, $tx + 3, 112)
$shadowBrush2.Dispose()
$titleBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.RectangleF $tx, 105, 580, 72),
    (New-Color '#FFFFFF'), (New-Color '#FFE7A6'), 90)
$g.DrawString($title, $titleFont, $titleBrush, $tx, 108)
$titleBrush.Dispose()

$tagFont = New-Font 'Segoe UI Semibold' 27 $true
Draw-Text $g 'Mobile Shop Billing & Records' $tagFont '#FFD36B' $tx 184 255
$tagFont.Dispose()

# Feature chips (2 x 2)
$chipFont = New-Font 'Segoe UI Semibold' 20 $true
$chips = @(
    @{ t = 'Purchase & Sale'; c = '#67E8F9' },
    @{ t = 'Sales & Credit'; c = '#FCD34D' },
    @{ t = 'Repairs & Bookings'; c = '#86EFAC' },
    @{ t = 'Cloud Sync & Backup'; c = '#C4B5FD' }
)
$cw = 262; $ch = 46; $gap = 12
for ($i = 0; $i -lt $chips.Count; $i++) {
    $col = $i % 2
    $row = [Math]::Floor($i / 2)
    $cx = $tx + $col * ($cw + $gap)
    $cy = 246 + $row * ($ch + $gap)
    $cp = New-RoundedPath $cx $cy $cw $ch 23
    $fill = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(26, 255, 255, 255))
    $g.FillPath($fill, $cp)
    $fill.Dispose()
    $pen = New-Object System.Drawing.Pen (New-Color $chips[$i].c 160), 1.6
    $g.DrawPath($pen, $cp)
    $pen.Dispose()
    # colored dot
    $dot = New-Object System.Drawing.SolidBrush (New-Color $chips[$i].c 255)
    $g.FillEllipse($dot, $cx + 15, $cy + 18, 10, 10)
    $dot.Dispose()
    $tb = New-Object System.Drawing.SolidBrush (New-Color '#FFFFFF' 240)
    $g.DrawString($chips[$i].t, $chipFont, $tb, $cx + 33, $cy + 11)
    $tb.Dispose()
    $cp.Dispose()
}
$chipFont.Dispose()

# Bottom line
$bottomFont = New-Font 'Segoe UI' 19 $false
Draw-Text $g 'Secure sign-in  |  Works offline  |  WhatsApp bills  |  Cloud sync' $bottomFont '#CBD5E1' $tx 374 235
$bottomFont.Dispose()

$g.Dispose()
$fgOut = Join-Path $outDir 'play-feature-graphic-1024x500.png'
$bmp.Save($fgOut, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$titleFont.Dispose()

Write-Output "Saved: $iconOut"
Write-Output "Saved: $fgOut"
