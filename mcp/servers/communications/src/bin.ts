#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';
import { discordApiRequest, executeDiscordWebhook, resolveGuildId } from './discord-client.js';
import {
  checkNotificationsHealth,
  dispatchAppChangeAlert,
  dispatchPlatformAlert,
} from './notifications-client.js';

const TOOLS = [
  {
    name: 'discord_list_channels',
    description: 'List all categories and channels in the configured Discord guild (requires VIEW_CHANNEL).',
    inputSchema: {
      type: 'object',
      properties: {
        guildId: { type: 'string', description: 'Optional Discord Guild ID (defaults to DISCORD_GUILD_ID).' },
      },
    },
  },
  {
    name: 'discord_create_category',
    description: 'Create a Discord channel category (type 4) in the guild with optional private RBAC overwrites (requires MANAGE_CHANNELS).',
    inputSchema: {
      type: 'object',
      required: ['name'],
      properties: {
        guildId: { type: 'string' },
        name: { type: 'string', description: 'Category name (e.g. Operations, Community).' },
        position: { type: 'number' },
        denyEveryoneView: {
          type: 'boolean',
          description: 'When true, denies VIEW_CHANNEL (1024) for @everyone so the category is private to staff/bots.',
        },
        permissionOverwrites: {
          type: 'array',
          description: 'Optional Discord permission_overwrites array ({ id, type, allow?, deny? }).',
          items: { type: 'object' },
        },
        reason: { type: 'string' },
      },
    },
  },
  {
    name: 'discord_create_text_channel',
    description: 'Create a Discord text channel (type 0) optionally under a category with optional RBAC overwrites (requires MANAGE_CHANNELS).',
    inputSchema: {
      type: 'object',
      required: ['name'],
      properties: {
        guildId: { type: 'string' },
        name: { type: 'string', description: 'Lowercase kebab-case channel name (e.g. identity-alerts, pull-requests).' },
        parentId: { type: 'string', description: 'Optional parent category channel ID.' },
        topic: { type: 'string' },
        denyEveryoneView: {
          type: 'boolean',
          description: 'When true, denies VIEW_CHANNEL (1024) for @everyone.',
        },
        permissionOverwrites: {
          type: 'array',
          description: 'Optional Discord permission_overwrites array ({ id, type, allow?, deny? }).',
          items: { type: 'object' },
        },
        reason: { type: 'string' },
      },
    },
  },
  {
    name: 'discord_delete_channel',
    description: 'Delete a Discord channel or category by ID (destructive; requires explicit user confirmation).',
    inputSchema: {
      type: 'object',
      required: ['channelId'],
      properties: {
        channelId: { type: 'string' },
        reason: { type: 'string' },
      },
    },
  },
  {
    name: 'discord_list_webhooks',
    description: 'List all incoming webhooks in the guild or in a specific channel (requires MANAGE_WEBHOOKS).',
    inputSchema: {
      type: 'object',
      properties: {
        guildId: { type: 'string' },
        channelId: { type: 'string', description: 'Optional channel ID to narrow scope.' },
      },
    },
  },
  {
    name: 'discord_create_webhook',
    description: 'Create an incoming webhook on a Discord channel (requires MANAGE_WEBHOOKS).',
    inputSchema: {
      type: 'object',
      required: ['channelId', 'name'],
      properties: {
        channelId: { type: 'string' },
        name: { type: 'string', description: 'Webhook display name (1-80 chars, cannot contain clyde/discord).' },
        reason: { type: 'string' },
      },
    },
  },
  {
    name: 'discord_delete_webhook',
    description: 'Delete a Discord webhook permanently by ID (destructive; requires explicit user confirmation).',
    inputSchema: {
      type: 'object',
      required: ['webhookId'],
      properties: {
        webhookId: { type: 'string' },
        reason: { type: 'string' },
      },
    },
  },
  {
    name: 'discord_execute_webhook',
    description: 'Send a test or operational message to a Discord incoming webhook with allowed_mentions disabled.',
    inputSchema: {
      type: 'object',
      required: ['webhookUrl'],
      properties: {
        webhookUrl: { type: 'string' },
        username: { type: 'string' },
        content: { type: 'string' },
        embeds: { type: 'array', items: { type: 'object' } },
      },
    },
  },
  {
    name: 'notifications_health',
    description: 'Check liveness and binding readiness on https://notify.tupynambalucas.dev/api/health.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'notifications_dispatch_alert',
    description: 'Dispatch a structured platform alert to POST /api/notify (requires NOTIFICATIONS_API_KEY).',
    inputSchema: {
      type: 'object',
      required: ['channel', 'title', 'summary'],
      properties: {
        channel: { type: 'string', enum: ['contact', 'identity', 'prs', 'security', 'deploys'] },
        severity: { type: 'string', enum: ['info', 'warning', 'critical', 'success'] },
        title: { type: 'string' },
        summary: { type: 'string' },
        source: { type: 'string' },
        actionUrl: { type: 'string' },
        sendEmail: { type: 'boolean' },
        sendDiscord: { type: 'boolean' },
      },
    },
  },
  {
    name: 'notifications_dispatch_app_change',
    description: 'Dispatch a Zero-Leakage app drift pointer alert to POST /api/notify/app-change.',
    inputSchema: {
      type: 'object',
      required: ['provider', 'appSlug', 'appName', 'driftCount'],
      properties: {
        provider: { type: 'string', enum: ['github', 'gcloud', 'discord'] },
        appSlug: { type: 'string' },
        appName: { type: 'string' },
        driftCount: { type: 'number' },
        severity: { type: 'string', enum: ['info', 'warning', 'critical', 'success'] },
        trigger: { type: 'string', enum: ['scheduled-drift', 'manifest-push', 'manual-audit'] },
        portalDriftUrl: { type: 'string' },
      },
    },
  },
] as const;

async function handleTool(name: string, args: Record<string, unknown>): Promise<unknown> {
  switch (name) {
    case 'discord_list_channels': {
      const guildId = resolveGuildId(args.guildId as string | undefined);
      return discordApiRequest({ method: 'GET', path: `/guilds/${guildId}/channels` });
    }
    case 'discord_create_category': {
      const overwriteSchema = z.object({
        id: z.string().min(1),
        type: z.union([z.literal(0), z.literal(1)]),
        allow: z.string().optional(),
        deny: z.string().optional(),
      });
      const parsed = z
        .object({
          guildId: z.string().optional(),
          name: z.string().min(1).max(100),
          position: z.number().int().optional(),
          denyEveryoneView: z.boolean().optional(),
          permissionOverwrites: z.array(overwriteSchema).optional(),
          reason: z.string().optional(),
        })
        .parse(args);
      const guildId = resolveGuildId(parsed.guildId);
      const overwrites = [...(parsed.permissionOverwrites ?? [])];
      if (parsed.denyEveryoneView && !overwrites.some((o) => o.id === guildId && o.type === 0)) {
        overwrites.push({ id: guildId, type: 0, deny: '1024' });
      }
      return discordApiRequest({
        method: 'POST',
        path: `/guilds/${guildId}/channels`,
        body: {
          name: parsed.name,
          type: 4,
          ...(parsed.position !== undefined ? { position: parsed.position } : {}),
          ...(overwrites.length > 0 ? { permission_overwrites: overwrites } : {}),
        },
        reason: parsed.reason,
      });
    }
    case 'discord_create_text_channel': {
      const overwriteSchema = z.object({
        id: z.string().min(1),
        type: z.union([z.literal(0), z.literal(1)]),
        allow: z.string().optional(),
        deny: z.string().optional(),
      });
      const parsed = z
        .object({
          guildId: z.string().optional(),
          name: z.string().min(1).max(100),
          parentId: z.string().optional(),
          topic: z.string().max(1024).optional(),
          denyEveryoneView: z.boolean().optional(),
          permissionOverwrites: z.array(overwriteSchema).optional(),
          reason: z.string().optional(),
        })
        .parse(args);
      const guildId = resolveGuildId(parsed.guildId);
      const overwrites = [...(parsed.permissionOverwrites ?? [])];
      if (parsed.denyEveryoneView && !overwrites.some((o) => o.id === guildId && o.type === 0)) {
        overwrites.push({ id: guildId, type: 0, deny: '1024' });
      }
      return discordApiRequest({
        method: 'POST',
        path: `/guilds/${guildId}/channels`,
        body: {
          name: parsed.name,
          type: 0,
          ...(parsed.parentId ? { parent_id: parsed.parentId } : {}),
          ...(parsed.topic ? { topic: parsed.topic } : {}),
          ...(overwrites.length > 0 ? { permission_overwrites: overwrites } : {}),
        },
        reason: parsed.reason,
      });
    }
    case 'discord_delete_channel': {
      const parsed = z.object({ channelId: z.string().min(1), reason: z.string().optional() }).parse(args);
      return discordApiRequest({
        method: 'DELETE',
        path: `/channels/${parsed.channelId}`,
        reason: parsed.reason,
      });
    }
    case 'discord_list_webhooks': {
      const channelId = (args.channelId as string | undefined)?.trim();
      if (channelId) {
        return discordApiRequest({ method: 'GET', path: `/channels/${channelId}/webhooks` });
      }
      const guildId = resolveGuildId(args.guildId as string | undefined);
      return discordApiRequest({ method: 'GET', path: `/guilds/${guildId}/webhooks` });
    }
    case 'discord_create_webhook': {
      const parsed = z
        .object({
          channelId: z.string().min(1),
          name: z.string().min(1).max(80),
          reason: z.string().optional(),
        })
        .parse(args);
      return discordApiRequest({
        method: 'POST',
        path: `/channels/${parsed.channelId}/webhooks`,
        body: { name: parsed.name },
        reason: parsed.reason,
      });
    }
    case 'discord_delete_webhook': {
      const parsed = z.object({ webhookId: z.string().min(1), reason: z.string().optional() }).parse(args);
      return discordApiRequest({
        method: 'DELETE',
        path: `/webhooks/${parsed.webhookId}`,
        reason: parsed.reason,
      });
    }
    case 'discord_execute_webhook': {
      const parsed = z
        .object({
          webhookUrl: z.string().url(),
          username: z.string().optional(),
          content: z.string().optional(),
          embeds: z.array(z.record(z.string(), z.unknown())).optional(),
        })
        .parse(args);
      return executeDiscordWebhook(parsed);
    }
    case 'notifications_health':
      return checkNotificationsHealth();
    case 'notifications_dispatch_alert':
      return dispatchPlatformAlert(args);
    case 'notifications_dispatch_app_change':
      return dispatchAppChangeAlert(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

async function main(): Promise<void> {
  const server = new Server(
    { name: 'communications-mcp', version: '1.0.0' },
    { capabilities: { tools: {} } }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [...TOOLS],
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    try {
      const result = await handleTool(
        request.params.name,
        (request.params.arguments ?? {}) as Record<string, unknown>
      );
      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        isError: true,
        content: [{ type: 'text', text: message }],
      };
    }
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write('Notifications MCP server running on stdio\n');
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  process.stderr.write(`Fatal error: ${message}\n`);
  process.exit(1);
});
