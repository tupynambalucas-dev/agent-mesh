#!/usr/bin/env node
/**
 * Validates Antigravity custom agent / persona Markdown definitions.
 *
 * Usage:
 *   node validate-persona.mjs <agent-file.md | agents-dir> [--repo]
 */

import fs from 'node:fs';
import path from 'node:path';

const VALID_BUILTIN_TOOLS = new Set([
  'read_file',
  'write_file',
  'edit_file',
  'run_command',
  'search_web',
  'ask_question',
  'invoke_subagent',
  'send_message',
  'manage_task',
  'schedule',
  'run_workflow',
  'define_subagent',
  'manage_subagents',
  'update_steps',
  'generate_image',
  'swarm',
]);

const VALID_MODELS = new Set(['inherit', 'flash_lite', 'flash', 'pro']);
const VALID_CMD_POLICIES = new Set(['off', 'auto', 'eager', 'sandbox']);

const PII_PATTERNS = [
  { label: 'email', re: /\b[\w.+-]+@(?!example\.com|tupynambalucas\.dev)[\w-]+\.[\w.-]+\b/i },
  { label: 'brazilian-cpf', re: /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/ },
  { label: 'private-key', re: /BEGIN [A-Z ]*PRIVATE KEY/ },
  { label: 'secret-token', re: /\b(?:ghp|gho|ghu|ghs|ghr|sk|AIza)[A-Za-z0-9_-]{20,}\b/ },
];

const EMOJI_RE = /\p{Extended_Pictographic}/u;

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node validate-persona.mjs <agent-file.md | agents-dir> [--repo]');
  process.exit(0);
}

const targetPath = path.resolve(args[0]);
const repoMode = args.includes('--repo');

if (!fs.existsSync(targetPath)) {
  console.error(`[FAIL] Target path not found: ${targetPath}`);
  process.exit(1);
}

function collectFiles(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  const found = [];
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    const full = path.join(target, entry.name);
    if (entry.isFile() && entry.name.endsWith('.md')) {
      found.push(full);
    } else if (entry.isDirectory()) {
      const nested = path.join(full, 'agent.md');
      if (fs.existsSync(nested)) found.push(nested);
    }
  }
  return found.sort();
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return null;
  const yaml = m[1];
  const body = m[2];
  const data = {};
  const lines = yaml.split(/\r?\n/);

  let currentKey = null;
  let blockMode = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    if (blockMode && /^\s+/.test(line)) {
      if (blockMode === 'list') {
        const item = line.trim().replace(/^-\s*/, '').replace(/^["']|["']$/g, '');
        if (item) data[currentKey].push(item);
      } else if (blockMode === 'string') {
        data[currentKey] = (data[currentKey] ? `${data[currentKey]} ` : '') + line.trim();
      }
      continue;
    }

    blockMode = null;
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const val = kv[2].trim();
    currentKey = key;

    if (val === '>-' || val === '>' || val === '|-' || val === '|') {
      data[key] = '';
      blockMode = 'string';
    } else if (val === '') {
      data[key] = [];
      blockMode = 'list';
    } else if (val === '[]') {
      data[key] = [];
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else {
      data[key] = val.replace(/^["']|["']$/g, '');
    }
  }

  return { data, body };
}

const files = collectFiles(targetPath);
if (files.length === 0) {
  console.error(`[FAIL] No agent Markdown files found at ${targetPath}`);
  process.exit(1);
}

const errors = [];
const warnings = [];
const seenNames = new Set();

for (const file of files) {
  const rel = path.relative(process.cwd(), file);
  const raw = fs.readFileSync(file, 'utf8');
  const parsed = parseFrontmatter(raw);

  if (!parsed) {
    errors.push(`[${rel}] Missing valid YAML frontmatter delimited by ---.`);
    continue;
  }

  const { data, body } = parsed;

  if (!data.name || typeof data.name !== 'string') {
    errors.push(`[${rel}] Missing required 'name' field.`);
  } else {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.name)) {
      errors.push(`[${rel}] Invalid 'name' (${data.name}): must be lowercase kebab-case.`);
    }
    if (seenNames.has(data.name)) {
      errors.push(`[${rel}] Duplicate agent name '${data.name}'.`);
    }
    seenNames.add(data.name);
  }

  if (!data.description || typeof data.description !== 'string' || data.description.trim().length < 15) {
    errors.push(`[${rel}] Missing or too-short required 'description' field.`);
  }

  if (data.model && !VALID_MODELS.has(String(data.model))) {
    errors.push(`[${rel}] Invalid 'model' value '${data.model}'. Allowed: ${Array.from(VALID_MODELS).join(', ')}.`);
  }

  if (data.commandExecutionPolicy && !VALID_CMD_POLICIES.has(String(data.commandExecutionPolicy))) {
    errors.push(
      `[${rel}] Invalid 'commandExecutionPolicy' '${data.commandExecutionPolicy}'. Allowed: ${Array.from(VALID_CMD_POLICIES).join(', ')}.`
    );
  }

  if (Array.isArray(data.tools)) {
    for (const tool of data.tools) {
      if (!VALID_BUILTIN_TOOLS.has(tool)) {
        errors.push(`[${rel}] Unknown built-in tool '${tool}' in 'tools:' allowlist.`);
      }
    }
    const isSubagent = data.subagent !== false;
    if (data.excludeDefaultComponents === true && isSubagent && !data.tools.includes('send_message')) {
      warnings.push(
        `[${rel}] 'excludeDefaultComponents: true' with 'subagent: true' should include 'send_message' in 'tools' so the subagent can reply to its parent.`
      );
    }
  }

  if (!body.trim() || body.trim().length < 80) {
    errors.push(`[${rel}] System prompt body is empty or too short.`);
  }

  for (const { label, re } of PII_PATTERNS) {
    if (re.test(raw)) {
      errors.push(`[${rel}] Potential PII or secret detected (${label}). Redact before saving.`);
    }
  }

  if (repoMode && EMOJI_RE.test(raw)) {
    errors.push(`[${rel}] Unicode emoji detected (forbidden in repository-committed files).`);
  }
}

console.log(`=== Persona Validator (${files.length} file(s)) ===`);
for (const w of warnings) console.log(`  [WARN] ${w}`);

if (errors.length > 0) {
  for (const e of errors) console.error(`  [FAIL] ${e}`);
  process.exit(1);
}

console.log(`[OK] All ${files.length} persona agent definition(s) passed validation.`);
