---
name: github-governance-files
description: "Scaffolds and audits .github/CODEOWNERS, dependabot.yml, and release.yml across repositories."
---

# GitHub Governance Files Architect (`github-governance-files`)

Audits and authors repository-level `.github/` governance files without shadowing organization-wide issue templates.

## 1. Core Invariants
1. **Self-Protected Local `CODEOWNERS` Required**: GitHub does not inherit `CODEOWNERS` from `.github`. Every repository MUST declare `.github/CODEOWNERS` mapping `*` to `@tupynambalucas-dev/core-maintainers` and explicitly protecting `/.github/CODEOWNERS` (or `/.github/`).
2. **Anti-Shadowing (Child Repos & `.github-private`)**: Do not create local `.github/ISSUE_TEMPLATE/` or `.github/PULL_REQUEST_TEMPLATE*` unless bespoke; inherit organization templates (including `PULL_REQUEST_TEMPLATE/{feature,bugfix,governance,release}.md`) from public `tupynambalucas-dev/.github`.
3. **Mandatory `.github/workflows/` Path**: GitHub Actions workflows (including reusable `workflow_call` workflows in `.github`) MUST reside in `.github/workflows/`—never at repository root.
4. **Dependabot Grouping**: Group pnpm/GitHub Actions updates by ecosystem and schedule weekly PRs.
5. **Release Categories**: Maintain `.github/release.yml` in `.github` org repo (or local overrides only when needed).

## 2. Authoring Workflow
1. Inspect existing `.github/` directory for missing `CODEOWNERS`, `dependabot.yml`, or shadowing `ISSUE_TEMPLATE/`.
2. Load canonical templates from [references/governance-templates.md](./references/governance-templates.md) only when creating or repairing files.
3. Verify YAML validity and zero emojis before committing.
