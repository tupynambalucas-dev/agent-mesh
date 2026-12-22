---
name: mani-operator
description: "Operates multi-repository workspaces via mani.yaml, tag-filtered sync, safe trunk pulls, and zero-data-loss branch hygiene."
---

# Mani Multi-Repository Operator (`mani-operator`)

Orchestrates sovereign multi-repository workspaces declaratively with `mani`.

## 1. Critical Invariants
1. **`sync_gitignore: false`**: Always set `sync_gitignore: false` at the top level of `mani.yaml`.
2. **Search Indexing Pair**: Pair `mani.yaml` with `.ignore` and `.rgignore` negations (`!<repo>/`, `!<repo>/**`) so IDE search and `@` mentions work while keeping meta-repo Git status clean.
3. **No Git Submodules**: Manage sovereign repositories via `mani`, never `160000` gitlinks.
4. **Sync vs Pull Distinction**:
   - `mani sync` clones missing repositories and reconciles remotes declared in `mani.yaml` — it does **not** pull new commits on already-cloned repos.
   - `mani run fetch` (`git fetch --all --prune`) and `mani run pull` (`git pull --ff-only`) update already-cloned repositories safely without rewriting history.

## 2. Essential Workflows
- Clone missing repos / reconcile manifest: `mani sync` / `mani sync --tags core --parallel`
- Batch status/overview: `mani run status` / `mani run overview`
- Prune stale remotes & fast-forward `main`: `mani run fetch` && `mani run pull`
- Ad-hoc command: `mani exec --tags core "<cmd>"`
- Validate manifest: `mani list projects` / `mani describe projects`
- **Safe Post-Merge Cleanup (Zero Data Loss)**:
  1. Never run `git branch -D` blindly across repos.
  2. Switch to `main`, run `mani run fetch` (`--prune`) and `mani run pull` (`--ff-only`).
  3. Delete a local branch **only** if `git branch -d <branch>` succeeds OR its corresponding GitHub PR is confirmed `MERGED` (`gh pr list --head <branch> --state merged`) and the working tree is clean.

## 3. Reference
- Read [references/mani-yaml-spec.md](./references/mani-yaml-spec.md) for declarative schema, post-merge hygiene, and troubleshooting.
