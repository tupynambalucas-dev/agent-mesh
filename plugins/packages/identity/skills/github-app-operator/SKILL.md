---
name: github-app-operator
description: Provisions GitHub Apps programmatically using the official GitHub App Manifest flow, capturing App ID, Client ID, and private key (.pem) for organizational enrollment.
---

# GitHub App Provisioner

Automates the creation and configuration of sovereign GitHub Apps using GitHub App Manifests, supporting the 4-App Machine Identity Architecture for `tupynambalucas-dev` and customizable profiles for external GitHub organizations.

---

## 1. When to Use

Activate this skill when:
- Bootstrapping a new organizational GitHub App across the 4-Tier Machine Identity Matrix (`manager`, `automation`, `guardian`, `developer-tools`).
- Rotating or regenerating GitHub App credentials and private keys.
- Enrolling machine identities into Infisical vaults without manual browser form filling.

---

## 2. Supported Profiles

1. **`manager` (`tupynambalucas-org-manager` - Tier 1 Control Plane)**:
   - Executive Governance Plane (21 permissions: org administration, members/teams, custom org/repo roles, custom properties, rulesets, secrets/variables, security/vulnerability/secret-scanning alerts). Zero overlap with `contents`, `pull_requests`, `actions`, or `packages`.
2. **`automation` (`tupynambalucas-org-automation` - Tier 2A Execution & Delivery Plane)**:
   - CI/CD workflows, package publishing, build attestations, environments, and automated release PR generation (15 permissions: `contents: write`, `pull_requests: write`, `packages: write`, `actions: write`, `workflows: write`, `environments: write`, `attestations: write`, etc.).
3. **`guardian` (`tupynambalucas-org-guardian` - Tier 2B Protection, Policy & Approval Plane)**:
   - Separation of Duties (SoD) policy enforcement, 7 Quality Gates verification, and formal PR review submission (8 permissions: `contents: write`, `pull_requests: write`, `issues: write`, `checks: read`, `statuses: read`, `security_events: read`, `vulnerability_alerts: read`, `metadata: read`).
4. **`developer-tools` (`tupynambalucas-developer-tools` - Tier 3 Workstation & CLI Plane)**:
   - Scoped developer workstation and CLI (`gh-tl`) OAuth Device-Flow operations (12 permissions: `contents: write`, `pull_requests: write`, `issues: write`, `discussions: write`, `workflows: write`, `actions: read`, `checks: read`, `statuses: read`, `deployments: read`, `members: read`, `organization_events: read`, `metadata: read`).

> **In-Place Hardening Rule**: Never delete or reinstall an existing GitHub App just to add or remove permissions — always edit permissions in-place under `Organization Settings > Developer settings > GitHub Apps > <app> > Permissions & events` so `App ID`, `Installation ID`, `botUserId`, and Infisical `.pem` keys remain intact.

---

## 3. Execution Workflow

```bash
# Provision Tier 1 (Organization Control Plane):
node plugins/packages/identity/skills/github-app-operator/scripts/provision-app.js --profile=manager

# Provision Tier 2A (CI/CD Execution & Delivery Plane):
node plugins/packages/identity/skills/github-app-operator/scripts/provision-app.js --profile=automation

# Provision Tier 2B (Policy Enforcement & PR Approval Guardian Plane):
node plugins/packages/identity/skills/github-app-operator/scripts/provision-app.js --profile=guardian

# Provision Tier 3 (Workstation & CLI Plane):
node plugins/packages/identity/skills/github-app-operator/scripts/provision-app.js --profile=developer-tools
```

Upon execution:
1. Spawns an ephemeral callback server on `http://localhost:3333`.
2. Directs the administrator to GitHub to confirm app creation.
3. Captures the conversion code, exchanges it for App ID and RSA private key (`.pem`).
4. Outputs the configuration parameters for immediate enrollment into Infisical.

### 3.1. Declarative Drift Audit & Webhook Reconciliation

To audit all 4 machine identities against their declarative manifests in `foundation/identity/apps/github/`:

```bash
# Run declarative drift inspection:
node plugins/packages/identity/skills/github-app-operator/scripts/audit-apps.js

# Reconcile webhook endpoints automatically via REST API:
node plugins/packages/identity/skills/github-app-operator/scripts/audit-apps.js --reconcile-webhooks
```

---

## 4. Reference Links

- [GitHub App Permissions UI-to-API Reference (`2026-03-10`)](./references/github-app-permissions-2026.md)
- [Machine Identity Domain Rules](../../rules/identity.md)
- [App Manifest Architect](../app-manifest-architect/SKILL.md)
