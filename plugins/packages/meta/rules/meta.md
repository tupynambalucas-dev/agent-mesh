---
trigger: model_decision
description: "Apply when operating Meta Graph API v21+ for WhatsApp Business Cloud API templates/campaigns, Instagram publishing, or Meta App compliance."
---

# Meta Domain Rules

1. **Credential Isolation**: Keep `META_SYSTEM_USER_TOKEN` and `META_APP_SECRET` restricted to Infisical (`/communications/meta`) and `@tupynambalucas-dev/mcp-meta`; never echo plaintext tokens or secrets.
2. **WhatsApp 24-Hour Policy**: Outside an active 24-hour customer service window, outbound WhatsApp messages MUST use pre-approved HSM templates (`meta_wa_send_template`).
3. **Human Confirmation Gates (`dryRun`)**: Require explicit maintainer confirmation before passing `dryRun: false` to `meta_ig_publish_media` (public social publishing) or `meta_wa_delete_template`.
4. **Webhook Signature Verification**: Validate `X-Hub-Signature-256` HMAC-SHA256 on all inbound Meta webhooks (`meta_verify_webhook_signature`).
