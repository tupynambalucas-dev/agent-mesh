---
trigger: model_decision
description: "Apply when managing GitHub org repos, teams, RBAC, branch/tag rulesets, security alerts, or GitHub Apps."
---

# GitHub Organization Domain Rules

1. **Branch & Tag Rulesets**: Protect `main` (no force-push, PR review + status checks) and enforce `enterprise-release-tags` (`refs/tags/v*` blocking deletion/update/non_fast_forward; excluding `v*-rc.*`). Report any releasing repo missing a tag ruleset as non-compliant.
2. **Release from Trunk**: Production tags (`vX.Y.Z`) MUST be signed, annotated, and cut from a commit merged to `main`.
3. **Security Alert Triage**: Report or remediate Secret Scanning, Dependabot, and Code Scanning alerts immediately.
