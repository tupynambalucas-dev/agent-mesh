<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the scripts bounded context of agent-mesh. If you have not read "../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# Scripts Subsystem Agent Context Router

Layer-2 context router for orchestration, validation, multi-harness compilation, and publishing scripts in `agent-mesh/scripts/`.

## Verification Commands (Commands-First)

```bash
pnpm plugins:audit-tokens
pnpm plugins:build
pnpm plugins:validate
```

## Navigation & Directory Layout

| Script | Responsibility |
| :--- | :--- |
| [README.md](./README.md) | Developer runbooks for release automation and launcher architecture. |
| [audit-token-budget.mts](./audit-token-budget.mts) | Enforces always-on token cap (`<= 3,500`), skill description caps, and line caps. |
| [build-plugins.mts](./build-plugins.mts) | Compiles multi-harness Claude Code plugin outputs into `dist-plugins/`. |
| [install-pack.mts](./install-pack.mts) | Installs preset packs locally via atomic physical copy (zero symlinks). |
| [mesh-use.mts](./mesh-use.mts) | Updates `org/.agents/plugins.json` pack filters (`include_only`/`exclude`). |
| [publish-root.mts](./publish-root.mts) | Idempotent Stage-2 publisher for `@tupynambalucas-dev/agent-mesh` (`409` no-op). |

## Operational Guardrails

- NEVER log plaintext tokens or credentials to `stdout`/`stderr`.
- Keep scripts cross-platform (Windows PowerShell + WSL2 + Linux CI) with forward-slash path normalization.

## Required Skills

- `plugin-architect`, `rule-architect`, `hook-architect`.
