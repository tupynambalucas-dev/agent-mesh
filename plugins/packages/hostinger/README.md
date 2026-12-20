# Hostinger Operations Plugin (`@tupynambalucas-dev/plugin-hostinger`)

Enterprise plugin wrapping the official [`@hostinger/mcp`](https://github.com/hostinger/mcp) server for auditing and managing Hostinger domains, DNS zones, hosting plans, websites, and billing under client-scoped credential isolation.

## Configuration

Set `HOSTINGER_API_TOKEN` via Infisical or client-local `.env` (requires Node.js 24+ and `pnpm add -g @hostinger/mcp`), or leave unset to authenticate via Hostinger's hosted OAuth endpoint (`https://mcp.hostinger.com`).

## Included Capabilities

- **Rule**: `rules/hostinger.md` (client-scoped token hygiene, risk-tiered execution gates, DNS backup prior to Cloudflare migration).
- **Skill**: `skills/hostinger-ops-operator/SKILL.md` (`search`, `execute-read`, `execute-write`, `execute-destructive`, `multi-execute-*`).
