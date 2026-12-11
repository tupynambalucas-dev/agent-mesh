# Discord Domain Plugin (`@tupynambalucas-dev/plugin-discord`)

Sovereign Antigravity and Claude Code plugin for `tupynambalucas.dev` providing stateless Discord REST API v10 control-plane operations (`tupynambalucas-org-comms`) with modular toolsets, RBAC self-lockout prevention, `dryRun` gates, and 3 read-only MCP resources.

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
   - Click **New Application** -> `tupynambalucas-org-comms`.
   - Set **Terms of Service URL** (`https://identity-portal.tupynambalucas.dev/terms`) and **Privacy Policy URL** (`https://identity-portal.tupynambalucas.dev/privacy`).
2. **Configure Installation & Bot**:
   - Under **Installation**: enable **Guild Install** only (`User Install: OFF`).
   - Under **Bot**: set **Public Bot: OFF**, keep all 3 **Privileged Gateway Intents** (`Presence`, `Server Members`, `Message Content`) **OFF**, click **Reset Token**, and copy `DISCORD_BOT_TOKEN`.
3. **Invite Tier 1 Control Plane (`tupynambalucas-org-comms`) with Full-Authority Bitfield (`19099617980159`)**:
   - Grants `ADMINISTRATOR` + 31 explicit governance permissions (`19099617980159`). `ADMINISTRATOR` is required by Discord REST API v10 `PATCH /guilds/{id}` to enable native `COMMUNITY` mode, bind `rules_channel_id`, and set guild description. Keep `tupynambalucas-org-comms` private (`Public Bot: OFF`, `Guild Install` only, zero Privileged Intents, isolated in Infisical `/communications/discord`) and place its managed role directly below `Owner` in **Server Settings -> Roles**. Modular Tier 2 (`tupynambalucas-org-community`, `19028852730944`) and Tier 3 (`tupynambalucas-org-ops`, `2147568640`) bots stay strictly least-privilege.
   ```text
   https://discord.com/oauth2/authorize?client_id=<APPLICATION_ID>&permissions=19099617980159&integration_type=0&scope=bot%20applications.commands
   ```
4. **Dual Execution Mode (MCP Primary + Direct REST API v10 Fallback)**:
   - **MCP (`@tupynambalucas-dev/mcp-discord`)**: 44 tools (`DISCORD_MCP_TOOLSETS=all`), including `discord_enable_community`, `discord_reorder_channels`, `discord_reorder_roles`, and `discord_rest_mutate`.
   - **Direct REST API CLI (`./scripts/discord-api.mjs`)**: Zero-leak fallback when operating from terminal or batch scripts:
     ```bash
     node ./scripts/discord-api.mjs enable-community --rules 1580973582752682045 --updates 1580973568941105253 --description "Official engineering, operations, and community hub for tupynambalucas.dev."
     ```
5. **Store Credentials**:
   - Save `DISCORD_BOT_TOKEN` and `DISCORD_GUILD_ID` in Infisical (`Platform Infrastructure` -> `/communications/discord` in `prod` and `dev`) and in your local gitignored `org/.env` (loaded automatically by `scripts/launcher.cjs`).

## Environment Variables

| Variable | Required | Default | Purpose |
| :--- | :---: | :--- | :--- |
| `DISCORD_BOT_TOKEN` | Yes | — | Bot token from Infisical `/communications/discord` (control plane only). |
| `DISCORD_GUILD_ID` | Yes | — | Target server ID for `tupynambalucas.dev`. |
| `DISCORD_ALLOWED_GUILDS` | No | `DISCORD_GUILD_ID` | CSV allow-list restricting all MCP calls to approved guild IDs. |
| `DISCORD_MCP_TOOLSETS` | No | `ops` | Enabled toolsets (`ops`, `roles`, `community`, `moderation`, `commands`, `catalog`, or `all`). |
| `DISCORD_MCP_READ_ONLY` | No | `false` | Restricts exposed MCP tools to `readOnlyHint: true`. |
| `DISCORD_ALLOW_DANGEROUS_PERMS` | No | `false` | Keeps `ADMINISTRATOR` and `MANAGE_GUILD` blocked on team role mutations. |
| `DISCORD_ALLOW_EMOJIS` | No | `true` | Allows restrained visual Unicode emojis in live Discord UI (channels, categories, rules, announcements, embeds) while keeping code, docs, and audit logs Zero-Emoji. |

## License

Licensed under [Apache License 2.0](./LICENSE). Copyright (c) 2026 tupynambalucas.dev.
