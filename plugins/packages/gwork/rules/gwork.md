---
trigger: model_decision
description: "Apply when operating Google Drive, Sheets, Docs, Workspace MCPs (/mcp/v1), or the official Google Workspace CLI (gwscli)."
---

# Google Workspace Domain Rules

1. **Hybrid Routing (MCP-First + `gwscli` CLI)**: Prefer official Google Workspace Remote MCPs (`drivemcp`, `docsmcp`, `sheetsmcp`, `slidesmcp`, `people` at `/mcp/v1`) or `@tupynambalucas-dev/mcp-gwork` for structured operations. Use official `gwscli` (`@googleworkspace/gwscli`) for dynamic schema discovery (`--schema`), local file transfers, and JSON pipelines — always run `gwscli logging off` and Scope Pre-Flight (`gwscli auth status`, `--show-scopes`, `--bundle=readonly`), and require explicit user confirmation before any `Write` command in `gwscli`.
2. **Admin Console Boundary**: Neither Workspace MCPs nor `gwscli` manage Cloud Identity users, OUs, or groups — route those strictly to `google-admin` (`mcp-google-admin` / `gcloud identity groups`).
3. **Credential Hygiene & Project Isolation**: Isolate Workspace OAuth clients in `tupynambalucas-workspace` (`212360580473`), never `tupynambalucas-sso`. Manage secrets strictly via Infisical or `GWSCLI_OAUTH_TOKEN`; never write plaintext keys to disk.
4. **Sheets 1NF, Drive Hierarchy & Docs Typography**: Put headers in Row 1 (`frozenRowCount: 1`, never merge cells); create Drive files inside designated team folders named `[Environment] - [Domain] - [Entity]`; format Docs with Title 24pt, H1 18pt Bold, H2 14pt Bold, Body 11pt.
