---
name: discord-community-operator
description: Manage public Discord community channels, roles, threads, scheduled events, AutoMod, and slash commands via @tupynambalucas-dev/mcp-discord.
---

# Discord Community & Commands Operator (`tupynambalucas.dev`)

Use this skill when operating public community spaces, roles, moderation, or guild slash commands on `tupynambalucas.dev` using `@tupynambalucas-dev/mcp-discord` (`--toolsets ops,roles,community,moderation,commands`).

## Capabilities by Toolset (`DISCORD_MCP_TOOLSETS=all`)

- **`ops`**: channels (`text`/`voice`/`announcement`/`stage`/`forum`), categories, `discord_reorder_channels`, RBAC overwrites (`discord_set_permission_overwrite`, `discord_delete_permission_overwrite`), webhooks, `discord_edit_guild`, audit logs.
- **`roles`**: `discord_list_roles`, `discord_create_role`, `discord_edit_role`, `discord_reorder_roles`, `discord_assign_role`, `discord_remove_role`, `discord_list_members` (blocks `ADMINISTRATOR` and `MANAGE_GUILD` on team roles by default).
- **`community`**: `discord_read_messages`, `discord_send_message`, `discord_edit_message`, `discord_pin_message`, `discord_create_thread`, `discord_list_scheduled_events`, `discord_create_scheduled_event`, `discord_create_invite`.
- **`moderation`**: `discord_list_automod_rules`, `discord_create_automod_rule`, `discord_delete_automod_rule`, `discord_timeout_member`, `discord_bulk_delete_messages` (`dryRun: true` default).
- **`commands`**: `discord_list_app_commands`, `discord_upsert_app_command`, `discord_delete_app_command` (`dryRun: true` default) for `tupynambalucas-communications-discord` Worker slash commands (`/drift`, `/status`, `/pr`).
- **`catalog`**: `discord_rest_query` (`GET`) and `discord_rest_mutate` (`POST`/`PUT`/`PATCH`/`DELETE`, `dryRun: true` on `DELETE`) covering all 238 Discord REST API v10 endpoints on allow-listed guilds.

## Guardrails, Onboarding & Visual Formatting Standard

- Never weaken `@everyone: VIEW_CHANNEL = Deny` on private categories (`PARTNERS & CONTRACTORS`, `ENGINEERING`, `STUDY & LAB`, `OPERATIONS`, `VOICE & HUDDLES`, `EXECUTIVE & LEADERSHIP`, `OWNERS ONLY`).
- **Native Community Onboarding (`PUT /guilds/{id}/onboarding`)**: Requires at least **7 Default Channels** with at least **5 writable by `@everyone`**. Use `in_onboarding: true`, `required: true`, `single_select: false` for multi-select discipline/profile roles (`Dev Fullstack`, `Dev Backend`, `Dev Frontend`, `DevOps & Cloud`, `AI & Agents`, `UI/UX Designer`, `QA & Security`, `Estudante / Aprendiz`, `Open Source Contributor`).
- **Zero-Privilege Profile Role Containment**: All self-assignable community roles MUST have `permissions: "0"` and sit strictly BELOW `Contractors` and `tupynambalucas-org-community` in Discord's `Permission Hierarchy`; interactive `/profile-quiz` role assignment MUST validate against an immutable allowlist.
- Always preview destructive actions (`dryRun: true`) and request explicit human approval before applying `dryRun: false`.
- **Rich Visual Formatting & Scoped Discord Emojis**: For `#rules-and-conduct`, `#announcements`, onboarding cards, and community embeds, use **one unnumbered embed per section**, semantic accent colors, `##`/`>` Discord Markdown, masked `[Label](url)` links, and restrained Unicode emojis inside Discord UI (`DISCORD_ALLOW_EMOJIS=true`, keeping code/docs/audit-logs Zero-Emoji and enforcing `allowed_mentions: { parse: [] }`). Read [references/discord-visual-formatting.md](./references/discord-visual-formatting.md) before authoring public Discord pages.
