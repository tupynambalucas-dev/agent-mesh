---
name: readme-architect
description: "Authors and refactors enterprise README.md and README.distribution.md files using Archetypes A-E and recursive navigation."
---

# Enterprise README Architect (`readme-architect`)

Scaffolds and standardizes `README.md` files across Layer 1 (Root), Layer 2 (Subsystem), and Layer 3 (Package) bounded contexts.

## 1. Core Invariants
1. **Canonical H1**: `# <Title> (\`<identifier>\`)` matching `package.json` `"name"` or `<org>/<repo>`, followed by a 1-2 sentence executive summary.
2. **Numbered Sections**: Top-level `##` sections MUST be sequentially numbered (`## 1. ...`, `## 2. ...`) and separated by `---`.
3. **Recursive Navigation**: Link every child subsystem/package `README.md` and `AGENTS.md` using verified relative paths (`./`, `../`).
4. **AGENTS-README Co-existence & L1 vs. L3 Separation**: Every Layer 1-3 `AGENTS.md` requires a sibling `README.md`; never create boilerplate `README.md` at Layer 4+. Keep responsibilities disjoint: `AGENTS.md` is the lean L1 operational cache for AI agents (exact commands, non-inferable invariants, pointers), while `README.md` is the Layer-3 human & just-in-time reference (architecture diagrams, onboarding, configuration tables, examples).

## 2. Archetype Selection
Read [references/archetypes.md](./references/archetypes.md) to load the exact section layout for:
- **Archetype A**: Meta-Repository / Mani Orchestrator (`org`, `ecosystem`)
- **Archetype B**: Monorepo, Product, or Service Root
- **Archetype C**: Governance Repository (`.github`, `.github-private`)
- **Archetype D**: Layer-2 Subsystem & Layer-3 Package
- **Archetype E**: Thin Distribution Showcase (`README.distribution.md` synced 1:1 to public distribution repos such as `gh-*` extensions, strictly end-user usage with a pointer back to the monorepo development `README.md`)
