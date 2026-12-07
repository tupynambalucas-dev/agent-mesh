# `@tupynambalucas-dev/mcp-discord`

Sovereign, token-efficient Discord REST API v10 MCP server for `tupynambalucas.dev`:
- **Zero Gateway / Zero Privileged Intents**: 100% stateless REST v10 over native `fetch` via `@tupynambalucas-dev/mcp-core-communications`.
- **Modular Toolsets (`DISCORD_MCP_TOOLSETS` / `--toolsets`)**: default `ops` (`14` tools, `~3.2k` tokens); optional `roles`, `community`, `moderation`, `commands`, `catalog` (or `all`).
- **Read-Only Mode (`DISCORD_MCP_READ_ONLY=true` / `--read-only`)**: exposes only `readOnlyHint: true` tools.
- **3 Read-Only MCP Resources**: `discord://guild/summary`, `discord://guild/channels`, `discord://guild/roles`.
- **Enterprise Safety Layer**: `DISCORD_ALLOWED_GUILDS`, Bot Self-Lockout Prevention, `dryRun: true` defaults on destructive actions, dangerous-permission guard (`ADMINISTRATOR`/`MANAGE_GUILD`), `X-Audit-Log-Reason`, Zero-Emoji, and `allowed_mentions: { parse: [] }`.

## Environment Variables

- `DISCORD_BOT_TOKEN` (required for API calls)
- `DISCORD_GUILD_ID` (default guild ID for `tupynambalucas.dev`)
- `DISCORD_ALLOWED_GUILDS` (optional CSV allow-list; defaults to `DISCORD_GUILD_ID`)
- `DISCORD_MCP_TOOLSETS` (default: `ops`)
- `DISCORD_MCP_READ_ONLY` (default: `false`)
- `DISCORD_ALLOW_DANGEROUS_PERMS` (default: `false`)
