# AI Agent Atelier Plugin (`@tupynambalucas-dev/plugin-atelier`)

Enterprise multi-harness plugin for AI agent engineering: crafting hierarchical context routers (`AGENTS.md`), atomic token-efficient skills (`SKILL.md`), conditional domain rules (`rules/<plugin>.md`), lifecycle hooks (`hooks.json`), multi-harness plugins (`dist-plugins/`), and `pt-BR` architectural plan suites (`.agents/plans/`).

---

## 1. Overview

`@tupynambalucas-dev/plugin-atelier` is the sole provider of global organizational `always_on` rules ([rules/AGENTS.md](./rules/AGENTS.md), ~647 tokens) and houses the 6 core meta-skills governing token-budget discipline, atomic skill decomposition, and multi-harness compatibility (Google Antigravity, Claude Code, and Agent Plugins 1.0.0).

---

## 2. Modular Skills Catalog

| Skill | Primary Focus | Target Artifacts |
| :--- | :--- | :--- |
| [**`router-architect`**](./skills/router-architect/SKILL.md) | Hierarchical `AGENTS.md` routers under the 3-layer bounded context ceiling. | `AGENTS.md` (Layers 1-3) |
| [**`skill-architect`**](./skills/skill-architect/SKILL.md) | Atomic SRP skills (40-90 lines, `description` <= 140 chars) with 3-layer Progressive Disclosure (`references/`, `scripts/`). | `skills/*/SKILL.md` |
| [**`rule-architect`**](./skills/rule-architect/SKILL.md) | Token-efficient rules: single global `atelier/rules/AGENTS.md` + conditional `rules/<plugin>.md` (`trigger: glob\|model_decision`). | `rules/*.md` |
| [**`hook-architect`**](./skills/hook-architect/SKILL.md) | Multi-harness lifecycle hooks (root `hooks.json` for Antigravity, compiled `hooks/hooks.json` for Claude Code). | `hooks.json` |
| [**`plugin-architect`**](./skills/plugin-architect/SKILL.md) | Dual-Mode `org/` hot-reload, multi-harness compiler (`dist-plugins/`), single `dist/bin.cjs` MCP hygiene, and `presets.json`. | `plugin.json`, `presets.json`, `scripts/build-plugins.mts` |
| [**`plan-architect`**](./skills/plan-architect/SKILL.md) | 4-state `pt-BR` plan suites (`pending/`, `backlog/`, `completed/`, `superseded/`) with living `roadmap.md`, `manual-actions.md`, `report.md`, and Dual-Storage parity. | `.agents/plans/{pending,backlog,completed,superseded}/*` |
| [**`client-master-plan-architect`**](./skills/client-master-plan-architect/SKILL.md) | Executive-technical client master plans (`plano-mestre-*.md`) for Google Docs with anchor TOC, scoped top-only emojis, stack rationale, and TCO analysis. | `.agents/plans/pending/*/plano-mestre-*.md` |

---

## 3. Usage & Pack Activation

- **`org/` Hot-Reload**: `pnpm mesh:use core,github` (or `pnpm mesh:use all`) updates `org/.agents/plugins.json` using native `include_only`/`exclude`.
- **Local Antigravity Staging**: `pnpm mesh:install --preset core --scope user` (atomic physical copy, zero symlinks).
- **Claude Code Native**: `claude plugin install preset-core@agent-mesh` (or `preset-all@agent-mesh`).
- **Enterprise CLI (`foundation/extensions/gh-tl`)**: `gh tl mesh init --preset core,github` and `gh tl mesh sync`.

---

## 4. Verification Gates

```bash
pnpm plugins:audit-tokens
pnpm plugins:build
pnpm plugins:validate
```
