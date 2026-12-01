---
name: secret-leak-scanner
description: "Runs pre-commit and git-history secret leak scans using Infisical CLI."
---

# Secret Leak Scanner (`secret-leak-scanner`)

Detects accidentally staged or historical plaintext credentials before pushing commits.

## 1. Workflows
1. Scan staged changes before commit: `infisical scan --staged`.
2. Scan working tree and history: `infisical scan`.
3. If a leak is detected: abort push, rotate the exposed credential immediately using `secret-rotation-operator`, and scrub git history if not yet public.
