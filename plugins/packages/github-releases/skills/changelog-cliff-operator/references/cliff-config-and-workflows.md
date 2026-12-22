# git-cliff Configuration & GitHub Actions Reference

Canonical patterns derived from official `orhun/git-cliff` and `orhun/git-cliff-action` documentation (`https://git-cliff.org/docs/github-actions/git-cliff-action/`).

## 1. Calling Workflow (`.github/workflows/release-cliff.yml`)

```yaml
name: release-cliff

on:
  push:
    tags:
      - 'v*'

permissions:
  contents: write

jobs:
  release:
    uses: tupynambalucas-dev/.github/.github/workflows/reusable-release-cliff.yml@main
```

## 2. Action Best Practices (`orhun/git-cliff-action@v4`)

- Always checkout with `fetch-depth: 0` so `git-cliff` can traverse all tags and commit history.
- Pass `GITHUB_REPO: ${{ github.repository }}` and `GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}` in `env:` so `git-cliff` resolves GitHub PR numbers and author handles automatically.
- Use `--latest --strip header --output release-notes.md` for GitHub Release bodies (strips the top `# Changelog` header from release notes while keeping it in `CHANGELOG.md`).

## 3. Useful CLI Commands

```bash
# Preview unreleased commits for an upcoming tag
git cliff --unreleased --tag v1.2.0

# Regenerate full CHANGELOG.md
git cliff --output CHANGELOG.md

# Extract release notes for the latest tag only
git cliff --latest --strip header
```
