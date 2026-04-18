# MCP Server Configuration Guide

## Servidores MCP a Configurar

### 1. PostgreSQL MCP Server
**Propósito:** Análisis y optimización de queries SQL en tiempo real

### 2. Supabase MCP Server  
**Propósito:** Integración directa con Supabase para optimizaciones específicas

### 3. GitHub MCP Server
**Propósito:** Gestión de proyecto, issues, y PRs

---

## Instrucciones de Configuración

### Paso 1: Obtener Credenciales

Necesitarás las siguientes credenciales de tu archivo `.env`:

1. **SUPABASE_URL** - URL de tu proyecto Supabase
2. **SUPABASE_SERVICE_ROLE_KEY** - Service role key (no la anon key)
3. **POSTGRES_CONNECTION_STRING** - String de conexión PostgreSQL

Para obtener el connection string de PostgreSQL:
1. Ve a tu proyecto en Supabase Dashboard
2. Settings → Database → Connection String
3. Copia el "Connection string" en modo "Session"
4. Formato: `postgresql://postgres:[YOUR-PASSWORD]@[HOST]:5432/postgres`

### Paso 2: Crear Token de GitHub

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Selecciona scopes:
   - `repo` (Full control of private repositories)
   - `workflow` (Update GitHub Action workflows)
   - `read:org` (Read org and team membership)
4. Copia el token generado

### Paso 3: Configurar MCP Servers

Crea o actualiza el archivo de configuración MCP en:
- **Windows:** `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json`
- **Mac/Linux:** `~/.config/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json`

Contenido del archivo:

```json
{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "POSTGRES_CONNECTION_STRING": "postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres"
      }
    },
    "supabase": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-supabase"],
      "env": {
        "SUPABASE_URL": "https://[PROJECT-ID].supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "eyJ..."
      }
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_..."
      }
    }
  }
}
```

### Paso 4: Reiniciar VS Code

Después de guardar la configuración, reinicia VS Code para que los servidores MCP se activen.

---

## Verificación

Una vez configurado, podrás:

1. **PostgreSQL MCP:**
   - Analizar queries con EXPLAIN ANALYZE
   - Detectar N+1 queries automáticamente
   - Sugerencias de índices

2. **Supabase MCP:**
   - Optimizaciones específicas de Supabase
   - Análisis de RLS policies
   - Sugerencias de performance

3. **GitHub MCP:**
   - Crear issues desde el código
   - Gestionar PRs
   - Automatizar workflows

---

## Próximos Pasos

Una vez configurados los servidores MCP, podremos:

1. ✅ Analizar todas las queries SQL del proyecto
2. ✅ Generar sugerencias de optimización automáticas
3. ✅ Crear índices basados en patrones de uso reales
4. ✅ Implementar tests con contexto completo de la DB
5. ✅ Gestionar el proyecto desde el desarrollo

---

## Troubleshooting

**Error: "Command not found"**
- Solución: Asegúrate de tener Node.js instalado

**Error: "Connection refused"**
- Solución: Verifica que el connection string sea correcto
- Tip: Prueba la conexión con `psql` primero

**Error: "Authentication failed"**
- Solución: Verifica que las credenciales sean correctas
- Para Supabase: Usa SERVICE_ROLE_KEY, no ANON_KEY
