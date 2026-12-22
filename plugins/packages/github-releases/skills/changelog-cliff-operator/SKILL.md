---
name: changelog-cliff-operator
description: "Configures git-cliff (cliff.toml), tag-triggered release-cliff.yml workflows, and single-changelog CHANGELOG.md files."
---

# git-cliff Changelog Operator (`changelog-cliff-operator`)

Manages declarative `cliff.toml`, GitHub Actions `release-cliff.yml`, and root `CHANGELOG.md` generation for single-changelog repositories (`.github`, `.github-private`, `org`, `docs`, `ecosystem`, `foundation`, `omnichannel`, `tessel`).

## 1. Core Invariants

1. **Keep a Changelog 1.1.0 Header**: Start `CHANGELOG.md` with `# Changelog`, Keep a Changelog 1.1.0, and SemVer 2.0.0 notice.
2. **Unified Line Format**: `* **scope:** description (@pr_author) ([#PR](url)) ([sha](url))` using a defensive guard (`commit.remote.pr_author | default(value=commit.remote.username)`).
3. **Aligned Semantic Sections**: Group into `Features`, `Bug Fixes`, `Performance Improvements`, `Documentation`, `Code Refactoring`, and `Reverts`; skip `chore`, `build`, `ci`, `test`, `style` with `protect_breaking_commits = true`.
4. **Full History & GitHub Remote Env**: `release-cliff.yml` MUST delegate to `reusable-release-cliff.yml@main` (`fetch-depth: 0`, `GITHUB_REPO`, `GITHUB_TOKEN`, `orhun/git-cliff-action@v4.9.1`).

## 2. Operational Workflow

1. **Audit Config**: Inspect or scaffold root `cliff.toml` and tag-triggered `.github/workflows/release-cliff.yml` (`on: push: tags: ['v*']` + `workflow_dispatch:`).
2. **Preview Locally**: Run `git cliff --unreleased --tag vX.Y.Z` to verify grouping, PR links, and authors before tagging.
3. **Confirm & Tag**: Present version, commit range, and preview changelog for explicit user confirmation before pushing signed annotated tags (`git tag -s vX.Y.Z -m "release: vX.Y.Z"`).

## 3. References (Load on Demand)

- [git-cliff Config & Workflow Reference](./references/cliff-config-and-workflows.md): Canonical `release-cliff.yml`, `cliff.toml` template with `pr_author` guard, and `orhun/git-cliff-action` flags.
