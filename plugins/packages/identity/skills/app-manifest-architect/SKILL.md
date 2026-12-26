---
name: app-manifest-architect
description: "Authors and audits typed app.config.ts definitions (GitHub, GCP, Discord, Meta), descriptions, and directory sync in foundation/identity/."
---

# App Manifest Architect (`app-manifest-architect`)

Governs declarative typed application definitions in `foundation/identity/apps/{github,github-oauth,gcloud,discord,meta}/<slug>/` and GitOps directory sync in `foundation/identity/directory/`.

## 1. When to Use

Activate this skill when:
- Creating, renaming, or updating any app under `foundation/identity/apps/{github,github-oauth,gcloud,discord,meta}/<slug>/`.
- Authoring `app.config.ts` (`defineApp()` / Zod v4 `UnifiedAppDefinitionSchema`), pure Markdown `description.md`, or Archetype D `README.md`.
- Updating `foundation/identity/directory/mapping.yaml` or `sync-groups.mjs` (keyless GitHub Teams -> Cloud Identity Groups reconciler).
- Debugging `@tupynambalucas-dev/identity-core` / `@tupynambalucas-dev/identity-apps` build or drift errors.

## 2. Core Invariants (3-File App Anatomy — No Per-App `AGENTS.md`)

Every app directory MUST follow [references/app-anatomy-standard.md](./references/app-anatomy-standard.md) with **exactly 3 files** (never create Layer-4+ per-app `AGENTS.md` or legacy `manifest.json`; all apps are governed by `foundation/identity/apps/AGENTS.md`):

1. **`app.config.ts` (Typed `defineApp()` Contract)**:
   - Discriminated by `provider: 'github' | 'github-oauth' | 'gcloud' | 'discord' | 'meta'` and `scope: 'org' | 'saas' | 'client' | 'oss' | 'dev'`.
   - Declares `summary` directly inside `app.config.ts` and `config.authentication: 'private-key' | 'workload-federation' | 'oauth-user'` for GitHub Apps.
   - Compiled by `@tupynambalucas-dev/identity-core` (`compilers.ts`) and exported by `@tupynambalucas-dev/identity-apps` (`ALL_APPS`, `GITHUB_APPS`, `GITHUB_OAUTH_APPS`, `GCLOUD_APPS`, `DISCORD_APPS`, `META_APPS`, `getCompiledProviderManifest`).
2. **`description.md` (100% Pure GFM Markdown)**:
   - Pure GFM Markdown (`en-US`, zero emojis, **no** `<!-- portal-summary: ... -->` HTML comments), embedded at build time via `scripts/embed-descriptions.mjs`.
3. **`README.md` (Archetype D Technical Spec)**:
   - Enforces `readme-architect` Archetype D (`en-US`, zero emojis, no duplication of `description.md` prose).
4. **Immutable Identities & Keyless Directory Plane**:
   - GitHub: record `portal.fallbackAppId` (string), `portal.botUserId` (numeric), `canOpenAutomatedPrs` / `isPrApprover`. For keyless OIDC apps (`org-directory`, App `6405702`), set `config.authentication: 'workload-federation'` and `default_permissions: { members: 'read', metadata: 'read' }`.
   - Discord: record numeric `application_id`, `team_id` (`1582260665576587364`), `permissions_bitfield`, `oauth_scopes`, `public_bot: false`, `hosting_mode`, and `tags`.

## 3. Provider Guardrails

- **GitHub Apps**: `config.name <= 34` chars, never end with `-bot`; forbid `installation`/`installation_repositories` in `default_events` and `team_discussions` in `default_permissions`; point URLs to `identity-portal.tupynambalucas.dev`.
- **Discord Bots**: `config.app_name` strictly **2 to 32 chars**; `public_bot: false`; `ADMINISTRATOR` exclusively on Tier 1 (`org-comms`).
- **Google Cloud & Meta**: Point `/terms`, `/privacy`, and `/data-deletion` (Meta) to `identity-portal.tupynambalucas.dev`; isolate `tupynambalucas-sso` (SSO/WIF only) from `tupynambalucas-workspace` (Workspace/MCP runtime).

## 4. Verification Commands

```bash
pnpm --dir foundation --filter @tupynambalucas-dev/identity-core build
pnpm --dir foundation --filter @tupynambalucas-dev/identity-apps build
pnpm --dir foundation --filter @tupynambalucas-dev/identity-portal-api test
node --test foundation/identity/directory/sync-groups.test.mjs
```
