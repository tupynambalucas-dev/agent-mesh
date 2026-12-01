---
name: skill-architect
description: "Designs atomic, token-efficient Agent Skills (SKILL.md) with 3-layer Progressive Disclosure, references/, and scripts/."
---

# Agent Skill Architect (`skill-architect`)

Authoritative guide for designing, decomposing, and auditing atomic Agent Skills across Google Antigravity, Claude Code, and Agent Plugins 1.0.0.

## 1. Atomic Single-Responsibility Rule (SRP)
- **One Skill = One Cohesive Workflow**: Never bundle 2+ workflows triggered at different moments (e.g., authoring vs debugging, or two separate engines) into one monolithic `SKILL.md`. Decompose into atomic skills so the model loads only what the task needs.
- **Directory Anatomy (Strictly 1 Level Under `skills/`)**:
  ```text
  skills/<skill-name>/
  ├── SKILL.md       # Core decision flow & invariants (40-90 lines, <1,200 tokens)
  ├── references/    # Bulky templates, schemas, cheat-sheets (loaded on demand)
  └── scripts/       # Deterministic validators/helpers executed without prompt bloat
  ```

## 2. Three-Layer Token Budget (Enforced by CI)
1. **Layer 1 — Frontmatter (`name` + `description`, Always-On Catalog)**:
   - `name`: 1-64 chars, lowercase hyphenated, exact folder match, closed role suffix (`{architect, operator, auditor, researcher, extractor, dev, debugger, scanner}` or domain noun), no `anthropic`/`claude`.
   - `description`: **80 to 140 characters** (CI warning > 180 chars). State what it does and when to trigger; zero filler lists.
   - Optional controls:
     - `disable-model-invocation: true` for sensitive/explicit actions (e.g., publishing, destructive ops) to prevent accidental triggers and save catalog tokens.
     - `context: fork` (Claude Code) for heavy read-only auditors to isolate context.
2. **Layer 2 — Body `SKILL.md` (On-Demand)**:
   - Target **40 to 90 lines** (`<= 125` lines hard CI cap in `scripts/audit-token-budget.mts`).
   - Keep only invariants, decision trees, CLI commands, and relative links (`./references/...`, `./scripts/...`).
3. **Layer 3 — `references/` & `scripts/` (Lazy Read)**:
   - Offload full YAML/JSON/README/ASCII templates to `references/`.
   - Offload repetitive PowerShell/bash checks to executable scripts in `scripts/` (0755).

## 3. Validation Gates
Before opening any PR that adds or edits skills, run:
```bash
pnpm plugins:audit-tokens
pnpm plugins:validate
```
Zero errors, zero warnings, zero Unicode emojis, and relative forward-slash links only.
