#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const packagesDir = path.join(repoRoot, 'plugins', 'packages');
const outRoot = path.join(repoRoot, 'dist-plugins');

const OPT_IN_PLUGINS = new Set(['cloudflare', 'appsheet', 'gwork', 'profile']);

function copyRecursive(src, dst) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry === 'node_modules' || entry === '.turbo') continue;
      copyRecursive(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

function readJsonSafe(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, obj) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(obj, null, 2) + '\n', 'utf8');
}

fs.rmSync(outRoot, { recursive: true, force: true });
fs.mkdirSync(outRoot, { recursive: true });

let count = 0;
for (const plugin of fs.readdirSync(packagesDir).sort()) {
  const srcDir = path.join(packagesDir, plugin);
  if (!fs.statSync(srcDir).isDirectory()) continue;

  const dstDir = path.join(outRoot, plugin);
  fs.mkdirSync(dstDir, { recursive: true });

  const rootPlugin = readJsonSafe(path.join(srcDir, 'plugin.json')) || {};
  const pkgJson = readJsonSafe(path.join(srcDir, 'package.json')) || {};
  const mcpConfig = readJsonSafe(path.join(srcDir, 'mcp_config.json'));
  const hooksJson = readJsonSafe(path.join(srcDir, 'hooks.json'));

  const name = rootPlugin.name || plugin;
  const version = rootPlugin.version || pkgJson.version || '1.0.0';
  const description = rootPlugin.description || pkgJson.description || `Enterprise ${name} plugin.`;

  // 1. Agent Plugins 1.0.0 closed-schema root plugin.json
  const spec10Plugin = {
    $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
    name,
    version,
    description,
    license: 'Apache-2.0',
    repository: 'https://github.com/tupynambalucas-dev/agent-mesh'
  };
  writeJson(path.join(dstDir, 'plugin.json'), spec10Plugin);

  // 2. Google Antigravity .antigravity-plugin/plugin.json
  const agyPlugin = {
    name,
    version,
    description,
    ...(OPT_IN_PLUGINS.has(plugin) ? { disabled: true } : {})
  };
  writeJson(path.join(dstDir, '.antigravity-plugin', 'plugin.json'), agyPlugin);

  // 3. Claude Code .claude-plugin/plugin.json
  const claudePlugin = {
    name,
    version,
    description,
    license: 'Apache-2.0',
    repository: 'https://github.com/tupynambalucas-dev/agent-mesh'
  };
  writeJson(path.join(dstDir, '.claude-plugin', 'plugin.json'), claudePlugin);

  // 4. Multi-harness MCP configs
  if (mcpConfig && mcpConfig.mcpServers) {
    // Antigravity mcp_config.json
    writeJson(path.join(dstDir, 'mcp_config.json'), mcpConfig);

    // Claude Code .mcp.json (rewrite ${PLUGIN_ROOT} -> ${CLAUDE_PLUGIN_ROOT})
    const claudeMcp = JSON.parse(
      JSON.stringify(mcpConfig).replace(/\$\{PLUGIN_ROOT\}/g, '${CLAUDE_PLUGIN_ROOT}')
    );
    writeJson(path.join(dstDir, '.mcp.json'), claudeMcp);

    // Agent Plugins 1.0.0 mcp.json with explicit $schema and type
    const specServers = {};
    for (const [srvName, cfg] of Object.entries(mcpConfig.mcpServers)) {
      specServers[srvName] = {
        type: cfg.url ? 'streamable-http' : 'stdio',
        ...cfg
      };
    }
    writeJson(path.join(dstDir, 'mcp.json'), {
      $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
      mcpServers: specServers
    });
  }

  // 5. Multi-harness Hooks
  if (hooksJson) {
    writeJson(path.join(dstDir, 'hooks.json'), hooksJson);
    const claudeHooks = JSON.parse(
      JSON.stringify(hooksJson).replace(/\$\{PLUGIN_ROOT\}/g, '${CLAUDE_PLUGIN_ROOT}')
    );
    writeJson(path.join(dstDir, 'hooks', 'hooks.json'), claudeHooks);
  }

  // 6. Copy shared content assets once (rules/, skills/, scripts/, README.md)
  for (const sub of ['rules', 'skills', 'scripts', 'README.md']) {
    copyRecursive(path.join(srcDir, sub), path.join(dstDir, sub));
  }

  count++;
}

console.log(`[OK] Compiled ${count} multi-harness plugins into dist-plugins/`);
