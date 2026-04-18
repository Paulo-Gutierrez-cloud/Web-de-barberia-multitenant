# Astro Components MCP Server

Custom MCP server that provides AI agents with detailed documentation about your Astro and React components.

## Features

- 📋 **List Components**: Get all available components
- 🔍 **Component Info**: Detailed props, types, and usage
- 💡 **Usage Examples**: Auto-generated code examples
- 🔎 **Search by Prop**: Find components by prop name
- 📚 **Type Safety**: Full TypeScript prop extraction

## Setup

### 1. Install Dependencies

```bash
# Python dependencies
cd mcp-astro-components
pip install -e .

# Or with uv
uv pip install -e .
```

### 2. Extract Component Documentation

```bash
# From project root
npm install --save-dev glob
npx tsx mcp-astro-components/extract-components.ts
```

This will scan your `src/components` directory and generate JSON documentation for each component.

### 3. Configure MCP Client

Add to your MCP configuration file:

**Windows:** `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json`

```json
{
  "mcpServers": {
    "astro-components": {
      "command": "python",
      "args": [
        "C:/Users/HP/Documents/MCP/barbershop-platform/mcp-astro-components/main.py"
      ]
    }
  }
}
```

### 4. Restart VS Code

The MCP server will be available after restarting.

## Available Tools

### `list_components()`
Lists all documented components.

### `get_component_info(component_name: str)`
Returns full documentation for a component including props, types, and usage examples.

### `get_component_props(component_name: str)`
Returns only the props/interface of a component.

### `get_component_usage(component_name: str)`
Returns usage examples for a component.

### `search_components_by_prop(prop_name: str)`
Finds all components that have a specific prop.

## Example Usage

Once configured, you can ask the AI:

```
"Show me all components that accept a 'className' prop"
→ Uses search_components_by_prop('className')

"How do I use the BookingWizard component?"
→ Uses get_component_usage('BookingWizard')

"What props does Header accept?"
→ Uses get_component_props('Header')
```

## Component Documentation Format

Each component is documented as JSON:

```json
{
  "name": "BookingWizard",
  "file": "src/components/BookingWizard.tsx",
  "type": "react",
  "props": {
    "services": {
      "type": "Service[]",
      "required": true
    },
    "barbers": {
      "type": "Barber[]",
      "required": true
    }
  },
  "usage": [
    {
      "name": "Basic",
      "code": "<BookingWizard services={services} barbers={barbers} />"
    }
  ]
}
```

## Re-generating Documentation

Run the extraction script whenever you add or modify components:

```bash
npx tsx mcp-astro-components/extract-components.ts
```

## Benefits

- ✅ No more hallucinated props
- ✅ Consistent component usage
- ✅ Type-safe code generation
- ✅ Automatic documentation updates
- ✅ Better AI code suggestions
