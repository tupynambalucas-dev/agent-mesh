# Identity & Multi-Provider Apps Plugin (`@tupynambalucas-dev/plugin-identity`)

Enterprise AI Agent plugin governing the sovereign **Machine Identity & External Apps** plane across `tupynambalucas-dev`: typed `app.config.ts` SSOT definitions (`foundation/identity/apps/{github,github-oauth,gcloud,discord,meta}/`), keyless GitOps directory sync (`foundation/identity/directory/`), multi-provider app provisioning (GitHub Manifest Flow with keyless `.pem` discard, Discord Developer Portal + GitOps `PATCH /applications/@me`, Google Cloud IAM/WIF + Google Auth Platform), the Cloudflare Zero Trust Identity Portal (`identity-portal.tupynambalucas.dev`), and 7-Gate PR evaluation.

---

## 1. Included Skills

| Skill | Responsibility |
| :--- | :--- |
| [app-manifest-architect](./skills/app-manifest-architect/SKILL.md) | Authors and audits 3-file typed app definitions (`app.config.ts` via `defineApp()`, pure Markdown `description.md`, Archetype D `README.md`) and `foundation/identity/directory/` GitOps sync. |
| [github-app-operator](./skills/github-app-operator/SKILL.md) | Provisions GitHub Apps via official Manifest Flow (`scripts/provision-app.js`), runs drift audits (`scripts/audit-apps.js`), and reconciles webhooks. |
| [discord-app-operator](./skills/discord-app-operator/SKILL.md) | Guides Day-0 Discord Developer Portal onboarding (`"Build a bot"`, `2..32` chars, bitfield `805325968`), runs Day-2 GitOps `PATCH /applications/@me` auto-reconcile, and monitors UI-only drift. |
| [gcloud-app-operator](./skills/gcloud-app-operator/SKILL.md) | Automates Google Cloud Service Accounts, WIF OIDC, and APIs via `gcloud`/OpenTofu and guides Google Auth Platform OAuth consent screen & client configuration (`tupynambalucas-sso` vs `tupynambalucas-workspace`). |
| [identity-portal-dev](./skills/identity-portal-dev/SKILL.md) | Develops `identity-portal.tupynambalucas.dev` (`identity/core`, `identity/apps`, `portal/web` SSG prerender, `portal/api` Worker, protected `/api/admin/apps/<provider>/<slug>/manifest.json`, and keyless callback). |
| [identity-pr-gates](./skills/identity-pr-gates/SKILL.md) | Configures and audits rename-proof 7-Gate PR evaluation (`PrGateEvaluatorWorkflow`) using immutable GitHub App Bot User IDs. |

*(Meta App Graph API compliance and token audits live in `@tupynambalucas-dev/plugin-meta` -> `meta-app-architect`.)*

---

## 2. Governance & Validation

- **Domain Rules**: [rules/identity.md](./rules/identity.md)
- **Plugin Manifest**: [plugin.json](./plugin.json)
- **Validation**: `pnpm plugins:validate` (or `agy plugin validate plugins/packages/identity --strict`)
- **License**: Apache License 2.0
