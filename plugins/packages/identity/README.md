# Identity & Multi-Provider Apps Plugin (`@tupynambalucas-dev/plugin-identity`)

Enterprise AI Agent plugin governing the sovereign **Machine Identity & External Apps** plane across `tupynambalucas-dev`: declarative SSOT manifests (`foundation/identity/apps/{github,gcloud,discord,meta}/`), multi-provider app provisioning (GitHub Manifest Flow, Discord Developer Portal + GitOps `PATCH /applications/@me`, Google Cloud IAM + Google Auth Platform), the Cloudflare Zero Trust Identity Portal (`identity-portal.tupynambalucas.dev`), 7-Gate PR evaluation, and the Go Token Broker (`foundation/identity/broker`).

---

## 1. Included Skills

| Skill | Responsibility |
| :--- | :--- |
| [app-manifest-architect](./skills/app-manifest-architect/SKILL.md) | Authors and audits 3-file SSOT app specifications (`manifest.json` Zod v4 schema, `description.md`, Archetype D `README.md`) across GitHub, Google Cloud, Discord, and Meta. |
| [github-app-operator](./skills/github-app-operator/SKILL.md) | Provisions GitHub Apps via official Manifest Flow (`scripts/provision-app.js`), runs drift audits (`scripts/audit-apps.js`), and reconciles webhooks. |
| [discord-app-operator](./skills/discord-app-operator/SKILL.md) | Guides Day-0 Discord Developer Portal onboarding (`"Build a bot"`, `2..32` chars, bitfield `805325968`), runs Day-2 GitOps `PATCH /applications/@me` auto-reconcile, and monitors UI-only drift. |
| [gcloud-app-operator](./skills/gcloud-app-operator/SKILL.md) | Automates Google Cloud Service Accounts and APIs via `gcloud` CLI and guides Google Auth Platform OAuth consent screen & client configuration. |
| [identity-portal-dev](./skills/identity-portal-dev/SKILL.md) | Develops `identity-portal.tupynambalucas.dev` (`core/` Zod SSOT, `web/` SSG prerender, `api/` Worker, Discord/GitHub drift engine, and Infisical callback). |
| [identity-pr-gates](./skills/identity-pr-gates/SKILL.md) | Configures and audits rename-proof 7-Gate PR evaluation (`PrGateEvaluatorWorkflow`) using immutable GitHub App Bot User IDs. |
| [token-broker-operator](./skills/token-broker-operator/SKILL.md) | Configures and audits the Go Security Token Service (`foundation/identity/broker`), `policies.yaml` down-scoping, OIDC JWKS validation, and `No-Privilege-Escalation` boundaries. |

*(Meta App Graph API compliance and token audits live in `@tupynambalucas-dev/plugin-meta` -> `meta-app-architect`.)*

---

## 2. Governance & Validation

- **Domain Rules**: [rules/identity.md](./rules/identity.md)
- **Plugin Manifest**: [plugin.json](./plugin.json)
- **Validation**: `pnpm plugins:validate` (or `agy plugin validate plugins/packages/identity --strict`)
- **License**: Apache License 2.0
