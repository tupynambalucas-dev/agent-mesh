#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const target = process.argv[2];
if (!target || !fs.existsSync(target)) {
  console.error('[FAIL] Usage: node audit-readme.cjs <path-to-README.md>');
  process.exit(1);
}

const content = fs.readFileSync(target, 'utf8');
const dir = path.dirname(path.resolve(target));
const errors = [];

// 1. Check H1
if (!/^# .+ \(`.+`\)/m.test(content)) {
  errors.push('Missing canonical H1 format: # <Title> (`<identifier>`)');
}

// 2. Check emojis
const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
if (emojiRegex.test(content)) {
  errors.push('Unicode emoji detected (violates Zero-Emoji Invariant)');
}

// 3. Check relative links
const linkRegex = /\[[^\]]+\]\((\.\.?\/[^)#\s]+)/g;
let match;
while ((match = linkRegex.exec(content)) !== null) {
  const relPath = match[1];
  const resolved = path.resolve(dir, relPath);
  if (!fs.existsSync(resolved)) {
    errors.push(`Broken relative link: ${relPath}`);
  }
}

if (errors.length > 0) {
  for (const e of errors) console.error(`[ERROR] ${e}`);
  process.exit(1);
}
console.log(`[OK] README audit passed: ${target}`);
