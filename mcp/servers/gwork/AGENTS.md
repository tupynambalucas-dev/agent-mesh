<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Google Workspace MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-gwork`)

Layer-3 context router for `@tupynambalucas-dev/mcp-gwork`, the self-contained dual-transport MCP server providing Google Drive, Google Sheets, and Google Docs lifecycle automation.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-gwork build
pnpm --filter @tupynambalucas-dev/mcp-gwork typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Self-Contained Dual Transport**: Bundles `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP on `:8080`) via `tsup` (`noExternal`).
- **1NF Tabular Modeling**: Spreadsheets synthesized via `create_spreadsheet` follow strict 1NF tabular modeling (frozen header row 1, no merged cells) for AppSheet and analytics compatibility.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Developer architecture, credentials, and tool reference. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign `.env` cascade launcher, Agent Plugins 1.0.0 manifest, and `tsup` config. |
| **Src** | **Transport & Auth** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/config.ts`](./src/config.ts), [`src/auth/google-auth.ts`](./src/auth/google-auth.ts) | Stdio/HTTP entrypoints, Zod config, and Google Service Account JWT auth. |
| **Src** | **Workspace Tools** | [`src/tools/drive.tool.ts`](./src/tools/drive.tool.ts), [`src/tools/sheets.tool.ts`](./src/tools/sheets.tool.ts), [`src/tools/docs.tool.ts`](./src/tools/docs.tool.ts) | `search_drive_files`, `create_spreadsheet`, and `create_document` handlers. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write debug output to `process.stdout`.
- **Credential Hygiene**: Resolve `GOOGLE_SERVICE_ACCOUNT_JSON` or OAuth tokens dynamically via Infisical or local env; never commit credentials.
- **Strict Validation**: Validate all incoming tool parameters with strict Zod schemas.

## Required Skills

- **Google Workspace**: `gwork-drive-operator`, `gwork-sheets-architect`, `gwork-docs-architect`, `gwork-cli-operator`.
