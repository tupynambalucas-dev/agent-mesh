#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

interface PresetsDocument {
  presets: Record<string, { plugins: string[] }>;
}

const repoRoot = path.resolve(import.meta.dirname, '..');
const presetsPath = path.join(repoRoot, 'presets.json');
const orgPluginsJsonPath = path.resolve(repoRoot, '..', '.agents', 'plugins.json');

const arg = process.argv[2];
if (!arg) {
  console.error('Usage: node scripts/mesh-use.mts <core|github|cloud|workspace|profile|all|core,github>');
  process.exit(1);
}

const presetsDoc = JSON.parse(fs.readFileSync(presetsPath, 'utf8')) as PresetsDocument;
const requested = arg.split(',').map((s) => (s.startsWith('preset-') ? s : `preset-${s.trim()}`));

const enabled = new Set<string>();
for (const key of requested) {
  const preset = presetsDoc.presets[key];
  if (!preset) {
    console.error(`[FAIL] Unknown preset '${key}'. Available: ${Object.keys(presetsDoc.presets).join(', ')}`);
    process.exit(1);
  }
  for (const p of preset.plugins) enabled.add(p);
}

const entry: { path: string; include_only?: string[] } = { path: 'agent-mesh/plugins/packages' };
if (!requested.includes('preset-all')) {
  entry.include_only = Array.from(enabled).sort();
}

const out = { entries: [entry] };
fs.mkdirSync(path.dirname(orgPluginsJsonPath), { recursive: true });
fs.writeFileSync(orgPluginsJsonPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(`[OK] Updated ${orgPluginsJsonPath} -> active plugins (${enabled.size}): ${Array.from(enabled).sort().join(', ')}`);
