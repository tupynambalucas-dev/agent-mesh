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

## Troubleshooting
- **Dirty working tree on `mani run pull`**: Inspect with `mani run status`, commit or stash changes in the target child repo before pulling.
- **Diverged local `main` on `--ff-only`**: Do not force-reset blindly; inspect `git log --oneline origin/main..main` first to confirm no unpushed commits exist.
- **Missing `@` search results**: Verify `.ignore` and `.rgignore` declare `!<repo>/` and `!<repo>/**`.
