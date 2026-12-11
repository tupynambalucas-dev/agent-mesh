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
| **UI-Only Fields Drift Audit** | `GET /applications/@me` via Identity Portal (`name`, `terms_of_service_url`, `privacy_policy_url`, `bot_public`). | **Automated Drift Alert** |

## 2. Hard Guardrails

1. **Onboarding Pillar**: Select **"Build a bot"** ONLY (never **Discord Social SDK** for games or **Embedded App SDK** for Activities).
2. **Name Length Constraint**: Discord strictly enforces **2 to 32 characters** (`DiscordManifestPayloadSchema` enforces `.min(2).max(32)`).
3. **Security Posture**: `Public Bot: OFF`, `Requires OAuth2 Code Grant: OFF`, all 3 **Privileged Gateway Intents** (`Presence`, `Server Members`, `Message Content`) **OFF**, and **Installation Context = Guild Install ONLY** (`User Install: OFF`).
4. **Enterprise Control-Plane Bitfield (`19099617980151` for `org-comms`)**: Grants 31 explicit server governance permissions (`MANAGE_CHANNELS`, `MANAGE_GUILD`, `MANAGE_ROLES`, `MANAGE_WEBHOOKS`, `VIEW_AUDIT_LOG`, `VIEW_CHANNEL`, `SEND_MESSAGES`, `MANAGE_MESSAGES`, `EMBED_LINKS`, `ATTACH_FILES`, `READ_MESSAGE_HISTORY`, `ADD_REACTIONS`, `CREATE_INSTANT_INVITE`, `KICK_MEMBERS`, `BAN_MEMBERS`, `MODERATE_MEMBERS`, `MANAGE_NICKNAMES`, `MANAGE_GUILD_EXPRESSIONS`, `MANAGE_EVENTS`, `CREATE_EVENTS`, `MANAGE_THREADS`, `CREATE_PUBLIC_THREADS`, `CREATE_PRIVATE_THREADS`, `SEND_MESSAGES_IN_THREADS`, `USE_APPLICATION_COMMANDS`, `CONNECT`, `SPEAK`, `STREAM`, `MUTE_MEMBERS`, `DEAFEN_MEMBERS`, `MOVE_MEMBERS`) without granting blanket `Administrator`. Place the managed bot role directly below `Owner` in Server Settings.
5. **Credential Isolation**: Store `DISCORD_BOT_TOKEN` only in Infisical (`Platform Infrastructure` -> `/communications/discord`), `org/.env` (`@tupynambalucas-dev/mcp-discord`), and `foundation` GitOps secret/Identity Portal Worker — **never** inject into `tupynambalucas-communications-notifications`.

## 3. Execution & Verification

```bash
# Reconcile editable fields via PATCH /applications/@me (reads DISCORD_BOT_TOKEN from env/Infisical)
infisical run --projectId 134783dd-8a83-4dfc-9fd5-979b52bed86d --env prod --path /communications/discord -- \
  pnpm --dir foundation --filter @tupynambalucas-dev/identity-portal-api reconcile:discord
```

Read [references/discord-developer-portal-guide.md](./references/discord-developer-portal-guide.md) for the exact tab-by-tab Developer Portal checklist (fields to fill, fields auto-reconciled, and tabs to ignore).
