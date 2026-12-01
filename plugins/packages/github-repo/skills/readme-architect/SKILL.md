---
name: readme-architect
description: "Authors and refactors enterprise README.md files using Archetypes A-D and recursive navigation."
---

# Enterprise README Architect (`readme-architect`)

Scaffolds and standardizes `README.md` files across Layer 1 (Root), Layer 2 (Subsystem), and Layer 3 (Package) bounded contexts.

## 1. Core Invariants
1. **Canonical H1**: `# <Title> (\`<identifier>\`)` matching `package.json` `"name"` or `<org>/<repo>`, followed by a 1-2 sentence executive summary.
2. **Numbered Sections**: Top-level `##` sections MUST be sequentially numbered (`## 1. ...`, `## 2. ...`) and separated by `---`.
3. **Recursive Navigation**: Link every child subsystem/package `README.md` and `AGENTS.md` using verified relative paths (`./`, `../`).
4. **AGENTS-README Co-existence**: Every Layer 1-3 `AGENTS.md` requires a sibling `README.md`; never create boilerplate `README.md` at Layer 4+.

## 2. Archetype Selection
Read [references/archetypes.md](./references/archetypes.md) to load the exact section layout for:
- **Archetype A**: Meta-Repository / Mani Orchestrator (`org`, `ecosystem`)
- **Archetype B**: Monorepo, Product, or Service Root
- **Archetype C**: Governance Repository (`.github`, `.github-private`)
- **Archetype D**: Layer-2 Subsystem & Layer-3 Package
