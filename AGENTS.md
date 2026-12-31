# Agent Mesh Bounded-Context Monorepo Agent Context Router

Layer-1 root context router for `tupynambalucas-dev/agent-mesh`, hosting in-house MCP servers and core libraries (`mcp/`), multi-harness domain plugins (`plugins/`), release/build scripts (`scripts/`), and Diataxis documentation (`references/`). When operating inside the `org` umbrella workspace, also inherit root organizational policies from [`../AGENTS.md`](../AGENTS.md).

## Verification Commands (Commands-First)

```bash
# Audit token budgets, validate all plugins (strict), build MCPs, and typecheck
pnpm plugins:audit-tokens
pnpm plugins:validate
pnpm mcp:build
pnpm typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Repository Slug**: `tupynambalucas-dev/agent-mesh` (public umbrella package `@tupynambalucas-dev/agent-mesh`).
- **Workspace Orchestrator**: [`package.json`](./package.json), [`pnpm-workspace.yaml`](./pnpm-workspace.yaml), and [`turbo.json`](./turbo.json).
- **Catalog Dependencies**: Consume dependencies strictly via pnpm catalogs (`catalog:`, `catalog:shared`, `catalog:mcp-stack`) in [`pnpm-workspace.yaml`](./pnpm-workspace.yaml).
- **Subsystem Partitioning**: `mcp/` isolates executable servers (`servers/*`) and non-executable shared cores (`core/*`); `plugins/` houses 23 multi-harness domain plugins; `scripts/` owns build/audit/release automation; `references/` owns Diataxis documentation.

## Bounded Context Navigation

| Layer | Structural Unit | Context Router | Documentation | Responsibility |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Monorepo Root (`.`)** | [`AGENTS.md`](./AGENTS.md) | [`README.md`](./README.md) | Umbrella package (`@tupynambalucas-dev/agent-mesh`), catalogs, and Turbo pipelines. |
| **2** | **MCP Subsystem (`mcp/`)** | [`mcp/AGENTS.md`](./mcp/AGENTS.md) | [`mcp/README.md`](./mcp/README.md) | Self-contained dual-transport MCP servers (`servers/*`) and shared cores (`core/*`). |
| **2** | **Domain Plugins (`plugins/`)** | [`plugins/AGENTS.md`](./plugins/AGENTS.md) | [`plugins/README.md`](./plugins/README.md) | 23 multi-harness domain plugins, atomic skills, conditional rules, custom agents, and launchers. |
| **2** | **Orchestration Scripts (`scripts/`)** | [`scripts/AGENTS.md`](./scripts/AGENTS.md) | [`scripts/README.md`](./scripts/README.md) | Token audit, multi-harness plugin compiler, pack installer, and root publisher. |
| **2** | **Documentation Hub (`references/`)** | [`references/AGENTS.md`](./references/AGENTS.md) | [`references/README.md`](./references/README.md) | Diataxis documentation (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`). |

## Operational & Security Guardrails

- **Committed MCP Bundle Invariant**: Whenever source files under `mcp/servers/*/src` or `mcp/core/*/src` change, run `pnpm mcp:build` and commit updated `mcp/servers/*/dist/*.cjs` bundles.
- **3-Layer Ceiling**: Intermediate grouping folders (`mcp/servers/`, `mcp/core/`, `plugins/packages/`) and Layer-4+ leaf folders MUST NOT declare `AGENTS.md` (sole exception: `plugins/packages/atelier/rules/AGENTS.md` global always-on rules).
- **Token Budget**: `pnpm plugins:audit-tokens` MUST pass with `<= 3,500` always-on tokens and `0` warnings.
- **Secret Hygiene**: Never commit `.env*`, `.dev.vars`, or `.pem` keys; resolve credentials via Infisical Cloud or local `.env` templates.

## Architectural Plans & Dual-Storage Matrix

- Plans reside under `.agents/plans/{pending,backlog,completed,superseded}/<slug>/` in `pt-BR` and stay mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Atelier**: `plan-architect`, `router-architect`, `skill-architect`, `rule-architect`, `hook-architect`, `plugin-architect`.
- **GitHub Repo**: `readme-architect`, `readme-auditor`, `pnpm-workspace-architect`, `github-repo-architect`, `mani-operator`.
- **Profile**: `developer-profile-architect`, `developer-advancement-strategist`, `linkedin-profile-architect`, `linkedin-job-operator`, `linkedin-job-researcher`, `linkedin-outreach-operator`.
