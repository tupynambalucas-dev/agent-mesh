---
name: google-admin-directory-auditor
description: "Audits Google Admin Console OUs, Admin Roles separation, 2FA compliance, Trust internal apps, and Cloud Identity Free boundaries."
---

# Google Admin Directory Auditor (`google-admin-directory-auditor`)

Security and governance checklist for Google Admin Console (`https://admin.google.com`, Customer ID `C01yqweao`, domain `tupynambalucas.dev`).

## 1. Admin Role Separation of Duties

| Role | Assigned Principal | Guardrail |
| :--- | :--- | :--- |
| **Super Admin** | `admin@tupynambalucas.dev` ONLY | Break-glass emergency account; never used for daily `gcloud`, MCP, or CI/CD. |
| **Groups Administrator** | `identity-group-sync@tupynambalucas-sso.iam.gserviceaccount.com` (`Unique ID: 110860368375561272783`) | Assigned directly as Service Account (**zero DWD**); manages Cloud Identity Groups only. |
| **User Management Admin** | Future `--scope=directory` automation only | Strictly scoped to user/OU lifecycle with mandatory human confirmation; never `Super Admin`. |

## 2. Cloud Identity Free & SSO Compliance Checks

1. **Shallow OU Tree**: Keep Organizational Units flat (`Root`, `Admins`, `Staff`, `Service/Automation`) so policy inheritance stays predictable.
2. **2-Step Verification (2FA)**: Enforce hardware key / authenticator 2FA on `admin@tupynambalucas.dev` and all staff accounts (`tupynamba@`, `vitoria@`).
3. **Trust Internal Apps**: Ensure `Security > Access and data control > API controls > Settings > Trust internal apps` is enabled so Cloudflare Access Google Workspace IdP (`Internal` OAuth Web Client in `tupynambalucas-sso`) returns groups seamlessly.
4. **Cloud Identity Free Licensing Boundary**: Accounts under Cloud Identity Free do not hold paid Gmail/Calendar/Chat seats; route corporate email via Cloudflare Email Routing and scope `gwork`/`gwscli` to `drive`, `docs`, `sheets`, `slides`, and `people`.
5. **No Official Google MCP**: Neither Google Workspace Remote MCPs (`/mcp/v1`) nor `gwscli` expose Admin Console mutations; route group ops to `google-admin-groups-operator` and Admin Console UI changes to `manual-actions.md`.
