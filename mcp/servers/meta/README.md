# Meta Graph API MCP Server (`@tupynambalucas-dev/mcp-meta`)

Sovereign stateless Meta Graph API v21.0 MCP server (`dist/bin.cjs` Stdio + `dist/index.cjs` HTTP) for `tupynambalucas.dev`, built on [`@tupynambalucas-dev/mcp-core-communications`](../../core/communications/README.md).

---

## 1. Capabilities & Modular Toolsets

- **Shared Kernel Foundation**: Built on `@tupynambalucas-dev/mcp-core-communications` (native `fetch`, HTTP `429` backoff, secret redaction, `dryRun` gates).
- **Modular Toolsets (`META_MCP_TOOLSETS` / `--toolsets`)**: `diagnostics`, `whatsapp`, `instagram` (default: `all`).
- **Read-Only Mode (`META_MCP_READ_ONLY=true` / `--read-only`)**: Exposes only read-only diagnostic and query tools.

---

## 2. Environment Variables (Infisical `/communications/meta`)

- `META_SYSTEM_USER_TOKEN`: System User access token for Graph API v21+ calls.
- `META_APP_ID` / `META_APP_SECRET`: Meta App credentials for token debugging and webhook signature verification.
- `META_WABA_ID` / `META_PHONE_NUMBER_ID`: WhatsApp Business Account and phone number identifiers.
- `META_IG_USER_ID`: Instagram Business account identifier.
- `META_GRAPH_API_VERSION`: Optional Graph API version override (default: `v21.0`).

---

## 3. Build & Verification

```bash
pnpm --filter @tupynambalucas-dev/mcp-meta build
pnpm --filter @tupynambalucas-dev/mcp-meta typecheck
```
