---
trigger: glob
globs: "foundation/identity/**"
description: "Multi-provider App SSOT (GitHub, GCP, Discord), 4-Tier SoD, rename-proof Bot IDs, 3-file anatomy, and Zero-Disk-PEM."
---

# Machine Identity & Multi-Provider Apps Rules

1. **Multi-Provider SSOT & Rename-Proof Identity**: Declare all external apps under `foundation/identity/apps/{github,gcloud,discord,meta}/<slug>/` — 4-Tier GitHub Apps (`org-manager`, `org-automation` Bot `353557933`, `org-guardian` Bot `362146655`, `developer-tools` Bot `353560338`), Google Cloud (`org-workspace`), and Discord (`org-comms` `1580966648729309277`, `2..32` chars, bitfield `805325968`, `public_bot: false`).
2. **Three-File App Anatomy**: Every app directory MUST contain `manifest.json` (`UnifiedAppManifestSchema`), `description.md` (`<!-- portal-summary: ... -->` + 5-part GFM), and `README.md` (Archetype D).
3. **Zero-Disk Secrets & GitOps Reconcile**: Provision GitHub Apps via `https://identity-portal.tupynambalucas.dev/api/github/provision?tier=<tier>` into Infisical; reconcile Discord editable metadata via `PATCH /applications/@me` (`reconcile:discord`) and monitor UI-only drift via `GET /applications/@me`.
