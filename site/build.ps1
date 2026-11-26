# Gera site/index.html a partir de rotina-de-contas.html (a mesma pagina do Artifact).
# Uso: powershell -File site/build.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$src  = Get-Content -Raw -Encoding UTF8 (Join-Path $root 'rotina-de-contas.html')

$head = @'
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="Painel semanal para consultores acompanharem a rotina de cada conta e as consultorias, no estilo da marca Monvatti.">
<link rel="icon" href="brand/simbolo-azul.png">
<style>
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0}
[hidden]{display:none!important}
.demo-note{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:center;padding:14px 16px 28px;font:400 13px/1.5 "Inter",Arial,system-ui,sans-serif;color:var(--muted,#6B6B70)}
.demo-note button{font:500 13px "Inter",Arial,system-ui,sans-serif;color:var(--blue-text,#1735F5);background:none;border:1px solid var(--line-strong,#CFCFD4);border-radius:6px;padding:6px 12px;cursor:pointer}
.demo-note button:hover{border-color:currentColor}
.demo-note button:focus-visible{outline:2px solid var(--blue,#1735F5);outline-offset:2px}
</style>
<script src="local-db.js"></script>
'@

$out = $head + $src + "`n</html>`n"
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'index.html'), $out, (New-Object Text.UTF8Encoding $false))

$brand = Join-Path $PSScriptRoot 'brand'
New-Item -ItemType Directory -Force $brand | Out-Null
Copy-Item (Join-Path $root 'brand\logo-branco.png'), (Join-Path $root 'brand\padrao.png'), (Join-Path $root 'brand\simbolo-azul.png') $brand -Force
Write-Host 'site/index.html gerado.'

