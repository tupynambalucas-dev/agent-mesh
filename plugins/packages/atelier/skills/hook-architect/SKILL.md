---
name: hook-architect
description: "Authors multi-harness lifecycle hooks (root hooks.json for Antigravity, compiled hooks/hooks.json for Claude Code)."
---

# Hook Architect (`hook-architect`)

Specification for designing, authoring, and auditing lifecycle hooks across Google Antigravity and Claude Code.

## 1. Multi-Harness Placement Invariant (Agent Plugins 1.1.0)

- **Portable `hooks.json` (`plugins/packages/<plugin>/hooks.json`)**: MUST live at the plugin root declaring `"$schema": "https://agent-plugins.org/schemas/1.1.0/hooks.schema.json"` with top-level `"hooks": { ... }` (`command` + `args` using `${PLUGIN_ROOT}/scripts/...`, `snake_case` stdin/stdout, empty stdout for no-opinion).
- **Dual-Mode Hook Scripts (`.cjs`)**: Scripts SHOULD accept both portable 1.1.0 `snake_case` (`hook_event_name`, `tool_name`, `tool_input`) and native Antigravity `camelCase` (`toolCall.name`, `toolCall.args`), emitting `additional_context` / `decision: allow|deny` in 1.1.0 mode.
- **Claude Code (`dist-plugins/<plugin>/hooks/hooks.json`)**: Compiled automatically by `scripts/build-plugins.mts` with `${CLAUDE_PLUGIN_ROOT}` variable expansion.

## 2. Events & Schema

| Event | Firing Trigger | 1.1.0 Portable Output (`stdout`, exit `0`) |
| :--- | :--- | :--- |
| `SessionStart` | Session initialization | `{"additional_context": "..."}` |
| `UserPromptSubmit` | Before user prompt reaches model | `{"additional_context": "..."}` or `{"decision": "deny", "reason": "..."}` |
| `PreToolUse` | Before any tool executes | `{"decision": "allow"}` or `{"decision": "deny", "reason": "..."}` |
| `PostToolUse` | After a tool completes | `{"additional_context": "..."}` |
| `Stop` | On normal turn completion | `{"decision": "continue", "reason": "..."}` |

## 3. Guardrails & Token Hygiene

- **Keep `SessionStart` Output Lean**: Any `stdout` printed by `SessionStart` is injected into context—keep messages under 1-2 concise lines (zero boilerplate).
- **Explicit Timeouts**: Always set `timeout` (seconds) to prevent deadlocks.
- **Zero Plaintext Secrets**: Resolve credentials via environment variables or Infisical, never inline in hook commands.
- **Zero-Dependency Runtime**: Author hook scripts as self-contained CommonJS (`.cjs`) files using only Node built-ins (`fs`, `path`) so they run identically across Windows PowerShell, WSL2, and Linux CI.

## 4. Reference Templates

- [Multi-Harness Hook Templates](./references/hook-templates.md): Production `hooks.json` schema examples and zero-dependency `.cjs` governance hook skeleton.
