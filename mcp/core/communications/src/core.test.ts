import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  AppDriftPointerSchema,
  assertAllowedId,
  buildDryRunResult,
  parseBooleanFlag,
  redactSecrets,
  stripUnicodeEmojis,
} from './index.js';

describe('@tupynambalucas-dev/mcp-core-communications', () => {
  it('redacts Bearer tokens, Bot tokens, access_token params, and Discord webhook tokens', () => {
    const raw =
      'Authorization: Bot abc.def.ghi | Bearer secret123 | https://discord.com/api/webhooks/123456/tok_xyz?access_token=meta999';
    const safe = redactSecrets(raw);
    assert.equal(safe.includes('abc.def.ghi'), false);
    assert.equal(safe.includes('secret123'), false);
    assert.equal(safe.includes('tok_xyz'), false);
    assert.equal(safe.includes('meta999'), false);
    assert.ok(safe.includes('[REDACTED]'));
  });

  it('strips Unicode emojis while preserving clean ASCII/UTF-8 text', () => {
    assert.equal(stripUnicodeEmojis('Alert \u{1F680} Production \u2705 Ready'), 'Alert Production Ready');
  });

  it('enforces allow-list IDs strictly', () => {
    assert.doesNotThrow(() => assertAllowedId('111', ['111', '222'], 'guild'));
    assert.throws(() => assertAllowedId('999', ['111', '222'], 'guild'), /Access denied/);
  });

  it('builds deterministic dry-run preview and enforces strict AppDriftPointerSchema', () => {
    const preview = buildDryRunResult('delete_channel', { channelId: '123' }, 'Deletes #temp');
    assert.equal(preview.dryRun, true);
    assert.equal(preview.action, 'delete_channel');

    assert.throws(() =>
      AppDriftPointerSchema.parse({
        provider: 'discord',
        appSlug: 'org-communications',
        appName: 'tupynambalucas-org-communications',
        driftCount: 1,
        severity: 'warning',
        trigger: 'cron',
        portalDriftUrl: 'https://identity-portal.tupynambalucas.dev/apps/org-communications/drift',
        leakedSecret: 'should-fail',
      }),
    );
  });

  it('parses boolean flags strictly', () => {
    assert.equal(parseBooleanFlag('true', false), true);
    assert.equal(parseBooleanFlag('0', true), false);
    assert.equal(parseBooleanFlag(undefined, true), true);
    assert.throws(() => parseBooleanFlag('maybe', false));
  });
});
