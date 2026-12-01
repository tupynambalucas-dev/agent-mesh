---
name: release-please-operator
description: "Configures Google Release Please Manifest Mode and dual changelogs in multi-workspace monorepos."
---

# Release Please Manifest Operator (`release-please-operator`)

Orchestrates Google Release Please in Manifest Mode for multi-workspace monorepos (`agent-mesh`, `platform`, `docs`, `omnichannel`, `elo-organico`, `tessel`).

## 1. Core Invariants
1. **Manifest Mode Pair**: Maintain root `release-please-config.json` (with `"node-workspace"` plugin) and `.release-please-manifest.json`.
2. **Dual Changelog Topology**: Atomic `CHANGELOG.md` per workspace (`# Changelog - <pkg>`) plus consolidated root `CHANGELOG.md` grouped by package (`- \`<pkg>\`` / `- Other`).
3. **Committers Footer**: Every release block concludes with `### Committers: <N>`.

## 2. Workflow
1. Audit `release-please-config.json` packages against `pnpm-workspace.yaml`.
2. Ensure `.github/workflows/release-please.yml` uses least-privilege permissions and `cancel-in-progress: false`.
3. Verify release PRs before merging; never run ad-hoc version bump scripts.
