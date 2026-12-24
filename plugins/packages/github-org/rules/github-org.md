---
trigger: model_decision
description: "Apply when managing GitHub org repos, teams, RBAC, branch/tag rulesets, security alerts, or GitHub Apps."
---

# GitHub Organization Domain Rules

1. **MCP-First Active Governance**: Execute team, Predefined Organization Role, Custom Property, ruleset, and org/repo setting mutations via `@tupynambalucas-dev/mcp-github-governance` (`tupynambalucas-org-manager`). Never request `gh auth refresh -s admin:org` for operations covered by the MCP; keep Billing/Budgets, 2FA, and Org Secret mutations Human-in-the-Loop.
2. **Branch, Tag & Push Rulesets**: Protect `main` (no force-push, PR review + status checks), enforce `tag-protection-semver` (`refs/tags/v*` blocking deletion/update/non_fast_forward), and enforce `push-guard-secrets-and-size` on private repositories.
3. **Release from Trunk**: Production tags (`vX.Y.Z`) MUST be signed, annotated, and cut from a commit merged to `main`.
4. **Security & App Drift Triage**: Audit all 4 GitHub Apps via `audit_github_apps` (zero drift target) and remediate Secret Scanning, Dependabot, and Code Scanning alerts immediately.
