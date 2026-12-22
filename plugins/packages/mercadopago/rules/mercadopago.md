---
trigger: model_decision
description: "Apply when configuring, auditing, or debugging Mercado Pago integrations, Checkout Pro, Checkout Bricks, Split 1:1, or webhooks."
---

# Mercado Pago Domain Rules

1. **Zero Secret Echo**: Resolve `MERCADOPAGO_ACCESS_TOKEN`, `MERCADOPAGO_CLIENT_SECRET`, and `MERCADOPAGO_WEBHOOK_SECRET` exclusively via Infisical or client-local `.env` cascade. Never print credentials or raw `get_credentials` output in chat, logs, or versioned files.
2. **Production Mutation Gate**: Require explicit human confirmation before calling `save_webhook` with a production `callback` URL, `create_application` on a live account, or any mutation affecting live payments.
3. **Split 1:1 API Invariant**: For Marketplace Split 1:1, use `POST /checkout/preferences` (`marketplace_fee`, Checkout Pro) or `POST /v1/payments` (`application_fee`, Checkout Bricks). Do not migrate Split 1:1 to `POST /v1/orders` unless official Mercado Pago documentation explicitly declares `marketplace_fee` parity.
4. **Webhook Security**: Every webhook endpoint configured via `save_webhook` MUST verify the `x-signature` HMAC-SHA256 header with `x-request-id`, return `200 OK` fast, and enforce idempotent processing.
