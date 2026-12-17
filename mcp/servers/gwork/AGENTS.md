<context-hierarchy>
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
  <parent src="../../../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the @tupynambalucas-dev/mcp-gwork package context. If you have not read the parent mcp/AGENTS.md and root AGENTS.md in this session, read them first.
  </system-instruction>
</context-hierarchy>

# Google Workspace MCP Server Agent Context (`@tupynambalucas-dev/mcp-gwork`)

This bounded context encapsulates the in-house Model Context Protocol server providing Google Drive, Google Sheets, and Google Docs lifecycle automation.


## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-gwork build
pnpm --filter @tupynambalucas-dev/mcp-gwork typecheck
```

## Directory Layout

- [scripts/launcher.cjs](./scripts/launcher.cjs): Sovereign MCP launcher (`bin: mcp-gwork`) loading `.env` in cascade and executing `dist/bin.cjs` or routing to the Cortex Gateway.
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio server configuration targeting `./scripts/launcher.cjs`.
- [tsup.config.ts](./tsup.config.ts): Declarative `tsup` configuration bundling all dependencies (`noExternal`) into `dist/bin.cjs` and `dist/index.cjs`.
- [src/bin.ts](./src/bin.ts): Stdio transport entrypoint executing the MCP server over standard input/output.
- [src/index.ts](./src/index.ts): Fastify Streamable HTTP transport entrypoint listening on `:8080`.
- [src/config.ts](./src/config.ts): Configuration schema via Zod (`GOOGLE_SERVICE_ACCOUNT_JSON`).
- [src/auth/google-auth.ts](./src/auth/google-auth.ts): Google Cloud Service Account JWT client authentication.
- [src/tools/drive.tool.ts](./src/tools/drive.tool.ts): `search_drive_files` - Queries Google Drive folder hierarchies and files.
- [src/tools/sheets.tool.ts](./src/tools/sheets.tool.ts): `create_spreadsheet` - Generates multi-sheet tabular workbooks for AppSheet ingestion.
- [src/tools/docs.tool.ts](./src/tools/docs.tool.ts): `create_document` - Creates formatted Google Docs from technical specs.
- [README.md](./README.md): Developer architecture, credentials, and tool reference.

## Operational Guardrails

- MUST NOT print debug logs to `stdout`; route all logging to `process.stderr`.
- Service Account credentials must be resolved dynamically and never committed to version control.
- Google Sheets generation must follow 1NF tabular modeling rules (frozen row 1, no merged cells).

## Required Skills

- **`gwork-drive-operator`**: Active when searching and organizing Google Drive folders and files.
- **`gwork-sheets-architect`**: Active when generating structured spreadsheets for AppSheet databases.
- **`gwork-docs-architect`**: Active when publishing formatted technical specifications into Google Docs.
