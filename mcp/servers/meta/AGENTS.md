<context-hierarchy>
  <parent src="../../AGENTS.md" type="subsystem-rules" />
  <system-instruction>
    AGENT: You are operating in the mcp-meta server package (Layer 3). Read "../../AGENTS.md" before editing.
  </system-instruction>
</context-hierarchy>

# MCP Server: `@tupynambalucas-dev/mcp-meta`

Sovereign stateless Meta Graph API v21+ MCP server (`dist/bin.cjs` Stdio + `dist/index.cjs` HTTP) built on `@tupynambalucas-dev/mcp-core-communications`.


## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-meta build
pnpm --filter @tupynambalucas-dev/mcp-meta typecheck
```

## Guardrails

- Never echo or log `META_SYSTEM_USER_TOKEN` or `META_APP_SECRET`.
- Always enforce `dryRun: true` defaults on `meta_wa_delete_template` and `meta_ig_publish_media`.
- Keep WhatsApp outbound restricted to approved HSM templates outside the 24-hour customer care window.
