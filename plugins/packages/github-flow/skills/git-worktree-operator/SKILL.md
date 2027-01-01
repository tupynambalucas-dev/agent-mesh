---
name: git-worktree-operator
description: Manages parallel Git worktrees for isolated concurrent branches, urgent hotfixes, and multi-agent work without stashing or polluting the primary working tree.
---

# Git Worktree Operator

Operates `git worktree` to run multiple independent branches side-by-side in separate directories backed by a single shared `.git` object store.

---

## 1. When to Use

Activate this skill when:
- Working on an urgent `fix/` or reviewing a PR while the primary working tree has uncommitted changes (avoids fragile `git stash` workflows).
- Running parallel AI agents or builds against different branches of the same repository simultaneously.
- Isolating experimental refactors without cloning the repository a second time.

Do NOT use for:
- Sequential dependent layers of one feature (use `stacked-pr-operator` with `gh stack` in a single working tree).
- Embedding another repository inside a subdirectory (that is `git subtree`, which is unrelated and discouraged in favor of Mani/packages).

---

## 2. Core Invariants

1. **Sibling Directory Convention**: Create worktrees outside the repository root as sibling folders (e.g., `../<repo>-wt-<slug>` or `.worktrees/<slug>` only if gitignored) so nested `git status` and linters never scan them.
2. **One Branch Per Worktree**: Git forbids checking out the same branch in two worktrees simultaneously. Always create a dedicated semantic branch (`-b feat/<slug>` or `-b fix/<slug>`).
3. **Zero Plaintext Secret Leakage**: Never copy live `.env` or `.dev.vars` files into temporary worktrees unless explicitly required; resolve secrets at runtime via `infisical run -- ...`.
4. **Mandatory Post-Merge Cleanup**: Remove temporary worktrees and run `git worktree prune` immediately after the PR merges.

---

## 3. Operational Workflows

### Workflow A: Spin Up an Isolated Worktree from `main`
```bash
git fetch origin --prune
git worktree add ../<repo>-wt-<slug> -b fix/<slug> origin/main
```

### Workflow B: Inspect Active Worktrees
```bash
git worktree list
```

### Workflow C: Clean Up After PR Merge
```bash
# Confirm working tree is clean and PR is MERGED before removing
git -C ../<repo>-wt-<slug> status --short
git worktree remove ../<repo>-wt-<slug>
git worktree prune
git fetch origin --prune
git branch -d fix/<slug>
```

---

## 4. Quick Decision Matrix

| Scenario | Recommended Tool |
| :--- | :--- |
| Small/medium standalone change | Standard branch (`github-flow-operator`) |
| Large multi-layer dependent feature | Stacked PRs (`stacked-pr-operator`, `gh stack`) |
| Parallel independent branch / urgent fix / parallel agent | Isolated worktree (`git-worktree-operator`, `git worktree`) |
| Multi-repository workspace sync | Mani (`mani-operator`) |
