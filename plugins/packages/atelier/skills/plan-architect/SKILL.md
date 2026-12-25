---
name: plan-architect
description: "Manages pt-BR plan suites in .agents/plans/{pending,backlog,completed,superseded}/ with decisions, roadmap, report, and Dual-Storage."
---

# Architectural Plan & Lifecycle Architect (`plan-architect`)

Governs Spec-Driven Development (SDD) plan suites inside `<target-repo>/.agents/plans/{pending,backlog,completed,superseded}/<plan-slug>/` in Brazilian Portuguese (`pt-BR`).

## 1. Mandatory 4-Folder Taxonomy & Special Artifacts
Every plan MUST be a modular folder suite under `pending/<plan-slug>/` (active execution) or `backlog/<plan-slug>/` (deferred future architecture awaiting scale/business triggers) — never loose files or root `plans/` — containing these mandatory special artifacts:
- `README.md`: Master blueprint, Mermaid architecture diagram, quantitative baseline, and Suite Catalog.
- `01-*.md`, `02-*.md`, ...: Ordered technical modules in execution sequence.
- **`decisions.md`**: Dedicated Decision Register containing **exclusively the architectural, security, and operational decisions that must be made** (and tracked until ratified). Every decision (`D-01`, `D-02`, ...) MUST cross-reference its respective technical module(s) via relative markdown links (`[01-...](./01-...)`), list options with tradeoffs, mark the recommended option, and track status (`Pendente` / `Decidida` / `Adiada`). When zero decisions are required, state explicitly: `"Nenhuma decisao pendente."`.
- **`manual-actions.md`**: Living Human-in-the-Loop runbook tracking all manual actions (UI, OAuth, GitHub Settings, vault steps) via `- [ ]` / `- [x]` checkboxes. Whenever a manual action is completed, **mark its checkboxes `- [x]`** (preserving the step in place with completion date/status rather than deleting it) and record its milestone in `roadmap.md` and `report.md`. Whenever a new or updated module introduces new external/human steps, **ADD** them immediately to `manual-actions.md` as `- [ ]`. When no manual actions are required for a plan, state explicitly: `"Nenhuma acao manual pendente."`.
- **`roadmap.md`**: Living phased checklist (`- [ ]` / `- [x]`) + incremental execution log table. MUST be synchronized after EVERY completed phase, turn, or plan artifact mutation: mark executed tasks `[x]`, append any newly introduced phases/tasks from created or modified modules as `[ ]` with relative cross-references, and record every milestone in the execution log table.
- **`report.md`**: Robust technical execution report (architecture verdict, implemented subsystems, PR/CI/test matrix, forensic terminal evidence, token/perf deltas, and remaining manual actions). MUST be generated as a living checkpoint whenever automated phases finish and finalized before moving the suite from `pending/` to `completed/`.

## 2. Core Invariants
1. **Language (`pt-BR`) & Zero Emojis**: All plan artifacts are strictly in `pt-BR` with zero emojis and relative forward-slash links (`./`, `../`; never `file:///`). For client-facing Google Docs master plans (`plano-mestre-*.md`), follow `client-master-plan-architect` (emojis allowed exclusively in H1 title, top metadata/description, and `## Sumário`, never inside numbered sections or body).
2. **Dual-Storage Parity**: Mirror every created or updated suite file identically (SHA-256 parity) to `<appDataDir>/brain/<conversation-id>/<plan-slug>/`.
3. **Target Repo & Anti-Proliferation**: Resolve the sovereign child repo (`agent-mesh`, `foundation`, `platform`). Never create `AGENTS.md` inside `.agents/plans/`.
4. **Living Sync on Plan Mutation**: Creating or modifying ANY module (`01-*.md`, `08-*.md`, `decisions.md`, `README.md`) triggers a mandatory atomic sync of `roadmap.md` (completed `[x]` + newly added `[ ]` tasks) and `manual-actions.md` (mark completed actions `[x]` + append newly required manual actions as `[ ]`).

## 3. Lifecycle Workflows & Validation
1. **Create (`pending/` or `backlog/`)**: Read [references/suite-templates.md](./references/suite-templates.md), author `README.md` (with explicit activation triggers when in `backlog/`), `01-*.md`, `decisions.md`, `manual-actions.md`, `roadmap.md`, sync Dual-Storage, and run validator.
2. **Activate (`backlog/ -> pending/`)**: Once scale/business triggers are met and ratified, move `<plan-slug>/` from `backlog/` to `pending/`, update status in `README.md`/`roadmap.md`, and sync Dual-Storage.
3. **Execute & Checkpoint (`pending/`)**: Record ratified decisions in `decisions.md` before executing gated phases; update `roadmap.md` after every phase; whenever a manual action finishes, **mark it `- [x]` in `manual-actions.md`** (preserving the completed entry for traceability) and record its completion evidence in `roadmap.md` + `report.md`, then sync Dual-Storage.
4. **Finalize (`completed/`)**: Once 100% of `roadmap.md` is `[x]`, `decisions.md` has zero pending (`- [ ]`) decisions, `manual-actions.md` has zero unchecked pending actions (`0` `- [ ]`, with all completed steps marked `- [x]` or declaring `"Nenhuma acao manual pendente."`), and `report.md` is finalized, move `<plan-slug>/` to `completed/`, sync Dual-Storage, and validate with `--state completed`.
5. **Supersede (`superseded/`)**: Move obsolete plans (from `pending/`, `backlog/`, or `completed/`) to `superseded/` and record lineage.

Validate every mutation with:
```bash
node ./scripts/validate-plan.cjs "<target-repo>/.agents/plans/<state>/<plan-slug>" --state <state> --brain "<brain-dir>"
```
For full transition edge cases, read [references/lifecycle-state-machine.md](./references/lifecycle-state-machine.md).
