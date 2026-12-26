<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Playwright MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-playwright`)

Layer-3 context router for `@tupynambalucas-dev/mcp-playwright`, the dual-transport browser automation MCP server supporting desktop Extension Bridge pairing, OS channel launch, CDP attach, and headless Chromium execution.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-playwright build
pnpm --filter @tupynambalucas-dev/mcp-playwright typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Sovereign Engine with Resilient Fallback**: `scripts/launcher.cjs` executes bundled `dist/bin.cjs` when `playwright` is resolvable locally, and automatically falls back to `npx -y @playwright/mcp@0.0.84` in external consumers without local `playwright`.
- **Externalized Browser Runtime**: `tsup.config.ts` inlines `@modelcontextprotocol/sdk`, `fastify`, `zod`, `dotenv`, and `ws` while keeping `playwright` and `playwright-core` external.
- **Four-Tier Session Resolution**: Resolves sessions across `extension` (desktop browser bridge), `channel` (installed OS browser), `cdp` (`http://localhost:9222`), and `headless` (`${PLUGIN_DATA}/browser-profile`).
- **Accessibility-First Interaction**: Prefers ARIA tree inspection (`browser_snapshot`) over screenshots to cut token consumption by >80%.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Architecture, operational modes, and setup runbook. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign launcher with `@playwright/mcp` fallback, manifest, and `tsup` config. |
| **Src** | **Transport & Session** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/config.ts`](./src/config.ts), [`src/browser/session-manager.ts`](./src/browser/session-manager.ts) | Stdio/HTTP entrypoints, Zod config, and 4-tier browser session manager. |
| **Src** | **Tool Catalog** | [`src/tools/`](./src/tools/) | Navigation, ARIA snapshot, screenshot, form interaction, evaluation, and tab tools. |
| **Ref** | **Upstream Specs** | [`references/playwright-mcp-official-overview.md`](./references/playwright-mcp-official-overview.md), [`references/playwright-mcp-extension-bridge-and-token-spec.md`](./references/playwright-mcp-extension-bridge-and-token-spec.md), [`references/playwright-mcp-cli-flags-and-capabilities.md`](./references/playwright-mcp-cli-flags-and-capabilities.md) | Official upstream Playwright MCP and Extension Bridge specifications. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write debug output to `process.stdout`.
- **Zero Hardcoded Paths**: Resolve browser channels and profile directories dynamically; pass `PLAYWRIGHT_MCP_EXTENSION_TOKEN` during handshake to authorize desktop extension pairing safely.

## Required Skills

- **Web**: `browser-operator`, `browser-auditor`.
