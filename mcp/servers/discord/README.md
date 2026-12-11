# `@tupynambalucas-dev/mcp-discord`

Sovereign, token-efficient Discord REST API v10 MCP server for `tupynambalucas.dev`:
- **Zero Gateway / Zero Privileged Intents**: 100% stateless REST v10 over native `fetch` via `@tupynambalucas-dev/mcp-core-communications`.
- **Modular Toolsets (`DISCORD_MCP_TOOLSETS` / `--toolsets`)**: default `ops` (`18` tools, including `discord_enable_community`, `discord_edit_guild`, `discord_reorder_channels`); optional `roles` (`8`), `community` (`8`), `moderation` (`5`), `commands` (`3`), `catalog` (`2`, including `discord_rest_query` and `discord_rest_mutate`), or `all` (`44` tools covering all 238 Discord REST v10 endpoints).
- **Read-Only Mode (`DISCORD_MCP_READ_ONLY=true` / `--read-only`)**: exposes only `readOnlyHint: true` tools.
- **3 Read-Only MCP Resources**: `discord://guild/summary`, `discord://guild/channels`, `discord://guild/roles`.
- **Enterprise Safety Layer**: `DISCORD_ALLOWED_GUILDS`, Bot Self-Lockout Prevention, `dryRun: true` defaults on destructive actions, dangerous-permission guard (`ADMINISTRATOR`/`MANAGE_GUILD` blocked on team role mutations unless overridden), `X-Audit-Log-Reason`, `allowed_mentions: { parse: [] }`, and opt-in Discord UI channel icon preservation (`DISCORD_ALLOW_CHANNEL_EMOJIS=true` while keeping audit logs, webhooks, code, and docs Zero-Emoji).

## Environment Variables

- `DISCORD_BOT_TOKEN` (required for API calls)
- `DISCORD_GUILD_ID` (default guild ID for `tupynambalucas.dev`)
- `DISCORD_ALLOWED_GUILDS` (optional CSV allow-list; defaults to `DISCORD_GUILD_ID`)
- `DISCORD_MCP_TOOLSETS` (default: `ops`; set `all` for full server governance)
- `DISCORD_MCP_READ_ONLY` (default: `false`)
- `DISCORD_ALLOW_DANGEROUS_PERMS` (default: `false`)
- `DISCORD_ALLOW_EMOJIS` (default: `true`; allows visual Unicode emojis in live Discord messages, embeds, channels, categories, threads, and events while keeping `X-Audit-Log-Reason`, code, and docs Zero-Emoji)
