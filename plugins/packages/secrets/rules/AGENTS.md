---
trigger: always_on
---

# Secrets Domain Rules

0. Autonomous Domain Mandate:
   - When requested to query, create, update, rotate, scan, or audit secrets, machine credentials, API tokens, Infisical CLI profiles, Infisical projects, `.env` / `.env.*.example` / `.dev.vars.example` templates, or `.gitignore` secret exclusion rules, the agent MUST autonomously engage the Secrets skills (`infisical-vault-operator`, `infisical-cli-operator`, `secret-rotation-operator`, `env-template-architect`) and tools (`infisical_*` MCP tools and `infisical` CLI) without waiting for explicit skill invocations from the user.

1. Zero Plaintext Secret Leakage & Zero-`.env`-Commit Invariant:
   - Secret values and ephemeral JWT access tokens MUST never be echoed in terminal outputs, committed to Git repositories, or included in plain-text task descriptions.
   - Active environment files (`.env`, `.env.local`, `.env.development`, `.env.staging`, `.env.prod`, `.env.production`, `.dev.vars`) MUST NEVER be committed in any repository. Root `.gitignore` files across all repositories MUST ignore all `.env`, `.env.*`, `*.env.*`, `.dev.vars`, `.dev.vars.*`, `*.pem`, and `*.key` files while permitting ONLY `*.example` templates (`!.env.example`, `!.env.*.example`, `!*.env.example`, `!.dev.vars.example`, `!.dev.vars.*.example`).
   - All secret references must use environment variable interpolation (`${VAR_NAME}`) or Infisical CLI in-memory injection (`infisical run -- ...`).
   - Configuration template files (`.env.example`, `.env.development.example`, `.env.staging.example`, `.env.prod.example`, `.dev.vars.example`) MUST use `<YOUR_VARIABLE_NAME>` placeholders and adhere strictly to the enterprise structured format (`agent-mesh/.env.example`): boxed ASCII headers, numbered domain sections, inline operational comments (`# --`), and zero plain-text secret leakage.

2. Machine Identity & Dual CLI Authentication Standard:
   - Automated agents, MCP servers, Workers, and Kubernetes pods must authenticate using Infisical **Universal Auth** (Client ID + Client Secret) or **OIDC Auth** (for passwordless GitHub Actions) rather than static user tokens.
   - Local Infisical CLI operations distinguish three personas: **Admin Mode** (`--profile admin` Owner session for org governance), **Developer Mode** (`tupynambalucas-developer-operator` Universal Auth for local dev & `ecosystem/` with zero access to `tupynambalucas-org`), and **Agent Headless Mode** (`tupynambalucas-agent-operator` Universal Auth).
   - Machine tokens are ephemeral and must be cached and renewed automatically prior to expiration.

3. Environment Isolation:
   - Production secrets (`env=prod`) must never be fetched into local developer sessions or test runs.
   - Local environments must use `env=dev`.

4. Kubernetes Secret Synchronization:
   - Kubernetes workloads must consume secrets via `InfisicalSecret` Custom Resources, allowing operator-driven synchronization with zero pod rebuilds.

5. Free Plan 5-Identity Budget & 4-Project Isolation Invariant:
   - On the Infisical Cloud Free Plan (maximum **5 total identities** = 1 Human Owner + 4 Machine Identities, unlimited projects), never proliferate ad-hoc Machine Identities.
   - Consolidate workloads under the 4 canonical Organization Machine Identities (`tupynambalucas-org-operator`, `tupynambalucas-agent-operator`, `tupynambalucas-k8s-operator`, `tupynambalucas-developer-operator`), issuing separate labeled Client Secrets (`-v1`, `-v2`) or Multi-Auth methods per consumer for independent revocation.
   - Enforce server-side blast-radius isolation by segregating secrets into dedicated domain projects (`tupynambalucas-org`, `tupynambalucas-dev-platform`, `tupynambalucas-agent-mesh`, `tupynambalucas-ecosystem`) and granting each operator only the projects strictly required by its plane.
