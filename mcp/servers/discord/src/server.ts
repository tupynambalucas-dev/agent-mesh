import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
  type Tool,
} from '@modelcontextprotocol/sdk/types.js';
import {
  buildDryRunResult,
  DESTRUCTIVE_ANNOTATIONS,
  errorResult,
  okJson,
  parseBooleanFlag,
  parseCsvList,
  READ_ONLY_ANNOTATIONS,
  stripUnicodeEmojis,
  WRITE_ANNOTATIONS,
  type McpToolAnnotations,
} from '@tupynambalucas-dev/mcp-core-communications';
import {
  createDiscordClient,
  type DiscordChannel,
  type DiscordClient,
  type DiscordRole,
  type DiscordWebhook,
} from './acl/discord-client.js';
import { buildPrivateOverwrites, guardDangerousPermissions, type PermissionOverwrite } from './acl/permissions.js';
import { resolveChannelId, resolveRoleId } from './acl/resolver.js';

export type DiscordToolset = 'ops' | 'roles' | 'community' | 'moderation' | 'commands' | 'catalog';

const ALL_TOOLSETS: readonly DiscordToolset[] = [
  'ops',
  'roles',
  'community',
  'moderation',
  'commands',
  'catalog',
];

function sanitizeDiscordLabel(value: string, allowEmojis?: unknown): string {
  const allow =
    typeof allowEmojis === 'boolean'
      ? allowEmojis
      : parseBooleanFlag(process.env.DISCORD_ALLOW_EMOJIS ?? process.env.DISCORD_ALLOW_CHANNEL_EMOJIS, true);
  return allow ? value.trim() : stripUnicodeEmojis(value);
}

interface ToolSpec {
  toolset: DiscordToolset;
  readOnly: boolean;
  definition: Tool & { annotations?: McpToolAnnotations };
  handler: (client: DiscordClient, args: Record<string, unknown>) => Promise<unknown>;
}

const TOOL_SPECS: readonly ToolSpec[] = [
  // === OPS TOOLSET (14 tools — default lean profile ~3.2k tokens) ===
  {
    toolset: 'ops',
    readOnly: true,
    definition: {
      name: 'discord_get_guild',
      description: 'Get Discord guild metadata, verification level, and features.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { guildId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({ method: 'GET', path: `/guilds/${guildId}`, query: { with_counts: true } });
    },
  },
  {
    toolset: 'ops',
    readOnly: true,
    definition: {
      name: 'discord_list_channels',
      description: 'List all categories and channels in the guild with permission overwrite summaries.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { guildId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request<DiscordChannel[]>({ method: 'GET', path: `/guilds/${guildId}/channels` });
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_create_category',
      description: 'Create a category channel (type 4). Set denyEveryoneView=true for private Operations RBAC with automatic bot self-lockout prevention.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['name'],
        properties: {
          guildId: { type: 'string' },
          name: { type: 'string' },
          denyEveryoneView: { type: 'boolean' },
          permissionOverwrites: { type: 'array', items: { type: 'object' } },
          allowEmojis: { type: 'boolean', description: 'Preserve visual Unicode icons on Discord category names (defaults to DISCORD_ALLOW_CHANNEL_EMOJIS).' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const botUserId = a.denyEveryoneView ? await c.getBotUserId() : undefined;
      const overwrites = buildPrivateOverwrites(
        guildId,
        botUserId,
        Boolean(a.denyEveryoneView),
        a.permissionOverwrites as PermissionOverwrite[] | undefined,
      );
      return c.request({
        method: 'POST',
        path: `/guilds/${guildId}/channels`,
        reason: a.reason as string | undefined,
        body: {
          name: sanitizeDiscordLabel(String(a.name), a.allowEmojis),
          type: 4,
          ...(overwrites ? { permission_overwrites: overwrites } : {}),
        },
      });
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_create_channel',
      description: 'Create a text (0), voice (2), announcement (5), stage (13), or forum (15) channel with optional parentId, topic, voice settings, and RBAC overwrites.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['name'],
        properties: {
          guildId: { type: 'string' },
          name: { type: 'string' },
          type: { type: 'number', enum: [0, 2, 5, 13, 15] },
          parentId: { type: 'string' },
          topic: { type: 'string' },
          bitrate: { type: 'number' },
          userLimit: { type: 'number' },
          rtcRegion: { type: 'string' },
          nsfw: { type: 'boolean' },
          denyEveryoneView: { type: 'boolean' },
          permissionOverwrites: { type: 'array', items: { type: 'object' } },
          allowEmojis: { type: 'boolean', description: 'Preserve visual Unicode icons on Discord channel names (defaults to DISCORD_ALLOW_CHANNEL_EMOJIS).' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const botUserId = a.denyEveryoneView ? await c.getBotUserId() : undefined;
      const overwrites = buildPrivateOverwrites(
        guildId,
        botUserId,
        Boolean(a.denyEveryoneView),
        a.permissionOverwrites as PermissionOverwrite[] | undefined,
      );
      return c.request({
        method: 'POST',
        path: `/guilds/${guildId}/channels`,
        reason: a.reason as string | undefined,
        body: {
          name: sanitizeDiscordLabel(String(a.name), a.allowEmojis),
          type: typeof a.type === 'number' ? a.type : 0,
          ...(a.parentId ? { parent_id: String(a.parentId) } : {}),
          ...(a.topic ? { topic: sanitizeDiscordLabel(String(a.topic), a.allowEmojis) } : {}),
          ...(typeof a.bitrate === 'number' ? { bitrate: a.bitrate } : {}),
          ...(typeof a.userLimit === 'number' ? { user_limit: a.userLimit } : {}),
          ...(a.rtcRegion ? { rtc_region: String(a.rtcRegion) } : {}),
          ...(typeof a.nsfw === 'boolean' ? { nsfw: a.nsfw } : {}),
          ...(overwrites ? { permission_overwrites: overwrites } : {}),
        },
      });
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_edit_channel',
      description: 'Modify channel name, topic, parent category, position, voice bitrate/userLimit, or slowmode (rate_limit_per_user).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string', description: 'Channel ID or fuzzy name' },
          name: { type: 'string' },
          topic: { type: 'string' },
          parentId: { type: ['string', 'null'] },
          position: { type: 'number' },
          bitrate: { type: 'number' },
          userLimit: { type: 'number' },
          slowmodeSeconds: { type: 'number' },
          nsfw: { type: 'boolean' },
          allowEmojis: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      return c.request({
        method: 'PATCH',
        path: `/channels/${channelId}`,
        reason: a.reason as string | undefined,
        body: {
          ...(a.name !== undefined ? { name: sanitizeDiscordLabel(String(a.name), a.allowEmojis) } : {}),
          ...(a.topic !== undefined ? { topic: sanitizeDiscordLabel(String(a.topic), a.allowEmojis) } : {}),
          ...(a.parentId !== undefined ? { parent_id: a.parentId } : {}),
          ...(a.position !== undefined ? { position: a.position } : {}),
          ...(a.bitrate !== undefined ? { bitrate: a.bitrate } : {}),
          ...(a.userLimit !== undefined ? { user_limit: a.userLimit } : {}),
          ...(a.slowmodeSeconds !== undefined ? { rate_limit_per_user: a.slowmodeSeconds } : {}),
          ...(typeof a.nsfw === 'boolean' ? { nsfw: a.nsfw } : {}),
        },
      });
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_reorder_channels',
      description: 'Bulk reorder categories and channels or move channels across categories via PATCH /guilds/{guildId}/channels.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['positions'],
        properties: {
          guildId: { type: 'string' },
          positions: {
            type: 'array',
            items: {
              type: 'object',
              required: ['id'],
              properties: {
                id: { type: 'string' },
                position: { type: 'number' },
                parent_id: { type: ['string', 'null'] },
                lock_permissions: { type: 'boolean' },
              },
            },
          },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      await c.request({
        method: 'PATCH',
        path: `/guilds/${guildId}/channels`,
        reason: a.reason as string | undefined,
        body: a.positions,
      });
      return { ok: true, updated: Array.isArray(a.positions) ? a.positions.length : 0 };
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_delete_permission_overwrite',
      description: 'Remove a specific role or member permission overwrite from a channel.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel', 'targetId'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          targetId: { type: 'string' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      await c.request({
        method: 'DELETE',
        path: `/channels/${channelId}/permissions/${String(a.targetId)}`,
        reason: a.reason as string | undefined,
      });
      return { ok: true, channelId, deletedTargetId: String(a.targetId) };
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_edit_guild',
      description: 'Update guild-level settings (name, description, features, rulesChannelId, publicUpdatesChannelId, preferredLocale, verificationLevel, systemChannelId, afkChannelId). Enabling COMMUNITY requires ADMINISTRATOR.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        properties: {
          guildId: { type: 'string' },
          name: { type: 'string' },
          description: { type: ['string', 'null'] },
          features: { type: 'array', items: { type: 'string' } },
          rulesChannelId: { type: ['string', 'null'] },
          publicUpdatesChannelId: { type: ['string', 'null'] },
          preferredLocale: { type: 'string' },
          verificationLevel: { type: 'number', enum: [0, 1, 2, 3, 4] },
          defaultMessageNotifications: { type: 'number', enum: [0, 1] },
          explicitContentFilter: { type: 'number', enum: [0, 1, 2] },
          systemChannelId: { type: ['string', 'null'] },
          afkChannelId: { type: ['string', 'null'] },
          afkTimeout: { type: 'number' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'PATCH',
        path: `/guilds/${guildId}`,
        reason: a.reason as string | undefined,
        body: {
          ...(a.name !== undefined ? { name: stripUnicodeEmojis(String(a.name)) } : {}),
          ...(a.description !== undefined ? { description: a.description === null ? null : stripUnicodeEmojis(String(a.description)) } : {}),
          ...(a.features !== undefined ? { features: a.features } : {}),
          ...(a.rulesChannelId !== undefined ? { rules_channel_id: a.rulesChannelId } : {}),
          ...(a.publicUpdatesChannelId !== undefined ? { public_updates_channel_id: a.publicUpdatesChannelId } : {}),
          ...(a.preferredLocale !== undefined ? { preferred_locale: String(a.preferredLocale) } : {}),
          ...(a.verificationLevel !== undefined ? { verification_level: a.verificationLevel } : {}),
          ...(a.defaultMessageNotifications !== undefined ? { default_message_notifications: a.defaultMessageNotifications } : {}),
          ...(a.explicitContentFilter !== undefined ? { explicit_content_filter: a.explicitContentFilter } : {}),
          ...(a.systemChannelId !== undefined ? { system_channel_id: a.systemChannelId } : {}),
          ...(a.afkChannelId !== undefined ? { afk_channel_id: a.afkChannelId } : {}),
          ...(a.afkTimeout !== undefined ? { afk_timeout: a.afkTimeout } : {}),
        },
      });
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_enable_community',
      description: 'Enable native Discord COMMUNITY mode with rules_channel_id, public_updates_channel_id, guild description (<=300 chars), and enterprise safety defaults. Requires ADMINISTRATOR on the bot.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['rulesChannel', 'publicUpdatesChannel', 'description'],
        properties: {
          guildId: { type: 'string' },
          rulesChannel: { type: 'string', description: 'Rules channel ID or fuzzy name' },
          publicUpdatesChannel: { type: 'string', description: 'Private staff updates channel ID or fuzzy name' },
          description: { type: 'string', description: 'Guild description (max 300 chars)' },
          preferredLocale: { type: 'string' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const rulesChannelId = await resolveChannelId(c, guildId, String(a.rulesChannel));
      const publicUpdatesChannelId = await resolveChannelId(c, guildId, String(a.publicUpdatesChannel));
      const guild = await c.request<{ features?: string[] }>({ method: 'GET', path: `/guilds/${guildId}` });
      const features = Array.from(new Set([...(guild.features ?? []), 'COMMUNITY']));
      return c.request({
        method: 'PATCH',
        path: `/guilds/${guildId}`,
        reason: (a.reason as string | undefined) ?? 'Enable native Discord Community mode and rules channel',
        body: {
          features,
          rules_channel_id: rulesChannelId,
          public_updates_channel_id: publicUpdatesChannelId,
          description: stripUnicodeEmojis(String(a.description)).slice(0, 300),
          verification_level: 1,
          explicit_content_filter: 2,
          default_message_notifications: 1,
          ...(a.preferredLocale ? { preferred_locale: String(a.preferredLocale) } : {}),
        },
      });
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_delete_channel',
      description: 'Delete a channel (dryRun=true by default; pass dryRun=false after explicit human confirmation).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          dryRun: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      if (a.dryRun !== false) {
        return buildDryRunResult('discord_delete_channel', { guildId, channelId }, `Would permanently delete channel ${channelId}`);
      }
      return c.request({ method: 'DELETE', path: `/channels/${channelId}`, reason: a.reason as string | undefined });
    },
  },
  {
    toolset: 'ops',
    readOnly: true,
    definition: {
      name: 'discord_get_permissions',
      description: 'Inspect permission overwrites on a specific channel.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel'],
        properties: { guildId: { type: 'string' }, channel: { type: 'string' } },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      const ch = await c.request<DiscordChannel>({ method: 'GET', path: `/channels/${channelId}` });
      return { id: ch.id, name: ch.name, permission_overwrites: ch.permission_overwrites ?? [] };
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_set_permission_overwrite',
      description: 'Set allow/deny permission bitfields for a role (type 0) or member (type 1) on a channel.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel', 'targetId', 'targetType'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          targetId: { type: 'string' },
          targetType: { type: 'number', enum: [0, 1] },
          allow: { type: 'string' },
          deny: { type: 'string' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      guardDangerousPermissions(a.allow as string | undefined);
      return c.request({
        method: 'PUT',
        path: `/channels/${channelId}/permissions/${String(a.targetId)}`,
        reason: a.reason as string | undefined,
        body: {
          type: a.targetType,
          allow: String(a.allow ?? '0'),
          deny: String(a.deny ?? '0'),
        },
      });
    },
  },
  {
    toolset: 'ops',
    readOnly: true,
    definition: {
      name: 'discord_audit_permissions',
      description: 'Audit every category and channel in the guild to verify @everyone VIEW_CHANNEL privacy posture.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { guildId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channels = await c.request<DiscordChannel[]>({ method: 'GET', path: `/guilds/${guildId}/channels` });
      return channels.map((ch) => {
        const everyoneOw = (ch.permission_overwrites ?? []).find((o) => o.id === guildId && o.type === 0);
        const everyoneViewDenied = everyoneOw ? (BigInt(everyoneOw.deny) & 1024n) !== 0n : false;
        return {
          id: ch.id,
          name: ch.name,
          type: ch.type,
          parentId: ch.parent_id ?? null,
          everyoneViewDenied,
          overwriteCount: (ch.permission_overwrites ?? []).length,
        };
      });
    },
  },
  {
    toolset: 'ops',
    readOnly: true,
    definition: {
      name: 'discord_list_webhooks',
      description: 'List webhooks in the guild or a specific channel (tokens redacted by default unless includeTokens=true).',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          includeTokens: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const path = a.channel
        ? `/channels/${await resolveChannelId(c, guildId, String(a.channel))}/webhooks`
        : `/guilds/${guildId}/webhooks`;
      const hooks = await c.request<DiscordWebhook[]>({ method: 'GET', path });
      if (a.includeTokens) return hooks;
      return hooks.map(({ token: _t, url: _u, ...safe }) => safe);
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_create_webhook',
      description: 'Create a scoped incoming webhook on a channel (name must not contain clyde or discord).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel', 'name'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          name: { type: 'string' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      const cleanName = stripUnicodeEmojis(String(a.name));
      if (/clyde|discord/i.test(cleanName)) {
        throw new Error('Webhook name cannot contain reserved words "clyde" or "discord".');
      }
      const hook = await c.request<DiscordWebhook>({
        method: 'POST',
        path: `/channels/${channelId}/webhooks`,
        reason: a.reason as string | undefined,
        body: { name: cleanName },
      });
      return {
        ...hook,
        url: hook.token ? `https://discord.com/api/webhooks/${hook.id}/${hook.token}` : hook.url,
      };
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_delete_webhook',
      description: 'Delete a webhook by ID (dryRun=true by default).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['webhookId'],
        properties: {
          webhookId: { type: 'string' },
          dryRun: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const webhookId = String(a.webhookId);
      if (a.dryRun !== false) {
        return buildDryRunResult('discord_delete_webhook', { webhookId }, `Would delete webhook ${webhookId}`);
      }
      return c.request({ method: 'DELETE', path: `/webhooks/${webhookId}`, reason: a.reason as string | undefined });
    },
  },
  {
    toolset: 'ops',
    readOnly: false,
    definition: {
      name: 'discord_execute_webhook',
      description: 'Send a formatted message or rich multi-embed payload through a webhook URL with allowed_mentions={parse:[]} enforced (Discord UI emojis permitted by default via DISCORD_ALLOW_EMOJIS).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['webhookUrl'],
        properties: {
          webhookUrl: { type: 'string' },
          content: { type: 'string' },
          username: { type: 'string' },
          embeds: { type: 'array', items: { type: 'object' } },
          allowEmojis: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) =>
      c.executeWebhook(String(a.webhookUrl), {
        content: a.content as string | undefined,
        username: a.username as string | undefined,
        embeds: a.embeds as Array<Record<string, unknown>> | undefined,
        allowEmojis: a.allowEmojis as boolean | undefined,
      }),
  },
  {
    toolset: 'ops',
    readOnly: true,
    definition: {
      name: 'discord_get_audit_log',
      description: 'Fetch guild audit log entries for compliance inspection.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        properties: {
          guildId: { type: 'string' },
          actionType: { type: 'number' },
          limit: { type: 'number' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'GET',
        path: `/guilds/${guildId}/audit-logs`,
        query: {
          action_type: a.actionType as number | undefined,
          limit: Math.min(Number(a.limit ?? 25), 100),
        },
      });
    },
  },

  // === ROLES TOOLSET (6 tools) ===
  {
    toolset: 'roles',
    readOnly: true,
    definition: {
      name: 'discord_list_roles',
      description: 'List all guild roles sorted by hierarchy position.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { guildId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const roles = await c.request<DiscordRole[]>({ method: 'GET', path: `/guilds/${guildId}/roles` });
      return roles.sort((x, y) => y.position - x.position);
    },
  },
  {
    toolset: 'roles',
    readOnly: false,
    definition: {
      name: 'discord_create_role',
      description: 'Create a role with name, color, hoist, mentionable, and least-privilege permission bitfield.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['name'],
        properties: {
          guildId: { type: 'string' },
          name: { type: 'string' },
          permissions: { type: 'string' },
          color: { type: 'number' },
          hoist: { type: 'boolean' },
          mentionable: { type: 'boolean' },
          allowEmojis: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      guardDangerousPermissions(a.permissions as string | undefined);
      return c.request({
        method: 'POST',
        path: `/guilds/${guildId}/roles`,
        reason: a.reason as string | undefined,
        body: {
          name: sanitizeDiscordLabel(String(a.name), a.allowEmojis),
          ...(a.permissions !== undefined ? { permissions: String(a.permissions) } : {}),
          ...(a.color !== undefined ? { color: Number(a.color) } : {}),
          ...(a.hoist !== undefined ? { hoist: Boolean(a.hoist) } : {}),
          ...(a.mentionable !== undefined ? { mentionable: Boolean(a.mentionable) } : {}),
        },
      });
    },
  },
  {
    toolset: 'roles',
    readOnly: false,
    definition: {
      name: 'discord_edit_role',
      description: 'Edit a role by ID or fuzzy name.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['role'],
        properties: {
          guildId: { type: 'string' },
          role: { type: 'string' },
          name: { type: 'string' },
          permissions: { type: 'string' },
          color: { type: 'number' },
          hoist: { type: 'boolean' },
          mentionable: { type: 'boolean' },
          allowEmojis: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const roleId = await resolveRoleId(c, guildId, String(a.role));
      guardDangerousPermissions(a.permissions as string | undefined);
      return c.request({
        method: 'PATCH',
        path: `/guilds/${guildId}/roles/${roleId}`,
        reason: a.reason as string | undefined,
        body: {
          ...(a.name !== undefined ? { name: sanitizeDiscordLabel(String(a.name), a.allowEmojis) } : {}),
          ...(a.permissions !== undefined ? { permissions: String(a.permissions) } : {}),
          ...(a.color !== undefined ? { color: Number(a.color) } : {}),
          ...(a.hoist !== undefined ? { hoist: Boolean(a.hoist) } : {}),
          ...(a.mentionable !== undefined ? { mentionable: Boolean(a.mentionable) } : {}),
        },
      });
    },
  },
  {
    toolset: 'roles',
    readOnly: false,
    definition: {
      name: 'discord_reorder_roles',
      description: 'Bulk reorder guild role hierarchy positions via PATCH /guilds/{guildId}/roles (only roles strictly below the bot highest role can be reordered).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['positions'],
        properties: {
          guildId: { type: 'string' },
          positions: {
            type: 'array',
            items: {
              type: 'object',
              required: ['id', 'position'],
              properties: { id: { type: 'string' }, position: { type: 'number' } },
            },
          },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'PATCH',
        path: `/guilds/${guildId}/roles`,
        reason: a.reason as string | undefined,
        body: a.positions,
      });
    },
  },
  {
    toolset: 'roles',
    readOnly: true,
    definition: {
      name: 'discord_list_members',
      description: 'List guild members and their assigned role IDs (up to 1000 per page).',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        properties: {
          guildId: { type: 'string' },
          limit: { type: 'number' },
          after: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'GET',
        path: `/guilds/${guildId}/members`,
        query: {
          limit: Math.min(Number(a.limit ?? 100), 1000),
          after: a.after as string | undefined,
        },
      });
    },
  },
  {
    toolset: 'roles',
    readOnly: false,
    definition: {
      name: 'discord_delete_role',
      description: 'Delete a role (dryRun=true by default).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['role'],
        properties: { guildId: { type: 'string' }, role: { type: 'string' }, dryRun: { type: 'boolean' }, reason: { type: 'string' } },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const roleId = await resolveRoleId(c, guildId, String(a.role));
      if (a.dryRun !== false) {
        return buildDryRunResult('discord_delete_role', { guildId, roleId }, `Would delete role ${roleId}`);
      }
      return c.request({ method: 'DELETE', path: `/guilds/${guildId}/roles/${roleId}`, reason: a.reason as string | undefined });
    },
  },
  {
    toolset: 'roles',
    readOnly: false,
    definition: {
      name: 'discord_assign_role',
      description: 'Assign a role to a guild member.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['userId', 'role'],
        properties: { guildId: { type: 'string' }, userId: { type: 'string' }, role: { type: 'string' }, reason: { type: 'string' } },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const roleId = await resolveRoleId(c, guildId, String(a.role));
      return c.request({
        method: 'PUT',
        path: `/guilds/${guildId}/members/${String(a.userId)}/roles/${roleId}`,
        reason: a.reason as string | undefined,
      });
    },
  },
  {
    toolset: 'roles',
    readOnly: false,
    definition: {
      name: 'discord_remove_role',
      description: 'Remove a role from a guild member.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['userId', 'role'],
        properties: { guildId: { type: 'string' }, userId: { type: 'string' }, role: { type: 'string' }, reason: { type: 'string' } },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const roleId = await resolveRoleId(c, guildId, String(a.role));
      return c.request({
        method: 'DELETE',
        path: `/guilds/${guildId}/members/${String(a.userId)}/roles/${roleId}`,
        reason: a.reason as string | undefined,
      });
    },
  },

  // === COMMUNITY TOOLSET (8 tools) ===
  {
    toolset: 'community',
    readOnly: true,
    definition: {
      name: 'discord_read_messages',
      description: 'Read recent messages from a channel or thread.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel'],
        properties: { guildId: { type: 'string' }, channel: { type: 'string' }, limit: { type: 'number' } },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      return c.request({
        method: 'GET',
        path: `/channels/${channelId}/messages`,
        query: { limit: Math.min(Number(a.limit ?? 20), 100) },
      });
    },
  },
  {
    toolset: 'community',
    readOnly: false,
    definition: {
      name: 'discord_send_message',
      description: 'Send a rich message or multi-embed layout to a channel or thread (allowed_mentions={parse:[]} enforced; Discord UI emojis enabled by default via DISCORD_ALLOW_EMOJIS).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          content: { type: 'string' },
          embeds: { type: 'array', items: { type: 'object' } },
          allowEmojis: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      return c.request({
        method: 'POST',
        path: `/channels/${channelId}/messages`,
        body: {
          ...(a.content ? { content: sanitizeDiscordLabel(String(a.content), a.allowEmojis) } : {}),
          ...(a.embeds ? { embeds: a.embeds } : {}),
          allowed_mentions: { parse: [] },
        },
      });
    },
  },
  {
    toolset: 'community',
    readOnly: false,
    definition: {
      name: 'discord_create_thread',
      description: 'Create a public or private thread in a channel or forum.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel', 'name'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          name: { type: 'string' },
          content: { type: 'string' },
          autoArchiveDuration: { type: 'number', enum: [60, 1440, 4320, 10080] },
          allowEmojis: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      return c.request({
        method: 'POST',
        path: `/channels/${channelId}/threads`,
        body: {
          name: sanitizeDiscordLabel(String(a.name), a.allowEmojis),
          auto_archive_duration: Number(a.autoArchiveDuration ?? 1440),
          ...(a.content ? { message: { content: sanitizeDiscordLabel(String(a.content), a.allowEmojis), allowed_mentions: { parse: [] } } } : {}),
        },
      });
    },
  },
  {
    toolset: 'community',
    readOnly: true,
    definition: {
      name: 'discord_list_scheduled_events',
      description: 'List scheduled community events in the guild.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { guildId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({ method: 'GET', path: `/guilds/${guildId}/scheduled-events` });
    },
  },
  {
    toolset: 'community',
    readOnly: false,
    definition: {
      name: 'discord_create_scheduled_event',
      description: 'Create an external or channel scheduled event.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['name', 'scheduledStartTime', 'entityType'],
        properties: {
          guildId: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string' },
          scheduledStartTime: { type: 'string' },
          scheduledEndTime: { type: 'string' },
          entityType: { type: 'number', enum: [1, 2, 3] },
          channelId: { type: 'string' },
          location: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'POST',
        path: `/guilds/${guildId}/scheduled-events`,
        body: {
          name: sanitizeDiscordLabel(String(a.name), a.allowEmojis),
          privacy_level: 2,
          scheduled_start_time: String(a.scheduledStartTime),
          ...(a.scheduledEndTime ? { scheduled_end_time: String(a.scheduledEndTime) } : {}),
          entity_type: Number(a.entityType),
          ...(a.description ? { description: sanitizeDiscordLabel(String(a.description), a.allowEmojis) } : {}),
          ...(a.channelId ? { channel_id: String(a.channelId) } : {}),
          ...(a.location ? { entity_metadata: { location: sanitizeDiscordLabel(String(a.location), a.allowEmojis) } } : {}),
        },
      });
    },
  },
  {
    toolset: 'community',
    readOnly: false,
    definition: {
      name: 'discord_create_invite',
      description: 'Create a channel invite link with configurable expiration and max uses.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          maxAgeSeconds: { type: 'number' },
          maxUses: { type: 'number' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      return c.request({
        method: 'POST',
        path: `/channels/${channelId}/invites`,
        body: {
          max_age: Number(a.maxAgeSeconds ?? 86400),
          max_uses: Number(a.maxUses ?? 0),
        },
      });
    },
  },
  {
    toolset: 'community',
    readOnly: false,
    definition: {
      name: 'discord_edit_message',
      description: 'Edit an existing bot message or embed in a channel (allowed_mentions={parse:[]} enforced).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel', 'messageId'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          messageId: { type: 'string' },
          content: { type: 'string' },
          embeds: { type: 'array', items: { type: 'object' } },
          allowEmojis: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      return c.request({
        method: 'PATCH',
        path: `/channels/${channelId}/messages/${String(a.messageId)}`,
        body: {
          ...(a.content !== undefined ? { content: sanitizeDiscordLabel(String(a.content), a.allowEmojis) } : {}),
          ...(a.embeds !== undefined ? { embeds: a.embeds } : {}),
          allowed_mentions: { parse: [] },
        },
      });
    },
  },
  {
    toolset: 'community',
    readOnly: false,
    definition: {
      name: 'discord_pin_message',
      description: 'Pin or unpin a message in a channel (requires MANAGE_MESSAGES).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel', 'messageId'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          messageId: { type: 'string' },
          unpin: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      await c.request({
        method: a.unpin ? 'DELETE' : 'PUT',
        path: `/channels/${channelId}/pins/${String(a.messageId)}`,
        reason: a.reason as string | undefined,
      });
      return { ok: true, channelId, messageId: String(a.messageId), pinned: !a.unpin };
    },
  },

  // === MODERATION TOOLSET (5 tools) ===
  {
    toolset: 'moderation',
    readOnly: true,
    definition: {
      name: 'discord_list_automod_rules',
      description: 'List Auto-Moderation rules in the guild.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { guildId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({ method: 'GET', path: `/guilds/${guildId}/auto-moderation/rules` });
    },
  },
  {
    toolset: 'moderation',
    readOnly: false,
    definition: {
      name: 'discord_create_automod_rule',
      description: 'Create a guild Auto-Moderation rule (requires MANAGE_GUILD).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['name', 'eventType', 'triggerType', 'actions'],
        properties: {
          guildId: { type: 'string' },
          name: { type: 'string' },
          eventType: { type: 'number', description: '1 = MESSAGE_SEND, 2 = MEMBER_UPDATE' },
          triggerType: { type: 'number', description: '1 = KEYWORD, 3 = SPAM, 4 = KEYWORD_PRESET, 5 = MENTION_SPAM' },
          triggerMetadata: { type: 'object' },
          actions: { type: 'array', items: { type: 'object' } },
          enabled: { type: 'boolean' },
          exemptRoles: { type: 'array', items: { type: 'string' } },
          exemptChannels: { type: 'array', items: { type: 'string' } },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'POST',
        path: `/guilds/${guildId}/auto-moderation/rules`,
        reason: a.reason as string | undefined,
        body: {
          name: stripUnicodeEmojis(String(a.name)),
          event_type: Number(a.eventType),
          trigger_type: Number(a.triggerType),
          ...(a.triggerMetadata ? { trigger_metadata: a.triggerMetadata } : {}),
          actions: a.actions,
          enabled: a.enabled !== false,
          ...(a.exemptRoles ? { exempt_roles: a.exemptRoles } : {}),
          ...(a.exemptChannels ? { exempt_channels: a.exemptChannels } : {}),
        },
      });
    },
  },
  {
    toolset: 'moderation',
    readOnly: false,
    definition: {
      name: 'discord_delete_automod_rule',
      description: 'Delete a guild Auto-Moderation rule (dryRun=true by default).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['ruleId'],
        properties: {
          guildId: { type: 'string' },
          ruleId: { type: 'string' },
          dryRun: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const ruleId = String(a.ruleId);
      if (a.dryRun !== false) {
        return buildDryRunResult('discord_delete_automod_rule', { guildId, ruleId }, `Would delete AutoMod rule ${ruleId}`);
      }
      return c.request({
        method: 'DELETE',
        path: `/guilds/${guildId}/auto-moderation/rules/${ruleId}`,
        reason: a.reason as string | undefined,
      });
    },
  },
  {
    toolset: 'moderation',
    readOnly: false,
    definition: {
      name: 'discord_timeout_member',
      description: 'Apply or clear a communication timeout on a guild member.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['userId'],
        properties: {
          guildId: { type: 'string' },
          userId: { type: 'string' },
          untilIso: { type: 'string', description: 'ISO-8601 timestamp or omit to clear timeout' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'PATCH',
        path: `/guilds/${guildId}/members/${String(a.userId)}`,
        reason: a.reason as string | undefined,
        body: { communication_disabled_until: (a.untilIso as string | undefined) ?? null },
      });
    },
  },
  {
    toolset: 'moderation',
    readOnly: false,
    definition: {
      name: 'discord_bulk_delete_messages',
      description: 'Bulk delete 2-100 messages by ID in a channel (dryRun=true by default).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['channel', 'messageIds'],
        properties: {
          guildId: { type: 'string' },
          channel: { type: 'string' },
          messageIds: { type: 'array', items: { type: 'string' } },
          dryRun: { type: 'boolean' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const channelId = await resolveChannelId(c, guildId, String(a.channel));
      const ids = (a.messageIds as string[]) ?? [];
      if (a.dryRun !== false) {
        return buildDryRunResult('discord_bulk_delete_messages', { channelId, count: ids.length, messageIds: ids }, `Would bulk delete ${ids.length} messages`);
      }
      return c.request({
        method: 'POST',
        path: `/channels/${channelId}/messages/bulk-delete`,
        reason: a.reason as string | undefined,
        body: { messages: ids },
      });
    },
  },

  // === COMMANDS TOOLSET (3 tools) ===
  {
    toolset: 'commands',
    readOnly: true,
    definition: {
      name: 'discord_list_app_commands',
      description: 'List registered guild slash/application commands.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['applicationId'],
        properties: { applicationId: { type: 'string' }, guildId: { type: 'string' } },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'GET',
        path: `/applications/${String(a.applicationId)}/guilds/${guildId}/commands`,
      });
    },
  },
  {
    toolset: 'commands',
    readOnly: false,
    definition: {
      name: 'discord_upsert_app_command',
      description: 'Create or update a guild slash command (CHAT_INPUT type 1).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['applicationId', 'name', 'description'],
        properties: {
          applicationId: { type: 'string' },
          guildId: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string' },
          options: { type: 'array', items: { type: 'object' } },
          defaultMemberPermissions: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      return c.request({
        method: 'POST',
        path: `/applications/${String(a.applicationId)}/guilds/${guildId}/commands`,
        body: {
          type: 1,
          name: String(a.name).toLowerCase(),
          description: stripUnicodeEmojis(String(a.description)),
          ...(a.options ? { options: a.options } : {}),
          ...(a.defaultMemberPermissions !== undefined ? { default_member_permissions: String(a.defaultMemberPermissions) } : {}),
        },
      });
    },
  },
  {
    toolset: 'commands',
    readOnly: false,
    definition: {
      name: 'discord_delete_app_command',
      description: 'Delete a guild slash command (dryRun=true by default).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['applicationId', 'commandId'],
        properties: {
          applicationId: { type: 'string' },
          guildId: { type: 'string' },
          commandId: { type: 'string' },
          dryRun: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) => {
      const guildId = c.resolveGuildId(a.guildId as string | undefined);
      const commandId = String(a.commandId);
      if (a.dryRun !== false) {
        return buildDryRunResult('discord_delete_app_command', { guildId, commandId }, `Would delete slash command ${commandId}`);
      }
      return c.request({
        method: 'DELETE',
        path: `/applications/${String(a.applicationId)}/guilds/${guildId}/commands/${commandId}`,
      });
    },
  },

  // === CATALOG ESCAPE HATCH (2 tools — full coverage of all 238 Discord REST v10 endpoints) ===
  {
    toolset: 'catalog',
    readOnly: true,
    definition: {
      name: 'discord_rest_query',
      description: 'Read-only GET escape hatch against any Discord REST API v10 endpoint (e.g., /guilds/{id}/templates, /guilds/{id}/onboarding, /guilds/{id}/widget).',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['path'],
        properties: {
          path: { type: 'string', description: 'Discord REST v10 path starting with /' },
          query: { type: 'object' },
        },
      },
    },
    handler: async (c, a) => {
      const reqPath = String(a.path);
      if (!reqPath.startsWith('/')) {
        throw new Error('path must start with /');
      }
      return c.request({
        method: 'GET',
        path: reqPath,
        query: a.query as Record<string, string | number | boolean | undefined> | undefined,
      });
    },
  },
  {
    toolset: 'catalog',
    readOnly: false,
    definition: {
      name: 'discord_rest_mutate',
      description: 'Mutating escape hatch (POST/PUT/PATCH/DELETE) against any Discord REST API v10 endpoint on allow-listed guilds. Enforces dryRun=true by default on DELETE.',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['method', 'path'],
        properties: {
          method: { type: 'string', enum: ['POST', 'PUT', 'PATCH', 'DELETE'] },
          path: { type: 'string', description: 'Discord REST v10 path starting with /' },
          body: { type: ['object', 'array'] },
          query: { type: 'object' },
          dryRun: { type: 'boolean', description: 'Defaults to true on DELETE requests.' },
          reason: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => {
      const method = String(a.method).toUpperCase() as 'POST' | 'PUT' | 'PATCH' | 'DELETE';
      const reqPath = String(a.path);
      if (!reqPath.startsWith('/')) {
        throw new Error('path must start with /');
      }
      const guildMatch = /^\/guilds\/(\d+)/.exec(reqPath);
      if (guildMatch?.[1]) {
        c.resolveGuildId(guildMatch[1]);
      }
      if (method === 'DELETE' && a.dryRun !== false) {
        return buildDryRunResult('discord_rest_mutate', { method, path: reqPath }, `Would execute DELETE ${reqPath}`);
      }
      return c.request({
        method,
        path: reqPath,
        query: a.query as Record<string, string | number | boolean | undefined> | undefined,
        body: a.body,
        reason: a.reason as string | undefined,
      });
    },
  },
];

export interface DiscordServerOptions {
  toolsets?: DiscordToolset[];
  readOnly?: boolean;
}

export function resolveRuntimeOptions(argv: string[]): DiscordServerOptions {
  let toolsetsRaw = process.env.DISCORD_MCP_TOOLSETS || 'ops';
  let readOnly = parseBooleanFlag(process.env.DISCORD_MCP_READ_ONLY, false);

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--read-only') {
      readOnly = true;
    } else if (arg === '--toolsets' && argv[i + 1]) {
      toolsetsRaw = argv[i + 1]!;
      i += 1;
    } else if (arg?.startsWith('--toolsets=')) {
      toolsetsRaw = arg.slice('--toolsets='.length);
    }
  }

  const requested = parseCsvList(toolsetsRaw);
  const selected: DiscordToolset[] =
    requested.length === 0 || requested.includes('all')
      ? [...ALL_TOOLSETS]
      : requested.map((name) => {
          if (!ALL_TOOLSETS.includes(name as DiscordToolset)) {
            throw new Error(`Unknown Discord toolset '${name}'. Valid toolsets: ${ALL_TOOLSETS.join(', ')}, all.`);
          }
          return name as DiscordToolset;
        });

  return { toolsets: selected, readOnly };
}

export function createDiscordMcpServer(options: DiscordServerOptions = {}): Server {
  const client = createDiscordClient();
  const activeToolsets = new Set<DiscordToolset>(options.toolsets ?? ['ops']);
  const readOnly = Boolean(options.readOnly);

  const activeSpecs = TOOL_SPECS.filter(
    (s) => activeToolsets.has(s.toolset) && (!readOnly || s.readOnly),
  );
  const specByName = new Map(activeSpecs.map((s) => [s.definition.name, s]));

  const server = new Server(
    { name: 'discord-mcp', version: '1.0.0' },
    { capabilities: { tools: {}, resources: {} } },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: activeSpecs.map((s) => s.definition),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (req) => {
    const spec = specByName.get(req.params.name);
    if (!spec) {
      return errorResult(`Unknown or disabled tool: ${req.params.name}`);
    }
    try {
      const result = await spec.handler(client, (req.params.arguments ?? {}) as Record<string, unknown>);
      return okJson(result);
    } catch (err) {
      return errorResult(err);
    }
  });

  server.setRequestHandler(ListResourcesRequestSchema, async () => ({
    resources: [
      { uri: 'discord://guild/summary', name: 'Guild Summary', mimeType: 'application/json' },
      { uri: 'discord://guild/channels', name: 'Guild Channels', mimeType: 'application/json' },
      { uri: 'discord://guild/roles', name: 'Guild Roles', mimeType: 'application/json' },
    ],
  }));

  server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
    const guildId = client.resolveGuildId();
    if (req.params.uri === 'discord://guild/summary') {
      const guild = await client.request({ method: 'GET', path: `/guilds/${guildId}`, query: { with_counts: true } });
      return { contents: [{ uri: req.params.uri, mimeType: 'application/json', text: JSON.stringify(guild, null, 2) }] };
    }
    if (req.params.uri === 'discord://guild/channels') {
      const channels = await client.request({ method: 'GET', path: `/guilds/${guildId}/channels` });
      return { contents: [{ uri: req.params.uri, mimeType: 'application/json', text: JSON.stringify(channels, null, 2) }] };
    }
    if (req.params.uri === 'discord://guild/roles') {
      const roles = await client.request({ method: 'GET', path: `/guilds/${guildId}/roles` });
      return { contents: [{ uri: req.params.uri, mimeType: 'application/json', text: JSON.stringify(roles, null, 2) }] };
    }
    throw new Error(`Unknown resource URI: ${req.params.uri}`);
  });

  return server;
}
