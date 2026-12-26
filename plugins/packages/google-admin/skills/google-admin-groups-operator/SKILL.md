---
name: google-admin-groups-operator
description: "Operates Google Cloud Identity Free groups via foundation/identity/directory/ GitOps sync and gcloud identity groups (zero DWD)."
---

# Google Admin Groups Operator (`google-admin-groups-operator`)

Governs Cloud Identity Free Security Groups (`C01yqweao`, `tupynambalucas.dev`) and the keyless GitOps reconciler in `foundation/identity/directory/`.

## 1. Group Topology (13 Security Groups + 1 Functional Group)

- **9 GitHub-Synced Security Groups** (reconciled by `foundation/.github/workflows/sync-identity-groups.yml` from `mapping.yaml`): `lead-architects@`, `core-maintainers@`, `core-engineers@`, `engineering@`, `infra-ops@`, `security-managers@`, `creative-team@`, `technical-writers@`, plus product/domain teams.
- **4 GCP Technical IAM Groups** (flat Tier-0 security groups): `gcp-org-admins@`, `gcp-billing-admins@`, `gcp-security-auditors@`, `gcp-developers@`.
- **1 Functional Non-Security Group**: `support@tupynambalucas.dev` (no `Security` label, no IAM bindings; exists for Google Auth Platform `User support email` dropdown; routed via Cloudflare Email Routing).

## 2. Keyless Zero-DWD Reconciliation Flow

1. GitHub Actions authenticates to `tupynambalucas-org-directory` (`App ID: 6405702`, `Client ID` in `vars.DIRECTORY_APP_CLIENT_ID`, `members: read` only, zero `.pem`) via Workload Federation OIDC.
2. GitHub Actions authenticates to `identity-group-sync@tupynambalucas-sso.iam.gserviceaccount.com` via GCP WIF OIDC (`Groups Administrator` role assigned directly in Admin Console — **zero DWD**, **zero Super Admin**).
3. `foundation/identity/directory/sync-groups.mjs` (`X-GitHub-Api-Version: 2026-03-10`) runs `--dry-run` on PRs and `--apply` on `main`/cron with an anti-lockout circuit breaker.

## 3. Verification & CLI Inspection

```powershell
# Run unit tests for the directory reconciler
node --test foundation/identity/directory/sync-groups.test.mjs

# Inspect groups and memberships via gcloud
gcloud identity groups search --organization=530268058180 --labels="cloudidentity.googleapis.com/groups.security" --format=json
gcloud identity groups memberships list --group-email="gcp-org-admins@tupynambalucas.dev" --format=json
```
