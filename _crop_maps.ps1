Add-Type -AssemblyName System.Drawing
$src = 'c:\Users\ziton\AppData\Roaming\Trae CN\User\workspaceStorage\6d305cd7e84ced00c8b184e2aace238d\paste-files'
$out = Join-Path $PSScriptRoot 'assets\maps\_src'
if (!(Test-Path $out)) { New-Item -ItemType Directory -Path $out | Out-Null }

$jobs = @(
  @{ f='6b1a493a-ddb7-4725-94f3-d252b411f6c0_image.png'; n='hero-reykjavik'; x=0;   y=0;   w=1080; h=790 },
  @{ f='0fd9f141-bc59-40cc-9713-79af78fb57a2_image.png'; n='hero-garden';    x=0;   y=0;   w=1080; h=790 },
  @{ f='a4edcf12-91cc-448a-9013-b132becc0d48_image.png'; n='hero-clock';     x=0;   y=0;   w=1080; h=790 },
  @{ f='6b1a493a-ddb7-4725-94f3-d252b411f6c0_image.png'; n='rvk-stamp';      x=74;  y=825;  w=453; h=592 },
  @{ f='6b1a493a-ddb7-4725-94f3-d252b411f6c0_image.png'; n='rvk-church';     x=566; y=808;  w=216; h=320 },
  @{ f='6b1a493a-ddb7-4725-94f3-d252b411f6c0_image.png'; n='rvk-hall';       x=798; y=828;  w=258; h=337 },
  @{ f='6b1a493a-ddb7-4725-94f3-d252b411f6c0_image.png'; n='rvk-swan';       x=561; y=1149; w=221; h=163 },
  @{ f='6b1a493a-ddb7-4725-94f3-d252b411f6c0_image.png'; n='rvk-house';      x=803; y=1186; w=242; h=142 },
  @{ f='0fd9f141-bc59-40cc-9713-79af78fb57a2_image.png'; n='gdn-stamp';      x=84;  y=820;  w=449; h=607 },
  @{ f='0fd9f141-bc59-40cc-9713-79af78fb57a2_image.png'; n='gdn-fountain';   x=554; y=808;  w=176; h=394 },
  @{ f='0fd9f141-bc59-40cc-9713-79af78fb57a2_image.png'; n='gdn-exhibition'; x=748; y=808;  w=298; h=283 },
  @{ f='0fd9f141-bc59-40cc-9713-79af78fb57a2_image.png'; n='gdn-plant';      x=536; y=1176; w=196; h=190 },
  @{ f='0fd9f141-bc59-40cc-9713-79af78fb57a2_image.png'; n='gdn-branch';     x=752; y=1086; w=178; h=238 },
  @{ f='0fd9f141-bc59-40cc-9713-79af78fb57a2_image.png'; n='gdn-lamp';       x=926; y=1102; w=70;  h=276 },
  @{ f='a4edcf12-91cc-448a-9013-b132becc0d48_image.png'; n='clk-stamp';      x=74;  y=831;  w=453; h=596 },
  @{ f='a4edcf12-91cc-448a-9013-b132becc0d48_image.png'; n='clk-tower';      x=662; y=808;  w=172; h=325 },
  @{ f='a4edcf12-91cc-448a-9013-b132becc0d48_image.png'; n='clk-lamp';       x=846; y=812;  w=152; h=332 },
  @{ f='a4edcf12-91cc-448a-9013-b132becc0d48_image.png'; n='clk-leaf';       x=588; y=1170; w=216; h=206 },
  @{ f='a4edcf12-91cc-448a-9013-b132becc0d48_image.png'; n='clk-banner';     x=846; y=1180; w=112; h=218 }
)

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 92L

foreach ($j in $jobs) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $src $j.f))
  $cw = [Math]::Min($j.w, $img.Width - $j.x)
  $ch = [Math]::Min($j.h, $img.Height - $j.y)
  $bmp = New-Object System.Drawing.Bitmap $cw, $ch
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, (New-Object System.Drawing.Rectangle 0, 0, $cw, $ch), (New-Object System.Drawing.Rectangle $j.x, $j.y, $cw, $ch), [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose(); $img.Dispose()
  $dst = Join-Path $out ($j.n + '.jpg')
  $bmp.Save($dst, $codec, $params)
  $bmp.Dispose()
  "{0} {1}x{2}" -f $j.n, $cw, $ch
}
