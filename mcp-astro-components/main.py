import asyncio
import json
from pathlib import Path
from fastmcp import FastMCP
from typing import Optional, Dict, Any

mcp = FastMCP("Astro Components MCP")

# Path to component documentation
DOCS_PATH = Path(__file__).parent / "components"

def _validate_component_name(name: str) -> str:
    """Sanitize and validate component name to prevent path traversal."""
    # Remove path separators and keep only the filename part
    clean_name = Path(name).name
    if clean_name != name:
        raise ValueError(f"Invalid component name: {name}")
    return clean_name

def _load_component_data(component_name: str) -> Optional[Dict[str, Any]]:
    """Helper to safely load component data."""
    try:
        clean_name = _validate_component_name(component_name)
        file_path = DOCS_PATH / f"{clean_name}.json"
        
        if not file_path.exists():
            # Try case-insensitive lookup
            for existing_file in DOCS_PATH.glob("*.json"):
                if existing_file.stem.lower() == clean_name.lower():
                    file_path = existing_file
                    break
            else:
                return None

        if not file_path.exists():
            return None
            
        return json.loads(file_path.read_text(encoding='utf-8'))
    except Exception as e:
        print(f"Error loading {component_name}: {str(e)}")
        return None

@mcp.tool()
def list_components() -> str:
    """List all available Astro and React components in the barbershop platform."""
    if not DOCS_PATH.exists():
        return "No components documentation found. Run extract-components script first."
    
    components = [f.stem for f in DOCS_PATH.glob("*.json")]
    if not components:
        return "No components documented yet."
    
    return "\n".join(sorted(components))

@mcp.tool()
def get_component_info(component_name: str) -> str:
    """Get detailed documentation for a specific component (case-insensitive)."""
    data = _load_component_data(component_name)
    if not data:
        available = list_components()
        return f"Component '{component_name}' not found.\n\nAvailable components:\n{available}"
    
    return json.dumps(data, indent=2)

@mcp.tool()
def get_component_props(component_name: str) -> str:
    """Get only the props/interface of a component."""
    data = _load_component_data(component_name)
    if not data:
        return f"Component '{component_name}' not found."
    
    props = data.get("props", {})
    return json.dumps(props, indent=2)

@mcp.tool()
def get_component_usage(component_name: str) -> str:
    """Get usage examples for a component."""
    data = _load_component_data(component_name)
    if not data:
        return f"Component '{component_name}' not found."
    
    usage = data.get("usage", [])
    if not usage:
        return f"No usage examples found for {component_name}"
    
    examples = []
    for example in usage:
        examples.append(f"## {example.get('name', 'Example')}\n\n```tsx\n{example.get('code', '')}\n```\n")
    
    return "\n".join(examples)

@mcp.tool()
def search_components_by_prop(prop_name: str) -> str:
    """Find all components that have a specific prop (partial match supported)."""
    if not DOCS_PATH.exists():
        return "No components documentation found."
    
    matching_components = []
    search_term = prop_name.lower()
    
    for file_path in DOCS_PATH.glob("*.json"):
        try:
            data = json.loads(file_path.read_text(encoding='utf-8'))
            props = data.get("props", {})
            
            # Check for partial match in prop keys
            matched_props = [p for p in props.keys() if search_term in p.lower()]
            
            for match in matched_props:
                matching_components.append({
                    "component": data.get("name", file_path.stem),
                    "prop_name": match,
                    "prop_type": props[match].get("type"),
                    "required": props[match].get("required", False)
                })
        except json.JSONDecodeError:
            continue
    
    if not matching_components:
        return f"No components found with prop containing '{prop_name}'"
    
    return json.dumps(matching_components, indent=2)

@mcp.resource("astro://components/{name}")
def get_component_doc(name: str) -> str:
    """Get documentation for a specific component as a resource."""
    data = _load_component_data(name)
    if not data:
        raise ValueError(f"Component {name} not found")
    return json.dumps(data, indent=2)

async def main():
    """Run the MCP server."""
    await mcp.run_async()

if __name__ == "__main__":
    asyncio.run(main())
