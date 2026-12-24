import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  diffAppManifestAgainstLive,
  extractExpectedManifestFields,
  resolveFoundationManifestsDir,
} from '../apps.tool.js';
import { getToolsForScope, parseScopeArg, orgScopeTools, repoScopeTools, allTools } from '../index.js';
import { validateRulesetRules } from '../rulesets.tool.js';
import { updateOrgSettingsSchema } from '../repos.tool.js';
import { handleDeleteOrgTeam } from '../teams.tool.js';

test('apps.tool: parses canonical nested manifest.github.* fields', () => {
  const extracted = extractExpectedManifestFields({
    github: {
      name: 'tupynambalucas-org-manager',
      default_permissions: { members: 'write', administration: 'write' },
      default_events: ['push'],
    },
  });
  assert.equal(extracted.name, 'tupynambalucas-org-manager');
  assert.deepEqual(extracted.permissions, { members: 'write', administration: 'write' });
  assert.deepEqual(extracted.events, ['push']);
});

test('apps.tool: detects bidirectional drift (missing, mismatched, extra permissions & events)', () => {
  const report = diffAppManifestAgainstLive(
    'org-manager',
    {
      github: {
        name: 'tupynambalucas-org-manager',
        default_permissions: {
          members: 'write',
          administration: 'write',
          organization_plan: 'read',
        },
        default_events: ['check_run'],
      },
    },
    {
      id: 179571234,
      app_id: 5648756,
      app_slug: 'tupynambalucas-org-manager',
      permissions: {
        members: 'read',
        administration: 'write',
        contents: 'write',
      },
      events: ['pull_request'],
    },
  );

  assert.equal(report.status, 'DRIFT_DETECTED');
  assert.deepEqual(report.missing_permissions, ['organization_plan:read']);
  assert.deepEqual(report.mismatched_permissions, ['members(live:read,expected:write)']);
  assert.deepEqual(report.extra_permissions, ['contents:write']);
  assert.deepEqual(report.missing_events, ['check_run']);
  assert.deepEqual(report.extra_events, ['pull_request']);
});

test('apps.tool: reports IN_SYNC when manifest and live installation match exactly', () => {
  const report = diffAppManifestAgainstLive(
    'org-guardian',
    {
      github: {
        name: 'tupynambalucas-org-guardian',
        default_permissions: { checks: 'read', metadata: 'read' },
        default_events: ['check_run', 'pull_request'],
      },
    },
    {
      id: 186656921,
      app_id: 5959745,
      app_slug: 'tupynambalucas-org-guardian',
      permissions: { checks: 'read', metadata: 'read' },
      events: ['pull_request', 'check_run'],
    },
  );

  assert.equal(report.status, 'IN_SYNC');
  assert.equal(report.drifts.length, 0);
});

test('tools/index: parseScopeArg and scope isolation have zero overlap', () => {
  assert.equal(parseScopeArg(['--scope=org']), 'org');
  assert.equal(parseScopeArg(['--scope', 'repo']), 'repo');
  assert.equal(parseScopeArg([], 'org'), 'org');
  assert.equal(parseScopeArg([]), 'all');

  const orgNames = new Set(orgScopeTools.map((t) => t.name));
  const repoNames = new Set(repoScopeTools.map((t) => t.name));
  for (const name of orgNames) {
    assert.equal(repoNames.has(name), false, `Tool '${name}' duplicated across org and repo scopes`);
  }
  assert.equal(getToolsForScope('all').length, allTools.length);
  assert.equal(orgScopeTools.length + repoScopeTools.length, allTools.length);
});

test('rulesets.tool: validates file_extension_restriction requires *.ext pattern', () => {
  assert.doesNotThrow(() =>
    validateRulesetRules([
      {
        type: 'file_extension_restriction',
        parameters: { restricted_file_extensions: ['*.pem', '*.key'] },
      },
    ]),
  );

  assert.throws(
    () =>
      validateRulesetRules([
        {
          type: 'file_extension_restriction',
          parameters: { restricted_file_extensions: ['pem'] },
        },
      ]),
    /must match '\*\.ext'/,
  );
});

test('repos.tool: updateOrgSettingsSchema strictly blocks billing, 2FA, and unknown fields', () => {
  assert.doesNotThrow(() =>
    updateOrgSettingsSchema.parse({
      org: 'tupynambalucas-dev',
      default_repository_permission: 'none',
      web_commit_signoff_required: true,
    }),
  );

  assert.throws(() =>
    updateOrgSettingsSchema.parse({
      org: 'tupynambalucas-dev',
      billing_email: 'evil@example.com',
    }),
  );

  assert.throws(() =>
    updateOrgSettingsSchema.parse({
      org: 'tupynambalucas-dev',
      two_factor_requirement_enabled: false,
    }),
  );
});

test('teams.tool: delete_org_team rejects missing confirm_delete or mismatched expected_slug', async () => {
  await assert.rejects(
    () =>
      handleDeleteOrgTeam({
        team_slug: 'core-engineers',
        expected_slug: 'wrong-slug',
        confirm_delete: true,
      }),
    /does not match team_slug/,
  );

  await assert.rejects(() =>
    handleDeleteOrgTeam({
      team_slug: 'core-engineers',
      expected_slug: 'core-engineers',
      confirm_delete: false,
    }),
  );
});

test('apps.tool: resolveFoundationManifestsDir walks up deep plugin/dist directories and honors env override', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'mcp-gov-test-'));
  try {
    const manifestsDir = path.join(tmpRoot, 'foundation', 'identity', 'apps', 'github');
    const deepPluginDir = path.join(tmpRoot, 'agent-mesh', 'plugins', 'packages', 'github-org');
    const deepDistDir = path.join(tmpRoot, 'agent-mesh', 'mcp', 'servers', 'github-governance', 'dist');
    fs.mkdirSync(manifestsDir, { recursive: true });
    fs.mkdirSync(deepPluginDir, { recursive: true });
    fs.mkdirSync(deepDistDir, { recursive: true });

    assert.equal(resolveFoundationManifestsDir([deepPluginDir], undefined), manifestsDir);
    assert.equal(resolveFoundationManifestsDir([deepDistDir], undefined), manifestsDir);
    assert.equal(resolveFoundationManifestsDir([os.tmpdir()], manifestsDir), manifestsDir);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
