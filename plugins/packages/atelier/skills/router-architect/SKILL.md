---
name: router-architect
description: "Authors and audits hierarchical AGENTS.md context routers under the 3-layer bounded context ceiling."
---

# Agent Router Architect (`router-architect`)

Authoritative architecture for hierarchical `AGENTS.md` context routers grounded in the Agentic AI Foundation (AAIF) open standard, Anthropic Context Engineering principles (attention budget, right altitude, just-in-time retrieval), and the 3-layer bounded context ceiling.

## 1. Context Hierarchy & Compact XML Directive

Every nested `AGENTS.md` (Layer 2 and Layer 3) MUST open with a compact `<context-hierarchy>` block using verified relative paths (minimizing instruction-budget tokens while preserving deterministic parent linking):

```xml
<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
  <parent src="../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>
```

> Legacy verbose `<system-instruction>` prose is optional and discouraged for new routers (~50% token savings); modern harnesses resolve nested `AGENTS.md` via nearest-file-wins.

## 2. Canonical Section Layout (Commands-First)

1. **Title & Operational Scope**: `# <Context or Package Name> Agent Context Router` + 1-2 sentence boundary summary.
2. **Verification Commands (Commands-First)**: Exact scoped CLI commands (`pnpm --filter <pkg> test`, `typecheck`, `go test ./...`, `tofu validate`) so agents never guess or trigger slow repo-wide builds.
3. **Architectural Boundaries & Ubiquitous Language**: Non-inferable domain invariants, generated-file warnings, dependency directions, and runtime gotchas. Describe capabilities rather than volatile internal file paths.
4. **Navigation Table**: Clickable relative links to child routers, docs, or package entrypoints (`| Layer | Structural Unit | Context Router | Documentation | Responsibility |`).
5. **Operational & Security Guardrails**: Vault/secret rules, forbidden patterns, and fail-closed security boundaries.
6. **Architectural Plans & Dual-Storage Matrix** *(Layers 1-2)*: Pointer to `.agents/plans/{pending,backlog,completed,superseded}/`.
7. **Required Skills**: Registered skill names only (never filesystem paths).

## 3. 2026 Context Engineering Principles (AAIF + Anthropic + Tiered Context)

- **40-100 Line Sweet Spot (`150` Hard Ceiling)**: Empirical studies (`arXiv:2602.11988`, `arXiv:2601.20404`) and instruction-budget research (~150-200 reliable instructions) show bloated context files degrade recall and add >20% inference cost. Curate the smallest set of high-signal tokens.
- **Trigger-Based Placement Rule**: Put every rule at the shallowest layer matching its trigger: universal invariants -> Root `AGENTS.md` / `atelier/rules/AGENTS.md`; bounded-context/runtime rules -> Nested `AGENTS.md`; cross-cutting file-pattern rules (`*.test.ts`, `*.tf`) -> glob-scoped `rules/<plugin>.md`; on-demand procedures -> `SKILL.md`; non-negotiable gates -> deterministic Hooks (`hooks.json`/`lefthook`); reference tables/inventories -> `README.md`/`references/`.
- **Compaction Survival**: After `/compact`, harnesses re-read Root `AGENTS.md` but may not re-load nested routers until a file in that subtree is opened. Keep truly load-bearing repo-wide invariants at Root or in global `rules/`.
- **Domain-Boundary Litmus Test (Curate Before Splitting)**: Split a nested `AGENTS.md` only when a subtree has distinct ubiquitous language/invariants or an independent runtime/build toolchain and can be understood in isolation. Avoid single-area or unbalanced micro-splits; curate bloated files before splitting.
- **Routing vs. Inlining (Progressive Disclosure)**: Point agents to `README.md`, schemas, tests, and skills via relative links instead of pasting code blocks or mirroring directory trees.

## 4. Strict 3-Layer Ceiling & Prohibitions

- **Layer 1**: Monorepo Root (`/AGENTS.md`).
- **Layer 2**: Subsystem Bounded Context (`/<subsystem>/AGENTS.md`).
- **Layer 3**: **Sovereign Executable / Buildable Package (`package.json`, `go.mod`, `wrangler.jsonc`), IaC Root (`versions.tf`), OR Schema-Validated Declarative SSOT / Reconciler (`identity/apps/`, `identity/directory/mapping.yaml`)** that isolates domain guardrails from sibling packages.
- **Prohibited**: Pure empty grouping folders (`portal/`, `packages/`, `servers/`, `core/`) and **Layer 4+** leaf folders (`apps/<provider>/<slug>/`, Diataxis quadrants, `.agents/plans/`, `src/`, `skills/`, `tests/`).
- **Zero Duplication, Zero Stale Pointers, Zero Emojis**: Inherit global rules via `<parent>`; verify all relative links resolve on disk and every child router is indexed by its parent.

## 5. Templates, Patterns & Validation References

Load on demand (1 level deep):
- [Canonical Layer 1-3 Templates](./references/templates.md): Copy-pasteable templates for Root, Subsystem, Executable Package, and Declarative SSOT Catalog routers.
- [Context Engineering Patterns & Anti-Patterns](./references/patterns.md): Right altitude, context rot, progressive disclosure, and bounded context isolation patterns.
- [Syntax & XML Directive Specification](./references/syntax.md): Formatting, relative link rules, and `<context-hierarchy>` grammar.
- [Validation & Audit Workflow](./references/workflow.md): Deterministic checklist for line budgets, links, skill names, and drift checks.
- [Deterministic Auditor Script](./scripts/audit-agents.cjs): Run `node ./scripts/audit-agents.cjs --repo <path>` (or `--all --strict`).
- [Antigravity Customizations & Plugins](../../references/antigravity-customizations-and-plugins.md)
