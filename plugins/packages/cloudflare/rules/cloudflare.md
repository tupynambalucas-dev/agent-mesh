---
trigger: glob
globs: "wrangler.*, cloudflare.config.ts, **/workers/**"
description: "Cloudflare Workers, bindings, Email Routing/Sending, Code Mode MCP execution, cf vs wrangler CLI, observability, and API token guardrails."
---

# Cloudflare Domain Rules

1. **Live Documentation & Code Mode Discovery**: Never speculate on Cloudflare APIs, bindings, or quotas. Use `cloudflare` MCP `docs` for guidance, `search` to inspect `spec.paths` and `x-api-token-group` permissions (never call `cloudflare.request` inside `search`), and `execute` to run batched API operations in the Dynamic Worker sandbox.
2. **Deterministic CLI Selection**: Use `cf` CLI for new projects and `cloudflare.config.ts`; preserve `wrangler` (`dev`, `build`, `deploy`, `wrangler types`) for existing `wrangler.{jsonc,json,toml}` projects.
3. **Production Observability**: Set `compatibility_date` to current date for new Workers and enable `observability.enabled: true` and `observability.traces.enabled: true`.
4. **Email Routing & Email Sending Execution**: Manage zone Email Routing rules (`GET/POST/PUT/DELETE /zones/{zone_id}/email/routing/rules`, `/catch_all`) and settings directly via `cloudflare` MCP `execute` when `Email Routing Rules` / `Zone Settings` permissions are granted; report `HTTP 403` missing permission groups explicitly (e.g., `Email Routing Addresses` or `Email Sending`) instead of retrying blindly.
5. **API Token Hygiene**: Prefer Account API Tokens (`cfat_*`) with `Account Settings -> Read`; use User API Tokens (`cfut_*`) only when Turnstile API is required. Never use Global API Keys (`cfk_*`) or IP filtering with `mcp.cloudflare.com/mcp`. Never bypass Turnstile.
6. **Destructive Confirmation Gate**: Preview CLI mutations with `--dry-run`, inspect existing state with `GET` before mutating via `execute`, and require explicit user confirmation before `DELETE` on zones, DNS, Workers, D1, R2, KV, WAF rulesets, or active Email Routing rules.
