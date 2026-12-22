---
trigger: model_decision
description: "Apply when cutting releases, configuring git-cliff or Release Please, curating CHANGELOG.md, or publishing packages."
---

# GitHub Releases Domain Rules

1. **Release from Trunk**: Cut signed annotated tags (`vX.Y.Z`) only from `main`. Long-lived `develop`/`release` branches are prohibited.
2. **One Engine per Repository (No Hybrid)**: Multi-workspace monorepos use pure Google Release Please Manifest Mode (`release-please-action@v5.0.4`, `include-commit-authors: true`); single-changelog repositories use pure `git-cliff` (`orhun/git-cliff-action@v4.9.1`). Never mix two changelog engines in the same repository.
3. **Unified Changelog Standard (Keep a Changelog 1.1.0 + Conventional Commits v1.0.0)**: Both engines use identical semantic sections (`Features`, `Bug Fixes`, `Performance Improvements`, `Documentation`, `Code Refactoring`, `Reverts`; hide `chore`/`ci`/`build`/`style`/`test` unless breaking) and identical line anatomy (`* **scope:** description (@author) ([#PR](url)) ([sha](url))`).
4. **Confirmation Gate**: Require explicit user confirmation (version, commit range, changelog) before pushing production tags (`v*`), mutating GitHub Releases, or publishing packages.
