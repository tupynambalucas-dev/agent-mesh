---
name: changelog-cliff-operator
description: "Configures git-cliff (cliff.toml) and curates single-changelog CHANGELOG.md files."
---

# git-cliff Changelog Operator (`changelog-cliff-operator`)

Manages declarative `cliff.toml` and root `CHANGELOG.md` generation for single-changelog repositories (`.github`, `.github-private`, `org`, `ecosystem`, `foundation`).

## 1. Core Invariants
1. **Scoped Header Only**: Start `CHANGELOG.md` strictly with `# Changelog - <org>/<repo>` (no boilerplate intro).
2. **Docusaurus PR Links**: `- [#<pr>](url) <type>(<scope>): <desc> ([@<author>](url))`.
3. **Committers Footer**: End every release block with `### Committers: <N>`.

## 2. Workflow
1. Inspect or scaffold root `cliff.toml` and `.github/workflows/release-cliff.yml`.
2. Preview changelog via `git cliff --unreleased` before cutting a signed annotated tag.
3. Require explicit user confirmation before pushing `v*` tags or creating GitHub Releases.
