---
name: readme-auditor
description: "Audits README.md files for broken relative links, emojis, numbered sections, and script parity."
---

# Enterprise README Auditor (`readme-auditor`)

Validates `README.md` compliance across repositories using deterministic script checks.

## 1. Audit Gates
1. Canonical H1 heading (`# Title (\`identifier\`)`).
2. Sequentially numbered `##` headings separated by `---`.
3. Zero broken relative markdown links (`./`, `../`).
4. Zero Unicode emojis and zero bare code fences (missing language tag).
5. Script parity against `package.json` or `mani.yaml`.

## 2. Execution
Run the deterministic validator script instead of manual inspection:
```bash
node ./scripts/audit-readme.cjs "<path-to-README.md>"
node ./scripts/audit-readme.cjs --dir "<repo-or-dir>"
```
Report exact failing lines and apply minimal fixes before re-running.
