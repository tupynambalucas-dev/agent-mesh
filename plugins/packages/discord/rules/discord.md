---
trigger: model_decision
description: "Apply when managing Discord server categories, RBAC channels, roles, webhooks, community threads/events, AutoMod, or slash commands."
---

# Discord Domain Rules

1. **Privilege Separation**: Keep `DISCORD_BOT_TOKEN` isolated in Infisical (`/communications/discord`) and `@tupynambalucas-dev/mcp-discord`. Never inject `DISCORD_BOT_TOKEN` into production Cloudflare Workers (`tupynambalucas-communications-notifications` consumes only channel-scoped webhook URLs).
2. **RBAC & Bot Self-Lockout Prevention**: Always set `denyEveryoneView: true` when creating the private `Operations` category on `tupynambalucas.dev`; `@tupynambalucas-dev/mcp-discord` automatically preserves bot visibility overwrites.
3. **Destructive Confirmation Gate (`dryRun`)**: Inspect existing resources first (`discord_list_channels`, `discord_audit_permissions`, `discord_list_webhooks`) and require explicit user confirmation before passing `dryRun: false` on any delete or bulk moderation tool.
4. **Zero-Emoji & Mention Safety**: Never emit Unicode emojis in Discord messages, embeds, or channel names; always enforce `allowed_mentions: { parse: [] }`.
