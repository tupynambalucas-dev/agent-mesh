# GitHub Repository Infrastructure & Governance Domain Plugin (`@tupynambalucas-dev/plugin-github-repo`)

Unified enterprise Antigravity and Claude Code domain plugin for local repository governance, CODEOWNERS, rulesets, AI-driven DDD Bounded Context monorepo orchestration, pnpm strict catalogs, modular Release Please changelogs, licensing compliance, community health standards, and recursive README navigation architecture.

---

## 1. Overview

`@tupynambalucas-dev/plugin-github-repo` unifies repository infrastructure and workspace governance across the organization. It governs code ownership (`CODEOWNERS`), dependency vulnerability management (`dependabot.yml`), automated release note categories (`release.yml`), branch/tag protection rulesets, Bounded Context monorepo pipelines, Mani multi-repository manifests, and the authoritative Enterprise README Standard.

---

## 2. Modular Skills Catalog

| Skill | Primary Focus | Tools & Targets |
| :--- | :--- | :--- |
| [**`github-repo-architect`**](./skills/github-repo-architect/SKILL.md) | Audits, scaffolds, and standardizes repository infrastructure, CODEOWNERS, dependabot.yml, release.yml, branch and tag protection rulesets, environments, and labels. | `.github/`, `gh api`, GitHub REST/GraphQL APIs. |
| [**`github-governance-files`**](./skills/github-governance-files/SKILL.md) | Scaffolds and audits `.github/CODEOWNERS`, `dependabot.yml`, and `release.yml` across repositories. | `.github/`. |
| [**`github-starter-workflows`**](./skills/github-starter-workflows/SKILL.md) | Authors organization starter workflow templates (`workflow-templates/*.yml` and `.properties.json`). | `.github/workflow-templates/`. |
| [**`pnpm-workspace-architect`**](./skills/pnpm-workspace-architect/SKILL.md) | Designs AI-driven DDD Bounded Context monorepos (`ddd-fsd`, `solid`, `ssot`, `inherited-configuration`), pnpm strict catalogs, Turborepo pipelines, `shared/core` vs domain `*/core`, and modular Release Please changelogs. | `pnpm-workspace.yaml`, `turbo.json`, `release-please-config.json`. |
| [**`tsconfig-project-refs`**](./skills/tsconfig-project-refs/SKILL.md) | Configures Solution-Style TypeScript Project References (`tsconfig.base.json` and `tsconfig.json`). | `tsconfig*.json`. |
| [**`readme-architect`**](./skills/readme-architect/SKILL.md) | Authors, scaffolds, and refactors enterprise-grade `README.md` files enforcing Archetypes A-D, numbered sections, recursive navigation, and the AGENTS-README co-existence invariant. | `README.md`, Markdown linters. |
| [**`readme-auditor`**](./skills/readme-auditor/SKILL.md) | Audits and validates `README.md` files against the Enterprise README Standard, verifying link integrity, script truthfulness, and zero-emoji compliance. | `README.md`, link verifiers. |
| [**`community-health-architect`**](./skills/community-health-architect/SKILL.md) | Authors and audits standard GitHub community health and governance files (`CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, `CHANGELOG.md`, `GOVERNANCE.md`). | Repository root and `.github/`. |
| [**`license-architect`**](./skills/license-architect/SKILL.md) | Authors and audits `LICENSE` files, SPDX identifiers, copyright notices, and license compliance across monorepo packages. | `LICENSE`, `package.json`. |
| [**`mani-operator`**](./skills/mani-operator/SKILL.md) | Orchestrates multi-repository workspaces, executes batch tasks across managed projects, maintains declarative `mani.yaml` manifests, and enforces multi-repo hygiene (`sync_gitignore: false`). | `mani.yaml`, `mani run`. |
| [**`vscode-workspace-architect`**](./skills/vscode-workspace-architect/SKILL.md) | Authors and synchronizes multi-root `.code-workspace` files with canonical tier prefixes (`[GOV]`, `[CORE]`, `[ECO]`, `[USER]`), relative paths, and Mani parity. | `*.code-workspace`. |

---

## 3. Directory Layout

- [plugin.json](./plugin.json): Agent Plugins 1.0.0 manifest.
- [rules/github-repo.md](./rules/github-repo.md): Conditional domain rules (`model_decision`) governing code ownership, monorepo standards, modular changelogs, and ruleset invariants.
- [skills/](./skills/): Operational instructions for all 11 modular repository skills.
- [references/](./references/): Architectural references including [enterprise-readme-standard.md](./references/enterprise-readme-standard.md).
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio bindings.
- [mcp_config.json](./mcp_config.json): Native Antigravity MCP router bindings targeting `./scripts/launcher.cjs`.

---

## 4. Governance & Standards

- **Language**: Documentation written strictly in en-US.
- **Zero-Emoji**: Emojis are strictly forbidden across repository descriptions, labels, templates, and documentation.
- **License**: Apache-2.0.
