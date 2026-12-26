#!/usr/bin/env node
'use strict';

/**
 * Deterministic Enterprise README Auditor
 * Part of @tupynambalucas-dev/plugin-github-repo (readme-auditor)
 *
 * Usage:
 *   node audit-readme.cjs <path-to-README.md>
 *   node audit-readme.cjs --dir <repo-or-dir>
 */

const fs = require('node:fs');
const path = require('node:path');

const IGNORE = new Set(['node_modules', '.git', 'dist', 'dist-plugins', '.turbo', '.wrangler', '.agents', 'build', '.docusaurus']);
const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function auditFile(target) {
  const content = fs.readFileSync(target, 'utf8');
  const dir = path.dirname(path.resolve(target));
  const errors = [];

  if (!/^# .+ \(`.+`\)/m.test(content)) {
    errors.push('Missing canonical H1 format: # <Title> (`<identifier>`)');
  }
  if (EMOJI_REGEX.test(content)) {
    errors.push('Unicode emoji detected (violates Zero-Emoji Invariant)');
  }
  const linkRegex = /\[[^\]]+\]\((\.\.?\/[^)#\s]+)/g;
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const relPath = match[1];
    const resolved = path.resolve(dir, relPath);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken relative link: ${relPath}`);
    }
  }
  return errors;
}

function collectSiblingReadmes(rootDir) {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (IGNORE.has(e.name)) continue;
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name === 'AGENTS.md') {
        const sib = path.join(d, 'README.md');
        if (fs.existsSync(sib)) out.push(sib);
      }
    }
  };
  walk(rootDir);
  return out;
}

function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--dir' && args[1]) {
    const dir = path.resolve(args[1]);
    if (!fs.existsSync(dir)) {
      console.error(`[FAIL] Directory not found: ${dir}`);
      process.exit(1);
    }
    const readmes = collectSiblingReadmes(dir);
    const rootReadme = path.join(dir, 'README.md');
    const rootContent = fs.existsSync(rootReadme) ? fs.readFileSync(rootReadme, 'utf8') : '';
    let failed = 0;
    const unindexed = [];
    for (const f of readmes) {
      const rel = path.relative(dir, f).replace(/\\/g, '/');
      const errs = auditFile(f);
      if (errs.length) {
        console.error(`[FAIL] ${rel}: ${errs.join('; ')}`);
        failed++;
      } else {
        console.log(`[OK]   ${rel}`);
      }
      if (rootContent && rel !== 'README.md' && !rootContent.includes(rel)) {
        unindexed.push(rel);
      }
    }
    if (unindexed.length) {
      console.log(`[WARN] Child READMEs not linked in root README.md: ${unindexed.join(', ')}`);
    }
    console.log(`\nSummary: audited=${readmes.length} failed=${failed} unindexed=${unindexed.length}`);
    process.exit(failed > 0 ? 1 : 0);
  }

  const target = args[0];
  if (!target || !fs.existsSync(target)) {
    console.error('[FAIL] Usage: node audit-readme.cjs <path-to-README.md> | --dir <dir>');
    process.exit(1);
  }
  const errors = auditFile(target);
  if (errors.length > 0) {
    for (const e of errors) console.error(`[ERROR] ${e}`);
    process.exit(1);
  }
  console.log(`[OK] README audit passed: ${target}`);
}

main();
