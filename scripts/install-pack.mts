#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

interface PresetsDocument {
  presets: Record<string, { plugins: string[] }>;
}

const repoRoot = path.resolve(import.meta.dirname, '..');
const presetsPath = path.join(repoRoot, 'presets.json');
const distPluginsDir = path.join(repoRoot, 'dist-plugins');
const srcPluginsDir = path.join(repoRoot, 'plugins', 'packages');

const presetArgIdx = process.argv.indexOf('--preset');
const presetArg = presetArgIdx > -1 ? process.argv[presetArgIdx + 1] : 'all';
const scopeIdx = process.argv.indexOf('--scope');
const scope = scopeIdx > -1 ? process.argv[scopeIdx + 1] : 'user';

const presetsDoc = JSON.parse(fs.readFileSync(presetsPath, 'utf8')) as PresetsDocument;
const requested = presetArg.split(',').map((s) => (s.startsWith('preset-') ? s : `preset-${s.trim()}`));

const plugins = new Set<string>();
for (const key of requested) {
  const preset = presetsDoc.presets[key];
  if (!preset) {
    console.error(`[FAIL] Unknown preset '${key}'.`);
    process.exit(1);
  }
  for (const p of preset.plugins) plugins.add(p);
}

const sourceBase = fs.existsSync(distPluginsDir) ? distPluginsDir : srcPluginsDir;
const targetBase =
  scope === 'project'
    ? path.resolve(process.cwd(), '.agents', 'plugins')
    : path.join(os.homedir(), '.gemini', 'config', 'plugins');

fs.mkdirSync(targetBase, { recursive: true });

for (const name of Array.from(plugins).sort()) {
  const src = path.join(sourceBase, name);
  const tmp = path.join(targetBase, `.staging-${name}-${Date.now()}`);
  const dst = path.join(targetBase, name);
  if (!fs.existsSync(src)) continue;
  fs.cpSync(src, tmp, { recursive: true, force: true });
  fs.rmSync(dst, { recursive: true, force: true });
  fs.renameSync(tmp, dst);
}

console.log(`[OK] Staged ${plugins.size} plugins physically into ${targetBase} (zero symlinks).`);
