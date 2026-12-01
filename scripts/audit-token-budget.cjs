#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const packagesDir = path.join(repoRoot, 'plugins', 'packages');

const MAX_ALWAYS_ON_RULE_TOKENS = 3500;
const MAX_SKILL_LINES_INHOUSE = 125;
const MAX_DESC_CHARS_WARN = 180;

let alwaysOnBytes = 0;
let conditionalBytes = 0;
let totalSkills = 0;
let totalDescChars = 0;
const errors = [];
const warnings = [];

for (const plugin of fs.readdirSync(packagesDir).sort()) {
  const pluginDir = path.join(packagesDir, plugin);
  if (!fs.statSync(pluginDir).isDirectory()) continue;

  // 1. Audit rules/
  const rulesDir = path.join(pluginDir, 'rules');
  if (fs.existsSync(rulesDir)) {
    for (const file of fs.readdirSync(rulesDir)) {
      if (!file.endsWith('.md')) continue;
      const fullPath = path.join(rulesDir, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const bytes = Buffer.byteLength(raw, 'utf8');

      if (file === 'AGENTS.md' || file === 'GEMINI.md') {
        if (plugin !== 'atelier') {
          errors.push(`[RULE] ${plugin}/rules/${file}: Domain plugins must use rules/${plugin}.md with trigger: glob|model_decision (AGENTS.md is unconditionally always_on).`);
        }
        alwaysOnBytes += bytes;
      } else {
        if (!/^---\r?\n[\s\S]*?trigger:\s*(glob|model_decision|manual|always_on)/m.test(raw)) {
          errors.push(`[RULE] ${plugin}/rules/${file}: Missing valid YAML frontmatter 'trigger:' field.`);
        }
        if (/trigger:\s*always_on/m.test(raw)) {
          alwaysOnBytes += bytes;
        } else {
          conditionalBytes += bytes;
        }
      }
    }
  }

  // 2. Audit skills/
  const skillsDir = path.join(pluginDir, 'skills');
  if (fs.existsSync(skillsDir)) {
    for (const skill of fs.readdirSync(skillsDir).sort()) {
      const skillMd = path.join(skillsDir, skill, 'SKILL.md');
      if (!fs.existsSync(skillMd)) continue;
      totalSkills++;
      const raw = fs.readFileSync(skillMd, 'utf8');
      const lines = raw.split(/\r?\n/).length;
      const descMatch = raw.match(/^description:\s*(.+)$/m);
      const descLen = descMatch ? descMatch[1].trim().replace(/^["']|["']$/g, '').length : 0;
      totalDescChars += descLen;

      if (plugin !== 'cloudflare' && lines > MAX_SKILL_LINES_INHOUSE) {
        errors.push(`[SKILL] ${plugin}/${skill}/SKILL.md: ${lines} lines exceeds cap (${MAX_SKILL_LINES_INHOUSE}). Offload details to references/.`);
      }
      if (plugin !== 'cloudflare' && descLen > MAX_DESC_CHARS_WARN) {
        warnings.push(`[DESC] ${plugin}/${skill}: description is ${descLen} chars (target <= ${MAX_DESC_CHARS_WARN}).`);
      }
    }
  }
}

const alwaysOnTokens = Math.round(alwaysOnBytes / 4);
const conditionalTokens = Math.round(conditionalBytes / 4);
const catalogTokens = Math.round(totalDescChars / 4);

if (alwaysOnTokens > MAX_ALWAYS_ON_RULE_TOKENS) {
  errors.push(`[BUDGET] Always-on rules (${alwaysOnTokens} tokens) exceed budget (${MAX_ALWAYS_ON_RULE_TOKENS} tokens).`);
}

console.log('=== Agent Mesh Token Budget Audit ===');
console.log(`Always-On Rules   : ${alwaysOnBytes} bytes (~${alwaysOnTokens} tokens) [cap: ${MAX_ALWAYS_ON_RULE_TOKENS}]`);
console.log(`Conditional Rules : ${conditionalBytes} bytes (~${conditionalTokens} tokens when triggered)`);
console.log(`Skills Catalog    : ${totalSkills} skills, ${totalDescChars} desc chars (~${catalogTokens} tokens if all active)`);
console.log(`Warnings          : ${warnings.length}`);
for (const w of warnings) console.log(`  [WARN] ${w}`);

if (errors.length > 0) {
  console.error(`Errors            : ${errors.length}`);
  for (const e of errors) console.error(`  [FAIL] ${e}`);
  process.exit(1);
}

console.log('[OK] Token budget audit passed with zero errors.');
