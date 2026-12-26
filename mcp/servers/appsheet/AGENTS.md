<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# AppSheet MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-appsheet`)

Layer-3 context router for `@tupynambalucas-dev/mcp-appsheet`, the self-contained dual-transport MCP server providing REST API v2 CRUD and workflow triggers for Google AppSheet applications.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-appsheet build
pnpm --filter @tupynambalucas-dev/mcp-appsheet typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Self-Contained Dual Transport**: Bundles `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP on `:8080`) via `tsup` (`noExternal`) with zero external runtime dependencies.
- **Deterministic Keys**: All row mutations require unique key identifiers to guarantee REST API v2 idempotency on retries.
- **Selector Filtering**: `find_records` accepts AppSheet expression selectors (e.g., `FILTER(TableName, [Status] = "Active")`).

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Developer setup, installation, and tool catalog documentation. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign `.env` cascade launcher, Agent Plugins 1.0.0 manifest, and `tsup` config. |
| **Src** | **Transport Entrypoints** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts) | Stdio transport entrypoint and Fastify Streamable HTTP server (`:8080`). |
| **Src** | **Config & API Client** | [`src/config.ts`](./src/config.ts), [`src/client/appsheet-api.client.ts`](./src/client/appsheet-api.client.ts) | Zod env validation (`APPSHEET_APP_ID`, `APPSHEET_APPLICATION_ACCESS_KEY`) and REST v2 client. |
| **Src** | **Tool Handlers** | [`src/tools/find.tool.ts`](./src/tools/find.tool.ts), [`src/tools/mutate.tool.ts`](./src/tools/mutate.tool.ts), [`src/tools/action.tool.ts`](./src/tools/action.tool.ts) | `find_records`, `mutate_records`, and `invoke_action` MCP tools. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logging to `process.stderr`; never write debug output to `process.stdout`.
- **Input Validation**: Validate all tool arguments with strict Zod schemas before issuing AppSheet API calls.
- **Secret Hygiene**: Never log or commit plaintext AppSheet application access keys.

## Required Skills

- **AppSheet**: `appsheet-data-operator`, `appsheet-prompt-architect`, `appsheet-ui-architect`.
