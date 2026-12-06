---
name: meta-whatsapp-operator
description: Manage WhatsApp Business Cloud API phone numbers, HSM templates, and outbound template dispatch via @tupynambalucas-dev/mcp-meta.
---

# Meta WhatsApp Business Operator

Use this skill to manage WhatsApp Business Account (WABA) phone numbers, HSM message templates, and outbound template messages via `@tupynambalucas-dev/mcp-meta` (`--toolsets diagnostics,whatsapp`).

## Core Tools

- `meta_wa_list_phone_numbers`: Inspect verified WABA phone numbers.
- `meta_wa_list_templates`: Audit HSM templates and approval states (`APPROVED`, `PENDING`, `REJECTED`).
- `meta_wa_create_template`: Submit new `UTILITY`, `MARKETING`, or `AUTHENTICATION` templates.
- `meta_wa_delete_template`: Delete template (`dryRun: true` default; confirm before `dryRun: false`).
- `meta_wa_send_template`: Send an approved HSM template to an E.164 recipient.

## Guardrails

- Conversational 1:1 WhatsApp chat belongs exclusively in `ecosystem/commercial/omnichannel` (Tenant Zero); use this skill for WABA administration and HSM outbound campaigns.
- Always run `meta_wa_list_templates` to confirm `APPROVED` status before `meta_wa_send_template`.
