---
name: infisical-cli-runtime
description: "Operates Infisical CLI profiles (Admin/Dev/Agent), in-memory secret injection, and workspace binding."
---

# Infisical CLI Runtime Operator (`infisical-cli-runtime`)

Executes zero-plaintext secret injection (`infisical run -- ...`), profile switching, and `.infisical.json` workspace bindings.

## 1. Three Canonical Personas
- **Admin Mode**: `--profile admin` (Owner session for org governance only).
- **Developer Mode**: `tupynambalucas-developer-operator` Universal Auth (`env=dev`, zero access to `tupynambalucas-org`).
- **Agent Headless Mode**: `tupynambalucas-agent-operator` Universal Auth.

## 2. Essential Workflows
1. Run command with injected secrets: `infisical run --env=dev -- <command>`.
2. Bind directory to project (zero secrets stored): `infisical init`.
3. Never echo secret values or pull `env=prod` into local dev/test runs.
4. Load detailed persona flags on demand from [references/cli-personas.md](./references/cli-personas.md).
