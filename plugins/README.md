# Domain Plugins Subsystem (`plugins/`)

This directory houses the sovereign, modular domain plugins authored for the `tupynambalucas-dev` agent mesh.

---

## 1. Overview

Each domain plugin in `plugins/packages/*` is a self-contained unit bundling:
1. **Plugin Manifest (`plugin.json`)**: Declares the plugin identity, author, version, and keywords compliant with `agent-plugins.org` v1.0.0.
2. **Modular Skills (`skills/<skill_name>/SKILL.md`)**: Progressive-disclosure workflows and procedures adhering to the closed role vocabulary (`-operator`, `-architect`, `-auditor`).
3. **Domain Rules (`rules/AGENTS.md`)**: Always-on guidelines and Autonomous Domain Mandates (Rule 0) that instruct the agent to engage appropriate skills and tools automatically.
4. **Sovereign Tool Integrations (`mcp_config.json`, `mcp.json`, and `scripts/launcher.cjs`)**: Dual-mode bindings connecting the plugin to self-contained in-house MCP servers (`mcp/servers/*/dist/bin.cjs`) across both standalone umbrella installations (`node_modules/@tupynambalucas-dev/agent-mesh`) and local monorepo workspaces.

---

## 2. Plugin Matrix

| Plugin Directory | NPM Package Name | Skills Included | MCP Servers | Active Rules |
| :--- | :--- | :--- | :--- | :--- |
| [packages/appsheet/](./packages/appsheet/README.md) | `@tupynambalucas-dev/plugin-appsheet` | `appsheet-prompt-architect`<br>`appsheet-data-operator`<br>`appsheet-ui-architect` | `appsheet` (`mcp-appsheet`)<br>`playwright` (`mcp-playwright`) | AppSheet schema standards, primary keys, and auto-engagement. |
| [packages/atelier/](./packages/atelier/README.md) | `@tupynambalucas-dev/plugin-atelier` | `router-architect`<br>`skill-architect`<br>`rule-architect`<br>`hook-architect`<br>`plugin-architect`<br>`plan-architect` | *(none)* | AI Agent Mesh engineering, context routing, and governance. |
| [packages/cloudflare/](./packages/cloudflare/README.md) | `@tupynambalucas-dev/plugin-cloudflare` | `cloudflare`<br>`cf-cli`<br>`wrangler`<br>`workers-best-practices`<br>`durable-objects`<br>`agents-sdk`<br>`cloudflare-one` *(+17 skills)* | `cloudflare` (`mcp.cloudflare.com` Code Mode) | Cloudflare Workers, storage bindings, Zero Trust, `cf` vs. Wrangler CLI selection, and API token hygiene. |
| [packages/docusaurus/](./packages/docusaurus/README.md) | `@tupynambalucas-dev/plugin-docusaurus` | `docusaurus-architect`<br>`docusaurus-mdx-architect`<br>`docusaurus-auditor` | *(none)* | Diataxis quadrants, MDX v3 parser compliance, Crowdin isolation. |
| [packages/github-actions/](./packages/github-actions/README.md) | `@tupynambalucas-dev/plugin-github-actions` | `github-actions-operator` | `github-flow` (`mcp-github-flow`) | CI/CD automation engine, workflow authoring, composite actions, diagnostics. |
| [packages/github-flow/](./packages/github-flow/README.md) | `@tupynambalucas-dev/plugin-github-flow` | `github-flow-operator` | `github-flow` (`mcp-github-flow`) | Single-Branch GitHub Flow, Conventional Commits, SSH signing, PRs. |
| [packages/github-org/](./packages/github-org/README.md) | `@tupynambalucas-dev/plugin-github-org` | `github-org-operator`<br>`github-ruleset-operator`<br>`github-security-auditor` | `github-org` (`mcp-github-org`) | Organization RBAC, org rulesets, org secrets, Dependabot. |
| [packages/github-releases/](./packages/github-releases/README.md) | `@tupynambalucas-dev/plugin-github-releases` | `release-please-operator`, `changelog-cliff-operator`, `package-publish-operator` | `github-flow` (`mcp-github-flow`) | SemVer 2.0.0, Release Please Manifest Mode, git-cliff, Keep a Changelog curation, packages. |
| [packages/github-repo/](./packages/github-repo/README.md) | `@tupynambalucas-dev/plugin-github-repo` | `github-repo-architect`<br>`readme-architect`<br>`readme-auditor`<br>`monorepo-architect`<br>`community-health-architect`<br>`license-architect`<br>`github-standards-architect`<br>`mani-operator` | `github-org` (`mcp-github-org`) | Local repository infrastructure, CODEOWNERS, dependabot.yml, release.yml, local rulesets, README architecture, licensing, monorepos, and Mani. |
| [packages/gwork/](./packages/gwork/README.md) | `@tupynambalucas-dev/plugin-gwork` | `gwork-drive-operator`<br>`gwork-sheets-architect`<br>`gwork-docs-architect` | `gwork` (`mcp-gwork`) | Drive hierarchies, 1NF sheets modeling, typography rules. |
| [packages/identity/](./packages/identity/README.md) | `@tupynambalucas-dev/plugin-identity` | `app-manifest-architect`<br>`github-app-operator`<br>`discord-app-operator`<br>`gcloud-app-operator`<br>`identity-portal-dev`<br>`identity-pr-gates` | *(none)* | Multi-provider App SSOT (`github`, `gcloud`, `discord`, `meta`), Identity Portal, and 7-Gate PRs. |
| [packages/research/](./packages/research/README.md) | `@tupynambalucas-dev/plugin-research` | `documentation-researcher`<br>`web-deep-researcher` | `context7` (Upstream APIs)<br>`firecrawl` (`mcp-firecrawl`) | Autonomous documentation retrieval, source attribution. |
| [packages/secrets/](./packages/secrets/README.md) | `@tupynambalucas-dev/plugin-secrets` | `infisical-vault-operator`<br>`secret-rotation-operator` | `infisical` (`mcp-infisical`) | Universal Auth identity, zero plaintext leakage, env isolation. |
| [packages/web/](./packages/web/README.md) | `@tupynambalucas-dev/plugin-web` | `browser-operator`<br>`browser-auditor`<br>`web-extractor` | `playwright` (`mcp-playwright`)<br>`firecrawl` (`mcp-firecrawl`) | Dynamic browser modes (extension vs headless), ARIA snapshotting. |
| [packages/profile/](./packages/profile/README.md) | `@tupynambalucas-dev/plugin-profile` | `developer-profile-architect`<br>`developer-advancement-strategist`<br>`linkedin-profile-architect`<br>`linkedin-job-operator`<br>`linkedin-application-auditor`<br>`linkedin-outreach-operator` | `linkedin` (`mcp-linkedin`) | Dual-presence cohesion, GitHub profile README architecture, resume isolation, and LinkedIn Easy Apply gating. |
| [packages/personas/](./packages/personas/README.md) | `@tupynambalucas-dev/plugin-personas` | `persona-architect` *(+7 bundled custom agents in `agents/`)* | *(none)* | Primary chat concierge, specialist sparring personas, PII-safe chat export stylometry, and custom agent validation. |

---

## 3. Consumption Patterns

1. **External Repositories & Child Monorepos (`omnichannel`, `platform`, `docs`)**:
   Install `@tupynambalucas-dev/agent-mesh` via `pnpm-workspace.yaml` (`'github:tupynambalucas-dev/agent-mesh'`) and reference `"node_modules/@tupynambalucas-dev/agent-mesh/plugins/packages"` in `.agents/plugins.json` (with optional `"include_only"` filtering).
2. **Meta-Repository Root (`org`)**:
   Reference `"agent-mesh/plugins/packages"` directly in `org/.agents/plugins.json`.

---

## 4. Autonomous Plugin Activation

> [!TIP]
> Antigravity automatically ingests rules from `rules/AGENTS.md` when a plugin is enabled. Each plugin defines an **Autonomous Domain Mandate (Rule 0)** that instructs the agent to automatically activate its skills and MCP tools whenever a relevant prompt is received, without requiring the user to explicitly invoke specific tool names.

---

## 5. Validation

Every plugin must strictly pass Antigravity validation:

```bash
# Validate all plugins
pnpm plugins:validate

# Validate a single plugin
agy plugin validate plugins/packages/<plugin-name> --strict
```
