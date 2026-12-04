---
name: identity-portal-dev
description: "Develops the Cloudflare Identity Portal (identity-portal.tupynambalucas.dev): Workers, SSG, Zod v4 SSOT, and Manifest Flow."
---

# Identity Portal Developer (`identity-portal-dev`)

Governs development of `foundation/identity/portal/{core,web,api}` (`identity-portal.tupynambalucas.dev`).

## 1. Core Invariants
1. **Zod v4 SSOT**: Define all app manifests and status contracts strictly in `@tupynambalucas-dev/identity-portal-core`.
2. **Zero Trust Manifest Flow**: Provision GitHub Apps via `/api/github/provision?tier=<tier>`, converting RSA PEMs to Base64 in memory and writing directly into Infisical Cloud (`/governance`, `/delivery`, `/protection`, `/workstation`). Never persist PEMs to disk.
3. **SSG + Live Hydration**: Prerender static pages via Vite/React 19 and hydrate live status via `GET /api/apps/status`.

## 2. Verification
- Run `pnpm --filter "@tupynambalucas-dev/identity-portal-*" typecheck build test` in `foundation`.
