#!/usr/bin/env node

/**
 * Direct Discord REST API v10 CLI Fallback for @tupynambalucas-dev/plugin-discord.
 *
 * Usage (zero-leak via Infisical or local org/.env):
 *   node scripts/discord-api.mjs GET /guilds/{guildId}/channels
 *   node scripts/discord-api.mjs PATCH /guilds/{guildId} '{"description":"..."}' --reason "Update guild"
 *   node scripts/discord-api.mjs enable-community --rules <id> --updates <id> --description "..."
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DISCORD_API_BASE = 'https://discord.com/api/v10';

function loadEnvCascade() {
  const candidates = [
    path.resolve(process.cwd(), '.env'),
    path.resolve(process.cwd(), '..', '.env'),
    path.resolve(__dirname, '..', '..', '..', '..', '.env'),
  ];
  for (const envPath of candidates) {
    if (!fs.existsSync(envPath)) continue;
    for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx > 0) {
        const key = trimmed.slice(0, idx).trim();
        const val = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
        if (!process.env[key]) process.env[key] = val;
      }
    }
  }
}

loadEnvCascade();

async function requestDiscord(method, reqPath, body, reason) {
  const token = process.env.DISCORD_BOT_TOKEN?.trim();
  if (!token) {
    throw new Error('DISCORD_BOT_TOKEN is required (inject via Infisical /communications/discord or local .env).');
  }
  const guildId = process.env.DISCORD_GUILD_ID?.trim();
  const resolvedPath = guildId ? reqPath.replace(/\{guildId\}/g, guildId) : reqPath;
  const headers = {
    Authorization: `Bot ${token}`,
    'Content-Type': 'application/json',
  };
  if (reason) headers['X-Audit-Log-Reason'] = encodeURIComponent(reason);

  const res = await fetch(`${DISCORD_API_BASE}${resolvedPath}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`${method} ${resolvedPath} -> HTTP ${res.status}: ${text}`);
  }
  return text ? JSON.parse(text) : { ok: true, status: res.status };
}

function getFlag(args, name) {
  const idx = args.indexOf(name);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : undefined;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    process.stderr.write(
      'Usage:\n' +
        '  node scripts/discord-api.mjs <GET|POST|PUT|PATCH|DELETE> <path> [jsonBody] [--reason "..."]\n' +
        '  node scripts/discord-api.mjs enable-community --rules <channelId> --updates <channelId> --description "<text>" [--locale en-US]\n',
    );
    process.exit(1);
  }

  const reason = getFlag(args, '--reason');

  if (args[0] === 'enable-community') {
    const guildId = getFlag(args, '--guild') || process.env.DISCORD_GUILD_ID?.trim();
    const rulesId = getFlag(args, '--rules');
    const updatesId = getFlag(args, '--updates');
    const description = getFlag(args, '--description');
    const locale = getFlag(args, '--locale') || 'en-US';
    if (!guildId || !rulesId || !updatesId || !description) {
      throw new Error('enable-community requires --rules, --updates, --description (and DISCORD_GUILD_ID or --guild).');
    }
    const current = await requestDiscord('GET', `/guilds/${guildId}`);
    const features = Array.from(new Set([...(current.features ?? []), 'COMMUNITY']));
    const updated = await requestDiscord(
      'PATCH',
      `/guilds/${guildId}`,
      {
        features,
        rules_channel_id: rulesId,
        public_updates_channel_id: updatesId,
        description: description.slice(0, 300),
        preferred_locale: locale,
        verification_level: 1,
        explicit_content_filter: 2,
        default_message_notifications: 1,
      },
      reason || 'Enable native Discord Community mode and rules channel',
    );
    process.stdout.write(JSON.stringify({
      id: updated.id,
      name: updated.name,
      features: updated.features,
      rules_channel_id: updated.rules_channel_id,
      public_updates_channel_id: updated.public_updates_channel_id,
      description: updated.description,
    }, null, 2) + '\n');
    return;
  }

  const method = args[0].toUpperCase();
  const reqPath = args[1];
  if (!reqPath || !reqPath.startsWith('/')) {
    throw new Error('Request path must start with /');
  }
  const rawBody = args[2] && !args[2].startsWith('--') ? JSON.parse(args[2]) : undefined;
  const result = await requestDiscord(method, reqPath, rawBody, reason);
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
}

main().catch((err) => {
  process.stderr.write(`[discord-api] Error: ${err.message}\n`);
  process.exit(1);
});
