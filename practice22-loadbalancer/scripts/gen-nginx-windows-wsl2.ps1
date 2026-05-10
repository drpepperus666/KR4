# Генерирует nginx-конфиг для Windows: upstream указывает на IP WSL2, где крутятся Node backend-ы.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$template = Join-Path $root "nginx\nginx.windows-wsl2.template"
$out = Join-Path $root "nginx\nginx.windows.generated.conf"

if (-not (Test-Path $template)) {
    throw "Не найден шаблон: $template"
}

$wslOut = wsl -e sh -c "hostname -I" 2>$null
if (-not $wslOut) { throw "WSL не вернул IP. Запустите WSL и снова выполните скрипт." }
$wslHost = ($wslOut -split '\s+')[0].Trim()
if ($wslHost -notmatch '^\d{1,3}(\.\d{1,3}){3}$') {
    throw "Некорректный IP WSL: '$wslHost'"
}

$text = [System.IO.File]::ReadAllText($template)
$text = $text.Replace("__WSL_HOST__", $wslHost)
[System.IO.File]::WriteAllText($out, $text, [System.Text.UTF8Encoding]::new($false))

Write-Host "WSL host: $wslHost"
Write-Host "Записано: $out"
Write-Host "Дальше: скопируйте файл в conf\nginx.conf вашей установки или nginx.exe -p ... -c `"$out`""
