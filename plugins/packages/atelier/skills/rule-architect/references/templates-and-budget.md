# Plugin Rule Templates & Token Budget Guide

Canonical frontmatter templates and token-budget guardrails for authoring rules in `agent-mesh/plugins/packages/<plugin>/rules/`.

---

## 1. Trigger Mode Selection Matrix

| Use Case | Filename | Trigger Mode | Always-On Token Cost |
| :--- | :--- | :--- | :---: |
| **Org-Wide Invariants (Atelier ONLY)** | `atelier/rules/AGENTS.md` | Implicit `always_on` (no frontmatter) | Full file (`<= 1,200` tokens) |
| **File-Bounded Domain (CI, Wrangler, TSConfig)** | `<plugin>/rules/<plugin>.md` | `trigger: glob` | `0` until matching file opened |
| **Intent-Driven Domain (Discord, Meta, Profile)** | `<plugin>/rules/<plugin>.md` | `trigger: model_decision` | Only `description` (~25-35 tokens) |
| **Opt-In Runbook / Heavy Checklist** | `<plugin>/rules/<topic>.md` | `trigger: manual` | `0` until `@`-mentioned |

---

## 2. Canonical Templates

### 2.1. File-Bounded Rule (`trigger: glob`)

```markdown
---
trigger: glob
globs: "wrangler.*, cloudflare.config.ts, **/workers/**"
description: "Cloudflare Workers, bindings, CLI selection, and API token guardrails."
---

# Cloudflare Domain Rules

1. **Bindings & Types**: Run `wrangler types` after modifying `wrangler.jsonc`.
2. **RPC Stubs**: Never invoke `.bind()` on Cloudflare Workers `RpcStub` bindings.
3. **Secrets**: Store secrets via `wrangler secret put` or Infisical; never commit `.dev.vars`.
```

*(Note: Antigravity uses comma-separated `globs:` string; `scripts/build-plugins.mts` compiles this to Claude Code `.claude/rules/*.md` `paths:` YAML arrays automatically.)*

### 2.2. Intent-Driven Rule (`trigger: model_decision`)

```markdown
---
trigger: model_decision
description: "Apply when managing Discord server categories, RBAC channels, roles, webhooks, or slash commands."
---

# Discord Domain Rules

1. **Tier Segregation**: Restrict `ADMINISTRATOR` exclusively to Tier-1 `org-comms`; forbid admin scopes on `org-community` and `org-ops`.
2. **Private Bot Enforcement**: Clear default install links (`integration_types_config: {"0": {}}`) before toggling `Public Bot: OFF`.
3. **Visual Exception**: Unicode emojis are permitted strictly inside Discord channel names, categories, and embeds (never in code/commits/docs).
```

### 2.3. Explicit Mention Rule (`trigger: manual`)

```markdown
---
trigger: manual
description: "Load explicitly with @ when executing high-risk production cutovers."
---

# Production Cutover Checklist

1. Verify live rollback target before detaching legacy custom domains.
2. Confirm HTTP 200 and security headers immediately after cutover.
```

---

## 3. Token Budget Audit

Always verify changes before committing:

```bash
pnpm --dir agent-mesh plugins:audit-tokens
```

Expected passing output:
- `Always-On Rules`: `<= 3,500` tokens (target `~700-1,000` tokens from `atelier/rules/AGENTS.md` alone).
- `Warnings`: `0`.
