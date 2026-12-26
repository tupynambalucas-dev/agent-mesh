# Google Cloud Platform Domain Plugin (`@tupynambalucas-dev/plugin-gcp`)

Enterprise AI Agent plugin governing Google Cloud Platform (GCP) architecture, DDD folder/project hierarchy, group-based IAM security, OpenTofu IaC (`foundation/infra/gcp/`), hybrid Managed Remote MCPs, and deterministic `gcloud` CLI Identity Pre-Flight across `tupynambalucas-dev`.

---

## 1. Included Skills

| Skill | Responsibility |
| :--- | :--- |
| [gcp-hierarchy-architect](./skills/gcp-hierarchy-architect/SKILL.md) | Enforces the DDD GCP organization tree (`530268058180`), project naming without `-dev` suffix, `tupynambalucas-sso` vs `tupynambalucas-workspace` isolation, and OpenTofu IaC (`foundation/infra/gcp/`). |
| [gcp-iam-auditor](./skills/gcp-iam-auditor/SKILL.md) | Executes deterministic `gcloud` Identity & Permission Pre-Flight (`admin@` vs `tupynamba@` vs `dev` vs SA), audits group-only IAM bindings, verifies `roles/mcp.toolUser`, and blocks static SA JSON keys. |
| [gcp-ops-operator](./skills/gcp-ops-operator/SKILL.md) | Routes operations deterministically across Google Managed Remote MCPs (`cloudcli.googleapis.com/mcp`), local `@google-cloud/gcloud-mcp`, and direct `gcloud` CLI (Windows/Linux), plus Cloud Run/Billing/Logging runbooks. |

---

## 2. Governance & Validation

- **Domain Rules**: [rules/gcp.md](./rules/gcp.md)
- **Plugin Manifest**: [plugin.json](./plugin.json)
- **Validation**: `pnpm plugins:validate` (or `agy plugin validate plugins/packages/gcp --strict`)
- **License**: Apache License 2.0
