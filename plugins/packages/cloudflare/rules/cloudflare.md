---
trigger: glob
globs: "wrangler.*, cloudflare.config.ts, **/workers/**"
description: "Cloudflare Workers, bindings, cf vs wrangler CLI, observability, and API token guardrails."
---

# Cloudflare Domain Rules

1. **Live Documentation Retrieval**: Never speculate on Cloudflare APIs, bindings, or quotas. Verify via `cloudflare` MCP (`docs`, `search`) or `https://developers.cloudflare.com/<route>/index.md`.
2. **Deterministic CLI Selection**: Use `cf` CLI for new projects and `cloudflare.config.ts`; preserve `wrangler` (`dev`, `build`, `deploy`, `wrangler types`) for existing `wrangler.{jsonc,json,toml}` projects.
3. **Production Observability**: Set `compatibility_date` to current date for new Workers and enable `observability.enabled: true` and `observability.traces.enabled: true`.
4. **API Token Hygiene**: Prefer Account API Tokens (`cfat_*`) with `Account Settings -> Read`; use User API Tokens (`cfut_*`) only when Turnstile API is required. Never use Global API Keys (`cfk_*`) or IP filtering with `mcp.cloudflare.com/mcp`. Never bypass Turnstile.
5. **Destructive Confirmation Gate**: Preview CLI mutations with `--dry-run` and require explicit user confirmation before `DELETE` on zones, DNS, Workers, D1, R2, KV, or WAF rulesets.
