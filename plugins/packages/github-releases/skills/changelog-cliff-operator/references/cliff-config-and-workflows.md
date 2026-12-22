# git-cliff Configuration & GitHub Actions Reference

Canonical patterns derived from official `orhun/git-cliff` (`github-keepachangelog.toml`) and `orhun/git-cliff-action` v4 documentation.

## 1. Calling Workflow (`.github/workflows/release-cliff.yml`)

```yaml
name: release-cliff

on:
  push:
    tags:
      - "v*"
  workflow_dispatch:

permissions:
  contents: write

jobs:
  release-cliff:
    uses: tupynambalucas-dev/.github/.github/workflows/reusable-release-cliff.yml@main
    secrets: inherit
```

## 2. Action Best Practices (`orhun/git-cliff-action@v4.9.1`)

- Always checkout with `fetch-depth: 0` so `git-cliff` can traverse all tags and commit history.
- Pass `GITHUB_REPO: ${{ github.repository }}` and `GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}` in `env:` so `git-cliff` resolves GitHub PR numbers and author handles automatically.
- Always guard `commit.remote.pr_author` with `{% if commit.remote.pr_author or commit.remote.username %}` so commits without remote metadata never abort Tera rendering.
- Use `--latest --strip header --output release-notes.md` for GitHub Release bodies.

## 3. Useful CLI Commands

```bash
# Preview unreleased commits for an upcoming tag
git cliff --unreleased --tag v1.2.0

# Regenerate full CHANGELOG.md cleanly
git cliff --output CHANGELOG.md

# Extract release notes for the latest tag only
git cliff --latest --strip header
```
