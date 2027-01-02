# Release Please Manifest Mode & Workflow Reference

Canonical patterns derived from official `googleapis/release-please` (`v17.13.1`) and `googleapis/release-please-action` (`v5.0.4`) documentation.

## 1. Calling Workflow (`.github/workflows/release-please.yml`)

```yaml
name: release-please

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read

jobs:
  release-please:
    permissions:
      contents: write
      issues: write
      pull-requests: write
    uses: tupynambalucas-dev/.github/.github/workflows/reusable-release-please.yml@main
    secrets: inherit
```

- `issues: write` is mandatory per `googleapis/release-please-action` docs so Release Please can transition PR labels (`autorelease: pending` -> `autorelease: tagged`).
- Authenticate with `tupynambalucas-automation` GitHub App token inside `reusable-release-please.yml` so Release PRs trigger CI workflows.

## 2. Manifest Outputs (Multi-Package Monorepos)

- `steps.release.outputs.releases_created` (plural): `'true'` if ANY package release was created during the run.
- `steps.release.outputs.release_created` (singular): `'true'` only when the root `.` package was released.
- `steps.release.outputs.paths_released`: JSON array of released workspace paths.
- Per-path outputs use `--` prefix: `steps.release.outputs['packages/my-pkg--release_created']`.

## 3. Overflow Branch Guard & Stuck PR Recovery

When a monorepo Release PR body exceeds GitHub's 65,536-byte limit, Release Please stores the full notes in `release-notes.md` on `release-please--branches--main--release-notes`.

- **Prevention**: `reusable-release-please.yml` checks `gh pr list --state all --label "autorelease: pending"` and only deletes the auxiliary branch when `0` pending PRs remain.
- **Recovery** if a run fails with `Failed to find file: release-notes.md`:
  ```bash
  gh pr list --repo tupynambalucas-dev/<repo> --state all --label "autorelease: pending"
  gh pr edit <pr-number> --repo tupynambalucas-dev/<repo> --remove-label "autorelease: pending"
  gh run rerun <run-id> --repo tupynambalucas-dev/<repo>
  ```
- **Recovery** if a merged Release PR aborts with `Bad pull request title` (caused by custom `group-pull-request-title-pattern` / `pull-request-title-pattern` missing `${branch}` / `${scope}`):
  ```bash
  # 1. Remove custom title patterns from release-please-config.json on main
  # 2. Rename the merged Release PR to match the default grouped pattern (`chore: release ${branch}`)
  gh pr edit <pr-number> --repo tupynambalucas-dev/<repo> --title "chore: release main"
  # 3. Re-run release-please.yml to publish tags/releases and transition to autorelease: tagged
  gh workflow run release-please.yml --repo tupynambalucas-dev/<repo>
  ```

## 4. Canonical `release-please-config.json`

Omit `group-pull-request-title-pattern` and `pull-request-title-pattern` so Release Please uses its parser-safe defaults (`chore: release ${branch}` per `src/manifest.ts` and `chore${scope}: release${component} ${version}`). Place `always-link-local: false` inside the `node-workspace` plugin object (never at the root level).

```json
{
  "$schema": "https://raw.githubusercontent.com/googleapis/release-please/main/schemas/config.json",
  "changelog-sections": [
    { "type": "feat", "section": "Features", "hidden": false },
    { "type": "fix", "section": "Bug Fixes", "hidden": false },
    { "type": "perf", "section": "Performance Improvements", "hidden": false },
    { "type": "docs", "section": "Documentation", "hidden": false },
    { "type": "refactor", "section": "Code Refactoring", "hidden": false },
    { "type": "revert", "section": "Reverts", "hidden": false },
    { "type": "build", "section": "Build System", "hidden": true },
    { "type": "ci", "section": "Continuous Integration", "hidden": true },
    { "type": "chore", "section": "Miscellaneous Chores", "hidden": true },
    { "type": "style", "section": "Styles", "hidden": true },
    { "type": "test", "section": "Tests", "hidden": true }
  ],
  "include-commit-authors": true,
  "component-no-space": true,
  "sequential-calls": true,
  "make-latest": false,
  "packages": {
    ".": {
      "release-type": "node",
      "package-name": "@org/root",
      "changelog-path": "CHANGELOG.md",
      "make-latest": true
    }
  },
  "plugins": [
    {
      "type": "node-workspace",
      "always-link-local": false
    },
    "sentence-case"
  ]
}
```

## 5. Bootstrapping Strategy (`bootstrap-sha` vs. Empty Manifest `{}`)

- **Clean First Release (`0.1.0` with full git history)**: Omit `bootstrap-sha` and commit an empty `.release-please-manifest.json` (`{}`). Release Please scans commit history from the repository's initial commit (up to `commit-search-depth`, default `500`), groups all historical conventional commits per workspace path, and opens the initial `0.1.0` Release PR with complete modular `CHANGELOG.md` files without rewriting any Git history.
- **Migrating a Legacy Repo With Pre-Existing Releases**: Set `"bootstrap-sha": "<full-40-char-sha>"` (pointing to the last legacy release commit) plus existing versions in `.release-please-manifest.json`. Release Please stops scanning exclusively at `bootstrap-sha` so historical commits already documented in legacy changelogs are not duplicated. Once the first Release PR is merged, `bootstrap-sha` is permanently ignored and should be removed.
