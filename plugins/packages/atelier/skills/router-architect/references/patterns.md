# Enterprise Context Engineering Patterns & Anti-Patterns (2026)

Synthesized from Anthropic Engineering (*Effective Context Engineering for AI Agents*), the Agentic AI Foundation (*Writing an Effective AGENTS.md*), and empirical benchmarks (`arXiv:2601.20404`, `arXiv:2602.11988`).

---

## 1. Core Principles

| Principle | Definition | Application in `tupynambalucas-dev` |
| :--- | :--- | :--- |
| **Attention Budget & Context Rot** | Transformer $n^2$ pairwise attention degrades recall as irrelevant tokens accumulate. | Keep every `AGENTS.md` in the **40-100 line** sweet spot (`150` hard ceiling). |
| **Right Altitude** | Goldilocks zone between brittle if-else prose and vague platitudes ("write clean code"). | State exact scoped commands, forbidden calls, and dependency arrows; skip generic advice. |
| **Just-in-Time Retrieval** | Store lightweight identifiers (relative paths, schema links, CLI scripts) instead of bulk prose. | Route agents to `README.md`, `references/`, and `src/` rather than inlining code blocks. |
| **Bounded Context Isolation** | Agents working in one domain MUST NOT pay context tokens for unrelated sibling domains ("flat-file tax" reaches 62%-94% in flat files). | Offload provider manifest rules to `apps/AGENTS.md` and IaC rules to `infra/gcp/AGENTS.md` so `portal/web/` and `extensions/gh-tl/` stay lean. |
| **Compaction Survival** | After `/compact`, harnesses reload Root `AGENTS.md` but may not reload nested routers until a file in that subtree is read. | Keep load-bearing universal invariants at Root or in global `rules/`, never solely inside leaf routers. |
| **Non-Inferable Signal Only** | Record facts an agent cannot reliably infer from `package.json` or source files. | Document generated files, custom wrappers, runtime gotchas (`RpcStub`), and vault paths. |

---

## 2. Trigger-Based Placement Rule (Where Knowledge Belongs)

| Knowledge Type | Injection Trigger | Canonical Carrier | Failure Mode if Misplaced |
| :--- | :--- | :--- | :--- |
| **Universal Repo Invariants** | Always (survives `/compact`) | Root `AGENTS.md` / `atelier/rules/AGENTS.md` | Bloats if domain facts creep in |
| **Bounded-Context / Runtime Rules** | Directory scope (lazy nearest-file-wins) | Nested Layer 2/3 `AGENTS.md` | Flat-file tax if hoisted to Root |
| **Cross-Cutting File Conventions** | Glob pattern (`*.test.ts`, `*.tf`, `*.mdx`) | `rules/<plugin>.md` | Copy-paste drift across sibling `AGENTS.md` |
| **On-Demand Procedures** | Task trigger (invoked when needed) | `SKILL.md` (`skills/<name>/`) | Wastes tokens on every edit if in `AGENTS.md` |
| **Non-Negotiable Gates** | Deterministic pre-commit / tool hook | `hooks.json` / `lefthook.yml` | Probabilistic compliance if left as prose |
| **Reference Tables & Inventories** | Explicit reference (just-in-time read) | `README.md` / `references/` | Data creep & staleness if pasted in skills/routers |

---

## 3. Where Nested `AGENTS.md` Belongs (Decision Matrix + Litmus Test)

**Domain-Boundary Litmus Test** (curate before splitting): create a Layer-3 `AGENTS.md` only when the unit has (1) distinct ubiquitous language/invariants OR an independent runtime/build toolchain, and (2) can be understood in isolation.

| Directory Type | Example | Declare `AGENTS.md`? | Rationale |
| :--- | :--- | :---: | :--- |
| **Layer 1: Monorepo Root** | `foundation/AGENTS.md` | **YES** | Workspace orchestrator, global routing, cross-domain rules. |
| **Layer 2: Subsystem Bounded Context** | `foundation/identity/AGENTS.md`, `foundation/infra/AGENTS.md` | **YES** | Domain boundary, shared verification commands, Layer-3 routing. |
| **Layer 3A: Sovereign Executable Package** | `identity/portal/api/`, `extensions/gh-tl/` | **YES** | Distinct language/runtime (Go, `workerd`, Vite/React), own tests/build. |
| **Layer 3B: IaC Root or Declarative SSOT / Reconciler** | `infra/gcp/` (`versions.tf`), `identity/apps/`, `identity/directory/` (`mapping.yaml`) | **YES** | OpenTofu state/WIF invariants or schema/reconciler SSOT isolated from siblings. |
| **Empty Intermediate Grouping Folder** | `identity/portal/`, `mcp/servers/`, `plugins/packages/` | **NO** | Zero independent build/schema rules; adds pure noise. |
| **Layer 4+ Leaf / Content / Plan Folder** | `apps/discord/org-ops/`, `docs/guides/`, `.agents/plans/` | **NO** | Violates 3-Layer Ceiling; causes recursive context flooding. |

---

## 4. High-Impact Anti-Patterns to Eliminate

1. **Inlining Code Snippets or API Types in `AGENTS.md`**:
   - *Failure mode*: Code evolves faster than `AGENTS.md`, causing silent context poisoning.
   - *Fix*: Link to the canonical reference implementation file (`[worker.ts](./src/worker.ts)`) or a skill's `references/` directory.
2. **Documenting Volatile Internal File Paths**:
   - *Failure mode*: Renaming `src/auth/handlers.ts` poisons every future turn with a dead pointer.
   - *Fix*: Describe domain capabilities and stable entrypoints (`package.json`, generated SSOT outputs) instead of fragile internal paths.
3. **Stale / Renamed Skill Names**:
   - *Failure mode*: Declaring deleted skill names (e.g., `agent-router-expert`, `identity-portal-architect`) wastes tokens and breaks skill resolution.
   - *Fix*: Reference only active registered skill names from `agent-mesh/plugins/packages/`.
4. **Duplicating Global Rules**:
   - *Failure mode*: Repeating Zero-Emoji, SSH signing, or Conventional Commits in Layer-2/3 routers bloats every turn.
   - *Fix*: Inherit once from `atelier/rules/AGENTS.md` and `<parent src="..." />`.
5. **Vague Validation Instructions**:
   - *Failure mode*: Writing "Run tests before submitting" forces agents to guess package filters or run slow repo-wide suites.
   - *Fix*: Lead with `## Verification Commands (Commands-First)` listing exact `pnpm --filter <pkg> test` commands.
6. **Mirroring Directory Trees**:
   - *Failure mode*: Pasting `tree` output into `AGENTS.md` duplicates what filesystem tools already discover.
   - *Fix*: Map only architectural meaning (layer, router, docs, responsibility) in a compact Navigation Table.
