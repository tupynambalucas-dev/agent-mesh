import {
  assertAllowedId,
  createRestClient,
  parseBooleanFlag,
  parseCsvList,
  stripUnicodeEmojis,
  type RestClient,
} from '@tupynambalucas-dev/mcp-core-communications';

const DISCORD_API_BASE = 'https://discord.com/api/v10';

export interface DiscordChannel {
  id: string;
  name?: string;
  type: number;
  parent_id?: string | null;
  topic?: string | null;
  position?: number;
  permission_overwrites?: Array<{ id: string; type: number; allow: string; deny: string }>;
}

export interface DiscordRole {
  id: string;
  name: string;
  color: number;
  position: number;
  permissions: string;
  managed: boolean;
  hoist: boolean;
  mentionable: boolean;
}

export interface DiscordWebhook {
  id: string;
  type: number;
  channel_id: string;
  guild_id?: string;
  name: string | null;
  token?: string;
  url?: string;
}

export interface DiscordClient {
  resolveGuildId(guildId?: string): string;
  getBotUserId(): Promise<string | undefined>;
  request<T = unknown>(options: {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    path: string;
    query?: Record<string, string | number | boolean | undefined>;
    body?: unknown;
    reason?: string;
  }): Promise<T>;
  executeWebhook(
    webhookUrl: string,
    payload: { content?: string; username?: string; embeds?: Array<Record<string, unknown>>; allowEmojis?: boolean },
  ): Promise<unknown>;
}

export function createDiscordClient(): DiscordClient {
  let cachedBotUserId: string | undefined;

  const rest: RestClient = createRestClient({
    baseUrl: DISCORD_API_BASE,
    defaultHeaders: () => {
      const token = process.env.DISCORD_BOT_TOKEN?.trim();
      if (!token) {
        throw new Error(
          'DISCORD_BOT_TOKEN is not configured. Store it in Infisical (/communications/discord) or local .env.',
        );
      }
      return { Authorization: `Bot ${token}` };
    },
  });

  function getAllowedGuilds(): string[] {
    const explicit = parseCsvList(process.env.DISCORD_ALLOWED_GUILDS);
    if (explicit.length > 0) return explicit;
    const defaultGuild = process.env.DISCORD_GUILD_ID?.trim();
    return defaultGuild ? [defaultGuild] : [];
  }

  return {
    resolveGuildId(guildId?: string): string {
      const resolved = guildId?.trim() || process.env.DISCORD_GUILD_ID?.trim();
      if (!resolved) {
        throw new Error('guildId is required (pass guildId argument or set DISCORD_GUILD_ID).');
      }
      assertAllowedId(resolved, getAllowedGuilds(), 'Discord guild');
      return resolved;
    },

    async getBotUserId(): Promise<string | undefined> {
      if (cachedBotUserId) return cachedBotUserId;
      try {
        const me = await rest.request<{ id?: string }>({ method: 'GET', path: '/users/@me' });
        if (me?.id) cachedBotUserId = me.id;
      } catch {
        return undefined;
      }
      return cachedBotUserId;
    },

    async request<T = unknown>(options: {
      method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
      path: string;
      query?: Record<string, string | number | boolean | undefined>;
      body?: unknown;
      reason?: string;
    }): Promise<T> {
      const headers: Record<string, string> = {};
      if (options.reason) {
        headers['X-Audit-Log-Reason'] = encodeURIComponent(stripUnicodeEmojis(options.reason));
      }
      return rest.request<T>({
        method: options.method ?? 'GET',
        path: options.path,
        query: options.query,
        body: options.body,
        headers,
      });
    },

    async executeWebhook(
      webhookUrl: string,
      payload: { content?: string; username?: string; embeds?: Array<Record<string, unknown>>; allowEmojis?: boolean },
    ): Promise<unknown> {
      if (!/^https:\/\/(canary\.|ptb\.)?discord(app)?\.com\/api\/webhooks\/\d+\/[A-Za-z0-9._-]+/.test(webhookUrl)) {
        throw new Error('Invalid Discord webhook URL format.');
      }
      const allowEmojis =
        typeof payload.allowEmojis === 'boolean'
          ? payload.allowEmojis
          : parseBooleanFlag(process.env.DISCORD_ALLOW_EMOJIS ?? process.env.DISCORD_ALLOW_CHANNEL_EMOJIS, true);
      const format = (v: string) => (allowEmojis ? v.trim() : stripUnicodeEmojis(v));
      const webhookRest = createRestClient({ baseUrl: '' });
      return webhookRest.request({
        method: 'POST',
        path: webhookUrl,
        query: { wait: true },
        body: {
          ...(payload.content ? { content: format(payload.content) } : {}),
          ...(payload.username ? { username: format(payload.username) } : {}),
          ...(payload.embeds ? { embeds: payload.embeds } : {}),
          allowed_mentions: { parse: [] },
        },
      });
    },
  };
}
