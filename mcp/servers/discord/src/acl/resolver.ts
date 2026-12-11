import { stripUnicodeEmojis } from '@tupynambalucas-dev/mcp-core-communications';
import type { DiscordChannel, DiscordClient, DiscordRole } from './discord-client.js';

const SNOWFLAKE_RE = /^\d{17,20}$/;

function normalizeName(value: string): string {
  return stripUnicodeEmojis(value)
    .replace(/^[#@]+/, '')
    .replace(/^<[#@]&?!?(\d+)>$/, '$1')
    .toLowerCase()
    .replace(/[\u2502|\u30FB\u2500\u2022\u00B7\s_-]+/g, '');
}

export async function resolveChannelId(
  client: DiscordClient,
  guildId: string,
  nameOrId: string,
): Promise<string> {
  const cleaned = nameOrId.trim().replace(/^<#(\d+)>$/, '$1');
  if (SNOWFLAKE_RE.test(cleaned)) return cleaned;

  const channels = await client.request<DiscordChannel[]>({
    method: 'GET',
    path: `/guilds/${guildId}/channels`,
  });

  const lower = cleaned.replace(/^#/, '').toLowerCase();
  const exact = channels.find((c) => c.name?.toLowerCase() === lower);
  if (exact) return exact.id;

  const norm = normalizeName(cleaned);
  const normalized = channels.find((c) => c.name && normalizeName(c.name) === norm);
  if (normalized) return normalized.id;

  const suggestions = channels
    .filter((c) => c.name && normalizeName(c.name).includes(norm))
    .slice(0, 5)
    .map((c) => `#${c.name} (${c.id})`);

  throw new Error(
    `Discord channel '${nameOrId}' not found in guild ${guildId}.${
      suggestions.length > 0 ? ` Did you mean: ${suggestions.join(', ')}?` : ''
    }`,
  );
}

export async function resolveRoleId(
  client: DiscordClient,
  guildId: string,
  nameOrId: string,
): Promise<string> {
  const cleaned = nameOrId.trim().replace(/^<@&(\d+)>$/, '$1');
  if (SNOWFLAKE_RE.test(cleaned)) return cleaned;

  const roles = await client.request<DiscordRole[]>({
    method: 'GET',
    path: `/guilds/${guildId}/roles`,
  });

  const lower = cleaned.replace(/^@/, '').toLowerCase();
  const exact = roles.find((r) => r.name.toLowerCase() === lower);
  if (exact) return exact.id;

  const norm = normalizeName(cleaned);
  const normalized = roles.find((r) => normalizeName(r.name) === norm);
  if (normalized) return normalized.id;

  const suggestions = roles
    .filter((r) => normalizeName(r.name).includes(norm))
    .slice(0, 5)
    .map((r) => `@${r.name} (${r.id})`);

  throw new Error(
    `Discord role '${nameOrId}' not found in guild ${guildId}.${
      suggestions.length > 0 ? ` Did you mean: ${suggestions.join(', ')}?` : ''
    }`,
  );
}
