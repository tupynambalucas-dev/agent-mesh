<context-hierarchy>
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
  <parent src="../../../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the @tupynambalucas-dev/mcp-github-governance package context. If you have not read the parent mcp/AGENTS.md and root AGENTS.md in this session, read them first.
  </system-instruction>
</context-hierarchy>

# GitHub Governance MCP Server Agent Context (`@tupynambalucas-dev/mcp-github-governance`)

This bounded context encapsulates the domain-scoped Model Context Protocol server providing Tier 1 (`tupynambalucas-org-manager`) GitHub App authenticated organization RBAC, team discovery, ruleset auditing, GitHub Apps auditing, and security alert interrogation.


## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-github-governance build
pnpm --filter @tupynambalucas-dev/mcp-github-governance typecheck
```

## Directory Layout

- [scripts/launcher.cjs](./scripts/launcher.cjs): Sovereign MCP launcher (`bin: mcp-github-governance`) loading `.env` in cascade and executing `dist/bin.cjs` or routing to the Cortex Gateway.
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio server configuration targeting `./scripts/launcher.cjs`.
- [tsup.config.ts](./tsup.config.ts): Declarative `tsup` configuration bundling all dependencies (`noExternal`) into `dist/bin.cjs` and `dist/index.cjs`.
- [src/bin.ts](./src/bin.ts): Stdio transport entrypoint executing the MCP server over standard input/output.
- [src/index.ts](./src/index.ts): Fastify Streamable HTTP transport entrypoint listening on `:8080`.
- [src/tools/index.ts](./src/tools/index.ts): Tool registration and request dispatcher.
- [src/tools/repos.tool.ts](./src/tools/repos.tool.ts): `get_repo_info`, `list_org_repos` - Organization repository inspection tools.
- [src/tools/teams.tool.ts](./src/tools/teams.tool.ts): `list_org_teams` - Organization team RBAC discovery tool.
- [src/tools/rulesets.tool.ts](./src/tools/rulesets.tool.ts): `list_rulesets`, `get_ruleset` - Branch and tag protection ruleset interrogation.
- [src/tools/security.tool.ts](./src/tools/security.tool.ts): `list_dependabot_alerts`, `list_secret_scanning_alerts` - Security audit tools.
- [src/tools/apps.tool.ts](./src/tools/apps.tool.ts): `audit_github_apps` - GitHub Apps metadata and installation auditing.
- [README.md](./README.md): Developer architecture, credentials, and tool reference.

## Architecture & Conventions

1. **Inlined Core Dependency**: Consumes [`@tupynambalucas-dev/mcp-core-github`](../../core/github/README.md) (`getOctokitClient('org-manager')`) for RS256 GitHub App authentication and bundles it directly into `dist/bin.cjs` and `dist/index.cjs`.
2. **Self-Contained Dual Transport**: Supports Fastify Streamable HTTP (`dist/index.cjs`) for cluster deployments and Stdio CLI (`dist/bin.cjs`) for workstation pairing with zero external runtime dependencies.

## Operational Guardrails

- MUST NOT print debug logs or tokens to `stdout`; route all diagnostic messages to `stderr`.
- MUST never log or commit plaintext private keys or installation tokens.
- MUST validate all incoming parameters with strict Zod schemas.

## Required Skills

- **`github-security-auditor`**: Active when querying Dependabot and Secret Scanning alerts.
- **`github-ruleset-operator`**: Active when auditing branch protection rulesets.
- **`github-org-operator`**: Active when managing organization teams, repositories, and GitHub Apps.
