#!/usr/bin/env node
/**
 * Deterministic WhatsApp (.txt or .zip) chat stylometry extractor with PII redaction.
 *
 * Usage:
 *   node analyze-chat-export.mjs <chat.txt|chat.zip> --list-senders
 *   node analyze-chat-export.mjs <chat.txt|chat.zip> --sender "<Sender Name>" [--max-samples 12] [--out report.json]
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(
    'Usage:\n' +
      '  node analyze-chat-export.mjs <chat.txt|chat.zip> --list-senders\n' +
      '  node analyze-chat-export.mjs <chat.txt|chat.zip> --sender "<Name>" [--max-samples 12] [--out report.json]'
  );
  process.exit(0);
}

const inputPath = path.resolve(args[0]);
const listSenders = args.includes('--list-senders');
const senderIdx = args.indexOf('--sender');
const targetSender = senderIdx > -1 ? args[senderIdx + 1] : null;
const samplesIdx = args.indexOf('--max-samples');
const maxSamples = samplesIdx > -1 ? Math.max(1, Number(args[samplesIdx + 1]) || 12) : 12;
const outIdx = args.indexOf('--out');
const outPath = outIdx > -1 ? path.resolve(args[outIdx + 1]) : null;

if (!fs.existsSync(inputPath)) {
  console.error(`[FAIL] Input file not found: ${inputPath}`);
  process.exit(1);
}

function readChatText(filePath) {
  if (!filePath.toLowerCase().endsWith('.zip')) {
    return fs.readFileSync(filePath, 'utf8');
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'wa-persona-'));
  try {
    if (process.platform === 'win32') {
      execFileSync(
        'powershell.exe',
        [
          '-NoProfile',
          '-NonInteractive',
          '-Command',
          'Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::ExtractToDirectory($env:WA_ZIP_SRC, $env:WA_ZIP_DST)',
        ],
        {
          stdio: 'pipe',
          env: { ...process.env, WA_ZIP_SRC: filePath, WA_ZIP_DST: tmpDir },
        }
      );
    } else {
      execFileSync('unzip', ['-q', filePath, '-d', tmpDir], { stdio: 'pipe' });
    }

    const txtFiles = [];
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.toLowerCase().endsWith('.txt')) txtFiles.push(full);
      }
    };
    walk(tmpDir);

    if (txtFiles.length === 0) {
      throw new Error('No .txt chat transcript found inside archive.');
    }
    txtFiles.sort((a, b) => fs.statSync(b).size - fs.statSync(a).size);
    return fs.readFileSync(txtFiles[0], 'utf8');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function redactPii(text) {
  return text
    .replace(/\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g, '[EMAIL]')
    .replace(/https?:\/\/\S+/gi, '[URL]')
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, '[CPF]')
    .replace(/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g, '[CNPJ]')
    .replace(/(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,3}\)?[\s.-]?)?\d{4,5}[\s.-]?\d{4}\b/g, '[PHONE]')
    .replace(/\b\d{5}-?\d{3}\b/g, '[ZIP]')
    .replace(/@\w{3,}/g, '[HANDLE]');
}

const SYSTEM_PATTERNS = [
  /mensagens e ligações são protegidas/i,
  /messages and calls are end-to-end encrypted/i,
  /<mídia oculta>|<media omitted>|image omitted|audio omitted|video omitted|sticker omitted|figurinha omitida|áudio ocultado|imagem ocultada|vídeo omitido|documento omitido/i,
  /mensagem apagada|this message was deleted|you deleted this message/i,
  /ligação de voz perdida|missed voice call|missed video call/i,
];

function isSystemOrMedia(text) {
  return SYSTEM_PATTERNS.some((re) => re.test(text));
}

function parseWhatsApp(rawText) {
  const clean = rawText.replace(/^\uFEFF/, '').replace(/[\u200E\u200F\u202A-\u202E]/g, '');
  const lines = clean.split(/\r?\n/);

  // Supports Android ("dd/mm/yyyy hh:mm - Name: msg") and iOS ("[dd/mm/yyyy, hh:mm:ss] Name: msg")
  const msgRegex =
    /^(?:\[?(\d{1,2}\/\d{1,2}\/\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s?[AP]M)?)\]?\s*(?:-\s*)?)([^:]+?):\s(.*)$/;

  const messages = [];
  for (const line of lines) {
    const m = line.match(msgRegex);
    if (m) {
      messages.push({
        date: m[1],
        time: m[2],
        sender: m[3].trim(),
        text: m[4].trim(),
      });
    } else if (messages.length > 0 && line.trim()) {
      messages[messages.length - 1].text += '\n' + line.trim();
    }
  }
  return messages;
}

const raw = readChatText(inputPath);
const allMessages = parseWhatsApp(raw);

const senderCounts = new Map();
for (const msg of allMessages) {
  if (!isSystemOrMedia(msg.text)) {
    senderCounts.set(msg.sender, (senderCounts.get(msg.sender) || 0) + 1);
  }
}

if (listSenders || !targetSender) {
  const ranked = Array.from(senderCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([sender, count]) => ({ sender, textMessages: count }));
  console.log(JSON.stringify({ totalParsedMessages: allMessages.length, senders: ranked }, null, 2));
  process.exit(0);
}

const matchedMsgs = allMessages.filter(
  (m) => m.sender.toLowerCase() === targetSender.toLowerCase() && !isSystemOrMedia(m.text)
);

if (matchedMsgs.length === 0) {
  console.error(`[FAIL] No text messages found for sender '${targetSender}'. Run with --list-senders first.`);
  process.exit(1);
}

const charLengths = [];
const wordLengths = [];
let lowercaseStarts = 0;
let questionMsgs = 0;
let exclamationMsgs = 0;
let ellipsisMsgs = 0;
let laughMsgs = 0;
let burstCount = 0;
let totalTurns = 0;
const tokenFreq = new Map();
const bigramFreq = new Map();

const STOPWORDS = new Set([
  'a', 'o', 'e', 'de', 'do', 'da', 'em', 'um', 'uma', 'que', 'pra', 'para', 'com', 'por',
  'na', 'no', 'se', 'eu', 'tu', 'vc', 'voce', 'você', 'me', 'te', 'os', 'as', 'dos', 'das',
  'mas', 'mais', 'como', 'nao', 'não', 'sim', 'isso', 'aqui', 'ali', 'la', 'lá', 'ja', 'já',
  'the', 'and', 'for', 'that', 'this', 'with', 'you', 'are', 'not', 'but', 'have', 'was',
]);

for (let i = 0; i < allMessages.length; i++) {
  const msg = allMessages[i];
  if (msg.sender.toLowerCase() !== targetSender.toLowerCase() || isSystemOrMedia(msg.text)) continue;

  const prev = i > 0 ? allMessages[i - 1] : null;
  if (prev && prev.sender.toLowerCase() === targetSender.toLowerCase()) burstCount++;
  else totalTurns++;

  const redacted = redactPii(msg.text);
  charLengths.push(redacted.length);
  const words = redacted.split(/\s+/).filter(Boolean);
  wordLengths.push(words.length);

  if (/^[a-zà-ú]/.test(redacted)) lowercaseStarts++;
  if (redacted.includes('?')) questionMsgs++;
  if (redacted.includes('!')) exclamationMsgs++;
  if (redacted.includes('...')) ellipsisMsgs++;
  if (/\b(?:k{3,}|h[ae]h[ae]+|rs{2,}|lol|lmao)\b/i.test(redacted)) laughMsgs++;

  const cleanTokens = redacted
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s']/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t) && !/^\d+$/.test(t));

  for (const tok of cleanTokens) {
    tokenFreq.set(tok, (tokenFreq.get(tok) || 0) + 1);
  }
  for (let j = 0; j < cleanTokens.length - 1; j++) {
    const bg = `${cleanTokens[j]} ${cleanTokens[j + 1]}`;
    bigramFreq.set(bg, (bigramFreq.get(bg) || 0) + 1);
  }
}

function median(nums) {
  if (nums.length === 0) return 0;
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function mean(nums) {
  if (nums.length === 0) return 0;
  return Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2));
}

// Curate diverse, sanitized prompt -> response pairs across the timeline
const candidatePairs = [];
for (let i = 1; i < allMessages.length; i++) {
  const prev = allMessages[i - 1];
  const cur = allMessages[i];
  if (
    cur.sender.toLowerCase() === targetSender.toLowerCase() &&
    prev.sender.toLowerCase() !== targetSender.toLowerCase() &&
    !isSystemOrMedia(prev.text) &&
    !isSystemOrMedia(cur.text)
  ) {
    // Combine up to 3 consecutive burst bubbles from the target sender
    const replyParts = [cur.text];
    let k = i + 1;
    while (
      k < allMessages.length &&
      replyParts.length < 3 &&
      allMessages[k].sender.toLowerCase() === targetSender.toLowerCase() &&
      !isSystemOrMedia(allMessages[k].text)
    ) {
      replyParts.push(allMessages[k].text);
      k++;
    }
    const promptText = redactPii(prev.text).trim();
    const replyText = redactPii(replyParts.join('\n')).trim();
    if (promptText.length >= 12 && replyText.length >= 15 && replyText.length <= 450) {
      candidatePairs.push({ prompt: promptText, reply: replyText });
    }
  }
}

const sampledPairs = [];
if (candidatePairs.length > 0) {
  const step = Math.max(1, Math.floor(candidatePairs.length / maxSamples));
  for (let i = 0; i < candidatePairs.length && sampledPairs.length < maxSamples; i += step) {
    sampledPairs.push(candidatePairs[i]);
  }
}

const topTokens = Array.from(tokenFreq.entries())
  .sort((a, b) => b[1] - a[1])
  .slice(0, 25)
  .map(([term, count]) => ({ term, count }));

const topBigrams = Array.from(bigramFreq.entries())
  .filter(([, count]) => count >= 3)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 20)
  .map(([phrase, count]) => ({ phrase, count }));

const total = matchedMsgs.length;
const report = {
  speakerLabel: '[TARGET_SPEAKER]',
  metrics: {
    analyzedMessages: total,
    conversationalTurns: totalTurns,
    avgBubblesPerTurn: totalTurns > 0 ? Number((total / totalTurns).toFixed(2)) : 1,
    charLengthMean: mean(charLengths),
    charLengthMedian: median(charLengths),
    wordLengthMean: mean(wordLengths),
    wordLengthMedian: median(wordLengths),
    lowercaseStartRatio: Number((lowercaseStarts / total).toFixed(3)),
    questionRatio: Number((questionMsgs / total).toFixed(3)),
    exclamationRatio: Number((exclamationMsgs / total).toFixed(3)),
    ellipsisRatio: Number((ellipsisMsgs / total).toFixed(3)),
    laughExpressionRatio: Number((laughMsgs / total).toFixed(3)),
  },
  topLexicon: topTokens,
  topRecurringPhrases: topBigrams,
  sanitizedDialogueSamples: sampledPairs,
};

const json = JSON.stringify(report, null, 2) + '\n';
if (outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, json, 'utf8');
  console.log(`[OK] Wrote sanitized stylometry report (${total} messages) to ${outPath}`);
} else {
  process.stdout.write(json);
}
