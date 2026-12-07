# Cloudflare API Token Taxonomy, Scopes, and Organization Inventory

Reference guide for `cloudflare-api-token-architect` based on official Cloudflare documentation (`developers.cloudflare.com/workers/authorization/workers/` and `developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/`).

---

## 1. Organization Token Inventory (`tupynambalucas-dev`)

| Service / Consumer | Repository | Cloudflare Token Name | Type | GitHub Actions Secret | Minimum Permissions |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `tupynambalucas-notifications` | `platform` | `ci-platform-notifications-deploy` | `cfat_*` | `CLOUDFLARE_NOTIFICATIONS_API_TOKEN` | Per-Worker `Editor` (`tupynambalucas-notifications`) + `Account Settings: Read` + `Zone (tupynambalucas.dev): Workers Routes Edit, Zone Read` |
| `tupynambalucas-identity-portal` | `foundation` | `ci-foundation-identity-portal-deploy` | `cfat_*` | `CLOUDFLARE_IDENTITY_PORTAL_API_TOKEN` | Per-Worker `Editor` (`tupynambalucas-identity-portal`) + `Workflows: Edit` + `Account Settings: Read` + `Zone (tupynambalucas.dev): Workers Routes Edit, Zone Read` |
| `tupynambalucas-docs` (Pages) | `docs` | `ci-docs-pages-deploy` | `cfat_*` | `CLOUDFLARE_PAGES_API_TOKEN` | `Account -> Cloudflare Pages: Edit` + `Account Settings: Read` |
| Future `tupynambalucas-discord` | `platform` | `ci-platform-discord-deploy` | `cfat_*` | `CLOUDFLARE_DISCORD_API_TOKEN` | Per-Worker `Editor` (`tupynambalucas-discord`) + `Account Settings: Read` + `Zone: Workers Routes Edit, Zone Read` |
| Future `tupynambalucas-meta` | `platform` | `ci-platform-meta-deploy` | `cfat_*` | `CLOUDFLARE_META_API_TOKEN` | Per-Worker `Editor` (`tupynambalucas-meta`) + `Account Settings: Read` + `Zone: Workers Routes Edit, Zone Read` |
| Local AI Agent MCP (`plugin-cloudflare`) | `agent-mesh` *(local only)* | `ops-agent-mesh-mcp-cloudflare` | `cfat_*` | *(Never stored in GitHub Actions)* | Scoped operational permissions for Email Routing/Sending, DNS, Workers/R2 inspection — **never** `Account API Tokens Write` |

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

1. Create the new atomic `cfat_*` token with an explicit expiration (`180` days recommended) and save it in Infisical.
2. Add the service-scoped GitHub Actions secret (`CLOUDFLARE_<SERVICE>_API_TOKEN`) to the target repository or protected `production` Environment.
3. Update the workflow to prefer the atomic secret (`secrets.CLOUDFLARE_<SERVICE>_API_TOKEN`).
4. Trigger `workflow_dispatch` and confirm green deployment.
5. Delete the legacy generic `CLOUDFLARE_API_TOKEN` secret from GitHub and revoke the old token in the Cloudflare Dashboard.
