# MCP Configuration - Adding Puppeteer

## Current MCP Servers
You already have configured:
- PostgreSQL MCP
- Supabase MCP  
- GitHub MCP

## Adding Puppeteer MCP

Update your MCP configuration file with Puppeteer:

**Location:** `C:\Users\HP\AppData\Roaming\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json`

**Add this to your mcpServers:**

```json
{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres"],
      "env": {
        "POSTGRES_CONNECTION_STRING": "postgresql://postgres:REDACTED@db.yegvppcmnqvafcczfatb.supabase.co:5432/postgres"
      }
    },
    "supabase": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-supabase"],
      "env": {
        "SUPABASE_URL": "https://yegvppcmnqvafcczfatb.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "your-service-role-key"
      }
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_REDACTED"
      }
    },
    "puppeteer": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-puppeteer"]
    }
  }
}
```

## Next Steps

1. Save the configuration file
2. Restart VS Code
3. Puppeteer MCP will be available

## What Puppeteer MCP Enables

- Visual testing automation
- Screenshots of pages
- E2E testing
- Responsive design validation
