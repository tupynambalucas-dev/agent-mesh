---
name: mani-operator
description: "Operates multi-repository workspaces via mani.yaml, 2-stage bootstrap, safe trunk pulls, and zero-data-loss branch hygiene."
---

# Mani Multi-Repository Operator (`mani-operator`)

Orchestrates sovereign multi-repository workspaces declaratively with `mani` (`>= 0.36.0` from `alajmo/mani`).

## 1. Critical Invariants
1. **`sync_gitignore: false`**: Always set `sync_gitignore: false` at the top level of every `mani.yaml` (including `external/mani.yaml`). Never pass `--sync-gitignore` on the CLI, which would overwrite custom `!user/*` rules in `org/.gitignore`.
2. **Search Indexing Pair**: Pair `mani.yaml` with `.ignore` and `.rgignore` negations (`!<repo>/`, `!<repo>/**`) so IDE search and `@` mentions work while keeping meta-repo Git status clean.
3. **No Git Submodules**: Manage sovereign repositories via `mani`, never `160000` gitlinks. Verify with `mani run audit-mani`.
4. **Strict Sync vs. Pull Separation**:
   - **NEVER use `mani sync` to fetch new commits after merged PRs, changelogs, Release Please / `git-cliff` releases, or Dependabot updates.** `mani sync` is a no-op for already-cloned repos' remote commits; it only clones missing repositories and reconciles manifest metadata.
   - **ALWAYS use `mani run fetch` followed by `mani run pull`** (`git fetch origin --prune` + `git pull --ff-only origin main`) to synchronize already-cloned repositories with `origin`.
5. **No `--parallel` on Clean Nested Trees**: Never run `mani sync --parallel` (or `--tags commercial|clients`) on a clean `org/` checkout before `ecosystem/` exists, as child clones can race ahead of `ecosystem.git`. Always use `mani run bootstrap` (2-stage: `meta` first, then `!meta --parallel`) or sequential `mani sync`.

## 2. Essential Workflows
- Clean workstation 2-stage bootstrap: `mani run bootstrap`
- Clone newly declared missing repo on existing workstation: `mani sync`
- Update existing clones after remote PRs/releases/Dependabot: `mani run fetch && mani run pull`
- Audit schema, `sync_gitignore: false`, parity, and zero `160000` gitlinks: `mani run audit-mani`
- Batch status / dirty / overview: `mani run status` / `mani run dirty` / `mani run overview`
- Read-only external reference mirrors (`tupynambalucas-dev/external`, from `org/` root, no `cd`): `mani run external-sync` / `mani run external-setup` / `mani run external-update` / `mani run external-overview` / `mani run external-audit`
- Ad-hoc command: `mani exec --tags core "<cmd>"`
- Validate manifest: `mani check` / `mani list projects` / `mani describe projects`
- **Safe Post-Merge Cleanup (Zero Data Loss)**:
  1. Never run `git branch -D` blindly across repos.
  2. Switch to `main`, run `mani run fetch` (`--prune`) and `mani run pull` (`--ff-only`).
  3. Delete a local branch **only** if `git branch -d <branch>` succeeds OR its corresponding GitHub PR is confirmed `MERGED` (`gh pr list --head <branch> --state merged`) and the working tree is clean.

## 3. Reference
- Read [references/mani-yaml-spec.md](./references/mani-yaml-spec.md) for declarative schema, operational risk mitigations, post-merge hygiene, and troubleshooting.
