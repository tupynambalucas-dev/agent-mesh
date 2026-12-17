# Enterprise Context Engineering Patterns & Anti-Patterns (2026)

Synthesized from Anthropic Engineering (*Effective Context Engineering for AI Agents*), the Agentic AI Foundation (*Writing an Effective AGENTS.md*), and empirical benchmarks (`arXiv:2601.20404`, `arXiv:2602.11988`).

---

## 1. Core Principles

| Principle | Definition | Application in `tupynambalucas-dev` |
| :--- | :--- | :--- |
| **Attention Budget & Context Rot** | Transformer $n^2$ pairwise attention degrades recall as irrelevant tokens accumulate. | Keep every `AGENTS.md` in the **40-100 line** sweet spot (`150` hard ceiling). |
| **Right Altitude** | Goldilocks zone between brittle if-else prose and vague platitudes ("write clean code"). | State exact scoped commands, forbidden calls, and dependency arrows; skip generic advice. |
| **Just-in-Time Retrieval** | Store lightweight identifiers (relative paths, schema links, CLI scripts) instead of bulk prose. | Route agents to `README.md`, `references/`, and `src/` rather than inlining code blocks. |
| **Bounded Context Isolation** | Agents working in one domain MUST NOT pay context tokens for unrelated sibling domains. | Offload provider manifest rules to `apps/AGENTS.md` so `broker/` (Go) and `portal/web/` (React) stay lean. |
| **Non-Inferable Signal Only** | Record facts an agent cannot reliably infer from `package.json` or source files. | Document generated files, custom wrappers, runtime gotchas (`RpcStub`), and vault paths. |

---

## 2. Where Nested `AGENTS.md` Belongs (Decision Matrix)

| Directory Type | Example | Declare `AGENTS.md`? | Rationale |
| :--- | :--- | :---: | :--- |
| **Layer 1: Monorepo Root** | `foundation/AGENTS.md` | **YES** | Workspace orchestrator, global routing, cross-domain rules. |
| **Layer 2: Subsystem Bounded Context** | `foundation/identity/AGENTS.md` | **YES** | Domain boundary, shared verification commands, Layer-3 routing. |
| **Layer 3A: Sovereign Executable Package** | `identity/broker/`, `identity/portal/api/` | **YES** | Distinct language/runtime (Go, `workerd`, Vite/React), own tests/build. |
| **Layer 3B: Schema-Validated Declarative Catalog** | `foundation/identity/apps/` | **YES** | Zod/codegen-backed SSOT with dense provider guardrails isolated from siblings. |
| **Empty Intermediate Grouping Folder** | `identity/portal/`, `mcp/servers/`, `plugins/packages/` | **NO** | Zero independent build/schema rules; adds pure noise. |
| **Layer 4+ Leaf / Content / Plan Folder** | `apps/discord/org-ops/`, `docs/guides/`, `.agents/plans/` | **NO** | Violates 3-Layer Ceiling; causes recursive context flooding. |

---

## 3. High-Impact Anti-Patterns to Eliminate

1. **Inlining Code Snippets or API Types in `AGENTS.md`**:
   - *Failure mode*: Code evolves faster than `AGENTS.md`, causing silent context poisoning.
   - *Fix*: Link to the canonical reference implementation file (`[worker.ts](./src/worker.ts)`) or a skill's `references/` directory.
2. **Stale / Renamed Skill Names**:
   - *Failure mode*: Declaring deleted skill names (e.g., `agent-router-expert`, `identity-portal-architect`) wastes tokens and breaks skill resolution.
   - *Fix*: Reference only active registered skill names from `agent-mesh/plugins/packages/`.
3. **Duplicating Global Rules**:
   - *Failure mode*: Repeating Zero-Emoji, SSH signing, or Conventional Commits in Layer-2/3 routers bloats every turn.
   - *Fix*: Inherit once from `atelier/rules/AGENTS.md` and `<parent src="..." />`.
4. **Vague Validation Instructions**:
   - *Failure mode*: Writing "Run tests before submitting" forces agents to guess package filters or run slow repo-wide suites.
   - *Fix*: Lead with `## Verification Commands (Commands-First)` listing exact `pnpm --filter <pkg> test` commands.
5. **Mirroring Directory Trees**:
   - *Failure mode*: Pasting `tree` output into `AGENTS.md` duplicates what filesystem tools already discover.
   - *Fix*: Map only architectural meaning (layer, router, docs, responsibility) in a compact Navigation Table.
