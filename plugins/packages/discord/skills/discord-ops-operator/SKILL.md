---
name: discord-ops-operator
description: Provision and audit Discord categories, RBAC channels, and scoped webhooks on tupynambalucas.dev via @tupynambalucas-dev/mcp-discord (REST v10).
---

# Discord Operations Operator (`tupynambalucas.dev`)

Use this skill to manage the enterprise `tupynambalucas.dev` Discord server (GitHub-mirrored team roles, top `COMMUNITY & RULES`, secret `EXECUTIVE & LEADERSHIP`, Operations RBAC, Engineering, Partners, and tiered Voice) via `@tupynambalucas-dev/mcp-discord` (`44` tools) or direct REST API v10 fallback (`scripts/discord-api.mjs`).

## Modular 3-App Identity Separation (`foundation/identity/apps/discord/`)

- **Tier 1 (`org-comms`, `19099617980159`)**: Private Control Plane (`rest-control-plane`, zero intents, `ADMINISTRATOR` required by REST v10 `PATCH /guilds/{id}` for native `COMMUNITY` + `rules_channel_id`).
- **Tier 2 (`org-community`, `19028852730944`)**: Modular Gateway Bot (`GUILD_MEMBERS` intent only) for `GUILD_MEMBER_ADD` welcomes (`#member-arrivals`) and `GUILD_MEMBER_REMOVE` audit trails (`#member-audit`).
- **Tier 3 (`org-ops`, `2147568640`)**: Serverless HTTP Interactions Bot (Ed25519 Cloudflare Worker) for internal `/status`, `/drift`, `/pr`, `/deploy`.

## Canonical Role Hierarchy (Mirrors `tupynambalucas-dev` GitHub Teams)

- `Owner` -> `tupynambalucas-org-comms` -> `Lead Architects` (`lead-architects`) -> `Security Managers` (`security-managers`) -> `Infra & DevOps` (`infra-ops`) -> `Core Engineers` (`core-engineers`) -> `Creative Team` (`creative-team`) -> `Technical Writers` (`technical-writers`) -> `Contractors` (`contractors`) -> `@everyone`.

## Canonical 7-Category Enterprise Topology (`tupynambalucas.dev`)

- **`COMMUNITY & RULES`** (Top, Public read-only): `#rules-and-conduct` (native `rules_channel_id`, Contributor Covenant v2.1), `#announcements`, `#releases-and-changelog`, `#member-arrivals`.
- **`COMMUNITY`** (Public read/write): `#general`, `#support`, `#ideas-and-showcase`, Voice `Community Lounge`.
- **`PARTNERS & CONTRACTORS`** (Private: `Owner`, `Lead Architects`, `Core Engineers`, `Creative Team`, `Contractors`): `#partner-sync`, `#external-deliverables`, Voice `Partner Huddle`.
- **`ENGINEERING`** (Internal: all GitHub teams except `Contractors`): `#engineering-general`, `#architecture-rfc`, `#core-development`, `#infra-and-cloud`, `#security-ops` (restricted to SecOps/Infra/Leads), `#design-and-brand`, `#docs-and-content`.
- **`OPERATIONS`** (Private RBAC + Live Webhooks — NEVER delete these 5 webhook channel IDs):
  - `#identity-alerts` (`DISCORD_WEBHOOK_IDENTITY`, native `public_updates_channel_id`), `#security-gates` (`DISCORD_WEBHOOK_SECURITY`), `#deployments` (`DISCORD_WEBHOOK_DEPLOYS`), `#pull-requests` (`DISCORD_WEBHOOK_PRS`), `#contact-inbox` (`DISCORD_WEBHOOK_CONTACT`), `#member-audit` (`GUILD_MEMBER_ADD`/`REMOVE` audit log).
- **`VOICE & HUDDLES`** (Internal tiered Voice): `Daily Standup`, `Pair Programming`, `Design & Docs Studio`, `Incident War Room` (Ops/Security/Leads only).
- **`EXECUTIVE & LEADERSHIP`** (Secret highest clearance — `Owner` + `Lead Architects` only; `Security Managers` on `#audit-and-governance` only): `#leadership-sync`, `#strategy-and-roadmap`, `#audit-and-governance`, Voice `Executive Boardroom`.

## Idempotent Provisioning Workflow (MCP + REST API Fallback)

1. Run `discord_list_roles`, `discord_list_channels`, and `discord_audit_permissions` (or `node scripts/discord-api.mjs GET /guilds/{guildId}/channels`).
2. Sync team roles (`discord_create_role`, `discord_reorder_roles`) against `gh api /orgs/tupynambalucas-dev/teams`.
3. Provision private categories (`denyEveryoneView: true`), preserve all 5 `OPERATIONS` webhook channel IDs, and enable native Discord Community via `discord_enable_community` (or `node scripts/discord-api.mjs enable-community ...`).
4. Pass `reason` on mutating calls and require explicit human approval before `dryRun: false` on any destructive tool.
