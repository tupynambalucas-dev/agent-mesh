<context-hierarchy>
  <parent src="../../AGENTS.md" type="subsystem-rules" />
  <system-instruction>
    AGENT: You are operating in the mcp-communications server package (Layer 3). Read "../../AGENTS.md" before editing.
  </system-instruction>
</context-hierarchy>

# MCP Server: `@tupynambalucas-dev/mcp-communications` (`tupynambalucas.dev`)

Stateless MCP server (`dist/bin.cjs`) exposing Discord REST API v10 channel/RBAC/webhook management and Edge Notifications Worker dispatch tools for `tupynambalucas.dev`.


## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-communications build
pnpm --filter @tupynambalucas-dev/mcp-communications typecheck
```

## Guardrails

- Never log or return plaintext `DISCORD_BOT_TOKEN` or `NOTIFICATIONS_API_KEY`.
- Always enforce `allowed_mentions: { parse: [] }` when executing Discord webhooks.
- Never require a persistent WebSocket Gateway or Docker daemon; keep all operations 100% stateless REST via native `fetch`.
