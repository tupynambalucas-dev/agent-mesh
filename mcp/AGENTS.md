<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the mcp bounded context of agent-mesh. If you have not read "../AGENTS.md" in this session, read it first before proceeding.
  </system-instruction>
</context-hierarchy>

# MCP Subsystem Agent Context

This document defines the bounded context router for all in-house Model Context Protocol servers in `mcp/servers/*` and shared core libraries in `mcp/core/*`.

## Verification Commands (Commands-First)

```bash
pnpm mcp:build
pnpm typecheck
pnpm test
```

## 1. Deployable MCP Servers (`servers/*`)

| Server Directory | NPM Package | AGENTS Router | Documentation | Lifecycle Role & Status |
| :--- | :--- | :--- | :--- | :--- |
| [servers/appsheet/](./servers/appsheet/) | `@tupynambalucas-dev/mcp-appsheet` | [AGENTS.md](./servers/appsheet/AGENTS.md) | [README.md](./servers/appsheet/README.md) | Active: Relational schema modeling and REST API v2 CRUD automation (`dist/bin.cjs` + `scripts/launcher.cjs`). |
| [servers/communications/](./servers/communications/) | `@tupynambalucas-dev/mcp-communications` | [AGENTS.md](./servers/communications/AGENTS.md) | [README.md](./servers/communications/README.md) | Active: Stateless Edge Notifications Worker (`notify.tupynambalucas.dev`) health and Zero-Leakage alert dispatch (`dist/bin.cjs`). |
| [servers/discord/](./servers/discord/) | `@tupynambalucas-dev/mcp-discord` | [AGENTS.md](./servers/discord/AGENTS.md) | [README.md](./servers/discord/README.md) | Active: Sovereign stateless Discord REST API v10 control plane with modular toolsets, RBAC self-lockout prevention, `dryRun` gates, and 3 MCP resources (`dist/bin.cjs` + `dist/index.cjs`). |
| [servers/meta/](./servers/meta/) | `@tupynambalucas-dev/mcp-meta` | [AGENTS.md](./servers/meta/AGENTS.md) | [README.md](./servers/meta/README.md) | Active: Sovereign stateless Meta Graph API v21+ control plane for WhatsApp Business Cloud API, Instagram publishing, and App diagnostics (`dist/bin.cjs` + `dist/index.cjs`). |
| [servers/firecrawl/](./servers/firecrawl/) | `@tupynambalucas-dev/mcp-firecrawl` | [AGENTS.md](./servers/firecrawl/AGENTS.md) | [README.md](./servers/firecrawl/README.md) | Active: Deep web scraping, crawling, site mapping, and markdown extraction (`dist/bin.cjs` + `scripts/launcher.cjs`). |
| [servers/github-delivery/](./servers/github-delivery/) | `@tupynambalucas-dev/mcp-github-delivery` | [AGENTS.md](./servers/github-delivery/AGENTS.md) | [README.md](./servers/github-delivery/README.md) | Active: Tier 2/3 developer Git workflows, branches, PRs, quality gates, and Actions/releases diagnostics (`dist/bin.cjs` + `scripts/launcher.cjs`). |
| [servers/github-governance/](./servers/github-governance/) | `@tupynambalucas-dev/mcp-github-governance` | [AGENTS.md](./servers/github-governance/AGENTS.md) | [README.md](./servers/github-governance/README.md) | Active: Tier 1 GitHub App authenticated organization RBAC, teams, rulesets, GitHub Apps, and security auditing (`dist/bin.cjs` + `scripts/launcher.cjs`). |
| [servers/gwork/](./servers/gwork/) | `@tupynambalucas-dev/mcp-gwork` | [AGENTS.md](./servers/gwork/AGENTS.md) | [README.md](./servers/gwork/README.md) | Active: Drive folder taxonomy, Sheets synthesis, and Docs publishing (`dist/bin.cjs` + `scripts/launcher.cjs`). |
| [servers/infisical/](./servers/infisical/) | `@tupynambalucas-dev/mcp-infisical` | [AGENTS.md](./servers/infisical/AGENTS.md) | [README.md](./servers/infisical/README.md) | Active: Universal Auth machine tokens, secret CRUD, and vault management (`dist/bin.cjs` + `scripts/launcher.cjs`). |
| [servers/memory/](./servers/memory/) | `@tupynambalucas-dev/mcp-memory` | [AGENTS.md](./servers/memory/AGENTS.md) | [README.md](./servers/memory/README.md) | Active: Semantic RAG vector store, episodic memory, and chat history (`dist/bin.cjs` + `scripts/launcher.cjs`). |
| [servers/playwright/](./servers/playwright/) | `@tupynambalucas-dev/mcp-playwright` | [AGENTS.md](./servers/playwright/AGENTS.md) | [README.md](./servers/playwright/README.md) | Active Sovereign Engine: Executes bundled `dist/bin.cjs` when local `playwright` is resolvable, with resilient fallback to `@playwright/mcp@0.0.84` in unbundled consumers. |
| [servers/linkedin/](./servers/linkedin/) | `@tupynambalucas-dev/mcp-linkedin` | [AGENTS.md](./servers/linkedin/AGENTS.md) | [README.md](./servers/linkedin/README.md) | Active: LinkedIn profile intelligence, ATS keyword extraction, multi-vector job discovery, and Easy Apply automation (`dist/bin.cjs` + `scripts/launcher.cjs`). |

## 2. Shared Core Libraries (`core/*`)

| Core Directory | NPM Package | AGENTS Router | Documentation | Lifecycle Role & Status |
| :--- | :--- | :--- | :--- | :--- |
| [core/communications/](./core/communications/) | `@tupynambalucas-dev/mcp-core-communications` | [AGENTS.md](./core/communications/AGENTS.md) | [README.md](./core/communications/README.md) | Active Library: Shared Kernel for Communications MCP servers (429 backoff REST client, secret redaction, Zero-Emoji, `dryRun`, and Zod schemas). |
| [core/github/](./core/github/) | `@tupynambalucas-dev/mcp-core-github` | [AGENTS.md](./core/github/AGENTS.md) | [README.md](./core/github/README.md) | Active Library: Shared Three-Tier GitHub App authentication, Octokit client factory, and Zod schemas (`dist/index.js`, inlined into server bundles). |

## Architecture & Conventions

1. **Subsystem-Internal Partitioning & Self-Contained Bundling**:
   - `mcp/servers/*`: Executable server daemons bundled via `tsup` (`tsup.config.ts` with `noExternal`) into standalone CommonJS binaries `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP on `:8080`), accompanied by a sovereign `scripts/launcher.cjs` and `mcp.json`.
   - `mcp/core/*`: Non-executable shared libraries consumed via `workspace:*`, compiled with `tsc` (`dist/index.js`), and inlined into downstream server bundles during `tsup` builds.
   - Intermediate grouping directories (`servers/`, `core/`) MUST NOT contain `AGENTS.md` or `README.md` files to preserve the 3-Layer Bounded Context Ceiling.
2. **Catalog Consumption**:
   - Packages MUST use `catalog:mcp-stack` for `@modelcontextprotocol/sdk`, `fastify`, `@octokit/*`, `googleapis`, `firecrawl`, `playwright`, and `ws`.
   - Packages MUST use `catalog:shared` for `zod` and `dotenv`.
   - Packages MUST use `catalog:` for build and dev tooling (`@types/node`, `typescript`, `tsup`, `tsx`, `rimraf`).
3. **Build Pipeline & Committed Bundles**:
   - Build all MCP servers and core libraries via Turborepo: `pnpm mcp:build`.
   - Build individual MCP target: `pnpm mcp:<target>:build` (e.g. `pnpm mcp:github-org:build`, `pnpm mcp:github-flow:build`, `pnpm mcp:core-github:build`).
   - All `mcp/servers/*/dist/` directories are tracked in Git (`!mcp/servers/*/dist/`) so external consumers using `github:tupynambalucas-dev/agent-mesh` can run MCP servers without building or installing SDK dependencies.

## Operational Guardrails

- MUST NOT print debug logs to `stdout` in stdio mode; use `stderr` for all diagnostic logging.
- MUST run `pnpm mcp:build` and commit updated `dist/*.cjs` files whenever modifying source code in `mcp/servers/*` or `mcp/core/*`.
- MUST handle missing credentials gracefully with descriptive errors instead of process crashes.
- MUST enforce strict input validation via Zod schemas on all tool arguments.
- MUST maintain zero-hardcoded-path discipline across all tools and transports.
