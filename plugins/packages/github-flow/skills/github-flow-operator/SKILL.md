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

### Workflow D: Preparing and Cutting a Release
Follow the [Release Engineering Standard](./references/release-engineering.md). Release from a signed tag on `main`; do not create a release branch unless maintaining an already-shipped line.
1. Discover context and audit state:
   ```bash
   git fetch origin --tags && git switch main && git pull --ff-only
   git status --short
   gh run list --branch main --limit 3
   gh release list --limit 5
   git log "$(git describe --tags --abbrev=0)..HEAD" --oneline
   ```
2. Open the release PR (`chore/release-vX.Y.Z`, commit `chore(release): vX.Y.Z`) bumping version literals and `CHANGELOG.md`; merge it.
3. Present the release summary and obtain explicit user confirmation, then tag and push:
   ```bash
   git tag -s -a vX.Y.Z -m "release: vX.Y.Z"
   git tag -v vX.Y.Z
   git push origin vX.Y.Z
   ```
4. Hand off to `github-actions-operator` Workflow C to monitor and verify the release pipeline.

### Workflow E: Hotfix on a Shipped Line
1. Fix on `main` first (`fix/<slug>` PR) and release the next PATCH when `main` is releasable.
2. Only when an older line must be patched: `git switch -c release/<major>.<minor> vX.Y.Z`, `git cherry-pick -x <sha>`, tag the PATCH on that branch.

### Workflow F: Stacked Pull Requests (`gh stack`)
For multi-layer changes (> ~400 lines or distinct reviewable layers), stack PRs with `gh extension install github/gh-stack` (`gh stack init`, `gh stack add`, `gh stack submit`, `gh stack sync`, `gh stack merge`). See [Stacked PRs & PR Hygiene](./references/stacked-prs.md).
---

## 3. Best Practices

- Always ensure SSH signing is configured: `git config user.signingkey` and `git config commit.gpgsign true`.
- Never bypass branch rulesets; all code reviews and automated checks must pass before merging.
- Never push a `v*` tag or edit a release without explicit user confirmation; production tags are immutable.
- Read the repository `AGENTS.md` and roadmap before acting; verify live state with `git` and `gh`.
- Consult [GitHub Developer Workflow Rules](../../rules/github-flow.md) for organization policies.
