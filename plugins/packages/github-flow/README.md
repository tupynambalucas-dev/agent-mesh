# GitHub Flow Domain Plugin (`@tupynambalucas-dev/plugin-github-flow`)

Enterprise Antigravity and Claude Code domain plugin for single-branch Git developer workflows, Conventional Commits v1.0.0, cryptographic SSH commit signing, and Pull Request lifecycle automation.

---

## 1. Overview

`@tupynambalucas-dev/plugin-github-flow` automates the day-to-day inner loop of software development: short-lived semantic branching off `main`, atomic Conventional Commits, cryptographic SSH commit signing, Pull Request authoring, review thread coordination, and safe merge execution.

---

## 2. Modular Skills Catalog

| Skill | Primary Focus | Tools & Targets |
| :--- | :--- | :--- |
| [**`github-flow-operator`**](./skills/github-flow-operator/SKILL.md) | Guides and assists developers with Git workflows, branch conventions, Conventional Commits, Pull Request creation, and safe merges. | `git`, `gh pr`, GitHub REST/GraphQL APIs. |
| [**`stacked-pr-operator`**](./skills/stacked-pr-operator/SKILL.md) | Manages native GitHub Stacked PRs (`gh stack`), SSH-signed cascading rebases, linear history, and CI optimization (`github.event.pull_request.stack`). | `gh stack`, `git`, GitHub Actions. |
| [**`git-worktree-operator`**](./skills/git-worktree-operator/SKILL.md) | Manages parallel Git worktrees for isolated concurrent branches, urgent hotfixes, and multi-agent sessions without `git stash`. | `git worktree`, `infisical`. |

---

## 3. Directory Layout

- [plugin.json](./plugin.json): Agent Plugins 1.0.0 manifest declaring identity, version, author, and keywords.
- [rules/github-flow.md](./rules/github-flow.md): Active domain rules, SSH signing requirements, Conventional Commits standards, branching, stacked PRs, and worktrees.
- [scripts/launcher.cjs](./scripts/launcher.cjs): Sovereign plugin MCP launcher resolving `@tupynambalucas-dev/mcp-github-flow`.
- [skills/github-flow-operator/SKILL.md](./skills/github-flow-operator/SKILL.md): Git workflow execution, Conventional Commits, SSH signing, and pull requests.
- [skills/stacked-pr-operator/SKILL.md](./skills/stacked-pr-operator/SKILL.md): Native GitHub Stacked PRs (`gh stack`) and CI stack optimization.
- [skills/git-worktree-operator/SKILL.md](./skills/git-worktree-operator/SKILL.md): Parallel Git worktree isolation and cleanup.
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio bindings for `@tupynambalucas-dev/mcp-github-flow`.
- [mcp_config.json](./mcp_config.json): Native Antigravity MCP router bindings targeting `./scripts/launcher.cjs`.

---

## 4. Governance & Standards

- **Language**: Documentation and code written strictly in en-US.
- **Zero-Emoji**: Emojis are strictly forbidden across all commit messages, PR descriptions, and comments.
- **License**: Apache-2.0.
