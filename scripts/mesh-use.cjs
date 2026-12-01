#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const presetsPath = path.join(repoRoot, 'presets.json');
const orgPluginsJsonPath = path.resolve(repoRoot, '..', '.agents', 'plugins.json');

const arg = process.argv[2];
if (!arg) {
  console.error('Usage: node scripts/mesh-use.cjs <core|github|cloud|workspace|profile|all|core,github>');
  process.exit(1);
}

const presetsDoc = JSON.parse(fs.readFileSync(presetsPath, 'utf8'));
const requested = arg.split(',').map((s) => (s.startsWith('preset-') ? s : `preset-${s.trim()}`));

const enabled = new Set();
for (const key of requested) {
  const preset = presetsDoc.presets[key];
  if (!preset) {
    console.error(`[FAIL] Unknown preset '${key}'. Available: ${Object.keys(presetsDoc.presets).join(', ')}`);
    process.exit(1);
  }
  for (const p of preset.plugins) enabled.add(p);
}

const entry = { path: 'agent-mesh/plugins/packages' };
if (!requested.includes('preset-all')) {
  entry.include_only = Array.from(enabled).sort();
}

const out = { entries: [entry] };
fs.mkdirSync(path.dirname(orgPluginsJsonPath), { recursive: true });
fs.writeFileSync(orgPluginsJsonPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(`[OK] Updated ${orgPluginsJsonPath} -> active plugins (${enabled.size}): ${Array.from(enabled).sort().join(', ')}`);
