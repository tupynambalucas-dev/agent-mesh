---
name: env-template-architect
description: "Authors enterprise .env*.example templates and universal root .gitignore secret exclusion rules."
---

# Environment Template & `.gitignore` Architect (`env-template-architect`)

Enforces the Zero-`.env`-Commit invariant and standardized `.env*.example` formatting across all repositories.

## 1. Core Invariants
1. **Root `.gitignore`**: Ignore `.env`, `.env.*`, `*.env.*`, `.dev.vars`, `.dev.vars.*`, `*.pem`, `*.key`; permit ONLY `*.example` templates (`!.env.example`, `!.env.*.example`, `!.dev.vars.example`).
2. **Template Format**: Boxed ASCII header, numbered domain sections, `# --` variable descriptions, and `<YOUR_VARIABLE_NAME>` placeholders. Zero real secrets.
3. **Verification**: `git check-ignore -v .env .dev.vars` MUST match; `git check-ignore -v .env.example` MUST NOT match.

## 2. Reference
- Load the canonical `.env.example` skeleton and `.gitignore` block on demand from [references/env-example-template.md](./references/env-example-template.md).
