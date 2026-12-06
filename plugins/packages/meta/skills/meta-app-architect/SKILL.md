---
name: meta-app-architect
description: Audit Meta App tokens, webhook subscriptions, X-Hub-Signature-256 verification, and foundation/identity/apps/meta SSOT compliance.
---

# Meta App Compliance Architect

Use this skill when auditing Meta App configuration, System User tokens, webhook subscriptions, or preparing declarative manifests under `foundation/identity/apps/meta/<slug>/`.

## Verification Checklist

1. Run `meta_debug_token` to confirm required scopes (`whatsapp_business_management`, `whatsapp_business_messaging`, `instagram_basic`, `instagram_content_publish`, `pages_show_list`) and non-expired status.
2. Run `meta_get_app_subscriptions` to verify active webhook callback URLs.
3. Verify `X-Hub-Signature-256` handling with `meta_verify_webhook_signature`.
4. Ensure Meta App Review compliance URLs point to `https://identity-portal.tupynambalucas.dev/{terms,privacy,data-deletion}`.
