---
name: github-flow-operator
description: Guides and assists developers with Git workflows, branch conventions, Conventional Commits, Pull Request creation, and GitHub CLI operations.
---

# GitHub Flow Operator

Assists engineering, writing, and creative teams with standard Git branching, Conventional Commits formatting, SSH commit signing, Pull Request workflows, and GitHub CLI operations.

---

## 1. When to Use

Activate this skill when:
- Authoring or validating commit messages against the Conventional Commits v1.0.0 specification.
- Preparing, creating, and reviewing Pull Requests via GitHub CLI (`gh`).
- Resolving Git branch divergences, orchestrating multi-repository operations via `mani`, or staging changes.
- Verifying SSH cryptographic signature configurations.
- Preparing, tagging, or auditing a release, version bump, changelog, or hotfix (see [Release Engineering Standard](./references/release-engineering.md)).

---

## 2. Operational Workflows

### Choosing the Right Workflow (Standard PR vs. Stacked PR vs. Worktree)

| Scenario | Workflow | Commit & PR Title Contract (Release Please) |
| :--- | :--- | :--- |
| **Default (~85-90% of work)**: isolated fix, docs, chore, or focused feature (`<= ~400` lines) | **Standard GitHub Flow** (1 branch -> 1 PR -> `gh pr merge --squash --delete-branch`) | Atomic SSH-signed Conventional Commits (`git commit -S`); PR title MUST be `<type>(<scope>): <description>` (becomes the squashed commit on `main`). |
| **Large multi-layer feature** (`> ~400` lines with dependent layers, e.g. core -> API -> docs) | **Stacked PRs** ([`stacked-pr-operator`](../stacked-pr-operator/SKILL.md): `gh stack`, local SSH-signed `gh stack rebase`, `gh stack merge --squash`) | Each stack layer PR is squashed individually onto `main` in bottom-up order; **every layer's PR title** MUST follow Conventional Commits so Release Please computes exact SemVer bumps and changelogs. |
| **Parallel independent work** (urgent hotfix during dirty tree, or concurrent agents) | **Git Worktrees** ([`git-worktree-operator`](../git-worktree-operator/SKILL.md): `git worktree add`) | Same commit and PR title rules per independent branch; never mix commits across worktrees. |

### Workflow A: Atomic Conventional Commits
1. Stage changes by logical concern (avoid monolithic commits mixing schema, code, tests, and docs):
   ```bash
   git status && git add <files-for-one-concern>
   ```
2. Commit with SSH signing per [Conventional Commits](./references/conventional-commits.md) (`<type>(<scope>): <description>`, `<= 72` chars, zero emojis):
   ```bash
   git commit -S -m "<type>(<scope>): <description>"
   ```

### Workflow B: Opening, Merging & Cleaning Up a Pull Request
1. Push branch and open PR using a PowerShell-safe single-quoted here-string (`--body-file -`) or org template (`feature.md`, `bugfix.md`, `governance.md`, `release.md`; see [Stacked PRs & PR Hygiene](./references/stacked-prs.md)):
   ```powershell
   git push -u origin <branch-name>
   @'
   ## Summary
   ...
   '@ | gh pr create --base main --title "<type>(<scope>): <description>" --body-file -
   ```
   *(Never pass markdown backticks inside PowerShell double-quoted `--body "..."`.)*
3. Monitor PR status and merge with remote branch deletion:
   ```bash
   gh pr checks
   gh pr merge <pr-number> --squash --delete-branch --auto
   ```
4. **Post-Merge Local Sync & Zero-Data-Loss Cleanup** (prevents residual local/remote branches):
   ```bash
   git switch main
   git fetch origin --prune
   git pull --ff-only
   # Delete local branch only after confirming PR is MERGED (never force-delete unmerged work)
   git branch -d <branch-name>
   ```
   *(For squash-merged PRs where `git branch -d` warns due to squashed SHA, verify `gh pr list --head <branch-name> --state merged` returns the merged PR and `git status` is clean before deleting the branch.)*

### Workflow C: Multi-Repository Orchestration with Mani (`org`)
When operating across repositories in the `org` workspace:
1. Verify status across all sovereign repositories:
   ```bash
   mani run status
   ```
2. Understand `mani sync` vs `mani run pull`:
   - `mani sync`: clones missing repositories and reconciles remotes declared in `mani.yaml`.
   - `mani run fetch` + `mani run pull`: prunes deleted remote branches (`--prune`) and fast-forwards `main` (`--ff-only`) across all cloned repositories without losing local work.
3. Work directly on sovereign feature branches (`feat/<slug>`, `fix/<slug>`) within each repository, merge with `--delete-branch`, then run `mani run fetch` + `mani run pull` and prune only confirmed-merged local branches.

### Workflow D: Releases, Stacked PRs & Parallel Worktrees (Delegation)
- **Automated Releases**: Delegate manifest releases and changelogs to `release-please-operator` (or `changelog-cliff-operator` for tag-driven repos). See [Release Engineering Standard](./references/release-engineering.md) for manual SemVer tag fallbacks.
- **Stacked Pull Requests (`gh stack`)**: Delegate multi-layer dependent features (> ~400 lines), SSH-signed cascading rebases, and CI stack optimization (`github.event.pull_request.stack`) to [`stacked-pr-operator`](../stacked-pr-operator/SKILL.md).
- **Parallel Branches (`git worktree`)**: Delegate concurrent independent branches, urgent hotfixes alongside dirty trees, and parallel agent work to [`git-worktree-operator`](../git-worktree-operator/SKILL.md).

### Workflow E: Hotfix on a Shipped Line
1. Fix on `main` first (`fix/<slug>` PR) and release the next PATCH when `main` is releasable.
2. Only when an older line must be patched: `git switch -c release/<major>.<minor> vX.Y.Z`, `git cherry-pick -x <sha>`, tag the PATCH on that branch.
---

## 3. Best Practices

- Always ensure SSH signing is configured: `git config user.signingkey` and `git config commit.gpgsign true`.
- Never bypass branch rulesets; all code reviews and automated checks must pass before merging.
- Never push a `v*` tag or edit a release without explicit user confirmation; production tags are immutable.
- Read the repository `AGENTS.md` and roadmap before acting; verify live state with `git` and `gh`.
- Consult [GitHub Developer Workflow Rules](../../rules/github-flow.md) for organization policies.
