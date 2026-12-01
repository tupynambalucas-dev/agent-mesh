---
name: ci-run-debugger
description: "Triggers GitHub Actions runs, polls job logs, and diagnoses CI/CD failures via MCP."
---

# CI Run Debugger (`ci-run-debugger`)

Operates and troubleshoots live GitHub Actions workflow runs using the `github-actions` MCP server (`list_workflow_runs`, `get_workflow_run`) and `gh run`.

## 1. Diagnostic Workflow
1. List recent runs for the branch/PR via `list_workflow_runs` or `gh run list`.
2. Inspect failing jobs and logs (`gh run view <id> --log-failed`).
3. Classify root cause (typecheck, lint, test flake, permission scope, cache miss, or secret resolution).
4. Propose or apply a targeted fix and verify locally before pushing.
