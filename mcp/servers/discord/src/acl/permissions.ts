import { parseBooleanFlag } from '@tupynambalucas-dev/mcp-core-communications';

export const DISCORD_PERMS = {
  CREATE_INSTANT_INVITE: 1n << 0n,
  KICK_MEMBERS: 1n << 1n,
  BAN_MEMBERS: 1n << 2n,
  ADMINISTRATOR: 1n << 3n,
  MANAGE_CHANNELS: 1n << 4n,
  MANAGE_GUILD: 1n << 5n,
  ADD_REACTIONS: 1n << 6n,
  VIEW_AUDIT_LOG: 1n << 7n,
  STREAM: 1n << 9n,
  VIEW_CHANNEL: 1n << 10n,
  SEND_MESSAGES: 1n << 11n,
  MANAGE_MESSAGES: 1n << 13n,
  EMBED_LINKS: 1n << 14n,
  ATTACH_FILES: 1n << 15n,
  READ_MESSAGE_HISTORY: 1n << 16n,
  CONNECT: 1n << 20n,
  SPEAK: 1n << 21n,
  MUTE_MEMBERS: 1n << 22n,
  DEAFEN_MEMBERS: 1n << 23n,
  MOVE_MEMBERS: 1n << 24n,
  USE_VAD: 1n << 25n,
  MANAGE_NICKNAMES: 1n << 27n,
  MANAGE_ROLES: 1n << 28n,
  MANAGE_WEBHOOKS: 1n << 29n,
  MANAGE_GUILD_EXPRESSIONS: 1n << 30n,
  USE_APPLICATION_COMMANDS: 1n << 31n,
  MANAGE_EVENTS: 1n << 33n,
  MANAGE_THREADS: 1n << 34n,
  CREATE_PUBLIC_THREADS: 1n << 35n,
  CREATE_PRIVATE_THREADS: 1n << 36n,
  SEND_MESSAGES_IN_THREADS: 1n << 38n,
  MODERATE_MEMBERS: 1n << 40n,
  CREATE_EVENTS: 1n << 44n,
} as const;

export interface PermissionOverwrite {
  id: string;
  type: 0 | 1;
  allow?: string;
  deny?: string;
}

const DANGEROUS_MASK = DISCORD_PERMS.ADMINISTRATOR | DISCORD_PERMS.MANAGE_GUILD;

export function guardDangerousPermissions(bitfield: string | undefined): void {
  if (!bitfield) return;
  const allowDangerous = parseBooleanFlag(process.env.DISCORD_ALLOW_DANGEROUS_PERMS, false);
  if (allowDangerous) return;

  const bits = BigInt(bitfield);
  if ((bits & DANGEROUS_MASK) !== 0n) {
    throw new Error(
      'Blocked dangerous permission bitfield (ADMINISTRATOR or MANAGE_GUILD). Set DISCORD_ALLOW_DANGEROUS_PERMS=true explicitly to override.',
    );
  }
}

export function buildPrivateOverwrites(
  guildId: string,
  botUserId: string | undefined,
  denyEveryoneView: boolean,
  extraOverwrites?: PermissionOverwrite[],
): PermissionOverwrite[] | undefined {
  const overwrites: PermissionOverwrite[] = [...(extraOverwrites ?? [])];

  if (denyEveryoneView) {
    if (!overwrites.some((o) => o.id === guildId && o.type === 0)) {
      overwrites.push({
        id: guildId,
        type: 0,
        deny: DISCORD_PERMS.VIEW_CHANNEL.toString(),
      });
    }
    if (botUserId && !overwrites.some((o) => o.id === botUserId && o.type === 1)) {
      overwrites.push({
        id: botUserId,
        type: 1,
        allow: (DISCORD_PERMS.VIEW_CHANNEL | DISCORD_PERMS.MANAGE_CHANNELS | DISCORD_PERMS.MANAGE_WEBHOOKS).toString(),
      });
    }
  }

  for (const ow of overwrites) {
    guardDangerousPermissions(ow.allow);
  }

  return overwrites.length > 0 ? overwrites : undefined;
}
