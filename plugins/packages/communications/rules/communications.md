---
trigger: model_decision
description: "Apply when managing Discord server channels/webhooks, operating tupynambalucas-notifications, or dispatching zero-leakage app drift alerts."
---

# Communications Domain Rules

1. **Privilege Separation**: Keep `DISCORD_BOT_TOKEN` restricted to Infisical and the `@tupynambalucas-dev/mcp-communications` control plane. Never inject `DISCORD_BOT_TOKEN` into production Cloudflare Workers; Workers consume only channel-scoped webhook URLs.
2. **Zero-Leakage App Drift Alerts**: Alerts dispatched to `/api/notify/app-change` MUST contain only pointer metadata (`provider`, `appSlug`, `appName`, `driftCount`, `severity`, `trigger`, `portalDriftUrl`) linking to `https://identity-portal.tupynambalucas.dev/apps/<slug>/drift`. Never include raw diffs, permissions, scopes, or credentials.
3. **Zero-Emoji & Mention Safety**: Never emit Unicode emojis in Discord messages, embeds, or email alerts. Always send `allowed_mentions: { parse: [] }`.
4. **Destructive Confirmation Gate**: Inspect existing channels/webhooks (`discord_list_channels` / `discord_list_webhooks`) before mutating, and require explicit user confirmation before `discord_delete_channel` or `discord_delete_webhook`.
