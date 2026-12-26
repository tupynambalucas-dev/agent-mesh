---
name: gcp-hierarchy-architect
description: "Designs and audits the DDD GCP folder/project hierarchy (org 530268058180), project isolation, and OpenTofu IaC in foundation/infra/gcp."
---

# GCP Hierarchy Architect (`gcp-hierarchy-architect`)

Governs the Domain-Driven Design (DDD) Google Cloud Organization hierarchy (`tupynambalucas.dev`, Org ID `530268058180`, Customer ID `C01yqweao`) and its OpenTofu Infrastructure as Code in `foundation/infra/gcp/`.

## 1. Canonical Folder & Project Tree

| Folder / Project | Resource ID | Purpose & Isolation Boundary |
| :--- | :--- | :--- |
| **Org `tupynambalucas.dev`** | `organizations/530268058180` | Root organization; group-only IAM; zero direct personal user bindings. |
| **`foundation/`** | `folders/488236742046` | Core identity and workspace infrastructure. |
| `tupynambalucas-sso` | `1015678507430` | **Tier-0 minimal**: Internal OAuth Web Client (Cloudflare Access), WIF Pool `github-actions`, SAs (`identity-group-sync`, `iac-foundation-plan`, `iac-foundation-apply`). Never enable Workspace MCPs or AI agent clients here. |
| `tupynambalucas-workspace` | `212360580473` | Workspace APIs (`drive`, `docs`, `sheets`), AppSheet, `gwscli` Desktop OAuth clients, and Managed MCP execution (`cloudcli.googleapis.com/mcp`). |
| **`platform/`** | `folders/952275142848` | Shared platform services and runtimes. |
| **`ecosystem/`** | `folders/96466563745` | Subfolders: `commercial` (`1073886842440`), `clients` (`923155213706`), `internal-oss` (`893172653021`). |
| **`sandbox/`** | `folders/712572676859` | Developer experimentation (`gcp-developers@` holds `roles/resourcemanager.projectCreator`). |

## 2. Architectural Guardrails

1. **No Loose Projects**: Never create projects directly under `organizations/530268058180`; place every project inside its corresponding DDD folder.
2. **Naming Convention**: Omit redundant `-dev` suffixes on organizational projects (`tupynambalucas-<domain>` <= 30 chars; client projects `client-<slug>-<env>`).
3. **No Assured Workloads**: Do not enable Assured Workloads unless a regulated compliance regime is explicitly mandated (unnecessary cost and API restrictions).
4. **OpenTofu SSOT (`foundation/infra/gcp/`)**: Every folder, project, API enablement, WIF provider, and IAM binding MUST be declared in `foundation/infra/gcp/*.tf` (state stored in Cloudflare R2 `tupynambalucas-iac-state` with native `use_lockfile = true`).

## 3. Verification Commands

```bash
tofu -chdir=foundation/infra/gcp fmt -check -recursive
tofu -chdir=foundation/infra/gcp validate
```
