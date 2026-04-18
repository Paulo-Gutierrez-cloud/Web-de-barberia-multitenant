# MCP Setup Script - Simplified Version
# Barbershop Platform

Write-Host "=== MCP Server Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($nodeVersion) {
    Write-Host "Node.js found: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "MCP Servers to configure:" -ForegroundColor Cyan
Write-Host "1. PostgreSQL MCP"
Write-Host "2. Supabase MCP"
Write-Host "3. GitHub MCP"
Write-Host ""

# Config path
$configPath = "$env:APPDATA\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json"
Write-Host "Config path: $configPath" -ForegroundColor Yellow

# Create directory if needed
$configDir = Split-Path -Parent $configPath
if (-not (Test-Path $configDir)) {
    Write-Host "Creating config directory..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path $configDir -Force | Out-Null
}

# Read .env file
$envPath = "C:\Users\HP\Documents\MCP\barbershop-platform\.env"
Write-Host ""
Write-Host "Reading .env file..." -ForegroundColor Yellow

if (Test-Path $envPath) {
    $envContent = Get-Content $envPath -Raw
    
    # Extract Supabase URL
    if ($envContent -match 'PUBLIC_SUPABASE_URL=(.+)') {
        $supabaseUrl = $matches[1].Trim()
        Write-Host "Supabase URL found" -ForegroundColor Green
    }
    
    # Extract Service Role Key
    if ($envContent -match 'SUPABASE_SERVICE_ROLE_KEY=(.+)') {
        $supabaseKey = $matches[1].Trim()
        Write-Host "Service Role Key found" -ForegroundColor Green
    } else {
        Write-Host "Service Role Key not found in .env" -ForegroundColor Yellow
        $supabaseKey = Read-Host "Enter Supabase Service Role Key"
    }
} else {
    Write-Host ".env file not found" -ForegroundColor Red
    exit 1
}

# Get PostgreSQL connection string
Write-Host ""
Write-Host "=== PostgreSQL Connection ===" -ForegroundColor Cyan
Write-Host "Format: postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"
Write-Host ""
$postgresString = Read-Host "Enter PostgreSQL connection string"

# Get GitHub token
Write-Host ""
Write-Host "=== GitHub Token ===" -ForegroundColor Cyan
$githubToken = Read-Host "Enter GitHub Personal Access Token"

# Create config object
$config = @{
    mcpServers = @{
        postgres = @{
            command = "npx"
            args = @("-y", "@modelcontextprotocol/server-postgres")
            env = @{
                POSTGRES_CONNECTION_STRING = $postgresString
            }
        }
        supabase = @{
            command = "npx"
            args = @("-y", "@modelcontextprotocol/server-supabase")
            env = @{
                SUPABASE_URL = $supabaseUrl
                SUPABASE_SERVICE_ROLE_KEY = $supabaseKey
            }
        }
        github = @{
            command = "npx"
            args = @("-y", "@modelcontextprotocol/server-github")
            env = @{
                GITHUB_PERSONAL_ACCESS_TOKEN = $githubToken
            }
        }
    }
}

# Save config
Write-Host ""
Write-Host "Saving configuration..." -ForegroundColor Yellow
$json = $config | ConvertTo-Json -Depth 10
$json | Out-File -FilePath $configPath -Encoding UTF8

Write-Host "Configuration saved!" -ForegroundColor Green
Write-Host ""
Write-Host "=== Setup Complete! ===" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Restart VS Code"
Write-Host "2. MCP servers will be available in Claude Dev"
Write-Host ""
Write-Host "Config file: $configPath" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Enter to exit..."
Read-Host
