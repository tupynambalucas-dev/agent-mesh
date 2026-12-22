---
name: changelog-cliff-operator
description: "Configures git-cliff (cliff.toml), tag-triggered release-cliff.yml workflows, and single-changelog CHANGELOG.md files."
---

# git-cliff Changelog Operator (`changelog-cliff-operator`)

Manages declarative `cliff.toml`, GitHub Actions `release-cliff.yml`, and root `CHANGELOG.md` generation for single-changelog repositories (`.github`, `.github-private`, `org`, `docs`, `ecosystem`, `foundation`, `omnichannel`, `tessel`).

## 1. Core Invariants

1. **Scoped Header Only**: Start `CHANGELOG.md` strictly with `# Changelog - <org>/<repo>` (no boilerplate intro).
2. **Docusaurus PR Links**: `- [#<pr>](url) <type>(<scope>): <desc> ([@<author>](url))`.
3. **Committers Footer**: End every release block with `### Committers: <N>`.
4. **Full History & GitHub Remote Env**: `release-cliff.yml` MUST delegate to `reusable-release-cliff.yml@main`, which uses `fetch-depth: 0`, `GITHUB_REPO`, and `GITHUB_TOKEN` with `orhun/git-cliff-action` v4 so PR numbers and authors resolve accurately.

## 2. Operational Workflow

1. **Audit Config**: Inspect or scaffold root `cliff.toml` and tag-triggered `.github/workflows/release-cliff.yml` (`on: push: tags: ['v*']`).
2. **Preview Locally**: Run `git cliff --unreleased --tag vX.Y.Z` to verify grouping, PR links, and committers before tagging.
3. **Confirm & Tag**: Present version, commit range, and preview changelog for explicit user confirmation before pushing signed annotated tags (`git tag -s vX.Y.Z -m "release: vX.Y.Z"`).

## 3. References (Load on Demand)

- [git-cliff Config & Workflow Reference](./references/cliff-config-and-workflows.md): Canonical `release-cliff.yml`, `orhun/git-cliff-action` flags (`--latest`, `--current`, `--unreleased`), and `cliff.toml` parser patterns.
