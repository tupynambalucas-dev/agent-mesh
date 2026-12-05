---
name: discord-ops-operator
description: Provision and audit Discord categories, RBAC channels, and scoped webhooks on tupynambalucas.dev via @tupynambalucas-dev/mcp-communications (REST API v10).
---

# Discord Operations Operator (`tupynambalucas.dev`)

Use this skill to manage the hybrid `tupynambalucas.dev` Discord server (public `Community` + private `Operations` RBAC) using the stateless `communications` MCP server (`tupynambalucas-org-communications`, declared in `foundation/identity/apps/discord/org-communications/manifest.json`, permission bitfield `536890384`).

## Canonical Hybrid Server Topology (`tupynambalucas.dev`)

- **Public Category**: `Community` (`type: 4`)
  - `#welcome-and-rules`, `#announcements`, `#general`, `#support`
- **Private Category**: `Operations` (`type: 4`, MUST set `denyEveryoneView: true` so `@everyone` has `VIEW_CHANNEL = Deny`)
  - `#identity-alerts` -> `DISCORD_WEBHOOK_IDENTITY` (zero-leakage GitHub/GCloud/Discord/Meta app drift pointers)
  - `#pull-requests` -> `DISCORD_WEBHOOK_PRS` (open PR notifications, reviews, and 7-Gate PR Checks)
  - `#contact-inbox` -> `DISCORD_WEBHOOK_CONTACT` (website contact form + `omnichannel` Tenant Zero `HUMAN_HANDOFF`)
  - `#security-gates` -> `DISCORD_WEBHOOK_SECURITY` (Secret Scanning, Dependabot High/Critical, `org-guardian` alerts)
  - `#deployments` -> `DISCORD_WEBHOOK_DEPLOYS` (Cloudflare Workers deploys, releases, queue errors)

## Idempotent Provisioning Workflow

1. Run `discord_list_channels` to inspect existing categories and text channels.
2. Create the private `Operations` category via `discord_create_category` with `denyEveryoneView: true` only if missing.
3. For each of the 5 canonical channels missing under `Operations`, call `discord_create_text_channel` with `parentId` set to `Operations`.
4. Run `discord_list_webhooks` to inspect existing webhooks.
5. For each operational channel lacking a webhook, call `discord_create_webhook` (name must not contain `clyde` or `discord`).
6. Store generated webhook URLs in Infisical (`/communications/notifications`) and Cloudflare Worker Secrets (`tupynambalucas-notifications`) without echoing plaintext secrets.

## Guardrails

- Never create operational channels in `tupynambalucas.dev` without `denyEveryoneView: true` on the `Operations` category.
- Require explicit user confirmation before `discord_delete_channel` or `discord_delete_webhook`.
- Always verify test webhooks with `discord_execute_webhook` (zero emojis, `allowed_mentions: { parse: [] }`).
