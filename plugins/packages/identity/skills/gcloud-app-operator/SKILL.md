---
name: gcloud-app-operator
description: "Provisions Google Cloud Service Accounts via gcloud CLI and configures Google Auth Platform OAuth consent screens for org-sso and org-workspace."
---

# Google Cloud App Operator (`gcloud-app-operator`)

Authoritative playbook for creating and auditing Google Cloud Service Accounts, WIF OIDC bindings, and OAuth Web/Desktop applications declared in `foundation/identity/apps/gcloud/<slug>/app.config.ts`.

## 1. CLI Automation vs. Console-Only Boundary (Google Auth Platform)

| Capability | `gcloud` CLI / OpenTofu | Google Cloud Console | Operational Rule |
| :--- | :---: | :---: | :--- |
| **Enable Workspace / Cloud APIs** | **Yes** (`gcloud services enable` / `infra/gcp/projects.tf`) | Yes | Always automate via OpenTofu (`foundation/infra/gcp/`) or `gcloud`. |
| **Create Service Account, WIF & IAM Roles** | **Yes** (`gcloud iam` / OpenTofu) | Yes | Always automate via OpenTofu; enforce **100% keyless WIF OIDC** (zero JSON keys). |
| **Google Auth Platform Branding & OAuth Web Clients** | **No** (Google Issue Tracker `#35907249`) | **Required** | Configure once in `Google Auth Platform -> Branding` (`support@tupynambalucas.dev`). |
| **Audience (`Internal` vs `External`)** | **No** | **Required** | Use `Internal` for org SSO (`tupynambalucas-sso`) so refresh tokens never expire in 7 days. |

## 2. Hard Guardrails

1. **Strict Project Isolation**: Keep `tupynambalucas-sso` (`1015678507430`) minimal (SSO OAuth Web Client + WIF Pool + `identity-group-sync` + IaC SAs — never enable Workspace MCPs or AI agent clients there). Place Workspace/Drive/Docs/Sheets/AppSheet and `gwscli` Desktop OAuth clients exclusively in `tupynambalucas-workspace` (`212360580473`).
2. **Compliance Branding URLs**: Point Homepage, Privacy Policy, and Terms of Service strictly to `https://identity-portal.tupynambalucas.dev/{apps/<slug>,privacy,terms}` and register `tupynambalucas.dev` under Authorized Domains.
3. **Zero Plaintext Keys in Git**: Never commit service account JSON keys or OAuth `client_secret` files; store OAuth client secrets exclusively in Infisical Cloud (`/gcloud`).

## 3. Detailed Commands & Console Checklist

Read [references/gcloud-oauth-and-sa-guide.md](./references/gcloud-oauth-and-sa-guide.md) for copy-ready `gcloud` CLI recipes and the step-by-step Google Auth Platform checklist.
