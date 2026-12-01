# Multi-Harness Manifest & Presets Reference

## 1. Cross-Harness File Placement Matrix
| Component | Agent Plugins 1.0.0 | Google Antigravity | Claude Code |
| :--- | :--- | :--- | :--- |
| Manifest | `plugin.json` (`$schema: https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`) | `.antigravity-plugin/plugin.json` (supports `"disabled": true`) | `.claude-plugin/plugin.json` (`userConfig`, `dependencies`) |
| MCP Config | `mcp.json` (`$schema: .../mcp.schema.json`, explicit `type`) | `mcp_config.json` (`variables` per server) | `.mcp.json` (`${CLAUDE_PLUGIN_ROOT}`) |
| Hooks | Reverse-namespace outside core 1.0.0 | Root `hooks.json` (`./scripts/...`, no `${PLUGIN_ROOT}`) | `hooks/hooks.json` (`${CLAUDE_PLUGIN_ROOT}`) |
| Rules | `rules/<plugin>.md` | `rules/<plugin>.md` (`trigger: glob\|model_decision`; `AGENTS.md` only in `atelier`) | `.claude/rules/<plugin>.md` (`paths:` array) |

## 2. Four Installation & Activation Channels
1. **`org/` Hot-Reload**: `pnpm mesh:use <core|github|cloud|workspace|profile|all>` updates `org/.agents/plugins.json`.
2. **Local Antigravity Staging**: `pnpm mesh:install --preset <pack|all> --scope <user|project>` (atomic physical copy, zero symlinks).
3. **Claude Code Native**: `claude plugin install preset-all@agent-mesh` (Meta-Plugin `dependencies`).
4. **Enterprise CLI (`foundation/extensions/gh-tl`)**: `gh tl mesh init --preset <pack|all>` + `gh tl mesh sync` + `gh tl mesh doctor`.
