#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

interface PluginManifest {
  name?: string;
  version?: string;
  description?: string;
}

interface McpServerConfig {
  url?: string;
  command?: string;
  args?: string[];
  env?: Record<string, string>;
  [key: string]: unknown;
}

interface McpConfig {
  mcpServers?: Record<string, McpServerConfig>;
}

const repoRoot = path.resolve(import.meta.dirname, '..');
const packagesDir = path.join(repoRoot, 'plugins', 'packages');
const outRoot = path.join(repoRoot, 'dist-plugins');

const OPT_IN_PLUGINS = new Set<string>(['cloudflare', 'appsheet', 'gwork', 'profile', 'personas']);

function copyRecursive(src: string, dst: string): void {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (entry === 'node_modules' || entry === '.turbo' || entry === 'active-default-persona.md') continue;
      copyRecursive(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

function readJsonSafe<T>(filePath: string): T | null {
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
}

function writeJson(filePath: string, obj: unknown): void {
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

  const rootPlugin = readJsonSafe<PluginManifest>(path.join(srcDir, 'plugin.json')) ?? {};
  const pkgJson = readJsonSafe<PluginManifest>(path.join(srcDir, 'package.json')) ?? {};
  const mcpConfig = readJsonSafe<McpConfig>(path.join(srcDir, 'mcp_config.json'));
  const hooksJson = readJsonSafe<Record<string, unknown>>(path.join(srcDir, 'hooks.json'));

  const name = rootPlugin.name || plugin;
  const version = rootPlugin.version || pkgJson.version || '1.0.0';
  const description = rootPlugin.description || pkgJson.description || `Enterprise ${name} plugin.`;

  writeJson(path.join(dstDir, 'plugin.json'), {
    $schema: 'https://agent-plugins.org/schemas/1.1.0/plugin.schema.json',
    name,
    version,
    description,
    license: 'Apache-2.0',
    repository: 'https://github.com/tupynambalucas-dev/agent-mesh',
  });

  writeJson(path.join(dstDir, '.antigravity-plugin', 'plugin.json'), {
    name,
    version,
    description,
    ...(OPT_IN_PLUGINS.has(plugin) ? { disabled: true } : {}),
  });

  writeJson(path.join(dstDir, '.claude-plugin', 'plugin.json'), {
    name,
    version,
    description,
    license: 'Apache-2.0',
    repository: 'https://github.com/tupynambalucas-dev/agent-mesh',
  });

  if (mcpConfig?.mcpServers) {
    writeJson(path.join(dstDir, 'mcp_config.json'), mcpConfig);

    const claudeMcp = JSON.parse(
      JSON.stringify(mcpConfig).replace(/\$\{PLUGIN_ROOT\}/g, '${CLAUDE_PLUGIN_ROOT}')
    ) as McpConfig;
    writeJson(path.join(dstDir, '.mcp.json'), claudeMcp);

    const specServers: Record<string, McpServerConfig> = {};
    for (const [srvName, cfg] of Object.entries(mcpConfig.mcpServers)) {
      specServers[srvName] = {
        type: cfg.url ? 'streamable-http' : 'stdio',
        ...cfg,
      };
    }
    writeJson(path.join(dstDir, 'mcp.json'), {
      $schema: 'https://agent-plugins.org/schemas/1.1.0/mcp.schema.json',
      mcpServers: specServers,
    });
  }

  if (hooksJson) {
    writeJson(path.join(dstDir, 'hooks.json'), hooksJson);
    const claudeHooks = JSON.parse(
      JSON.stringify(hooksJson).replace(/\$\{PLUGIN_ROOT\}/g, '${CLAUDE_PLUGIN_ROOT}')
    ) as Record<string, unknown>;
    writeJson(path.join(dstDir, 'hooks', 'hooks.json'), claudeHooks);
  }

  for (const sub of ['agents', 'rules', 'skills', 'scripts', 'README.md']) {
    copyRecursive(path.join(srcDir, sub), path.join(dstDir, sub));
  }

  count++;
}

console.log(`[OK] Compiled ${count} multi-harness plugins into dist-plugins/`);
