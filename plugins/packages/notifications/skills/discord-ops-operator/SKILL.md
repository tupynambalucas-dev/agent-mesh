---
name: discord-ops-operator
description: Provision and audit Discord categories, channels, and scoped webhooks on tupynambalucas.dev Ops via @tupynambalucas-dev/mcp-notifications (REST API v10).
---

# Discord Operations Operator (`tupynambalucas.dev Ops`)

Use this skill to manage the private `tupynambalucas.dev Ops` Discord server using the stateless `notifications` MCP server (`tupynambalucas-ops-bot`, declared in `foundation/identity/apps/discord/ops-bot/manifest.json`, permission bitfield `536890384`).

## Canonical Server Topology

- **Category**: `Operations` (`type: 4`)
- **Text Channels** (`type: 0`, under `Operations`):
  - `#contact-inbox` -> `DISCORD_WEBHOOK_CONTACT` (website contact form + `omnichannel` Tenant Zero `HUMAN_HANDOFF`)
  - `#identity-alerts` -> `DISCORD_WEBHOOK_IDENTITY` (zero-leakage GitHub/GCloud/Discord app drift pointers)
  - `#security-gates` -> `DISCORD_WEBHOOK_SECURITY` (Secret Scanning, Dependabot High/Critical, PR gate failures)
  - `#deployments` -> `DISCORD_WEBHOOK_DEPLOYS` (Cloudflare Workers deploys, releases, queue errors)

## Idempotent Provisioning Workflow

1. Run `discord_list_channels` to inspect existing categories and text channels.
2. Create the `Operations` category via `discord_create_category` only if missing.
3. For each of the 4 canonical channels missing under `Operations`, call `discord_create_text_channel` with `parentId` set to the `Operations` category ID.
4. Run `discord_list_webhooks` to inspect existing webhooks.
5. For each channel lacking a webhook, call `discord_create_webhook` (name must not contain `clyde` or `discord`).
6. Store generated webhook URLs in Infisical (`/communications/notifications`) and Cloudflare Worker Secrets (`tupynambalucas-notifications`) without echoing plaintext secrets in logs or commits.

## Guardrails

- Require explicit user confirmation before `discord_delete_channel` or `discord_delete_webhook`.
- Always verify test webhooks with `discord_execute_webhook` (zero emojis, `allowed_mentions: { parse: [] }`).
