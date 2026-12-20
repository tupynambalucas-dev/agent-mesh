---
trigger: model_decision
description: "Apply when auditing or managing Hostinger domains, DNS records, hosting plans, websites, or billing via @hostinger/mcp."
---

# Hostinger Domain Rules

1. **Client-Scoped Token Hygiene**: Resolve `HOSTINGER_API_TOKEN` exclusively via Infisical or client-local `.env` cascade; never commit tokens or write plaintext credentials into `mcp.json`.
2. **Risk-Tiered Execution**: Always run `search` and `execute-read` before any mutation. Require explicit human confirmation before invoking `execute-write`, `execute-destructive`, or `multi-execute-destructive`.
3. **DNS Migration Safety**: Export and verify all `MX`, `SPF`, `DKIM`, `DMARC`, `A`, and `CNAME` records before modifying nameservers or switching a domain to Cloudflare.
