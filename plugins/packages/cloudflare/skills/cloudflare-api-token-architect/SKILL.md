---
name: cloudflare-api-token-architect
description: "Designs enterprise Cloudflare API token naming, Per-Worker least-privilege scopes, and GitHub/Infisical secret mapping."
---

# Cloudflare API Token Architect (`cloudflare-api-token-architect`)

Authoritative standard for naming, scoping, vaulting, and rotating Cloudflare API tokens across `tupynambalucas-dev` repositories and CI/CD pipelines.

## 1. Atomic Token Principle (1 Token = 1 Principal / 1 Service)

- **Never share one generic token across repositories or unrelated services.**
- **Always use Account-Owned API Tokens (`cfat_*`)** for CI/CD, automation, and MCP control planes (durable service principals, scannable by GitHub Secret Scanning).
- **Use User API Tokens (`cfut_*`) ONLY** when a Cloudflare product explicitly rejects Account Tokens (currently Turnstile management API or Workers Builds API).
- **Never use Global API Keys (`cfk_*`)** or IP Address Filtering on GitHub Actions / `mcp.cloudflare.com/mcp`.

## 2. Canonical Enterprise Naming Convention

Map every deployable Cloudflare project and API token deterministically from its monorepo Bounded Context (`<repo>/<context>/<component>`):

- **Cloudflare Worker / Pages (`<= 45` chars, RFC 1035 DNS label `[a-z0-9-]`)**: `<brand>-<context>[-<component>]` (e.g., `tupynambalucas-identity-portal`, `tupynambalucas-communications-notifications`, `tupynambalucas-docs`), tagged via Workers V2 API with `["repo:<repo>", "context:<context>", "tier:edge"]`.
- **Cloudflare API Token (`<= 48` chars, lowercase kebab-case)**: `<plane>-<repo-or-scope>-<context>[-<component>]-<action>`.

| Plane | Cloudflare Token Name Pattern | TTL | GitHub Actions Secret Name | Infisical Vault Path |
| :--- | :--- | :---: | :--- | :--- |
| **CI/CD Deploy** | `ci-<repo>-<context>[-<component>]-deploy` | `90 days` | `CLOUDFLARE_<CONTEXT>[_<COMPONENT>]_API_TOKEN` | `/<context>/<component>` |
| **MCP / Everyday Ops** | `ops-<scope>-<tool>` | `90 days` | *(Local / Infisical only — never in CI)* | `Agent Mesh & AI Tooling` `/cloudflare` |
| **Tier-2 Token Admin** | `admin-<scope>-<resource>` | `30 days` | *(Break-glass Infisical only — never in `.env` or CI)* | `Organization & Identity` `/admin/cloudflare` |
| **Runtime App** | `app-<context>-<capability>` | `180 days` | *(Worker Secret — never in GitHub Actions)* | `/<context>/<component>` |
| **Audit / RO** | `audit-<scope>-readonly` | `180 days` | `CLOUDFLARE_<SCOPE>_READ_TOKEN` | `/security/audit` |

## 3. Per-Worker Scoping, Workflows Exception & 2-Tier Ceiling (Cloudflare 2026 Model)

- For **stateless Workers (no Workflows)**: assign **`Individual Worker (<worker-name>) -> Individual Workers Editor`** (allows `wrangler deploy`, `wrangler secret put`, `observability`, bindings without create/delete rights on other Workers).
- **Cloudflare Workflows Exception (`code: 10105`)**: Workers declaring **Cloudflare Workflows** (e.g., `tupynambalucas-identity-portal` with `pr-gate-evaluator`, or future `tupynambalucas-communications-meta`) fail `PUT /accounts/{account_id}/workflows/{workflow_name}` with `workflows.api.error.authentication.not_entitled [code: 10105]` on Per-Worker tokens; add **`Account -> Workers Scripts: Edit`** (or `Workers Editor`) on `Entire account`.
- Always include **`Account -> Account Settings: Read`** *(never `Write`)*, **`Zone (<domain>) -> Workers Routes: Write` (`Edit`)**, and **`Zone (<domain>) -> Zone: Read`** when Custom Domains or Routes are declared.
- **2-Tier Admin Isolation**: Keep `Account API Tokens: Write` strictly out of everyday `ops-*` tokens. Provision tokens via `cloudflare-token-admin-operator` using Infisical-first (`Organization & Identity` `/admin/cloudflare` -> `admin-org-cloudflare-tokens`, `30 days`) with `cf --profile org-admin` OAuth as fallback.
- **`cfat_*` Incompatibilities (2026)**: `Turnstile`, `Registrar`, `Page Rules`, and `Super Bot Fight Mode` require User API Tokens (`cfut_*`).
- **Expiration & IP Filtering**: `90 days` for `ci-*`/`ops-*`, `30 days` for `admin-*`; leave Client IP Filtering disabled (`All IP addresses allowed`) for GitHub Actions and `mcp.cloudflare.com/mcp`.

## 4. References

- Read [references/token-taxonomy-and-scopes.md](./references/token-taxonomy-and-scopes.md) for the complete organization token inventory, permission matrices, and 180-day rotation checklist.
