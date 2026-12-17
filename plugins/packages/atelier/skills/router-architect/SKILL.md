---
name: router-architect
description: "Authors and audits hierarchical AGENTS.md context routers under the 3-layer bounded context ceiling."
---

# Agent Router Architect

This skill defines the authoritative architecture for `AGENTS.md` context router files within multi-repository and monorepo workspaces, incorporating the open standards stewarded by the Agentic AI Foundation (AAIF under the Linux Foundation).

---

## 1. Context Hierarchy & XML Tags

Every local `AGENTS.md` file within a nested bounded context (Layer 2 and Layer 3) MUST declare its context hierarchy at the very top using XML tags:

```markdown
<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
  <parent src="../AGENTS.md" type="bounded-context-rules" />
  <system-instruction>
    AGENT: You are operating in the <context-name> bounded context. If you have not read the parent AGENTS.md files in this session, stop now and read them using your file-reading tools before proceeding. Global and subsystem constraints are mandatory.
  </system-instruction>
</context-hierarchy>
```

---

## 2. Structural Requirements for AGENTS.md

Every `AGENTS.md` file MUST follow a deterministic section layout:

1. **Title & Operational Scope**: Canonical H1 title `# <Bounded Context or Package Name> Agent Context Router` and concise 1â€“2 sentence summary defining the exact operational boundary.
2. **Architectural Boundaries & Ubiquitous Language**: Bullet list of domain-specific terms, entities, and non-negotiable architectural invariants (e.g., clean root, socket activation, sparse VHD).
3. **Navigation Table (Subsystems or Packages)**: Structured table linking child packages or domain components with their documentation and agent routers:
   ```markdown
   | Layer | Structural Unit | Context Router | Documentation | Responsibility |
   | :-: | :--- | :--- | :--- | :--- |
   ```
4. **Operational & Security Guardrails**: Non-negotiable operational boundaries (credential handling, port mappings, error-handling conventions, execution timeouts).
5. **Architectural Plans & Dual-Storage Matrix**: Pointer to authoritative plan suites residing in `.agents/plans/` and reminders of the Dual-Storage Invariant.
6. **Required Skills & Tools**: Curated list of autonomous domain skills and MCP tools active within this context.

---

## 3. AAIF Open Standard & 2026 Empirical Context Engineering

### The 40-100 Line Sweet Spot (150-Line Hard Ceiling)
Peer-reviewed 2026 agent benchmarks (ETH Zurich `arXiv:2602.11988` and Lulla et al. `arXiv:2601.20404`) demonstrate that bloated or boilerplate `AGENTS.md` files increase inference cost by >20% and degrade task success, whereas concise, commands-first routers reduce runtime and token waste:
- Target **`40-100 lines`** per router (**`150 lines` hard ceiling**; never exceed 200 lines).
- **Commands-First**: Lead with exact scoped commands (`pnpm --filter <pkg> test`, `typecheck`, `lint`) so agents never trigger slow repo-wide runs.
- **Non-Inferable Constraints Only**: Document implicit architectural boundaries, production gotchas, and vault/security invariants that cannot be inferred from reading code. Never restate directory trees, file listings, or prose already visible in `package.json` or `README.md`.

### The Progressive Disclosure Pattern (Routing vs. Inlining)
An `AGENTS.md` file is a **router**, not an encyclopedia:
- **Do**: Point the agent to domain skills, schema files, test suites, or Diataxis documentation hubs (`references/`) via clickable relative links.
- **Do**: State non-negotiable operational invariants and scoped CLI commands.
- **Don't**: Paste API types, database schemas, or tutorial prose directly into `AGENTS.md`.
- **Don't**: Duplicate global governance rules or package-level internal details across sibling routers.

### Anti-Context Poisoning Safeguards
- Hardcoding rapidly changing transient files, temporary scratch notes, or speculative function signatures poisons the agent's mental model.
- Keep instructions focused on permanent invariants, entrypoints, and architectural rules.

---

## 4. Strict Prohibitions & Layer Limits

- **Strict 3-Layer Ceiling**: `AGENTS.md` context routers are strictly limited to 3 architectural layers:
  - Layer 1: Monorepo Root (`/AGENTS.md`).
  - Layer 2: Subsystem Bounded Context (`/<subsystem>/AGENTS.md` - e.g., `mcp/`, `plugins/`, `references/`, `.agents/`).
  - Layer 3: **Sovereign Executable / Buildable Package OR Schema-Validated Declarative SSOT Catalog** (`/<subsystem>/servers/<pkg>/AGENTS.md`, `/<subsystem>/core/<pkg>/AGENTS.md`, `/<subsystem>/packages/<pkg>/AGENTS.md`, deployable Workers/services with their own `package.json`/`go.mod`/`pyproject.toml`/`wrangler.jsonc`, or schema-validated declarative catalogs like `foundation/identity/apps/` that compile into generated code via Zod/codegen and isolate domain-specific AI guardrails from sibling packages). Pure empty grouping directories without independent schema/build rules (`servers/`, `core/`, `packages/`, `portal/`) MUST NOT contain `AGENTS.md` or boilerplate `README.md` files.
- **Leaf Declarative Folders & Layer 4+ Prohibited**: NEVER create `AGENTS.md` files at Layer 4+ inside individual declarative app/asset folders (`foundation/identity/apps/{github,gcloud,discord,meta}/<slug>/`), leaf content folders, Diataxis quadrants (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`), AI artifact containers (`.agents/plans/`, `.agents/reports/`), `src/`, `skills/`, `tests/`, or `docs/`. Govern leaf declarative entries from their Layer-3 Catalog router (`apps/AGENTS.md`) or Layer-2 Subsystem router.
- **Anti-Context Flooding**: Spawning redundant routers in subdirectories forces the AI agent to recursively load duplicate instructions, diluting context budgets.
- **No Duplication**: Never copy global governance rules into local `AGENTS.md` files; inherit them via `<parent>` references.
- **No Stale Pointers**: All relative links must point to existing files on disk.
- **Zero Emojis**: Maintain a strict, professional tone across all routers.

---

## 5. Reference Links

- [Antigravity Customizations & Plugins](../../references/antigravity-customizations-and-plugins.md)
- [Enterprise Naming Conventions Standard](../../references/naming-conventions-standard.md)
- [Agent Plugins Standard Spec (v1.0.0)](../../references/agent-plugins-standard-spec.md)
