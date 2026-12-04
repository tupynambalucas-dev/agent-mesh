---
name: edge-notifications-operator
description: Operate and test the tupynambalucas-notifications Cloudflare Edge Worker (notify.tupynambalucas.dev) for liveness checks, platform alerts, and zero-leakage app drift pointers.
---

# Edge Notifications Operator (`notify.tupynambalucas.dev`)

Use this skill when verifying or dispatching alerts through the sovereign Cloudflare Worker `tupynambalucas-notifications` (`platform/communications/notifications/`).

## Endpoints & MCP Tools

| MCP Tool | Endpoint | Purpose |
| :--- | :--- | :--- |
| `notifications_health` | `GET /api/health` | Verify Worker liveness and bound channels (`email`, `discord*`, `turnstile`, `apiKey`). |
| `notifications_dispatch_alert` | `POST /api/notify` | Dispatch structured platform alert to `contact`, `identity`, `security`, or `deploys` (Discord and/or Cloudflare Email Service). |
| `notifications_dispatch_app_change` | `POST /api/notify/app-change` | Dispatch strict Zero-Leakage drift pointer linking to `https://identity-portal.tupynambalucas.dev/apps/<slug>/drift`. |

## Guardrails

- Never transmit raw diffs, permissions, scopes, or credentials in `notifications_dispatch_app_change`; the Worker enforces `.strict()` validation and rejects leaked keys.
- Emit zero Unicode emojis in titles, summaries, and embeds.
- If future Discord slash commands are enabled on `tupynambalucas-ops-bot`, host the stateless HTTP Interactions endpoint (`X-Signature-Ed25519`) directly at `POST /api/discord/interactions` on `notify.tupynambalucas.dev`.
