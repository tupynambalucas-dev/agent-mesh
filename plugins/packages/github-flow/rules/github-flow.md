---
trigger: model_decision
description: "Apply when creating branches, pull requests, resolving merge conflicts, syncing multi-repo workspaces, or following GitHub Flow."
---

# GitHub Flow Domain Rules

1. **Single-Branch GitHub Flow**: Branch off `main` using Conventional Commit prefixes (`feat/`, `fix/`, `docs/`, `chore/`, `refactor/`, `ci/`, `perf/`, `test/`, `build/`, `style/`, `revert/`, `hotfix/`), plus `release/<major>.<minor>` only for just-in-time backports.
2. **Protected Trunk**: Never push directly to `main` or `master`; all changes require PRs and passing status checks.
3. **Context Discovery**: Before branching or committing, read the target repository's `AGENTS.md` and active `.agents/plans/pending/*/roadmap.md`, and verify live state via `git` and `gh`.
4. **Zero Residual Branches, Origin Sync & Zero Data Loss**: Always merge PRs with `--delete-branch`, immediately sync `main` (`git switch main && git fetch --prune && git pull --ff-only`, or `mani run fetch` + `mani run pull` across `org`), and delete local branches only after confirming `MERGED` state (`git branch -d` or verified squash-merge via `gh pr list --state merged`)—never force-delete unmerged work. Whenever remote `origin` files change (merged PRs, Dependabot, Release Please, or `git-cliff` updates), ALWAYS run `mani run fetch` + `mani run pull` (NEVER `mani sync`, which is a no-op for remote commits on already-cloned repos). Use `mani run bootstrap` on a clean nested clone or `mani sync` only when cloning newly added missing repositories from `mani.yaml`.
5. **Atomic Commits & Stacked PRs (`gh stack`)**: Split multi-concern changes into logical, atomic Conventional Commits (e.g., schema/core -> implementation -> tests -> docs) instead of single monolithic commits. For large multi-layer features (> ~400 lines or distinct reviewable layers), stack PRs using GitHub's official `gh stack` extension (`github/gh-stack`).
6. **PowerShell-Safe PR Bodies & Multi-Template Hygiene**: On Windows PowerShell, NEVER pass markdown backticks inside double-quoted `gh pr create --body "..."` strings (PowerShell expands `` `a ``/`` `t ``/`` `n ``/`` `r ``/`` `v `` into ASCII control chars). Always pipe a single-quoted here-string (`@' ... '@ | gh pr create --body-file -`) or use org PR templates (`--template <feature|bugfix|governance|release>.md` or `?quick_pull=1&template=<name>.md`).
