# Google Admin & Cloud Identity Plugin (`@tupynambalucas-dev/plugin-google-admin`)

Enterprise AI Agent plugin covering the Google Admin Console and Cloud Identity Free surface (the sole Google identity plane not covered by official Workspace MCPs or `gwscli`): GitOps security group reconciliation, zero-DWD `Groups Administrator` governance, OUs, Admin Roles, and 2FA compliance.

---

## 1. Included Skills

| Skill | Responsibility |
| :--- | :--- |
| [google-admin-groups-operator](./skills/google-admin-groups-operator/SKILL.md) | Operates Cloud Identity Free Security Groups via `foundation/identity/directory/` (`mapping.yaml`, `sync-groups.mjs`), `gcloud identity groups`, and zero-DWD `Groups Administrator` workflows. |
| [google-admin-directory-auditor](./skills/google-admin-directory-auditor/SKILL.md) | Audits OUs, Admin Roles separation (`Super Admin` break-glass vs `Groups Administrator` vs `User Management Admin`), 2FA enrollment, `Trust internal apps`, and Cloud Identity Free licensing boundaries. |

---

## 2. Governance & Validation

- **Domain Rules**: [rules/google-admin.md](./rules/google-admin.md)
- **Plugin Manifest**: [plugin.json](./plugin.json)
- **Validation**: `pnpm plugins:validate` (or `agy plugin validate plugins/packages/google-admin --strict`)
- **License**: Apache License 2.0
