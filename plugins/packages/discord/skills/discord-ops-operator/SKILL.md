---
name: discord-ops-operator
description: Provision and audit Discord categories, RBAC channels, and scoped webhooks on tupynambalucas.dev via @tupynambalucas-dev/mcp-discord (REST v10).
---

# Discord Operations Operator (`tupynambalucas.dev`)

Use this skill to manage the hybrid `tupynambalucas.dev` Discord server (public `Community` + private `Operations` RBAC) using `@tupynambalucas-dev/mcp-discord` (`tupynambalucas-org-communications`, SSOT in `foundation/identity/apps/discord/org-communications/manifest.json`, bitfield `805325968`).

## Canonical Hybrid Server Topology (`tupynambalucas.dev`)

- **Public Category**: `Community` (`type: 4`)
  - `#welcome-and-rules`, `#announcements`, `#general`, `#support`
- **Private Category**: `Operations` (`type: 4`, MUST set `denyEveryoneView: true` so `@everyone` has `VIEW_CHANNEL = Deny` with automatic bot self-lockout prevention)
  - `#identity-alerts` -> `DISCORD_WEBHOOK_IDENTITY` (zero-leakage GitHub/GCloud/Discord/Meta app drift pointers)
  - `#pull-requests` -> `DISCORD_WEBHOOK_PRS` (open PR notifications, reviews, and 7-Gate PR Checks)
  - `#contact-inbox` -> `DISCORD_WEBHOOK_CONTACT` (website contact form + `omnichannel` Tenant Zero `HUMAN_HANDOFF`)
  - `#security-gates` -> `DISCORD_WEBHOOK_SECURITY` (Secret Scanning, Dependabot High/Critical, `org-guardian` alerts)
  - `#deployments` -> `DISCORD_WEBHOOK_DEPLOYS` (Cloudflare Workers deploys, releases, queue errors)

## Idempotent Provisioning Workflow

1. Run `discord_list_channels` and `discord_audit_permissions` to inspect current topology and privacy posture.
2. Create private `Operations` via `discord_create_category` with `denyEveryoneView: true` only if missing.
3. For each missing operational channel, call `discord_create_channel` (`type: 0`) with `parentId` set to `Operations`.
4. Run `discord_list_webhooks` and create missing webhooks via `discord_create_webhook` (no `clyde`/`discord` in name).
5. Store generated webhook URLs in Infisical (`/communications/notifications`) and Cloudflare Worker Secrets (`tupynambalucas-communications-notifications`) without echoing plaintext secrets.

## Guardrails

- Require explicit user confirmation before `dryRun: false` on `discord_delete_channel` or `discord_delete_webhook`.
- Always pass `reason` on mutating calls to populate the Discord Audit Log.
