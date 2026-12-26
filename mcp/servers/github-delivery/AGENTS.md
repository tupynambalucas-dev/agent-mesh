<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# GitHub Delivery MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-github-delivery`)

Layer-3 context router for `@tupynambalucas-dev/mcp-github-delivery`, the domain-scoped dual-transport MCP server for Tier 2/3 developer Git workflows, branches, Pull Requests, quality gates, Actions diagnostics, and releases.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-github-delivery build
pnpm --filter @tupynambalucas-dev/mcp-github-delivery typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Inlined Core Dependency**: Consumes [`@tupynambalucas-dev/mcp-core-github`](../../core/github/README.md) (`getOctokitClient('developer-tools' | 'guardian' | 'automation')`) for Tier 2/3 auth and inlines it into `dist/bin.cjs` and `dist/index.cjs`.
- **Self-Contained Dual Transport**: Bundles `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP on `:8080`) via `tsup` (`noExternal`) with zero external runtime dependencies.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Developer architecture, credentials, and tool reference. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign `.env` cascade launcher, Agent Plugins 1.0.0 manifest, and `tsup` config. |
| **Src** | **Transport & Registry** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/tools/index.ts`](./src/tools/index.ts) | Stdio entrypoint, Fastify HTTP entrypoint (`:8080`), and tool dispatcher. |
| **Src** | **Repo & PR Tools** | [`src/tools/repos.tool.ts`](./src/tools/repos.tool.ts), [`src/tools/pulls.tool.ts`](./src/tools/pulls.tool.ts), [`src/tools/gates.tool.ts`](./src/tools/gates.tool.ts) | `get_repo_info`, `list_branches`, `list_pull_requests`, `get_pull_request`, `evaluate_pull_request_gates`. |
| **Src** | **CI & Release Tools** | [`src/tools/actions.tool.ts`](./src/tools/actions.tool.ts), [`src/tools/releases.tool.ts`](./src/tools/releases.tool.ts) | `list_workflow_runs`, `get_workflow_run`, `list_releases`. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never print debug output or tokens to `process.stdout`.
- **Secret Hygiene**: Never log or commit plaintext GitHub tokens or App private keys.
- **Strict Validation**: Validate all incoming tool parameters with strict Zod schemas.

## Required Skills

- **GitHub Delivery**: `github-flow-operator`, `ci-workflow-architect`, `ci-run-debugger`, `release-please-operator`, `changelog-cliff-operator`.
