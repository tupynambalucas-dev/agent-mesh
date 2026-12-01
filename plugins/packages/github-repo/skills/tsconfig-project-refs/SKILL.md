---
name: tsconfig-project-refs
description: "Configures Solution-Style TypeScript Project References (tsconfig.base.json and tsconfig.json)."
---

# TypeScript Project References Architect (`tsconfig-project-refs`)

Standardizes hierarchical TypeScript configurations across monorepos using Solution-Style Project References.

## 1. Core Invariants
1. **Three-Tier Topology**:
   - `tsconfig.base.json`: Shared compiler options (`strict: true`, `composite: true`, `declaration: true`).
   - Root `tsconfig.json`: Solution file with `"files": []` and `"references": [...]` pointing to workspace packages.
   - Package `tsconfig.json`: Extends root `tsconfig.base.json`, sets `rootDir`/`outDir`, and declares sibling `references`.
2. **Legacy Prohibition**: Delete legacy `tsconfig.build.json` files; consolidate build/check cleanly.

## 2. Reference Templates
- Load full JSON templates on demand from [references/tsconfig-templates.md](./references/tsconfig-templates.md).
- Verify with `pnpm typecheck` (`tsc -b` or `turbo run typecheck`).
