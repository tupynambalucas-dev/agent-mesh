<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Scripts Subsystem Agent Context Router

Layer-2 context router for orchestration, token auditing, multi-harness compilation, pack installation, and publishing scripts in `agent-mesh/scripts/`.

## Verification Commands (Commands-First)

```bash
pnpm plugins:audit-tokens
pnpm plugins:build
pnpm plugins:validate
```

## Architectural Boundaries & Ubiquitous Language

- **Native Node TypeScript (`.mts`)**: Scripts run directly on Node.js `>= 22.x` without a separate build step and are invoked via root `package.json` scripts (`plugins:*`, `mesh:*`, `packages:publish`).
- **Scope**: Owns monorepo-level orchestration; per-plugin and per-MCP runtime launchers live in their respective packages (`scripts/launcher.cjs`).

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **2** | **Subsystem Docs** | [`README.md`](./README.md) | Developer runbooks for release automation and two-tier launcher architecture. |
| **Src** | **Token Auditor** | [`audit-token-budget.mts`](./audit-token-budget.mts) | Enforces always-on token cap (`<= 3,500`), skill description caps, and line caps. |
| **Src** | **Plugin Compiler** | [`build-plugins.mts`](./build-plugins.mts) | Compiles multi-harness Claude Code plugin outputs into `dist-plugins/`. |
| **Src** | **Pack Installer** | [`install-pack.mts`](./install-pack.mts) | Installs preset packs locally via atomic physical copy (zero symlinks). |
| **Src** | **Pack Switcher** | [`mesh-use.mts`](./mesh-use.mts) | Updates `org/.agents/plugins.json` pack filters (`include_only`/`exclude`). |
| **Src** | **Root Publisher** | [`publish-root.mts`](./publish-root.mts) | Idempotent Stage-2 publisher for `@tupynambalucas-dev/agent-mesh` (`409` no-op). |

## Operational & Security Guardrails

- **Secret Hygiene**: NEVER log plaintext tokens, npm auth headers, or credentials to `stdout`/`stderr`.
- **Cross-Platform Determinism**: Keep all scripts compatible with Windows PowerShell, WSL2, and Linux CI using forward-slash path normalization.

## Architectural Plans & Dual-Storage Matrix

- Active plans reside under `../.agents/plans/{pending,backlog,completed,superseded}/` in `pt-BR` and stay mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Atelier**: `plugin-architect`, `rule-architect`, `hook-architect`, `router-architect`.
