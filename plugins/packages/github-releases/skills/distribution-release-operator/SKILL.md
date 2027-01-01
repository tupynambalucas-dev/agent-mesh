---
name: distribution-release-operator
description: "Orchestrates cross-repo release fan-out, modular CHANGELOG sync, and README.distribution.md from monorepos to thin distribution repos."
---

# Distribution Release Fan-Out Operator (`distribution-release-operator`)

Governs cross-repository release distribution from a canonical monorepo (SSOT, e.g., `tupynambalucas-dev/foundation`) to thin public distribution repositories (e.g., `tupynambalucas-dev/gh-tl`, `tupynambalucas-dev/gh-ssh`) for precompiled GitHub CLI extensions and standalone binary channels.

## 1. Core Invariants

1. **Monorepo SSOT, Thin Distribution Channels**: Keep 100% of Go/CLI source code, tests, `README.md` (dev), `AGENTS.md`, `README.distribution.md` (end-user), and modular `CHANGELOG.md` inside the source monorepo. Distribution repositories host only `README.md`, `CHANGELOG.md`, `LICENSE`, and precompiled GitHub Releases.
2. **Separation of Duties (Keyless OIDC vs. Delivery)**:
   - Provisioning (`provision-gh-extensions.yml`): authenticate with Tier-2D Keyless OIDC (`org-provisioner`, zero `.pem`, locked to `refs/heads/main`) to create/reconcile repos, topics (`gh-extension`), custom properties, `LICENSE`, and 1:1 `README.distribution.md -> README.md`.
   - Release fan-out (`release-please.yml`): authenticate with Tier-2A (`org-automation`) downscoped strictly to `permission-contents: write` on the released target repos only.
3. **Protect Monorepo `/releases/latest` Endpoint**: Set `"skip-github-release": true` in `release-please-config.json` on every extension/internal workspace so extension releases never overwrite `/releases/latest/download/DistributionInfo.json` on the source monorepo.
4. **GoReleaser v2 OSS Tag Synthesis**: Because GoReleaser `monorepo:` and `release.tag:` are Pro-only, synthesize a local-only bare tag (`git tag -f "v${VERSION}"`) and pass `GORELEASER_CURRENT_TAG="v${VERSION}"` with `release.disable: true` and `changelog.disable: true`. Publish clean SemVer tags (`vX.Y.Z`) to each distribution repo.
5. **Modular Changelog & Prerelease Hygiene**: Sync `extensions/<ext>/CHANGELOG.md` 1:1 to `<owner>/<ext>/CHANGELOG.md` via GitHub Contents API, extract the version section into the target Release Notes alongside SHA-256 checksums, and pass `--prerelease` automatically when tags contain `-`.
6. **Organization-Level Rulesets**: Never recreate repo-level branch protection rulesets in provisioning scripts when org-level `org-distribution-main` and `org-tag-protection-semver` govern `gh-*` repositories centrally.

## 2. Operational Workflow

1. **Provisioning Sync**: Ensure each `extensions/gh-*/` directory has `go.mod`, `package.json`, `README.md`, `README.distribution.md`, and `AGENTS.md`. Trigger `provision-gh-extensions.yml` on `push` to `main` touching those paths.
2. **Independent Versioning**: Register each extension in `release-please-config.json` (`"skip-github-release": true`, `"changelog-path": "CHANGELOG.md"`) and `.release-please-manifest.json`.
3. **Selective Fan-Out**: Gate the fan-out job on `contains(needs.release-please.outputs.paths_released, '"extensions/gh-')` so unchanged extensions and heavy Docker/WSL2 builds are skipped.
4. **Decommission or Rename**: Provisioning is non-destructive by design. On removal or rename, update `release-please-config.json` and `.goreleaser.yaml`, add a deprecation/migration banner to the legacy repo `README.md`, and run `gh repo archive <owner>/<legacy-ext>`.

## 3. References (Load on Demand)

- [Cross-Repo Fan-Out Architecture Reference](./references/fanout-architecture.md): Canonical `release-please-config.json` snippet, GoReleaser OSS `GORELEASER_CURRENT_TAG` pattern, `CHANGELOG.md` sync script, and `README.distribution.md` contract.
