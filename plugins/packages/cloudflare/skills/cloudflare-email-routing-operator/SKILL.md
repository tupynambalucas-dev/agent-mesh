---
name: cloudflare-email-routing-operator
description: "Manages Cloudflare Email Routing rules, catch-all rules, destination addresses, and subaddressing via Code Mode MCP."
---

# Cloudflare Email Routing Operator (`cloudflare-email-routing-operator`)

Automates live Cloudflare Email Routing configuration (named rules, `catch_all`, destination addresses, subaddressing, and Worker-bound routing) via Cloudflare Code Mode MCP (`search` -> `execute`).

## 1. Core Invariants
1. **Idempotent Inspection First**: Always `GET /zones/{zone_id}/email/routing/rules` before creating or mutating rules.
2. **Exact Matcher Rule**: Named rules require one matcher (`{ type: 'literal', field: 'to', value: 'addr@domain.tld' }`) and an action (`forward`, `worker`, or `drop`).
3. **Precedence**: Enabled named rules always take precedence over `catch_all` (`/rules/catch_all`).
4. **Subaddressing**: Toggle `user+tag@domain.tld` via `support_subaddress` on `PATCH /zones/{zone_id}/email/routing`.
5. **Wrangler Reconciliation (`>= 4.113.0`)**: For Worker-bound routes, prefer top-level `"addresses": ["support@example.com"]` in `wrangler.jsonc` (`source: "wrangler"`).
6. **Destructive Gate**: Require explicit user confirmation before executing `DELETE` on active routing rules or destination addresses.

## 2. Reference Playbook
- Load the exact API Token Permissions Matrix and ready-to-run `execute` JS snippets on demand from [references/email-routing-api-playbook.md](./references/email-routing-api-playbook.md).
