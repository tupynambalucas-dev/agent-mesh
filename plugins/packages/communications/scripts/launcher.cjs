#!/usr/bin/env node

/**
 * Sovereign Plugin MCP Launcher - communications plugin
 * Enterprise Standard for @tupynambalucas-dev
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const PLUGIN_NAME = 'communications';

function loadEnvCascade() {
  const candidates = [
    path.resolve(process.cwd(), '.env'),
    path.resolve(process.cwd(), '..', '.env'),
    path.resolve(__dirname, '..', '.env'),
    path.resolve(__dirname, '..', '..', '..', '.env'),
    path.resolve(__dirname, '..', '..', '..', '..', '.env'),
  ];
  for (const envPath of candidates) {
    if (fs.existsSync(envPath)) {
      try {
        const raw = fs.readFileSync(envPath, 'utf8');
        for (const line of raw.split('\n')) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('#')) continue;
          const eqIdx = trimmed.indexOf('=');
          if (eqIdx > 0) {
            const k = trimmed.slice(0, eqIdx).trim();
            const v = trimmed.slice(eqIdx + 1).trim();
            if (!process.env[k]) process.env[k] = v;
          }
        }
      } catch {
        // Ignore unreadable .env candidates
      }
    }
  }
}
loadEnvCascade();

function resolveMcpBin(pkgName, monorepoDir) {
  if (pkgName) {
    try {
      const pkgJsonPath = require.resolve(`${pkgName}/package.json`, {
        paths: [process.cwd(), __dirname],
      });
      const pkgBin = path.join(path.dirname(pkgJsonPath), 'dist', 'bin.cjs');
      if (fs.existsSync(pkgBin)) return pkgBin;
    } catch {
      // Fall back to monorepo resolution
    }
  }

  const candidates = [
    path.resolve(__dirname, '..', '..', '..', 'mcp', 'servers', monorepoDir, 'dist', 'bin.cjs'),
    path.resolve(__dirname, '..', '..', '..', '..', 'mcp', 'servers', monorepoDir, 'dist', 'bin.cjs'),
  ];
  for (const binPath of candidates) {
    if (fs.existsSync(binPath)) return binPath;
  }
  return null;
}

const targetService = process.argv[2] || 'communications';
const forwardedArgs = process.argv.slice(3);

if (targetService !== 'communications') {
  process.stderr.write(`[launcher:${PLUGIN_NAME}] Error: Unknown service '${targetService}'.\n`);
  process.exit(1);
}

const binPath = resolveMcpBin('@tupynambalucas-dev/mcp-communications', 'communications');
if (!binPath) {
  process.stderr.write(`[launcher:${PLUGIN_NAME}] Error: Could not locate mcp-communications dist/bin.cjs.\n`);
  process.exit(1);
}

const child = spawn(process.execPath, [binPath, ...forwardedArgs], {
  stdio: 'inherit',
  shell: false,
  env: process.env,
});
child.on('exit', (code) => process.exit(code || 0));
