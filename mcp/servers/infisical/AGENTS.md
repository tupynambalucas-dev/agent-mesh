<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Infisical MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-infisical`)

Layer-3 context router for `@tupynambalucas-dev/mcp-infisical`, the self-contained dual-transport MCP server providing Universal Auth secret management and project lifecycle automation for Infisical Cloud.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-infisical build
pnpm --filter @tupynambalucas-dev/mcp-infisical typecheck
pnpm --filter @tupynambalucas-dev/mcp-infisical test
```

## Architectural Boundaries & Ubiquitous Language

- **Self-Contained Dual Transport**: Bundles `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP on `:8080`) via `tsup` (`noExternal`).
- **Universal Auth Token Caching**: Authenticates Machine Identities via `INFISICAL_CLIENT_ID` and `INFISICAL_CLIENT_SECRET` against `INFISICAL_HOST_URL` with in-memory token caching.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Developer architecture, credentials, and tool reference. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign `.env` cascade launcher, Agent Plugins 1.0.0 manifest, and `tsup` config. |
| **Src** | **Transport & Auth** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/config.ts`](./src/config.ts), [`src/auth/infisical-auth.ts`](./src/auth/infisical-auth.ts) | Stdio/HTTP entrypoints, Zod env schema, and Universal Auth client. |
| **Src** | **Vault Tools** | [`src/tools/secrets.tool.ts`](./src/tools/secrets.tool.ts) | Project, folder, and secret CRUD tools (`infisical_*`). |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write debug output to `process.stdout`.
- **Zero Secret Echo**: NEVER print, log, or leak plaintext secret values or Universal Auth credentials in terminal output or error messages.
- **Environment Isolation**: Production secrets (`env=prod`) MUST NOT be retrieved into developer sessions.

## Required Skills

- **Secrets**: `infisical-vault-operator`, `infisical-cli-runtime`, `secret-rotation-operator`, `secret-leak-scanner`.
