---
name: pnpm-workspace-architect
description: "Designs pnpm-workspace.yaml, pnpm catalogs, Turborepo pipelines, and @<scope>/* package naming."
---

# pnpm Workspace & Turborepo Architect (`pnpm-workspace-architect`)

Governs monorepo workspace topology, shared pnpm catalogs, package naming conventions, and Turborepo task graphs.

## 1. Core Invariants
1. **Zero Raw Dependency Versions**: Workspace packages MUST consume shared dependencies via `catalog:` or `catalog:<name>` defined in `pnpm-workspace.yaml`.
2. **Deterministic Package Naming**: Derive `package.json` `"name"` from scope + role:
   - Root: `@<scope>/<repo-slug>`
   - Plugins: `@<scope>/plugin-<slug>`
   - MCP Servers: `@<scope>/mcp-<slug>`
   - Bounded Context Packages: `@<scope>/<context>-<slug>`
3. **Turborepo Pipeline**: Declare explicit `dependsOn`, `inputs`, and `outputs` in `turbo.json` (`build`, `typecheck`, `lint`, `test`).
4. **3-Layer Bounded Contexts**: Cap `AGENTS.md` routers at Layer 1 (Root), Layer 2 (Subsystem), and Layer 3 (Package).

## 2. Verification
- Run `pnpm install --frozen-lockfile` and `pnpm turbo run typecheck build` to confirm workspace graph integrity.
