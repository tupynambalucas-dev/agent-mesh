# Organization RBAC Matrix and Predefined Organization Roles (`tupynambalucas-dev`)

This document defines the Role-Based Access Control (RBAC) architecture for `tupynambalucas-dev` on **GitHub Team**, using **Nested Teams**, **Predefined Organization Roles**, and **Zero-Trust** defaults (`default_repository_permission: none`).

---

## 1. Nested Team Hierarchy & Privacy

Access is granted through functional teams and Predefined Organization Roles rather than direct user bindings or redundant per-repository overrides.

```text
engineering (parent, privacy: closed, id: 21307343)
├── lead-architects   (privacy: closed)
├── core-maintainers  (privacy: closed)
├── core-engineers    (privacy: closed)
└── infra-ops         (privacy: closed)

security-managers     (top-level, privacy: closed)
technical-writers     (top-level, privacy: closed)
creative-team         (top-level, privacy: closed)
contractors           (top-level, privacy: secret, id: 20300221 — isolated)
```

---

## 2. Predefined Organization Roles Mapping

Managed via `assign_org_role_to_team` / `revoke_org_role_from_team` in `@tupynambalucas-dev/mcp-github-governance`:

| Team Slug | Parent | Privacy | Assigned Organization Roles (IDs) | Targeted Per-Repo Exceptions |
| :--- | :--- | :---: | :--- | :--- |
| `engineering` | — | `closed` | None (structural parent for mentions & hierarchy) | None |
| `lead-architects` | `engineering` | `closed` | `all_repo_admin` (`8136`), `app_manager` (`33679`) | None |
| `core-maintainers` | `engineering` | `closed` | `all_repo_maintain` (`8135`) | None |
| `core-engineers` | `engineering` | `closed` | `all_repo_write` (`8134`) | None |
| `infra-ops` | `engineering` | `closed` | `ci_cd_admin` (`26237`), `all_repo_write` (`8134`) | None |
| `security-managers` | — | `closed` | `security_manager` (`138`) | None |
| `technical-writers` | — | `closed` | `all_repo_triage` (`8133`) | `docs`: `maintain` |
| `creative-team` | — | `closed` | None | `docs`: `push` (no write access on `.github`) |
| `contractors` | — | `secret` | None | Strictly on-demand per delegated repository |

---

## 3. Machine Identity Governance (Zero Static PATs)

Do not mint static Fine-Grained PATs or elevate `gh` CLI with `admin:org` for routine governance. Use the Tier 1 GitHub App `tupynambalucas-org-manager` (App ID `5648756`, Installation ID `179571234`) via `@tupynambalucas-dev/mcp-github-governance`, which issues ephemeral 60-minute Installation Access Tokens strictly scoped to the 21 Governance Plane permissions declared in `foundation/identity/apps/github/org-manager/manifest.json`.
