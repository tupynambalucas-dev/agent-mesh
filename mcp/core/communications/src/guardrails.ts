const EMOJI_REGEX = /[\p{Extended_Pictographic}\uFE0F\u200D]/gu;

export function stripUnicodeEmojis(text: string): string {
  return text.replace(EMOJI_REGEX, '').replace(/\s{2,}/g, ' ').trim();
}

export function assertAllowedId(
  id: string,
  allowedIds: readonly string[],
  resourceLabel: string,
): void {
  if (allowedIds.length === 0) return;
  if (!allowedIds.includes(id)) {
    throw new Error(
      `Access denied: ${resourceLabel} '${id}' is not in the configured allow-list (${allowedIds.length} allowed).`,
    );
  }
}

export function parseCsvList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((v) => v.trim())
    .filter((v) => v.length > 0);
}

export function parseBooleanFlag(raw: string | undefined, defaultValue = false): boolean {
  if (raw === undefined || raw.trim() === '') return defaultValue;
  const normalized = raw.trim().toLowerCase();
  if (['true', '1', 'yes', 'on'].includes(normalized)) return true;
  if (['false', '0', 'no', 'off'].includes(normalized)) return false;
  throw new Error(`Invalid boolean setting value: '${raw}'. Expected true/false.`);
}

export interface DryRunPreview {
  dryRun: true;
  action: string;
  target: Record<string, unknown>;
  summary: string;
  nextStep: string;
}

export function buildDryRunResult(
  action: string,
  target: Record<string, unknown>,
  summary: string,
): DryRunPreview {
  return {
    dryRun: true,
    action,
    target,
    summary: stripUnicodeEmojis(summary),
    nextStep: 'Review the impact above and re-run with dryRun: false after explicit human confirmation.',
  };
}
