<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# GitHub Governance MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-github-governance`)

Layer-3 context router for `@tupynambalucas-dev/mcp-github-governance`, the Tier 1 (`tupynambalucas-org-manager`) GitHub App authenticated MCP server for organization RBAC, teams, rulesets, GitHub Apps auditing, and security alerts.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-github-governance build
pnpm --filter @tupynambalucas-dev/mcp-github-governance typecheck
pnpm --filter @tupynambalucas-dev/mcp-github-governance test
```

## Architectural Boundaries & Ubiquitous Language

- **Inlined Core Dependency**: Consumes [`@tupynambalucas-dev/mcp-core-github`](../../core/github/README.md) (`getOctokitClient('org-manager')`) for RS256 GitHub App authentication and inlines it into `dist/bin.cjs` and `dist/index.cjs`.
- **Self-Contained Dual Transport**: Bundles `dist/bin.cjs` (Stdio) and `dist/index.cjs` (Fastify Streamable HTTP on `:8080`) via `tsup` (`noExternal`) with zero external runtime dependencies.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Developer architecture, credentials, and tool reference. |
| **Cfg** | **Launcher & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign `.env` cascade launcher, Agent Plugins 1.0.0 manifest, and `tsup` config. |
| **Src** | **Transport & Registry** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/tools/index.ts`](./src/tools/index.ts) | Stdio entrypoint, Fastify HTTP entrypoint (`:8080`), and tool dispatcher. |
| **Src** | **Org & RBAC Tools** | [`src/tools/repos.tool.ts`](./src/tools/repos.tool.ts), [`src/tools/teams.tool.ts`](./src/tools/teams.tool.ts), [`src/tools/apps.tool.ts`](./src/tools/apps.tool.ts) | Organization repository, team RBAC, and GitHub App installation auditing tools. |
| **Src** | **Ruleset & Security Tools** | [`src/tools/rulesets.tool.ts`](./src/tools/rulesets.tool.ts), [`src/tools/security.tool.ts`](./src/tools/security.tool.ts) | Branch/tag ruleset management, Dependabot alerts, and Secret Scanning audits. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write debug output or tokens to `process.stdout`.
- **Secret Hygiene**: Never log or commit plaintext GitHub App private keys or installation access tokens.
- **Strict Validation**: Validate all incoming parameters with strict Zod schemas before issuing org-level mutations.

## Required Skills

- **GitHub Org**: `github-org-operator`, `github-ruleset-operator`, `github-security-auditor`.
