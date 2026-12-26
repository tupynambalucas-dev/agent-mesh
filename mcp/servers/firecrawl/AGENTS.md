<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Firecrawl MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-firecrawl`)

Layer-3 context router for `@tupynambalucas-dev/mcp-firecrawl`, the self-contained dual-transport MCP server providing web scraping, crawling, domain mapping, search, and structured extraction via Firecrawl.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-firecrawl build
pnpm --filter @tupynambalucas-dev/mcp-firecrawl typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Self-Contained Dual Transport**: Bundles `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP serving `/mcp` on `:8080`) via `tsup` (`noExternal`).
- **Token-Efficient Scraping**: Defaults to `onlyMainContent: true` across scraping tools to strip navigation chrome and reduce downstream context bloat.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Developer architecture, transport modes, and tool catalog. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign `.env` cascade launcher, Agent Plugins 1.0.0 manifest, and `tsup` config. |
| **Src** | **Transport Entrypoints** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/config.ts`](./src/config.ts) | Stdio entrypoint, Fastify HTTP entrypoint (`:8080`), and Zod `FIRECRAWL_API_KEY` config. |
| **Src** | **Extraction Tools** | [`src/tools/scrape.tool.ts`](./src/tools/scrape.tool.ts), [`src/tools/batch-scrape.tool.ts`](./src/tools/batch-scrape.tool.ts), [`src/tools/extract.tool.ts`](./src/tools/extract.tool.ts) | `scrape`, `batch_scrape`, and schema-driven `extract` handlers. |
| **Src** | **Discovery Tools** | [`src/tools/crawl.tool.ts`](./src/tools/crawl.tool.ts), [`src/tools/search.tool.ts`](./src/tools/search.tool.ts), [`src/tools/map.tool.ts`](./src/tools/map.tool.ts) | `crawl`, `search`, and `map` handlers. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all logging to `process.stderr`; never write debug output to `process.stdout`.
- **Main-Content Default**: Preserve `onlyMainContent: true` by default in scraping tools to protect agent token budgets.
- **Strict Validation**: Validate all incoming tool parameters via Zod schemas before issuing Firecrawl API requests; never log `FIRECRAWL_API_KEY`.

## Required Skills

- **Research & Web**: `web-deep-researcher`, `web-extractor`.
