#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(import.meta.dirname, '..');
const packagesDir = path.join(repoRoot, 'plugins', 'packages');

const MAX_ALWAYS_ON_RULE_TOKENS = 3500;
const MAX_SKILL_LINES_INHOUSE = 125;
const MAX_DESC_CHARS_WARN = 180;

let alwaysOnBytes = 0;
let localOverrideBytes = 0;
let conditionalBytes = 0;
let totalSkills = 0;
let totalAgents = 0;
let totalDescChars = 0;
const errors: string[] = [];
const warnings: string[] = [];

for (const plugin of fs.readdirSync(packagesDir).sort()) {
  const pluginDir = path.join(packagesDir, plugin);
  if (!fs.statSync(pluginDir).isDirectory()) continue;

  const rulesDir = path.join(pluginDir, 'rules');
  if (fs.existsSync(rulesDir)) {
    for (const file of fs.readdirSync(rulesDir)) {
      if (!file.endsWith('.md')) continue;
      const fullPath = path.join(rulesDir, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const bytes = Buffer.byteLength(raw, 'utf8');

      // Gitignored local runtime override (excluded from dist-plugins and npm tarballs)
      if (plugin === 'personas' && file === 'active-default-persona.md') {
        localOverrideBytes += bytes;
        continue;
      }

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

  const agentsDir = path.join(pluginDir, 'agents');
  if (fs.existsSync(agentsDir)) {
    for (const entry of fs.readdirSync(agentsDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const agentMd = entry.isFile() && entry.name.endsWith('.md')
        ? path.join(agentsDir, entry.name)
        : entry.isDirectory() && fs.existsSync(path.join(agentsDir, entry.name, 'agent.md'))
          ? path.join(agentsDir, entry.name, 'agent.md')
          : null;
      if (!agentMd) continue;
      totalAgents++;
      const raw = fs.readFileSync(agentMd, 'utf8');
      const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fm) {
        errors.push(`[AGENT] ${plugin}/agents/${entry.name}: Missing YAML frontmatter.`);
        continue;
      }
      const nameMatch = fm[1].match(/^name:\s*["']?([a-z0-9-]+)["']?\s*$/m);
      if (!nameMatch) {
        errors.push(`[AGENT] ${plugin}/agents/${entry.name}: Missing or non-kebab-case 'name:' field.`);
      }
      if (!/^description:\s*.+/m.test(fm[1])) {
        errors.push(`[AGENT] ${plugin}/agents/${entry.name}: Missing required 'description:' field.`);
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
if (localOverrideBytes > 0) {
  console.log(`Local Override    : ${localOverrideBytes} bytes (~${Math.round(localOverrideBytes / 4)} tokens) [gitignored, excluded from dist-plugins]`);
}
console.log(`Conditional Rules : ${conditionalBytes} bytes (~${conditionalTokens} tokens when triggered)`);
console.log(`Skills Catalog    : ${totalSkills} skills, ${totalDescChars} desc chars (~${catalogTokens} tokens if all active)`);
console.log(`Custom Agents     : ${totalAgents} bundled agent(s)`);
console.log(`Warnings          : ${warnings.length}`);
for (const w of warnings) console.log(`  [WARN] ${w}`);

if (errors.length > 0) {
  console.error(`Errors            : ${errors.length}`);
  for (const e of errors) console.error(`  [FAIL] ${e}`);
  process.exit(1);
}

console.log('[OK] Token budget audit passed with zero errors.');
