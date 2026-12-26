---
trigger: glob
globs: "foundation/identity/**"
description: "Multi-provider App SSOT (app.config.ts, identity/core, identity/apps, identity/directory), keyless OIDC, and Zero-Disk-PEM."
---

# Machine Identity & Multi-Provider Apps Rules

1. **Typed Multi-Provider SSOT (`app.config.ts`)**: Declare all external apps under `foundation/identity/apps/{github,github-oauth,gcloud,discord,meta}/<slug>/` using `defineApp()` from `@tupynambalucas-dev/identity-core` (exported by `@tupynambalucas-dev/identity-apps`): 5 GitHub Apps (`org-manager`, `org-automation` Bot `353557933`, `org-guardian` Bot `362146655`, `org-directory` App `6405702` keyless OIDC, `developer-tools` Bot `353560338`), GitHub OAuth (`cloudflare-access`), Google Cloud (`org-sso` in `tupynambalucas-sso`, `org-workspace` in `tupynambalucas-workspace`), Discord (`org-comms`, `org-community`, `org-ops`), and Meta (`org-meta`).
2. **Three-File App Anatomy**: Every app directory MUST contain strictly `app.config.ts` (including `summary` and `config.authentication`: `'private-key' | 'workload-federation' | 'oauth-user'`), `description.md` (100% pure GFM Markdown, no HTML summary comments), and `README.md` (Archetype D). Never create legacy `manifest.json` or Layer-4+ per-app `AGENTS.md`.
3. **Directory Sync & Keyless OIDC (`foundation/identity/directory/`)**: Reconcile GitHub Teams -> Google Cloud Identity Free Groups declaratively via `mapping.yaml` and `sync-groups.mjs` (`X-GitHub-Api-Version: 2026-03-10`) using `tupynambalucas-org-directory` (GitHub Workload Federation) + `identity-group-sync@tupynambalucas-sso` (GCP WIF + `Groups Administrator`, zero DWD, zero `.pem`/JSON keys).
4. **Zero-Disk Secrets & Protected Manifests**: Provision GitHub Apps via `https://identity-portal.tupynambalucas.dev/api/github/provision?tier=<tier>` (`callback.ts` discards `.pem`/`client_secret` in memory when `authentication !== 'private-key'`); serve compiled provider manifests strictly behind Cloudflare Access at `GET /api/admin/apps/<provider>/<slug>/manifest.json`.
