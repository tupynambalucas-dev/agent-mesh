# Meta Domain Plugin (`@tupynambalucas-dev/plugin-meta`)

Sovereign Antigravity and Claude Code plugin for `tupynambalucas.dev` providing stateless Meta Graph API v21+ control-plane operations (WhatsApp Business Cloud API, Instagram Graph publishing, and Meta App compliance).

## Skills

| Skill | Purpose |
| :--- | :--- |
| [`meta-whatsapp-operator`](./skills/meta-whatsapp-operator/SKILL.md) | Manage WABA phone numbers, HSM templates, and outbound template dispatch. |
| [`meta-instagram-operator`](./skills/meta-instagram-operator/SKILL.md) | Inspect Instagram Business accounts and run two-step container publishing with human confirmation. |
| [`meta-app-architect`](./skills/meta-app-architect/SKILL.md) | Audit System User tokens, webhook subscriptions, `X-Hub-Signature-256`, and `foundation/identity/apps/meta/` SSOT. |

## Environment Variables (Infisical `/communications/meta`)

- `META_SYSTEM_USER_TOKEN`
- `META_APP_ID`, `META_APP_SECRET`
- `META_WABA_ID`, `META_PHONE_NUMBER_ID`
- `META_IG_USER_ID`

## License

Licensed under [Apache License 2.0](./LICENSE). Copyright (c) 2026 tupynambalucas.dev.
