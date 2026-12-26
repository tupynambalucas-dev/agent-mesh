# `mani.yaml` Reference & Troubleshooting

## Standard Header
```yaml
sync_gitignore: false

projects:
  example-repo:
    path: example-repo
    url: git@github.com:tupynambalucas-dev/example-repo.git
    tags: [core]

tasks:
  status:
    cmd: git status -sb
  fetch:
    cmd: git fetch --all --prune
  pull:
    cmd: git pull --ff-only
```

## Safe Multi-Repo Post-Merge Sync & Branch Hygiene
1. **Remote cleanup first**: Always merge PRs with `gh pr merge <num> --squash --delete-branch` so remote feature branches are deleted automatically on GitHub.
2. **Fast-forward local trunks**: Run `mani run fetch` (prunes deleted `origin/*` refs) followed by `mani run pull` (`--ff-only`, never force-overwrites uncommitted or diverged commits).
3. **Safe local branch pruning**:
   - Use `git branch -d <branch>` for merge commits.
   - Because GitHub Squash Merge creates a new commit SHA on `main`, `git branch -d` may warn that the squash-merged branch looks unmerged. Before removing it, **verify** both:
     1. The remote tracking branch is gone (`[gone]` after `git fetch --prune`).
     2. `gh pr list --head <branch> --state merged` returns the merged PR (confirming zero unmerged commits will be lost).

## Nested Meta-Repositories & Selective vs. Recursive Sync
- **No implicit recursion**: `mani` reads only the active `mani.yaml` (it does not auto-discover child `mani.yaml` files unless explicitly imported via `import:`).
- **Bootstrap 1-step vs. `import:`**:
  - When a nested meta-repository (e.g., `org` -> `ecosystem`) is not yet cloned on a fresh workstation, `import: [./ecosystem/mani.yaml]` fails until `ecosystem` exists on disk.
  - Therefore, the root `org/mani.yaml` declares both the sub-meta-repo (`ecosystem`, `tags: [meta, ecosystem]`) and its child products (`tags: [ecosystem, commercial|internal|clients, ...]`) so `mani sync --parallel` clones the entire tree recursively in 1 step, while `ecosystem/mani.yaml` and `user/mani.yaml` remain self-contained for standalone checkouts.
- **Selective Synchronization Flags**:
  - Full org recursive clone: `mani sync --parallel`
  - Only core repos: `mani sync --tags core --parallel`
  - Only sub-meta-repo without children: `mani sync --tags meta`
  - Only ecosystem + all children recursively: `mani sync --tags ecosystem --parallel`
  - Only specific tier or boolean expression: `mani sync --tags commercial` or `mani sync --tags-expr "ecosystem && !clients"`

## Troubleshooting
- **Dirty working tree on `mani run pull`**: Inspect with `mani run status`, commit or stash changes in the target child repo before pulling.
- **Diverged local `main` on `--ff-only`**: Do not force-reset blindly; inspect `git log --oneline origin/main..main` first to confirm no unpushed commits exist.
- **Missing `@` search results**: Verify `.ignore` and `.rgignore` declare `!<repo>/` and `!<repo>/**`.
