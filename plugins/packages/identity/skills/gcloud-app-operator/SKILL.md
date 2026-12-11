---
name: gcloud-app-operator
description: "Provisions Google Cloud Service Accounts via gcloud CLI and configures Google Auth Platform OAuth consent screens."
---

# Google Cloud App Operator (`gcloud-app-operator`)

Authoritative playbook for creating and auditing Google Cloud Service Accounts and OAuth Desktop/Web applications declared in `foundation/identity/apps/gcloud/<slug>/`.

## 1. CLI Automation vs. Console-Only Boundary (Google Auth Platform)

| Capability | `gcloud` CLI | Google Cloud Console | Operational Rule |
| :--- | :---: | :---: | :--- |
| **Enable Workspace / Cloud APIs** | **Yes** (`gcloud services enable`) | Yes | Always automate via `gcloud`. |
| **Create Service Account & IAM Roles** | **Yes** (`gcloud iam service-accounts create`) | Yes | Always automate via `gcloud` (prefer Workload Identity / short-lived tokens; vault JSON keys in Infisical when required). |
| **Google Auth Platform Branding & Consent Screen** | **No** (legacy `iap oauth-brands` deprecated/IAP-only) | **Required** | Configure once in `Google Auth Platform -> Branding`. Irreversible once initialized. |
| **Audience, Scopes & Test Users** | **No** | **Required** | External apps in Testing mode cap at 100 users and **expire OAuth refresh tokens every 7 days**. |
| **OAuth Verification Submission** | **Impossible** | **Required** | Requires verified domain + live `/privacy` & `/terms` URLs on `identity-portal.tupynambalucas.dev`. |

## 2. Hard Guardrails

1. **Compliance Branding URLs**: Point Homepage, Privacy Policy, and Terms of Service strictly to `https://identity-portal.tupynambalucas.dev/{apps/<slug>,privacy,terms}` and register `tupynambalucas.dev` under Authorized Domains.
2. **Service Accounts vs. OAuth Clients**: Never configure an OAuth Consent Screen for purely server-to-server Service Accounts unless delegating end-user Workspace access.
3. **Zero Plaintext Keys in Git**: Never commit service account JSON keys or OAuth `client_secret` files; store exclusively in Infisical Cloud (`/google` or service-specific path).

## 3. Detailed Commands & Console Checklist

Read [references/gcloud-oauth-and-sa-guide.md](./references/gcloud-oauth-and-sa-guide.md) for copy-ready `gcloud` CLI recipes and the step-by-step Google Auth Platform checklist.
