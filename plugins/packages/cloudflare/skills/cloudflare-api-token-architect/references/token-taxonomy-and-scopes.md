# Cloudflare API Token Taxonomy, Scopes, and Organization Inventory

Reference guide for `cloudflare-api-token-architect` based on official Cloudflare documentation (`developers.cloudflare.com/workers/authorization/workers/` and `developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/`).

---

## 1. Organization Token Inventory (`tupynambalucas-dev`)

| Service / Consumer | Repository | Cloudflare Token Name | Type / TTL | GitHub Actions Secret / Vault | Minimum Permissions & Ceiling |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `tupynambalucas-communications-notifications` | `platform` | `ci-platform-communications-notifications-deploy` | `cfat_*` / `90d` | `CLOUDFLARE_COMMUNICATIONS_NOTIFICATIONS_API_TOKEN` (`Platform Infrastructure` `/communications/notifications`) | Per-Worker `Individual Workers Editor` + `Account Settings: Read` + `Zone (tupynambalucas.dev): Workers Routes Write, Zone Read` |
| `tupynambalucas-identity-portal` (+ Workflow `pr-gate-evaluator`) | `foundation` | `ci-foundation-identity-portal-deploy` | `cfat_*` / `90d` | `CLOUDFLARE_IDENTITY_PORTAL_API_TOKEN` (`Organization & Identity` `/portal`) | Account `Workers Scripts: Edit` *(required for Workflows — avoids `code: 10105`)* + Per-Worker `Individual Workers Editor` + `Account Settings: Read` + `Zone: Workers Routes Write, Zone Read` |
| `tupynambalucas-docs` (Pages) | `docs` | `ci-docs-pages-deploy` | `cfat_*` / `90d` | `CLOUDFLARE_PAGES_API_TOKEN` (`Platform Infrastructure` `/docs/pages`) | `Account -> Cloudflare Pages: Edit` + `Account Settings: Read` |
| Future `tupynambalucas-communications-discord` | `platform` | `ci-platform-communications-discord-deploy` | `cfat_*` / `90d` | `CLOUDFLARE_COMMUNICATIONS_DISCORD_API_TOKEN` (`Platform Infrastructure` `/communications/discord`) | Per-Worker `Individual Workers Editor` + `Account Settings: Read` + `Zone: Workers Routes Write, Zone Read` |
| Future `tupynambalucas-communications-meta` (+ Workflows + R2) | `platform` | `ci-platform-communications-meta-deploy` | `cfat_*` / `90d` | `CLOUDFLARE_COMMUNICATIONS_META_API_TOKEN` (`Platform Infrastructure` `/communications/meta`) | Account `Workers Scripts: Edit` + `Workers R2 Storage: Edit` + `Account Settings: Read` + `Zone: Workers Routes Write, Zone Read` |
| Everyday AI Agent MCP (`plugin-cloudflare`, Tier 1) | `agent-mesh` *(local only)* | `ops-agent-mesh-mcp-cloudflare` | `cfat_*` / `90d` | `Agent Mesh & AI Tooling` `/cloudflare` *(never in CI)* | High operational freedom (Workers, Workflows, Pages, R2, D1, KV, Queues, Email Routing/Sending, DNS, Zone Settings, Observability, Access/Tunnels, Cache/WAF) — **FORBIDDEN**: `Account API Tokens: Write`, `Account Members: Write`, `Billing: Write`, `Account Settings: Write` |
| Org Admin Token Provisioner (`cf` CLI, Tier 2) | `org` *(break-glass only)* | `admin-org-cloudflare-tokens` | `cfat_*` / `30d` | `Organization & Identity` `/admin/cloudflare` *(Infisical-first; OAuth `--profile org-admin` fallback; never in `.env` or CI)* | **ONLY** `Account API Tokens: Write` + `Account Settings: Read` + `Zone: Read` — never used for direct Workers/DNS/R2 mutations |

---

## 2. Workers Role Matrix (Cloudflare 2026)

| Role | Scope | Allowed Actions | Forbidden Actions |
| :--- | :--- | :--- | :--- |
| `Metadata Read-Only` | Product or Per-Worker | View settings, metrics, logs, traces, `wrangler tail` | Read source code, deploy, edit secrets |
| `Content Read-Only` | Product or Per-Worker | View metadata and script source | Deploy, edit settings, edit secrets |
| `Editor` | **Per-Worker (preferred)** or Product | `wrangler deploy`, `wrangler secret put`, `wrangler rollback`, bindings, observability | Create brand-new Workers, delete Workers |
| `Admin` | Product | Create/delete Workers (use only for initial bootstrap, then switch CI to Per-Worker `Editor`) | Access to unrelated products (R2/D1/KV/Billing) |

---

## 3. Rotation & Zero-Downtime Migration Checklist

1. Create the new atomic `cfat_*` token with an explicit expiration (`90` to `180` days recommended) and save it in Infisical (`Platform Infrastructure` `/communications/*` or `Organization & Identity` `/portal`).
2. Add the service-scoped GitHub Actions secret (`CLOUDFLARE_<CONTEXT>[_<COMPONENT>]_API_TOKEN`) to the target repository or protected `production` Environment.
3. Update the workflow to prefer the atomic secret (`secrets.CLOUDFLARE_<CONTEXT>[_<COMPONENT>]_API_TOKEN`).
4. Trigger `workflow_dispatch` and confirm green deployment.
5. Delete the legacy generic `CLOUDFLARE_API_TOKEN` secret from GitHub and revoke the old token in the Cloudflare Dashboard.
