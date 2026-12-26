# In-House Model Context Protocol Subsystem (`mcp/`)

This directory houses the sovereign in-house Model Context Protocol (MCP) servers (`mcp/servers/*`) and shared protocol libraries (`mcp/core/*`) authored for the `tupynambalucas-dev` organization.

---

## 1. Overview

The `mcp/` subsystem enforces **Subsystem-Internal Partitioning** and **Self-Contained Sovereign Packaging**:
- **Deployable MCP Servers (`mcp/servers/*`)**: Independent, versioned TypeScript packages bundled via `tsup` (`noExternal`) into standalone CommonJS executables implementing a **Dual-Transport Architecture**:
  1. **Streamable HTTP Transport (`src/index.ts` -> `dist/index.cjs`)**: Fastify HTTP server listening on `:8080` (or `PORT` environment variable) serving `/mcp` endpoints for Kubernetes cluster deployments.
  2. **Stdio Transport (`src/bin.ts` -> `dist/bin.cjs`)**: Self-contained CLI runner inlining `@modelcontextprotocol/sdk` and runtime dependencies, connecting via standard input/output with diagnostic logging routed to `stderr`.
  3. **Sovereign Launcher (`scripts/launcher.cjs` & `mcp.json`)**: Co-located launcher script exposed as the package `bin` (`mcp-<name>`) that loads `.env` in cascade, supports cluster gateway failover (`MESH_PROFILE=cluster`), and spawns `dist/bin.cjs` with zero external dependencies.
- **Shared Core Libraries (`mcp/core/*`)**: Non-executable TypeScript libraries shared across multiple domain-scoped MCP servers via `workspace:*` and bundled directly into downstream server executables at build time.

---

## 2. Deployable Server Matrix (`mcp/servers/*`)

| Server Directory | NPM Package Name | Sovereign Launcher & Bundles | Default HTTP Port | Status & Role | Primary Capabilities |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [servers/appsheet/](./servers/appsheet/README.md) | `@tupynambalucas-dev/mcp-appsheet` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Relational schema modeling and REST API v2 CRUD automation. |
| [servers/communications/](./servers/communications/README.md) | `@tupynambalucas-dev/mcp-communications` | `dist/bin.cjs` | *(stdio)* | Production Active | Stateless Edge Notifications Worker (`notify.tupynambalucas.dev`) health and Zero-Leakage alert dispatch. |
| [servers/discord/](./servers/discord/README.md) | `@tupynambalucas-dev/mcp-discord` | `dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Sovereign stateless Discord REST API v10 control plane with modular toolsets and RBAC safety gates. |
| [servers/firecrawl/](./servers/firecrawl/README.md) | `@tupynambalucas-dev/mcp-firecrawl` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Deep web scraping, crawling, site mapping, and markdown extraction. |
| [servers/github-delivery/](./servers/github-delivery/README.md) | `@tupynambalucas-dev/mcp-github-delivery` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Tier 2/3 developer Git workflows, branches, pull requests, quality gates, and Actions/releases diagnostics. |
| [servers/github-governance/](./servers/github-governance/README.md) | `@tupynambalucas-dev/mcp-github-governance` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Tier 1 GitHub App authenticated organization RBAC, teams, rulesets, GitHub Apps, and security auditing. |
| [servers/gwork/](./servers/gwork/README.md) | `@tupynambalucas-dev/mcp-gwork` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Drive folder taxonomy, Sheets synthesis, and Docs publishing. |
| [servers/infisical/](./servers/infisical/README.md) | `@tupynambalucas-dev/mcp-infisical` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Universal Auth machine tokens, secret CRUD, and vault management. |
| [servers/linkedin/](./servers/linkedin/README.md) | `@tupynambalucas-dev/mcp-linkedin` | `scripts/launcher.cjs`<br>`dist/bin.cjs` | `:8080` | Production Active | LinkedIn Voyager profile intelligence, Guest Jobs discovery, and candidate resume catalog management. |
| [servers/memory/](./servers/memory/README.md) | `@tupynambalucas-dev/mcp-memory` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Semantic RAG vector store, episodic memory, and chat history. |
| [servers/meta/](./servers/meta/README.md) | `@tupynambalucas-dev/mcp-meta` | `dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active | Sovereign stateless Meta Graph API v21+ control plane for WhatsApp Business, Instagram, and App diagnostics. |
| [servers/playwright/](./servers/playwright/README.md) | `@tupynambalucas-dev/mcp-playwright` | `scripts/launcher.cjs`<br>`dist/bin.cjs` / `dist/index.cjs` | `:8080` | Production Active (Sovereign + Fallback) | Executes local `dist/bin.cjs` when `playwright` is installed; falls back to `@playwright/mcp@0.0.84` when unbundled in external consumers. |

---

## 3. Shared Core Libraries Matrix (`mcp/core/*`)

| Core Directory | NPM Package Name | Entrypoint | Consumed & Bundled By | Primary Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| [core/communications/](./core/communications/README.md) | `@tupynambalucas-dev/mcp-core-communications` | `dist/index.js` | `mcp-communications`, `mcp-discord`, `mcp-meta` | Shared Kernel: 429 backoff REST client, secret redaction, Zero-Emoji, `dryRun`, and Zod schemas. |
| [core/github/](./core/github/README.md) | `@tupynambalucas-dev/mcp-core-github` | `dist/index.js` | `mcp-github-governance`, `mcp-github-delivery` | Three-Tier GitHub App authentication, Octokit client factory, and shared Zod schemas. |

---

## 4. Build & Development Pipeline

Pipelines are orchestrated through Turborepo using pnpm catalogs and `tsup`. Because `mcp/servers/*/dist/` is tracked in Git (`!mcp/servers/*/dist/`) for zero-token Git package consumption, always commit rebuilt bundles after source changes:

```bash
# Build all MCP packages (core tsc + servers tsup bundles) topologically
pnpm mcp:build

# Typecheck all MCP packages
pnpm mcp:typecheck

# Clean all build outputs
pnpm mcp:clean
```

### Individual Target Builds

```bash
pnpm mcp:core-github:build
pnpm mcp:appsheet:build
pnpm mcp:firecrawl:build
pnpm mcp:github-delivery:build
pnpm mcp:github-governance:build
pnpm mcp:gwork:build
pnpm mcp:infisical:build
pnpm mcp:linkedin:build
pnpm mcp:memory:build
pnpm mcp:playwright:build
```
