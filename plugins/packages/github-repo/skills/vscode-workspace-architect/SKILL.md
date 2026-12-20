---
name: vscode-workspace-architect
description: "Authors and synchronizes multi-root .code-workspace files with canonical tier prefixes, relative paths, and Mani parity."
---

# VS Code Multi-Root Workspace Architect (`vscode-workspace-architect`)

Governs creation, synchronization, and auditing of VS Code / Antigravity multi-root `.code-workspace` files across organizational meta-repositories (`org`, `ecosystem`, `user`) aligned with official VS Code Multi-Root Workspaces documentation.

## 1. Mandatory Sync Trigger

Whenever a new sovereign repository is created, renamed, moved, or archived inside `org/`, `ecosystem/`, or `user/`, ALWAYS update every applicable `.code-workspace` file in the same change cycle:

1. **Master Full Workspace** (`org/tupynambalucas-dev-all.code-workspace`): Every repository across `[GOV]`, `[CORE]`, `[ECO]`, and `[USER]`.
2. **Core-Only Workspace** (`org/tupynambalucas-dev.code-workspace`): Only `.github`, `.github-private`, and Core (`platform`, `docs`, `agent-mesh`, `foundation`).
3. **Ecosystem Workspace** (`ecosystem/tupynambalucas-dev-ecosystem.code-workspace`): All `commercial/*`, `internal/*`, `oss/*`, and `clients/*` repositories.
4. **User Workspace** (`user/tupynambalucas-user.code-workspace`): All personal namespace repositories (`profile`, `academic-lab`).

## 2. Canonical Folder Naming & Ordering Invariants

- **Master Full Workspace (`*-all.code-workspace`)**: Use tier prefixes `[GOV]`, `[CORE]`, `[ECO]`, `[USER]` with format `[TIER] <repo-name> (<Role>)`, e.g.:
  - `[GOV] .github (Org Governance)`
  - `[CORE] agent-mesh (Universal Agent Mesh)`
  - `[ECO] kaa-tupijara (B2B Client Monorepo)`
  - `[USER] profile (Developer Professional Profile)`
- **Scoped Workspaces** (`tupynambalucas-dev.code-workspace`, `*-ecosystem.code-workspace`, `*-user.code-workspace`): Omit the redundant tier prefix and use `<repo-name> (<Role>)`.
- **Orchestrator Root First**: Entry 0 MUST be `path: "."` with role `(... Orchestrator)`.
- **Relative Paths Only**: Never commit absolute OS paths; always use forward-slash relative paths from the `.code-workspace` file location.

## 3. Explorer Deduplication & Settings Invariants

- **`files.exclude` Deduplication**: In scoped orchestrators (`org` core-only, `ecosystem`, `user`), exclude mounted child container directories (e.g., `"commercial": true`, `"internal": true`, `"clients": true` in `ecosystem`) so folders are not shown twice in Explorer.
- **Git & Search Visibility**: Keep `"git.autoRepositoryDetection": true`, `"search.useIgnoreFiles": false`, and explicitly un-exclude `"**/.github": false` and `"**/.github-private": false` while excluding `node_modules`, `.pnpm-store`, `.git`, `dist`, `.turbo`, `.docusaurus`.
- **Workspace Tasks**: Preserve `version: "2.0.0"` with only `shell` or `process` tasks using explicitly scoped `${workspaceFolder:<Root Name>}` variables.

## 4. Reference

- Load full schema, JSON template, and Mani parity checklist on demand from [references/workspace-schema-and-taxonomy.md](./references/workspace-schema-and-taxonomy.md).
