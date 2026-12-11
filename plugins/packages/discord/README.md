# Discord Domain Plugin (`@tupynambalucas-dev/plugin-discord`)

Sovereign Antigravity and Claude Code plugin for `tupynambalucas.dev` providing stateless Discord REST API v10 control-plane operations (`tupynambalucas-org-communications`) with modular toolsets, RBAC self-lockout prevention, `dryRun` gates, and 3 read-only MCP resources.

## Architecture Standard (Serverless Edge & Zero Gateway)

- **Portal Pillar**: Select **"Build a bot"** in the Discord Developer Portal onboarding (do **not** select Discord Social SDK — which is a C++/Unity/Unreal client SDK for video games — or Embedded App SDK / Activities).
- **Control Plane (Now)**: Stateless REST API v10 via `@tupynambalucas-dev/mcp-discord` (`https://discord.com/api/v10`, zero Gateway WebSocket, zero Privileged Intents, zero 24/7 hosting).
- **Data Plane (`platform/communications/notifications`)**: Channel-scoped Incoming Webhooks only — never inject `DISCORD_BOT_TOKEN` into `notifications/`.
- **Interactive Commands (Phase 6A — `platform/communications/discord`)**: Serverless HTTP Interactions Endpoint on Cloudflare Workers using `discord-api-types/v10` + `discord-interactions` (`verifyKey` Ed25519 signature validation).

## Skills

| Skill | Purpose |
| :--- | :--- |
| [`discord-ops-operator`](./skills/discord-ops-operator/SKILL.md) | Provision and audit `tupynambalucas.dev` private `Operations` RBAC, channels, and scoped webhooks. |
| [`discord-community-operator`](./skills/discord-community-operator/SKILL.md) | Manage public `Community` channels, roles, threads, scheduled events, AutoMod, and slash commands. |

## Setup & Bot Provisioning

1. **Create the Application** at `https://discord.com/developers/applications`:
   - If prompted on onboarding, select **"Build a bot"** only.
   - Click **New Application** -> `tupynambalucas-org-communications`.
   - Set **Terms of Service URL** (`https://identity-portal.tupynambalucas.dev/terms`) and **Privacy Policy URL** (`https://identity-portal.tupynambalucas.dev/privacy`).
2. **Configure Installation & Bot**:
   - Under **Installation**: enable **Guild Install** only (`User Install: OFF`).
   - Under **Bot**: set **Public Bot: OFF**, keep all 3 **Privileged Gateway Intents** (`Presence`, `Server Members`, `Message Content`) **OFF**, click **Reset Token**, and copy `DISCORD_BOT_TOKEN`.
3. **Invite to `tupynambalucas.dev` with Canonical `ops` Bitfield (`805325968`)**:
   - Grants strictly `MANAGE_CHANNELS` (`16`), `VIEW_AUDIT_LOG` (`128`), `VIEW_CHANNEL` (`1024`), `SEND_MESSAGES` (`2048`), `EMBED_LINKS` (`16384`), `MANAGE_ROLES` (`268435456` — required by Discord REST v10 for `PUT /channels/{id}/permissions/{overwrite}`), and `MANAGE_WEBHOOKS` (`536870912`). Never grant `Administrator` or `Manage Guild`.
   ```text
   https://discord.com/oauth2/authorize?client_id=<APPLICATION_ID>&permissions=805325968&integration_type=0&scope=bot%20applications.commands
   ```
4. **Store Credentials**:
   - Save `DISCORD_BOT_TOKEN` and `DISCORD_GUILD_ID` in Infisical (`Platform Infrastructure` -> `/communications/discord` in `prod` and `dev`) and in your local gitignored `org/.env` (loaded automatically by `scripts/launcher.cjs`).

## Environment Variables

| Variable | Required | Default | Purpose |
| :--- | :---: | :--- | :--- |
| `DISCORD_BOT_TOKEN` | Yes | — | Bot token from Infisical `/communications/discord` (control plane only). |
| `DISCORD_GUILD_ID` | Yes | — | Target server ID for `tupynambalucas.dev`. |
| `DISCORD_ALLOWED_GUILDS` | No | `DISCORD_GUILD_ID` | CSV allow-list restricting all MCP calls to approved guild IDs. |
| `DISCORD_MCP_TOOLSETS` | No | `ops` | Enabled toolsets (`ops`, `roles`, `community`, `moderation`, `commands`, `catalog`, or `all`). |
| `DISCORD_MCP_READ_ONLY` | No | `false` | Restricts exposed MCP tools to `readOnlyHint: true`. |
| `DISCORD_ALLOW_DANGEROUS_PERMS` | No | `false` | Keeps `ADMINISTRATOR` and `MANAGE_GUILD` blocked on role mutations. |

## License

Licensed under [Apache License 2.0](./LICENSE). Copyright (c) 2026 tupynambalucas.dev.
