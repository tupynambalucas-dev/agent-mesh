---
name: plugin-architect
description: "Authors and validates multi-harness Agent Plugins (Agent Plugins 1.0.0, Antigravity, Claude Code) and presets."
---

# Agent Plugin Architect (`plugin-architect`)

Governs multi-harness plugin authoring, Dual-Mode `org/` hot-reload, and compiled release bundles in `agent-mesh`.

## 1. Dual-Mode Multi-Harness Architecture
1. **Source (`plugins/packages/<slug>/` — Hot-Reload in `org/`)**:
   - Contains `plugin.source.json`, `.antigravity-plugin/plugin.json` (or `plugin.json`), `mcp_config.json`, `hooks.json` (root), `rules/<slug>.md` (`trigger: glob|model_decision`; only `atelier` uses `rules/AGENTS.md`), `skills/<name>/SKILL.md` (1 level deep, <= 90 lines, `description` <= 140 chars), and `scripts/launcher.cjs`.
2. **Compiled (`dist-plugins/<slug>/` — External Releases)**:
   - Emitted by `scripts/build-plugins.cjs`: Agent Plugins 1.0.0 root `plugin.json` + `mcp.json` (`$schema` 1.0.0 closed schema), `.antigravity-plugin/plugin.json` + `mcp_config.json` + `hooks.json`, and `.claude-plugin/plugin.json` + `.mcp.json` + `hooks/hooks.json` with embedded `dist/bin.cjs`.
3. **Presets (`presets.json`)**: Register plugins in canonical packs (`preset-core`, `preset-github`, `preset-cloud`, `preset-workspace`, `preset-profile`, `preset-all`).

## 2. Validation Gates
- Run `pnpm plugins:validate`, `node scripts/audit-token-budget.cjs`, and `pnpm plugins:build` before opening a PR.
