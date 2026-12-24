---
name: github-org-operator
description: Automates organization RBAC, nested teams, Predefined Organization Roles, custom properties, and org governance via mcp-github-governance.
---

# GitHub Organization Operator Skill

Use this skill to manage GitHub organization teams, Predefined Organization Roles, repository Custom Properties, org security posture, and GitHub App drift across GitHub organizations, with default bindings for `tupynambalucas-dev`.

## Activation Triggers

Activate this skill when:
- Creating, nesting, updating, or auditing organization teams and memberships.
- Assigning or revoking Predefined Organization Roles on teams.
- Managing repository Custom Properties schemas or batch values.
- Updating organization security posture (`default_repository_permission`, `web_commit_signoff_required`, Dependabot defaults).
- Auditing GitHub App permissions and bidirectional drift against `foundation/identity/apps/github/*/manifest.json`.

## Operational Standards (MCP-First, Zero `admin:org` on `gh` CLI)

1. **MCP-First**: Always execute governance reads and mutations through `@tupynambalucas-dev/mcp-github-governance` (`--scope=org`), authenticated via Tier 1 GitHub App `tupynambalucas-org-manager` (ephemeral 60-minute IATs).
2. **Zero `admin:org` Elevation**: Never request `gh auth refresh -s admin:org` on the developer's workstation CLI for operations covered by `org-manager`.
3. **Human-in-the-Loop Ceiling**: Billing/Budgets, organization 2FA enforcement, and Org/Repo Secret mutations remain outside the MCP write surface.
4. **Guardrails**: Destructive tools (`delete_org_team`, `remove_team_membership`, `revoke_org_role_from_team`) require explicit `confirm_*=true` flags (plus matching `expected_slug` on team deletion).
5. **Zero-Emoji & Defaults**: Organization defaults to `tupynambalucas-dev`; default visibility for new projects is `private`; strictly enforce Zero-Emoji in team names and descriptions.

## Primary MCP Tools (`github-org`, `--scope=org`)

- **Teams**: `list_org_teams`, `create_org_team`, `update_org_team`, `delete_org_team`, `set_team_membership`, `remove_team_membership`, `set_team_repo_permission`, `remove_team_repo_permission`.
- **Organization Roles**: `list_org_roles`, `list_org_role_teams`, `assign_org_role_to_team`, `revoke_org_role_from_team`.
- **Custom Properties**: `list_org_custom_properties`, `upsert_org_custom_properties_schema`, `set_repos_custom_properties`.
- **Org Posture & Audits**: `get_org_settings`, `update_org_settings`, `list_org_repos`, `audit_github_apps`, `list_dependabot_alerts`, `list_secret_scanning_alerts`.

For the authoritative GitHub Team Nested Teams & Predefined Organization Roles topology, consult [rbac-matrix.md](./references/rbac-matrix.md). For workstation onboarding and machine identity SoD, consult [developer-onboarding.md](./references/developer-onboarding.md).
