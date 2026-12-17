---
name: hook-architect
description: "Authors multi-harness lifecycle hooks (root hooks.json for Antigravity, compiled hooks/hooks.json for Claude Code)."
---

# Hook Architect (`hook-architect`)

Specification for designing, authoring, and auditing lifecycle hooks across Google Antigravity and Claude Code.

## 1. Multi-Harness Placement Invariant

- **Source & Antigravity (`plugins/packages/<plugin>/hooks.json`)**: MUST live at the plugin root using relative paths (`./scripts/...`, no `${PLUGIN_ROOT}`). Native Antigravity loaders ignore `hooks/hooks.json`.
- **Claude Code (`dist-plugins/<plugin>/hooks/hooks.json`)**: Compiled automatically by `scripts/build-plugins.mts` with `${CLAUDE_PLUGIN_ROOT}` variable expansion.

## 2. Events & Schema

| Event | Firing Trigger | Matcher | Structure |
| :--- | :--- | :--- | :--- |
| `SessionStart` | Session initialization | None | Flat handler list |
| `PreToolUse` | Before tool call (non-zero blocks) | Tool name regex | Grouped (`matcher` + `hooks`) |
| `PostToolUse` | After tool call | Tool name regex | Grouped (`matcher` + `hooks`) |
| `PreInvocation` / `PostInvocation` | Around model turn | None | Flat handler list |
| `Stop` | Session termination | None | Flat handler list |

## 3. Guardrails & Token Hygiene

- **Keep `SessionStart` Output Lean**: Any `stdout` printed by `SessionStart` is injected into context—keep messages under 1-2 concise lines (zero boilerplate).
- **Explicit Timeouts**: Always set `timeout` (seconds) to prevent deadlocks.
- **Zero Plaintext Secrets**: Resolve credentials via environment variables or Infisical, never inline in hook commands.
- **Zero-Dependency Runtime**: Author hook scripts as self-contained CommonJS (`.cjs`) files using only Node built-ins (`fs`, `path`) so they run identically across Windows PowerShell, WSL2, and Linux CI.

## 4. Reference Templates

- [Multi-Harness Hook Templates](./references/hook-templates.md): Production `hooks.json` schema examples and zero-dependency `.cjs` governance hook skeleton.
