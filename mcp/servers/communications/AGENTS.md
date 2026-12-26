<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Communications Edge Notifications MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-communications`)

Layer-3 context router for `@tupynambalucas-dev/mcp-communications`, the stateless Stdio MCP server (`dist/bin.cjs`) for the `tupynambalucas.dev` Edge Notifications Worker (`https://notify.tupynambalucas.dev`).

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-communications build
pnpm --filter @tupynambalucas-dev/mcp-communications typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Shared Kernel Consumer**: Inlines `@tupynambalucas-dev/mcp-core-communications` (`createRestClient`, `redactSecrets`, Zod schemas) into `dist/bin.cjs` via `tsup`.
- **Single-Responsibility Edge Client**: Exposes `notifications_health`, `notifications_dispatch_alert`, and `notifications_dispatch_app_change` over stateless native `fetch`; Discord guild control-plane operations belong exclusively in `@tupynambalucas-dev/mcp-discord`.
- **Zero-Leakage Drift Pointers**: `notifications_dispatch_app_change` dispatches metadata/drift pointers only — never plaintext secrets or credential payloads.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Tool overview, environment variables, and build commands. |
| **Src** | **Stdio Entrypoint** | [`src/bin.ts`](./src/bin.ts) | MCP server registration and Edge Notifications Worker REST tool handlers. |
| **Cfg** | **Build Config** | [`tsup.config.ts`](./tsup.config.ts), [`package.json`](./package.json) | `tsup` self-contained `dist/bin.cjs` bundling configuration. |

## Operational & Security Guardrails

- **Secret Hygiene**: Never log or return plaintext `NOTIFICATIONS_API_KEY` or bearer headers; route all errors through `redactSecrets()`.
- **Stateless REST Only**: Never require a persistent WebSocket Gateway or Docker daemon; keep all operations 100% stateless REST via native `fetch`.
- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write non-protocol data to `process.stdout`.

## Required Skills

- **Communications**: `edge-notifications-operator`.
