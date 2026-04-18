# Script de Configuración Automática de MCP
# Este script configura todos los MCP servers automáticamente

Write-Host "=== Configuración Automática de MCP Servers ===" -ForegroundColor Cyan
Write-Host ""

# Ruta del archivo de configuración MCP
$mcpConfigPath = "$env:APPDATA\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json"
$mcpConfigDir = Split-Path -Parent $mcpConfigPath

Write-Host "Verificando directorios..." -ForegroundColor Yellow

# Crear directorio si no existe
if (-not (Test-Path $mcpConfigDir)) {
    Write-Host "Creando directorio de configuración MCP..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $mcpConfigDir -Force | Out-Null
    Write-Host "✓ Directorio creado" -ForegroundColor Green
} else {
    Write-Host "✓ Directorio existe" -ForegroundColor Green
}

# Leer la configuración desde mcp_complete_config.json
$sourceConfig = "C:\Users\HP\Documents\MCP\barbershop-platform\docs\mcp_complete_config.json"

if (-not (Test-Path $sourceConfig)) {
    Write-Host "✗ Error: No se encuentra mcp_complete_config.json" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Copiando configuración..." -ForegroundColor Yellow

# Copiar configuración
Copy-Item -Path $sourceConfig -Destination $mcpConfigPath -Force

Write-Host "✓ Configuración copiada exitosamente" -ForegroundColor Green
Write-Host ""
Write-Host "Archivo creado en:" -ForegroundColor Yellow
Write-Host $mcpConfigPath -ForegroundColor White
Write-Host ""

# Verificar contenido
$config = Get-Content $mcpConfigPath -Raw | ConvertFrom-Json
$serverCount = $config.mcpServers.PSObject.Properties.Count

Write-Host "=== Configuración Completada ===" -ForegroundColor Green
Write-Host ""
Write-Host "Servidores MCP configurados: $serverCount" -ForegroundColor Cyan
Write-Host ""
Write-Host "Servidores:" -ForegroundColor Yellow
$config.mcpServers.PSObject.Properties.Name | ForEach-Object {
    Write-Host "  ✓ $_" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Próximos Pasos ===" -ForegroundColor Cyan
Write-Host "1. Cierra VS Code completamente (File → Exit)" -ForegroundColor White
Write-Host "2. Vuelve a abrir VS Code" -ForegroundColor White
Write-Host "3. Los MCP servers estarán activos" -ForegroundColor White
Write-Host ""
Write-Host "Presiona Enter para salir..."
Read-Host
