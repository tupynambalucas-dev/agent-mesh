---
name: edge-notifications-operator
description: Operate tupynambalucas-communications-notifications (notify.tupynambalucas.dev) for liveness checks, platform alerts, and zero-leakage app drift pointers.
---

# Edge Notifications Operator (`notify.tupynambalucas.dev`)

Use this skill when verifying or dispatching alerts through the sovereign Cloudflare Worker `tupynambalucas-communications-notifications` (`platform/communications/notifications/`).

## Endpoints & MCP Tools

| MCP Tool | Endpoint | Purpose |
| :--- | :--- | :--- |
| `notifications_health` | `GET /api/health` | Verify Worker liveness and bound channels (`email`, `discord*`, `turnstile`, `apiKey`). |
| `notifications_dispatch_alert` | `POST /api/notify` | Dispatch structured platform alert to `contact`, `identity`, `security`, or `deploys` (Discord and/or Cloudflare Email Service). |
| `notifications_dispatch_app_change` | `POST /api/notify/app-change` | Dispatch strict Zero-Leakage drift pointer linking to `https://identity-portal.tupynambalucas.dev/apps/<slug>/drift`. |

## Guardrails

- Never transmit raw diffs, permissions, scopes, or credentials in `notifications_dispatch_app_change`; the Worker enforces `.strict()` validation and rejects leaked keys.
- Emit zero Unicode emojis in titles, summaries, and embeds.
- Host future Discord slash commands (`X-Signature-Ed25519`) in the dedicated `tupynambalucas-communications-discord` Worker (`platform/communications/discord/`) rather than `tupynambalucas-communications-notifications` so this hub stays stateless and free of `DISCORD_BOT_TOKEN` and `DISCORD_PUBLIC_KEY`.
