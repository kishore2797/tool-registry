# Tool Registry — Architecture

## Design Philosophy

This system implements **agent tool use** inspired by:
- **OpenAI Function Calling** — name, description, parameters schema
- **LangChain Tools** — BaseTool, @tool decorator
- **MCP** — Model Context Protocol tools

Schema format is compatible with OpenAI's `tools` array for chat completions.

---

## 1. Tool Schema

```json
{
  "name": "search",
  "description": "Search the knowledge base",
  "parameters": {
    "type": "object",
    "properties": {
      "query": { "type": "string", "description": "Search query" }
    },
    "required": ["query"]
  }
}
```

---

## 2. Invocation

```json
{
  "name": "search",
  "arguments": { "query": "React hooks" }
}
```

---

## 3. Built-in Tools

| Tool | Args | Behavior |
|------|------|----------|
| search | query | Mock search, returns sample results |
| calculate | expression | Eval-safe math (+, -, *, /) |
| fetch | url | Mock fetch, returns placeholder |
| format | text, style | upper, lower, reverse |

---

## 4. LLM Integration

Pass `GET /tools` response to LLM as available tools. When LLM returns tool_call, invoke via `POST /invoke`.
