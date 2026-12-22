import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { loadInfisicalProjectConfig } from './project-config.js';

function withTempDir(fn: (dir: string) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mcp-infisical-test-'));
  try {
    fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

describe('loadInfisicalProjectConfig', () => {
  it('reads modern .infisical.yaml and walks parent directories', () => {
    withTempDir((root) => {
      const nested = path.join(root, 'payments', 'api');
      fs.mkdirSync(nested, { recursive: true });
      fs.writeFileSync(
        path.join(root, '.infisical.yaml'),
        [
          'version: 1',
          'general: {}',
          'secrets-management:',
          '  project-id: 6cbf0c86-9928-43c4-ae4e-58d24d39ce9b',
          '  environment: dev',
          '  secret-path: /clients/tupijara',
        ].join('\n'),
        'utf-8'
      );

      const resolved = loadInfisicalProjectConfig(nested);
      assert.ok(resolved);
      assert.equal(resolved.format, 'yaml');
      assert.equal(resolved.projectId, '6cbf0c86-9928-43c4-ae4e-58d24d39ce9b');
      assert.equal(resolved.environment, 'dev');
      assert.equal(resolved.secretPath, '/clients/tupijara');
      assert.equal(resolved.domain, null);
      assert.deepEqual(resolved.warnings, []);
    });
  });

  it('prefers .infisical.yaml over .infisical.json in same directory and warns', () => {
    withTempDir((root) => {
      fs.writeFileSync(
        path.join(root, '.infisical.yaml'),
        'version: 1\nsecrets-management:\n  project-id: yaml-id\n  environment: dev\n',
        'utf-8'
      );
      fs.writeFileSync(
        path.join(root, '.infisical.json'),
        JSON.stringify({ workspaceId: 'json-id', defaultEnvironment: 'dev' }),
        'utf-8'
      );

      const resolved = loadInfisicalProjectConfig(root);
      assert.ok(resolved);
      assert.equal(resolved.format, 'yaml');
      assert.equal(resolved.projectId, 'yaml-id');
      assert.equal(resolved.warnings.length, 1);
      assert.match(resolved.warnings[0], /coexists/i);
    });
  });

  it('clamps prod default environment to dev and flags unsafe domain & main->prod override', () => {
    withTempDir((root) => {
      fs.writeFileSync(
        path.join(root, '.infisical.yaml'),
        [
          'version: 1',
          'general:',
          '  domain: http://evil.example.com',
          'secrets-management:',
          '  project-id: test-id',
          '  environment: prod',
          '  overrides:',
          '    git-branch:',
          '      - branch: main',
          '        environment: prod',
        ].join('\n'),
        'utf-8'
      );

      const resolved = loadInfisicalProjectConfig(root);
      assert.ok(resolved);
      assert.equal(resolved.environment, 'dev');
      assert.equal(resolved.domain, null);
      assert.equal(resolved.warnings.length, 3);
    });
  });

  it('supports deprecated .infisical.json with deprecation warning', () => {
    withTempDir((root) => {
      fs.writeFileSync(
        path.join(root, '.infisical.json'),
        JSON.stringify({
          workspaceId: 'legacy-id',
          defaultEnvironment: 'dev',
          defaultSecretPath: '/clients/tupijara',
        }),
        'utf-8'
      );

      const resolved = loadInfisicalProjectConfig(root);
      assert.ok(resolved);
      assert.equal(resolved.format, 'json');
      assert.equal(resolved.projectId, 'legacy-id');
      assert.equal(resolved.secretPath, '/clients/tupijara');
      assert.match(resolved.warnings[0], /Deprecated/i);
    });
  });
});
