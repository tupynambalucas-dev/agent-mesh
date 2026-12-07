---
name: meta-instagram-operator
description: Inspect Instagram Business accounts, create media containers, and publish editorial posts via @tupynambalucas-dev/mcp-meta.
---

# Meta Instagram Graph Operator

Use this skill to inspect Instagram Business accounts and run the two-step container publishing workflow via `@tupynambalucas-dev/mcp-meta` (`--toolsets diagnostics,instagram`).

## Two-Step Publishing Workflow

1. Inspect account health via `meta_ig_get_account` and recent posts via `meta_ig_list_media`.
2. Create media container via `meta_ig_create_media_container` (`IMAGE`, `REELS`, `CAROUSEL`, or `STORIES`).
3. Poll container readiness via `meta_ig_get_container_status` until `status_code === "FINISHED"`.
4. Preview publication via `meta_ig_publish_media` (`dryRun: true` default), then pass `dryRun: false` ONLY after explicit human confirmation.

## Guardrails

- Never publish publicly without explicit maintainer approval.
- Conversational 1:1 Instagram DM stays exclusively in `ecosystem/commercial/omnichannel` (Tenant Zero).
