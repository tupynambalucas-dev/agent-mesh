<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Memory MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-memory`)

Layer-3 context router for `@tupynambalucas-dev/mcp-memory`, the self-contained dual-transport MCP server providing semantic RAG vector search, episodic chat history, knowledge graph traversal, and document ingestion.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-memory build
pnpm --filter @tupynambalucas-dev/mcp-memory typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Self-Contained Dual Transport**: Bundles `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP serving `/mcp` on `:8080`) via `tsup` (`noExternal`).
- **Thin Adapter**: Delegates all vector search, episodic persistence, graph traversal, and ingestion calls to the downstream `memory-api` Fastify service configured via `MEMORY_API_URL` or `CORTEX_GATEWAY_URL`.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Architecture, tools, and transport documentation. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign `.env` cascade launcher, Agent Plugins 1.0.0 manifest, and `tsup` config. |
| **Src** | **Transport & Client** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/config.ts`](./src/config.ts), [`src/client/memory-api.client.ts`](./src/client/memory-api.client.ts) | Stdio/HTTP entrypoints, Zod config, and downstream `memory-api` HTTP client. |
| **Src** | **Memory Tools** | [`src/tools/search.tool.ts`](./src/tools/search.tool.ts), [`src/tools/chat.tool.ts`](./src/tools/chat.tool.ts), [`src/tools/graph.tool.ts`](./src/tools/graph.tool.ts), [`src/tools/ingest.tool.ts`](./src/tools/ingest.tool.ts) | `search_knowledge`, `store_episodic`, `query_graph`, and `ingest_document` handlers. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write debug output to `process.stdout`.
- **Strict Validation**: Validate all incoming tool parameters with strict Zod schemas before issuing downstream `memory-api` calls.

## Required Skills

- **Research**: `documentation-researcher`.
