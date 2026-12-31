# VS Code Multi-Root `.code-workspace` Schema & Taxonomy Reference

Grounded in official VS Code Multi-Root Workspaces documentation (`https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces`).

## 1. File Naming Convention (3-Workspace Catalog)

| Meta-Repo | File Name | Scope |
| :--- | :--- | :--- |
| `org/` | `tupynambalucas-dev.code-workspace` | Unified workstation: Core roots (`.`, `.github*`, `platform`, `docs`, `agent-mesh`, `foundation`) + on-demand browsing of `ecosystem/` and `user/` |
| `ecosystem/` | `tupynambalucas-dev-ecosystem.code-workspace` | Optional focused portfolio window (`commercial/*`, `internal/*`, `oss/*`, `clients/*`) and standalone `ecosystem` checkouts |
| `user/` | `tupynambalucas-user.code-workspace` | Optional focused personal developer window (`profile`, `academic-lab`) |

## 2. Folder Naming Taxonomy

| Tier | Format | Canonical Roles |
| :--- | :--- | :--- |
| Orchestrator | `<meta> (<Title> Orchestrator)` | `Master Organization Orchestrator`, `Ecosystem Orchestrator`, `Professional Workspace Orchestrator` |
| Governance | `<repo> (<Role>)` | `Org Governance`, `Private Governance & Member Profile` |
| Core | `<repo> (<Role>)` | `Core Monorepo`, `Documentation Hub`, `Universal Agent Mesh`, `Foundation Engineering & Identities` |
| Ecosystem | `<repo> (<Role>)` | `Commercial SaaS Monorepo`, `Proprietary Enterprise Monorepo`, `Open Source Monorepo`, `B2B Client Monorepo` |
| User | `<repo> (<Role>)` | `Developer Professional Profile`, `Developer Research Monorepo` |

## 3. Official VS Code Multi-Root Schema & Resource Optimization Rules

1. **`folders`**: Ordered array of `{ "name": string, "path": string }`. Always use relative forward-slash paths so the file works identically on Windows and WSL2 Remote-WSL. Keep the root folder list concise (do not explode 14+ child repos in `org/`).
2. **`settings` (Resource Tuning)**:
   - `"git.autoRepositoryDetection": "openEditors"` prevents periodic `git status` polling across closed repos.
   - `"npm.autoDetect": "off"` and `"typescript.tsc.autoDetect": "off"` prevent full-tree task scanning at startup.
   - `"typescript.tsserver.useSyntaxServer": "auto"`, `"typescript.tsserver.maxTsServerMemory": 4096`, and `"typescript.tsserver.experimental.enableProjectDiagnostics": false` keep TypeScript responsive when inspecting multiple monorepos on demand.
3. **`files.exclude` vs. `search.exclude`**:
   - In `org/`, keep `ecosystem/` and `user/` visible in Explorer (NOT in `files.exclude`) and filter them in `search.exclude` (`"ecosystem/**": true`, `"user/**": true`) so `Ctrl+P` and `Ctrl+Shift+F` stay fast and Core-focused.
   - In focused workspaces (`ecosystem/`, `user/`), exclude mounted parent container directories (`commercial`, `internal`, `clients`, `profile`, `academic-lab`) in `files.exclude` to avoid duplicate trees.
4. **`files.watcherExclude`**: Always exclude `**/.git/objects/**`, `**/.git/subtree-cache/**`, `**/node_modules/**`, `**/.pnpm-store/**`, `**/dist/**`, `**/.turbo/**`, `**/.next/**`, `**/.wrangler/**`, `**/.docusaurus/**`, and upstream mirrors (`**/upstream/tools/**`, `**/upstream/wsl/**`, `**/upstream/terminal/**`).
5. **`extensions.recommendations`**: Always include `"ms-vscode-remote.remote-wsl"` alongside core linters/formatters.
6. **`tasks`**: Only `"type": "shell"` and `"type": "process"` tasks are valid inside `.code-workspace` (`"version": "2.0.0"`). Provide `"windows"` and `"linux"` overrides for cross-OS CLI launchers and scope variables with `${workspaceFolder:<exact folder name>}`.

## 4. Parity Audit Checklist (When Adding a New Repository)

1. Verify the repository directory exists with a sovereign `.git` folder (never a `160000` Git submodule).
2. If it is a Core repository, add the folder entry to `org/tupynambalucas-dev.code-workspace`.
3. If it is an Ecosystem or User repository, add the folder entry to its focused workspace (`ecosystem/tupynambalucas-dev-ecosystem.code-workspace` or `user/tupynambalucas-user.code-workspace`) — it automatically becomes browsable under `org/tupynambalucas-dev.code-workspace`.
4. Ensure `files.exclude` in the focused workspace excludes any newly introduced parent bucket folder (e.g., `"oss": true`).
5. Validate strict JSON syntax (`node -e "JSON.parse(require('fs').readFileSync('<file>', 'utf8'))"`) before committing.
6. Keep `mani.yaml` synchronized and verify with `mani run audit-mani`.
