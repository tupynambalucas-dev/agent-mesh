---
trigger: model_decision
description: "Apply when managing Discord server categories, RBAC channels, roles, webhooks, community threads/events, AutoMod, or slash commands."
---

# Discord Domain Rules

1. **Privilege Separation**: Keep `DISCORD_BOT_TOKEN` isolated in Infisical (`/communications/discord`) and `@tupynambalucas-dev/mcp-discord`. Never inject `DISCORD_BOT_TOKEN` into production Cloudflare Workers (`tupynambalucas-communications-notifications` consumes only channel-scoped webhook URLs).
2. **RBAC & Bot Self-Lockout Prevention**: Always set `denyEveryoneView: true` on restricted categories (`EXECUTIVE & LEADERSHIP`, `OPERATIONS`, `ENGINEERING`, `PARTNERS & CONTRACTORS`, `VOICE & HUDDLES`); `@tupynambalucas-dev/mcp-discord` automatically preserves bot visibility overwrites. Keep `tupynambalucas-org-comms` role directly below `Owner` in Discord Server Settings.
3. **Destructive Confirmation Gate (`dryRun`)**: Inspect existing resources first (`discord_list_channels`, `discord_audit_permissions`, `discord_list_webhooks`) and require explicit user confirmation before passing `dryRun: false` on any delete or bulk moderation tool.
4. **Visual Scoped Exceptions & Mention Safety**: Keep all source code, docs, commits, audit-log reasons, and operational webhook messages strictly Zero-Emoji with `allowed_mentions: { parse: [] }`. Visual Unicode prefixes on live Discord category/channel UI names are permitted only via explicit opt-in (`DISCORD_ALLOW_CHANNEL_EMOJIS=true` or `allowEmojis: true`).
