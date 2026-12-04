# Identity Plugin (`@tupynambalucas-dev/plugin-identity`)

Enterprise AI Agent plugin governing the sovereign Machine Identity plane across `tupynambalucas-dev`: 4-Tier GitHub Apps declarative manifests, canonical Markdown App descriptions, the Cloudflare Zero Trust Identity Portal (`identity-portal.tupynambalucas.dev`), and the Go Token Broker (`foundation/identity/broker`).

---

## 1. Included Skills

| Skill | Responsibility |
| :--- | :--- |
| [app-manifest-architect](./skills/app-manifest-architect/SKILL.md) | Authors and audits 3-file app specifications (`manifest.json` Zod schema, `description.md`, Archetype D `README.md`) across GitHub (`org-*`, `developer-tools`) and Google Cloud (`org-workspace`). |
| [identity-portal-architect](./skills/identity-portal-architect/SKILL.md) | Architects and maintains `identity-portal.tupynambalucas.dev` (`core/` Zod SSOT, `web/` SSG prerender, `api/` Worker), Zero Trust `/api/github/*` Manifest Flow, Infisical callback, and rename-proof `PrGateEvaluatorWorkflow`. |
| [token-broker-operator](./skills/token-broker-operator/SKILL.md) | Configures and audits the Go Security Token Service (`foundation/identity/broker`), `policies.yaml` down-scoping, OIDC JWKS validation, and `No-Privilege-Escalation` boundaries. |

---

## 2. Governance & Validation

- **Domain Rules**: [rules/AGENTS.md](./rules/AGENTS.md)
- **Plugin Manifest**: [plugin.json](./plugin.json)
- **Validation**: `pnpm plugins:validate` (or `agy plugin validate plugins/packages/identity --strict`)
- **License**: Apache License 2.0
