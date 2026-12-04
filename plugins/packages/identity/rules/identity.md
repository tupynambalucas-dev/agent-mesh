---
trigger: glob
globs: "foundation/identity/**"
description: "4-Tier GitHub App SoD, rename-proof Bot User IDs, 3-file app anatomy, and Zero-Disk-PEM rules."
---

# Machine Identity & Apps Portal Rules

1. **Four-Tier SoD & Rename-Proof Identity**: Isolate Tier-1 (`tupynambalucas-org-manager`), Tier-2A (`tupynambalucas-org-automation`, Bot ID `353557933`), Tier-2B (`tupynambalucas-org-guardian`, Bot ID `362146655`), Tier-3 (`tupynambalucas-developer-tools`, Bot ID `353560338`), and Google Cloud (`tupynambalucas-org-workspace`). Authenticate PR gates by immutable Bot User ID + `@tupynambalucas-dev/identity-portal-core`.
2. **Three-File App Anatomy**: Every `foundation/identity/apps/{github,gcloud}/<slug>/` MUST contain `manifest.json` (`UnifiedAppManifestSchema`), `description.md` (`<!-- portal-summary: ... -->` + 5-part GFM), and `README.md` (Archetype D).
3. **Zero-Disk-PEM**: Provision GitHub Apps via `https://identity-portal.tupynambalucas.dev/api/github/provision?tier=<tier>` directly into Infisical Cloud (`/governance`, `/delivery`, `/protection`, `/workstation`).
