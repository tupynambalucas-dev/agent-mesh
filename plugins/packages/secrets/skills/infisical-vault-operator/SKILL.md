---
name: infisical-vault-operator
description: "Manages Infisical Cloud projects, folders, and secrets via MCP under the 4-project topology."
---

# Infisical Vault Operator (`infisical-vault-operator`)

Operates Infisical Cloud projects, folders, and secrets via `infisical_*` MCP tools while respecting the Free Plan 5-identity budget.

## 1. Core Workflow
1. Always discover projects first (`infisical_list_projects`) to resolve exact `projectId`.
2. Inspect folders (`infisical_list_folders`) and environment secrets (`infisical_list_secrets`) using `env=dev` locally.
3. Create/update secrets (`infisical_create_secret`, `infisical_update_secret`) without ever echoing plaintext values in chat or logs.

## 2. Reference
- Load the canonical 4-project / 4-operator topology on demand from [references/vault-4-project-topology.md](./references/vault-4-project-topology.md).
