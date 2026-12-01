---
trigger: model_decision
description: "Apply when cutting releases, configuring git-cliff or Release Please, curating CHANGELOG.md, or publishing packages."
---

# GitHub Releases Domain Rules

1. **Release from Trunk**: Cut signed annotated tags (`vX.Y.Z`) only from `main`. Long-lived `develop`/`release` branches are prohibited.
2. **Dual Release Engine**: Single-changelog repos use `git-cliff` (`cliff.toml`); multi-workspace monorepos use Google Release Please Manifest Mode (`release-please-config.json` + `.release-please-manifest.json`). No ad-hoc release scripts.
3. **Changelog Standard**: Start strictly with `# Changelog - <scope>` (no boilerplate intro), use isolated PR/commit links + author attribution, group monorepo root entries by package, and end each release block with `### Committers: <N>`. Use bracketed ASCII tags (`[FEAT]`, `[FIX]`, `[BREAKING]`).
4. **Confirmation Gate**: Require explicit user confirmation (version, commit range, changelog) before pushing production tags (`v*`), mutating GitHub Releases, or publishing packages.
