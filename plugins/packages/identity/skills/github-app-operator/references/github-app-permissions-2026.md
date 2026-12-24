# GitHub App Permissions UI-to-API Reference (`apiVersion=2026-03-10`)

Authoritative mapping between GitHub Web UI labels (`Permissions & events`) and REST API `default_permissions` keys for the 4-Tier Machine Identity Architecture in `tupynambalucas-dev`, verified against `https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps?apiVersion=2026-03-10`.

---

## 1. Repository Permissions (UI Label <-> REST API Key)

| GitHub Web UI Label | REST API Key | `org-manager` | `org-automation` | `org-guardian` | `developer-tools` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Actions** | `actions` | - | `write` | - | `read` |
| **Administration** | `administration` | `write` | - | - | - |
| **Artifact metadata** | `artifact_metadata` | - | `write` | - | - |
| **Attestations** | `attestations` | - | `write` | - | - |
| **Checks** | `checks` | - | `write` | `read` | `read` |
| **Code scanning alerts** | `security_events` | `write` | - | `read` | - |
| **Commit statuses** | `statuses` | - | `write` | `read` | `read` |
| **Contents** | `contents` | - | `write` | `write` | `write` |
| **Custom properties** | `repository_custom_properties` | `write` | - | - | - |
| **Dependabot alerts** | `vulnerability_alerts` | `write` | `read` | `read` | - |
| **Dependabot secrets** | `dependabot_secrets` | `write` | - | - | - |
| **Deployments** | `deployments` | - | `write` | - | `read` |
| **Discussions** | `discussions` | - | - | - | `write` |
| **Environments** | `environments` | `write` | `write` | - | - |
| **GitHub App installation repository access** | `installation_repositories` | - | - | - | - |
| **Issues** | `issues` | - | `write` | `write` | `write` |
| **Metadata** | `metadata` | `read` | `read` | `read` | `read` |
| **Packages** | `packages` | - | `write` | - | - |
| **Pull requests** | `pull_requests` | - | `write` | `write` | `write` |
| **Repository creation** | `repository_creation` | `write` | - | - | - |
| **Repository security advisories** | `repository_advisories` | - | - | - | - |
| **Secret scanning alerts** | `secret_scanning_alerts` | `write` | `read` | - | - |
| **Secrets** | `secrets` | `write` | - | - | - |
| **Variables** | `actions_variables` | `write` | - | - | - |
| **Workflows** | `workflows` | - | `write` | - | `write` |

---

## 2. Organization Permissions (UI Label <-> REST API Key)

| GitHub Web UI Label | REST API Key | `org-manager` | `org-automation` | `org-guardian` | `developer-tools` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Administration** | `organization_administration` | `write` | - | - | - |
| **API Insights** | `organization_api_insights` | - | - | - | - |
| **Blocking users** | `organization_user_blocking` | - | - | - | - |
| **Custom organization roles** | `organization_custom_org_roles` | `write` | - | - | - |
| **Custom properties** | `organization_custom_properties` | `write` | - | - | - |
| **Custom repository roles** | `organization_custom_roles` | `write` | - | - | - |
| **Events** | `organization_events` | `read` | - | - | `read` |
| **Members** | `members` | `write` | - | - | `read` |
| **Organization private registries** | `organization_private_registries` | - | - | - | - |
| **Personal access token requests** | `organization_personal_access_token_requests` | - | - | - | - |
| **Personal access tokens** | `organization_personal_access_tokens` | - | - | - | - |
| **Plan** | `organization_plan` | `read` | - | - | - |
| **Projects** | `organization_projects` | `write` | - | - | - |
| **Secrets** | `organization_secrets` | `write` | - | - | - |
| **Self-hosted runners** | `organization_self_hosted_runners` | - | - | - | - |
| **Variables** | `organization_actions_variables` | `write` | - | - | - |

---

## 3. Common UI vs. API Naming Traps

- `statuses` is labeled **Commit statuses** (not "Statuses").
- `security_events` is labeled **Code scanning alerts**.
- `vulnerability_alerts` is labeled **Dependabot alerts**.
- `repository_advisories` is labeled **Repository security advisories**.
- `installation_repositories` is labeled **GitHub App installation repository access** under **Repository permissions**.
- `repository_creation` is under **Repository permissions** (not Organization permissions).
- `organization_user_blocking` is labeled **Blocking users** (not "User blocking").
- `organization_private_registries` is labeled **Organization private registries** (not "Private registries").
- `actions_variables` / `organization_actions_variables` are labeled **Variables**.
