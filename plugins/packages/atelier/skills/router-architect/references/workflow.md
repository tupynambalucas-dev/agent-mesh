# AGENTS.md Deterministic Validation Workflow

Verification gates to execute whenever creating, refactoring, or auditing `AGENTS.md` context routers.

---

## 1. Structural & Layer Gates

1. **3-Layer Ceiling Check**:
   - Confirm the file sits at Layer 1 (repo root), Layer 2 (subsystem root), or Layer 3 (sovereign executable package OR schema-validated declarative SSOT catalog).
   - Confirm zero `AGENTS.md` files exist in empty grouping folders (`portal/`, `packages/`, `servers/`) or Layer 4+ leaf folders (`apps/<provider>/<slug>/`, `.agents/plans/`, Diataxis quadrants, `src/`, `tests/`).
2. **Sibling `README.md` Co-existence**:
   - Every Layer 1-3 `AGENTS.md` MUST have a sibling `README.md` (exempt: internal plugin `rules/`).
3. **XML Directive Integrity (Layers 2 & 3)**:
   - `<context-hierarchy>` is the first element in the file.
   - Every `<parent src="...">` resolves to an existing `AGENTS.md` on disk.

---

## 2. Line Budget & Signal-to-Noise Gates

| Metric | Target | Hard Ceiling |
| :--- | :---: | :---: |
| **Total Lines** | **40–100 lines** | **150 lines** (never > 200) |
| **Commands-First Block** | Present near top | Verified against real `package.json` / `go.mod` scripts |
| **Inlined Code Blocks** | CLI commands & XML only | Zero application code snippets |
| **Global Rule Duplication** | 0 repeated rules | Inherited via `atelier/rules/AGENTS.md` + `<parent>` |

---

## 3. Link, Skill Name & Hygiene Gates

1. **Relative Link Resolution**: Every `[label](./...)` and `[label](../...)` MUST resolve to an existing file or directory on disk.
2. **Registered Skill Names Only**: Every skill listed under `## Required Skills` MUST match an active skill in `agent-mesh/plugins/packages/` (zero deleted legacy names like `agent-router-expert`, `markdown-expert`, `identity-portal-architect`; zero filesystem paths).
3. **Zero Emojis & `en-US`**: Zero Unicode emojis, zero `TODO`/`TBD` placeholders, strictly `en-US`.
4. **Prettier Compliance**: Run `pnpm exec prettier --check <file>` (or format via pre-commit `lefthook`).

---

## 4. Quick Deterministic Audit One-Liner (Node.js)

```bash
node -e '
const fs = require("fs"), path = require("path");
const files = process.argv.slice(1);
let fail = 0;
for (const f of files) {
  const txt = fs.readFileSync(f, "utf8");
  const lines = txt.split(/\r?\n/).length;
  const dir = path.dirname(f);
  const errs = [];
  if (lines > 150) errs.push(`lines=${lines} (>150)`);
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(txt)) errs.push("emoji");
  for (const m of txt.matchAll(/<parent\s+src="([^"]+)"/g))
    if (!fs.existsSync(path.resolve(dir, m[1]))) errs.push(`broken parent: ${m[1]}`);
  for (const m of txt.matchAll(/\[[^\]]+\]\((\.\.?\/[^)#\s]+)/g))
    if (!fs.existsSync(path.resolve(dir, m[1]))) errs.push(`broken link: ${m[1]}`);
  if (errs.length) { console.error("[FAIL]", f, errs); fail++; }
  else console.log("[OK]", f, `(${lines} lines)`);
}
process.exit(fail);
' ./AGENTS.md ./<subsystem>/AGENTS.md
```
