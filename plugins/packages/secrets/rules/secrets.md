---
trigger: model_decision
description: "Apply when managing Infisical vaults, CLI profiles, .infisical.yaml bindings, secret rotation, .env*.example templates, or .gitignore secret rules."
---

# Secrets & Infisical Domain Rules

1. **Universal/OIDC Auth**: Authenticate agents, MCP servers, Workers, and pods via Infisical Universal Auth or OIDC Auth—never static user tokens. Keep `env=dev` locally; never pull `env=prod` into dev/test runs.
2. **Free Plan 5-Identity Budget**: Reuse the 4 canonical Machine Identities (`tupynambalucas-org-operator`, `tupynambalucas-agent-operator`, `tupynambalucas-k8s-operator`, `tupynambalucas-developer-operator`) across the 4 isolated projects (`tupynambalucas-org`, `tupynambalucas-dev-platform`, `tupynambalucas-agent-mesh`, `tupynambalucas-ecosystem`).
3. **Three CLI Personas**: Admin (`--profile admin`), Developer (`infisical login` or `tupynambalucas-developer-operator`, zero access to `tupynambalucas-org`), and Agent Headless (`tupynambalucas-agent-operator`).
4. **Canonical `.infisical.yaml` & GitHub Flow Safety**: Bind repositories using `.infisical.yaml` (`version: 1`, `environment: dev`, verified `secret-path`, `general: {}`). Never commit deprecated `.infisical.json`, never map `main -> prod` in `overrides.git-branch`, and keep `package.json` scripts Infisical-agnostic (`pnpm`/`turbo`). Export `.dev.vars` on demand for local `wrangler dev` and preserve gitignored `.env` fallback solely for MCP/IDE bootstrap.
5. **Kubernetes Sync**: Consume secrets via `InfisicalSecret` CRDs for zero-rebuild rotation.
