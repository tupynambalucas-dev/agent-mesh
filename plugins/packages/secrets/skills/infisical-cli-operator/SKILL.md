---
name: infisical-cli-operator
description: Operates the Infisical CLI across Admin (Owner profile), Developer (least-privilege Universal Auth), and Autonomous Agent modes, executing in-memory secret injection (infisical run), profile management, folder/secret mutations, and pre-commit leak scanning (infisical scan) with zero plaintext leakage.
---

# Infisical CLI Operator (`infisical-cli-operator`)

Governs safe, deterministic operation of the local Infisical CLI (`v0.45.15+`) across three strict operational personas: **Admin Mode** (`--profile admin`), **Developer Mode** (`tupynambalucas-developer-operator`), and **Autonomous Agent Mode** (`tupynambalucas-agent-operator`).

---

## 1. When to Use

Activate this skill when:
- Authenticating or verifying Infisical CLI profiles (`infisical login`, `infisical login status`, `infisical profile`).
- Running local commands with in-memory secret injection (`infisical run --projectId=... --env=dev --path=/... -- <cmd>`).
- Performing organization-level governance via the authenticated Owner profile (`--profile admin`) without exposing tokens.
- Managing folders, workspace bindings (`.infisical.json` / `.infisical.yaml`), or secrets via CLI.
- Running secret leak detection scans across repositories (`infisical scan`).

---

## 2. Authentication & Profile Resolution Order

The Infisical CLI resolves credentials in strict precedence:
1. `--token <token>` flag
2. `INFISICAL_UNIVERSAL_AUTH_ACCESS_TOKEN` environment variable
3. `INFISICAL_TOKEN` environment variable
4. Active named user profile (`--profile <name>` -> `INFISICAL_PROFILE` -> directory binding via `infisical profile bind` -> default profile via `infisical profile use`)

### Operational Personas

| Persona | Identity / Profile | Scope & Blast Radius | Primary Usage |
| :--- | :--- | :--- | :--- |
| **Admin Mode** | `--profile admin` (Human Owner session) | Full `Admin` across all projects and organization-level REST APIs (project creation, identity membership governance). | Maintainer interactive CLI and authorized org-level bootstrap/migration scripts. |
| **Developer Mode** | `tupynambalucas-developer-operator` (`Universal Auth`) | `Member` on `tupynambalucas-ecosystem`, `Viewer` on `platform` and `agent-mesh`, **zero access (`403`)** to `tupynambalucas-org`. | Local workstation development (`infisical run`) in `ecosystem/` (`omnichannel`, `elo-organico`, `tessel`) without risking org GitHub App RSA keys. |
| **Agent Headless Mode** | `tupynambalucas-agent-operator` (`Universal Auth`) | `Admin` across all 4 domain projects (`org`, `platform`, `agent-mesh`, `ecosystem`), separately auditable for AI actions. | Non-interactive CLI automation and cross-project verification scripts. |

---

## 3. Operational Workflows

### Workflow A: Admin Profile Authentication & Verification (Maintainer)
```powershell
# Interactive browser login (select Infisical Cloud US Region)
infisical login --save-as admin

# Verify active session without exposing any token
infisical login status --profile admin
infisical profile list
infisical profile current
```

To execute organization-level REST API governance from a script using the active `admin` session, capture the JWT strictly in process memory and **never** print it to stdout/stderr:
```javascript
const { execSync } = require('child_process');
const token = execSync('infisical user get token --profile admin --plain --silent', { encoding: 'utf8' }).trim();
// Use `Authorization: Bearer ${token}` strictly in memory; never log token or secretValue.
```

### Workflow B: Developer Mode (`infisical run` for Local Dev & Ecosystem)
Mint an ephemeral Universal Auth token in memory using `INFISICAL_DEV_CLIENT_ID` and `INFISICAL_DEV_CLIENT_SECRET` (`tupynambalucas-developer-operator`):

```powershell
# PowerShell (ephemeral token in current process memory only)
$env:INFISICAL_TOKEN = infisical login --method=universal-auth `
  --client-id=$env:INFISICAL_DEV_CLIENT_ID `
  --client-secret=$env:INFISICAL_DEV_CLIENT_SECRET `
  --plain --silent

# Inject secrets into child process memory (zero .env file written to disk)
infisical run --projectId=$env:INFISICAL_PROJECT_ID_ECOSYSTEM --env=dev --path=/commercial/omnichannel -- pnpm dev
```

```bash
# Bash / WSL2
export INFISICAL_TOKEN=$(infisical login --method=universal-auth \
  --client-id="$INFISICAL_DEV_CLIENT_ID" \
  --client-secret="$INFISICAL_DEV_CLIENT_SECRET" \
  --plain --silent)

infisical run --projectId="$INFISICAL_PROJECT_ID_ECOSYSTEM" --env=dev --path=/commercial/omnichannel -- pnpm dev
```

### Workflow C: Autonomous Agent Headless Mode (`tupynambalucas-agent-operator`)
When `INFISICAL_UNIVERSAL_AUTH_CLIENT_ID` and `INFISICAL_UNIVERSAL_AUTH_CLIENT_SECRET` are loaded in the environment, `infisical login --method=universal-auth` resolves them automatically without passing credentials on the command line:

```powershell
$env:INFISICAL_TOKEN = infisical login --method=universal-auth --plain --silent
infisical run --projectId=$env:INFISICAL_PROJECT_ID_ORG --env=dev --path=/portal -- pnpm test
```

### Workflow D: Folders, Workspace Binding & Secret Leak Scanning
```powershell
# List or create folders in a specific project and environment
infisical secrets folders get --projectId=$env:INFISICAL_PROJECT_ID_ORG --env=dev --path=/ --profile admin
infisical secrets folders create --projectId=$env:INFISICAL_PROJECT_ID_ORG --env=dev --path=/ --name=portal --profile admin

# Bind a repository directory to a default project (.infisical.json contains zero secrets)
infisical init --profile admin

# Scan repository working tree and git history for accidental plaintext secrets
infisical scan --verbose
```

---

## 4. Security Invariants (Mandatory)

1. **Zero Stdout Secret Leakage**: NEVER run `infisical export` to stdout, `infisical secrets get --plain`, or echo `INFISICAL_TOKEN` / `infisical user get token` in terminal outputs or logs.
2. **In-Memory Injection First**: Always prefer `infisical run -- <cmd>` over writing plaintext `.env` files to disk.
3. **Production Isolation**: Never run local development servers with `--env=prod`; default to `--env=dev`.
4. **Least-Privilege CLI Persona**: Use `tupynambalucas-developer-operator` for `ecosystem/` and local app execution; reserve `--profile admin` strictly for organization governance and vault administration.

---

## 5. Reference Links

- [Infisical Vault Operator Skill](../infisical-vault-operator/SKILL.md)
- [Secret Rotation Operator Skill](../secret-rotation-operator/SKILL.md)
- [Secrets Domain Rules](../../rules/AGENTS.md)
