---
name: app-manifest-architect
description: "Authors and audits multi-provider App manifests (GitHub, GCP, Discord, Meta), descriptions, and READMEs in foundation/identity/apps/."
---

# App Manifest Architect (`app-manifest-architect`)

Governs declarative application specifications across `foundation/identity/apps/{github,gcloud,discord,meta}/<slug>/`.

## 1. When to Use

Activate this skill when:
- Creating, renaming, or updating any app under `foundation/identity/apps/{github,gcloud,discord,meta}/<slug>/`.
- Authoring `manifest.json` (Zod `UnifiedAppManifestSchema`), `description.md`, or Archetype D `README.md`.
- Debugging Zod schema validation errors, `generate-registry.ts` build failures, or drift reports.

## 2. Core Invariants (3-File App Anatomy — No Per-App `AGENTS.md`)

Every app directory MUST follow [references/app-anatomy-standard.md](./references/app-anatomy-standard.md) with **exactly 3 files** (never create a Layer-4+ per-app `AGENTS.md` inside `apps/<provider>/<slug>/`; all declarative app manifests are governed by the Layer-3 Catalog router `foundation/identity/apps/AGENTS.md` and documented in `foundation/identity/apps/README.md` under the 3-Layer Ceiling):

1. **`manifest.json` (Unified Zod v4 Contract)**:
   - Discriminated by `"provider": "github" | "gcloud" | "discord" | "meta"` and `"scope": "org" | "saas" | "client" | "oss" | "dev"`.
   - `generate-registry.ts` validates against `UnifiedAppManifestSchema` and projects `GITHUB_APP_TIERS`, `DISCORD_APP_TIERS`, `META_APP_TIERS`, and `PORTAL_APPS_CATALOG`.
2. **`description.md` (Canonical GFM + Portal Summary)**:
   - Starts with `<!-- portal-summary: <summary> -->` followed by the 5-part GFM Markdown anatomy (`en-US`, zero emojis).
3. **`README.md` (Archetype D Technical Spec)**:
   - Enforces `readme-architect` Archetype D (`en-US`, zero emojis, no duplication of `description.md` prose).
4. **Immutable Identities**:
   - GitHub: record numeric `Bot User ID` (`portal.botUserId`) and `canOpenAutomatedPrs` / `isPrApprover`.
   - Discord: record numeric `application_id`, `team_id` (`1582260665576587364` for `tupynambalucas.dev`), `permissions_bitfield`, `oauth_scopes`, `public_bot: false`, `hosting_mode`, `interactions_endpoint_url` (when `http-interactions`), and `tags`.

## 3. Provider Name & Manifest Guardrails

- **GitHub Apps**: `github.name` max **34 chars**, never end with `-bot`; forbid `installation`/`installation_repositories` in `default_events` and `team_discussions` in `default_permissions`; point `url`, `redirect_url`, and `hook_attributes.url` to `identity-portal.tupynambalucas.dev`.
- **Discord Bots**: `discord.app_name` strictly **2 to 32 chars** (enforced by `DiscordManifestPayloadSchema`); `public_bot: false`; `team_id` pinned to `1582260665576587364`; restrict `ADMINISTRATOR` exclusively to Tier 1 Control Plane (`org-comms`, required by REST v10 `PATCH /guilds/{id}` for native `COMMUNITY`), strictly forbidding `Administrator`/`Manage Guild`/`Manage Roles` on Tier 2 (`org-community`) and Tier 3 (`org-ops`); point `/terms` and `/privacy` to `identity-portal.tupynambalucas.dev`.
- **Google Cloud & Meta**: Point compliance URLs (`terms`, `privacy`, and `data-deletion` for Meta) to `identity-portal.tupynambalucas.dev`.

## 4. Verification Commands

```bash
pnpm --dir foundation --filter @tupynambalucas-dev/identity-portal-core build
pnpm --dir foundation --filter @tupynambalucas-dev/identity-portal-api test
node plugins/packages/identity/skills/github-app-operator/scripts/audit-apps.js
```
