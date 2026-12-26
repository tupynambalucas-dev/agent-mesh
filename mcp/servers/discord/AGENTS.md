<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Discord Control Plane MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-discord`)

Layer-3 context router for `@tupynambalucas-dev/mcp-discord`, the sovereign stateless Discord REST API v10 MCP server (`dist/bin.cjs` Stdio + `dist/index.cjs` HTTP) built on `@tupynambalucas-dev/mcp-core-communications`.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-discord build
pnpm --filter @tupynambalucas-dev/mcp-discord typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Stateless REST v10 Only**: Communicates over native `fetch` via `@tupynambalucas-dev/mcp-core-communications`; NEVER introduce `discord.js`, WebSocket Gateway, or Privileged Intents.
- **Modular Toolsets & Resources**: Supports `DISCORD_MCP_TOOLSETS` (`ops` default, `roles`, `community`, `moderation`, `commands`, `catalog`, `all`), `DISCORD_MCP_READ_ONLY`, and 3 read-only MCP resources (`discord://guild/summary`, `discord://guild/channels`, `discord://guild/roles`).
- **Private Provider ACL**: Discord-specific Snowflakes, permission bitfields, and self-lockout checks reside strictly in [`src/acl/`](./src/acl/).

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Toolset catalog, safety layers, resources, and environment variables. |
| **Src** | **Transport Entrypoints** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts) | Stdio CLI entrypoint and Fastify Streamable HTTP transport (`:8080`). |
| **Src** | **Server & ACL** | [`src/server.ts`](./src/server.ts), [`src/acl/`](./src/acl/) | Toolset registration, MCP resources, and Discord REST v10 ACL helpers. |
| **Cfg** | **Build Config** | [`tsup.config.ts`](./tsup.config.ts), [`package.json`](./package.json) | `tsup` dual-bundle (`dist/bin.cjs`, `dist/index.cjs`) configuration. |

## Operational & Security Guardrails

- **Guild & Lockout Safety**: Always enforce `DISCORD_ALLOWED_GUILDS`, Bot Self-Lockout Prevention when denying `@everyone: VIEW_CHANNEL`, dangerous-permission guards (`ADMINISTRATOR`/`MANAGE_GUILD`), `allowed_mentions: { parse: [] }`, `X-Audit-Log-Reason` (Zero-Emoji), and `dryRun: true` defaults on destructive tools.
- **Secret Hygiene**: Never log or return plaintext `DISCORD_BOT_TOKEN` or webhook tokens/secrets.
- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write non-protocol output to `process.stdout`.

## Required Skills

- **Discord**: `discord-ops-operator`, `discord-community-operator`, `discord-app-operator`.
