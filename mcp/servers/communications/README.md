# Communications Edge Notifications MCP Server (`@tupynambalucas-dev/mcp-communications`)

Stateless Model Context Protocol (MCP) server for the `tupynambalucas.dev` **Edge Notifications Worker Client** (`https://notify.tupynambalucas.dev`).

*(Discord REST API v10 guild control-plane operations live exclusively in [`@tupynambalucas-dev/mcp-discord`](../discord/README.md) under `mcp/servers/discord/`.)*

---

## 1. Available Tools

- `notifications_health`: Liveness and binding verification against `GET /api/health`.
- `notifications_dispatch_alert`: Structured alert dispatch to Cloudflare Email Service and channel-scoped Discord webhooks (`POST /api/notify`).
- `notifications_dispatch_app_change`: Zero-leakage app drift and manifest change pointer dispatch (`POST /api/notify/app-change`).

---

## 2. Environment Variables

- `NOTIFICATIONS_BASE_URL`: Edge notifications Worker URL (default: `https://notify.tupynambalucas.dev`).
- `NOTIFICATIONS_API_KEY`: Bearer token for `/api/notify` and `/api/notify/app-change` (Infisical `/communications/notifications`).

---

## 3. Build & Verification

```bash
pnpm --filter @tupynambalucas-dev/mcp-communications build
pnpm --filter @tupynambalucas-dev/mcp-communications typecheck
```
