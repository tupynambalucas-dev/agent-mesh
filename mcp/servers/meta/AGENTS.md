<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Meta Graph API MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-meta`)

Layer-3 context router for `@tupynambalucas-dev/mcp-meta`, the sovereign stateless Meta Graph API v21+ MCP server (`dist/bin.cjs` Stdio + `dist/index.cjs` HTTP) built on `@tupynambalucas-dev/mcp-core-communications`.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-meta build
pnpm --filter @tupynambalucas-dev/mcp-meta typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Shared Kernel Consumer**: Built on `@tupynambalucas-dev/mcp-core-communications` (native `fetch`, 429 backoff, `redactSecrets()`, `dryRun` gates) and bundled into `dist/bin.cjs` and `dist/index.cjs`.
- **Modular Toolsets**: Supports `META_MCP_TOOLSETS` (`diagnostics`, `whatsapp`, `instagram`, `all` default) and `META_MCP_READ_ONLY`.
- **Private Provider ACL**: Meta Graph API v21+ payload builders, webhook HMAC-SHA256 verification, HSM template helpers, and Instagram container state machines reside in [`src/acl/`](./src/acl/).

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Toolsets, environment variables, and Meta Graph API configuration. |
| **Src** | **Transport Entrypoints** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts) | Stdio CLI entrypoint and Fastify Streamable HTTP transport (`:8080`). |
| **Src** | **Server & ACL** | [`src/server.ts`](./src/server.ts), [`src/acl/`](./src/acl/) | Toolset registration and Meta Graph API v21+ ACL helpers. |
| **Cfg** | **Build Config** | [`tsup.config.ts`](./tsup.config.ts), [`package.json`](./package.json) | `tsup` dual-bundle (`dist/bin.cjs`, `dist/index.cjs`) configuration. |

## Operational & Security Guardrails

- **Secret Hygiene**: Never echo, log, or return plaintext `META_SYSTEM_USER_TOKEN` or `META_APP_SECRET`.
- **Dry-Run & Compliance**: Always enforce `dryRun: true` defaults on `meta_wa_delete_template` and `meta_ig_publish_media`, and restrict outbound WhatsApp messaging outside the 24-hour customer care window to approved HSM templates.
- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write non-protocol output to `process.stdout`.

## Required Skills

- **Meta**: `meta-app-architect`, `meta-whatsapp-operator`, `meta-instagram-operator`.
