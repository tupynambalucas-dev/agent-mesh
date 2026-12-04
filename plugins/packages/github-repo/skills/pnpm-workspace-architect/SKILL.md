---
name: pnpm-workspace-architect
description: "Designs pnpm-workspace.yaml, pnpm catalogs, Turborepo pipelines, and @<scope>/* package naming."
---

# pnpm Workspace & Turborepo Architect (`pnpm-workspace-architect`)

Governs monorepo workspace topology, shared pnpm catalogs, package naming conventions, and Turborepo task graphs.

## 1. Core Invariants
1. **Zero Raw Dependency Versions**: Workspace packages MUST consume shared dependencies via `catalog:` or `catalog:<name>` defined in `pnpm-workspace.yaml`.
2. **Deterministic DDD Package Naming**: Derive `package.json` `"name"` from organizational scope + Bounded Context + role (never vendor/provider names like `discord` or `whatsapp` — external providers belong in internal Adapters/ACLs):
   - Root: `@<scope>/<repo-slug>`
   - Plugins: `@<scope>/plugin-<slug>`
   - MCP Servers: `@<scope>/mcp-<slug>`
   - Bounded Context Shared Kernel (zero I/O, Core First Design): `@<scope>/<context>-core`
   - Bounded Context Deployables/Packages (by Business Capability): `@<scope>/<context>-<capability>` (e.g., `@tupynambalucas-dev/communications-notifications`, `@tupynambalucas-dev/identity-portal-api`)
   - DNS-Constrained Cloud Runtimes (Cloudflare Workers/Pages): Dual-map `@<scope>/<context>-<capability>` to DNS-safe kebab-case `<brand>-<context>-<capability>` (`[a-z0-9-]`, `<= 63` chars, target `<= 45` chars, no `@`/`/`/`_`).
3. **Turborepo Pipeline**: Declare explicit `dependsOn`, `inputs`, and `outputs` in `turbo.json` (`build`, `typecheck`, `lint`, `test`).
4. **3-Layer Bounded Contexts**: Cap `AGENTS.md` routers at Layer 1 (Root), Layer 2 (Subsystem), and Layer 3 (Package); decompose Layer-3 workspaces by Business Capability (Khononov/Vernon) rather than third-party channel provider.

## 2. Verification
- Run `pnpm install --frozen-lockfile` and `pnpm turbo run typecheck build` to confirm workspace graph integrity.
