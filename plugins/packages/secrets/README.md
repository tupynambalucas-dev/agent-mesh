# Secrets Domain Plugin (`@tupynambalucas-dev/plugin-secrets`)

Enterprise Antigravity and Claude Code domain plugin for secret management, Infisical Cloud multi-project vault operations, Infisical CLI Admin/Developer workflows, Universal Auth / OIDC machine identities, and zero-downtime credential rotation.

---

## 1. Overview

`@tupynambalucas-dev/plugin-secrets` enforces organizational secret hygiene, zero plaintext leakage, strict dev/prod environment isolation, Free Plan 5-identity / 4-project governance, Dual CLI operation (Admin vs. Developer vs. Agent), and Kubernetes `InfisicalSecret` Custom Resource synchronization.

---

## 2. Modular Skills Catalog

| Skill | Primary Focus | Tools & Targets |
| :--- | :--- | :--- |
| [**`infisical-vault-operator`**](./skills/infisical-vault-operator/SKILL.md) | Manages secrets across the 4 Infisical Cloud domain projects, folders, and environments via MCP. | `infisical` MCP server (`infisical_*`). |
| [**`infisical-cli-runtime`**](./skills/infisical-cli-runtime/SKILL.md) | Operates the local Infisical CLI (`v0.45.15+`) across Admin (`--profile admin`), Developer, and Agent Headless modes (`infisical secrets-manager run`, `.infisical.yaml` v1 bindings, profiles, folders). | Local `infisical` CLI & `.infisical.yaml`. |
| [**`secret-leak-scanner`**](./skills/secret-leak-scanner/SKILL.md) | Runs pre-commit and git-history secret leak scans using Infisical CLI (`infisical scan`). | Local `infisical scan` & git hooks. |
| [**`secret-rotation-operator`**](./skills/secret-rotation-operator/SKILL.md) | Orchestrates zero-downtime secret rotation, regenerates GitHub App private keys, rotates database credentials, and synchronizes Kubernetes InfisicalSecret custom resources. | Infisical REST API and rotation runbooks. |
| [**`env-template-architect`**](./skills/env-template-architect/SKILL.md) | Authors and audits enterprise `.env.example`, `.env.*.example` (`development`, `staging`, `prod`), and `.dev.vars.example` templates plus universal root `.gitignore` Zero-`.env`-Commit rules. | Repository `.env*.example`, `.gitignore`, Vite & Turborepo configs. |

---

## 3. Directory Layout

- [plugin.json](./plugin.json): Agent Plugins 1.0.0 manifest declaring identity, version, author, and keywords.
- [rules/secrets.md](./rules/secrets.md): Active domain rules, zero plaintext leakage invariant, `.infisical.yaml` GitHub Flow safety, Dual CLI & Machine Identity standards, and Free Plan 5-identity / 4-project budget invariant.
- [scripts/launcher.cjs](./scripts/launcher.cjs): Sovereign plugin MCP launcher resolving `@tupynambalucas-dev/mcp-infisical` across standalone, umbrella, and monorepo installations.
- [skills/infisical-vault-operator/SKILL.md](./skills/infisical-vault-operator/SKILL.md): Multi-project Infisical vault management and secret querying via MCP.
- [skills/infisical-cli-runtime/SKILL.md](./skills/infisical-cli-runtime/SKILL.md): Infisical CLI Admin, Developer, and Agent Headless operation, `.infisical.yaml` bindings, and in-memory secret injection.
- [skills/secret-leak-scanner/SKILL.md](./skills/secret-leak-scanner/SKILL.md): Pre-commit and git-history secret leak scanning via Infisical CLI.
- [skills/secret-rotation-operator/SKILL.md](./skills/secret-rotation-operator/SKILL.md): Zero-downtime secret rotation and credential regeneration.
- [skills/env-template-architect/SKILL.md](./skills/env-template-architect/SKILL.md): Enterprise `.env*.example` / `.dev.vars.example` authoring and universal root `.gitignore` Zero-`.env`-Commit enforcement.
- [references/infisical-rest-api-v1-schema.md](./references/infisical-rest-api-v1-schema.md): Infisical REST API v1 endpoint schemas.
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio bindings for `@tupynambalucas-dev/mcp-infisical`.
- [mcp_config.json](./mcp_config.json): Native Antigravity MCP router bindings targeting `./scripts/launcher.cjs`.

---

## 4. Configuration

The underlying MCP server and CLI workflows consumed by this plugin use the following environment variables:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `INFISICAL_UNIVERSAL_AUTH_CLIENT_ID` | Yes (for Agent MCP/CLI) | Client ID for `tupynambalucas-agent-operator` (fallback: `INFISICAL_CLIENT_ID`). |
| `INFISICAL_UNIVERSAL_AUTH_CLIENT_SECRET` | Yes (for Agent MCP/CLI) | Client Secret for `tupynambalucas-agent-operator` (fallback: `INFISICAL_CLIENT_SECRET`). |
| `INFISICAL_DEV_CLIENT_ID` | Optional (for Dev CLI) | Client ID for `tupynambalucas-developer-operator` (least-privilege local dev & `ecosystem/`). |
| `INFISICAL_DEV_CLIENT_SECRET` | Optional (for Dev CLI) | Client Secret for `tupynambalucas-developer-operator`. |
| `INFISICAL_PROJECT_ID` | Optional | Default target Infisical Project ID (multi-project calls pass explicit `projectId`). |
| `INFISICAL_HOST_URL` | Optional | Infisical instance URL (defaults to `https://app.infisical.com`). |
| `MESH_PROFILE` | Optional | Set to `cluster` (or `CORTEX_GATEWAY_ENABLED=true`) to route via Cortex Gateway; defaults to `local` sovereign bundle execution. |
| `CORTEX_GATEWAY_URL` | Optional | Envoy AgentGateway cluster URL (defaults to `http://localhost:8080`). |

---

## 5. Usage & Activation

### Antigravity (`agy`) — External Repositories (Umbrella Package)

```json
{
  "entries": [
    {
      "path": "node_modules/@tupynambalucas-dev/agent-mesh/plugins/packages",
      "include_only": ["secrets"]
    }
  ]
}
```

### Antigravity (`agy`) — Meta-Repository Root (`org`)

```json
{
  "entries": [
    { "path": "agent-mesh/plugins/packages/secrets" }
  ]
}
```

Or install globally via Antigravity CLI:

```bash
agy plugin install @tupynambalucas-dev/plugin-secrets
```

### Claude Code

```bash
/plugin install secrets@tupynambalucas-dev
```

---

## 6. Domain Rules & Autonomous Mandate

> [!IMPORTANT]
> **Autonomous Domain Mandate (Rule 0):**
> When requested to query, create, update, rotate, scan, or audit secrets, machine credentials, API tokens, Infisical CLI profiles, `.infisical.yaml` project configs, Infisical projects, `.env*.example` templates, or `.gitignore` secret exclusion rules, the agent MUST autonomously engage the Secrets skills (`infisical-vault-operator`, `infisical-cli-runtime`, `secret-leak-scanner`, `secret-rotation-operator`, `env-template-architect`) and tools (`infisical_*` MCP tools and `infisical` CLI) without waiting for explicit skill invocations from the user.
