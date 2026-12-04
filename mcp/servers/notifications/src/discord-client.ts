const DISCORD_API_BASE = 'https://discord.com/api/v10';

export interface DiscordRequestOptions {
  method: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  path: string;
  body?: unknown;
  reason?: string;
}

function resolveBotToken(): string {
  const token = process.env.DISCORD_BOT_TOKEN?.trim();
  if (!token) {
    throw new Error('DISCORD_BOT_TOKEN environment variable is required for Discord API operations.');
  }
  return token;
}

export function resolveGuildId(explicitGuildId?: string): string {
  const guildId = explicitGuildId?.trim() || process.env.DISCORD_GUILD_ID?.trim();
  if (!guildId) {
    throw new Error('guildId parameter or DISCORD_GUILD_ID environment variable is required.');
  }
  return guildId;
}

export async function discordApiRequest<T = unknown>(options: DiscordRequestOptions): Promise<T> {
  const token = resolveBotToken();
  const headers: Record<string, string> = {
    Authorization: `Bot ${token}`,
    'User-Agent': 'tupynambalucas-ops-bot (https://identity-portal.tupynambalucas.dev, 1.0.0)',
  };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.reason) {
    headers['X-Audit-Log-Reason'] = encodeURIComponent(options.reason);
  }

  const response = await fetch(`${DISCORD_API_BASE}${options.path}`, {
    method: options.method,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (response.status === 204) {
    return { ok: true, status: 204 } as T;
  }

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`Discord API ${options.method} ${options.path} failed (${response.status}): ${text}`);
  }

  return text ? (JSON.parse(text) as T) : ({ ok: true, status: response.status } as T);
}

export async function executeDiscordWebhook(params: {
  webhookUrl: string;
  username?: string;
  content?: string;
  embeds?: Array<Record<string, unknown>>;
}): Promise<{ ok: boolean; status: number }> {
  const response = await fetch(params.webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...(params.username ? { username: params.username } : {}),
      ...(params.content ? { content: params.content } : {}),
      ...(params.embeds ? { embeds: params.embeds } : {}),
      allowed_mentions: { parse: [] },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Discord webhook execution failed (${response.status}): ${text}`);
  }

  return { ok: true, status: response.status };
}
