# `@tupynambalucas-dev/mcp-notifications`

Stateless Model Context Protocol (MCP) server for `tupynambalucas.dev` combining:
1. **Discord REST API v10 Control Plane** (`https://discord.com/api/v10`, native `fetch`, zero WebSocket/Gateway/Docker) to provision and audit categories, channels, and scoped incoming webhooks on `tupynambalucas.dev Ops`.
2. **Edge Notifications Worker Client** (`https://notify.tupynambalucas.dev`) for health checks, platform alert dispatch, and zero-leakage app drift pointer alerts.

## Environment Variables

- `DISCORD_BOT_TOKEN`: Bot token for `tupynambalucas-ops-bot` (bitfield `536890384`).
- `DISCORD_GUILD_ID`: Default Discord server ID (`tupynambalucas.dev Ops`).
- `NOTIFICATIONS_BASE_URL`: Edge notifications Worker URL (default: `https://notify.tupynambalucas.dev`).
- `NOTIFICATIONS_API_KEY`: Bearer token for `/api/notify` and `/api/notify/app-change`.

## Build

```bash
pnpm --filter @tupynambalucas-dev/mcp-notifications build
pnpm --filter @tupynambalucas-dev/mcp-notifications typecheck
```
