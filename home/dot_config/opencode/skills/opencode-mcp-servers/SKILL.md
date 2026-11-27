---
name: opencode-mcp-servers
description: Use when selecting or enabling a credential-backed resource MCP server.
license: Unlicense
compatibility: opencode
---

<!-- vale Google.Headings = NO -->

# OpenCode MCP Servers

<!-- vale Google.Headings = YES -->

- Keep credential-backed resource MCP servers off by default:
    - Don't suggest enabling them unless the task requires direct inspection.
- Suggest an MCP server that matches the resource:
    - Use AWS MCP Server for AWS resources.
    - Use Kubernetes MCP Server for Kubernetes resources.
    - Use Grafana MCP Server for Grafana resources.
