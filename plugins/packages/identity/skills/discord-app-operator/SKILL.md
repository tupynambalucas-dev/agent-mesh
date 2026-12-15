---
name: discord-app-operator
description: "Provisions Discord Bot Applications via Developer Portal onboarding and reconciles metadata via PATCH /applications/@me."
---

# Discord App Operator (`discord-app-operator`)

Authoritative playbook for creating, securing, and maintaining organizational Discord Bot Applications (`foundation/identity/apps/discord/<slug>/`) under the Serverless Edge architecture (`REST API v10` + `HTTP Interactions Ed25519`).

## 1. Platform Capabilities Matrix (Discord OpenAPI v10)

| Lifecycle Stage | Mechanism | Automation Level |
| :--- | :--- | :---: |
| **Day-0 App Creation** | Discord Developer Portal (`https://discord.com/developers/applications`) — no public `POST /applications` endpoint exists. | Manual (1-time) |
| **Day-2 Metadata & Install Params** | `PATCH /applications/@me` via `pnpm --filter @tupynambalucas-dev/identity-portal-api reconcile:discord` (`description`, `tags`, `install_params`, `integration_types_config`, `interactions_endpoint_url`). | **100% GitOps on `main`** |
| **Day-2 Slash Commands (Phase 6A)** | `PUT /applications/{id}/guilds/{guild_id}/commands` (idempotent bulk overwrite). | **100% GitOps on `main`** |
| **UI-Only Fields Drift Audit** | `GET /applications/@me` via Identity Portal (`name`, `terms_of_service_url`, `privacy_policy_url`, `bot_public`, `guild_members_intent`, `team_owner`). | **Automated Drift Alert** |
| **Developer Teams & Verification** | Discord exposes **no public REST API** for Developer Portal Teams CRUD, app transfers, or app verification (protected by 2FA web session; private bots `< 100` guilds do not undergo App Verification). | Manual (Read-Only `team` Audit via API) |

## 2. Hard Guardrails

1. **Onboarding Pillar**: Select **"Build a bot"** ONLY (never **Discord Social SDK** for games or **Embedded App SDK** for Activities).
2. **Name Length Constraint**: Discord strictly enforces **2 to 32 characters** (`DiscordManifestPayloadSchema` enforces `.min(2).max(32)`).
3. **Security Posture & `Public Bot: OFF` Prerequisite**:
   - Assign all organizational bots to Discord Developer Team **`tupynambalucas.dev`** (`team_id: 1582260665576587364`).
   - On **Installation** tab FIRST: set **User Install: OFF**, **Guild Install: ON**, and **Install Link: None** (`integration_types_config: {"0": {}}`), save, and ONLY THEN set **Public Bot: OFF** on the **Bot** tab (Discord rejects `bot_public: false` if any default install link exists).
   - Keep `Requires OAuth2 Code Grant: OFF` and Privileged Gateway Intents **OFF** (`Presence`, `Message Content` always OFF; enable `GUILD_MEMBERS` **exclusively** on Tier 2 `org-community`).
4. **Modular 3-App Separation of Duties (`foundation/identity/apps/discord/`)**:
   - **Tier 1 (`org-comms`, `19099617980159`)**: Private Control Plane (`rest-control-plane`, zero intents, includes `ADMINISTRATOR` required by REST v10 `PATCH /guilds/{id}` to enable native `COMMUNITY` + `rules_channel_id` + server description).
   - **Tier 2 (`org-community`, `19028852730944`)**: Modular Gateway Bot (`GUILD_MEMBERS` intent ONLY) for `GUILD_MEMBER_ADD`/`GUILD_MEMBER_REMOVE` member lifecycle, onboarding, threads, and events (zero Admin/Manage Guild/Manage Roles).
   - **Tier 3 (`org-ops`, `2147568640`)**: Serverless HTTP Interactions Bot (Ed25519 Cloudflare Worker, zero intents) for internal `/status`, `/drift`, `/pr`, `/deploy`.
5. **Credential Isolation**: Store `DISCORD_BOT_TOKEN` only in Infisical (`Platform Infrastructure` -> `/communications/discord`), `org/.env` (`@tupynambalucas-dev/mcp-discord`), and `foundation` GitOps secret/Identity Portal Worker — **never** inject into `tupynambalucas-communications-notifications`.

## 3. Execution & Verification

```bash
# Reconcile editable fields via PATCH /applications/@me (reads DISCORD_BOT_TOKEN from env/Infisical)
infisical run --projectId 134783dd-8a83-4dfc-9fd5-979b52bed86d --env prod --path /communications/discord -- \
  pnpm --dir foundation --filter @tupynambalucas-dev/identity-portal-api reconcile:discord
```

Read [references/discord-developer-portal-guide.md](./references/discord-developer-portal-guide.md) for the exact tab-by-tab Developer Portal checklist (fields to fill, fields auto-reconciled, and tabs to ignore).
