---
name: gcp-iam-auditor
description: "Executes gcloud Identity & Permission Pre-Flight (admin vs daily vs dev), audits group-only GCP IAM, and enforces keyless WIF OIDC."
---

# GCP IAM Auditor (`gcp-iam-auditor`)

Deterministic identity pre-flight and security audit skill for Google Cloud IAM across `organizations/530268058180`.

## 1. Mandatory Identity & Permission Pre-Flight (`gcloud`)

Before executing any GCP mutation or diagnostic, inspect the active identity:

```powershell
gcloud auth list --format=json
gcloud config list --format=json
```

| Active Identity (`gcloud`) | Classification | Mandatory Agent Behavior |
| :--- | :--- | :--- |
| `admin@tupynambalucas.dev` | **Break-Glass Super Admin** | Emit a security warning; run only explicitly approved bootstrap/emergency actions and recommend switching to `tupynamba@tupynambalucas.dev` + `gcloud auth revoke admin@tupynambalucas.dev`. |
| `tupynamba@tupynambalucas.dev` | **Daily Org Admin** | Standard admin session (inherits via `gcp-org-admins@` and `gcp-billing-admins@`). |
| `<dev>@tupynambalucas.dev` | **Staff / Developer** | Verify transitive groups; restrict resource creation to `sandbox` (`712572676859`); block org/core mutations. |
| `*.iam.gserviceaccount.com` | **Keyless WIF SA** | Respect plane isolation (`iac-foundation-plan` read-only vs `iac-foundation-apply` `main`-only vs `identity-group-sync`). |

## 2. Deterministic Permission Introspection

```powershell
# 1. Inspect caller's transitive Cloud Identity groups
gcloud identity groups memberships search-transitive-groups --member-email="<ACCOUNT>" --billing-project=tupynambalucas-sso --format=json

# 2. Inspect effective IAM policy at target scope
gcloud organizations get-iam-policy 530268058180 --format=json
gcloud projects get-iam-policy tupynambalucas-sso --format=json
```

- When a permission is missing, use `policytroubleshooter.googleapis.com/mcp` or `testIamPermissions` to identify the exact missing role. Never attempt workarounds — propose the declarative change in `foundation/infra/gcp/iam.tf` or `manual-actions.md`.

## 3. Non-Negotiable IAM Guardrails

1. **Group-Only Human RBAC**: Zero personal emails (`tupynamba@`, `@gmail.com`) in Org/Folder/Project IAM; bind only `gcp-org-admins@`, `gcp-billing-admins@`, `gcp-security-auditors@`, and `gcp-developers@`.
2. **Keyless OIDC Only**: Never create static Service Account JSON keys (`gcloud iam service-accounts keys create` is prohibited); use WIF OIDC (`github-actions/providers/github-oidc` locked by `repository_owner_id`, `repository_id`, `job_workflow_ref`) or short-lived `--impersonate-service-account`.
3. **MCP Authorization**: Grant `roles/mcp.toolUser` strictly via groups (`gcp-org-admins@` for core, `gcp-developers@` for `sandbox`), never on `tupynambalucas-sso`.
