<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# Communications Core MCP Library Agent Context Router (`@tupynambalucas-dev/mcp-core-communications`)

Layer-3 context router for `@tupynambalucas-dev/mcp-core-communications`, the minimal provider-agnostic Shared Kernel consumed by `@tupynambalucas-dev/mcp-communications`, `@tupynambalucas-dev/mcp-discord`, and `@tupynambalucas-dev/mcp-meta`.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-core-communications build
pnpm --filter @tupynambalucas-dev/mcp-core-communications typecheck
pnpm --filter @tupynambalucas-dev/mcp-core-communications test
```

## Architectural Boundaries & Ubiquitous Language

- **Non-Executable Shared Kernel**: Compiled with `tsc` (`dist/index.js`) and inlined into downstream server bundles via `workspace:*`; MUST NOT declare executable transports (`bin` or HTTP listeners).
- **Provider-Agnostic Boundary**: NEVER add Discord-specific (Snowflakes, bitfields) or Meta-specific (HSM, Instagram containers) logic here; provider ACLs belong inside `mcp/servers/<provider>/src/acl/`.
- **Core Primitives**: Exports native `fetch` REST client (`createRestClient`) with HTTP `429` backoff, `redactSecrets()`, `stripUnicodeEmojis()`, `assertAllowedId()`, `buildDryRunResult()`, MCP response helpers, and shared Zod schemas.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Exports overview, shared Zod schemas, and scripts. |
| **Src** | **Public Barrel** | [`src/index.ts`](./src/index.ts) | Re-exports HTTP client, guardrails, response helpers, and schemas. |
| **Src** | **HTTP Client** | [`src/http-client.ts`](./src/http-client.ts) | Native `fetch` REST client with 429 `Retry-After` backoff and secret redaction. |
| **Src** | **Guardrails** | [`src/guardrails.ts`](./src/guardrails.ts) | Zero-Emoji sanitization, allow-list enforcement, and deterministic `dryRun` results. |
| **Src** | **MCP Responses** | [`src/mcp-responses.ts`](./src/mcp-responses.ts) | Standardized `okJson`, `errorResult`, and tool annotation presets. |
| **Test** | **Unit Suite** | [`src/core.test.ts`](./src/core.test.ts) | Unit tests for backoff, redaction, and guardrail primitives. |

## Operational & Security Guardrails

- **Secret Redaction**: Always pass outbound error text through `redactSecrets()` so tokens and API keys never leak into MCP tool responses.
- **Zero-Emoji & Dry-Run**: Preserve `stripUnicodeEmojis()` and deterministic `dryRun` preview contracts across all downstream servers.
- **Downstream Rebuild**: After editing `src/`, run `pnpm mcp:build` at repo root so downstream `mcp/servers/*/dist/*.cjs` bundles inline the updated kernel.

## Required Skills

- **Communications**: `edge-notifications-operator`, `discord-ops-operator`, `meta-app-architect`.
