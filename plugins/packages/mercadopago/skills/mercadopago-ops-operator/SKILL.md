---
name: mercadopago-ops-operator
description: "Operates Mercado Pago sandbox users, webhooks, quality audits, and Orders API logs via the official remote MCP server."
---

# Mercado Pago Operations Operator (`mercadopago-ops-operator`)

Operates Mercado Pago integrations through the official remote MCP server (`https://mcp.mercadopago.com/mcp`, `mercadolibre/mercadopago-mcp-server`) via the plugin's pure Node.js `stdio -> Streamable HTTP` bridge.

## 1. Authentication Modes

- **Headless Bearer Token (Default)**: Set `MERCADOPAGO_ACCESS_TOKEN` (`TEST-...` for sandbox or `APP_USR-...` for production) via Infisical or client-local `.env` (`ecosystem/clients/<client>/.env`). Unlocks 10 operational tools with zero OAuth browser popups.
- **OAuth 2.0 Only Tools**: `create_application`, `application_list`, and `get_credentials` require interactive OAuth 2.0 on `https://mcp.mercadopago.com/mcp`. Never echo returned credentials into chat or versioned files.

## 2. Standard Operational Workflows

### Workflow A: Sandbox Bootstrap (`MLB` Brazil)
1. Call `create_test_user` twice (`site_id: "MLB"`) for `profile: "seller"` and `profile: "buyer"`.
2. Fund the buyer account via `add_money_test_user` (Brazil limits: `100` to `50000` BRL).

### Workflow B: Webhooks & Diagnostics
1. Verify the target Worker webhook URL validates HMAC `x-signature` + `x-request-id`.
2. Obtain explicit human confirmation before updating production `callback` via `save_webhook` (`callback`, `callback_sandbox`, `topics`).
3. Audit delivery health and retry errors via `notifications_history_diagnostics`.

### Workflow C: Quality & Orders API Debugging
1. Run `quality_checklist` before go-live to verify required fields and best practices.
2. After a production transaction, run `quality_evaluation` with `payment_id` (Payments/Checkout Pro) or `order_id` (Orders API).
3. For Orders API test flows, inspect with `list_test_orders` and `search_order_logs` (metadata only), and trigger test transitions with `simulate_test_order_status` (`ORDTST*` IDs only, after explicit user confirmation).
4. Query upstream references anytime via `search-documentation` (`language: "pt" | "en" | "es"`).
