# Cloudflare Domain Plugin (`@tupynambalucas-dev/plugin-cloudflare`)

Enterprise Antigravity and Claude Code domain plugin for Cloudflare platform architecture, Workers, storage bindings (D1, R2, KV, Durable Objects, Queues, Workflows), AI Gateway, and Cloudflare One Zero Trust, backed by Cloudflare's managed Code Mode API MCP server.

---

## 1. Overview

`@tupynambalucas-dev/plugin-cloudflare` combines 24 curated upstream Cloudflare engineering skills (adapted from `cloudflare/skills` under `Apache-2.0` to pass strict 24 KB / 500-line progressive-disclosure validation) plus 5 organization-authored local skills (`cloudflare-mcp-operator`, `cloudflare-email-sending-operator`, `cloudflare-email-routing-operator`, `cloudflare-api-token-architect`, `cloudflare-token-admin-operator`) with a sovereign zero-leak authentication bridge (`scripts/launcher.cjs`) to Cloudflare's Code Mode MCP server (`https://mcp.cloudflare.com/mcp`), exposing over 2,500 Cloudflare API endpoints in ~1,000 context tokens alongside official `cf` CLI fallback and Tier-2 admin token workflows.

---

## 2. Modular Skills Catalog

| Skill | Primary Focus |
| :--- | :--- |
| [**`cloudflare`**](./skills/cloudflare/SKILL.md) | Architecture discovery router mapping application requirements to Cloudflare products, CLIs, and HTTP error diagnostics. |
| [**`cf-cli`**](./skills/cf-cli/SKILL.md) | Official `cf` CLI operations (`cf cli search`, `cf schema`, `--dry-run`, `cloudflare.config.ts`) and `cf` vs. Wrangler selection. |
| [**`wrangler`**](./skills/wrangler/SKILL.md) | Deploying and managing Workers, KV, R2, D1, Vectorize, Queues, Secrets, and Workflows in Wrangler projects. |
| [**`cloudflare-app-bootstrap`**](./skills/cloudflare-app-bootstrap/SKILL.md) | Bootstrapping local bindings, secrets, resource provisioning, type generation, and local verification. |
| [**`workers-best-practices`**](./skills/workers-best-practices/SKILL.md) | Production Worker authoring, runtime API patterns, observability, compatibility dates, and code review. |
| [**`workers-development`**](./skills/workers-development/SKILL.md) | Local Explorer debugging, binding inspection, execution traces, and structured logs. |
| [**`workers-profiling`**](./skills/workers-profiling/SKILL.md) | Profiling CPU execution time and memory allocation hotspots in deployed Workers and Durable Objects. |
| [**`durable-objects`**](./skills/durable-objects/SKILL.md) | Stateful coordination, RPC, SQLite storage transactions, alarms, and WebSockets. |
| [**`agents-sdk`**](./skills/agents-sdk/SKILL.md) | Stateful AI agents with SQLite state, scheduling, RPC, remote MCP servers, and container harnesses. |
| [**`artifacts`**](./skills/artifacts/SKILL.md) | Versioned file trees, Git-compatible repositories, and agent workspace checkpoints on Cloudflare Artifacts. |
| [**`flagship`**](./skills/flagship/SKILL.md) | Feature flags, progressive percentage rollouts, and targeted release evaluation with Cloudflare Flagship. |
| [**`frameworks-on-cloudflare`**](./skills/frameworks-on-cloudflare/SKILL.md) | Deploying Astro, SvelteKit, React Router, TanStack Start, Nuxt, Hono, and SPAs on Workers. |
| [**`nextjs-on-cloudflare`**](./skills/nextjs-on-cloudflare/SKILL.md) | Deploying Next.js applications on Workers using `vinext`. |
| [**`sandbox-next`**](./skills/sandbox-next/SKILL.md) | Isolated Linux code execution environments on `@cloudflare/sandbox@next`. |
| [**`sandbox-stable`**](./skills/sandbox-stable/SKILL.md) | Maintaining applications on the stable `@cloudflare/sandbox` package. |
| [**`sandbox-migrate-to-next`**](./skills/sandbox-migrate-to-next/SKILL.md) | Migrating existing Sandbox applications from stable to `@cloudflare/sandbox@next`. |
| [**`basin`**](./skills/basin/SKILL.md) | Analytics pipelines, Iceberg catalogs, and SQL queries with Basin Pipelines, Basin Catalog, and Basin SQL. |
| [**`k2`**](./skills/k2/SKILL.md) | Durable K2 event streams with HTTP/Worker producers and subscription consumers. |
| [**`cloudflare-email-service`**](./skills/cloudflare-email-service/SKILL.md) | Transactional Email Sending, Email Routing, and inbound Email Workers. |
| [**`cloudflare-email-sending-operator`**](./skills/cloudflare-email-sending-operator/SKILL.md) | Domain onboarding, SPF/DKIM/DMARC DNS verification, transactional dispatch, quotas, and suppression management for Cloudflare Email Sending via Code Mode MCP and Wrangler. |
| [**`cloudflare-email-routing-operator`**](./skills/cloudflare-email-routing-operator/SKILL.md) | Managing Cloudflare Email Routing rules, catch-all rules, destination addresses, and subaddressing via Code Mode MCP. |
| [**`cloudflare-api-token-architect`**](./skills/cloudflare-api-token-architect/SKILL.md) | Enterprise Cloudflare API token naming (`ci-`, `ops-`, `admin-`, `app-`, `audit-`), Per-Worker/Workflows scopes, and GitHub/Infisical mapping. |
| [**`cloudflare-token-admin-operator`**](./skills/cloudflare-token-admin-operator/SKILL.md) | Org Admin lifecycle management of Account API Tokens (`create`, `update`, `roll`, `delete`) via `cf` CLI using 2-Tier Infisical-first (`/admin/cloudflare`) with OAuth fallback and zero-leak piping. |
| [**`cloudflare-mcp-operator`**](./skills/cloudflare-mcp-operator/SKILL.md) | Code Mode API MCP execution (`search`, `execute`, `docs`, `whoami`), Email Routing/Sending REST automation, and token permission diagnostics. |
| [**`turnstile-spin`**](./skills/turnstile-spin/SKILL.md) | Implementing and validating Cloudflare Turnstile widgets and server-side Siteverify integration. |
| [**`web-perf`**](./skills/web-perf/SKILL.md) | Auditing Core Web Vitals (FCP, LCP, TBT, CLS), render-blocking chains, and edge caching. |
| [**`cloudflare-one`**](./skills/cloudflare-one/SKILL.md) | Zero Trust Access, Gateway, WARP, Cloudflare Tunnel, Magic WAN, DLP, CASB, and service tokens. |
| [**`cloudflare-one-migrations`**](./skills/cloudflare-one-migrations/SKILL.md) | Migrating Zscaler, Palo Alto, and legacy VPN/SWG policies to Cloudflare One. |
| [**`gateway-workers`**](./skills/gateway-workers/SKILL.md) | Authoring Workers invoked by Gateway HTTP Forward policies. |

---

## 3. Directory Layout

- [plugin.json](./plugin.json): Agent Plugins 1.0.0 manifest declaring identity, version, author, and keywords.
- [package.json](./package.json): Workspace package manifest (`@tupynambalucas-dev/plugin-cloudflare`) and `sync:upstream` script.
- [rules/cloudflare.md](./rules/cloudflare.md): Conditional Cloudflare domain rules, `cf` vs. `wrangler` CLI invariants, Email Routing/Sending token guardrails, and destructive confirmation gate.
- [scripts/launcher.cjs](./scripts/launcher.cjs): Sovereign MCP launcher bridging local Stdio to `https://mcp.cloudflare.com/mcp` with zero-leak Bearer token injection and Cortex Gateway cluster failover.
- [scripts/sync-upstream.cjs](./scripts/sync-upstream.cjs): Deterministic synchronizer fetching `cloudflare/skills`, enforcing the 24 KB body ceiling, and sanitizing markdown links.
- [references/README.md](./references/README.md): Upstream commit provenance and progressive-disclosure curation matrix.
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio MCP binding targeting `./scripts/launcher.cjs`.
- [mcp_config.json](./mcp_config.json): Native Antigravity MCP binding targeting `./scripts/launcher.cjs`.
- [CHANGELOG.md](./CHANGELOG.md): Symmetrical release history for `@tupynambalucas-dev/plugin-cloudflare`.
- [LICENSE](./LICENSE): Apache License 2.0 governing package and upstream skill assets.

---

## 4. Prerequisites & Required Installations

Before using `@tupynambalucas-dev/plugin-cloudflare` locally, install the required toolchain on your workstation (Windows host or corporate WSL2 distribution):

| Tool | Minimum Version | Required For | Official Installation Command |
| :--- | :---: | :--- | :--- |
| **Node.js** | `>= 22.18` | Running `scripts/launcher.cjs`, `cf` CLI, and `wrangler` *(Bun is unsupported for `cloudflare.config.ts`)* | `winget install OpenJS.NodeJS.LTS` *(or WSL2 `foundation` base image)* |
| **Cloudflare CLI (`cf`)** | `>= 0.15` | Level-2 fallback CLI, `cloudflare.config.ts` projects, and Tier-2 Admin Token lifecycle (`cf accounts tokens *`) | `npm install --global cf && cf telemetry disable` *(NEVER install `cf` via Scoop/Chocolatey — collides with Cloud Foundry CLI)* |
| **Infisical CLI (`infisical`)** | `>= 0.31` | Zero-leak secret resolution (`launcher.cjs` fallback) and Tier-2 break-glass injection (`/admin/cloudflare`) | `scoop install infisical` *(Windows)* or official `.deb` repo *(WSL2)* |
| **GitHub CLI (`gh`)** | `>= 2.60` | Piping newly created/rolled `ci-*` tokens directly to repository secrets (`gh secret set`) without plaintext echo | `scoop install gh` *(Windows)* or `apt install gh` *(WSL2)* |
| **Wrangler (`wrangler`)** | `>= 4.x` *(project devDep)* | Level-3 legacy CLI for existing `wrangler.{jsonc,json,toml}` Workers (`dev`, `deploy`, `tail`, `secret put`) | Installed per project via `pnpm install` *(invoke with `pnpm exec wrangler`)* |

---

## 5. Step-by-Step Setup & Usage Guide

### Step 1: Install and Verify the Local Toolchain

Run the commands below once on your workstation to install the official Cloudflare CLI (which exposes both `cf` and `cloudflare` binaries) and disable anonymous telemetry:

```bash
npm install --global cf
cf telemetry disable
cf --version
cloudflare --version
```

> [!NOTE]
> If another binary named `cf` (such as Cloud Foundry CLI) already exists earlier in your `PATH`, invoke **`cloudflare`** instead — both commands run the exact same official Cloudflare CLI.

### Step 2: Configure Tier-1 Everyday MCP Credentials (`ops-agent-mesh-mcp-cloudflare`)

The sovereign launcher (`scripts/launcher.cjs`) resolves credentials automatically in three tiers: process environment -> ancestor `.env` -> Infisical CLI fallback.

1. Create a Cloudflare **Account API Token (`cfat_*`)** named **`ops-agent-mesh-mcp-cloudflare`** (`90 days` expiration, **Client IP Address Filtering: OFF**) with the High-Freedom Operational permissions below:

| Scope | Permission | Level |
| :--- | :--- | :--- |
| **Account (`Entire account`)** | `Account Settings`, `Account Analytics`, `Audit Logs` | `Read` |
| **Account** | `Workers Scripts`, `Workers Observability`, `Cloudflare Pages`, `Queues`, `Workers R2 Storage`, `D1`, `Workers KV Storage` | `Edit` |
| **Account** | `Email Sending`, `Email Routing Addresses`, `Access: Apps and Policies`, `Cloudflare Tunnel` | `Edit` |
| **Zone (`All zones` or target domain)** | `Zone` | `Read` |
| **Zone** | `Zone Settings`, `DNS`, `Workers Routes`, `Email Routing Rules`, `SSL and Certificates`, `Zone WAF` | `Edit` |
| **Zone** | `Cache Purge` | `Purge` |

2. Save `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in Infisical (`Agent Mesh & AI Tooling` -> `/cloudflare`) and/or your git-ignored local `org/.env`.

> [!CAUTION]
> **Hard Security Ceiling (Never Grant to Tier-1 `ops-*` Tokens):** Never grant `Account API Tokens: Write`, `Account Members: Write`, `Super Administrator`, `Billing: Write`, or `Account Settings: Write` to `ops-agent-mesh-mcp-cloudflare`. Global API Keys (`cfk_*`) and Client IP Address Filtering are also unsupported by `https://mcp.cloudflare.com/mcp`.

### Step 3: Configure Tier-2 Org Admin Token Management (Optional — Org Admins Only)

To create, inspect, edit policies (e.g., resolving Workflows `code: 10105`), roll, or revoke Cloudflare Account API Tokens from the terminal via `cloudflare-token-admin-operator`:

1. **Primary Mode (Infisical-First Break-Glass — Recommended)**:
   - Create an Account API Token named **`admin-org-cloudflare-tokens`** (`cfat_*`, **`30 days`** expiration, IP Filtering `OFF`) with **only** `Account -> Account API Tokens: Write`, `Account -> Account Settings: Read`, and `Zone (All zones) -> Zone: Read`.
   - Save `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` **exclusively** in Infisical project **`Organization & Identity`** (`tupynambalucas-org`, project ID `f61e132a-5c83-4ef1-92af-52c469acecf5`) -> `prod` -> `/admin/cloudflare` *(never in `.env` or GitHub Actions)*.
   - Run admin commands on-demand:
     ```bash
     infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- cf accounts tokens list
     ```
2. **Fallback Mode (Interactive OAuth Profile)**:
   - Because ambient `CLOUDFLARE_API_TOKEN` overrides `--profile`, run inside a clean subshell without `CLOUDFLARE_API_TOKEN`:
     ```bash
     # Bash / WSL2
     env -u CLOUDFLARE_API_TOKEN cf auth create org-admin
     env -u CLOUDFLARE_API_TOKEN cf --profile org-admin accounts tokens list
     ```
     ```powershell
     # Windows PowerShell
     powershell -NoProfile -Command "Remove-Item Env:CLOUDFLARE_API_TOKEN -ErrorAction SilentlyContinue; cf auth create org-admin"
     powershell -NoProfile -Command "Remove-Item Env:CLOUDFLARE_API_TOKEN -ErrorAction SilentlyContinue; cf --profile org-admin accounts tokens list"
     ```

### Step 4: Activate the Plugin in Your AI Harness

#### Antigravity (`agy`) — External Repositories (Umbrella Package)

```json
{
  "entries": [
    {
      "path": "node_modules/@tupynambalucas-dev/agent-mesh/plugins/packages",
      "include_only": ["cloudflare"]
    }
  ]
}
```

#### Antigravity (`agy`) — Meta-Repository Root (`org`)

```json
{
  "entries": [
    { "path": "agent-mesh/plugins/packages/cloudflare" }
  ]
}
```

#### Claude Code

```bash
/plugin install cloudflare@tupynambalucas-dev
```

### Step 5: Verify Setup and Operate with the 3-Level Fallback Ladder

| Level | Tool | When to Use | Quick Verification |
| :---: | :--- | :--- | :--- |
| **1 (Primary)** | **Code Mode MCP** (`https://mcp.cloudflare.com/mcp`) | Multi-step Cloudflare REST/GraphQL inspection, Email Routing/Sending, DNS, Workers V2 tags/renames | Call `whoami` -> returns `account:<ACCOUNT_ID>` |
| **2 (Fallback & Admin)** | **`cf` CLI** (`cf` / `cloudflare`) | MCP fallback, `cloudflare.config.ts` projects, and Tier-2 Token Admin (`cloudflare-token-admin-operator`) | `cf schema accounts tokens create` and `--dry-run` |
| **3 (Legacy Workers)** | **`wrangler`** | Existing `wrangler.{jsonc,json,toml}` Workers (`dev`, `deploy`, `tail`, `secret put`) — never run `cf deploy` before `cf migrate` | `pnpm exec wrangler --version` |

### Environment Variables Reference

| Variable | Required | Description |
| :--- | :--- | :--- |
| `CLOUDFLARE_API_TOKEN` | Recommended (unattended auth) | Tier-1 **Account API Token (`cfat_*`)** (requires `Account -> Account Settings -> Read`) or **User API Token (`cfut_*`)** (only for products incompatible with `cfat_*`, such as Turnstile/Registrar). |
| `CLOUDFLARE_ACCOUNT_ID` | Optional | Default Cloudflare Account ID for `cf` CLI, Wrangler, and multi-account `execute()` calls. |
| `CF_SEND_TELEMETRY` | Recommended (`false`) | Disables anonymous `cf` CLI usage telemetry in local shells and CI workflows. |
| `CLOUDFLARE_MCP_URL` | Optional | Remote MCP endpoint override (defaults to `https://mcp.cloudflare.com/mcp`). |
| `CLOUDFLARE_CODE_MODE` | Optional | Set to `false` to disable Code Mode and expose ~3,000 direct tools (`?codemode=false`). Defaults to `true`. |
| `MESH_PROFILE` | Optional | Set to `cluster` (or `CORTEX_GATEWAY_ENABLED=true`) to route via Cortex Gateway; defaults to `local` native Streamable HTTP bridge. |
| `CORTEX_GATEWAY_URL` | Optional | Envoy AgentGateway cluster URL (defaults to `http://localhost:8080`). |

---

## 6. Domain Rules & Autonomous Mandate

> [!IMPORTANT]
> **Autonomous Domain Mandate (Rule 0):**
> When requested to architect, scaffold, configure, deploy, debug, secure, or query Cloudflare services (Workers, Pages, D1, R2, KV, Durable Objects, Queues, Workflows, Workers AI, Email Service / Email Routing / Email Sending, DNS, WAF, Turnstile, or Cloudflare One), the agent MUST autonomously engage the Cloudflare skills and Code Mode MCP server (`search`, `execute`, `docs`, `whoami`) without waiting for explicit tool invocations from the user.

---

## 7. License

Licensed under the [Apache License 2.0](./LICENSE). Upstream skills adapted from [`cloudflare/skills`](https://github.com/cloudflare/skills) (Copyright Cloudflare, Inc., Apache-2.0); monorepo integration and sovereign launcher Copyright (c) 2026 tupynambalucas.dev.
