# VS Code Multi-Root `.code-workspace` Schema & Taxonomy Reference

Grounded in official VS Code Multi-Root Workspaces documentation (`https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces`).

## 1. File Naming Convention

| Meta-Repo | File Name | Scope |
| :--- | :--- | :--- |
| `org/` | `tupynambalucas-dev-all.code-workspace` | Full workstation: `[GOV]`, `[CORE]`, `[ECO]` (commercial, internal, oss, clients), `[USER]` |
| `org/` | `tupynambalucas-dev.code-workspace` | Core organization only (`.github*`, `platform`, `docs`, `agent-mesh`, `foundation`) |
| `ecosystem/` | `tupynambalucas-dev-ecosystem.code-workspace` | Product portfolio (`commercial/*`, `internal/*`, `oss/*`, `clients/*`) |
| `user/` | `tupynambalucas-user.code-workspace` | Personal developer namespace (`profile`, `academic-lab`) |

## 2. Folder Naming Taxonomy

| Tier | Master Prefix (`*-all`) | Scoped Format | Canonical Roles |
| :--- | :--- | :--- | :--- |
| Orchestrator | *(none)* | `<meta> (<Title> Orchestrator)` | `Master Organization Orchestrator`, `Ecosystem Orchestrator`, `Professional Workspace Orchestrator` |
| Governance | `[GOV]` | `<repo> (<Role>)` | `Org Governance`, `Private Governance & Member Profile` |
| Core | `[CORE]` | `<repo> (<Role>)` | `Core Monorepo`, `Documentation Hub`, `Universal Agent Mesh`, `Foundation Engineering & Identities` |
| Ecosystem | `[ECO]` | `<repo> (<Role>)` | `Product Portfolio Orchestrator`, `Commercial SaaS Monorepo`, `Proprietary Enterprise Monorepo`, `Open Source Monorepo`, `B2B Client Monorepo` |
| User | `[USER]` | `<repo> (<Role>)` | `Developer Professional Profile`, `Developer Research Monorepo` |

## 3. Official VS Code Multi-Root Schema Rules

1. **`folders`**: Ordered array of `{ "name": string, "path": string }`. Always use relative forward-slash paths so the file is portable across machines and OSes.
2. **`settings`**: Global workspace settings apply across all folders (folder `.vscode/settings.json` only applies resource-scoped settings; window-scoped settings belong here).
3. **`files.exclude`**: Exclude parent container directories (`ecosystem`, `user`, `commercial`, `internal`, `oss`, `clients`) in scoped workspaces when their children are mounted as top-level roots, avoiding duplicate Explorer trees.
4. **`files.watcherExclude`**: Always exclude `**/.git/objects/**`, `**/.git/subtree-cache/**`, `**/node_modules/**`, `**/.pnpm-store/**`, and `**/dist/**` to protect file-watcher handles.
5. **`extensions.recommendations`**: Maintain shared `{publisher}.{extension}` IDs at workspace level.
6. **`tasks`**: Only `"type": "shell"` and `"type": "process"` tasks are valid inside `.code-workspace` (`"version": "2.0.0"`). Scope variables explicitly with `${workspaceFolder:<exact folder name>}`.

## 4. Parity Audit Checklist (When Adding a New Repository)

1. Verify the repository directory exists with a sovereign `.git` folder (never a Git submodule).
2. Add the folder entry to `org/tupynambalucas-dev-all.code-workspace` in the proper tier block.
3. Add the folder entry to the scoped workspace (`tupynambalucas-dev.code-workspace`, `ecosystem/tupynambalucas-dev-ecosystem.code-workspace`, or `user/tupynambalucas-user.code-workspace`).
4. Ensure `files.exclude` in the scoped workspace excludes the parent bucket folder (e.g., `"clients": true` in `ecosystem`) if it is newly introduced.
5. Validate JSON syntax (`node -e "JSON.parse(require('fs').readFileSync('<file>', 'utf8'))"`) before committing.
6. Keep `mani.yaml` synchronized once the repository has a remote GitHub URL.
