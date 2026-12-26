---
name: gcp-ops-operator
description: "Routes GCP operations across Managed Remote MCPs, local gcloud-mcp, and direct gcloud CLI (Windows/Linux) with safe runbooks."
---

# GCP Operations Operator (`gcp-ops-operator`)

Operational routing matrix and CLI runbook for Google Cloud Platform (`tupynambalucas.dev`).

## 1. Hybrid Routing Matrix (Remote MCP vs. Local `gcloud-mcp` vs. `gcloud` CLI)

| Operation Category | Preferred Surface | Reason / Constraints |
| :--- | :--- | :--- |
| **Org/Folder/Project/IAM/Asset Reads & Policy Troubleshooting** | **Managed Remote MCPs** (`cloudresourcemanager`, `iam`, `orgpolicy`, `cloudasset`, `policytroubleshooter.googleapis.com/mcp`) | GA/Preview Streamable HTTP with OAuth + IAM + Cloud Audit Logs; requires `roles/mcp.toolUser`. |
| **Standard `gcloud` / `bq` Commands** | **`https://cloudcli.googleapis.com/mcp`** (Remote Preview) | Stateless managed `run_gcloud_command` / `run_bq_command` on `tupynambalucas-workspace`. Intentionally blocks `auth`, `config`, `iam service-accounts`, `init`, `alpha`/`beta`. |
| **Blocked / Privileged CLI Commands (`auth`, `config`, `iam service-accounts`, `identity groups`, `alpha`/`beta`, `--impersonate-service-account`)** | **Direct `gcloud` CLI** (or local `stdio` `@google-cloud/gcloud-mcp`) | Required for local workstation auth, WIF inspection, Service Account lifecycle, and Cloud Identity groups. |

## 2. Windows `gcloud` Path & RAPT Reauthentication

On Windows workstations where `gcloud` is not on the default shell `PATH`, resolve it deterministically:

```powershell
$gc = "$env:LOCALAPPDATA\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
& $gc auth list
```

- If `gcloud` returns `Reauthentication failed. cannot prompt during non-interactive execution`, Google Workspace RAPT expired the session token. Do **not** retry in a loop — instruct the user to run `& "$env:LOCALAPPDATA\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" auth login tupynamba@tupynambalucas.dev` interactively in their terminal.

## 3. Safe Operational Runbooks

- **API Enablement**: Enable required APIs declaratively in `foundation/infra/gcp/projects.tf` (use `gcloud services enable <api> --project=<id>` only for Day-0 bootstrap).
- **IAM Propagation**: After modifying IAM policies or enabling APIs, allow 60-90 seconds for GCP global propagation before re-running CI workflows (`gcp-iac.yml`).
- **Billing & Logs**: Never link a billing account or provision paid Cloud Run / Cloud SQL / Model Armor resources without explicit maintainer confirmation.
