---
name: env-template-architect
description: Authors, standardizes, and audits enterprise environment configuration templates (.env.example, .env.development.example, .env.staging.example, .env.prod.example, .dev.vars.example) and universal root .gitignore exclusion rules across all repositories, enforcing the Zero-.env-Commit invariant.
---

# Environment Template & `.gitignore` Architect (`env-template-architect`)

Governs the authoring, structural standardization, and Git exclusion hygiene of environment configuration files (`.env*` and `.dev.vars*`) across all repositories, monorepos, and packages.

---

## 1. Zero-`.env`-Commit Invariant (Mandatory)

1. **NEVER commit any active environment file** to Git in any repository:
   - Strictly forbidden in version control: `.env`, `.env.local`, `.env.development`, `.env.development.local`, `.env.staging`, `.env.staging.local`, `.env.prod`, `.env.prod.local`, `.env.production`, `.env.production.local`, `.env.test`, `.dev.vars`, `.dev.vars.local`, `*.pem`, `*.key`.
2. **ONLY commit example templates** ending in `.example`:
   - Permitted in version control: `.env.example`, `.env.development.example`, `.env.staging.example`, `.env.prod.example`, `.env.production.example`, `.dev.vars.example`, `.dev.vars.*.example`.
3. **Zero Plaintext Secrets in Templates**:
   - Every sensitive or environment-specific variable MUST use standardized `<YOUR_VARIABLE_NAME>` placeholders (never real tokens, passwords, Client Secrets, API keys, or private keys).
   - Non-sensitive defaults (e.g., `GITHUB_ORG=tupynambalucas-dev`) or official public test keys (e.g., Cloudflare Turnstile Always-Pass public test sitekey `1x00000000000000000000AA`) may be documented in `# --` comments or `.env.development.example` with explicit non-secret labeling.

---

## 2. Universal Root `.gitignore` Invariant

Every repository root MUST declare the following block in `.gitignore` so that ALL active environment files are ignored while ANY `*.example` template is explicitly permitted:

```gitignore
# Environment and Secrets (CRITICAL)
.env
.env.*
*.env.*
!.env.example
!.env.*.example
!*.env.example
.dev.vars
.dev.vars.*
!.dev.vars.example
!.dev.vars.*.example
*.pem
*.key
```

### Verification Command
Before committing any `.env*.example` file, verify ignore rules with `git check-ignore -v`:

```bash
# Active files MUST be ignored (exit code 0, prints matching .gitignore line)
git check-ignore -v .env .env.development .env.staging .env.prod .env.local .dev.vars

# Example templates MUST NOT be ignored (no output or negated match)
git check-ignore -v .env.example .env.development.example .env.staging.example .env.prod.example .dev.vars.example
```

---

## 3. Enterprise `.env*.example` Authoring Standard

All `.env.example` and `.env.<mode>.example` files across the organization MUST mirror the canonical `agent-mesh/.env.example` layout:

```dotenv
# ============================================================================== #
#                 <package-or-repo> - ENVIRONMENT CONFIGURATION TEMPLATE         #
# ============================================================================== #
#                                                                                #
#  Brief 1-2 line description of the subsystem or target environment             #
#  (e.g., development, staging, production) governed by this template.           #
#                                                                                #
#  INSTRUCTIONS:                                                                 #
#  1. Copy this file to .env (or .env.development / .dev.vars) locally.          #
#  2. Never commit active .env files (.gitignore enforces this invariant).       #
#  3. Populate placeholders (<YOUR_*>) via Infisical or local workstation setup. #
#                                                                                #
# ============================================================================== #


# ------------------------------------------------------------------------------ #
# 1. <DOMAIN OR SUBSYSTEM NAME>
# ------------------------------------------------------------------------------ #

# -- <Concise Variable Title>
# Operational purpose, allowed values, and where to obtain the value.
VARIABLE_NAME=<YOUR_VARIABLE_NAME>
```

### Mandatory Formatting Rules
- **Boxed 80-column ASCII header** with `# ============================================================================== #` border and numbered `INSTRUCTIONS:`.
- **Numbered domain sections** (`# 1. ...`, `# 2. ...`) separated by `# ------------------------------------------------------------------------------ #`.
- **Inline operational comments** starting with `# --` above each variable or tightly coupled variable group.
- **Standardized placeholders**: `<YOUR_VARIABLE_NAME>` (uppercase snake_case matching the variable key).
- **Zero emojis** anywhere in headers, comments, or instructions.

---

## 4. Environment-Specific Templates, Vite (`VITE_*`) & Turborepo Strict Mode

- **Multi-Environment Suites**: When a package distinguishes local development, staging, and production settings, provide dedicated templates:
  - `.env.example`: Base/shared template.
  - `.env.development.example`: Local dev defaults (copied locally to `.env.development`, git-ignored).
  - `.env.staging.example` / `.env.prod.example`: Staging and production contract templates (injected via Infisical / CI secrets, never committed as active `.env.*`).
  - `.dev.vars.example`: Cloudflare Workers (`wrangler dev`) local server-only secret template (copied locally to `.dev.vars`, git-ignored).
- **Vite Frontend Boundary (`VITE_*`)**:
  - Only **public, non-secret** client identifiers (e.g., `VITE_TURNSTILE_SITE_KEY`) may use the `VITE_` prefix (`envPrefix: 'VITE_'`).
  - Server secrets (`TURNSTILE_SECRET`, `INFISICAL_CLIENT_SECRET`, `CLOUDFLARE_API_TOKEN`) MUST NEVER carry the `VITE_` prefix.
- **Turborepo Strict Environment Mode (`turbo.json`)**:
  - Declare build-affecting public vars in `tasks.build.env` (e.g., `"env": ["VITE_TURNSTILE_SITE_KEY"]`) and dev-only runtime vars in `tasks.dev.passThroughEnv` so Strict Mode exposes them deterministically without cache poisoning.
