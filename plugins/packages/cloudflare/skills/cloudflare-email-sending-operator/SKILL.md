---
name: cloudflare-email-sending-operator
description: Onboard Cloudflare Email Sending domains, verify SPF/DKIM/DMARC DNS, send transactional emails via MCP or Wrangler, and manage suppressions.
---

# Cloudflare Email Sending Operator

Operate **Cloudflare Email Sending** (domain onboarding, DNS verification, transactional dispatch, quotas, and suppression lists) via the Cloudflare Code Mode MCP (`execute`) and `wrangler email sending`.

## 1. Required API Token Permissions

Use an **Account API Token (`cfat_*`)** with **Client IP Address Filtering disabled**:

| Scope | Permission | Level | Purpose |
| :--- | :--- | :--- | :--- |
| **Account** | `Account Settings` | `Read` | MCP bootstrap (`whoami`). |
| **Account** | `Email Sending` | `Edit` | Domain onboarding, sending, limits, reputation, suppressions. |
| **Zone** | `Zone` | `Read` | Resolve `zone_id`. |
| **Zone** | `DNS` | `Edit` | Auto-provision MX, SPF, DKIM, and Return-Path records. |
| **Zone** *(optional)* | `Analytics` | `Read` | GraphQL deliverability datasets (`emailSendingAdaptive`). |

If `/zones/{zone_id}/email/sending/subdomains` or `wrangler email sending list` returns **`HTTP 403` (`code 10000`)**, stop and report that **`Account -> Email Sending: Edit`** is missing on `CLOUDFLARE_API_TOKEN`.

## 2. Domain Onboarding & DNS Verification Workflow

1. **Inspect current state (idempotent)**:
   - CLI: `npx wrangler email sending list`
   - MCP `execute`: `GET /zones/${zoneId}/email/sending/subdomains`
2. **Onboard domain**:
   - CLI (preferred — auto-creates DNS): `npx wrangler email sending enable <domain>`
   - MCP `execute`: `POST /zones/${zoneId}/email/sending/subdomains` with `{ name: "<domain>" }`
3. **Verify DNS propagation**:
   - CLI: `npx wrangler email sending dns get <domain>`
   - MCP `execute`: `GET /zones/${zoneId}/email/sending/subdomains/${tag}/dns/status`
   - Confirm `"status": "ready"`, `"errors": []`, and active records: 3 MX (`route1..3.mx.cloudflare.net` on `cf-bounce.<domain>`), SPF (`include:_spf.mx.cloudflare.net`), DKIM (`cf-bounce._domainkey.<domain>`), and DMARC (`_dmarc.<domain>`).

## 3. Transactional Sending Paths

- **Production Workers (Preferred — Zero API Keys)**: Declare `"send_email": [{ "name": "EMAIL" }]` in `wrangler.jsonc` and call `env.EMAIL.send({ from: { email, name }, to, subject, text, html })`.
- **MCP / REST API (External / Ops)**: Call `POST /accounts/${accountId}/email/sending/send` using `{ from: { address, name }, to, subject, text, html }`. Note the schema difference: REST uses `from.address` and `reply_to`; Workers binding uses `from.email` and `replyTo`.
- **CLI Smoke Test**: `npx wrangler email sending send --from <addr> --to <addr> --subject <subj> --text <body>`.
- Always provide **both `text` and `html`** bodies. Never use Cloudflare Email Sending for bulk marketing campaigns.

## 4. Quotas, Reputation & Suppressions

Inspect delivery health via MCP `execute`:
- `GET /accounts/${accountId}/email/sending/limits` — account quotas.
- `GET /accounts/${accountId}/email/sending/reputation` — sender reputation status.
- `GET /accounts/${accountId}/email/sending/suppressions` — suppressed recipients.

## 5. Safety & Destructive Confirmation Gate

- Always run `GET` before mutating subdomains or suppressions.
- **Require explicit user confirmation** before executing `DELETE` on `/zones/{zone_id}/email/sending/subdomains/{id}` or bulk-modifying suppressions.
- Never log or echo plaintext tokens or recipient PII in scripts or commits.

## 6. Extended Reference

Read [references/api-and-dns-reference.md](references/api-and-dns-reference.md) for copy-paste Code Mode MCP (`execute`) scripts, DNS record anatomy, and error handling.
