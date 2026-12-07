---
trigger: model_decision
description: "Apply when operating tupynambalucas-communications-notifications (notify.tupynambalucas.dev) for liveness checks, platform alerts, or zero-leakage app drift pointers."
---

# Communications Edge Domain Rules

1. **Zero-Leakage App Drift Alerts**: Alerts dispatched to `/api/notify/app-change` MUST contain only pointer metadata (`provider`, `appSlug`, `appName`, `driftCount`, `severity`, `trigger`, `portalDriftUrl`) linking to `https://identity-portal.tupynambalucas.dev/apps/<slug>/drift`. Never include raw diffs, permissions, scopes, or credentials.
2. **Zero-Emoji Invariant**: Never emit Unicode emojis in platform alerts, email notifications, or Discord embeds.
3. **Bounded Context Separation**: Keep `mcp-communications` focused strictly on `notify.tupynambalucas.dev`; use `@tupynambalucas-dev/plugin-discord` for Discord server administration and `@tupynambalucas-dev/plugin-meta` for Meta Graph API operations.
