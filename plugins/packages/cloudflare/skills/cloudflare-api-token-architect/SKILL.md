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

Use deterministic lowercase kebab-case (`<= 48` chars): `<plane>-<repo-or-scope>-<service>-<action>`

| Plane | Cloudflare Token Name Pattern | GitHub Actions Secret Name | Infisical Vault Path |
| :--- | :--- | :--- | :--- |
| **CI/CD Deploy** | `ci-<repo>-<service>-deploy` | `CLOUDFLARE_<SERVICE>_API_TOKEN` | `/<domain>/<service>` |
| **MCP / Ops** | `ops-<scope>-<tool>` | *(Local / Infisical only — never in CI)* | `/infra/cloudflare` |
| **Runtime App** | `app-<service>-<capability>` | *(Worker Secret — never in GitHub Actions)* | `/<domain>/<service>` |
| **Audit / RO** | `audit-<scope>-readonly` | `CLOUDFLARE_<SCOPE>_READ_TOKEN` | `/security/audit` |

## 3. Per-Worker Least-Privilege Scoping (Cloudflare 2026 Model)

- For **existing Workers**: assign **`Individual Worker (<worker-name>) -> Editor`** (allows `wrangler deploy`, `wrangler secret put`, `observability`, and bindings without create/delete rights on other Workers).
- Add **`Account -> Account Settings: Read`**, **`Zone (<domain>) -> Workers Routes: Edit`**, and **`Zone (<domain>) -> Zone: Read`** when Custom Domains or Routes are declared.
- Add **`Account -> Workflows: Edit`** ONLY for Workers declaring `workflows` in `wrangler.jsonc` (e.g., `tupynambalucas-identity-portal`).
- **Custom Domain fallback**: if `wrangler deploy` returns HTTP `403` (`code 10000`) on a Custom Domain with Per-Worker scope, widen only that Worker policy to `Workers product -> Editor` while keeping the token dedicated to that single service.

## 4. References

- Read [references/token-taxonomy-and-scopes.md](./references/token-taxonomy-and-scopes.md) for the complete organization token inventory, permission matrices, and 180-day rotation checklist.
