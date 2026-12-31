# Multi-Harness Manifest & Presets Reference

## 1. Cross-Harness File Placement Matrix
| Component | Agent Plugins 1.1.0 | Google Antigravity | Claude Code |
| :--- | :--- | :--- | :--- |
| Manifest | `plugin.json` (`$schema: https://agent-plugins.org/schemas/1.1.0/plugin.schema.json`) | `.antigravity-plugin/plugin.json` (supports `"disabled": true`) | `.claude-plugin/plugin.json` (`userConfig`, `dependencies`) |
| MCP Config | `mcp.json` (`$schema: .../1.1.0/mcp.schema.json`, explicit `type`) | `mcp_config.json` (`variables` per server) | `.mcp.json` (`${CLAUDE_PLUGIN_ROOT}`) |
| Hooks | Root `hooks.json` (`$schema: .../1.1.0/hooks.schema.json`, `hooks` map, `${PLUGIN_ROOT}` in `args`) | Root `hooks.json` (native or 1.1.0 portable) | `hooks/hooks.json` (`${CLAUDE_PLUGIN_ROOT}`) |
| Agents | Auto-discovered `agents/<name>.md` (never declared in `plugin.json`) | `agents/<name>.md` (`mainAgent`, `subagent`, `excludeDefaultComponents`) | `agents/<name>.md` |
| Rules | `rules/<plugin>.md` | `rules/<plugin>.md` (`trigger: glob\|model_decision`; `AGENTS.md` only in `atelier`) | `.claude/rules/<plugin>.md` (`paths:` array) |

## 2. Four Installation & Activation Channels
1. **`org/` Hot-Reload**: `pnpm mesh:use <core|github|cloud|workspace|profile|all>` updates `org/.agents/plugins.json`.
2. **Local Antigravity Staging**: `pnpm mesh:install --preset <pack|all> --scope <user|project>` (atomic physical copy, zero symlinks).
3. **Claude Code Native**: `claude plugin install preset-all@agent-mesh` (Meta-Plugin `dependencies`).
4. **Enterprise CLI (`foundation/extensions/gh-tl`)**: `gh tl mesh init --preset <pack|all>` + `gh tl mesh sync` + `gh tl mesh doctor`.

## 3. Node.js 22.18+/24+ Script Extension Policy
| Artifact Category | Canonical Extension | Rationale (`nodejs.org/api/typescript.html` + `esbuild`/`tsup`) |
| :--- | :---: | :--- |
| Repo build/CI tooling (`scripts/*.mts`) | **`.mts`** | Native Node.js Type Stripping (Stability 2 in Node 24.12+, unflagged in Node 22.18+), zero `tsx`, `import.meta.dirname`, erasable TypeScript only. |
| Distributable shims (`launcher.cjs`, `hooks/*.cjs`, `skills/*/scripts/*.cjs`) | **`.cjs`** | Node.js blocks `.ts`/`.mts` execution inside `node_modules/` by default; `.cjs` works inside/outside `node_modules/` regardless of `"type": "module"` with native `require.resolve`. |
| Compiled MCP bundles (`mcp/servers/*/dist/bin.cjs`) | **`.cjs`** | Single-file `tsup`/`esbuild` (`noExternal: [/.*/]`) avoids ESM `Dynamic require` crashes with `fastify`/`googleapis`. |
