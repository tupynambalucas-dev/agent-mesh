---
name: identity-pr-gates
description: "Configures and audits rename-proof 7-Gate PR evaluation using immutable GitHub App Bot User IDs."
---

# Identity PR Gates Operator (`identity-pr-gates`)

Maintains `PrGateEvaluatorWorkflow` and 7-Gate Pull Request authorization in `foundation/identity/portal/api`.

## 1. Rename-Proof Identity Invariant
- NEVER hardcode bot login strings (`app[bot]`) for authorization.
- Authenticate bots strictly via immutable `Bot User ID` + SSOT-derived constants from `@tupynambalucas-dev/identity-portal-core`:
  - Tier-2A (`tupynambalucas-org-automation`): Bot User ID `353557933`
  - Tier-2B (`tupynambalucas-org-guardian`): Bot User ID `362146655`
  - Tier-3 (`tupynambalucas-developer-tools`): Bot User ID `353560338`

## 2. Verification
- Run unit tests covering all 7 gates and verify spoofed login rejection before deploying Workers.
