---
name: skill-architect
description: "Designs atomic, token-efficient Agent Skills (SKILL.md) with 3-layer Progressive Disclosure, references/, and scripts/."
---

# Agent Skill Architect (`skill-architect`)

Authoritative guide for designing, decomposing, and auditing atomic Agent Skills across Google Antigravity, Claude Code, and the open Agent Skills specification (`agentskills.io`).

## 1. Atomic Single-Responsibility Rule (SRP)

- **One Skill = One Cohesive Workflow**: Never bundle 2+ workflows triggered at different moments (e.g., authoring vs. debugging, or two separate engines) into one monolithic `SKILL.md`. Decompose into atomic skills so the model loads only what the task needs.
- **Directory Anatomy (Strictly 1 Level Under `skills/`)**:
  ```text
  skills/<skill-name>/
  ├── SKILL.md       # Core decision flow & invariants (40-90 lines, <1,200 tokens)
  ├── references/    # Bulky templates, schemas, cheat-sheets (loaded lazily, 1 level deep)
  └── scripts/       # Deterministic validators/helpers executed without prompt bloat
  ```

## 2. Three-Stage Progressive Disclosure & CI Token Budgets

1. **Stage 1 — Discovery (`name` + `description`, Always-On Catalog)**:
   - `name`: 1-64 chars, lowercase alphanumeric + single hyphens (`a-z0-9-`), exact folder match, closed role suffix (`{architect, operator, auditor, researcher, extractor, dev, debugger, scanner}` or domain noun), no `anthropic`/`claude`.
   - `description`: **80 to 140 characters** (CI warning > 180 chars). State concretely what the skill does and when to activate it; zero filler lists.
   - Optional controls: `disable-model-invocation: true` for destructive/explicit actions; `context: fork` (Claude Code) for heavy read-only auditors.
2. **Stage 2 — Activation (`SKILL.md` Body, On-Demand)**:
   - Target **40 to 90 lines** (`<= 125` lines hard CI cap in `scripts/audit-token-budget.mts`).
   - Keep only invariants, decision trees, exact CLI commands, and 1-level-deep relative links (`./references/...`, `./scripts/...`).
3. **Stage 3 — Execution (`references/` & `scripts/`, Lazy Read)**:
   - Offload full YAML/JSON/Markdown templates and canonical examples to `references/`.
   - Offload deterministic validation checks to executable scripts in `scripts/`.

## 3. Validation Gates

Before opening any PR that adds or edits skills, run:
```bash
pnpm plugins:audit-tokens
pnpm plugins:validate
```
Zero errors, zero warnings, zero Unicode emojis, and relative forward-slash links only.

## 4. Reference Documentation & Scripts (Load on Demand)

- [Agent Skills Specification](./references/specification.md): Official frontmatter schema and directory contract.
- [Authoring Best Practices](./references/best-practices.md): Conciseness, right altitude, and anti-bloat patterns.
- [Optimizing Descriptions](./references/optimizing-descriptions.md): Crafting high-precision trigger descriptions (`80-140` chars).
- [Using Scripts](./references/using-scripts.md): Deterministic helper script conventions and exit codes.
- [Evaluating Skills](./references/evaluating-skills.md): Measuring trigger accuracy and token efficiency.
- [Quickstart](./references/quickstart.md): Step-by-step new skill scaffolding guide.
- [Skill Validator Script](./scripts/validate-skill.ts): Programmatic frontmatter and anatomy validator.
