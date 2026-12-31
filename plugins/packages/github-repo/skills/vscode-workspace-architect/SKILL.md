---
name: vscode-workspace-architect
description: "Authors and synchronizes multi-root .code-workspace files with resource tuning, relative paths, and Mani parity."
---

# VS Code Multi-Root Workspace Architect (`vscode-workspace-architect`)

Governs creation, synchronization, and auditing of VS Code / Antigravity multi-root `.code-workspace` files across organizational meta-repositories (`org`, `ecosystem`, `user`) aligned with official VS Code Multi-Root Workspaces documentation.

## 1. Canonical 3-Workspace Catalog & Sync Trigger

Whenever a new sovereign repository is created, renamed, moved, or archived inside `org/`, `ecosystem/`, or `user/`, ALWAYS update every applicable `.code-workspace` file in the same change cycle:

1. **Unified Root Workspace** (`org/tupynambalucas-dev.code-workspace`): Mounts `.` (`org`), `.github`, `.github-private`, and Core (`platform`, `docs`, `agent-mesh`, `foundation`) as explicit roots while keeping `ecosystem/` and `user/` browsable under `org` (never exploding 14+ child repos into root folders).
2. **Ecosystem Focused Workspace** (`ecosystem/tupynambalucas-dev-ecosystem.code-workspace`): Optional focused window mounting `ecosystem`, `commercial/*`, `internal/*`, `oss/*`, and `clients/*` (also supports standalone `ecosystem` checkouts).
3. **User Focused Workspace** (`user/tupynambalucas-user.code-workspace`): Optional focused window mounting `user`, `profile`, and `academic-lab`.

> Never re-introduce a duplicate `tupynambalucas-dev-all.code-workspace` in `org/`.

## 2. Canonical Folder Naming & Ordering Invariants

- **Scoped & Unified Format**: Use `<repo-name> (<Role>)` without redundant tier prefixes.
- **Orchestrator Root First**: Entry 0 MUST be `path: "."` with role `(... Orchestrator)`.
- **Relative Paths Only**: Never commit absolute OS paths; always use forward-slash relative paths from the `.code-workspace` file location for Windows + WSL2 portability.

## 3. Resource Optimization, Deduplication & Cross-OS Settings Invariants

- **On-Demand Git & TypeScript Loading**:
  - `"git.autoRepositoryDetection": "openEditors"` (activates Git SCM for a repo only when a file in it is opened).
  - `"npm.autoDetect": "off"` and `"typescript.tsc.autoDetect": "off"`.
  - `"typescript.tsserver.useSyntaxServer": "auto"`, `"typescript.tsserver.maxTsServerMemory": 4096`, and `"typescript.tsserver.experimental.enableProjectDiagnostics": false`.
- **Explorer Visibility vs. Search Exclusion**:
  - In `org/tupynambalucas-dev.code-workspace`, keep `ecosystem/` and `user/` OUT of `files.exclude` (browsable on demand) and IN `search.exclude` (`"ecosystem/**": true`, `"user/**": true`) while excluding `"user/ssh": true` from Explorer.
  - In focused workspaces (`ecosystem`, `user`), exclude mounted child container directories (`"commercial": true`, `"internal": true`, `"clients": true` in `ecosystem`; `"profile": true`, `"academic-lab": true` in `user`) from `files.exclude` to prevent duplicate Explorer trees.
- **External Mirror & Build Artifact Exclusions**:
  - Always exclude `**/node_modules`, `**/.pnpm-store`, `**/.git`, `**/dist`, `**/.turbo`, `**/.next`, `**/.wrangler`, `**/.docusaurus`, and cloned external reference mirror trees (`external/microsoft/**`, `external/tools/**`) from both `search.exclude` and `files.watcherExclude`, keeping `external/*.{md,yaml,json}` searchable.
- **Remote-WSL & Cross-OS Tasks**:
  - Include `"ms-vscode-remote.remote-wsl"` in `extensions.recommendations`.
  - Preserve `"version": "2.0.0"` with `shell` or `process` tasks providing both `"windows"` and `"linux"` definitions where platform launchers differ (`wt.exe` vs `agy`), using `${workspaceFolder:<Root Name>}`.

## 4. Reference

- Load full schema, JSON template, and Mani parity checklist on demand from [references/workspace-schema-and-taxonomy.md](./references/workspace-schema-and-taxonomy.md).
