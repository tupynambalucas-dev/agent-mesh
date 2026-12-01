---
name: cloudflare-mcp-operator
description: "Operates Cloudflare Code Mode MCP (search, execute, docs, whoami) for REST/GraphQL inspection, mutation, and token diagnostics."
---

# Cloudflare Code Mode MCP Operator (`cloudflare-mcp-operator`)

Operates live Cloudflare resources via `https://mcp.cloudflare.com/mcp` in **Code Mode** (isolated Dynamic Worker V8 sandbox). For Email Routing rules, catch-all, and destination addresses, use `cloudflare-email-routing-operator`.

## 1. Code Mode Tools (4 Tools)
| Tool | Sandbox Globals | Purpose |
| :--- | :--- | :--- |
| `search` | `spec` (`spec.paths` pre-resolved; NO network) | Discover exact paths, HTTP methods, `requestBody` schemas, and `op['x-api-token-group']`. |
| `execute` | `cloudflare.request(opts)`, `accountId` | Chain authenticated REST/GraphQL reads, writes, pagination, and multipart uploads. |
| `docs` | N/A | Semantic search across official Cloudflare docs. |
| `whoami` | N/A | Return opaque identity (`user:<ID>` or `account:<ID>`) without exposing tokens. |

## 2. Golden Workflow (`search` -> `execute`)
1. **Never guess paths or schemas**: run `search` first to inspect `spec.paths` and `x-api-token-group`.
2. **Never call `cloudflare` inside `search`**: `search` only exposes `spec`.
3. **Batch related calls** inside one `execute` script to minimize round-trips.
4. **Respect HTTP `429`**: never retry in a tight loop; stop and report the wait window.

## 3. Identity & Token Diagnostics
- `whoami` returns `user:<ID>` (User API Token `cfut_*` / OAuth) or `account:<ID>` (Account API Token `cfat_*`). Never pass that string directly as `{account_id}`.
- **`HTTP 401 (code 1000)` on `/verify`**: `/user/tokens/verify` works only for user tokens; `/accounts/{id}/tokens/verify` works only for account tokens; OAuth returns 401 on both.
- **`HTTP 403 (code 10000)`**: report the exact missing permission group from the error response instead of retrying blindly.

## 4. Destructive Confirmation Gate
- Always run a `GET` check before mutating for idempotency.
- Require explicit user confirmation before `DELETE` on zones, DNS records, Workers, D1, R2, KV, WAF rulesets, or routing rules.
- Never log or embed plaintext API tokens in payloads or responses.
