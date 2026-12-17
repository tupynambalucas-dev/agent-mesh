<context-hierarchy>
  <parent src="../../AGENTS.md" type="subsystem-rules" />
  <system-instruction>
    AGENT: You are operating in the mcp-core-communications Shared Kernel package (Layer 3). Read "../../AGENTS.md" before editing.
  </system-instruction>
</context-hierarchy>

# Shared Kernel: `@tupynambalucas-dev/mcp-core-communications`

Minimal, pure Shared Kernel consumed by `@tupynambalucas-dev/mcp-communications`, `@tupynambalucas-dev/mcp-discord`, and `@tupynambalucas-dev/mcp-meta`.


## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-core-communications build
pnpm --filter @tupynambalucas-dev/mcp-core-communications typecheck
pnpm --filter @tupynambalucas-dev/mcp-core-communications test
```

## Guardrails

- Keep this package strictly provider-agnostic: NEVER add Discord-specific (Snowflakes, bitfields) or Meta-specific (HSM, Instagram containers) logic here; those belong inside each server's private ACL (`mcp/servers/<provider>/src/acl/`).
- Never log or leak plaintext secrets in error messages; always pass error output through `redactSecrets()`.
- Enforce Zero-Emoji invariant (`stripUnicodeEmojis()`) and deterministic `dry_run` previews across all downstream MCP servers.
