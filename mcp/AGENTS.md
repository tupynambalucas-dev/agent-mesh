<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# MCP Subsystem Agent Context Router

Layer-2 context router for all in-house Model Context Protocol servers (`mcp/servers/*`) and shared core libraries (`mcp/core/*`) in `agent-mesh`.

## Verification Commands (Commands-First)

```bash
pnpm mcp:build
pnpm mcp:typecheck
pnpm --filter @tupynambalucas-dev/mcp-core-communications test
```

## Architectural Boundaries & Ubiquitous Language

- **Subsystem-Internal Partitioning**: `mcp/servers/*` hosts executable MCP servers bundled via `tsup` (`noExternal`) into standalone CommonJS binaries (`dist/bin.cjs` Stdio and `dist/index.cjs` Fastify Streamable HTTP on `:8080`); `mcp/core/*` hosts non-executable shared libraries (`tsc` -> `dist/index.js`) consumed via `workspace:*` and inlined into server bundles.
- **Dependency Direction**: `mcp/servers/*` -> `mcp/core/*`; core libraries MUST NOT import from servers or declare executable transports.
- **Catalog Consumption**: Consume `@modelcontextprotocol/sdk`, `fastify`, `@octokit/*`, `googleapis`, `firecrawl`, `playwright`, and `ws` via `catalog:mcp-stack`; `zod` and `dotenv` via `catalog:shared`; build tools via `catalog:`.
- **3-Layer Ceiling**: Intermediate grouping directories (`servers/`, `core/`) MUST NOT contain `AGENTS.md` or `README.md`.

## Bounded Context Navigation

| Layer | Structural Unit | Context Router | Documentation | Responsibility |
| :---: | :--- | :--- | :--- | :--- |
| **3** | **Core: Communications** (`@tupynambalucas-dev/mcp-core-communications`) | [`core/communications/AGENTS.md`](./core/communications/AGENTS.md) | [`core/communications/README.md`](./core/communications/README.md) | Shared Kernel: 429 backoff REST client, secret redaction, Zero-Emoji, `dryRun`, and Zod schemas. |
| **3** | **Core: GitHub** (`@tupynambalucas-dev/mcp-core-github`) | [`core/github/AGENTS.md`](./core/github/AGENTS.md) | [`core/github/README.md`](./core/github/README.md) | Shared Three-Tier GitHub App auth, Octokit client factory, and common Zod schemas. |
| **3** | **Server: AppSheet** (`@tupynambalucas-dev/mcp-appsheet`) | [`servers/appsheet/AGENTS.md`](./servers/appsheet/AGENTS.md) | [`servers/appsheet/README.md`](./servers/appsheet/README.md) | AppSheet REST API v2 CRUD, relational queries, and workflow action triggers. |
| **3** | **Server: Communications** (`@tupynambalucas-dev/mcp-communications`) | [`servers/communications/AGENTS.md`](./servers/communications/AGENTS.md) | [`servers/communications/README.md`](./servers/communications/README.md) | Stateless Edge Notifications Worker (`notify.tupynambalucas.dev`) health and alert dispatch. |
| **3** | **Server: Discord** (`@tupynambalucas-dev/mcp-discord`) | [`servers/discord/AGENTS.md`](./servers/discord/AGENTS.md) | [`servers/discord/README.md`](./servers/discord/README.md) | Sovereign stateless Discord REST API v10 control plane with modular toolsets and safety gates. |
| **3** | **Server: Firecrawl** (`@tupynambalucas-dev/mcp-firecrawl`) | [`servers/firecrawl/AGENTS.md`](./servers/firecrawl/AGENTS.md) | [`servers/firecrawl/README.md`](./servers/firecrawl/README.md) | Deep web scraping, crawling, site mapping, and structured markdown extraction. |
| **3** | **Server: GitHub Delivery** (`@tupynambalucas-dev/mcp-github-delivery`) | [`servers/github-delivery/AGENTS.md`](./servers/github-delivery/AGENTS.md) | [`servers/github-delivery/README.md`](./servers/github-delivery/README.md) | Tier 2/3 developer Git workflows, PRs, quality gates, Actions diagnostics, and releases. |
| **3** | **Server: GitHub Governance** (`@tupynambalucas-dev/mcp-github-governance`) | [`servers/github-governance/AGENTS.md`](./servers/github-governance/AGENTS.md) | [`servers/github-governance/README.md`](./servers/github-governance/README.md) | Tier 1 GitHub App org RBAC, teams, rulesets, GitHub Apps, and security auditing. |
| **3** | **Server: Google Workspace** (`@tupynambalucas-dev/mcp-gwork`) | [`servers/gwork/AGENTS.md`](./servers/gwork/AGENTS.md) | [`servers/gwork/README.md`](./servers/gwork/README.md) | Drive folder taxonomy, 1NF Sheets synthesis, and Google Docs publishing. |
| **3** | **Server: Infisical** (`@tupynambalucas-dev/mcp-infisical`) | [`servers/infisical/AGENTS.md`](./servers/infisical/AGENTS.md) | [`servers/infisical/README.md`](./servers/infisical/README.md) | Universal Auth machine tokens, project lifecycle, and secret CRUD operations. |
| **3** | **Server: LinkedIn** (`@tupynambalucas-dev/mcp-linkedin`) | [`servers/linkedin/AGENTS.md`](./servers/linkedin/AGENTS.md) | [`servers/linkedin/README.md`](./servers/linkedin/README.md) | HTTP-first Voyager profile extraction, Guest Jobs discovery, and resume catalog management. |
| **3** | **Server: Memory** (`@tupynambalucas-dev/mcp-memory`) | [`servers/memory/AGENTS.md`](./servers/memory/AGENTS.md) | [`servers/memory/README.md`](./servers/memory/README.md) | Semantic RAG vector store, episodic chat history, and knowledge graph traversal. |
| **3** | **Server: Meta** (`@tupynambalucas-dev/mcp-meta`) | [`servers/meta/AGENTS.md`](./servers/meta/AGENTS.md) | [`servers/meta/README.md`](./servers/meta/README.md) | Sovereign stateless Meta Graph API v21+ control plane for WhatsApp, Instagram, and App diagnostics. |
| **3** | **Server: Playwright** (`@tupynambalucas-dev/mcp-playwright`) | [`servers/playwright/AGENTS.md`](./servers/playwright/AGENTS.md) | [`servers/playwright/README.md`](./servers/playwright/README.md) | Sovereign multi-mode browser engine with automatic `@playwright/mcp@0.0.84` fallback. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: NEVER print diagnostic logs to `stdout` in stdio mode; route all logs to `stderr`.
- **Committed Bundles**: Always run `pnpm mcp:build` and commit updated `mcp/servers/*/dist/*.cjs` files after source changes in `mcp/servers/*` or `mcp/core/*`.
- **Fail-Safe Validation**: Validate all tool arguments via strict Zod schemas, fail gracefully on missing credentials without crashing, and enforce zero hardcoded paths.

## Architectural Plans & Dual-Storage Matrix

- Active plans reside under `../.agents/plans/{pending,backlog,completed,superseded}/` in `pt-BR` and stay mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Atelier**: `router-architect`, `plugin-architect`.
- **GitHub Repo**: `pnpm-workspace-architect`, `readme-architect`, `readme-auditor`.
