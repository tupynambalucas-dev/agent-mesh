---
name: router-architect
description: "Authors and audits hierarchical AGENTS.md context routers under the 3-layer bounded context ceiling."
---

# Agent Router Architect (`router-architect`)

Authoritative architecture for hierarchical `AGENTS.md` context routers grounded in the Agentic AI Foundation (AAIF) open standard, Anthropic Context Engineering principles (attention budget, right altitude, just-in-time retrieval), and the 3-layer bounded context ceiling.

## 1. Context Hierarchy & XML Directive

Every nested `AGENTS.md` (Layer 2 and Layer 3) MUST open with `<context-hierarchy>` using verified relative paths:

```xml
<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
  <parent src="../AGENTS.md" type="bounded-context-rules" />
  <system-instruction>
    AGENT: You are operating in <context-name>. If you have not read "../../AGENTS.md" and "../AGENTS.md" in this session, stop now and read them before proceeding. Global and subsystem constraints are mandatory.
  </system-instruction>
</context-hierarchy>
```

## 2. Canonical Section Layout (Commands-First)

1. **Title & Operational Scope**: `# <Context or Package Name> Agent Context Router` + 1-2 sentence boundary summary.
2. **Verification Commands (Commands-First)**: Exact scoped CLI commands (`pnpm --filter <pkg> test`, `typecheck`, `go test ./...`) so agents never guess or trigger slow repo-wide builds.
3. **Architectural Boundaries & Ubiquitous Language**: Non-inferable domain invariants, generated-file warnings, dependency directions, and runtime gotchas.
4. **Navigation Table**: Clickable relative links to child routers, docs, or package entrypoints (`| Layer | Structural Unit | Context Router | Documentation | Responsibility |`).
5. **Operational & Security Guardrails**: Vault/secret rules, forbidden patterns, and fail-closed security boundaries.
6. **Architectural Plans & Dual-Storage Matrix** *(Layers 1-2)*: Pointer to `.agents/plans/{pending,backlog,completed,superseded}/`.
7. **Required Skills**: Registered skill names only (never filesystem paths).

## 3. 2026 Context Engineering Principles (AAIF + Anthropic)

- **40-100 Line Sweet Spot (`150` Hard Ceiling)**: Empirical studies (`arXiv:2602.11988`, `arXiv:2601.20404`) and Anthropic Context Rot research show bloated context files degrade recall and add >20% inference cost. Curate the smallest set of high-signal tokens.
- **Right Altitude**: Specific enough to remove ambiguity (exact commands, generated paths, forbidden calls), flexible enough to avoid brittle prose.
- **Routing vs. Inlining (Progressive Disclosure)**: Point agents to schemas, tests, skills, and `README.md` via relative links instead of pasting code blocks or API types into `AGENTS.md`.
- **Non-Inferable Constraints Only**: Never restate obvious file trees, language choices visible in `package.json`, or generic coding advice ("write clean code").

## 4. Strict 3-Layer Ceiling & Prohibitions

- **Layer 1**: Monorepo Root (`/AGENTS.md`).
- **Layer 2**: Subsystem Bounded Context (`/<subsystem>/AGENTS.md`).
- **Layer 3**: **Sovereign Executable / Buildable Package OR Schema-Validated Declarative SSOT Catalog** (packages with `package.json`/`go.mod`/`wrangler.jsonc`, or schema-validated catalogs like `foundation/identity/apps/` that compile via Zod/codegen and isolate domain guardrails from sibling packages).
- **Prohibited**: Pure empty grouping folders (`portal/`, `packages/`, `servers/`, `core/`) and **Layer 4+** leaf folders (`apps/<provider>/<slug>/`, Diataxis quadrants, `.agents/plans/`, `src/`, `skills/`, `tests/`).
- **Zero Duplication, Zero Stale Pointers, Zero Emojis**: Inherit global rules via `<parent>`; verify all relative links resolve on disk.

## 5. Templates, Patterns & Validation References

Load on demand (1 level deep):
- [Canonical Layer 1-3 Templates](./references/templates.md): Copy-pasteable templates for Root, Subsystem, Executable Package, and Declarative SSOT Catalog routers.
- [Context Engineering Patterns & Anti-Patterns](./references/patterns.md): Right altitude, context rot, progressive disclosure, and bounded context isolation patterns.
- [Syntax & XML Directive Specification](./references/syntax.md): Formatting, relative link rules, and `<context-hierarchy>` grammar.
- [Validation & Audit Workflow](./references/workflow.md): Deterministic checklist for line budgets, links, skill names, and drift checks.
- [Deterministic Auditor Script](./scripts/audit-agents.cjs): Run `node ./scripts/audit-agents.cjs --repo <path>` (or `--all --strict`).
- [Antigravity Customizations & Plugins](../../references/antigravity-customizations-and-plugins.md)
