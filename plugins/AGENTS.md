<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the plugins bounded context of agent-mesh. If you have not read "../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# Domain Plugins Subsystem Agent Context Router

Layer-2 context router for all 20 Antigravity and Claude Code domain plugins in `plugins/packages/*`. Individual plugins are governed here and by their conditional `rules/<plugin>.md` files (no per-plugin `AGENTS.md`).

## Verification Commands (Commands-First)

```bash
pnpm plugins:audit-tokens
pnpm plugins:validate
pnpm plugins:build
```

## Packages Directory Layout

| Plugin Directory | NPM Package Name | Domain Rules | Documentation | Manifest |
| :--- | :--- | :--- | :--- | :--- |
| [packages/appsheet/](./packages/appsheet/) | `@tupynambalucas-dev/plugin-appsheet` | [rules/appsheet.md](./packages/appsheet/rules/appsheet.md) | [README.md](./packages/appsheet/README.md) | [plugin.json](./packages/appsheet/plugin.json) |
| [packages/atelier/](./packages/atelier/) | `@tupynambalucas-dev/plugin-atelier` | [rules/AGENTS.md](./packages/atelier/rules/AGENTS.md) | [README.md](./packages/atelier/README.md) | [plugin.json](./packages/atelier/plugin.json) |
| [packages/cloudflare/](./packages/cloudflare/) | `@tupynambalucas-dev/plugin-cloudflare` | [rules/cloudflare.md](./packages/cloudflare/rules/cloudflare.md) | [README.md](./packages/cloudflare/README.md) | [plugin.json](./packages/cloudflare/plugin.json) |
| [packages/communications/](./packages/communications/) | `@tupynambalucas-dev/plugin-communications` | [rules/communications.md](./packages/communications/rules/communications.md) | [README.md](./packages/communications/README.md) | [plugin.json](./packages/communications/plugin.json) |
| [packages/discord/](./packages/discord/) | `@tupynambalucas-dev/plugin-discord` | [rules/discord.md](./packages/discord/rules/discord.md) | [README.md](./packages/discord/README.md) | [plugin.json](./packages/discord/plugin.json) |
| [packages/docusaurus/](./packages/docusaurus/) | `@tupynambalucas-dev/plugin-docusaurus` | [rules/docusaurus.md](./packages/docusaurus/rules/docusaurus.md) | [README.md](./packages/docusaurus/README.md) | [plugin.json](./packages/docusaurus/plugin.json) |
| [packages/gcp/](./packages/gcp/) | `@tupynambalucas-dev/plugin-gcp` | [rules/gcp.md](./packages/gcp/rules/gcp.md) | [README.md](./packages/gcp/README.md) | [plugin.json](./packages/gcp/plugin.json) |
| [packages/github-actions/](./packages/github-actions/) | `@tupynambalucas-dev/plugin-github-actions` | [rules/github-actions.md](./packages/github-actions/rules/github-actions.md) | [README.md](./packages/github-actions/README.md) | [plugin.json](./packages/github-actions/plugin.json) |
| [packages/github-flow/](./packages/github-flow/) | `@tupynambalucas-dev/plugin-github-flow` | [rules/github-flow.md](./packages/github-flow/rules/github-flow.md) | [README.md](./packages/github-flow/README.md) | [plugin.json](./packages/github-flow/plugin.json) |
| [packages/github-org/](./packages/github-org/) | `@tupynambalucas-dev/plugin-github-org` | [rules/github-org.md](./packages/github-org/rules/github-org.md) | [README.md](./packages/github-org/README.md) | [plugin.json](./packages/github-org/plugin.json) |
| [packages/github-releases/](./packages/github-releases/) | `@tupynambalucas-dev/plugin-github-releases` | [rules/github-releases.md](./packages/github-releases/rules/github-releases.md) | [README.md](./packages/github-releases/README.md) | [plugin.json](./packages/github-releases/plugin.json) |
| [packages/github-repo/](./packages/github-repo/) | `@tupynambalucas-dev/plugin-github-repo` | [rules/github-repo.md](./packages/github-repo/rules/github-repo.md) | [README.md](./packages/github-repo/README.md) | [plugin.json](./packages/github-repo/plugin.json) |
| [packages/google-admin/](./packages/google-admin/) | `@tupynambalucas-dev/plugin-google-admin` | [rules/google-admin.md](./packages/google-admin/rules/google-admin.md) | [README.md](./packages/google-admin/README.md) | [plugin.json](./packages/google-admin/plugin.json) |
| [packages/gwork/](./packages/gwork/) | `@tupynambalucas-dev/plugin-gwork` | [rules/gwork.md](./packages/gwork/rules/gwork.md) | [README.md](./packages/gwork/README.md) | [plugin.json](./packages/gwork/plugin.json) |
| [packages/identity/](./packages/identity/) | `@tupynambalucas-dev/plugin-identity` | [rules/identity.md](./packages/identity/rules/identity.md) | [README.md](./packages/identity/README.md) | [plugin.json](./packages/identity/plugin.json) |
| [packages/meta/](./packages/meta/) | `@tupynambalucas-dev/plugin-meta` | [rules/meta.md](./packages/meta/rules/meta.md) | [README.md](./packages/meta/README.md) | [plugin.json](./packages/meta/plugin.json) |
| [packages/profile/](./packages/profile/) | `@tupynambalucas-dev/plugin-profile` | [rules/profile.md](./packages/profile/rules/profile.md) | [README.md](./packages/profile/README.md) | [plugin.json](./packages/profile/plugin.json) |
| [packages/research/](./packages/research/) | `@tupynambalucas-dev/plugin-research` | [rules/research.md](./packages/research/rules/research.md) | [README.md](./packages/research/README.md) | [plugin.json](./packages/research/plugin.json) |
| [packages/secrets/](./packages/secrets/) | `@tupynambalucas-dev/plugin-secrets` | [rules/secrets.md](./packages/secrets/rules/secrets.md) | [README.md](./packages/secrets/README.md) | [plugin.json](./packages/secrets/plugin.json) |
| [packages/web/](./packages/web/) | `@tupynambalucas-dev/plugin-web` | [rules/web.md](./packages/web/rules/web.md) | [README.md](./packages/web/README.md) | [plugin.json](./packages/web/plugin.json) |

## Operational Guardrails

- **Rule Filename Invariant**: Only `atelier/rules/AGENTS.md` is always-on; ALL other plugins MUST use `rules/<plugin>.md` with conditional `trigger: glob` or `trigger: model_decision` frontmatter.
- **Two-Tier Launchers**: Native Antigravity uses `mcp_config.json`; Agent Plugins 1.0.0 uses `mcp.json` (`"type": "stdio"`), both invoking `./scripts/launcher.cjs`.
- **Strict Validation**: Every plugin MUST pass `pnpm plugins:validate` and `pnpm plugins:audit-tokens` with zero warnings.

## Required Skills

- `plugin-architect`, `skill-architect`, `rule-architect`, `hook-architect`, `router-architect`.
