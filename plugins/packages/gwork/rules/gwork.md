---
trigger: model_decision
description: "Apply when searching Google Drive, generating AppSheet-ready Google Sheets, or authoring Google Docs."
---

# Google Workspace Domain Rules

1. **Credential Hygiene**: Manage `GOOGLE_OAUTH_*` (free personal `@gmail.com` mode) and `GOOGLE_SERVICE_ACCOUNT_JSON` (Workspace Shared Drive / DwD mode) strictly via Infisical; never write plaintext keys or tokens to disk.
2. **Sheets 1NF Standard**: Put headers in Row 1, freeze header row (`frozenRowCount: 1`), and never merge cells in data tables.
3. **Drive Hierarchy**: Create files inside designated team folders (`folderId`), never root `My Drive`, named `[Environment] - [Domain] - [Entity]`.
4. **Docs Typography**: Title 24pt, H1 18pt Bold, H2 14pt Bold, Body 11pt, monospace for code blocks.
