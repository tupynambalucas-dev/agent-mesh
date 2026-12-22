---
name: infisical-cli-runtime
description: "Operates Infisical CLI profiles (Admin/Dev/Agent), in-memory secret injection, and modern .infisical.yaml workspace bindings."
---

# Infisical CLI Runtime Operator (`infisical-cli-runtime`)

Executes zero-plaintext secret injection (`infisical secrets-manager run -- ...`), profile switching, and modern `.infisical.yaml` (`version: 1`, CLI `>= 0.44.8`) workspace bindings under GitHub Flow (`main`-only).

## 1. Three Canonical Personas
- **Admin Mode**: `--profile admin` (Owner session for org governance only).
- **Developer Mode**: `infisical login` (human dev) or `tupynambalucas-developer-operator` Universal Auth (`env=dev`, zero access to `tupynambalucas-org`).
- **Agent Headless Mode**: `tupynambalucas-agent-operator` Universal Auth.

## 2. Essential Workflows
1. **Run with injected secrets (zero-disk)**: `infisical secrets-manager run --env=dev -- <command>` (legacy alias: `infisical run`). Keep `package.json` scripts Infisical-agnostic (`pnpm` / `turbo`).
2. **Bind repository with `.infisical.yaml` (`version: 1`)**: Commit `.infisical.yaml` (never `.infisical.yml` or deprecated `.infisical.json`) with `environment: dev`, verified `secret-path`, `general: {}`, and **no** `overrides.git-branch` mapping `main -> prod`.
3. **Machine Identity Caveat**: Under Universal Auth, CLI commands ignore `project-id` in `.infisical.yaml` and require `--projectId` or `INFISICAL_PROJECT_ID` (whereas `@tupynambalucas-dev/mcp-infisical` reads `.infisical.yaml` natively).
4. **Workers & MCP Bootstrap Exceptions**: For local `wrangler dev`, export on demand to gitignored `.dev.vars` (`infisical secrets-manager secrets export --format=dotenv --output-file=./.dev.vars`). Never launch the IDE via `infisical run`; preserve gitignored `.env` fallback for MCP bootstrap credentials.
5. **Zero-Leakage Guardrail**: Never echo secret values or pull `env=prod` into local dev/test runs.

## 3. References
- Load `.infisical.yaml` schema, precedence, 4-project matrix, and Turborepo/Workers rules from [references/project-config-yaml.md](./references/project-config-yaml.md).
- Load detailed persona flags from [references/cli-personas.md](./references/cli-personas.md).
