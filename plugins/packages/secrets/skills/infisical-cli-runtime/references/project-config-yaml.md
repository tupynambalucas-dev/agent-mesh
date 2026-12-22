# `.infisical.yaml` Project Configuration Reference (`version: 1`)

Authoritative specification for binding `tupynambalucas-dev` repositories to Infisical Cloud (`https://app.infisical.com`) using Infisical CLI `>= 0.44.8` (local baseline `v0.45.15`).

## 1. Canonical Template (GitHub Flow / `main`-only)

Commit `.infisical.yaml` (never `.infisical.yml`, never deprecated `.infisical.json`) to the repository root. It contains zero secrets.

```yaml
version: 1
general: {}
secrets-management:
  project-id: <infisical-project-uuid>
  environment: dev
  secret-path: /
```

### Mandatory Security Invariants
1. **Never map `main -> prod` in `overrides.git-branch`**: Under GitHub Flow (`main`-only), mapping `main` to `prod` silently pulls production secrets during local development and also matches `fix/main` because the CLI compares only the segment after the last `/`. Always keep `environment: dev` and omit `overrides.git-branch`.
2. **Never set custom `general.domain` for US Cloud**: Omit `domain` (`general: {}`) so the CLI defaults to `https://app.infisical.com` without supply-chain host-hijack risk.
3. **Never keep `.infisical.json` alongside `.infisical.yaml`**: Remove legacy `.infisical.json` when migrating.
4. **Machine Identity Caveat**: When authenticated via Universal Auth (Machine Identity), `infisical secrets-manager run`, `secrets export`, and `secrets` ignore `project-id` from `.infisical.yaml` and require `--projectId` or `INFISICAL_PROJECT_ID`. Use `@tupynambalucas-dev/mcp-infisical` (which reads `.infisical.yaml` natively) for agent workflows.

## 2. Precedence Rules

- **Project**: `--projectId` > `INFISICAL_PROJECT_ID` > `secrets-management.project-id` (user login only)
- **Environment**: `--env` > `INFISICAL_ENVIRONMENT` > `overrides.git-branch` > `secrets-management.environment` > `dev`
- **Secret Path**: `--path` > `INFISICAL_SECRET_PATH` > `secrets-management.secret-path` > `/`
- **Instance**: `--domain` > `INFISICAL_DOMAIN` > `general.domain` > `https://app.infisical.com`

## 3. Canonical 4-Project & Folder Matrix

| Repository | Project Slug | `project-id` | Verified `secret-path` |
| :--- | :--- | :--- | :--- |
| `org` | `tupynambalucas-org` | `f61e132a-5c83-4ef1-92af-52c469acecf5` | `/` |
| `foundation` | `tupynambalucas-org` | `f61e132a-5c83-4ef1-92af-52c469acecf5` | `/` |
| `platform` | `tupynambalucas-dev-platform` | `134783dd-8a83-4dfc-9fd5-979b52bed86d` | `/` |
| `docs` | `tupynambalucas-dev-platform` | `134783dd-8a83-4dfc-9fd5-979b52bed86d` | `/docs` |
| `agent-mesh` | `tupynambalucas-agent-mesh` | `badc3068-9411-4e9a-beee-62f094a4d730` | `/` |
| `ecosystem` | `tupynambalucas-ecosystem` | `6cbf0c86-9928-43c4-ae4e-58d24d39ce9b` | `/` |
| `ecosystem/commercial/omnichannel` | `tupynambalucas-ecosystem` | `6cbf0c86-9928-43c4-ae4e-58d24d39ce9b` | `/commercial/omnichannel` |
| `ecosystem/commercial/elo-organico` | `tupynambalucas-ecosystem` | `6cbf0c86-9928-43c4-ae4e-58d24d39ce9b` | `/commercial/elo-organico` |
| `ecosystem/internal/tessel` | `tupynambalucas-ecosystem` | `6cbf0c86-9928-43c4-ae4e-58d24d39ce9b` | `/internal/tessel` |
| `ecosystem/clients/tupijara` | `tupynambalucas-ecosystem` | `6cbf0c86-9928-43c4-ae4e-58d24d39ce9b` | `/clients/tupijara` |

## 4. Runtime Patterns (Monorepos, Turborepo, Workers & MCP Fallback)

- **Keep `package.json` scripts Infisical-agnostic**: Orchestrate dev servers with `pnpm` / `turbo run dev`, and wrap externally (`infisical secrets-manager run -- pnpm dev`) when injecting secrets in memory. Declare passthrough keys in `turbo.json` (`passThroughEnv`) when running under Turborepo Strict Environment Mode.
- **Monorepo package override**: `infisical secrets-manager run --project-config-dir ./payments/api -- pnpm dev` reads only that package's `.infisical.yaml`.
- **Cloudflare Workers local (`wrangler dev`)**: `wrangler dev` reads `.dev.vars` (gitignored) rather than arbitrary parent shell env vars. Sync on demand via:
  ```bash
  infisical secrets-manager secrets export --env=dev --path=/clients/tupijara/mercadopago --format=dotenv --output-file=./.dev.vars
  ```
- **IDE / MCP Bootstrap Fallback**: Never launch the editor itself via `infisical secrets-manager run`. Keep minimal local `.env` fallback (gitignored) for MCP server bootstrap credentials (`INFISICAL_CLIENT_ID` / `INFISICAL_CLIENT_SECRET`) until routed via Cortex Gateway.
