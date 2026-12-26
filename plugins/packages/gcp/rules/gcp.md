---
trigger: model_decision
description: "Apply when managing GCP folders, projects, IAM policies, OpenTofu (foundation/infra/gcp), GCP MCPs, or gcloud CLI."
---

# Google Cloud Platform Domain Rules

1. **Identity & Permission Pre-Flight**: Before mutating GCP via `gcloud` CLI, check `gcloud auth list --format=json` to classify the active identity (`admin@tupynambalucas.dev` = Break-Glass alert, `tupynamba@tupynambalucas.dev` = Daily Org Admin, `<dev>@` = Sandbox only, `*.iam.gserviceaccount.com` = WIF SA) and verify permissions via `get-iam-policy` / `testIamPermissions`.
2. **Group-Only IAM & Keyless OIDC**: Never bind personal user emails (`tupynamba@`, `@gmail.com`) directly to Org/Folder/Project IAM; bind exclusively to Cloud Identity Groups (`gcp-org-admins@`, `gcp-billing-admins@`, `gcp-security-auditors@`, `gcp-developers@`) and keyless WIF Service Accounts (zero static JSON keys).
3. **DDD Hierarchy & Project Isolation**: Organize all projects under Org `530268058180` folders (`foundation`, `platform`, `ecosystem/{commercial,clients,internal-oss}`, `sandbox`). Keep `tupynambalucas-sso` (`1015678507430`) minimal (SSO + WIF + Cloud Identity only); never enable Workspace MCPs or AI agent clients there — run them in `tupynambalucas-workspace` (`212360580473`).
4. **Hybrid MCP + CLI Routing & IaC SSOT**: Prefer Google Managed Remote MCPs (`cloudresourcemanager`, `iam`, `orgpolicy`, `cloudasset`, `policytroubleshooter`, `cloudcli.googleapis.com/mcp`) when `roles/mcp.toolUser` is active; use local `gcloud` CLI (or `@google-cloud/gcloud-mcp`) for `auth`, `config`, `iam service-accounts`, `identity groups`, and `alpha`/`beta`. Persist all structural changes in OpenTofu (`foundation/infra/gcp/`).
