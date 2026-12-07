# Communications Domain Plugin (`@tupynambalucas-dev/plugin-communications`)

Sovereign Antigravity and Claude Code plugin for `tupynambalucas.dev` operating the `tupynambalucas-communications-notifications` Cloudflare Edge Worker (`https://notify.tupynambalucas.dev`) for liveness checks, platform alerts, and strict Zero-Leakage app drift pointers.

For Discord server administration, use [`@tupynambalucas-dev/plugin-discord`](../discord/README.md). For Meta Graph API (WhatsApp & Instagram), use [`@tupynambalucas-dev/plugin-meta`](../meta/README.md).

## Skills

| Skill | Purpose |
| :--- | :--- |
| [`edge-notifications-operator`](./skills/edge-notifications-operator/SKILL.md) | Verify health and dispatch platform alerts or zero-leakage app drift pointers to `https://notify.tupynambalucas.dev`. |

## Environment Variables

- `NOTIFICATIONS_API_KEY` (Infisical `/communications/notifications`)
- `NOTIFICATIONS_BASE_URL` (optional, defaults to `https://notify.tupynambalucas.dev`)

## License

Licensed under [Apache License 2.0](./LICENSE). Copyright (c) 2026 tupynambalucas.dev.
