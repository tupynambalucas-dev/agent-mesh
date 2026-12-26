<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# GitHub Core MCP Library Agent Context Router (`@tupynambalucas-dev/mcp-core-github`)

Layer-3 context router for `@tupynambalucas-dev/mcp-core-github`, the shared authentication, Octokit client factory, and Zod schema library consumed by `@tupynambalucas-dev/mcp-github-governance` and `@tupynambalucas-dev/mcp-github-delivery`.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-core-github build
pnpm --filter @tupynambalucas-dev/mcp-core-github typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Non-Executable Shared Library**: Declares `"composite": true` for TypeScript Solution Builder (`tsc -b`), compiles to `dist/index.js`, and is inlined into downstream GitHub MCP server bundles; MUST NOT declare executable transports (`bin` or Fastify listeners).
- **Identity Tier Separation**: `getOctokitClient('org-manager')` prioritizes Tier 1 GitHub App installation tokens (`@octokit/auth-app`) for governance; `getOctokitClient('developer-tools')` prioritizes developer session tokens (`GITHUB_PERSONAL_ACCESS_TOKEN` / `GITHUB_TOKEN`) for contributor workflows.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Exported APIs, auth priority cascade, and build instructions. |
| **Src** | **Public Barrel** | [`src/index.ts`](./src/index.ts) | Exports config, auth resolvers, Octokit factories, and shared schemas. |
| **Src** | **Configuration** | [`src/config.ts`](./src/config.ts) | Unified Zod config parser for Tier 1, Tier 2A/2B, Tier 3, and legacy env vars. |
| **Src** | **App Auth Factory** | [`src/auth/github-app.auth.ts`](./src/auth/github-app.auth.ts) | Multi-tier `getOctokitClient` and PEM/Base64/File `resolvePrivateKey`. |
| **Src** | **Common Schemas** | [`src/schemas/common.schema.ts`](./src/schemas/common.schema.ts) | Shared `ownerRepoSchema` and standardized MCP response/error formatters. |

## Operational & Security Guardrails

- **Zero Credential Leakage**: NEVER log or expose plaintext private keys, JWTs, or installation access tokens.
- **Deterministic Validation**: Validate all configuration inputs strictly via Zod before constructing Octokit clients.
- **Downstream Rebuild**: After modifying `src/`, run `pnpm mcp:build` to refresh downstream `mcp-github-governance` and `mcp-github-delivery` bundles.

## Required Skills

- **GitHub**: `github-org-operator`, `github-flow-operator`, `github-app-operator`.
