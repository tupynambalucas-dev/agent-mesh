---
name: gwork-cli-operator
description: "Operates official Google Workspace CLI (gwscli) with Windows setup, scope pre-flight, dynamic schemas, and MCP routing."
---

# Google Workspace CLI Operator (`gwork-cli-operator`)

Authoritative playbook for operating the official **Google Workspace CLI (`gwscli` / `@googleworkspace/gwscli`)** alongside official Workspace Remote MCPs (`/mcp/v1`) across `tupynambalucas-dev`.

## 1. Hybrid Routing (MCP-First vs. `gwscli` vs. `google-admin`)

| Surface | Preferred Mechanism | When to Use |
| :--- | :--- | :--- |
| **Drive, Docs, Sheets, Slides, People (Structured)** | **Official Remote MCPs (`/mcp/v1`)** or `@tupynambalucas-dev/mcp-gwork` | Default in Antigravity (native Form Elicitation + OAuth credentials isolated outside shell). |
| **Local File Transfers, Dynamic Schema Discovery, JSON Pipelines** | **`gwscli` CLI** (`@googleworkspace/gwscli`) | Uploading/downloading local files, inspecting runtime JSON schemas (`--schema`), or scripting. |
| **Cloud Identity / Admin Console (Users, OUs, Groups, Roles)** | **`google-admin` plugin** (`mcp-google-admin` / `gcloud identity groups`) | Neither Workspace MCPs nor `gwscli` cover Admin Console directory management. |

## 2. Windows Installation & Privacy Hardening

```powershell
# Quick install (adds binary to $HOME\bin and PATH)
iex ((New-Object Net.WebClient).DownloadString('https://dl.google.com/workspace-cli/install.ps1'))
# Alternative via npm (Node.js 22+)
npm install -g @googleworkspace/gwscli

# Mandatory post-install verification & telemetry opt-out
gwscli version
gwscli logging off
```

## 3. Deterministic Identity & Scope Pre-Flight (Mandatory)

`gwscli` supports **1 Google account and 1 OAuth client per OS user** (no `--account` flag). Always run Pre-Flight before executing commands:

```powershell
# 1. Verify active Google account and granted OAuth scopes
gwscli auth status

# 2. List commands with official Read-only vs Write annotations
gwscli commands

# 3. Inspect dynamic JSON schema and exact required scopes (never hardcode)
gwscli <service> <action> --schema
gwscli <service> <action> --show-scopes
gwscli auth login --print-scope-only <service> <action>
```

## 4. Least-Privilege & Safety Guardrails

1. **Incremental Read-Only Auth**: Always start with `gwscli auth login drive docs sheets --bundle=readonly` using a dedicated Desktop OAuth client in `tupynambalucas-workspace` (`212360580473`), never `tupynambalucas-sso`.
2. **Cloud Identity Free Scope Awareness**: `@tupynambalucas.dev` Cloud Identity Free accounts do not include paid Gmail/Calendar/Chat seats; scope operations to `drive`, `docs`, `sheets`, `slides`, and `people`.
3. **Human Confirmation on Writes**: Shell `stdin` prompts do not create a trust boundary for an AI agent; obtain explicit user confirmation in chat before running any command marked `Write` in `gwscli commands`.
4. **Headless / CI Auth**: Inject tokens strictly via `GWSCLI_OAUTH_TOKEN` or `--oauth_token`; never commit credentials to disk.
