# GitHub Actions Domain Plugin (`@tupynambalucas-dev/plugin-github-actions`)

Enterprise Antigravity and Claude Code domain plugin for GitHub Actions CI/CD automation, workflow authoring, composite custom actions, runner diagnostics, and security hardening.

---

## 1. Overview

`@tupynambalucas-dev/plugin-github-actions` governs the CI/CD automation layer: authoring `.github/workflows/*.yml`, scaffolding composite actions under `.github/actions/*`, diagnosing failed job runs, and enforcing least-privilege security.

---

## 2. Modular Skills Catalog

| Skill | Primary Focus | Tools & Targets |
| :--- | :--- | :--- |
| [**`ci-workflow-architect`**](./skills/ci-workflow-architect/SKILL.md) | Authors and hardens `.github/workflows/*.yml` with SHA pinning, least privilege, and concurrency. | `.github/workflows/*.yml`, Actions API. |
| [**`ci-run-debugger`**](./skills/ci-run-debugger/SKILL.md) | Triggers GitHub Actions runs, polls job logs, and diagnoses CI/CD failures via MCP. | `gh workflow`, `gh run`, Actions API. |
| [**`composite-action-architect`**](./skills/composite-action-architect/SKILL.md) | Creates reusable composite actions under `.github/actions/<name>/action.yml`. | `.github/actions/*/action.yml`. |

---

## 3. Directory Layout

- [plugin.json](./plugin.json): Agent Plugins 1.0.0 manifest declaring identity, version, author, and keywords.
- [rules/github-actions.md](./rules/github-actions.md): Active domain rules, composite action requirements, and security policies.
- [skills/ci-workflow-architect/SKILL.md](./skills/ci-workflow-architect/SKILL.md): Workflow authoring and security hardening.
- [skills/ci-run-debugger/SKILL.md](./skills/ci-run-debugger/SKILL.md): CI/CD run diagnostics and triage.
- [skills/composite-action-architect/SKILL.md](./skills/composite-action-architect/SKILL.md): Reusable composite action architecture.
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio bindings.
- [mcp_config.json](./mcp_config.json): Native Antigravity MCP router bindings targeting `./scripts/launcher.cjs`.

---

## 4. Governance & Standards

- **Language**: Documentation and code written strictly in en-US.
- **Zero-Emoji**: Emojis are strictly forbidden across all workflow names, step descriptions, and logs.
- **License**: Apache-2.0.
