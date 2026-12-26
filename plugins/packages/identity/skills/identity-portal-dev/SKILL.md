---
name: identity-portal-dev
description: "Develops the Cloudflare Identity Portal (identity/core, identity/apps, portal/web, portal/api): Workers, SSG, Zod v4, and Manifest Flow."
---

# Identity Portal Developer (`identity-portal-dev`)

Governs development of `foundation/identity/{core,apps,portal/web,portal/api}` (`https://identity-portal.tupynambalucas.dev`).

## 1. Core Invariants
1. **Split Core & Typed Catalog**: Schemas, `defineApp()`, and pure provider compilers live in `@tupynambalucas-dev/identity-core`; all 12 `app.config.ts` definitions and embedded pure Markdown descriptions live in `@tupynambalucas-dev/identity-apps` (`"workspace:*"` dependency of `portal/web` and `portal/api`).
2. **Zero Trust Manifest Flow & Keyless Guard**: Provision GitHub Apps via `/api/github/provision?tier=<tier>`. When `config.authentication !== 'private-key'` (e.g., `workload-federation` on `org-directory`), `callback.ts` discards `pem` and `client_secret` in memory without persisting them to Infisical.
3. **Protected Compiled Manifests & Keyless Drift**: Serve provider-compiled JSON strictly behind Cloudflare Access at `GET /api/admin/apps/<provider>/<slug>/manifest.json`. Audit keyless GitHub Apps via `GET /orgs/{org}/installations` (`X-GitHub-Api-Version: 2026-03-10`).
4. **SSG + Live Hydration**: Prerender all public compliance and `/apps/<slug>` pages via Vite/React 19 (`scripts/prerender.ts`) and hydrate live status via `GET /api/apps/status`.

## 2. Verification
- Run `pnpm --dir foundation typecheck`, `pnpm --dir foundation build`, and `pnpm --dir foundation test`.
