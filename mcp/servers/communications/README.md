# `@tupynambalucas-dev/mcp-communications`

Stateless Model Context Protocol (MCP) server for `tupynambalucas.dev` combining:
1. **Discord REST API v10 Control Plane** (`https://discord.com/api/v10`, native `fetch`, zero WebSocket/Gateway/Docker) to provision and audit categories, RBAC channels, and scoped incoming webhooks on `tupynambalucas.dev`.
2. **Edge Notifications Worker Client** (`https://notify.tupynambalucas.dev`) for health checks, platform alert dispatch, and zero-leakage app drift pointer alerts.

## Environment Variables

- `DISCORD_BOT_TOKEN`: Bot token for `tupynambalucas-org-communications` (bitfield `536890384`).
- `DISCORD_GUILD_ID`: Default Discord server ID (`tupynambalucas.dev`).
- `NOTIFICATIONS_BASE_URL`: Edge notifications Worker URL (default: `https://notify.tupynambalucas.dev`).
- `NOTIFICATIONS_API_KEY`: Bearer token for `/api/notify` and `/api/notify/app-change`.

## Build

```bash
pnpm --filter @tupynambalucas-dev/mcp-communications build
pnpm --filter @tupynambalucas-dev/mcp-communications typecheck
```
