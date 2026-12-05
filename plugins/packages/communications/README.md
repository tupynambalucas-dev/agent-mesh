# Communications Domain Plugin (`@tupynambalucas-dev/plugin-communications`)

Enterprise Antigravity and Claude Code plugin for `tupynambalucas.dev` providing stateless Discord REST API v10 server/RBAC/webhook management (`tupynambalucas-org-communications`) and Edge Notifications Worker (`notify.tupynambalucas.dev`) dispatch.

## Skills

| Skill | Purpose |
| :--- | :--- |
| [`discord-ops-operator`](./skills/discord-ops-operator/SKILL.md) | Provision and audit `tupynambalucas.dev` categories, RBAC channels, and scoped incoming webhooks via REST API v10. |
| [`edge-notifications-operator`](./skills/edge-notifications-operator/SKILL.md) | Verify health and dispatch platform alerts or zero-leakage app drift pointers to `https://notify.tupynambalucas.dev`. |

## Environment Variables

- `DISCORD_BOT_TOKEN` (Infisical `/communications/notifications` — control plane only, never injected into production Workers)
- `DISCORD_GUILD_ID`
- `NOTIFICATIONS_API_KEY`
- `NOTIFICATIONS_BASE_URL` (optional, defaults to `https://notify.tupynambalucas.dev`)

## License

Licensed under [Apache License 2.0](./LICENSE). Copyright (c) 2026 tupynambalucas.dev.
