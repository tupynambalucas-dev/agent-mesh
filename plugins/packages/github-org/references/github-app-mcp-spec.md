# GitHub Governance MCP Server Specification (`@tupynambalucas-dev/mcp-github-governance`)

The in-house `@tupynambalucas-dev/mcp-github-governance` server operates via the organizational **Tier 1 GitHub App** (`tupynambalucas-org-manager`) using `@octokit/auth-app` via `@tupynambalucas-dev/mcp-core-github` (60-minute ephemeral IATs, zero `admin:org` on workstation `gh` CLI).

---

## 1. Scope Isolation (`--scope=all|org|repo`)

To prevent schema duplication across plugins:
- `plugins/packages/github-org/mcp.json` launches with `--scope=org` (21 tools).
- `plugins/packages/github-repo/mcp.json` launches with `--scope=repo` (7 tools).
- Direct CLI invocation defaults to `--scope=all` (all 28 tools).

---

## 2. Organization Scope Tools (`--scope=org`)

| Domain | Read Tools | Write / Destructive Tools |
| :--- | :--- | :--- |
| **Org Posture & Repos** | `list_org_repos`, `get_org_settings` | `update_org_settings` (strict governance whitelist; blocks billing/email/2FA) |
| **Teams & Hierarchy** | `list_org_teams` | `create_org_team`, `update_org_team`, `delete_org_team` (`confirm_delete` + `expected_slug`), `set_team_membership`, `remove_team_membership` (`confirm_remove`), `set_team_repo_permission`, `remove_team_repo_permission` |
| **Organization Roles** | `list_org_roles`, `list_org_role_teams` | `assign_org_role_to_team`, `revoke_org_role_from_team` (`confirm_revoke`) |
| **Custom Properties** | `list_org_custom_properties` | `upsert_org_custom_properties_schema`, `set_repos_custom_properties` |
| **Apps & Security** | `audit_github_apps` (bidirectional 4-App SSOT drift), `list_dependabot_alerts`, `list_secret_scanning_alerts` | — |

---

## 3. Repository Scope Tools (`--scope=repo`)

| Domain | Read Tools | Write / Destructive Tools |
| :--- | :--- | :--- |
| **Repo Settings & Envs** | `get_repo_info` | `update_repo_settings`, `update_repo_environment` |
| **Rulesets (Branch/Tag/Push)** | `list_rulesets`, `get_ruleset` | `upsert_repo_ruleset` (validates `*.ext` in `file_extension_restriction`), `delete_repo_ruleset` (`confirm_delete`) |

---

## 4. Security Ceiling (Human-in-the-Loop)

Billing/Budgets, organization 2FA enforcement, and Org/Repo Secret mutations are intentionally excluded from the MCP write surface.
