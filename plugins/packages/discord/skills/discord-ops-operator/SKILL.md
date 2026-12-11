---
name: discord-ops-operator
description: Provision and audit Discord categories, RBAC channels, and scoped webhooks on tupynambalucas.dev via @tupynambalucas-dev/mcp-discord (REST v10).
---

# Discord Operations Operator (`tupynambalucas.dev`)

Use this skill to manage the enterprise `tupynambalucas.dev` Discord server (GitHub-mirrored team roles, secret Executive/Leadership channels, Operations RBAC, Engineering, Partners, Community, and tiered Voice) using `@tupynambalucas-dev/mcp-discord` (`tupynambalucas-org-comms`, SSOT in `foundation/identity/apps/discord/org-comms/manifest.json`, bitfield `19099617980151`).

## Canonical Role Hierarchy (Mirrors `tupynambalucas-dev` GitHub Teams)

- `Owner` -> `Lead Architects` (`lead-architects`) -> `Security Managers` (`security-managers`) -> `Infra & DevOps` (`infra-ops`) -> `Core Engineers` (`core-engineers`) -> `Creative Team` (`creative-team`) -> `Technical Writers` (`technical-writers`) -> `Contractors` (`contractors`) -> `@everyone`.

## Canonical 7-Category Enterprise Topology (`tupynambalucas.dev`)

- **`INFORMATION`** (Public read-only): `#welcome-and-rules`, `#announcements`, `#releases-and-changelog`, `#member-arrivals`.
- **`COMMUNITY`** (Public read/write): `#general`, `#support`, `#ideas-and-showcase`, Voice `Community Lounge`.
- **`PARTNERS & CONTRACTORS`** (Private: `Owner`, `Lead Architects`, `Core Engineers`, `Creative Team`, `Contractors`): `#partner-sync`, `#external-deliverables`, Voice `Partner Huddle`.
- **`ENGINEERING`** (Internal: all GitHub teams except `Contractors`): `#engineering-general`, `#architecture-rfc`, `#core-development`, `#infra-and-cloud`, `#security-ops` (restricted to SecOps/Infra/Leads), `#design-and-brand`, `#docs-and-content`.
- **`OPERATIONS`** (Private RBAC + Live Webhooks — NEVER delete these 5 channel IDs):
  - `#identity-alerts` -> `DISCORD_WEBHOOK_IDENTITY` (app drift pointers)
  - `#security-gates` -> `DISCORD_WEBHOOK_SECURITY` (Secret Scanning, Dependabot, `org-guardian`)
  - `#deployments` -> `DISCORD_WEBHOOK_DEPLOYS` (Cloudflare Workers deploys, releases)
  - `#pull-requests` -> `DISCORD_WEBHOOK_PRS` (open PRs, 7-Gate PR Checks)
  - `#contact-inbox` -> `DISCORD_WEBHOOK_CONTACT` (website contact form + `HUMAN_HANDOFF`)
- **`VOICE & HUDDLES`** (Internal tiered Voice): `Daily Standup`, `Pair Programming`, `Design & Docs Studio`, `Incident War Room` (Ops/Security/Leads only).
- **`EXECUTIVE & LEADERSHIP`** (Secret highest clearance — `Owner` + `Lead Architects` only; `Security Managers` on `#audit-and-governance` only): `#leadership-sync`, `#strategy-and-roadmap`, `#audit-and-governance`, Voice `Executive Boardroom`.

## Idempotent Provisioning Workflow

1. Run `discord_list_roles`, `discord_list_channels`, and `discord_audit_permissions` to inspect current topology and privacy posture.
2. Create or update roles (`discord_create_role`, `discord_edit_role`, `discord_reorder_roles`) mirroring `gh api /orgs/tupynambalucas-dev/teams`.
3. Provision private categories with `denyEveryoneView: true` and explicit role overwrites (`discord_set_permission_overwrite`, `discord_reorder_channels`).
4. Preserve existing `OPERATIONS` channel IDs in-place so all 5 `DISCORD_WEBHOOK_*` bindings remain intact.
5. Pass `reason` on mutating calls for Discord Audit Log traceability, and require explicit human approval before `dryRun: false` on any destructive tool.
