---
name: hostinger-ops-operator
description: "Operates Hostinger domains, DNS records, hosting plans, websites, and billing via @hostinger/mcp with risk-tiered read/write/destructive gates."
---

# Hostinger Operations Operator (`hostinger-ops-operator`)

Operates Hostinger infrastructure using the official **`@hostinger/mcp`** server (`https://github.com/hostinger/mcp`), exposing 7 risk-tiered tools (`search`, `execute-read`, `execute-write`, `execute-destructive`, `multi-execute-read`, `multi-execute-write`, `multi-execute-destructive`).

## 1. Authentication & Isolation

- **Client-Scoped API Token (Recommended)**: Provide `HOSTINGER_API_TOKEN` via Infisical or client workspace `.env` (`ecosystem/clients/<client>/.env`). When `HOSTINGER_API_TOKEN` is set, `@hostinger/mcp` bypasses OAuth completely (zero browser popups). Requires **Node.js 24+**.
- **Interactive OAuth Fallback**: When `HOSTINGER_API_TOKEN` is unset, `launcher.cjs` falls back to Hostinger's hosted remote MCP (`https://mcp.hostinger.com`) via `mcp-remote`.

## 2. Standard Operational Workflows

### Workflow A: Discover Operations (`search`)
Always call `search` first with domain keywords (e.g., `"dns records"`, `"billing subscriptions"`, `"websites list"`) to retrieve the exact `operation` name, `inputSchema`, and required risk-tier tool.

### Workflow B: Read-Only Audits (`execute-read`)
1. Inspect hosting plan expiration and billing status (`billing_*`).
2. Export full DNS zone records (`dns_*`) including `MX`, `TXT` (SPF/DKIM/DMARC), `A`, and `CNAME` before any Cloudflare migration.
3. Inspect active websites and subdomains (`hosting_*`).

### Workflow C: Mutating Operations (`execute-write` / `execute-destructive`)
1. Present the exact operation name and JSON `params` to the user.
2. Wait for explicit human confirmation before executing any write or destructive call.
3. Re-verify state via `execute-read` after mutation.
