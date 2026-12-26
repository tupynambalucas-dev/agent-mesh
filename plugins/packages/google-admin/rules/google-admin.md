---
trigger: model_decision
description: "Apply when managing Google Cloud Identity Free groups, OUs, Admin Roles, 2FA audits, or foundation/identity/directory/ sync."
---

# Google Admin & Cloud Identity Domain Rules

1. **Zero Super Admin in Automation**: Never assign `Super Admin` to any Service Account, MCP server, or CI workflow; reserve `Super Admin` exclusively for break-glass `admin@tupynambalucas.dev`.
2. **Zero Domain-Wide Delegation (DWD) for Groups**: Manage Cloud Identity Groups via `identity-group-sync@tupynambalucas-sso.iam.gserviceaccount.com` (`Unique ID: 110860368375561272783`) assigned directly to the built-in `Groups Administrator` Admin Role — never enable DWD.
3. **GitOps SSOT (`foundation/identity/directory/`)**: Reconcile the 9 GitHub Teams -> Cloud Identity Free Security Groups strictly through `foundation/identity/directory/mapping.yaml` and `sync-groups.mjs` (never mutate synced group memberships manually). Keep the 4 GCP technical IAM groups (`gcp-org-admins@`, `gcp-billing-admins@`, `gcp-security-auditors@`, `gcp-developers@`) and functional `support@tupynambalucas.dev` (non-security) aligned with Tier-0 flat design.
4. **Human Confirmation for User/OU Mutations**: Any Admin SDK Directory write (creating/suspending users, moving OUs, changing Admin Roles) requires explicit human confirmation and uses `User Management Admin` (never `Super Admin`).
