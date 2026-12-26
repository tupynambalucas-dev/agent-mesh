---
name: community-health-architect
description: Authors and audits standard GitHub community health and governance files, including CODE_OF_CONDUCT.md, CONTRIBUTING.md, SECURITY.md, SUPPORT.md, CHANGELOG.md, and GOVERNANCE.md.
---

# Community Health Architect

This skill defines the authoritative specifications for authoring, auditing, and maintaining standard repository community health and governance files across open-source and enterprise repositories, with native presets for `tupynambalucas-dev`.

---

## 1. Supported Community Health Files

| File | Canonical Location | Standard / Foundation | Purpose |
| :--- | :--- | :--- | :--- |
| `ACCESSIBILITY.md` | Root or `.github/` | WCAG 2.2 AA | Documents accessibility goals, known barriers, and reporting channels (org-wide default). |
| `CODE_OF_CONDUCT.md` | Root or `.github/` | Contributor Covenant v2.1 | Defines standards for acceptable behavior, harassment policies, and enforcement contacts. |
| `CONTRIBUTING.md` | Root or `.github/` | GitHub Open Source Guide | Communicates guidelines for submitting PRs, branch conventions, commit signing, and local setups. |
| `SECURITY.md` | Root or `.github/` | GitHub Security Advisory standard | Defines vulnerability reporting procedures, supported versions table, and response SLAs. |
| `VULNERABILITY_REPORT.yml` | Strictly `.github/` | GitHub Form Schema | Customizes Private Vulnerability Reporting intake form (org-wide default). |
| `SUPPORT.md` | Root or `.github/` | GitHub Support standard | Directs users to discussion forums, documentation hubs, and issue trackers. |
| `CHANGELOG.md` | Root | Keep a Changelog v1.1.0 & SemVer | Documents user-facing changes grouped by version and category. |
| `GOVERNANCE.md` | Root or `.github/` | Open Source Governance Model | Describes decision-making models, maintainer roles, and Machine Identity SoD. |

---

## 2. File Specifications & Templates

### A. `CODE_OF_CONDUCT.md`
- MUST adopt Contributor Covenant v2.1.
- MUST designate a valid security/governance contact email (`security@tupynambalucas.dev` or `conduct@tupynambalucas.dev` in the organization, or the project contact email in external repositories).
- MUST maintain zero emojis in headings or body text.

### B. `CONTRIBUTING.md`
- **Prerequisites**: Node.js/pnpm/Docker/k3d versions.
- **Branch Conventions**: `feat/<slug>`, `fix/<slug>`, `chore/<slug>` branching off `main`.
- **Commit Standards**: Cryptographic SSH commit signing (`git commit -S -m "..."`) in signed-commit repositories / `tupynambalucas-dev`, and Conventional Commits v1.0.0.
- **Pull Request Process**: PR template compliance, passing CI checks, and review requirements.

### C. `SECURITY.md`
- **Supported Versions Matrix**:
  ```markdown
  ## Supported Versions
  | Version | Supported |
  | :--- | :--- |
  | 1.x.x | Yes |
  | < 1.0.0 | No |
  ```
- **Reporting Vulnerabilities**: Instructions to report via GitHub Security Advisories or encrypted email.
- **Commitment**: Response time acknowledgment window (typically 48 hours).

### D. `CHANGELOG.md`
- Conforms to Keep a Changelog v1.1.0:
  - Sections: `## [Unreleased]`, `## [X.Y.Z] - YYYY-MM-DD`.
  - Allowed subsections: `### Added`, `### Changed`, `### Deprecated`, `### Removed`, `### Fixed`, `### Security`.

---

## 3. Order of Precedence, `.github` vs `.github-private` & Multiple PR Templates

GitHub evaluates default community health files strictly from the **public** `<org>/.github` repository (applying to **both public and private** repositories in the organization):
1. Target repository: `.github/` -> root `/` -> `docs/`.
2. Fallback (`<org>/.github` public repo): `.github/` -> root `/` -> `docs/`.

- **`.github-private` Non-Inheritance**: `.github-private` NEVER broadcasts community health defaults; it hosts strictly member-only `profile/README.md`, org custom `agents/`, `copilot/managed-settings.json`, and bespoke internal issue forms. Do NOT duplicate `ACCESSIBILITY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, or `PULL_REQUEST_TEMPLATE/` in `.github-private`.
- **Strict Root vs `.github/` Placement**: Keep root community health defaults (`ACCESSIBILITY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `GOVERNANCE.md`, `SECURITY.md`, `SUPPORT.md`, `workflow-templates/`, `profile/`, `agents/`, `copilot/`) at repository root. Keep all template directories, forms, and CI assets cleanly grouped inside `.github/` (`workflows/`, `ISSUE_TEMPLATE/`, `PULL_REQUEST_TEMPLATE.md`, `PULL_REQUEST_TEMPLATE/*.md`, `DISCUSSION_TEMPLATE/`, `VULNERABILITY_REPORT.yml`, `FUNDING.yml`, `CODEOWNERS`, `dependabot.yml`, `release.yml`).
- **Multi-Template PRs & Form Schemas**: Maintain `.github/PULL_REQUEST_TEMPLATE.md` (default web UI autofill) alongside `.github/PULL_REQUEST_TEMPLATE/{feature,bugfix,governance,release}.md` in public `<org>/.github`, selectable via `?quick_pull=1&template=<file>.md` or `gh pr create --template <file>.md`. Consult [GitHub Form Schema & 3-Repo Placement Matrix](./references/github-form-schema-and-layout.md) before authoring YAML forms (`ISSUE_TEMPLATE/*.yml`, `DISCUSSION_TEMPLATE/*.yml`, `VULNERABILITY_REPORT.yml`).

When auditing a repository:
- Check whether the repository overrides the organization default or inherits it from `tupynambalucas-dev/.github`.
- If an override is required (e.g., custom `SECURITY.md` for platform infrastructure), author it locally using these templates.
