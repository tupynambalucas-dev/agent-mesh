---
name: infisical-vault-operator
description: Manages secrets across Infisical Cloud projects, folders, and environments, issues Machine Identity credentials, and enforces secret hygiene.
---

# Infisical Vault Operator (`infisical-vault-operator`)

Manages, audits, and provisions organization secrets across all four Infisical Cloud domain projects and environments using `@tupynambalucas-dev/mcp-infisical` MCP tools.

---

## 1. When to Use

Activate this skill when:
- Discovering all accessible domain projects and environments (`infisical_list_projects`).
- Creating or inspecting a project/workspace (`infisical_create_project`, `infisical_get_project`).
- Deleting an unused project/workspace after explicit confirmation (`infisical_delete_project`).
- Listing, retrieving, creating, updating, or deleting secrets in a specific project, environment, and folder (`infisical_list_secrets`, `infisical_get_secret`, `infisical_create_secret`, `infisical_update_secret`, `infisical_delete_secret`).

---

## 2. Canonical 4-Project & 4-Operator Topology (Free Plan 5/5 Budget)

Because Infisical Cloud Free Plan limits total identities to **5** (1 Human Owner + 4 Machine Identities) while allowing **unlimited projects** (3 environments each: `dev`, `staging`, `prod`), domain isolation is enforced at the **Project** boundary:

| Project Name | Canonical Slug | Primary Folders (`secretPath`) | Authorized Operators |
| :--- | :--- | :--- | :--- |
| **Organization & Identity** | `tupynambalucas-org` | `/governance`, `/delivery`, `/protection`, `/workstation`, `/gcloud`, `/portal`, `/ci-cd` | `tupynambalucas-org-operator` (`Member`), `tupynambalucas-agent-operator` (`Admin`) |
| **Platform Infrastructure** | `tupynambalucas-dev-platform` | `/hub/platform`, `/hub/cortex`, `/hub/studio`, `/corporate`, `/communications` | `tupynambalucas-k8s-operator` (`Viewer`), `tupynambalucas-developer-operator` (`Viewer`), `tupynambalucas-agent-operator` (`Admin`) |
| **Agent Mesh & AI Tooling** | `tupynambalucas-agent-mesh` | `/research`, `/cloudflare`, `/gwork`, `/appsheet`, `/web`, `/profile` | `tupynambalucas-developer-operator` (`Viewer`), `tupynambalucas-agent-operator` (`Admin`) |
| **Product Ecosystem** | `tupynambalucas-ecosystem` | `/commercial/omnichannel`, `/commercial/elo-organico`, `/internal/tessel`, `/clients` | `tupynambalucas-developer-operator` (`Member`), `tupynambalucas-k8s-operator` (`Viewer`), `tupynambalucas-agent-operator` (`Admin`) |

---

## 3. Operational Workflows

### Workflow A: Discovering Projects and Resolving `projectId` (Mandatory First Step)
Always call `infisical_list_projects` before mutating secrets so you target the exact domain `projectId` rather than assuming a default workspace:
```json
{
  "tool": "infisical_list_projects",
  "arguments": {}
}
```

### Workflow B: Provisioning a New Domain Project
```json
{
  "tool": "infisical_create_project",
  "arguments": {
    "projectName": "Organization & Identity",
    "projectDescription": "GitHub Apps, Identity Portal, Token Broker, and org-level CI/CD secrets",
    "slug": "tupynambalucas-org"
  }
}
```

### Workflow C: Listing Environment Secrets
```json
{
  "tool": "infisical_list_secrets",
  "arguments": {
    "projectId": "<TARGET_PROJECT_ID>",
    "environment": "dev",
    "secretPath": "/protection"
  }
}
```

### Workflow D: Provisioning a New Secret
```json
{
  "tool": "infisical_create_secret",
  "arguments": {
    "projectId": "<TARGET_PROJECT_ID>",
    "secretName": "NEW_SERVICE_API_KEY",
    "secretValue": "<VALUE>",
    "environment": "dev",
    "secretPath": "/research"
  }
}
```

### Workflow E: Updating Rotated Credentials
```json
{
  "tool": "infisical_update_secret",
  "arguments": {
    "projectId": "<TARGET_PROJECT_ID>",
    "secretName": "FIRECRAWL_API_KEY",
    "secretValue": "<NEW_VALUE>",
    "environment": "dev",
    "secretPath": "/research"
  }
}
```

---

## 4. Reference Links

- [Infisical CLI Operator Skill](../infisical-cli-operator/SKILL.md)
- [Secret Rotation Operator Skill](../secret-rotation-operator/SKILL.md)
- [Infisical REST API v1 Specification](../../references/infisical-rest-api-v1-schema.md)
- [Kubernetes InfisicalSecret CRD](../../references/kubernetes-infisicalsecret-crd.md)
- [Secrets Domain Rules](../../rules/AGENTS.md)
