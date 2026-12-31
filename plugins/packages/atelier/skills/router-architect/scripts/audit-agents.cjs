#!/usr/bin/env node
'use strict';

/**
 * Deterministic Hierarchical AGENTS.md Context Auditor
 * Part of @tupynambalucas-dev/plugin-atelier (router-architect)
 *
 * Usage:
 *   node audit-agents.cjs [--repo <path>] [--all] [--json] [--strict] [--skills-root <path>]
 *
 * Exit codes:
 *   0 = zero high-severity errors (and zero medium if --strict)
 *   1 = blocking violations detected
 */

const fs = require('node:fs');
const path = require('node:path');

const IGNORE_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'dist-plugins',
  '.turbo',
  '.wrangler',
  'build',
  '.docusaurus',
  'coverage',
  '.next',
  'out',
  '.vite-temp',
  'vendor',
  '.agents',
]);

const EMOJI_REGEX =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

const RUNTIME_SKILLS = new Set([
  'wrangler',
  'workers-best-practices',
  'cloudflare-one',
  'modern-web-guidance',
  'run-workflow',
]);

function parseArgs(argv) {
  const args = argv.slice(2);
  const opts = { repo: null, all: false, json: false, strict: false, skillsRoot: null };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--repo' && args[i + 1]) opts.repo = path.resolve(args[++i]);
    else if (a === '--all') opts.all = true;
    else if (a === '--json') opts.json = true;
    else if (a === '--strict') opts.strict = true;
    else if (a === '--skills-root' && args[i + 1]) opts.skillsRoot = path.resolve(args[++i]);
  }
  return opts;
}

function discoverSkills(explicitRoot) {
  const set = new Set(RUNTIME_SKILLS);
  const candidates = [];
  if (explicitRoot) candidates.push(explicitRoot);
  candidates.push(path.resolve(__dirname, '../../../../'));
  candidates.push(path.resolve(process.cwd(), 'agent-mesh/plugins/packages'));
  candidates.push(path.resolve(process.cwd(), '../agent-mesh/plugins/packages'));
  candidates.push(path.resolve(process.cwd(), 'plugins/packages'));

  for (const root of candidates) {
    if (!fs.existsSync(root)) continue;
    for (const pkg of fs.readdirSync(root, { withFileTypes: true })) {
      if (!pkg.isDirectory()) continue;
      const skillsDir = path.join(root, pkg.name, 'skills');
      if (!fs.existsSync(skillsDir)) continue;
      for (const s of fs.readdirSync(skillsDir, { withFileTypes: true })) {
        if (s.isDirectory()) set.add(s.name);
      }
    }
    if (set.size > RUNTIME_SKILLS.size) break;
  }
  return set;
}

function discoverGitRepos(baseDir) {
  const repos = [];
  const norm = (p) => p.replace(/\\/g, '/');
  const walk = (dir, depth) => {
    if (depth > 3) return;
    if (fs.existsSync(path.join(dir, '.git'))) {
      const rel = path.relative(baseDir, dir).replace(/\\/g, '/') || path.basename(baseDir);
      repos.push({ name: rel, root: dir });
      if (path.basename(dir) === 'external') return;
    }
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory() || IGNORE_DIRS.has(e.name) || e.name === 'upstream') continue;
      walk(path.join(dir, e.name), depth + 1);
    }
  };
  walk(baseDir, 0);
  const rootSet = new Set(repos.map((r) => norm(r.root)));
  return { repos, rootSet };
}

function walkRepoFiles(dir, repoRoot, acc, nestedRoots) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      const norm = full.replace(/\\/g, '/');
      if (full !== repoRoot && (nestedRoots.has(norm) || fs.existsSync(path.join(full, '.git')))) continue;
      walkRepoFiles(full, repoRoot, acc, nestedRoots);
    } else {
      acc.push(full);
    }
  }
}

function auditRepo(repoName, repoRoot, nestedRoots, skillSet) {
  const files = [];
  const stopSet = new Set([...nestedRoots].filter((x) => x !== repoRoot.replace(/\\/g, '/')));
  walkRepoFiles(repoRoot, repoRoot, files, stopSet);

  const agentsFiles = files.filter((f) => path.basename(f) === 'AGENTS.md');
  const readmeDirs = new Set(files.filter((f) => path.basename(f) === 'README.md').map((f) => path.dirname(f)));
  const agentDirs = new Set(agentsFiles.map((f) => path.dirname(f)));

  const agentsContent = new Map();
  for (const f of agentsFiles) {
    agentsContent.set(path.resolve(f), fs.readFileSync(f, 'utf8'));
  }

  const results = [];
  for (const f of agentsFiles) {
    const rel = path.relative(repoRoot, f).replace(/\\/g, '/');
    const txt = agentsContent.get(path.resolve(f));
    const lines = txt.split(/\r?\n/).length;
    const dir = path.dirname(f);
    const isRoot = rel === 'AGENTS.md';
    const isPluginRule = /(^|\/)rules\/AGENTS\.md$/.test(rel);
    const high = [];
    const medium = [];

    if (EMOJI_REGEX.test(txt)) high.push('Unicode emoji detected');
    if (lines > 150) high.push(`Exceeds 150-line hard ceiling (${lines} lines)`);
    else if (lines > 100 && !isPluginRule) medium.push(`Exceeds 100-line sweet spot (${lines} lines)`);

    if (!isRoot && !isPluginRule && !/<context-hierarchy>/.test(txt)) {
      high.push('Missing <context-hierarchy> XML directive');
    }

    const parentPaths = [];
    for (const m of txt.matchAll(/<parent\s+src="([^"]+)"/g)) {
      const resolvedParent = path.resolve(dir, m[1]);
      if (!fs.existsSync(resolvedParent)) high.push(`Broken <parent> path: ${m[1]}`);
      else parentPaths.push(resolvedParent);
    }

    // Coverage check: verify the nearest (deepest) parent AGENTS.md indexes this child router
    if (!isRoot && !isPluginRule && parentPaths.length > 0) {
      const immediateParent = [...parentPaths].sort((a, b) => path.dirname(b).length - path.dirname(a).length)[0];
      const parentTxt = agentsContent.get(immediateParent);
      if (parentTxt) {
        const expectedRel = path.relative(path.dirname(immediateParent), f).replace(/\\/g, '/');
        if (!parentTxt.includes(expectedRel)) {
          medium.push(`Not indexed in parent router (${path.relative(repoRoot, immediateParent).replace(/\\/g, '/')})`);
        }
      }
    }

    for (const m of txt.matchAll(/\[[^\]]+\]\((\.\.?\/[^)#\s]+)/g)) {
      if (!fs.existsSync(path.resolve(dir, m[1]))) high.push(`Broken relative link: ${m[1]}`);
    }

    if (/\/(tutorials|how-to-guides|reference|explanation|\.agents\/plans)\//.test('/' + rel)) {
      high.push('Prohibited Layer 4+ / content location');
    }

    if (!isPluginRule) {
      if (!/##\s+(?:\d+\.\s*)?(?:Verification Commands|Commands-First|Scoped (?:Operations|Commands)|Local Lifecycle Commands|Multi-Repository Operations)/i.test(txt)) {
        medium.push('Missing Commands-First / Verification Commands section');
      }
      if (!readmeDirs.has(dir)) {
        medium.push('Missing sibling README.md');
      }
      const reqIdx = txt.search(/##\s+Required Skills?/i);
      if (reqIdx >= 0 && skillSet.size > RUNTIME_SKILLS.size) {
        const section = txt.slice(reqIdx);
        for (const m of section.matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)+)`/g)) {
          const s = m[1];
          if (skillSet.has(s)) continue;
          if (/^(@|pnpm|go-|mcp-|gh-|cf-|org-|saas-|client-|oss-)/.test(s)) continue;
          high.push(`Unknown or non-skill identifier in Required Skills: ${s}`);
        }
      }
    }

    results.push({ file: rel, lines, high, medium });
  }

  const boundaryCandidates = [];
  const seen = new Set();
  for (const f of files) {
    const norm = f.replace(/\\/g, '/');
    if (!/(^|\/)(package\.json|go\.mod|wrangler\.(jsonc|json|toml)|pyproject\.toml|versions\.tf|mapping\.yaml)$/.test(norm)) continue;
    const d = path.dirname(f);
    if (d === repoRoot || seen.has(d)) continue;
    seen.add(d);
    if (!agentDirs.has(d)) {
      const rel = path.relative(repoRoot, d).replace(/\\/g, '/');
      if (!/^plugins\/packages\//.test(rel)) boundaryCandidates.push(rel);
    }
  }

  return { repo: repoName, root: repoRoot, files: results, boundaryCandidates };
}

function main() {
  const opts = parseArgs(process.argv);
  const skillSet = discoverSkills(opts.skillsRoot);
  const targetBase = opts.repo || process.cwd();

  let reports = [];
  if (opts.all) {
    const { repos, rootSet } = discoverGitRepos(targetBase);
    for (const r of repos) reports.push(auditRepo(r.name, r.root, rootSet, skillSet));
  } else {
    const { rootSet } = discoverGitRepos(targetBase);
    reports.push(auditRepo(path.basename(targetBase), targetBase, rootSet, skillSet));
  }

  let totalHigh = 0;
  let totalMedium = 0;
  let totalFiles = 0;
  for (const r of reports) {
    totalFiles += r.files.length;
    for (const f of r.files) {
      totalHigh += f.high.length;
      totalMedium += f.medium.length;
    }
  }

  if (opts.json) {
    console.log(JSON.stringify({ summary: { repos: reports.length, files: totalFiles, high: totalHigh, medium: totalMedium }, reports }, null, 2));
  } else {
    for (const r of reports) {
      console.log(`\n=== ${r.repo} (${r.files.length} AGENTS.md) ===`);
      for (const f of r.files) {
        if (f.high.length || f.medium.length) {
          const parts = [];
          if (f.high.length) parts.push(`HIGH: ${f.high.join('; ')}`);
          if (f.medium.length) parts.push(`MED: ${f.medium.join('; ')}`);
          console.log(`  [${f.high.length ? 'FAIL' : 'WARN'}] ${f.file} (${f.lines}L) -> ${parts.join(' | ')}`);
        } else {
          console.log(`  [OK]   ${f.file} (${f.lines}L)`);
        }
      }
      if (r.boundaryCandidates.length) {
        console.log(`  [INFO] Boundary candidates without AGENTS.md: ${r.boundaryCandidates.join(', ')}`);
      }
    }
    console.log(`\nSummary: repos=${reports.length} files=${totalFiles} high=${totalHigh} medium=${totalMedium}`);
  }

  const failed = totalHigh > 0 || (opts.strict && totalMedium > 0);
  process.exit(failed ? 1 : 0);
}

main();
