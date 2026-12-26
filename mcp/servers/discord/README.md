# Discord Control Plane MCP Server (`@tupynambalucas-dev/mcp-discord`)

Sovereign, token-efficient Discord REST API v10 MCP server (`dist/bin.cjs` Stdio + `dist/index.cjs` HTTP) for `tupynambalucas.dev`, built on [`@tupynambalucas-dev/mcp-core-communications`](../../core/communications/README.md).

---

## 1. Capabilities & Safety Layer

- **Zero Gateway / Zero Privileged Intents**: 100% stateless REST v10 over native `fetch` via `@tupynambalucas-dev/mcp-core-communications`.
- **Modular Toolsets (`DISCORD_MCP_TOOLSETS` / `--toolsets`)**: default `ops` (`18` tools, including `discord_enable_community`, `discord_edit_guild`, `discord_reorder_channels`); optional `roles` (`8`), `community` (`8`), `moderation` (`5`), `commands` (`3`), `catalog` (`2`, including `discord_rest_query` and `discord_rest_mutate`), or `all` (`44` tools covering all 238 Discord REST v10 endpoints).
- **Read-Only Mode (`DISCORD_MCP_READ_ONLY=true` / `--read-only`)**: exposes only `readOnlyHint: true` tools.
- **3 Read-Only MCP Resources**: `discord://guild/summary`, `discord://guild/channels`, `discord://guild/roles`.
- **Enterprise Safety Layer**: `DISCORD_ALLOWED_GUILDS`, Bot Self-Lockout Prevention, `dryRun: true` defaults on destructive actions, dangerous-permission guard (`ADMINISTRATOR`/`MANAGE_GUILD` blocked on team role mutations unless overridden), `X-Audit-Log-Reason`, `allowed_mentions: { parse: [] }`, and opt-in Discord UI channel icon preservation (`DISCORD_ALLOW_CHANNEL_EMOJIS=true` while keeping audit logs, webhooks, code, and docs Zero-Emoji).

---

## 2. Environment Variables

- `DISCORD_BOT_TOKEN`: Required Discord Bot token for REST API v10 calls.
- `DISCORD_GUILD_ID`: Default guild ID for `tupynambalucas.dev`.
- `DISCORD_ALLOWED_GUILDS`: Optional CSV allow-list; defaults to `DISCORD_GUILD_ID`.
- `DISCORD_MCP_TOOLSETS`: Enabled toolsets (default: `ops`; set `all` for full server governance).
- `DISCORD_MCP_READ_ONLY`: Restricts server to read-only tools when `true` (default: `false`).
- `DISCORD_ALLOW_DANGEROUS_PERMS`: Permits `ADMINISTRATOR`/`MANAGE_GUILD` role mutations when `true` (default: `false`).
- `DISCORD_ALLOW_EMOJIS`: Allows visual Unicode emojis in live Discord messages, embeds, channels, categories, threads, and events while keeping `X-Audit-Log-Reason`, code, and docs Zero-Emoji (default: `true`).

---

## 3. Build & Verification

```bash
pnpm --filter @tupynambalucas-dev/mcp-discord build
pnpm --filter @tupynambalucas-dev/mcp-discord typecheck
```
