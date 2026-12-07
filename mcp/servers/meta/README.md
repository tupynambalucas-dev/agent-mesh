# `@tupynambalucas-dev/mcp-meta`

Sovereign stateless Meta Graph API v21.0 MCP server for `tupynambalucas.dev`:
- Built on `@tupynambalucas-dev/mcp-core-communications` (native `fetch`, 429 backoff, secret redaction, `dryRun` gates).
- Modular Toolsets (`META_MCP_TOOLSETS` / `--toolsets`): `diagnostics`, `whatsapp`, `instagram` (default: `all`).
- Read-Only Mode (`META_MCP_READ_ONLY=true` / `--read-only`).

## Environment Variables (Infisical `/communications/meta`)

- `META_SYSTEM_USER_TOKEN`
- `META_APP_ID` / `META_APP_SECRET`
- `META_WABA_ID` / `META_PHONE_NUMBER_ID`
- `META_IG_USER_ID`
- `META_GRAPH_API_VERSION` (optional, default: `v21.0`)
