# `mani.yaml` Reference & Troubleshooting

## Standard Header
```yaml
sync_gitignore: false
sync_remotes: false
auto_discovery: false

projects:
  example-repo:
    path: example-repo
    url: git@github.com:tupynambalucas-dev/example-repo.git
    tags: [core]

tasks:
  status:
    cmd: git status -s
  fetch:
    cmd: git fetch origin --prune
  pull:
    cmd: git pull --ff-only origin main
```

## Safe Multi-Repo Post-Merge Sync & Branch Hygiene
1. **Remote cleanup first**: Always merge PRs with `gh pr merge <num> --squash --delete-branch` so remote feature branches are deleted automatically on GitHub.
2. **Fast-forward local trunks (NEVER `mani sync`)**: After any PR merge, Dependabot update, or Release Please / `git-cliff` release on GitHub, run `mani run fetch` (prunes deleted `origin/*` refs) followed by `mani run pull` (`--ff-only`, never force-overwrites uncommitted or diverged commits). `mani sync` does NOT fetch or pull commits on already-cloned repos.
3. **Safe local branch pruning**:
   - Use `git branch -d <branch>` for merge commits.
   - Because GitHub Squash Merge creates a new commit SHA on `main`, `git branch -d` may warn that the squash-merged branch looks unmerged. Before removing it, **verify** both:
     1. The remote tracking branch is gone (`[gone]` after `git fetch --prune`).
     2. `gh pr list --head <branch> --state merged` returns the merged PR (confirming zero unmerged commits will be lost).

## Nested Meta-Repositories & Safe 2-Stage Bootstrap
- **No implicit recursion & no glob `import:`**: `mani` reads only the active `mani.yaml` and explicit file paths in `import:`. If an imported file does not exist on disk yet (e.g., `ecosystem/mani.yaml` before `ecosystem` is cloned), `mani` fails with `ImportError`.
- **Safe 2-Stage Bootstrap (`mani run bootstrap`)**:
  - Do **NOT** run `mani sync --parallel` or `mani sync --tags ecosystem --parallel` on a fresh workstation where `ecosystem/` does not exist yet. Parallel child cloning (`ecosystem/commercial/omnichannel`, `ecosystem/clients/tupijara`) can create a non-empty `ecosystem/` directory before `ecosystem.git` clones, failing with `fatal: destination path 'ecosystem' already exists and is not an empty directory`.
  - Use `mani run bootstrap` (which clones `tags: [meta]` first, then runs `mani sync --parallel --tags-expr '!meta'`) or sequential `mani sync`.
- **Selective Synchronization Flags (after `meta` layer exists)**:
  - Safe clean full clone: `mani run bootstrap`
  - Only core repos: `mani sync --tags core --parallel`
  - Only sub-meta-repo without children: `mani sync --tags meta`
  - Ecosystem children (once `ecosystem/` exists): `mani sync --parallel --tags-expr 'ecosystem && !meta'`
  - Specific tier or boolean expression (once `ecosystem/` exists): `mani sync --tags commercial` or `mani sync --tags-expr 'ecosystem && !clients'`

## Five Verified Operational Risks & Mitigations
1. **Parallel Clean-Clone Race Condition**: Mitigated by `mani run bootstrap` (`meta` -> `!meta --parallel`).
2. **Cross-Manifest Drift (`org/mani.yaml` vs `ecosystem/mani.yaml` & `user/mani.yaml`)**: Mitigated by `mani run audit-mani`, which runs `mani check` and verifies every project in child manifests exists in `org/mani.yaml`.
3. **Accidental `--sync-gitignore` Override**: Mani defaults to `sync_gitignore: true` unless disabled. Every manifest MUST declare `sync_gitignore: false` (checked by `audit-mani`), and operators must never pass `--sync-gitignore` on the CLI to protect `!user/*` negations in `org/.gitignore`.
4. **Accidental `160000` Gitlinks**: Always add newly introduced child directories/buckets to the parent `.gitignore` before `git add`, and validate zero `160000` entries via `mani run audit-mani`.
5. **Default `bash` Shell on Windows**: Mani executes task commands under `bash` (Git Bash on Windows) by default. Write portable POSIX/bash scripts in `mani.yaml`, or declare an explicit `shell:` field when PowerShell cmdlets are required.

## Troubleshooting
- **Dirty working tree on `mani run pull`**: Inspect with `mani run status`, commit or stash changes in the target child repo before pulling.
- **Diverged local `main` on `--ff-only`**: Do not force-reset blindly; inspect `git log --oneline origin/main..main` first to confirm no unpushed commits exist.
- **Missing `@` search results**: Verify `.ignore` and `.rgignore` declare `!<repo>/` and `!<repo>/**`.
