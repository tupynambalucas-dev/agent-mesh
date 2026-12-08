---
name: cloudflare-token-admin-operator
description: "Operates Cloudflare Account API Token lifecycle (list, inspect, create, update policies, roll, revoke) via cf CLI for Org Admins using 2-Tier Infisical-first isolation (/admin/cloudflare) with OAuth fallback and zero-leak secret piping."
---

# Cloudflare Token Admin Operator (`cloudflare-token-admin-operator`)

Authoritative operational playbook for **Organization Admins** (and human-approved agent sessions) managing the lifecycle of Cloudflare Account-Owned API Tokens (`cfat_*`) via the official **`cf` CLI** (`cf accounts tokens *`).

## 1. Strict 2-Tier Security Architecture (Infisical-First + OAuth Fallback)

Never grant `Account API Tokens: Write` to the everyday MCP token (`ops-agent-mesh-mcp-cloudflare`). Isolate token administration into **Tier 2** so ambient agent sessions cannot self-escalate privileges:

| Priority | Auth Mechanism | Principal / Secret Location | When to Use |
| :---: | :--- | :--- | :--- |
| **1st (Primary)** | **Infisical Break-Glass Injection** (`infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- cf ...`) | `admin-org-cloudflare-tokens` (`cfat_*`, **`30 days`** TTL, Infisical project `Organization & Identity` / `tupynambalucas-org` -> `/admin/cloudflare`) | Default mode for Org Admins and human-approved agent workflows (deterministic, auditable, never stored in `.env`). |
| **2nd (Fallback)** | **Interactive OAuth Profile** (`cf --profile org-admin ...`) | Browser OAuth session created via `cf auth create org-admin` (Super Administrator) | Fallback when `admin-org-cloudflare-tokens` is expired, rotating, or bootstrapping `/admin/cloudflare`. |

- **Tier-2 Token Minimum Permissions (`admin-org-cloudflare-tokens`)**:
  - `Account -> Account API Tokens: Write`
  - `Account -> Account Settings: Read`
  - `Zone (All zones) -> Zone: Read` *(to resolve zone IDs when building policies)*
  - **Forbidden on Tier-2**: Workers, DNS, R2, D1, Email, Members, or Billing direct mutations — its sole duty is minting/updating/rolling/revoking atomic tokens.
- **Credential Precedence Trap**: `CLOUDFLARE_API_TOKEN` in the shell or local `.env` overrides `--profile org-admin`. When using the OAuth fallback, always unset `CLOUDFLARE_API_TOKEN` inside a subshell first.

## 2. Verified `cf` CLI Command Surface (`cf >= 0.15.0`)

Always inspect live schemas with `cf schema <subcommand>` and preview with `--dry-run` before mutating:

```bash
# Discover permission group UUIDs and inspect current tokens
infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- cf accounts tokens permission-groups list
infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- cf accounts tokens list

# Preview creation or policy update without sending requests
cf accounts tokens create --name "ci-<repo>-<context>-<component>-deploy" --expires-on "<ISO8601>" --policies '<JSON>' --dry-run
cf accounts tokens update <token-id> --name "<NAME>" --policies '<JSON>' --dry-run

# Roll (rotate) secret value or revoke legacy token (requires explicit human confirmation)
cf accounts tokens roll <token-id> --dry-run
cf accounts tokens delete <token-id> --dry-run
```

## 3. Mandatory Safety & Zero-Leak Guardrails

1. **Human Confirmation Gate**: Present the exact `--dry-run` JSON (token name, expiration, IP filtering OFF, and every policy group/resource) and obtain explicit maintainer approval before every `create`, `update`, `roll`, or `delete`.
2. **Zero-Leak Piping**: `cf accounts tokens create` and `roll` return `value` (`cfat_*`) once. Capture the JSON strictly in an in-memory shell variable, pipe `value` directly via `stdin` to Infisical (`infisical secrets set`) and GitHub Actions (`gh secret set`), clear the variable immediately, and **never** echo `value` to stdout, disk, or chat.
3. **Verify Before Revoking Legacy**: Confirm `GET /accounts/{account_id}/tokens/verify` and a green CI `workflow_dispatch` using the new token before running `gh secret delete CLOUDFLARE_API_TOKEN` or `cf accounts tokens delete <legacy-id>`.
4. **Canonical Naming & Workflows Exception**: Enforce `ci-<repo>-<context>[-<component>]-deploy` (`<= 48` chars, `90 days` TTL). Add Account-level `Workers Scripts: Edit` for any Worker declaring **Cloudflare Workflows** (prevents `code: 10105`).

## 4. Detailed Recipes & Zero-Leak Scripts

Read [references/admin-token-recipes.md](./references/admin-token-recipes.md) for copy-ready Infisical-first PowerShell/Bash zero-leak pipelines, `code: 10105` policy update payloads, and OAuth fallback commands.
