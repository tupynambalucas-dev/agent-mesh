<context-hierarchy>
  <parent src="../../AGENTS.md" type="subsystem-rules" />
  <system-instruction>
    AGENT: You are operating in the mcp-discord server package (Layer 3). Read "../../AGENTS.md" before editing.
  </system-instruction>
</context-hierarchy>

# MCP Server: `@tupynambalucas-dev/mcp-discord`

Sovereign stateless Discord REST API v10 MCP server (`dist/bin.cjs` Stdio + `dist/index.cjs` HTTP) built on `@tupynambalucas-dev/mcp-core-communications`.


## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-discord build
pnpm --filter @tupynambalucas-dev/mcp-discord typecheck
```

## Guardrails

- 100% stateless REST API v10 via native `fetch` — NEVER introduce `discord.js`, WebSocket Gateway, or Privileged Intents.
- Always enforce `DISCORD_ALLOWED_GUILDS`, Bot Self-Lockout Prevention when denying `@everyone: VIEW_CHANNEL`, `allowed_mentions: { parse: [] }`, Zero-Emoji sanitization, `X-Audit-Log-Reason`, and `dryRun: true` defaults on destructive tools.
- Never log or return plaintext `DISCORD_BOT_TOKEN` or webhook secrets.
