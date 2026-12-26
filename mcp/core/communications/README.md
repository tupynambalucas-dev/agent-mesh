# Communications Core MCP Library (`@tupynambalucas-dev/mcp-core-communications`)

Minimal Shared Kernel library for all Communications Domain MCP servers in `agent-mesh`.

---

## 1. Consumers

- [`@tupynambalucas-dev/mcp-communications`](../../servers/communications/README.md): Cloudflare Edge Notifications Worker (`notify.tupynambalucas.dev`).
- [`@tupynambalucas-dev/mcp-discord`](../../servers/discord/README.md): Discord REST API v10 Control Plane.
- [`@tupynambalucas-dev/mcp-meta`](../../servers/meta/README.md): Meta Graph API v21+ WhatsApp and Instagram Control Plane.

---

## 2. Exported APIs

- `createRestClient`, `redactSecrets`: Native `fetch` REST client with HTTP `429` (`Retry-After`) exponential backoff, timeout, and automatic secret redaction.
- `stripUnicodeEmojis`, `assertAllowedId`, `buildDryRunResult`: Cross-cutting organizational guardrails.
- `okJson`, `errorResult`, `READ_ONLY_ANNOTATIONS`, `WRITE_ANNOTATIONS`, `DESTRUCTIVE_ANNOTATIONS`: Standardized MCP tool response helpers and tool annotations.
- `SeveritySchema`, `AlertChannelSchema`, `AppProviderSchema`, `AppDriftPointerSchema`, `DryRunOptionSchema`, `AuditReasonSchema`: Shared Zod SSOT schemas.

---

## 3. Development & Build Scripts

```bash
pnpm --filter @tupynambalucas-dev/mcp-core-communications build
pnpm --filter @tupynambalucas-dev/mcp-core-communications test
pnpm --filter @tupynambalucas-dev/mcp-core-communications typecheck
```
