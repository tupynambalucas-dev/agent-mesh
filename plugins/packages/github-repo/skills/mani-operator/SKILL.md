---
name: mani-operator
description: "Operates multi-repository workspaces via mani.yaml, tag-filtered sync, and batch git tasks."
---

# Mani Multi-Repository Operator (`mani-operator`)

Orchestrates sovereign multi-repository workspaces declaratively with `mani`.

## 1. Critical Invariants
1. **`sync_gitignore: false`**: Always set `sync_gitignore: false` at the top level of `mani.yaml`.
2. **Search Indexing Pair**: Pair `mani.yaml` with `.ignore` and `.rgignore` negations (`!<repo>/`, `!<repo>/**`) so IDE search and `@` mentions work while keeping meta-repo Git status clean.
3. **No Git Submodules**: Manage sovereign repositories via `mani`, never `160000` gitlinks.

## 2. Essential Workflows
- Sync all or by tag: `mani sync` / `mani sync --tags core --parallel`
- Batch status/overview: `mani run status` / `mani run overview`
- Fetch & pull trunk: `mani run fetch` / `mani run pull`
- Ad-hoc command: `mani exec --tags core "<cmd>"`
- Validate manifest: `mani list projects` / `mani describe projects`

## 3. Reference
- Read [references/mani-yaml-spec.md](./references/mani-yaml-spec.md) for declarative schema and troubleshooting.
