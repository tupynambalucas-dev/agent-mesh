#!/usr/bin/env node

/**
 * Sovereign Plugin MCP Launcher - hostinger plugin
 * Enterprise Standard for @tupynambalucas-dev
 *
 * Wraps the official @hostinger/mcp server (https://github.com/hostinger/mcp)
 * with client-scoped .env cascade and absolute path resolution (anti-PATH hijacking).
 */

const { spawn, execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const PLUGIN_NAME = 'hostinger';
const REMOTE_MCP_URL = 'https://mcp.hostinger.com';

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
            const v = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
            if (v && !v.startsWith('<YOUR_') && !process.env[k]) {
              process.env[k] = v;
            }
          }
        }
      } catch {}
    }
  }
}

loadEnvCascade();

function resolveHostingerServerScript() {
  try {
    const pkgPath = require.resolve('@hostinger/mcp/package.json', {
      paths: [__dirname, path.resolve(__dirname, '..')],
    });
    const entry = path.join(path.dirname(pkgPath), 'src', 'servers', 'all.js');
    if (fs.existsSync(entry)) return entry;
  } catch {}

  try {
    const globalRoot = execSync('npm root -g', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const globalEntry = path.join(globalRoot, '@hostinger', 'mcp', 'src', 'servers', 'all.js');
    if (fs.existsSync(globalEntry)) return globalEntry;
  } catch {}

  return null;
}

function spawnCommand(bin, args) {
  const isWin = process.platform === 'win32';
  if (isWin && (bin === 'npx' || bin.endsWith('.cmd') || bin.endsWith('.bat'))) {
    return spawn('cmd.exe', ['/d', '/s', '/c', bin, ...args], {
      stdio: 'inherit',
      shell: false,
      env: process.env,
    });
  }
  return spawn(bin, args, {
    stdio: 'inherit',
    shell: false,
    env: process.env,
  });
}

const token = (process.env.HOSTINGER_API_TOKEN || '').trim();
const mode = (process.env.HOSTINGER_MCP_MODE || (token ? 'local' : 'remote')).toLowerCase();

if (mode === 'local' && token) {
  const scriptPath = resolveHostingerServerScript();
  if (scriptPath) {
    process.stderr.write(`[launcher:${PLUGIN_NAME}] Engaging @hostinger/mcp via absolute path: ${scriptPath}\n`);
    const child = spawn(process.execPath, [scriptPath], {
      stdio: 'inherit',
      shell: false,
      env: { ...process.env, HOSTINGER_API_TOKEN: token, DEBUG: process.env.DEBUG || 'false' },
    });
    child.on('exit', (code) => process.exit(code || 0));
  } else {
    process.stderr.write(
      `[launcher:${PLUGIN_NAME}] @hostinger/mcp not installed globally. Install with 'pnpm add -g @hostinger/mcp' (Node 24+) or unset HOSTINGER_API_TOKEN for remote OAuth.\n`,
    );
    const child = spawnCommand('npx', ['-y', '@hostinger/mcp']);
    child.on('exit', (code) => process.exit(code || 0));
  }
} else {
  process.stderr.write(`[launcher:${PLUGIN_NAME}] Engaging Hostinger remote MCP via OAuth: ${REMOTE_MCP_URL}\n`);
  const child = spawnCommand('npx', ['-y', 'mcp-remote', REMOTE_MCP_URL]);
  child.on('exit', (code) => process.exit(code || 0));
}
