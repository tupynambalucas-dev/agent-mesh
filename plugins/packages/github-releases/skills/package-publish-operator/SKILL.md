---
name: package-publish-operator
description: "Publishes workspace packages to npm/GitHub Packages/GHCR with SemVer and signed annotated tags."
---

# Package Publish & Release Operator (`package-publish-operator`)

Executes SemVer validation, signed annotated tag creation, and idempotent recursive package publishing.

## 1. Mandatory Confirmation Gate
NEVER push production tags (`v*`), create/delete GitHub Releases, or run `pnpm publish` without presenting a summary (version, commit range, changelog) and obtaining explicit user confirmation.

## 2. Workflow
1. Verify clean `main` trunk and passing CI checks.
2. Validate `.npmrc` registry routing (`@tupynambalucas-dev:registry=https://npm.pkg.github.com`).
3. Create signed annotated tag: `git tag -s vX.Y.Z -m "release: vX.Y.Z"`.
4. Publish idempotently (`pnpm -r publish --access public --no-git-checks`) or trigger release workflow.

## 3. References (Load on Demand)
- [Semantic Versioning 2.0.0 Reference](../release-please-operator/references/semver-2.0.0.md): Official SemVer 2.0.0 rules (1-11), `0.y.z` vs `1.0.0` criteria, pre-release precedence, and immutability guarantees.
