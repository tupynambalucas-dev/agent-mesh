# Discord Domain Plugin (`@tupynambalucas-dev/plugin-discord`)

Sovereign Antigravity and Claude Code plugin for `tupynambalucas.dev` providing stateless Discord REST API v10 control-plane operations (`tupynambalucas-org-communications`) with modular toolsets, RBAC self-lockout prevention, `dryRun` gates, and 3 read-only MCP resources.

## Skills

| Skill | Purpose |
| :--- | :--- |
| [`discord-ops-operator`](./skills/discord-ops-operator/SKILL.md) | Provision and audit `tupynambalucas.dev` private `Operations` RBAC, channels, and scoped webhooks. |
| [`discord-community-operator`](./skills/discord-community-operator/SKILL.md) | Manage public `Community` channels, roles, threads, scheduled events, AutoMod, and slash commands. |

## Environment Variables

- `DISCORD_BOT_TOKEN` (Infisical `/communications/discord` — control plane only)
- `DISCORD_GUILD_ID`
- `DISCORD_ALLOWED_GUILDS` (optional CSV allow-list; defaults to `DISCORD_GUILD_ID`)
- `DISCORD_MCP_TOOLSETS` (optional; defaults to `ops`)

## License

Licensed under [Apache License 2.0](./LICENSE). Copyright (c) 2026 tupynambalucas.dev.
