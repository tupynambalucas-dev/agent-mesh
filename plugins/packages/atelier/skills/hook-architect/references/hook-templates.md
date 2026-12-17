# Multi-Harness Lifecycle Hook Templates

Production templates for root `hooks.json` (Antigravity native + compiled to Claude Code `hooks/hooks.json`) and zero-dependency Node `.cjs` governance scripts.

---

## 1. Root `hooks.json` Template (`plugins/packages/<plugin>/hooks.json`)

```json
{
  "hooks": {
    "SessionStart": [
      {
        "type": "command",
        "command": "node ./scripts/hooks/session-banner.cjs",
        "timeout": 5
      }
    ],
    "PreToolUse": [
      {
        "matcher": "^(run_command|write_file|edit_file)$",
        "hooks": [
          {
            "type": "command",
            "command": "node ./scripts/hooks/enforce-governance.cjs",
            "timeout": 10
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "^(write_file|edit_file)$",
        "hooks": [
          {
            "type": "command",
            "command": "node ./scripts/hooks/post-edit-check.cjs",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

---

## 2. Zero-Dependency Governance Hook Script Template (`scripts/hooks/enforce-governance.cjs`)

```javascript
#!/usr/bin/env node
'use strict';

const fs = require('node:fs');

let raw = '';
try {
  raw = fs.readFileSync(0, 'utf8');
} catch {
  process.exit(0);
}

let payload = {};
try {
  payload = raw ? JSON.parse(raw) : {};
} catch {
  process.exit(0);
}

const toolName = payload.tool_name || payload.tool || '';
const toolInput = payload.tool_input || payload.input || {};

// Example: block committing active .env files
if (toolName === 'run_command') {
  const cmd = String(toolInput.CommandLine || toolInput.command || '');
  if (/\bgit\s+add\b.*\s\.env(\s|$)/.test(cmd)) {
    process.stderr.write('[BLOCKED] Never stage active .env files. Use .env.example templates.\n');
    process.exit(2);
  }
}

process.exit(0);
```

---

## 3. Verification

```bash
pnpm --dir agent-mesh plugins:build
pnpm --dir agent-mesh plugins:validate
```
