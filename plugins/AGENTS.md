<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the plugins bounded context of agent-mesh. If you have not read "../AGENTS.md" in this session, read it first before proceeding.
  </system-instruction>
</context-hierarchy>

# Domain Plugins Subsystem Agent Context

This document defines the bounded context router for all Antigravity and Claude Code domain plugins in `plugins/packages/*` and shared plugin libraries in `plugins/core/*`.

## Packages Directory Layout

| Plugin Directory | NPM Package Name | Domain Rules & Mandate | Documentation | Manifest |
| :--- | :--- | :--- | :--- | :--- |
| [packages/appsheet/](./packages/appsheet/) | `@tupynambalucas-dev/plugin-appsheet` | [rules/AGENTS.md](./packages/appsheet/rules/AGENTS.md) | [README.md](./packages/appsheet/README.md) | [plugin.json](./packages/appsheet/plugin.json) |
| [packages/atelier/](./packages/atelier/) | `@tupynambalucas-dev/plugin-atelier` | [rules/AGENTS.md](./packages/atelier/rules/AGENTS.md) | [README.md](./packages/atelier/README.md) | [plugin.json](./packages/atelier/plugin.json) |
| [packages/cloudflare/](./packages/cloudflare/) | `@tupynambalucas-dev/plugin-cloudflare` | [rules/cloudflare.md](./packages/cloudflare/rules/cloudflare.md) | [README.md](./packages/cloudflare/README.md) | [plugin.json](./packages/cloudflare/plugin.json) |
| [packages/communications/](./packages/communications/) | `@tupynambalucas-dev/plugin-communications` | [rules/communications.md](./packages/communications/rules/communications.md) | [README.md](./packages/communications/README.md) | [plugin.json](./packages/communications/plugin.json) |
| [packages/discord/](./packages/discord/) | `@tupynambalucas-dev/plugin-discord` | [rules/discord.md](./packages/discord/rules/discord.md) | [README.md](./packages/discord/README.md) | [plugin.json](./packages/discord/plugin.json) |
| [packages/docusaurus/](./packages/docusaurus/) | `@tupynambalucas-dev/plugin-docusaurus` | [rules/AGENTS.md](./packages/docusaurus/rules/AGENTS.md) | [README.md](./packages/docusaurus/README.md) | [plugin.json](./packages/docusaurus/plugin.json) |
| [packages/github-actions/](./packages/github-actions/) | `@tupynambalucas-dev/plugin-github-actions` | [rules/AGENTS.md](./packages/github-actions/rules/AGENTS.md) | [README.md](./packages/github-actions/README.md) | [plugin.json](./packages/github-actions/plugin.json) |
| [packages/github-flow/](./packages/github-flow/) | `@tupynambalucas-dev/plugin-github-flow` | [rules/AGENTS.md](./packages/github-flow/rules/AGENTS.md) | [README.md](./packages/github-flow/README.md) | [plugin.json](./packages/github-flow/plugin.json) |
| [packages/github-org/](./packages/github-org/) | `@tupynambalucas-dev/plugin-github-org` | [rules/AGENTS.md](./packages/github-org/rules/AGENTS.md) | [README.md](./packages/github-org/README.md) | [plugin.json](./packages/github-org/plugin.json) |
| [packages/github-releases/](./packages/github-releases/) | `@tupynambalucas-dev/plugin-github-releases` | [rules/AGENTS.md](./packages/github-releases/rules/AGENTS.md) | [README.md](./packages/github-releases/README.md) | [plugin.json](./packages/github-releases/plugin.json) |
| [packages/github-repo/](./packages/github-repo/) | `@tupynambalucas-dev/plugin-github-repo` | [rules/AGENTS.md](./packages/github-repo/rules/AGENTS.md) | [README.md](./packages/github-repo/README.md) | [plugin.json](./packages/github-repo/plugin.json) |
| [packages/gwork/](./packages/gwork/) | `@tupynambalucas-dev/plugin-gwork` | [rules/AGENTS.md](./packages/gwork/rules/AGENTS.md) | [README.md](./packages/gwork/README.md) | [plugin.json](./packages/gwork/plugin.json) |
| [packages/identity/](./packages/identity/) | `@tupynambalucas-dev/plugin-identity` | [rules/AGENTS.md](./packages/identity/rules/AGENTS.md) | [README.md](./packages/identity/README.md) | [plugin.json](./packages/identity/plugin.json) |
| [packages/meta/](./packages/meta/) | `@tupynambalucas-dev/plugin-meta` | [rules/meta.md](./packages/meta/rules/meta.md) | [README.md](./packages/meta/README.md) | [plugin.json](./packages/meta/plugin.json) |
| [packages/profile/](./packages/profile/) | `@tupynambalucas-dev/plugin-profile` | [rules/AGENTS.md](./packages/profile/rules/AGENTS.md) | [README.md](./packages/profile/README.md) | [plugin.json](./packages/profile/plugin.json) |
| [packages/research/](./packages/research/) | `@tupynambalucas-dev/plugin-research` | [rules/AGENTS.md](./packages/research/rules/AGENTS.md) | [README.md](./packages/research/README.md) | [plugin.json](./packages/research/plugin.json) |
| [packages/secrets/](./packages/secrets/) | `@tupynambalucas-dev/plugin-secrets` | [rules/AGENTS.md](./packages/secrets/rules/AGENTS.md) | [README.md](./packages/secrets/README.md) | [plugin.json](./packages/secrets/plugin.json) |
| [packages/web/](./packages/web/) | `@tupynambalucas-dev/plugin-web` | [rules/AGENTS.md](./packages/web/rules/AGENTS.md) | [README.md](./packages/web/README.md) | [plugin.json](./packages/web/plugin.json) |

## Architecture & Conventions

1. **Self-Contained Plugin Structure**:
   - `plugin.json`: Authoritative manifest declaring `$schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json"`.
   - `skills/`: Modular agent skills with `SKILL.md` frontmatter and progressive disclosure matching directory names.
   - `rules/AGENTS.md`: Mandatory domain rules and Autonomous Domain Mandates loaded unconditionally when the plugin is active.
   - `references/`: Supporting documentation, schemas, and specifications.
2. **Sovereign Two-Tier Launcher MCP Integration**:
   - Native Antigravity: `mcp_config.json` targeting `./scripts/launcher.cjs`.
   - Cross-vendor Agent Plugins 1.0.0: `mcp.json` with explicit `"type": "stdio"` targeting `./scripts/launcher.cjs`.
   - **Three-Layer Resolution (`resolveMcpLauncher()`)**: Plugin launchers resolve their target MCP server without external path assumptions: (1) standalone `@tupynambalucas-dev/mcp-<name>` package, (2) umbrella package `mcp/servers/<name>/scripts/launcher.cjs` (spawning self-contained `dist/bin.cjs`), or (3) monorepo sibling directory. When `MESH_PROFILE=cluster` or `CORTEX_GATEWAY_ENABLED=true`, launchers route to the Kubernetes Cortex Gateway via `mcp-remote`.
   - **Dynamic Browser Execution**: `web` and `appsheet` delegate Playwright operations to `@tupynambalucas-dev/mcp-playwright/scripts/launcher.cjs`, which runs the local bundle when `playwright` is installed or falls back resiliently to `@playwright/mcp@0.0.84` in unbundled consumers.
3. **Strict Validation**:
   - Every domain plugin MUST pass `agy plugin validate <dir> --strict` (or `pnpm plugins:validate` from the monorepo root) with zero errors and zero warnings.

## Operational Guardrails

- MUST NOT introduce circular references between plugins or rely on relative paths outside the plugin or umbrella package hierarchy.
- MUST keep all skills single-responsibility and bounded to their respective domain.
- MUST preserve the Zero-Emoji Invariant across all documentation and rule files.
