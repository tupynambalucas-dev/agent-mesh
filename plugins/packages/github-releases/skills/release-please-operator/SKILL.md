---
name: release-please-operator
description: "Configures Google Release Please Manifest Mode, reusable workflows, dual changelogs, and overflow recovery in monorepos."
---

# Release Please Manifest Operator (`release-please-operator`)

Orchestrates Google Release Please in Manifest Mode (`release-please-action@v5.0.4`, `release-please@17.13.1`) for multi-workspace monorepos (`agent-mesh`, `foundation`, `platform`, `elo-organico`, `tupijara`), replacing legacy Changesets and `git-cliff` pipelines.

## 1. Core Invariants

1. **Manifest Mode Pair & Safe Title Patterns**: Maintain root `release-please-config.json` (with `"sequential-calls": true`, `"make-latest": false` globally and `"make-latest": true` on root `"."`, `"include-commit-authors": true`, unified `changelog-sections`, and `plugins: [{ "type": "node-workspace", "always-link-local": false }, "sentence-case"]` — NEVER put `always-link-local` at the JSON root) and `.release-please-manifest.json` aligned 1:1 with `pnpm-workspace.yaml`. **NEVER** hardcode `group-pull-request-title-pattern` (e.g., `"chore(release): release main"`) or `pull-request-title-pattern` without required `${branch}` / `${scope}` / `${component}` / `${version}` placeholders: omit them to use Release Please's parser-safe defaults (`chore: release ${branch}` per `src/manifest.ts` and `chore${scope}: release${component} ${version}`), otherwise Release Please's `PullRequestTitle.parse` gets empty regex `match.groups`, rejects its own merged PR title with `Bad pull request title`, and aborts release/tag creation.
2. **Required Workflow Permissions & Token Input**: Calling `.github/workflows/release-please.yml` MUST grant `contents: write`, `issues: write` (required for `autorelease: pending` -> `autorelease: tagged` label transitions), and `pull-requests: write` at the job level (keeping top-level `permissions: contents: read`), plus `workflow_dispatch:`. Always pass `client-id:` (never deprecated `app-id:`) to `actions/create-github-app-token@v3.5.0+` (`${{ secrets.AUTOMATION_APP_CLIENT_ID || secrets.AUTOMATION_APP_ID || secrets.CI_BOT_APP_ID }}`).
3. **Reusable Workflow & Overflow Guard**: Delegate to `tupynambalucas-dev/.github/.github/workflows/reusable-release-please.yml@main` with `cancel-in-progress: false`. Never delete `release-please--branches--main--release-notes` while any PR still carries `autorelease: pending`.
4. **One Engine Only**: Never mix `@changesets/cli`, `.changeset/`, or `git-cliff` with Release Please in the same monorepo.
5. **Selective GitHub Releases (`skip-github-release`)**: When a monorepo hosts a primary `/releases/latest` asset channel (such as WSL2 `DistributionInfo.json` in `foundation`) alongside independent workspaces or cross-repo extensions, set `"skip-github-release": true` on non-primary packages so their modular `CHANGELOG.md` and SemVer bumps never overwrite `/releases/latest`. Pair with `distribution-release-operator` for cross-repo fan-out. When **all** packages set `"skip-github-release": true`, Release Please will not clear `autorelease: pending` on merged release PRs automatically — the post-release tag reconciler MUST remove `autorelease: pending` from merged PRs after creating missing tags and prune `release-please--branches--main--release-notes` once zero pending PRs remain.
6. **Standard PR & Stacked PR Parity (`--squash`)**: Release Please evaluates commits strictly on the target trunk branch (`main`), so standalone GitHub Flow PRs (`gh pr merge --squash`) and Stacked PRs (`gh stack merge --squash`) behave identically. Because `--squash` turns each PR title into the trunk commit subject, **every standalone PR title and every individual layer PR title in a stack** MUST strictly follow Conventional Commits (`<type>(<scope>): <description>`, or `!` for breaking changes) to drive accurate SemVer bumps and modular `CHANGELOG.md` entries.

## 2. Operational Workflow

1. **Audit Packages**: Verify every workspace package in `pnpm-workspace.yaml` exists in both `release-please-config.json` and `.release-please-manifest.json`, and root `package.json` declares a valid SemVer `"version"`.
2. **Validate Workflow**: Ensure `.github/workflows/release-please.yml` uses `reusable-release-please.yml@main` with `secrets: inherit` and all 3 write permissions (`contents`, `issues`, `pull-requests`).
3. **Recover Stuck Overflow / Bad-Title PRs**: If a run fails with `Failed to find file: release-notes.md`, inspect `gh pr list --state all --label "autorelease: pending"`, remove the stale label from already-merged PRs (or close/recreate broken open PRs), and re-run `release-please.yml`. If a merged Release PR fails with `Bad pull request title` and stays stuck in `autorelease: pending`, remove custom title patterns from `release-please-config.json`, rename the merged PR title to `chore: release main`, and re-run `release-please.yml`.
4. **Gate Release Merges**: Verify CI checks and generated changelogs on the Release Please PR, and obtain explicit user confirmation before merging to cut production tags (`v*`) and GitHub Releases.

## 3. References (Load on Demand)

- [Manifest & Workflow Reference](./references/manifest-and-workflows.md): Canonical `release-please-config.json`, `.release-please-manifest.json`, workflow template, outputs (`releases_created`, `paths_released`), and recovery runbook.
- [Semantic Versioning 2.0.0 Reference](./references/semver-2.0.0.md): Official SemVer 2.0.0 normative rules (1-11), `0.y.z` vs `1.0.0` production criteria, deprecation policy, and Conventional Commits bump matrix.
