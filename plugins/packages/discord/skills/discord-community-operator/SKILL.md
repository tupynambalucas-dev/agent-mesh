---
name: discord-community-operator
description: Manage public Discord community channels, roles, threads, scheduled events, AutoMod, and slash commands via @tupynambalucas-dev/mcp-discord.
---

# Discord Community & Commands Operator (`tupynambalucas.dev`)

Use this skill when operating public community spaces, roles, moderation, or guild slash commands on `tupynambalucas.dev` using `@tupynambalucas-dev/mcp-discord` (`--toolsets ops,roles,community,moderation,commands`).

## Capabilities by Toolset

- **`roles`**: `discord_list_roles`, `discord_create_role`, `discord_edit_role`, `discord_assign_role`, `discord_remove_role` (blocks `ADMINISTRATOR` and `MANAGE_GUILD` by default).
- **`community`**: `discord_read_messages`, `discord_send_message`, `discord_create_thread`, `discord_list_scheduled_events`, `discord_create_scheduled_event`, `discord_create_invite`.
- **`moderation`**: `discord_list_automod_rules`, `discord_timeout_member`, `discord_bulk_delete_messages` (`dryRun: true` default).
- **`commands`**: `discord_list_app_commands`, `discord_upsert_app_command`, `discord_delete_app_command` (`dryRun: true` default) for `tupynambalucas-communications-discord` Worker slash commands (`/drift`, `/status`, `/pr`).

## Guardrails

- Never weaken `@everyone: VIEW_CHANNEL = Deny` on the private `Operations` category.
- Always preview destructive actions (`dryRun: true`) and request explicit human approval before applying `dryRun: false`.
- Keep Zero-Emoji and `allowed_mentions: { parse: [] }` on all operational messages.
