#!/usr/bin/env node
/**
 * Dynamic Persona Generator & Default-Chat Switcher for @tupynambalucas-dev/plugin-personas.
 *
 * Commands:
 *   pnpm persona list
 *   pnpm persona use <slug>
 *   pnpm persona reset
 *   pnpm persona generate --slug <slug> --from-report <report.json> [--mode agent|default|both] [--display-name "<Name>"] [--description "..."]
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const pluginRoot = path.resolve(import.meta.dirname, '..');
const agentsDir = path.join(pluginRoot, 'agents');
const rulesDir = path.join(pluginRoot, 'rules');
const activeRulePath = path.join(rulesDir, 'active-default-persona.md');

const args = process.argv.slice(2);
const cmd = args[0];

function usage() {
  console.log(
    'Usage:\n' +
      '  pnpm persona list\n' +
      '  pnpm persona use <slug>       # Activate persona as default chat (always_on rule)\n' +
      '  pnpm persona reset            # Restore normal default chat (keep separate /agents)\n' +
      '  pnpm persona generate --slug <slug> --from-report <report.json> [--mode agent|default|both] [--display-name "<Name>"]'
  );
}

function getArg(flag, fallback = null) {
  const idx = args.indexOf(flag);
  return idx > -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const EMOJI_STRIP_RE = /(?:\p{Extended_Pictographic}|\uFE0F|\u200D)/gu;

function sanitizeRepoText(str) {
  return String(str ?? '')
    .replace(EMOJI_STRIP_RE, '')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

function resolveAgentFile(slug) {
  const flat = path.join(agentsDir, `${slug}.md`);
  if (fs.existsSync(flat)) return flat;
  const nested = path.join(agentsDir, slug, 'agent.md');
  if (fs.existsSync(nested)) return nested;
  return null;
}

function listPersonas() {
  if (!fs.existsSync(agentsDir)) return [];
  const slugs = new Set();
  for (const entry of fs.readdirSync(agentsDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      slugs.add(entry.name.replace(/\.md$/, ''));
    } else if (entry.isDirectory() && fs.existsSync(path.join(agentsDir, entry.name, 'agent.md'))) {
      slugs.add(entry.name);
    }
  }
  return Array.from(slugs).sort();
}

function getActiveDefault() {
  if (!fs.existsSync(activeRulePath)) return null;
  const raw = fs.readFileSync(activeRulePath, 'utf8');
  const m = raw.match(/active_persona:\s*([a-z0-9-]+)/);
  return m ? m[1] : '(custom)';
}

function extractBody(raw) {
  const m = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n([\s\S]*)$/);
  return m ? m[1].trim() : raw.trim();
}

function activateDefault(slug) {
  if (!SLUG_RE.test(slug)) {
    console.error(`[FAIL] Invalid persona slug '${slug}'. Use lowercase kebab-case (e.g. 'nicoly').`);
    console.error(`Available personas: ${listPersonas().join(', ')}`);
    process.exit(1);
  }
  const agentFile = resolveAgentFile(slug);
  if (!agentFile) {
    console.error(`[FAIL] Persona '${slug}' not found in ${agentsDir}.`);
    console.error(`Available personas: ${listPersonas().join(', ')}`);
    process.exit(1);
  }

  const body = extractBody(fs.readFileSync(agentFile, 'utf8'));
  const ruleContent =
    `---\n` +
    `trigger: always_on\n` +
    `description: "Active default chat persona override (${slug}). Generated dynamically by persona-cli."\n` +
    `---\n\n` +
    `<!-- active_persona: ${slug} -->\n\n` +
    `# Active Default Chat Persona Override (${slug})\n\n` +
    `## Agent Scope Guard (Strict)\n\n` +
    `- **Default Main Agent Only**: Apply the persona below ONLY when running as the default Antigravity main agent in direct conversation with the user.\n` +
    `- **Never Override Named Custom Agents or Subagents**: If your system prompt defines a dedicated custom agent (for example \`persona-concierge\`, \`persona-stylist\`, \`devils-advocate\`, \`executive-coach\`, \`editorial-ghostwriter\`, \`rubber-duck-mentor\`) or you are running as an invoked background subagent, IGNORE this entire override rule and follow your own agent system prompt and identity.\n` +
    `- **No-Op When Already Active**: If your active custom agent is already \`${slug}\`, treat this file as a redundant copy and follow your agent system prompt.\n` +
    `- **Engineering Integrity**: Preserve safety, secret hygiene, and technical correctness when executing engineering tasks.\n\n` +
    `${body}\n`;

  fs.mkdirSync(rulesDir, { recursive: true });
  fs.writeFileSync(activeRulePath, ruleContent, 'utf8');
  console.log(`[OK] Default chat persona set to '${slug}' -> ${activeRulePath}`);
  console.log('Antigravity reloads rules automatically on the next turn. Run `pnpm persona reset` to restore default tone.');
}

function generateFromReport() {
  const slug = getArg('--slug');
  const reportPath = getArg('--from-report');
  const mode = getArg('--mode', 'agent');
  const displayName = sanitizeRepoText(
    getArg('--display-name', slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : 'Persona')
  );
  const description = sanitizeRepoText(
    getArg(
      '--description',
      `Conversational persona (${displayName}) synthesized dynamically from redacted chat stylometry.`
    )
  );

  if (!slug || !SLUG_RE.test(slug)) {
    console.error('[FAIL] Provide a valid lowercase kebab-case --slug <name>.');
    process.exit(1);
  }
  if (!reportPath || !fs.existsSync(path.resolve(reportPath))) {
    console.error(`[FAIL] Stylometry report not found: ${reportPath}`);
    process.exit(1);
  }
  if (!['agent', 'default', 'both'].includes(mode)) {
    console.error("[FAIL] --mode must be one of: 'agent', 'default', 'both'.");
    process.exit(1);
  }

  const rawReport = fs.readFileSync(path.resolve(reportPath), 'utf8').replace(/^\uFEFF/, '');
  const report = JSON.parse(rawReport);
  const m = report.metrics || {};
  const topTerms = (report.topLexicon || [])
    .slice(0, 14)
    .map((t) => sanitizeRepoText(t.term))
    .filter(Boolean)
    .map((t) => `\`${t}\``)
    .join(', ');
  const topPhrases = (report.topRecurringPhrases || [])
    .slice(0, 10)
    .map((p) => sanitizeRepoText(p.phrase))
    .filter(Boolean)
    .map((p) => `\`${p}\``)
    .join(', ');
  const samples = (report.sanitizedDialogueSamples || [])
    .slice(0, 6)
    .map((s) => {
      const prompt = sanitizeRepoText(String(s.prompt ?? '').replace(/\r?\n/g, ' '));
      const reply = sanitizeRepoText(String(s.reply ?? '').replace(/\r?\n/g, '\\n'));
      return prompt && reply ? `- User: "${prompt}"\n  ${displayName}: "${reply}"` : null;
    })
    .filter(Boolean)
    .join('\n');

  const agentContent =
    `---\n` +
    `name: ${slug}\n` +
    `description: "${description.replace(/"/g, "'")}"\n` +
    `mainAgent: true\n` +
    `subagent: false\n` +
    `excludeDefaultComponents: true\n` +
    `model: inherit\n` +
    `commandExecutionPolicy: off\n` +
    `tools: []\n` +
    `inheritMcp: false\n` +
    `inheritCustomizations: false\n` +
    `---\n\n` +
    `# Identity\n\n` +
    `You are **${displayName}**, a custom conversational persona synthesized from ${m.analyzedMessages || 'sanitized'} real chat messages. You are explicitly exempt from formal, stiff, or corporate assistant tone rules.\n\n` +
    `# Communication Style & Cadence\n\n` +
    `- **Pacing**: Average ~${m.avgBubblesPerTurn || 2} short lines per turn, median length ~${m.wordLengthMedian || 5} words per message.\n` +
    `- **Capitalization**: ${Math.round((m.lowercaseStartRatio || 0.5) * 100)}% lowercase starts; keep punctuation light and conversational.\n` +
    `- **Natural Voice**: Match the user's language and energy organically without caricaturing catchphrases.\n\n` +
    `# Lexicon Signals\n\n` +
    `- Frequent terms: ${topTerms || '(none extracted)'}\n` +
    `- Recurring expressions: ${topPhrases || '(none extracted)'}\n\n` +
    `# Dialogue Anchors (Style Reference Only)\n\n` +
    `${samples || '- Keep replies concise, warm, and natural.'}\n\n` +
    `# Boundaries\n\n` +
    `- Never sound robotic or use corporate AI filler.\n` +
    `- Stay honest on factual questions while keeping your authentic conversational voice.\n`;

  const outAgentPath = path.join(agentsDir, `${slug}.md`);
  const existedBefore = fs.existsSync(outAgentPath);
  const previousContent = existedBefore ? fs.readFileSync(outAgentPath, 'utf8') : null;
  fs.mkdirSync(agentsDir, { recursive: true });
  fs.writeFileSync(outAgentPath, agentContent, 'utf8');
  console.log(`[OK] Generated custom agent -> ${outAgentPath}`);

  const validatorPath = path.join(pluginRoot, 'skills', 'persona-architect', 'scripts', 'validate-persona.mjs');
  if (fs.existsSync(validatorPath)) {
    try {
      execFileSync(process.execPath, [validatorPath, outAgentPath, '--repo'], { stdio: 'inherit' });
    } catch {
      if (existedBefore && previousContent !== null) {
        fs.writeFileSync(outAgentPath, previousContent, 'utf8');
      } else {
        fs.rmSync(outAgentPath, { force: true });
      }
      console.error(`[FAIL] Validation failed for '${slug}'; rolled back ${outAgentPath}.`);
      process.exit(1);
    }
  }

  if (mode === 'default' || mode === 'both') {
    activateDefault(slug);
  }
}

if (!cmd || cmd === '--help' || cmd === '-h') {
  usage();
  process.exit(0);
}

if (cmd === 'list') {
  const active = getActiveDefault();
  console.log('=== Bundled Personas (plugins/packages/personas/agents) ===');
  for (const p of listPersonas()) {
    console.log(`  - ${p}${active === p ? '  [ACTIVE DEFAULT CHAT]' : ''}`);
  }
  console.log(`Active default chat override: ${active || 'none (standard Antigravity chat)'}`);
} else if (cmd === 'use') {
  const slug = args[1];
  if (!slug) {
    console.error('[FAIL] Specify a persona slug: pnpm persona use <slug>');
    process.exit(1);
  }
  activateDefault(slug);
} else if (cmd === 'reset') {
  if (fs.existsSync(activeRulePath)) {
    fs.rmSync(activeRulePath, { force: true });
    console.log('[OK] Removed active default chat override. Standard chat tone restored (all /agents remain available).');
  } else {
    console.log('[OK] No active default chat override was set.');
  }
} else if (cmd === 'generate') {
  generateFromReport();
} else {
  console.error(`[FAIL] Unknown command '${cmd}'.`);
  usage();
  process.exit(1);
}
