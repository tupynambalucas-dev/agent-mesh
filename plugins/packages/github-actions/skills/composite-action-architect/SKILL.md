---
name: composite-action-architect
description: "Creates reusable composite actions under .github/actions/<name>/action.yml."
---

# Composite Action Architect (`composite-action-architect`)

Encapsulates repeated toolchain setup, dependency installation, and domain validation routines into modular `.github/actions/<name>/action.yml` primitives.

## 1. Standard Primitives
- `setup-pnpm-env`: Node + pnpm + frozen lockfile install + cache.
- `setup-go-env`: Go toolchain + module cache.
- Domain validation actions (e.g., `validate-plugins`, `audit-token-budget`).

## 2. Authoring Rules
1. Set `runs.using: "composite"` and explicit `shell: bash` on every `run` step.
2. Pin all `uses:` references inside the composite action to full 40-char SHAs.
3. Document `inputs` and `outputs` concisely without emojis.
